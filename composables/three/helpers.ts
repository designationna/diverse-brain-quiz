import * as THREE from 'three'
import { CONFIG, type Character, Phase, GAP } from '@/composables/three/config'

export const seek = (current: THREE.Vector3, velocity: THREE.Vector3, target: THREE.Vector3): THREE.Vector3 => {
  const desired = target.clone().sub(current)
  const dist = desired.length()
  if (dist < CONFIG.characters.arriveThreshold) return new THREE.Vector3()
  desired.normalize().multiplyScalar(CONFIG.characters.maxSpeed)
  return desired.sub(velocity).clampLength(0, CONFIG.characters.maxForce)
}

export const checkAllArrived = (characters: Character[]) => characters.length && characters.every(c => c.arrived)

export const generatePositionsForPhase = (phase: Phase): THREE.Vector3[] => {
  const width = CONFIG.floor.width / 3
  const depth = CONFIG.floor.height
  let xStart = 0
  switch (phase) {
    case Phase.LEFT: xStart = -CONFIG.floor.width / 2; break
    case Phase.CENTER: xStart = -width / 2; break
    case Phase.RIGHT: xStart = width / 2; break
  }

  const cols = Math.ceil(Math.sqrt(CONFIG.characters.amount))
  const rows = Math.ceil(CONFIG.characters.amount / cols)
  const positions: THREE.Vector3[] = []

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (positions.length >= CONFIG.characters.amount) break
      const x = xStart + c * GAP
      const z = -depth / 2 + r * GAP
      positions.push(new THREE.Vector3(x, 0, z))
    }
  }

  // Shuffle positions
  for (let i = positions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[positions[i], positions[j]] = [positions[j], positions[i]]
  }

  return positions
}
