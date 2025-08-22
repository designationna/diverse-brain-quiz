import * as THREE from 'three'

export const AMOUNT_CHARACTERS = 200
export const cameraDistance = 100

export const CONFIG = {
  camera: { fov: 60, near: 0.1, far: 1000, position: new THREE.Vector3(0, cameraDistance, 0) },
  floor: { 
    width: 20, 
    height: 25, 
    color: 0xffffff 
  },
  light: { hemisphereIntensity: 1.2, directionalIntensity: 0.8, directionalPosition: new THREE.Vector3(10, 20, 10) },
  characters: {
    amount: AMOUNT_CHARACTERS,
    maxSpeed: 0.5,
  },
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
