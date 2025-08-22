import * as THREE from 'three'
import { CONFIG, type Character, Phase } from '@/composables/three/config'

export function seek(char: Character, _desired: THREE.Vector3): THREE.Vector3 {
  const current = char.mesh.position
  const velocity = char.velocity
  const target = char.target
  _desired.copy(target).sub(current)

  // Geschwindigkeit abhängig von Distanz reduzieren
  let speed = CONFIG.characters.maxSpeed

  _desired.normalize().multiplyScalar(speed)
  return _desired.sub(velocity)
}

export const arrive = (char: Character) => {
  char.arrived = true
  char.velocity.set(0, 0, 0)
}

export const checkAllArrived = (characters: Character[]) => characters.length && characters.every(c => c.arrived)

export const generatePositionsForPhase = (phase: Phase, renderer: THREE.WebGLRenderer): THREE.Vector3[] => {
  const positions: THREE.Vector3[] = []

  const camera = CONFIG.camera
  const distance = Math.abs(camera.position.y)
  const size = renderer.getSize(new THREE.Vector2())
  const aspect = size.x / size.y

  const worldHeight = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * distance
  const worldWidth = worldHeight * aspect

  const zTop = camera.position.z + worldHeight / 2
  const zBottom = camera.position.z - worldHeight / 2

  // Define offscreen band edges
  const padding = 5 // units outside screen
  const xStart = phase === Phase.LEFT
    ? camera.position.x - worldWidth / 2 - padding
    : camera.position.x + worldWidth / 2 + padding
  const xEnd = phase === Phase.LEFT
    ? xStart - 5 // extend band to the left
    : xStart + 5 // extend band to the right

  const numChars = CONFIG.characters.amount
  const spread = Math.sqrt(Math.sqrt(CONFIG.characters.amount))

  for (let i = 0; i < numChars; i++) {
    // Evenly distribute across band
    const t = numChars === 1 ? 0.5 : i / (numChars - 1) // normalized position
    const x = THREE.MathUtils.lerp(xStart, xEnd * spread, t)

    const z = zBottom + Math.random() * (zTop - zBottom)
    positions.push(new THREE.Vector3(x, 0, z))
  }

  // Shuffle for chaotic walking order
  for (let i = positions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[positions[i], positions[j]] = [positions[j], positions[i]]
  }

  return positions
}


