import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
// import { GUI } from 'lil-gui';
import { Hippo } from './models/hippo/hippo';


// const gui = new GUI();
// const parameters = { rotation: -45 };

// gui.add(parameters, 'rotation', -360, 360, 1).name('Rotation');

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
camera.position.z = 5;
const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );

const controls = new OrbitControls( camera, renderer.domElement );
// const root = new THREE.Group();

// const geometry = new THREE.BoxGeometry( 1, 1, 1 );
// const material = new THREE.MeshBasicMaterial( { color: 0x00ff00 } );
// const cube = new THREE.Mesh( geometry, material );
// const cube2 = new THREE.Mesh( geometry, material );
// cube.position.set(0, 1.5, 0)
// root.add(cube);
// root.add(cube2);
// scene.add( root );
const hippo = new Hippo();
scene.add( hippo.scene );

const gridHelper = new THREE.GridHelper(10, 10)
scene.add(gridHelper)

const sunLight = new THREE.DirectionalLight(0xffffff, 2.0);
sunLight.position.set(3, 5, 10); // Position to define direction
scene.add(sunLight);





function animate() {
  // root.rotation.x = parameters.rotation;
  renderer.render( scene, camera );
}
renderer.setAnimationLoop( animate );
