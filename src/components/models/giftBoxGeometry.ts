import * as THREE from "three";

const BOX_W = 1.62;
const BOX_D = 1.62;
const BASE_H = 1.04;
const LID_H = 0.29;
const LID_OVER = 0.06;
const CORNER_R = 0.085;
const BEVEL = 0.028;
const BEVEL_SEGS = 5;

const RIBBON_W = 0.23;
const RIBBON_T = 0.02;
const PAD = 0.008;

const roundedRectShape = (w: number, d: number, r: number) => {
  const hw = w / 2;
  const hd = d / 2;
  const cr = Math.min(r, hw * 0.45, hd * 0.45);
  const s = new THREE.Shape();
  s.moveTo(-hw + cr, -hd);
  s.lineTo(hw - cr, -hd);
  s.quadraticCurveTo(hw, -hd, hw, -hd + cr);
  s.lineTo(hw, hd - cr);
  s.quadraticCurveTo(hw, hd, hw - cr, hd);
  s.lineTo(-hw + cr, hd);
  s.quadraticCurveTo(-hw, hd, -hw, hd - cr);
  s.lineTo(-hw, -hd + cr);
  s.quadraticCurveTo(-hw, -hd, -hw + cr, -hd);
  return s;
};

const extrudeBox = (w: number, h: number, d: number, r: number, bevel: number) => {
  const coreH = Math.max(0.02, h - bevel * 2);
  const g = new THREE.ExtrudeGeometry(roundedRectShape(w - bevel * 2, d - bevel * 2, r), {
    depth: coreH,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: BEVEL_SEGS,
    curveSegments: 24,
  });
  g.rotateX(-Math.PI / 2);
  g.translate(0, bevel, 0);
  g.computeVertexNormals();
  return g;
};

const makeLoopGeometry = (length: number, height: number, width: number, thick: number) => {
  const outer = new THREE.Shape();
  outer.moveTo(0, 0);
  outer.bezierCurveTo(length * 0.26, height * 0.04, length * 0.85, height * 0.06, length, height * 0.56);
  outer.bezierCurveTo(length * 1.06, height * 0.94, length * 0.62, height * 1.18, length * 0.28, height * 0.82);
  outer.bezierCurveTo(length * 0.14, height * 0.64, length * 0.05, height * 0.3, 0, height * 0.06);
  outer.closePath();

  const inner = new THREE.Path();
  const inset = thick * 1.45;
  inner.moveTo(length * 0.1, height * 0.16);
  inner.bezierCurveTo(length * 0.32, height * 0.18, length * 0.72, height * 0.2 + inset * 0.2, length * 0.82, height * 0.54);
  inner.bezierCurveTo(length * 0.87, height * 0.78, length * 0.58, height * 0.92, length * 0.35, height * 0.68);
  inner.bezierCurveTo(length * 0.24, height * 0.55, length * 0.15, height * 0.32, length * 0.1, height * 0.16);
  inner.closePath();
  outer.holes.push(inner);

  const g = new THREE.ExtrudeGeometry(outer, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: thick * 0.45,
    bevelSize: thick * 0.32,
    bevelSegments: 4,
    curveSegments: 28,
  });
  g.translate(0, 0, -width / 2);
  g.computeVertexNormals();
  return g;
};

const makeTailGeometry = (length: number, drop: number, width: number, thick: number) => {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.quadraticCurveTo(length * 0.35, drop * 0.04, length * 0.62, -drop * 0.12);
  s.quadraticCurveTo(length * 0.85, -drop * 0.36, length, -drop * 0.82);
  s.lineTo(length - thick * 1.3, -drop * 0.88);
  s.quadraticCurveTo(length * 0.8, -drop * 0.42, length * 0.58, -drop * 0.2);
  s.quadraticCurveTo(length * 0.32, -drop * 0.04, 0, -thick);
  s.closePath();

  const g = new THREE.ExtrudeGeometry(s, {
    depth: width,
    bevelEnabled: true,
    bevelThickness: thick * 0.28,
    bevelSize: thick * 0.2,
    bevelSegments: 3,
    curveSegments: 24,
  });
  g.translate(0, 0, -width / 2);
  g.computeVertexNormals();
  return g;
};

export function buildGiftBoxModel() {
  const root = new THREE.Group();
  root.name = "tohfaa-gift-box";

  const boxMat = new THREE.MeshPhysicalMaterial({
    name: "box",
    color: new THREE.Color("#184a3c"),
    metalness: 0.14,
    roughness: 0.44,
    clearcoat: 0.2,
    clearcoatRoughness: 0.48,
    sheen: 0.45,
    sheenColor: new THREE.Color("#4f9179"),
    sheenRoughness: 0.55,
  });

  const lidMat = new THREE.MeshPhysicalMaterial({
    name: "lid",
    color: new THREE.Color("#1f5a49"),
    metalness: 0.16,
    roughness: 0.4,
    clearcoat: 0.24,
    clearcoatRoughness: 0.42,
    sheen: 0.5,
    sheenColor: new THREE.Color("#63a68d"),
    sheenRoughness: 0.5,
  });

  const seamMat = new THREE.MeshStandardMaterial({
    name: "seam",
    color: new THREE.Color("#0d2820"),
    metalness: 0.65,
    roughness: 0.26,
  });

  const ribbonMat = new THREE.MeshPhysicalMaterial({
    name: "ribbon",
    color: new THREE.Color("#c9a45c"),
    metalness: 0.58,
    roughness: 0.22,
    clearcoat: 0.68,
    clearcoatRoughness: 0.16,
    sheen: 0.9,
    sheenColor: new THREE.Color("#f0d79c"),
    sheenRoughness: 0.32,
  });

  const pinMat = new THREE.MeshStandardMaterial({
    name: "accent-pin",
    color: new THREE.Color("#f2efe8"),
    metalness: 0.92,
    roughness: 0.18,
  });

  const baseGroup = new THREE.Group();
  baseGroup.name = "part-base";
  const baseGeo = extrudeBox(BOX_W, BASE_H, BOX_D, CORNER_R, BEVEL);
  const baseMesh = new THREE.Mesh(baseGeo, boxMat);
  baseGroup.add(baseMesh);

  const collarGeo = extrudeBox(BOX_W - 0.03, 0.09, BOX_D - 0.03, CORNER_R, 0.012);
  const collarMesh = new THREE.Mesh(collarGeo, seamMat);
  collarMesh.position.y = BASE_H - 0.03;
  baseGroup.add(collarMesh);

  const footGeo = extrudeBox(BOX_W - 0.14, 0.05, BOX_D - 0.14, CORNER_R * 0.8, 0.01);
  const footMesh = new THREE.Mesh(footGeo, seamMat);
  footMesh.position.y = -0.02;
  baseGroup.add(footMesh);
  root.add(baseGroup);

  const lidW = BOX_W + LID_OVER * 2;
  const lidD = BOX_D + LID_OVER * 2;
  const lidBottom = BASE_H + 0.012;
  const lidTop = lidBottom + LID_H;

  const lidGroup = new THREE.Group();
  lidGroup.name = "part-lid";
  const lidGeo = extrudeBox(lidW, LID_H, lidD, CORNER_R + 0.015, BEVEL);
  const lidMesh = new THREE.Mesh(lidGeo, lidMat);
  lidMesh.position.y = lidBottom;
  lidGroup.add(lidMesh);

  const insetTopGeo = extrudeBox(lidW - 0.16, 0.024, lidD - 0.16, CORNER_R, 0.008);
  const insetTopMesh = new THREE.Mesh(insetTopGeo, lidMat);
  insetTopMesh.position.y = lidTop - 0.01;
  lidGroup.add(insetTopMesh);
  root.add(lidGroup);

  const ribbonGroup = new THREE.Group();
  ribbonGroup.name = "part-ribbon";

  const baseWrapX = extrudeBox(BOX_W + PAD * 2, BASE_H - 0.02, RIBBON_W, 0.03, 0.012);
  const baseWrapXMesh = new THREE.Mesh(baseWrapX, ribbonMat);
  baseWrapXMesh.position.y = 0.015;
  ribbonGroup.add(baseWrapXMesh);

  const baseWrapZ = extrudeBox(RIBBON_W, BASE_H - 0.02, BOX_D + PAD * 2, 0.03, 0.012);
  const baseWrapZMesh = new THREE.Mesh(baseWrapZ, ribbonMat);
  baseWrapZMesh.position.y = 0.015;
  ribbonGroup.add(baseWrapZMesh);

  const lidWrapX = extrudeBox(lidW + PAD * 2.5, LID_H + PAD * 4.5, RIBBON_W, 0.035, 0.014);
  const lidWrapXMesh = new THREE.Mesh(lidWrapX, ribbonMat);
  lidWrapXMesh.position.y = lidBottom - PAD * 0.6;
  ribbonGroup.add(lidWrapXMesh);

  const lidWrapZ = extrudeBox(RIBBON_W, LID_H + PAD * 4.5, lidD + PAD * 2.5, 0.035, 0.014);
  const lidWrapZMesh = new THREE.Mesh(lidWrapZ, ribbonMat);
  lidWrapZMesh.position.y = lidBottom - PAD * 0.6;
  ribbonGroup.add(lidWrapZMesh);

  const bowY = lidTop + PAD * 3.8;
  const knotGeo = new THREE.CylinderGeometry(0.145, 0.16, 0.135, 32);
  knotGeo.rotateZ(Math.PI / 2);
  knotGeo.scale(1.1, 0.88, 1.35);
  const knotMesh = new THREE.Mesh(knotGeo, ribbonMat);
  knotMesh.position.y = bowY + 0.068;
  ribbonGroup.add(knotMesh);

  const pinGeo = new THREE.TorusGeometry(0.115, 0.012, 16, 36);
  const pinMesh = new THREE.Mesh(pinGeo, pinMat);
  pinMesh.rotation.x = Math.PI / 2;
  pinMesh.position.y = bowY + 0.018;
  ribbonGroup.add(pinMesh);

  const bigLoopGeo = makeLoopGeometry(0.68, 0.42, RIBBON_W * 0.92, RIBBON_T);
  const smallLoopGeo = makeLoopGeometry(0.5, 0.34, RIBBON_W * 0.78, RIBBON_T * 0.9);
  const tailGeo = makeTailGeometry(0.76, 0.04, RIBBON_W * 0.76, RIBBON_T * 0.85);

  const loopConfigs = [
    { geo: bigLoopGeo, ry: 0.2, rz: 0.06, rx: 0.1 },
    { geo: bigLoopGeo, ry: Math.PI + 0.2, rz: 0.06, rx: -0.1 },
    { geo: smallLoopGeo, ry: Math.PI * 0.5 + 0.32, rz: 0.18, rx: 0.08 },
    { geo: smallLoopGeo, ry: Math.PI * 1.5 + 0.32, rz: 0.18, rx: -0.08 },
  ];

  loopConfigs.forEach(({ geo, ry, rz, rx }) => {
    const loop = new THREE.Mesh(geo, ribbonMat);
    loop.position.y = bowY + 0.025;
    loop.rotation.set(rx, ry, rz);
    ribbonGroup.add(loop);
  });

  [0.62, Math.PI + 0.68].forEach((ry) => {
    const tail = new THREE.Mesh(tailGeo, ribbonMat);
    tail.position.y = bowY + 0.028;
    tail.rotation.set(0, ry, 0);
    ribbonGroup.add(tail);
  });

  root.add(ribbonGroup);

  root.rotation.y = -0.35;

  const dispose = () => {
    const geos = new Set<THREE.BufferGeometry>();
    const mats = new Set<THREE.Material>();
    root.traverse((obj) => {
      const m = obj as THREE.Mesh;
      if (!m.isMesh) return;
      geos.add(m.geometry);
      [m.material].flat().forEach((mat) => mats.add(mat));
    });
    geos.forEach((g) => g.dispose());
    mats.forEach((m) => m.dispose());
  };

  return { root, dispose };
}
