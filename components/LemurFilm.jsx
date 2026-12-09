'use client';
import { useEffect, useRef, useState } from 'react';
import { Reveal } from './motion';
import '../app/extras.css';

// Free video from Pexels (Pexels License: free to use, credit appreciated).
const SRC = 'https://videos.pexels.com/video-files/32191394/13728710_1366_720_30fps.mp4';
const SRC_SMALL = 'https://videos.pexels.com/video-files/32191394/13728708_1024_540_30fps.mp4';

export default function LemurFilm() {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(true);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { v.pause(); setPlaying(false); return; }
    // Only play while the section is on screen.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && playing) v.play().catch(() => {});
      else v.pause();
    }, { threshold: 0.1 });
    io.observe(v);
    return () => io.disconnect();
  }, [playing]);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) { v.play().catch(() => {}); setPlaying(true); } else { v.pause(); setPlaying(false); }
  };
  return (
    <section className="film" id="film" aria-label="Ring-tailed lemurs, video">
      <video ref={ref} className="film__video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
        <source src={SRC_SMALL} type="video/mp4" media="(max-width: 760px)" />
        <source src={SRC} type="video/mp4" />
      </video>
      <div className="film__shade"></div>
      <button className="film__toggle" onClick={toggle} aria-label={playing ? 'Pause video' : 'Play video'}>
        {playing
          ? <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M4 2h3v12H4zM9 2h3v12H9z" /></svg>
          : <svg viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M4 2l10 6-10 6z" /></svg>}
      </button>
      <div className="wrap">
        <Reveal className="film__card">
          <p className="eyebrow">Maky · Lemur catta</p>
          <h2>Better <span className="serif">together.</span></h2>
          <p>Ring-tailed lemurs live in troops and huddle in tight balls to keep warm. On cool mornings they sit up and face the sun to warm their bellies. Our Maky tee is for them.</p>
        </Reveal>
      </div>
      <p className="film__credit mono">Video: <a href="https://www.pexels.com/video/cozy-ring-tailed-lemurs-in-natural-habitat-32191394/" target="_blank" rel="noopener">Engin Akyurt</a> on Pexels</p>
    </section>
  );
}
