import * as THREE from 'three'
import { GAP, AMOUNT_CHARACTERS } from '@/composables/three/config'

const FLOOR_SIZE = Math.ceil(Math.sqrt(AMOUNT_CHARACTERS))
const VOXEL_SIZE = GAP / 2

export class VoxelFloor {
  voxelMeshes: THREE.Mesh[] = []
  voxelStart: THREE.Vector3[] = []
  voxelTargets: THREE.Vector3[] = []
  floorBuilding = true

  create(scene: THREE.Scene) {
    const material = new THREE.MeshPhongMaterial({ color: 0xffffff })
    for (let x = 0; x < FLOOR_SIZE; x++) {
      for (let z = 0; z < FLOOR_SIZE; z++) {
        const geometry = new THREE.BoxGeometry(VOXEL_SIZE, 1, VOXEL_SIZE)
        const mesh = new THREE.Mesh(geometry, material)

        const targetX = (x - FLOOR_SIZE / 2) * VOXEL_SIZE
        const targetZ = (z - FLOOR_SIZE / 2) * VOXEL_SIZE
        const targetY = -1
        this.voxelTargets.push(new THREE.Vector3(targetX, targetY, targetZ))

        const startY = -5 + Math.random() * 5
        const startX = targetX + (Math.random() - 0.5) * 2
        const startZ = targetZ + (Math.random() - 0.5) * 2
        this.voxelStart.push(new THREE.Vector3(startX, startY, startZ))

        mesh.position.set(startX, startY, startZ)
        scene.add(mesh)
        this.voxelMeshes.push(mesh)
      }
    }
  }

  animate(delta: number) {
    const speed = 2
    this.voxelMeshes.forEach((voxel, i) => {
      const target = this.floorBuilding ? this.voxelTargets[i] : this.voxelStart[i]
      voxel.position.lerp(target, delta * speed)
    })
  }
}
