import React from 'react';
import {Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FADE_FRAMES} from '../config';
import type {CharacterCue, CharacterDef} from '../types';
import {useMouth} from './VoiceMouth';

const seedOf = (id: string) => {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) % 628;
  return h / 100; // 0..6.28
};

/**
 * Boneka "cutout": ganti sprite sesuai mulut + gerak idle (napas, goyang, kedip).
 * Anchor = tengah-bawah (kaki) di (cue.x, cue.y) koordinat dunia.
 */
export const Character: React.FC<{def: CharacterDef; cue: CharacterCue}> = ({def, cue}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const mouth = useMouth();

  const sprite = def.sprites[cue.pose] ?? Object.values(def.sprites)[0];
  const seed = seedOf(cue.id);
  const t = frame / fps;

  const sway = Math.sin(t * 1.3 + seed) * 0.7; // derajat
  const breathe = Math.sin(t * 2.1 + seed) * 3; // px
  const talking = !!cue.speaking && mouth !== 'closed';
  const talkBob = talking ? (mouth === 'open' ? -4 : -2) : 0;

  const blinkPhase = (t + seed) % 3.6;
  const blinking = !!sprite.blink && !talking && blinkPhase < 0.14;

  const src = blinking
    ? (sprite.blink as string)
    : cue.speaking
      ? sprite[mouth]
      : sprite.closed;

  const enter = cue.enter ?? 'fade';
  const k = enter === 'none' ? 1 : interpolate(frame, [0, FADE_FRAMES], [0, 1], {extrapolateRight: 'clamp'});
  const slide =
    enter === 'slideLeft' ? (1 - k) * -160 : enter === 'slideRight' ? (1 - k) * 160 : 0;

  return (
    <div style={{position: 'absolute', left: cue.x, top: cue.y, width: 0, height: 0}}>
      <Img
        src={staticFile(`characters/${src}`)}
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          height: cue.height,
          width: 'auto',
          opacity: k,
          transformOrigin: '50% 100%',
          transform: `translateX(-50%) translate(${slide}px, ${breathe + talkBob}px) rotate(${sway}deg) scaleX(${cue.flip ? -1 : 1})`,
        }}
      />
    </div>
  );
};
