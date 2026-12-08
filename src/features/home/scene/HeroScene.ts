import * as THREE from 'three'

export class HeroScene {
  private container: HTMLElement
  private scene: THREE.Scene
  private camera: THREE.PerspectiveCamera
  private renderer: THREE.WebGLRenderer
  private animationFrameId: number = 0

  private coins: THREE.Mesh[] = []
  private skaterGroup: THREE.Group = new THREE.Group()

  // Mouse tracking for parallax
  private mouseX: number = 0
  private mouseY: number = 0
  private targetCameraX: number = -4
  private targetCameraY: number = 3

  constructor(container: HTMLElement) {
    this.container = container
    this.scene = new THREE.Scene()

    // Add dark cinematic fog
    this.scene.fog = new THREE.FogExp2(0x101217, 0.03) // Asphalt Black fog

    // Camera
    this.camera = new THREE.PerspectiveCamera(
      45,
      this.container.clientWidth / this.container.clientHeight,
      0.1,
      100,
    )
    this.camera.position.set(-4, 3, 6)
    this.camera.lookAt(0, 1, -5)

    // Renderer
    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight)
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    this.renderer.shadowMap.enabled = true
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap
    this.container.appendChild(this.renderer.domElement)

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4) // Lower ambient for contrast
    this.scene.add(ambientLight)

    const dirLight = new THREE.DirectionalLight(0xd8ff42, 1.5)
    dirLight.position.set(5, 10, 5)
    dirLight.castShadow = true
    dirLight.shadow.mapSize.width = 1024
    dirLight.shadow.mapSize.height = 1024
    this.scene.add(dirLight)

    // Glowing light from the coins/skater
    const pointLight = new THREE.PointLight(0xffd700, 2, 10) // Gold glow
    pointLight.position.set(0, 1, 0)
    this.scene.add(pointLight)

    this.buildEnvironment()
    this.buildSkater()
    this.buildCoins()

    this.animate()

    window.addEventListener('resize', this.onWindowResize)
    this.container.addEventListener('mousemove', this.onMouseMove)
  }

  private buildEnvironment() {
    // Road
    const roadGeo = new THREE.PlaneGeometry(20, 60)
    const roadMat = new THREE.MeshStandardMaterial({ color: 0x101217, roughness: 0.8 })
    const road = new THREE.Mesh(roadGeo, roadMat)
    road.rotation.x = -Math.PI / 2
    road.receiveShadow = true
    this.scene.add(road)

    // Lime Lane Markings
    const lineGeo = new THREE.PlaneGeometry(0.2, 60)
    const lineMat = new THREE.MeshBasicMaterial({ color: 0xd8ff42 })
    const line1 = new THREE.Mesh(lineGeo, lineMat)
    line1.rotation.x = -Math.PI / 2
    line1.position.set(-2, 0.01, 0)
    const line2 = line1.clone()
    line2.position.set(2, 0.01, 0)
    this.scene.add(line1, line2)

    // Buildings with glowing windows
    const bldgMat = new THREE.MeshStandardMaterial({ color: 0x1a1c23, roughness: 0.9 })
    const windowMat = new THREE.MeshBasicMaterial({ color: 0x5495d9 }) // Cool Blue glow

    for (let i = 0; i < 20; i++) {
      const height = Math.random() * 8 + 3
      const width = Math.random() * 2 + 1.5
      const bldgGeo = new THREE.BoxGeometry(width, height, width)
      const bldg = new THREE.Mesh(bldgGeo, bldgMat)

      const side = i % 2 === 0 ? 1 : -1
      const zPos = -(Math.random() * 40)

      bldg.position.set(side * (Math.random() * 4 + 5), height / 2, zPos)
      bldg.castShadow = true
      bldg.receiveShadow = true
      this.scene.add(bldg)

      // Add random glowing windows to buildings
      if (Math.random() > 0.3) {
        const winGeo = new THREE.PlaneGeometry(0.2, 0.2)
        const win = new THREE.Mesh(winGeo, windowMat)
        win.position.set(
          bldg.position.x + (side * -width) / 2 - side * 0.01,
          Math.random() * height,
          zPos,
        )
        win.rotation.y = side === 1 ? -Math.PI / 2 : Math.PI / 2
        this.scene.add(win)
      }
    }
  }

  private buildSkater() {
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xf5f5f0 })
    const boardMat = new THREE.MeshStandardMaterial({ color: 0x5495d9, metalness: 0.5 })

    // Board
    const boardGeo = new THREE.BoxGeometry(0.6, 0.05, 1.8)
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

    this.scene.add(this.skaterGroup)
  }

  private buildCoins() {
    const coinMat = new THREE.MeshStandardMaterial({
      color: 0xffd700,
      metalness: 0.9,
      roughness: 0.1,
    })

    for (let i = 0; i < 8; i++) {
      const coinGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.05, 16)
      const coin = new THREE.Mesh(coinGeo, coinMat)
      coin.rotation.x = Math.PI / 2
      coin.position.set((Math.random() - 0.5) * 3, 0.8, -i * 2 - 2)
      coin.castShadow = true
      this.coins.push(coin)
      this.scene.add(coin)
    }
  }

  private onMouseMove = (e: MouseEvent) => {
    // Calculate normalized mouse position (-1 to 1)
    const rect = this.container.getBoundingClientRect()
    this.mouseX = ((e.clientX - rect.left) / rect.width) * 2 - 1
    this.mouseY = -((e.clientY - rect.top) / rect.height) * 2 + 1

    // Adjust camera targets slightly based on mouse
    this.targetCameraX = -4 + this.mouseX * 1.5
    this.targetCameraY = 3 + this.mouseY * 1
  }

  private onWindowResize = () => {
    this.camera.aspect = this.container.clientWidth / this.container.clientHeight
    this.camera.updateProjectionMatrix()
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight)
  }

  private animate = () => {
    this.animationFrameId = requestAnimationFrame(this.animate)

    // Smooth camera follow mouse (parallax)
    this.camera.position.x += (this.targetCameraX - this.camera.position.x) * 0.05
    this.camera.position.y += (this.targetCameraY - this.camera.position.y) * 0.05
    this.camera.lookAt(0, 1, -5)

    // Animate coins
    this.coins.forEach((coin) => {
      coin.rotation.z += 0.03
      coin.position.y = 0.8 + Math.sin(Date.now() * 0.003 + coin.position.z) * 0.1 // Bobbing
    })

    // Skater bobbing
    const time = Date.now() * 0.002
    this.skaterGroup.position.y = Math.sin(time) * 0.05

    this.renderer.render(this.scene, this.camera)
  }

  public dispose() {
    cancelAnimationFrame(this.animationFrameId)
    window.removeEventListener('resize', this.onWindowResize)
    this.container.removeEventListener('mousemove', this.onMouseMove)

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
