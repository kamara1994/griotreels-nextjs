'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './landing.module.css';

const melody = [69,0,76,0,72,71,0,67,69,0,64,67,72,0,71,67];
const bass = [45,41,48,43];

function note(ctx: AudioContext, target: AudioNode, midi: number, start: number, duration: number, volume: number, wave: OscillatorType) {
  const tone = ctx.createOscillator();
  const env = ctx.createGain();
  tone.type = wave;
  tone.frequency.value = 440 * 2 ** ((midi - 69) / 12);
  env.gain.setValueAtTime(.0001, start);
  env.gain.exponentialRampToValueAtTime(volume, start + .014);
  env.gain.exponentialRampToValueAtTime(.0001, start + duration);
  tone.connect(env).connect(target);
  tone.start(start);
  tone.stop(start + duration + .02);
}

export default function ListeningRoom() {
  const context = useRef<AudioContext | null>(null);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => () => { const ctx = context.current; context.current = null; if (ctx) void ctx.close(); }, []);
  async function toggle() {
    if (context.current) {
      const ctx = context.current;
      context.current = null;
      await ctx.close();
      setPlaying(false);
      return;
    }
    try {
      const ctx = new AudioContext();
      context.current = ctx;
      await ctx.resume();
      if (context.current !== ctx) return;
      const start = ctx.currentTime + .05;
      const step = .24;
      for (let bar = 0; bar < 4; bar++) {
        const base = start + bar * 16 * step;
        for (let i = 0; i < melody.length; i++) {
          const pitch = melody[i];
          if (pitch) {
            note(ctx, ctx.destination, pitch + (bar === 2 ? 3 : 0), base + i * step, .5, .15, 'sine');
            note(ctx, ctx.destination, pitch + 12, base + i * step + .012, .22, .032, 'triangle');
          }
          if (i % 4 === 0) note(ctx, ctx.destination, bass[bar], base + i * step, .68, .13, 'sine');
        }
      }
      const tail = ctx.createOscillator();
      tail.onended = () => {
        if (context.current !== ctx) return;
        context.current = null;
        void ctx.close();
        setPlaying(false);
      };
      tail.start(start); tail.stop(start + 64 * step + .6);
      setError(''); setPlaying(true);
    } catch {
      const ctx = context.current;
      context.current = null;
      if (ctx && ctx.state !== 'closed') void ctx.close();
      setPlaying(false); setError('Audio is unavailable in this browser.');
    }
  }
  return <div className={styles.player}><button onClick={toggle} aria-pressed={playing}>{playing ? '■  Stop study' : '▶  Play the study'}</button>
    <span>16 sec · Instrumental</span>{error && <span role="status">{error}</span>}</div>;
}
