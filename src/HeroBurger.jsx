import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { gsap } from "gsap";

/**
 * Procedural Three.js hero burger.
 * Each ingredient is a separate mesh/group so the exploded arrangement can
 * rotate and subtly respond to pointer + scroll input independently.
 */
export default function HeroBurger() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(0, 0.15, 10.8);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(renderer.domElement);

    const burger = new THREE.Group();
    scene.add(burger);

    const mat = (color, roughness = 0.55, metalness = 0) =>
      new THREE.MeshStandardMaterial({ color, roughness, metalness });

    const bunTopMat = mat("#d99445", 0.34);
    const bunBottomMat = mat("#bd7130", 0.48);
    const toastedMat = mat("#8c4824", 0.62);
    const pattyMat = mat("#392018", 0.82);
    const cheeseMat = mat("#f6bd36", 0.28);
    const lettuceMat = mat("#6d963e", 0.58);
    const lettuceLightMat = mat("#9dbd57", 0.62);
    const tomatoMat = new THREE.MeshPhysicalMaterial({ color: "#d9432e", roughness: 0.25, clearcoat: 0.65 });
    const sauceMat = new THREE.MeshPhysicalMaterial({ color: "#e7a13e", roughness: 0.22, clearcoat: 0.9 });
    const seedMat = mat("#f4e5bd", 0.42);

    const makeMesh = (geometry, material, parent = burger) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };

    // Bottom brioche: flattened dome and toasted base.
    const bottom = makeMesh(new THREE.CylinderGeometry(1.52, 1.42, 0.42, 64, 1), bunBottomMat);
    bottom.position.y = -1.48;
    const bottomEdge = makeMesh(new THREE.TorusGeometry(1.43, 0.12, 12, 64), toastedMat);
    bottomEdge.rotation.x = Math.PI / 2;
    bottomEdge.position.y = -1.31;

    // Grilled patty, with a ridged edge for depth.
    const patty = makeMesh(new THREE.CylinderGeometry(1.43, 1.48, 0.58, 64, 4), pattyMat);
    patty.position.y = -0.92;
    const pattyRim = makeMesh(new THREE.TorusGeometry(1.43, 0.11, 10, 64), toastedMat);
    pattyRim.rotation.x = Math.PI / 2;
    pattyRim.position.y = -0.68;

    // Cheese: a softly irregular, draped square made from a rounded shape.
    const cheeseShape = new THREE.Shape();
    cheeseShape.moveTo(-1.22, -0.86);
    cheeseShape.quadraticCurveTo(-1.48, -0.72, -1.35, -0.38);
    cheeseShape.lineTo(-0.92, 0.9);
    cheeseShape.quadraticCurveTo(-0.78, 1.15, -0.46, 1.08);
    cheeseShape.lineTo(1.0, 0.82);
    cheeseShape.quadraticCurveTo(1.35, 0.75, 1.25, 0.38);
    cheeseShape.lineTo(0.92, -0.92);
    cheeseShape.quadraticCurveTo(0.84, -1.18, 0.52, -1.1);
    cheeseShape.lineTo(-1.22, -0.86);
    const cheese = makeMesh(new THREE.ShapeGeometry(cheeseShape, 24), cheeseMat);
    cheese.rotation.x = -Math.PI / 2;
    cheese.rotation.z = 0.16;
    cheese.scale.set(0.9, 0.9, 0.9);
    cheese.position.y = -0.48;

    // Cheese corners droop down around the patty.
    [-1, 1].forEach((side) => {
      const drip = makeMesh(new THREE.SphereGeometry(0.19, 20, 16), cheeseMat);
      drip.scale.set(0.65, 1.5, 0.72);
      drip.position.set(side * 1.08, -0.64, 0.35);
    });

    // Tomato slices.
    const tomatoGroup = new THREE.Group();
    burger.add(tomatoGroup);
    [-0.58, 0.54].forEach((x, i) => {
      const tomato = makeMesh(new THREE.CylinderGeometry(0.56, 0.56, 0.13, 48), tomatoMat, tomatoGroup);
      tomato.position.set(x, 0.03 + (i ? 0.04 : 0), i ? 0.18 : -0.2);
      tomato.rotation.z = i ? -0.15 : 0.12;
      const core = makeMesh(new THREE.CylinderGeometry(0.13, 0.13, 0.135, 24), mat("#f6b36d", 0.35), tomatoGroup);
      core.position.set(x, 0.03, i ? 0.18 : -0.2);
    });

    // Lettuce leaves: broad undulating, sculpted leaf forms around the burger.
    const leafGroup = new THREE.Group();
    burger.add(leafGroup);
    for (let i = 0; i < 7; i++) {
      const angle = (i / 7) * Math.PI * 2;
      const leaf = new THREE.Group();
      const shape = new THREE.Shape();
      shape.moveTo(0, 0);
      shape.bezierCurveTo(0.42, 0.18, 0.92, -0.12, 1.05, 0.2);
      shape.bezierCurveTo(0.72, 0.55, 0.28, 0.45, 0, 0);
      const geo = new THREE.ShapeGeometry(shape, 16);
      const mesh = makeMesh(geo, i % 2 ? lettuceMat : lettuceLightMat, leaf);
      mesh.material.side = THREE.DoubleSide;
      mesh.rotation.x = -Math.PI / 2;
      leaf.position.set(Math.cos(angle) * 0.78, 0.48, Math.sin(angle) * 0.78);
      leaf.rotation.y = -angle;
      leaf.rotation.z = (i % 2 ? 1 : -1) * 0.13;
      leaf.scale.set(1.05, 1, 0.9);
      leafGroup.add(leaf);
    }

    // Signature sauce ribbon.
    const sauceCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.05, 0.72, 0.25),
      new THREE.Vector3(-0.55, 0.82, 0.55),
      new THREE.Vector3(0.05, 0.73, 0.62),
      new THREE.Vector3(0.7, 0.83, 0.4),
      new THREE.Vector3(1.1, 0.7, 0.1)
    ]);
    const sauce = makeMesh(new THREE.TubeGeometry(sauceCurve, 60, 0.055, 10, false), sauceMat);
    sauce.position.y = 0.02;

    // Top bun: a smooth dome with a softly toasted lower rim.
    const bun = makeMesh(new THREE.SphereGeometry(1.48, 64, 48, 0, Math.PI * 2, 0, Math.PI / 2), bunTopMat);
    bun.scale.y = 0.76;
    bun.position.y = 1.23;
    const bunRim = makeMesh(new THREE.TorusGeometry(1.43, 0.105, 12, 64), toastedMat);
    bunRim.rotation.x = Math.PI / 2;
    bunRim.position.y = 1.25;

    // Sesame seeds dotted across the top dome.
    const seedGeo = new THREE.SphereGeometry(0.045, 10, 8);
    for (let i = 0; i < 42; i++) {
      const u = Math.random() * Math.PI * 2;
      const v = Math.random() * 1.22;
      const radius = 1.38 * Math.sin(v);
      const x = Math.cos(u) * radius;
      const z = Math.sin(u) * radius;
      const y = 1.23 + 1.48 * 0.76 * Math.cos(v);
      const seed = makeMesh(seedGeo, seedMat);
      seed.position.set(x, y + 0.012, z);
      seed.scale.set(1.7, 0.55, 0.65);
      seed.rotation.set(u, v, u * 0.3);
    }

    // Small suspended sauce droplets and crumbs.
    const floaters = [];
    for (let i = 0; i < 15; i++) {
      const radius = 0.035 + Math.random() * 0.07;
      const drop = makeMesh(new THREE.SphereGeometry(radius, 12, 10), i % 3 ? sauceMat : tomatoMat);
      const angle = Math.random() * Math.PI * 2;
      const dist = 1.85 + Math.random() * 0.85;
      drop.position.set(Math.cos(angle) * dist, (Math.random() - 0.5) * 4.1, Math.sin(angle) * dist * 0.55);
      floaters.push({ mesh: drop, phase: Math.random() * Math.PI * 2, baseY: drop.position.y });
    }

    // Soft studio lighting and a warm rim.
    scene.add(new THREE.AmbientLight("#fff0d8", 1.05));
    const key = new THREE.DirectionalLight("#fff0d5", 3.5);
    key.position.set(-4, 7, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    scene.add(key);
    const fill = new THREE.PointLight("#e9a45e", 65, 18);
    fill.position.set(4, 1, 4);
    scene.add(fill);
    const rim = new THREE.PointLight("#fff6dc", 80, 18);
    rim.position.set(-3, 2, -5);
    scene.add(rim);

    // Soft ground shadow disc.
    const shadow = new THREE.Mesh(
      new THREE.CircleGeometry(2.15, 64),
      new THREE.MeshBasicMaterial({ color: "#6d492d", transparent: true, opacity: 0.11 })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = -2.12;
    shadow.scale.set(1.2, 0.52, 1);
    scene.add(shadow);

    const ingredients = [bottom, bottomEdge, patty, pattyRim, cheese, tomatoGroup, leafGroup, sauce, bun, bunRim];
    const initial = ingredients.map((obj) => obj.position.y);
    const exploded = [ -1.7, -1.48, -0.78, -0.46, -0.12, 0.5, 0.82, 0.98, 1.85, 1.76 ];
    let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;
    let scrollProgress = 0;
    let frame = 0;
    const clock = new THREE.Clock();

    const onPointer = (event) => {
      const rect = host.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onScroll = () => {
      const hero = document.querySelector(".hero");
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      scrollProgress = THREE.MathUtils.clamp(-rect.top / Math.max(rect.height, 1), 0, 1);
    };
    host.addEventListener("pointermove", onPointer);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const resize = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = w < 600 ? 12.5 : 10.8;
      camera.updateProjectionMatrix();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      targetX += (pointerY * 0.12 - targetX) * 0.035;
      targetY += (pointerX * 0.2 - targetY) * 0.035;
      burger.rotation.x = targetX + Math.sin(t * 0.42) * 0.035;
      burger.rotation.y = targetY + t * 0.12 + scrollProgress * 1.1;
      burger.rotation.z = -0.08 + scrollProgress * 0.13;
      burger.position.y = Math.sin(t * 0.7) * 0.09 - scrollProgress * 0.5;
      burger.position.x = scrollProgress * 0.35;
      ingredients.forEach((obj, i) => {
        const lift = THREE.MathUtils.smoothstep(scrollProgress, 0.05, 0.78);
        obj.position.y = THREE.MathUtils.lerp(initial[i], exploded[i], lift);
      });
      floaters.forEach(({ mesh, phase, baseY }) => {
        mesh.position.y = baseY + Math.sin(t * 0.8 + phase) * 0.12;
        mesh.rotation.x += 0.003;
        mesh.rotation.y += 0.004;
      });
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      host.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) (Array.isArray(obj.material) ? obj.material : [obj.material]).forEach((m) => m.dispose());
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, []);

  return <div className="hero-3d" ref={hostRef} aria-label="Interactive three-dimensional floating gourmet burger" role="img" />;
}
