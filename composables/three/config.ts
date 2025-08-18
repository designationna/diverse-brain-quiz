import * as THREE from 'three'

export const AMOUNT_CHARACTERS = 100
export const GAP = 8
export const cameraDistance = (Math.ceil(Math.sqrt(AMOUNT_CHARACTERS)) - 1) * GAP

export const CONFIG = {
  camera: { fov: 60, near: 0.1, far: 1000, position: new THREE.Vector3(0, cameraDistance, cameraDistance) },
  floor: { 
    width: (Math.ceil(Math.sqrt(AMOUNT_CHARACTERS)) - 1) * GAP * 3, 
    height: (Math.ceil(Math.sqrt(AMOUNT_CHARACTERS)) - 1) * GAP, 
    color: 0xffffff 
  },
  light: { hemisphereIntensity: 1.2, directionalIntensity: 0.8, directionalPosition: new THREE.Vector3(10, 20, 10) },
  characters: {
    amount: AMOUNT_CHARACTERS,
    maxSpeed: 0.25 + 0.004 * Math.sqrt(AMOUNT_CHARACTERS),
    maxForce: 0.003 + 0.0002 * Math.sqrt(AMOUNT_CHARACTERS),
    neighborRadius: 2.5,
    separationWeight: 0.4,
    alignmentWeight: 0.05,
    cohesionWeight: 0.5,
    arriveThreshold: 0.25,
  },
  phases: {
    leftDelay: 500,
    centerDelay: 2000,
    rightDelay: 2000
  }
}

export enum Phase {
  LEFT = 'left',
  CENTER = 'center',
  RIGHT = 'right'
}

export interface Character {
  mesh: THREE.Object3D
  velocity: THREE.Vector3
  target: THREE.Vector3
  arrived: boolean
  mixer: THREE.AnimationMixer
  walk?: THREE.AnimationAction
  idle?: THREE.AnimationAction
  wave?: THREE.AnimationAction
}
