import * as THREE from 'three'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'
import { type Character, CONFIG, Phase } from '@/composables/three/config'
import { seek, generatePositionsForPhase, checkAllArrived, arrive } from '@/composables/three/helpers'

export class CharacterManager {
  characters: Character[] = []
  mixers: THREE.AnimationMixer[] = []
  
  _desired = new THREE.Vector3()
  _targetDir = new THREE.Vector3()

  assignPositions(phase: Phase) {
    const positions = generatePositionsForPhase(phase)
    this.characters.forEach((char, i) => {
      char.target.copy(positions[i])
      char.arrived = false
      char.walk?.play()
      char.idle?.stop()
    })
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

    const char: Character = { 
      mesh: cloneModel, 
      velocity: new THREE.Vector3(), 
      target: cloneModel.position.clone(), 
      arrived: false, 
      mixer, 
      walk, 
      idle, 
      wave 
    }
    this.characters.push(char)
    return char
  }

  update(camera: THREE.Camera, phase: Phase) {
    this.characters.forEach((char) => {
      // Bewegung
      const force = seek(char, this._desired)
      char.velocity.add(force).clampLength(0, CONFIG.characters.maxSpeed)
      char.mesh.position.add(char.velocity)

      // Prüfen ob angekommen
      if (char.mesh.position.distanceTo(char.target) < CONFIG.characters.arriveThreshold) {
        arrive(char)
      } else if (char.velocity.lengthSq() > 1e-4) {
        this._targetDir.copy(char.velocity).normalize().add(char.mesh.position)
        char.mesh.lookAt(this._targetDir)
      }
    })

    return checkAllArrived(this.characters)
  }
}
