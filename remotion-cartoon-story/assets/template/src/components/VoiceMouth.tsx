import React, {createContext, useContext} from 'react';
import {staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {useAudioData, visualizeAudio} from '@remotion/media-utils';
import {MOUTH} from '../config';
import type {Mouth} from '../types';

const MouthContext = createContext<Mouth>('closed');

export const useMouth = () => useContext(MouthContext);

/** Menghitung bentuk mulut dari audio suara shot, lalu membagikannya lewat context. */
const AudioDriven: React.FC<{src: string; children: React.ReactNode}> = ({src, children}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const audioData = useAudioData(src);

  let mouth: Mouth = 'closed';
  if (audioData) {
    // Sampel tiap holdFrames supaya mulut tidak bergetar tiap frame.
    const sampleFrame = Math.floor(frame / MOUTH.holdFrames) * MOUTH.holdFrames;
    const bins = visualizeAudio({audioData, frame: sampleFrame, fps, numberOfSamples: 64});
    const low = bins.slice(0, MOUTH.bins);
    const avg = low.reduce((a, b) => a + b, 0) / Math.max(1, low.length);
    const level = Math.min(1, avg * MOUTH.gain);
    mouth = level >= MOUTH.openAt ? 'open' : level >= MOUTH.smallAt ? 'small' : 'closed';
  }
  return <MouthContext.Provider value={mouth}>{children}</MouthContext.Provider>;
};

export const VoiceMouth: React.FC<{voice?: string; children: React.ReactNode}> = ({voice, children}) => {
  if (!voice) {
    return <MouthContext.Provider value="closed">{children}</MouthContext.Provider>;
  }
  return <AudioDriven src={staticFile(`voice/${voice}`)}>{children}</AudioDriven>;
};
