import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {ShotView} from './components/ShotView';
import type {StoryProps} from './types';

export const Story: React.FC<StoryProps> = ({shots, characters, shotFrames, bgm, bgmVolume, showCaptions}) => {
  let from = 0;
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      {bgm ? <Audio src={staticFile(`music/${bgm}`)} volume={bgmVolume ?? 0.12} loop /> : null}
      {shots.map((shot, i) => {
        const d = shotFrames[i] ?? 90;
        const node = (
          <Sequence key={shot.id} from={from} durationInFrames={d}>
            <ShotView shot={shot} characters={characters} durationInFrames={d} showCaptions={showCaptions} />
          </Sequence>
        );
        from += d;
        return node;
      })}
    </AbsoluteFill>
  );
};
