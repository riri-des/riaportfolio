import React, { useEffect, useRef, useState } from 'react';

const AudioPlayer = () => {
  const src = "/Taylor%20Swift%20-%20End%20Game%20(Instrumental%20Without%20Backing%20Vocals)%20[TKMsBNUf-6Q].mp3";
  const audioRef = useRef(null);
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.autoplay = true;
    const tryUnmuted = async () => {
      try {
        a.muted = false;
        await a.play();
        setUnlocked(true);
        return true;
      } catch (e) {
        return false;
      }
    };

    const setupUnlock = () => {
      const unlock = () => {
        if (unlocked) return;
        setUnlocked(true);
        a.muted = false;
        a.play().catch(() => {});
        window.removeEventListener('pointerdown', unlock);
        window.removeEventListener('keydown', unlock);
      };
      window.addEventListener('pointerdown', unlock, { once: true });
      window.addEventListener('keydown', unlock, { once: true });
      return () => {
        window.removeEventListener('pointerdown', unlock);
        window.removeEventListener('keydown', unlock);
      };
    };

    let cleanup = () => {};
    (async () => {
      const ok = await tryUnmuted();
      if (!ok) {
        a.muted = true;
        a.play().catch(() => {});
        cleanup = setupUnlock();
      }
    })();

    return () => cleanup();
  }, [unlocked]);

  return (
    <div className="audio-player" role="region" aria-label="Site audio player">
      <div className="audio-meta">
        <span className="audio-title">End Game (Instrumental)</span>
      </div>
      <audio ref={audioRef} className="audio-control" src={src} controls preload="metadata" loop autoPlay playsInline />
    </div>
  );
};

export default AudioPlayer;
