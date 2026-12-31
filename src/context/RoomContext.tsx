import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type ReactNode,
} from 'react';
import { useLocation } from 'react-router-dom';
import { RoomHub } from '../services/hostRoom';
import { hostPeer, type RoomStatus } from '../services/roomTransport';
import { sfx } from '../audio/sfx';
import { useMatch } from './MatchContext';

function useHost() {
  const { state } = useMatch();
  const { pathname } = useLocation();
  const [, refresh] = useState(0);
  const [hub] = useState(
    () =>
      new RoomHub(
        [],
        () => refresh((n) => n + 1),
        () => sfx.playClick(),
      ),
  );
  const [active, setActive] = useState(false);
  const [status, setStatus] = useState<RoomStatus>('connecting');
  const [code, setCode] = useState('');
  const [attempt, setAttempt] = useState(0);

  useLayoutEffect(() => {
    if (pathname === '/setup') return;
    hub.sync(pathname === '/game' || pathname === '/results' ? state : null);
  }, [hub, pathname, state]);

  useEffect(() => {
    if (!active) return;
    return hostPeer(hub, (s, c) => {
      setStatus(s);
      if (c) setCode(c);
    });
  }, [hub, active, attempt]);

  // 5-second buzzer answer countdown driven by Host authority + accelerating clockwork tick SFX
  const buzzerWinnerId = hub.state.buzzerState.winner?.id ?? null;
  const buzzerCountdownActive =
    active &&
    Boolean(buzzerWinnerId) &&
    (hub.state.buzzerState.countdownSec ?? 0) > 0;

  useEffect(() => {
    if (!buzzerCountdownActive) return;
    const interval = window.setInterval(() => {
      const next = hub.tickBuzzerCountdown();
      if (next === null) return;
      if (next > 0) {
        sfx.playTick(next);
      } else {
        sfx.playWrong();
      }
    }, 1000);
    return () => window.clearInterval(interval);
  }, [hub, buzzerCountdownActive, buzzerWinnerId]);

  function start() {
    setStatus('connecting');
    setCode('');
    setAttempt((n) => n + 1);
    setActive(true);
  }

  function stop() {
    setActive(false);
    setCode('');
    hub.setBuzzer(false);
  }

  return { hub, active, status, code, start, stop };
}

const RoomContext = createContext<ReturnType<typeof useHost> | null>(null);

export function RoomProvider({ children }: { children: ReactNode }) {
  const room = useHost();
  return <RoomContext.Provider value={room}>{children}</RoomContext.Provider>;
}

export const useRoom = () => useContext(RoomContext);
