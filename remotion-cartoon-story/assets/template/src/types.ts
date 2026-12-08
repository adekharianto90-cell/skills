export type Mouth = 'closed' | 'small' | 'open';

export type CameraKey = {x: number; y: number; scale: number};

export type CameraMove = {
  /** Titik dunia (px, koordinat plate 1920x1080) yang berada di tengah layar. */
  from: CameraKey;
  to: CameraKey;
  ease?: 'linear' | 'inOut' | 'out';
};

export type Sprite = {
  closed: string;
  small: string;
  open: string;
  blink?: string;
};

export type CharacterDef = {
  name: string;
  /** Nama suara edge-tts, mis. id-ID-ArdiNeural / id-ID-GadisNeural. */
  voice?: string;
  /** Path relatif terhadap public/characters. Kunci = nama pose. */
  sprites: Record<string, Sprite>;
};

export type CharacterCue = {
  id: string;
  pose: string;
  /** Posisi KAKI karakter di koordinat dunia (px). */
  x: number;
  y: number;
  /** Tinggi karakter di dunia (px). */
  height: number;
  flip?: boolean;
  speaking?: boolean;
  enter?: 'none' | 'fade' | 'slideLeft' | 'slideRight';
};

export type Shot = {
  id: string;
  /** File di public/backgrounds (sertakan ekstensi). */
  bg: string;
  /** File di public/voice. Durasi shot mengikuti durasi audio ini. */
  voice?: string;
  line?: {speaker: string; text: string};
  minSec?: number;
  holdSec?: number;
  camera: CameraMove;
  characters: CharacterCue[];
  transition?: 'cut' | 'fade' | 'dip';
  sfx?: {file: string; atSec: number; volume?: number}[];
};

export type StoryProps = {
  shots: Shot[];
  characters: Record<string, CharacterDef>;
  /** Diisi otomatis oleh calculateMetadata. */
  shotFrames: number[];
  bgm?: string;
  bgmVolume?: number;
  showCaptions: boolean;
};
