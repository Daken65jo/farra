import type { Peer, DataConnection } from 'peerjs';
import { hostMessage, type RoomHub, type ClientMessage, type HostMessage } from './hostRoom';

export type RoomStatus = 'connecting' | 'connected' | 'retrying' | 'failed' | 'removed';
export const roomLabels: Record<RoomStatus, string> = {
  connecting: 'جارٍ الاتصال…',
  connected: 'متصل',
  retrying: 'انقطع الاتصال، نحاول استعادته…',
  failed: 'تعذّر الاتصال. تحقّق من الإنترنت ورمز الغرفة.',
  removed: 'انتهت مشاركتك في الغرفة.',
};

// Load signaling only on explicit use. Existing data channels survive a signaling outage.
export function hostPeer(hub: RoomHub, update: (status: RoomStatus, code?: string) => void) {
  let peer: Peer | undefined;
  let stopped = false;
  let retry: number | undefined;
  let attempts = 0;
  function start() {
    const code = 'FARRA-' + (1000 + (crypto.getRandomValues(new Uint32Array(1))[0] % 9000));
    void import('peerjs')
      .then(({ Peer }) => {
        if (stopped) return;
        const p = new Peer(code);
        peer = p;
        p.on('open', () => {
          if (!stopped && peer === p) {
            attempts = 0;
            update('connected', code);
          }
        });
        p.on('connection', (c) => {
          const send = (msg: HostMessage) => {
            if (c.open) c.send(msg);
          };
          c.on('open', () => hub.attach(send));
          c.on('data', (msg) => hub.receive(send, msg));
          c.on('close', () => hub.detach(send));
          c.on('error', () => {
            hub.detach(send);
            c.close();
          });
        });
        p.on('disconnected', () => {
          if (stopped || p.destroyed || p !== peer) return;
          if (!p.id) {
            update('failed');
            return;
          }
          update('retrying');
          retry = window.setTimeout(() => {
            if (stopped || p !== peer || p.destroyed) return;
            if (p.disconnected) p.reconnect();
          }, 2500);
        });
        p.on('error', (e) => {
          if (stopped || peer !== p) return;
          if (e.type === 'unavailable-id' && ++attempts < 5) {
            peer = undefined;
            p.destroy();
            start();
          } else if (
            e.type !== 'peer-unavailable' &&
            e.type !== 'webrtc' &&
            (e.type !== 'network' || !p.id)
          )
            update('failed');
        });
      })
      .catch(() => {
        if (!stopped) update('failed');
      });
  }
  start();
  return () => {
    stopped = true;
    clearTimeout(retry);
    hub.close();
    peer?.destroy();
  };
}

export function joinPeer(
  code: string,
  status: (s: RoomStatus) => void,
  receive: (msg: HostMessage) => void,
) {
  let peer: Peer | undefined;
  let channel: DataConnection | undefined;
  let registration: ClientMessage | undefined;
  let stopped = false,
    attempts = 0;
  let retry: number | undefined, timeout: number | undefined;
  function dispose() {
    clearTimeout(timeout);
    const old = peer;
    peer = undefined;
    channel = undefined;
    old?.destroy();
  }
  function connect() {
    if (stopped) return;
    clearTimeout(retry);
    dispose();
    status(attempts ? 'retrying' : 'connecting');
    void import('peerjs')
      .then(({ Peer }) => {
        if (stopped) return;
        const p = new Peer();
        peer = p;
        function lost() {
          if (stopped || p !== peer) return;
          dispose();
          status(++attempts > 3 ? 'failed' : 'retrying');
          if (attempts <= 3) retry = window.setTimeout(connect, attempts * 1500);
        }
        timeout = window.setTimeout(lost, 15000);
        p.on('error', (e) => {
          if (e.type === 'network' && channel?.open) return;
          lost();
        });
        p.on('open', () => {
          if (p !== peer || stopped || channel) return;
          const c = p.connect(code, { reliable: true });
          channel = c;
          c.on('close', lost);
          c.on('error', lost);
          c.on('open', () => {
            if (registration) c.send(registration);
          });
          c.on('data', (raw) => {
            if (stopped || peer !== p) return;
            const msg = hostMessage.safeParse(raw);
            if (!msg.success) return;
            clearTimeout(timeout);
            attempts = 0;
            receive(msg.data);
            if (msg.data.type === 'removed') {
              stopped = true;
              dispose();
              status('removed');
            } else status('connected');
          });
        });
      })
      .catch(() => {
        if (!stopped) status('failed');
      });
  }
  connect();
  return {
    send(msg: ClientMessage) {
      if (msg.type === 'join') registration = msg;
      if (channel?.open) channel.send(msg);
    },
    retry() {
      attempts = 0;
      connect();
    },
    close() {
      stopped = true;
      clearTimeout(retry);
      dispose();
    },
  };
}
