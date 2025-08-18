import * as THREE from 'three'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { type Character, CONFIG, Phase } from '@/composables/three/config'
import { seek, generatePositionsForPhase, checkAllArrived } from '@/composables/three/helpers'

export class CharacterManager {
  characters: Character[] = []
  mixers: THREE.AnimationMixer[] = []
  currentPhase: Phase = Phase.LEFT
  phaseOrder: Phase[] = [Phase.CENTER, Phase.RIGHT]

  assignPositions(phase: Phase) {
    const positions = generatePositionsForPhase(phase)
    this.characters.forEach((char, i) => {
      char.target.copy(positions[i])
      char.arrived = false
      char.walk?.play()
      char.idle?.stop()
    })
  }

  nextPhase() {
    const nextIndex = (this.phaseOrder.indexOf(this.currentPhase) + 1) % this.phaseOrder.length
    this.currentPhase = this.phaseOrder[nextIndex]
    this.assignPositions(this.currentPhase)
  }

  createCharacter(gltf: THREE.Group, animations: THREE.AnimationClip[], position: THREE.Vector3): Character {
    const cloneModel = clone(gltf)
    cloneModel.position.copy(position)

    const mixer = new THREE.AnimationMixer(cloneModel)
    const walkClip = animations.find(a => a.name.toLowerCase().includes('run'))
    const idleClip = animations.find(a => a.name.toLowerCase().includes('idle'))
    const waveClip = animations.find(a => a.name.toLowerCase().includes('wave'))

    const walk = walkClip ? mixer.clipAction(walkClip) : undefined
    const idle = idleClip ? mixer.clipAction(idleClip) : undefined
    const wave = waveClip ? mixer.clipAction(waveClip) : undefined
    walk?.play()

    this.mixers.push(mixer)

    const char: Character = { mesh: cloneModel, velocity: new THREE.Vector3(), target: cloneModel.position.clone(), arrived: false, mixer, walk, idle, wave }
    this.characters.push(char)
    return char
  }

  update(camera: THREE.Camera) {
    const MIN_DIST = 0.8
    const COLLISION_FORCE = 0.05

    this.characters.forEach((char, i) => {
      if (char.arrived) return

      const separation = new THREE.Vector3()
      const alignment = new THREE.Vector3()
      const cohesion = new THREE.Vector3()
      const collisionAvoid = new THREE.Vector3()
      let neighborCount = 0

      this.characters.forEach((other, j) => {
        if (i === j) return
        const offset = other.mesh.position.clone().sub(char.mesh.position)
        const dist = offset.length()

        if (dist < CONFIG.characters.neighborRadius) {
          const sepStrength = Math.min(1 / (dist * dist), 1)
          separation.add(offset.clone().multiplyScalar(-sepStrength))
          alignment.add(other.velocity)
          cohesion.add(other.mesh.position)
          neighborCount++
        }

        const futurePos = char.mesh.position.clone().add(char.velocity)
        const otherFuture = other.mesh.position.clone().add(other.velocity)
        const futureDist = futurePos.distanceTo(otherFuture)
        if (futureDist < MIN_DIST && futureDist > 0) {
          const avoidDir = futurePos.clone().sub(otherFuture).normalize()
          collisionAvoid.add(avoidDir.multiplyScalar(COLLISION_FORCE / futureDist))
        }
      })

      if (neighborCount > 0) {
        alignment.divideScalar(neighborCount).normalize().multiplyScalar(CONFIG.characters.maxSpeed)
        cohesion.divideScalar(neighborCount).sub(char.mesh.position).normalize().multiplyScalar(CONFIG.characters.maxSpeed)
      }

      const seekForce = seek(char.mesh.position, char.velocity, char.target)

      char.velocity.add(seekForce)
      char.velocity.add(separation.multiplyScalar(CONFIG.characters.separationWeight))
      char.velocity.add(alignment.multiplyScalar(CONFIG.characters.alignmentWeight))
      char.velocity.add(cohesion.multiplyScalar(CONFIG.characters.cohesionWeight))
      char.velocity.add(collisionAvoid)

      char.velocity.clampLength(0, CONFIG.characters.maxSpeed)
      char.mesh.position.add(char.velocity)

      if (char.mesh.position.distanceTo(char.target) < CONFIG.characters.arriveThreshold) {
        char.arrived = true
        char.velocity.set(0, 0, 0)
        if (char.idle) {
          char.idle.play()
          char.walk?.stop()
          setTimeout(() => { char.idle?.stop(); char.wave?.play() })
        }
        char.mesh.lookAt(camera.position.clone().setY(0))
      } else if (char.velocity.lengthSq() > 0.0001) {
        char.mesh.lookAt(char.mesh.position.clone().add(char.velocity))
      }
    })

    if (checkAllArrived(this.characters)) setTimeout(() => this.nextPhase(), 1000)
  }
}
