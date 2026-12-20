import * as THREE from 'three';

const scene = new THREE.Scene(); // sets the scene for the website
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000); // gives us a camera to play with

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// this is the geometry of the actual stuff, vertices faces and the like
const geometry = new THREE.BoxGeometry();
// whereas this is the material that will be rendered on it
const redMaterial = new THREE.MeshBasicMaterial({
    color: 0xff0000
});

// and this makes a red cube! DONT FORGET TO ADD IT THO
const cube = new THREE.Mesh(geometry, redMaterial);
scene.add(cube);

camera.position.z = 5;

// gets caleld every frame
function animate() { 
    requestAnimationFrame(animate);

    // we will make our cube rotate a little each frame it gets called
    cube.rotation.x += 0.01;
    cube.rotation.y += 0.01;

    // remember to actually render the scene too
    renderer.render(scene, camera);
}

//CALL ANIMATE
animate();