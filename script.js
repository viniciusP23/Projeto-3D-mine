import * as THREE from "three"

gsap.registerPlugin(ScrollTrigger);



const cena = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.1, 1000);

const renderizador = new THREE.WebGLRenderer()
renderizador.setSize(window.innerWidth, window.innerHeight)