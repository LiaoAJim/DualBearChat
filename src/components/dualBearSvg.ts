import koalaSvg from '../assets/characters/koala.svg?raw';
import koalaFaceDefaultSvg from '../assets/characters/koala_face.svg?raw';
import koalaFaceHappySvg from '../assets/characters/koala_face_開心.svg?raw';
import koalaFaceSighSvg from '../assets/characters/koala_face_嘆氣.svg?raw';
import koalaFaceShockSvg from '../assets/characters/koala_face_驚嚇.svg?raw';

import polarBearSvg from '../assets/characters/polar-bear.svg?raw';
import polarBearFaceDefaultSvg from '../assets/characters/polar-bear_face.svg?raw';
import polarBearFaceHappySvg from '../assets/characters/polar-bear_face_開心.svg?raw';
import polarBearFaceSighSvg from '../assets/characters/polar-bear_face_嘆氣.svg?raw';
import polarBearFaceShockSvg from '../assets/characters/polar-bear_face_驚嚇.svg?raw';

import dualCuddleSvg from '../assets/characters/dual-bear_頭靠在一起.svg?raw';
import dualHappySvg from '../assets/characters/dual-bear_一起開心.svg?raw';
import dualSighSvg from '../assets/characters/dual-bear_一起嘆氣.svg?raw';
import dualShockSvg from '../assets/characters/dual-bear_一起驚嚇.svg?raw';
import dualStackSvg from '../assets/characters/dual-bear_疊疊樂.svg?raw';

import bobaPropSvg from '../assets/props/珍奶.svg?raw';
import towelPropSvg from '../assets/props/毛巾.svg?raw';
import starPropSvg from '../assets/props/星星.svg?raw';
import sweatPropSvg from '../assets/props/汗滴.svg?raw';
import sighPropSvg from '../assets/props/嘆氣.svg?raw';

export type BearMood = 'default' | 'happy' | 'sigh' | 'shock';
export type DualGroupScene = 'cuddle' | 'happy' | 'sigh' | 'shock' | 'stack';
export type PropName = 'boba' | 'towel' | 'star' | 'sweat' | 'sigh';

export const CHARACTER_SVGS = {
  koala: koalaSvg,
  polarBear: polarBearSvg,
  koalaFace: {
    default: koalaFaceDefaultSvg,
    happy: koalaFaceHappySvg,
    sigh: koalaFaceSighSvg,
    shock: koalaFaceShockSvg,
  },
  polarBearFace: {
    default: polarBearFaceDefaultSvg,
    happy: polarBearFaceHappySvg,
    sigh: polarBearFaceSighSvg,
    shock: polarBearFaceShockSvg,
  },
  dualGroup: {
    cuddle: dualCuddleSvg,
    happy: dualHappySvg,
    sigh: dualSighSvg,
    shock: dualShockSvg,
    stack: dualStackSvg,
  },
} as const;

export const PROP_SVGS: Record<PropName, string> = {
  boba: bobaPropSvg,
  towel: towelPropSvg,
  star: starPropSvg,
  sweat: sweatPropSvg,
  sigh: sighPropSvg,
};

/**
 * 產生 Act 1 Hero 區雙熊面對面舞台，並點綴漂浮道具
 */
export function createHeroStageSvg(): string {
  return `
    <div class="hero-stage-pair" aria-label="DualBearChat 雙熊舞台">
      <div class="hero-prop hero-prop--boba" aria-hidden="true">${PROP_SVGS.boba}</div>
      <div class="hero-prop hero-prop--star" aria-hidden="true">${PROP_SVGS.star}</div>
      <div class="hero-prop hero-prop--sweat" aria-hidden="true">${PROP_SVGS.sweat}</div>
      <div class="hero-stage-bear hero-stage-bear--empathy">${CHARACTER_SVGS.koala}</div>
      <div class="hero-stage-bear hero-stage-bear--logic">${CHARACTER_SVGS.polarBear}</div>
    </div>
  `;
}

/**
 * 產生 Act 3 雙熊視角表情頭像
 */
export function createBearAvatarSvg(
  variant: 'logic' | 'empathy',
  mood: BearMood = 'default'
): string {
  if (variant === 'logic') {
    return CHARACTER_SVGS.polarBearFace[mood];
  }
  return CHARACTER_SVGS.koalaFace[mood];
}

/**
 * 取得雙熊合照 SVG
 */
export function createDualGroupSvg(scene: DualGroupScene): string {
  return CHARACTER_SVGS.dualGroup[scene];
}
