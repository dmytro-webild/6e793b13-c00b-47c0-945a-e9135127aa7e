import * as THREE from "three";

export const studioLight = (renderer: THREE.WebGLRenderer) => {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0.07, 0.09, 0.09);
  const panel = (power: number, position: [number, number, number], scale: [number, number]) => {
    const geometry = new THREE.PlaneGeometry(1, 1, 12, 12);
    const at = geometry.attributes.position;
    const glow = new Float32Array(at.count * 3);
    for (let i = 0; i < at.count; i += 1) glow.fill(power * Math.cos(at.getX(i) * Math.PI) ** 0.6 * Math.cos(at.getY(i) * Math.PI) ** 0.6 || 0, i * 3, i * 3 + 3);
    geometry.setAttribute("color", new THREE.BufferAttribute(glow, 3));
    const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false }));
    mesh.position.set(...position);
    mesh.scale.set(scale[0], scale[1], 1);
    mesh.lookAt(0, 0, 0);
    scene.add(mesh);
  };
  panel(16, [0, 7, 2.5], [11, 2.6]);
  panel(20, [-7, 1, 1.5], [1.5, 10]);
  panel(20, [7, 1, 1.5], [1.5, 10]);
  panel(22, [-4.5, 1.5, -6], [1.8, 9]);
  panel(22, [4.5, 1.5, -6], [1.8, 9]);
  panel(2.6, [3, 3, 8], [9, 9]);
  const generator = new THREE.PMREMGenerator(renderer);
  const texture = generator.fromScene(scene, 0.03).texture;
  generator.dispose();
  scene.traverse((node) => {
    const mesh = node as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.geometry.dispose();
    (mesh.material as THREE.Material).dispose();
  });
  return texture;
};
