<script setup lang="ts">
import { ref, onMounted } from 'vue'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { CONFIG, Phase } from '@/composables/three/config'
import { CharacterManager } from '@/composables/three/character'
import { VoxelFloor } from '@/composables/three/floor'
import { generatePositionsForPhase } from '@/composables/three/helpers'

const container = ref<HTMLElement | null>(null)
const voxelFloor = new VoxelFloor()
const characterManager = new CharacterManager()

onMounted(() => {
  if (!container.value) return

  const { scene, camera, renderer } = createScene(container.value)
  voxelFloor.create(scene)

  const loader = new GLTFLoader()
  loader.load('/models/character.glb',
    gltf => {
      const positions = generatePositionsForPhase(Phase.LEFT)
      for (let i = 0; i < CONFIG.characters.amount; i++) {
        const char = characterManager.createCharacter(gltf.scene, gltf.animations, positions[i])
        scene.add(char.mesh)
      }
      characterManager.assignPositions(Phase.CENTER)
    },
    undefined,
    err => console.error('Fehler beim Laden:', err)
  )

  let currentPhase = Phase.CENTER
  const phases = [Phase.CENTER, Phase.RIGHT]

  const clock = new THREE.Clock()
  const animate = () => {
    requestAnimationFrame(animate)
    const delta = clock.getDelta()
    characterManager.mixers.forEach(m => m.update(delta))
    const allArrived = characterManager.update(camera, currentPhase)
    if (allArrived && phases.indexOf(currentPhase) < phases.length - 1) {
      setTimeout(() => {
        const nextIndex = (phases.indexOf(currentPhase) + 1) % phases.length
        currentPhase = phases[nextIndex]
        characterManager.assignPositions(currentPhase)
      }, 1000)
    }

    if (allArrived && phases.indexOf(currentPhase) == phases.length - 1 && voxelFloor.floorBuilding) {
      voxelFloor.toggle()
    }
    voxelFloor.animate(delta)
    renderer.render(scene, camera)
  }
  animate()

  window.addEventListener('resize', () => {
    camera.aspect = container.value!.clientWidth / container.value!.clientHeight
    camera.updateProjectionMatrix()
    renderer.setSize(container.value!.clientWidth, container.value!.clientHeight)
  })
})

function createScene(container: HTMLElement) {
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(CONFIG.camera.fov, container.clientWidth / container.clientHeight, CONFIG.camera.near, CONFIG.camera.far)
  camera.position.copy(CONFIG.camera.position)
  camera.lookAt(0, 0, 0)

  const renderer = new THREE.WebGLRenderer({ antialias: true , alpha: true })
  renderer.setSize(container.clientWidth, container.clientHeight)
  container.appendChild(renderer.domElement)

  scene.add(new THREE.HemisphereLight(0xffffff, 0x444444, CONFIG.light.hemisphereIntensity))
  const dirLight = new THREE.DirectionalLight(0xffffff, CONFIG.light.directionalIntensity)
  dirLight.position.copy(CONFIG.light.directionalPosition)
  scene.add(dirLight)

  return { scene, camera, renderer }
}
</script>

<template>
  <div ref="container" class="w-full h-[1080px]" />
</template>
