import * as THREE from 'three'

const VOXEL_SIZE = 5

export class VoxelFloor {
  voxelMeshes: THREE.Mesh[] = []
  voxelStart: THREE.Vector3[] = []
  voxelTargets: THREE.Vector3[] = []
  voxelX: number[] = []
  elapsed = 0
  floorBuilding = true
  scene!: THREE.Scene
  camera!: THREE.PerspectiveCamera
  renderer!: THREE.WebGLRenderer
  FLOOR_SIZE_X = 0
  FLOOR_SIZE_Z = 0

  constructor(scene: THREE.Scene, camera: THREE.PerspectiveCamera, renderer: THREE.WebGLRenderer) {
    this.scene = scene
    this.camera = camera
    this.renderer = renderer
    this.createFloor()
    window.addEventListener('resize', () => this.onResize())
  }

  private computeWorldSize() {
    const { width, height } = this.renderer.getSize(new THREE.Vector2())
    const aspect = width / height
    const distance = Math.abs(this.camera.position.y)
    const worldHeight = 2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * distance
    const worldWidth = worldHeight * aspect
    return { worldWidth, worldHeight }
  }

  private createFloor() {
    const { worldWidth, worldHeight } = this.computeWorldSize()

    this.FLOOR_SIZE_X = Math.ceil(worldWidth / VOXEL_SIZE) + 2
    this.FLOOR_SIZE_Z = Math.ceil(worldHeight / VOXEL_SIZE) + 2

    const cameraX = this.camera.position.x
    const cameraZ = this.camera.position.z

    for (let x = 0; x < this.FLOOR_SIZE_X; x++) {
      for (let z = 0; z < this.FLOOR_SIZE_Z; z++) {
        const geometry = new THREE.BoxGeometry(VOXEL_SIZE, 1, VOXEL_SIZE)
        const material = new THREE.MeshPhongMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: this.floorBuilding ? 0 : 1,
        })
        const mesh = new THREE.Mesh(geometry, material)

        const targetX = cameraX + (x - this.FLOOR_SIZE_X / 2) * VOXEL_SIZE
        const targetZ = cameraZ + (z - this.FLOOR_SIZE_Z / 2) * VOXEL_SIZE
        const targetY = -1
        this.voxelTargets.push(new THREE.Vector3(targetX, targetY, targetZ))

        const startY = -10 + Math.random() * 5
        const startX = targetX + (Math.random() - 0.5) * 2
        const startZ = targetZ + (Math.random() - 0.5) * 2
        this.voxelStart.push(new THREE.Vector3(startX, startY, startZ))

        mesh.position.set(startX, startY, startZ)
        this.scene.add(mesh)
        this.voxelMeshes.push(mesh)
        this.voxelX.push(x)
      }
    }
  }

  private onResize() {
    // Remove old meshes
    this.voxelMeshes.forEach(m => this.scene.remove(m))
    this.voxelMeshes = []
    this.voxelStart = []
    this.voxelTargets = []
    this.voxelX = []

    this.createFloor()
    this.elapsed = 0
  }

  animate(delta: number) {
  this.elapsed += delta
  const speed = 5
  const waveSpeed = 18.0

  let globalProgress = (this.elapsed * waveSpeed) / this.FLOOR_SIZE_X
  globalProgress = Math.min(globalProgress, 1)

  this.voxelMeshes.forEach((voxel, i) => {
    const xIndex = this.voxelX[i]
    const threshold = xIndex / Math.max(...this.voxelX)

    const passed = this.floorBuilding
      ? globalProgress >= threshold
      : globalProgress >= 1 - threshold

    if (passed) {
      const target = this.floorBuilding ? this.voxelTargets[i] : this.voxelStart[i]
      voxel.position.lerp(target, delta * speed)

      // Snap position if very close to target
      if (voxel.position.distanceToSquared(target) < 0.01) {
        voxel.position.copy(target)
      }

      const mat = voxel.material as THREE.MeshPhongMaterial
      const targetOpacity = this.floorBuilding ? 1 : 0
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, delta * speed)

      // Snap opacity if very close
      if (Math.abs(mat.opacity - targetOpacity) < 0.01) {
        mat.opacity = targetOpacity
      }
    }
  })
}


  toggle() {
    this.floorBuilding = !this.floorBuilding
    this.elapsed = 0
  }
}
