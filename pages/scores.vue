<script setup lang="ts">
import { onMounted, ref } from 'vue'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js'

const container = ref<HTMLElement | null>(null)
const AMOUNT_CHARACTERS = 100
const GAP = 8
// ----------------- CONFIG -----------------
const Padding = 10
const cameraDistance = (Math.ceil(Math.sqrt(AMOUNT_CHARACTERS)) - 1) * GAP

const CONFIG = {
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


// ----------------- TYPES -----------------
interface Character {
  mesh: THREE.Object3D
  velocity: THREE.Vector3
  target: THREE.Vector3
  arrived: boolean
  mixer: THREE.AnimationMixer
  walk?: THREE.AnimationAction
  idle?: THREE.AnimationAction
  wave?: THREE.AnimationAction
}

// ----------------- STATE -----------------
const mixers: THREE.AnimationMixer[] = []
const characters: Character[] = []

enum Phase {
  LEFT = 'left',
  CENTER = 'center',
  RIGHT = 'right'
}
let currentPhase: Phase = Phase.LEFT
const phaseOrder: Phase[] = [Phase.CENTER, Phase.RIGHT]

// ----------------- HELPERS -----------------
const seek = (current: THREE.Vector3, velocity: THREE.Vector3, target: THREE.Vector3): THREE.Vector3 => {
  const desired = target.clone().sub(current)
  const dist = desired.length()
  if (dist < CONFIG.characters.arriveThreshold) return new THREE.Vector3()
  desired.normalize().multiplyScalar(CONFIG.characters.maxSpeed)
  return desired.sub(velocity).clampLength(0, CONFIG.characters.maxForce)
}

const checkAllArrived = () => characters.length && characters.every(c => c.arrived)

const generatePositionsForPhase = (phase: Phase): THREE.Vector3[] => {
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

  for (let i = positions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[positions[i], positions[j]] = [positions[j], positions[i]]
  }

  return positions
}

const assignPositionsToCharacters = (phase: Phase) => {
  const positions = generatePositionsForPhase(phase)
  characters.forEach((char, i) => {
    char.target.copy(positions[i])
    char.arrived = false
    char.walk?.play()
    char.idle?.stop()
  })
}

const nextPhase = () => {
  const nextIndex = (phaseOrder.indexOf(currentPhase) + 1) % phaseOrder.length
  currentPhase = phaseOrder[nextIndex]
  assignPositionsToCharacters(currentPhase)
}

// ----------------- SCENE & CHARACTERS -----------------
const createScene = () => {
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(
    CONFIG.camera.fov,
    container.value!.clientWidth / container.value!.clientHeight,
    CONFIG.camera.near,
    CONFIG.camera.far
  )
  camera.position.copy(CONFIG.camera.position)
  camera.lookAt(0, 0, 0)

  const renderer = new THREE.WebGLRenderer({ antialias: true , alpha: true})
  renderer.setSize(container.value!.clientWidth, container.value!.clientHeight)
  container.value!.appendChild(renderer.domElement)

  scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, CONFIG.light.hemisphereIntensity))
  const dirLight = new THREE.DirectionalLight(0xffffff, CONFIG.light.directionalIntensity)
  dirLight.position.copy(CONFIG.light.directionalPosition)
  scene.add(dirLight)

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(CONFIG.floor.width + Padding, CONFIG.floor.height + Padding),
    new THREE.MeshPhongMaterial({ color: CONFIG.floor.color })
  )
  floor.rotation.x = -Math.PI / 2
  scene.add(floor)

  return { scene, camera, renderer }
}

const createCharacter = (gltf: THREE.Group, animations: THREE.AnimationClip[], position: THREE.Vector3) => {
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

  mixers.push(mixer)

  return { mesh: cloneModel, velocity: new THREE.Vector3(), target: cloneModel.position.clone(), arrived: false, mixer, walk, idle, wave } as Character
}


const updateCharacters = (camera: THREE.Camera) => {
  const MIN_DIST = 0.8                         // minimale Distanz zwischen Characters
  const COLLISION_FORCE = 0.05                 // Stärke der Kollisionsvermeidung

  characters.forEach((char, i) => {
    if (char.arrived) return

    const separation = new THREE.Vector3()
    const alignment = new THREE.Vector3()
    const cohesion = new THREE.Vector3()
    const collisionAvoid = new THREE.Vector3()
    let neighborCount = 0

    characters.forEach((other, j) => {
      if (i === j) return
      const offset = other.mesh.position.clone().sub(char.mesh.position)
      const dist = offset.length()

      if (dist < CONFIG.characters.neighborRadius) {
        // Separation, Alignment, Cohesion
        const sepStrength = Math.min(1 / (dist * dist), 1)
        separation.add(offset.clone().multiplyScalar(-sepStrength))
        alignment.add(other.velocity)
        cohesion.add(other.mesh.position)
        neighborCount++
      }

      // Collision-Avoidance: zukünftige Position prüfen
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

    // Gesamtkräfte berechnen
    char.velocity.add(seekForce)
    char.velocity.add(separation.multiplyScalar(CONFIG.characters.separationWeight))
    char.velocity.add(alignment.multiplyScalar(CONFIG.characters.alignmentWeight))
    char.velocity.add(cohesion.multiplyScalar(CONFIG.characters.cohesionWeight))
    char.velocity.add(collisionAvoid)

    char.velocity.clampLength(0, CONFIG.characters.maxSpeed)
    char.mesh.position.add(char.velocity)

    // Ziel erreicht?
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

  if (checkAllArrived()) setTimeout(() => nextPhase(), 1000)
}




// ----------------- MOUNT -----------------
onMounted(() => {
  if (!container.value) return

  const { scene, camera, renderer } = createScene()
  const loader = new GLTFLoader()

  loader.load(
    '/models/character.glb',
    gltf => {
      const positions = generatePositionsForPhase(Phase.LEFT)
      for (let i = 0; i < CONFIG.characters.amount; i++) {
        const char = createCharacter(gltf.scene, gltf.animations, positions[i])
        scene.add(char.mesh)
        characters.push(char)
      }
      currentPhase = Phase.CENTER
      assignPositionsToCharacters(currentPhase)
    },
    undefined,
    err => console.error('Fehler beim Laden:', err)
  )

  const clock = new THREE.Clock()
  const animate = () => {
    requestAnimationFrame(animate)
    const delta = clock.getDelta()
    mixers.forEach(m => m.update(delta))
    updateCharacters(camera)
    renderer.render(scene, camera)
  }
  animate()

  window.addEventListener('resize', () => {
    camera.aspect = container.value!.clientWidth / container.value!.clientHeight
    camera.updateProjectionMatrix()
    renderer.setSize(container.value!.clientWidth, container.value!.clientHeight)
  })
})
</script>

<template>
  <div ref="container" class="w-full h-[1080px]" />
</template>
