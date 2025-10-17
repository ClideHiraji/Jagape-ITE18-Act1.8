import './style.css'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import gsap from 'gsap'
import * as dat from 'lil-gui'

/**
 * Base
 */
// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()


/**
 * Object
 */
const geometry = new THREE.BoxGeometry(1, 1, 1)
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 })
const mesh = new THREE.Mesh(geometry, material)
scene.add(mesh)


/**
* Debug
*/
const gui = new dat.GUI()
const positionFolder = gui.addFolder('Position')
positionFolder.add(mesh.position, 'x').min(- 3).max(3).step(0.01).name('horizontal position')
positionFolder.add(mesh.position, 'y').min(- 3).max(3).step(0.01).name('elevation')
positionFolder.add(mesh.position, 'z').min(- 3).max(3).step(0.01).name('depth position')

const appearanceFolder = gui.addFolder('Appearance')
gui.add(material, 'opacity', 0, 1).name('Opacity')
material.transparent = true
appearanceFolder.add(material, 'wireframe')
// Color controller
const parameters = {
    color: 0xff0000
}

appearanceFolder.addColor(parameters, 'color')
    .onChange(() =>
    {
        material.color.set(parameters.color)
    })

const scaleFolder = gui.addFolder('Scale')
scaleFolder.add(mesh.scale, 'x', 0, 3).name('Width')
scaleFolder.add(mesh.scale, 'y', 0, 3).name('Height')
scaleFolder.add(mesh.scale, 'z', 0, 3).name('Depth')


    
/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}



window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.z = 3
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()

let spinning = false

gui.add({ spin: () => { spinning = !spinning } }, 'spin').name('Toggle Spin')

const tick = () => {
    const elapsedTime = clock.getElapsedTime()

    if (spinning) {
        mesh.rotation.y += 0.02
    }

    controls.update()
    renderer.render(scene, camera)
    window.requestAnimationFrame(tick)
}

tick()
