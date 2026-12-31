import { useEffect, useRef, useState } from 'react';
import {
  AudioLines,
  Clapperboard,
  EyeOff,
  FileText,
  RotateCcw,
  Shield,
  Square,
  Volume2,
} from 'lucide-react';
import type { AudioDialogue, VideoClip } from '../schema/pack';

/**
 * Builds a privacy-enhanced, spoiler-minimized YouTube embed URL with exact clip boundaries.
 */
export function buildYouTubeEmbedUrl(clip: VideoClip): string {
  const params = new URLSearchParams({
    start: String(clip.startSeconds),
    end: String(clip.endSeconds),
    rel: '0',
    modestbranding: '1',
    iv_load_policy: '3',
  });
  return `https://www.youtube-nocookie.com/embed/${clip.youtubeId}?${params.toString()}`;
}

export function VideoClipStage({
  clip,
  isRevealed,
}: {
  clip: VideoClip;
  isRevealed: boolean;
}) {
  const [replayNonce, setReplayNonce] = useState(0);
  const embedUrl = buildYouTubeEmbedUrl(clip);
  const durationSec = Math.max(1, clip.endSeconds - clip.startSeconds);

  return (
    <div className="video-clip-stage stack">
      <div className="video-clip-frame">
        <iframe
          key={`${clip.youtubeId}-${replayNonce}`}
          src={embedUrl}
          title="مقطع اللعب"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
        {!isRevealed && (
          <div className="video-spoiler-shield row" aria-hidden="true">
            <Shield />
            <span>عنوان المقطع مخفي لمنع الحرق</span>
          </div>
        )}
      </div>
      <div className="video-clip-bar row flex-wrap">
        <span className="tag">
          <Clapperboard />
          مقطع لعب · <bdi dir="ltr">{durationSec}s</bdi>
        </span>
        <button
          type="button"
          className="btn ms-auto"
          onClick={() => setReplayNonce((n) => n + 1)}
        >
          <RotateCcw />
          إعادة تشغيل المقطع
        </button>
      </div>
    </div>
  );
}

function pickArabicVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => /^ar(-|_)/i.test(v.lang)) ??
    voices.find((v) => v.lang.toLowerCase().startsWith('ar')) ??
    null
  );
}

export function AudioDialogueStage({ dialogue }: { dialogue: AudioDialogue }) {
  const [playing, setPlaying] = useState(false);
  const [showScript, setShowScript] = useState(false);
  const [ttsWarning, setTtsWarning] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const hasWebSpeech =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined';

  function stopPlayback() {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (hasWebSpeech) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser speech synthesis cancellation errors
      }
    }
    setPlaying(false);
  }

  function startPlayback() {
    stopPlayback();
    setTtsWarning(false);

    if (dialogue.audioUrl) {
      const audio = audioRef.current ?? new Audio(dialogue.audioUrl);
      audioRef.current = audio;
      audio.src = dialogue.audioUrl;
      audio.currentTime = 0;
      audio.onended = () => setPlaying(false);
      audio.onerror = () => {
        setPlaying(false);
        setTtsWarning(true);
      };
      setPlaying(true);
      void audio.play().catch(() => {
        setPlaying(false);
        setTtsWarning(true);
      });
      return;
    }

    if (!hasWebSpeech) {
      setTtsWarning(true);
      setShowScript(true);
      return;
    }

    try {
      const utterance = new SpeechSynthesisUtterance(dialogue.script);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.94;
      utterance.pitch = 1.0;
      const arabicVoice = pickArabicVoice();
      if (arabicVoice) utterance.voice = arabicVoice;
      utterance.onstart = () => setPlaying(true);
      utterance.onend = () => setPlaying(false);
      utterance.onerror = () => {
        setPlaying(false);
        setTtsWarning(true);
      };
      setPlaying(true);
      window.speechSynthesis.speak(utterance);
    } catch {
      setPlaying(false);
      setTtsWarning(true);
    }
  }

  // Stop any active voice playback whenever the question changes or unmounts
  useEffect(() => {
    setShowScript(false);
    setTtsWarning(false);
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
        } catch {
          // Ignore
        }
      }
    };
  }, [dialogue.script, dialogue.audioUrl]);

  return (
    <div className="audio-dialogue-card stack" data-playing={playing}>
      <div className="audio-dialogue-head row flex-wrap justify-center">
        <span className="audio-wave-badge" aria-hidden="true">
          <AudioLines />
        </span>
        <div className="stack audio-dialogue-meta">
          <strong>حوار صوتي (بدون موسيقى)</strong>
          {dialogue.speakerHint && <small>{dialogue.speakerHint}</small>}
        </div>
      </div>

      <div className="audio-wave-bars" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>

      <div className="row flex-wrap justify-center audio-dialogue-controls">
        <button
          type="button"
          className="btn primary"
          onClick={playing ? stopPlayback : startPlayback}
        >
          {playing ? <Square /> : <Volume2 />}
          {playing ? 'إيقاف الصوت' : 'استمع للحوار'}
        </button>
        <button type="button" className="btn" onClick={startPlayback}>
          <RotateCcw />
          إعادة الاستماع
        </button>
        <button
          type="button"
          className="btn"
          aria-pressed={showScript}
          onClick={() => setShowScript((prev) => !prev)}
        >
          {showScript ? <EyeOff /> : <FileText />}
          {showScript ? 'إخفاء نص الحوار' : 'إظهار نص الحوار'}
        </button>
      </div>

      {ttsWarning && (
        <p className="audio-dialogue-note" role="status">
          قد لا يتوفر صوت عربي في هذا المتصفح — يمكنك قراءة نص الحوار مباشرة أدناه.
        </p>
      )}

      {showScript && (
        <blockquote className="audio-dialogue-script enter" dir="rtl">
          «{dialogue.script}»
        </blockquote>
      )}
    </div>
  );
}
