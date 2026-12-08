import React from 'react';
import {Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {HEIGHT, WIDTH} from '../config';
import type {CharacterDef, Shot} from '../types';
import {Character} from './Character';
import {Subtitle} from './Subtitle';
import {VoiceMouth} from './VoiceMouth';

const easingOf = (e: Shot['camera']['ease']) =>
  e === 'linear' ? Easing.linear : e === 'out' ? Easing.out(Easing.cubic) : Easing.inOut(Easing.ease);

export const ShotView: React.FC<{
  shot: Shot;
  characters: Record<string, CharacterDef>;
  durationInFrames: number;
  showCaptions: boolean;
}> = ({shot, characters, durationInFrames, showCaptions}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Kamera virtual: satu plate lebar di-zoom/pan (seperti video referensi).
  const opts = {easing: easingOf(shot.camera.ease), extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  const range = [0, Math.max(1, durationInFrames - 1)];
  const {from, to} = shot.camera;
  const cx = interpolate(frame, range, [from.x, to.x], opts);
  const cy = interpolate(frame, range, [from.y, to.y], opts);
  const s = interpolate(frame, range, [from.scale, to.scale], opts);

  const tr = shot.transition ?? 'cut';
  const fadeIn = tr === 'cut' ? 1 : interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  const fadeOut =
    tr === 'dip'
      ? interpolate(frame, [durationInFrames - 10, durationInFrames], [1, 0], {extrapolateLeft: 'clamp'})
      : 1;

  return (
    <div style={{position: 'absolute', inset: 0, background: '#000', opacity: Math.min(fadeIn, fadeOut)}}>
      <VoiceMouth voice={shot.voice}>
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: WIDTH,
            height: HEIGHT,
            transformOrigin: '0 0',
            transform: `translate(${WIDTH / 2}px, ${HEIGHT / 2}px) scale(${s}) translate(${-cx}px, ${-cy}px)`,
          }}
        >
          <Img
            src={staticFile(`backgrounds/${shot.bg}`)}
            style={{position: 'absolute', left: 0, top: 0, width: WIDTH, height: HEIGHT, objectFit: 'cover'}}
          />
          {shot.characters.map((cue) => {
            const def = characters[cue.id];
            return def ? <Character key={cue.id} def={def} cue={cue} /> : null;
          })}
        </div>
      </VoiceMouth>

      {shot.voice ? <Audio src={staticFile(`voice/${shot.voice}`)} /> : null}
      {(shot.sfx ?? []).map((fx, i) => (
        <Sequence key={i} from={Math.round(fx.atSec * fps)}>
          <Audio src={staticFile(`sfx/${fx.file}`)} volume={fx.volume ?? 0.6} />
        </Sequence>
      ))}
      {showCaptions && shot.line ? <Subtitle text={shot.line.text} /> : null}
    </div>
  );
};
