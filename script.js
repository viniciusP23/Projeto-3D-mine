import * as THREE from "three";
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';

gsap.registerPlugin(ScrollTrigger);


const cena = new THREE.Scene();

// CAMERA
const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 10

// RENDERIZADOR -> WEBGL
const renderizador = new THREE.WebGLRenderer({alpha: true});
renderizador.setSize(window.innerWidth, window.innerHeight);
document.querySelector(".abelha").appendChild(renderizador.domElement);


// ILUMINAÇÃO
const luzAmbiente = new THREE.AmbientLight("white", 1);
const luzDirecional = new THREE.DirectionalLight("white", 2);
luzDirecional.position.x = -3;
luzDirecional.position.z = 3;
cena.add(luzAmbiente, luzDirecional);

// IMPORTAR ABELHA 
let abelha;
let mixer;

const loader = new GLTFLoader();
loader.load("img/bee_minecraft.glb", (abelhaObjeto) => {
    abelha = abelhaObjeto.scene;
    const abelhaAnimacao = abelhaObjeto.animations[0];

    // MIXER -> CONTROLADOR DE REPRODUÇÃO
    mixer = new THREE.AnimationMixer(abelha);
    mixer.clipAction(abelhaAnimacao).play();
    abelha.position.z = -16
    abelha.position.x = 4
    abelha.rotation.y = 2.6
    abelha.rotation.x = -.5
    cena.add(abelha);
    rotacionar();
});

function rotacionar() {
    gsap.to(abelha.position, {
        x: -4,
        scrollTrigger : {
            start: "0% 0%",
            end: "50% 50%",
            markers:  false,
            scrub: 2
        }

    })
};

// ANIMAR
function animar() {
    if(mixer) mixer.update(0.01)
    requestAnimationFrame(animar);
    renderizador.render(cena, camera);
};

animar();

