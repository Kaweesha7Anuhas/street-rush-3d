import * as THREE from 'three'

export class HeroScene {
  private container: HTMLElement
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private renderer: THREE.WebGLRenderer
  private animationFrameId: number = 0

  // Objects to animate
  private coins: THREE.Mesh[] = []
  private skaterGroup: THREE.Group = new THREE.Group()

  constructor(container: HTMLElement) {
    this.container = container
    this.scene = new THREE.Scene()

    // 1. Camera (Field of View, Aspect Ratio, Near Clip, Far Clip)
    this.camera = new THREE.PerspectiveCamera(
      45,
      this.container.clientWidth / this.container.clientHeight,
      0.1,
      100,
    )
    this.camera.position.set(-4, 3, 6)
    this.camera.lookAt(0, 1, 0)

    // 2. Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)) // Cap DPR for mobile performance
    this.renderer.shadowMap.enabled = true
    this.container.appendChild(this.renderer.domElement)

    // 3. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    this.scene.add(ambientLight)

    const dirLight = new THREE.DirectionalLight(0xd8ff42, 2) // Electric Lime light
    dirLight.position.set(5, 10, 5)
    dirLight.castShadow = true
    dirLight.shadow.mapSize.width = 1024
    dirLight.shadow.mapSize.height = 1024
    this.scene.add(dirLight)

    // 4. Build the Scene
    this.buildEnvironment()
    this.buildSkater()
    this.buildCoins()

    // 5. Start Animation
    this.animate()

    // 6. Handle Resize
    window.addEventListener('resize', this.onWindowResize)
  }

  private buildEnvironment() {
    // Road
    const roadGeo = new THREE.PlaneGeometry(20, 40)
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x101217, roughness: 0.8 }) // Asphalt Black
    const road = new THREE.Mesh(roadGeo, roadMat)
    road.rotation.x = -Math.PI / 2
    road.receiveShadow = true
    this.scene.add(road)

    // Lime Lane Markings
    const lineGeo = new THREE.PlaneGeometry(0.2, 40)
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xd8ff42 })
    const line1 = new THREE.Mesh(lineGeo, lineMat)
    line1.rotation.x = -Math.PI / 2
    line1.position.set(-2, 0.01, 0)
    const line2 = line1.clone()
    line2.position.set(2, 0.01, 0)
    this.scene.add(line1, line2)

    // Buildings (Procedural Boxes)
    const bldgMat = new THREE.MeshStandardMaterial({ color: 0x1a1c23, roughness: 0.9 }) // Surface color
    for (let i = 0; i < 6; i++) {
      const height = Math.random() * 4 + 2
      const width = Math.random() * 2 + 1.5
      const bldgGeo = new THREE.BoxGeometry(width, height, width)
      const bldg = new THREE.Mesh(bldgGeo, bldgMat)

      // Place buildings on left and right sides of the road
      const side = i % 2 === 0 ? 1 : -1
      bldg.position.set(side * (Math.random() * 3 + 4), height / 2, (Math.random() - 0.5) * 20)
      bldg.castShadow = true
      bldg.receiveShadow = true
      this.scene.add(bldg)
    }
  }

  private buildSkater() {
    // Skater Body (Placeholder shapes)
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f0 }) // Off White
    const boardMat = new THREE.MeshStandardMaterial({ color: 0x5495d9 }) // Cool Blue

    // Board
    const boardGeo = new THREE.BoxGeometry(0.6, 0.1, 1.8)
    const board = new THREE.Mesh(boardGeo, boardMat)
    board.position.y = 0.1
    board.castShadow = true
    this.skaterGroup.add(board)

    // Body
    const bodyGeo = new THREE.CapsuleGeometry(0.3, 0.8, 4, 8)
    const body = new THREE.Mesh(bodyGeo, bodyMat)
    body.position.y = 0.8
    body.castShadow = true
    this.skaterGroup.add(body)

    // Head
    const headGeo = new THREE.SphereGeometry(0.25, 16, 16)
    const head = new THREE.Mesh(headGeo, bodyMat)
    head.position.y = 1.6
    head.castShadow = true
    this.skaterGroup.add(head)

    this.skaterGroup.position.set(0, 0, 0)
    this.scene.add(this.skaterGroup)
  }

  private buildCoins() {
    const coinMat = new THREE.MeshStandardMaterial({
      color: 0xffd700, // Gold
      metalness: 0.8,
      roughness: 0.2,
    })

    for (let i = 0; i < 5; i++) {
      const coinGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.05, 16)
      const coin = new THREE.Mesh(coinGeo, coinMat)
      // Rotate so the flat side faces the camera
      coin.rotation.x = Math.PI / 2
      coin.position.set((Math.random() - 0.5) * 3, 0.8, -i * 2 - 2)
      coin.castShadow = true
      this.coins.push(coin)
      this.scene.add(coin)
    }
  }

  private onWindowResize = () => {
    this.camera.aspect = this.container.clientWidth / this.container.clientHeight
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight)
  }

  private animate = () => {
    this.animationFrameId = requestAnimationFrame(this.animate)

    // Animate coins spinning
    this.coins.forEach((coin) => {
      coin.rotation.z += 0.02
    })

    // Subtle skater bobbing
    const time = Date.now() * 0.002
    this.skaterGroup.position.y = Math.sin(time) * 0.05

    this.renderer.render(this.scene, this.camera)
  }

  // Crucial: Cleanup function to prevent memory leaks
  public dispose() {
    cancelAnimationFrame(this.animationFrameId)
    window.removeEventListener('resize', this.onWindowResize)

    // Dispose geometries and materials
    this.scene.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.geometry.dispose()
        if (Array.isArray(object.material)) {
          object.material.forEach((m) => m.dispose())
        } else {
          object.material.dispose()
        }
      }
    })

    this.renderer.dispose()
    this.container.removeChild(this.renderer.domElement)
  }
}
