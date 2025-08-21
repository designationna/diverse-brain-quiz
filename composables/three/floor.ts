import * as THREE from 'three'
import { GAP, AMOUNT_CHARACTERS } from '@/composables/three/config'

const FLOOR_SIZE = Math.ceil(Math.sqrt(AMOUNT_CHARACTERS))
const VOXEL_SIZE = GAP / 2

export class VoxelFloor {
  voxelMeshes: THREE.Mesh[] = []
  voxelStart: THREE.Vector3[] = []
  voxelTargets: THREE.Vector3[] = []
  voxelX: number[] = []
  elapsed = 0
  floorBuilding = true // true = build, false = vanish

  create(scene: THREE.Scene) {
    for (let x = 0; x < FLOOR_SIZE; x++) {
      for (let z = 0; z < FLOOR_SIZE; z++) {
        const geometry = new THREE.BoxGeometry(VOXEL_SIZE, 1, VOXEL_SIZE)
        const material = new THREE.MeshPhongMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: this.floorBuilding ? 0 : 1, // start based on state
        })
        const mesh = new THREE.Mesh(geometry, material)

        const targetX = (x - FLOOR_SIZE / 2) * VOXEL_SIZE
        const targetZ = (z - FLOOR_SIZE / 2) * VOXEL_SIZE
        const targetY = -1
        this.voxelTargets.push(new THREE.Vector3(targetX, targetY, targetZ))

        const startY = -10 + Math.random() * 5
        const startX = targetX + (Math.random() - 0.5) * 2
        const startZ = targetZ + (Math.random() - 0.5) * 2
        this.voxelStart.push(new THREE.Vector3(startX, startY, startZ))

        mesh.position.set(startX, startY, startZ)
        scene.add(mesh)
        this.voxelMeshes.push(mesh)

        this.voxelX.push(x)
      }
    }
  }

  animate(delta: number) {
    this.elapsed += delta
    const speed = 2
    const waveSpeed = 18.0

    // global wave progress (0 → 1)
    let globalProgress = (this.elapsed * waveSpeed) / FLOOR_SIZE
    globalProgress = Math.min(globalProgress, 1)

    this.voxelMeshes.forEach((voxel, i) => {
      const xIndex = this.voxelX[i]
      const threshold = xIndex / FLOOR_SIZE

      // For vanish, invert the wave direction
      const passed = this.floorBuilding
        ? globalProgress >= threshold
        : globalProgress >= 1 - threshold

      if (passed) {
        const target = this.floorBuilding ? this.voxelTargets[i] : this.voxelStart[i]
        voxel.position.lerp(target, delta * speed)

        const mat = voxel.material as THREE.MeshPhongMaterial
        const targetOpacity = this.floorBuilding ? 1 : 0
        mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, delta * speed)
      }
    })
  }

  // Call this to switch direction
  toggle() {
    this.floorBuilding = !this.floorBuilding
    this.elapsed = 0 // restart wave
  }
}
