import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GUI } from 'lil-gui';


const gui = new GUI();
const parameters = { showGrid: true };

gui.add(parameters, 'showGrid').name('Show Grid');

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
camera.position.z = 5;
const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );

const controls = new OrbitControls( camera, renderer.domElement );

const gridHelper = new THREE.GridHelper(10, 10)
scene.add(gridHelper)

const sunLight = new THREE.DirectionalLight(0xffffff, 2.0);
sunLight.position.set(3, 5, 10); // Position to define direction
scene.add(sunLight);





function animate() {
  gridHelper.visible = parameters.showGrid;
  renderer.render( scene, camera );
}
renderer.setAnimationLoop( animate );
