'use client';
// PROTÓTIPO: farol em Three.js iluminando o mar à noite, com a boia amarela.
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const LARANJA = '#fc440f';
const AMARELO = '#ffc400';

function corDaVariavel(nome: string, reserva: string) {
    const v = getComputedStyle(document.documentElement)
        .getPropertyValue(nome)
        .trim();
    return v || reserva;
}

function criarFarol(corEscura: THREE.Color) {
    const farol = new THREE.Group();
    const branco = new THREE.MeshStandardMaterial({ color: '#f2f4f7', roughness: 0.6 });
    const escuro = new THREE.MeshStandardMaterial({ color: corEscura, roughness: 0.5 });

    const pedras = new THREE.MeshStandardMaterial({ color: '#2b3550', flatShading: true });
    [
        [0, -0.2, 0, 1.9],
        [1.4, -0.5, 0.6, 1.1],
        [-1.3, -0.5, 0.4, 1.2],
        [0.4, -0.6, 1.4, 0.9],
    ].forEach(([x, y, z, r]) => {
        const p = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), pedras);
        p.position.set(x, y, z);
        p.rotation.set(x, z, y);
        farol.add(p);
    });

    const torre = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.85, 4.6, 32), branco);
    torre.position.y = 3.3;
    farol.add(torre);
    [2.2, 3.6].forEach((y) => {
        const faixa = new THREE.Mesh(new THREE.CylinderGeometry(0.7 - y * 0.035, 0.74 - y * 0.035, 0.5, 32), escuro);
        faixa.position.y = y;
        farol.add(faixa);
    });
    const varanda = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.12, 32), escuro);
    varanda.position.y = 5.65;
    farol.add(varanda);
    const lanterna = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.42, 0.7, 24),
        new THREE.MeshStandardMaterial({ color: LARANJA, emissive: LARANJA, emissiveIntensity: 2.2 }),
    );
    lanterna.position.y = 6.06;
    farol.add(lanterna);
    const teto = new THREE.Mesh(new THREE.ConeGeometry(0.6, 0.7, 24), escuro);
    teto.position.y = 6.76;
    farol.add(teto);

    const luz = new THREE.PointLight(LARANJA, 8, 10, 1.8);
    luz.position.y = 6.06;
    farol.add(luz);

    // Feixe: cone aberto e aditivo, girando em torno da torre.
    const pivo = new THREE.Group();
    pivo.position.y = 6.06;
    const feixe = new THREE.Mesh(
        new THREE.ConeGeometry(3, 30, 48, 1, true),
        new THREE.ShaderMaterial({
            uniforms: { cor: { value: new THREE.Color('#ffd9b8') } },
            vertexShader: `varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
            // Forte junto à lanterna e sumindo no fim do feixe.
            fragmentShader: `uniform vec3 cor; varying vec2 vUv; void main() { float a = pow(vUv.y, 2.2) * 0.32; gl_FragColor = vec4(cor, a); }`,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
        }),
    );
    feixe.rotation.z = Math.PI / 2 + 0.1;
    feixe.position.x = 15;
    pivo.add(feixe);
    const holofote = new THREE.SpotLight('#ffd9b8', 160, 40, 0.22, 0.6, 1.2);
    holofote.target.position.set(14, -6, 0);
    pivo.add(holofote, holofote.target);
    farol.add(pivo);

    return { farol, pivo };
}

export function criarBoia() {
    const boia = new THREE.Group();
    const amarelo = new THREE.MeshStandardMaterial({ color: AMARELO, roughness: 0.4, emissive: AMARELO, emissiveIntensity: 0.15 });
    const branco = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.45 });
    const n = 8;
    for (let i = 0; i < n; i++) {
        const arco = new THREE.Mesh(
            new THREE.TorusGeometry(0.62, 0.22, 16, 12, (Math.PI * 2) / n),
            i % 2 ? branco : amarelo,
        );
        arco.rotation.z = (i * Math.PI * 2) / n;
        boia.add(arco);
    }
    boia.rotation.x = -Math.PI / 2.4;
    return boia;
}

export function FarolCena({ className }: { className?: string }) {
    const host = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = host.current;
        if (!el) return;
        const escuroCss = document.documentElement.classList.contains('dark');
        const ceu = new THREE.Color(corDaVariavel(escuroCss ? '--background' : '--primary', '#001675'));
        const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const renderer = new THREE.WebGLRenderer({ antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        el.appendChild(renderer.domElement);

        const cena = new THREE.Scene();
        cena.background = ceu;
        cena.fog = new THREE.Fog(ceu, 18, 46);
        const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);

        cena.add(new THREE.HemisphereLight('#ffffff', '#33406b', 0.9));
        const lua = new THREE.DirectionalLight('#ffffff', 1.4);
        lua.position.set(-6, 9, 10);
        cena.add(lua);

        const estrelas = new THREE.BufferGeometry();
        const pos = new Float32Array(600 * 3);
        for (let i = 0; i < 600; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 90;
            pos[i * 3 + 1] = 6 + Math.random() * 26;
            pos[i * 3 + 2] = -20 - Math.random() * 20;
        }
        estrelas.setAttribute('position', new THREE.BufferAttribute(pos, 3));
        cena.add(new THREE.Points(estrelas, new THREE.PointsMaterial({ color: '#ffffff', size: 0.08, transparent: true, opacity: 0.7 })));

        const marGeo = new THREE.PlaneGeometry(90, 70, 90, 70);
        marGeo.rotateX(-Math.PI / 2);
        const base = Float32Array.from(marGeo.attributes.position.array);
        const mar = new THREE.Mesh(
            marGeo,
            new THREE.MeshStandardMaterial({ color: ceu.clone().multiplyScalar(0.6), roughness: 0.5, metalness: 0.1, flatShading: true }),
        );
        cena.add(mar);

        const { farol, pivo } = criarFarol(ceu);
        cena.add(farol);
        const boia = criarBoia();
        cena.add(boia);

        function ajustar() {
            const w = el!.clientWidth;
            const h = el!.clientHeight;
            renderer.setSize(w, h);
            camera.aspect = w / h;
            const celular = w < 768;
            camera.fov = celular ? 55 : 42;
            camera.position.set(0, celular ? 3 : 3, celular ? 12 : 14);
            camera.lookAt(0, celular ? 2.4 : 2.2, 0);
            camera.updateProjectionMatrix();
            farol.position.set(celular ? 2 : 7.5, 0, celular ? -2.5 : -7);
            boia.position.set(celular ? -1.2 : 2.4, 0.15, celular ? 4.5 : 6.5);
        }
        ajustar();
        const ro = new ResizeObserver(ajustar);
        ro.observe(el);

        let visivel = true;
        const io = new IntersectionObserver(([e]) => (visivel = e.isIntersecting));
        io.observe(el);

        const relogio = new THREE.Clock();
        const p = marGeo.attributes.position;
        function quadro() {
            const t = reduzido ? 2 : relogio.getElapsedTime();
            for (let i = 0; i < p.count; i++) {
                const x = base[i * 3];
                const z = base[i * 3 + 2];
                p.setY(i, Math.sin(x * 0.35 + t * 0.9) * 0.18 + Math.cos(z * 0.45 + t * 0.7) * 0.16);
            }
            p.needsUpdate = true;
            marGeo.computeVertexNormals();
            pivo.rotation.y = t * 0.45;
            boia.position.y = 0.15 + Math.sin(t * 1.4) * 0.12;
            boia.rotation.y = Math.sin(t * 0.5) * 0.3;
            renderer.render(cena, camera);
        }
        quadro();
        renderer.setAnimationLoop(reduzido ? null : () => visivel && quadro());

        return () => {
            renderer.setAnimationLoop(null);
            ro.disconnect();
            io.disconnect();
            renderer.dispose();
            el.removeChild(renderer.domElement);
        };
    }, []);

    return <div ref={host} aria-hidden className={className} />;
}
