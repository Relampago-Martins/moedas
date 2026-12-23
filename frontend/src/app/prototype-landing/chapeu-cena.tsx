'use client';
// PROTÓTIPO: gorro de marujo e boia girando devagar, para a chamada final.
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { criarBoia } from './farol-cena';

function criarGorro(azul: THREE.Color) {
    const perfil = [
        [0, 1.75], [0.5, 1.74], [0.78, 1.66], [0.9, 1.45], [0.95, 0.3],
        [1.04, 0.12], [1.28, 0.12], [1.4, 0.3], [1.42, 0.72], [1.3, 0.8],
        [1.12, 0.66], [1.0, 0.36],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    const gorro = new THREE.Group();
    gorro.add(
        new THREE.Mesh(
            new THREE.LatheGeometry(perfil, 64),
            new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 0.8, side: THREE.DoubleSide }),
        ),
    );
    const fita = new THREE.Mesh(
        new THREE.CylinderGeometry(0.955, 0.955, 0.16, 64, 1, true),
        new THREE.MeshStandardMaterial({ color: azul, roughness: 0.6 }),
    );
    fita.position.y = 0.95;
    gorro.add(fita);
    return gorro;
}

export function ChapeuCena({ className }: { className?: string }) {
    const host = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = host.current;
        if (!el) return;
        const azul = new THREE.Color(
            getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#001675',
        );
        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        el.appendChild(renderer.domElement);
        const cena = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
        camera.position.set(0, 2.4, 6.2);
        camera.lookAt(0, 0.7, 0);
        cena.add(new THREE.HemisphereLight('#ffffff', '#8fa6ff', 1.4));
        const sol = new THREE.DirectionalLight('#ffffff', 1.6);
        sol.position.set(3, 5, 4);
        cena.add(sol);

        const gorro = criarGorro(azul);
        gorro.position.set(-0.9, 0.1, 0);
        gorro.rotation.z = -0.2;
        gorro.rotation.x = 0.25;
        const boia = criarBoia();
        boia.position.set(1.4, 0.4, 0.6);
        boia.scale.setScalar(1.05);
        cena.add(gorro, boia);

        function ajustar() {
            renderer.setSize(el!.clientWidth, el!.clientHeight);
            camera.aspect = el!.clientWidth / el!.clientHeight;
            camera.updateProjectionMatrix();
        }
        ajustar();
        const ro = new ResizeObserver(ajustar);
        ro.observe(el);
        const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const relogio = new THREE.Clock();
        function quadro() {
            const t = relogio.getElapsedTime();
            gorro.rotation.y = t * 0.4;
            gorro.position.y = 0.1 + Math.sin(t * 1.2) * 0.08;
            boia.rotation.z = t * 0.3;
            boia.position.y = 0.3 + Math.sin(t * 1.2 + 1) * 0.08;
            renderer.render(cena, camera);
        }
        quadro();
        renderer.setAnimationLoop(reduzido ? null : quadro);
        return () => {
            renderer.setAnimationLoop(null);
            ro.disconnect();
            renderer.dispose();
            el.removeChild(renderer.domElement);
        };
    }, []);

    return <div ref={host} aria-hidden className={className} />;
}
