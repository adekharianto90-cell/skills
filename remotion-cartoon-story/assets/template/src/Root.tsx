import React from 'react';
import {Composition, staticFile} from 'remotion';
import type {CalculateMetadataFunction} from 'remotion';
import {getAudioDurationInSeconds} from '@remotion/media-utils';
import {FPS, HEIGHT, WIDTH} from './config';
import {Story} from './Story';
import storyJson from './data/story.json';
import type {StoryProps} from './types';

const defaultProps = {...(storyJson as unknown as StoryProps), shotFrames: []} as StoryProps;

/** Durasi tiap shot = durasi audio suara + jeda (atau minSec bila tanpa suara). */
const calculateMetadata: CalculateMetadataFunction<StoryProps> = async ({props}) => {
  const shotFrames = await Promise.all(
    props.shots.map(async (shot) => {
      let sec = shot.minSec ?? 2;
      if (shot.voice) {
        const d = await getAudioDurationInSeconds(staticFile(`voice/${shot.voice}`));
        sec = Math.max(sec, d + (shot.holdSec ?? 0.6));
      }
      return Math.max(1, Math.round(sec * FPS));
    }),
  );
  const durationInFrames = Math.max(1, shotFrames.reduce((a, b) => a + b, 0));
  return {durationInFrames, props: {...props, shotFrames}};
};

export const Root: React.FC = () => (
  <Composition
    id="Story"
    component={Story}
    width={WIDTH}
    height={HEIGHT}
    fps={FPS}
    durationInFrames={90}
    defaultProps={defaultProps}
    calculateMetadata={calculateMetadata}
  />
);
