/**
 * Party confetti: a few hundred coloured cards that fall, spin and loop.
 */
import { Color, DoubleSide, InstancedMesh, MeshBasicMaterial, Object3D, PlaneGeometry } from 'three';

const COLORS = ['#ff8a5c', '#ffd24d', '#7fd0e8', '#ff9aa8', '#9ad1c8', '#b9a3ff'];

/**
 * @param {number} count
 * @returns {{mesh: InstancedMesh, start: () => void, update: (dt: number) => void}}
 */
export function buildConfetti(count = 220) {
  const mesh = new InstancedMesh(new PlaneGeometry(0.09, 0.05), new MeshBasicMaterial({ side: DoubleSide }), count);
  mesh.visible = false;
  mesh.frustumCulled = false;
  const bits = [];
  const dummy = new Object3D();
  const c = new Color();
  for (let i = 0; i < count; i++) {
    bits.push({ x: (Math.random() - 0.5) * 9, y: Math.random() * 5.5, z: -2.5 + Math.random() * 5, v: 0.6 + Math.random() * 0.9, spin: 2 + Math.random() * 5, phase: Math.random() * 6 });
    mesh.setColorAt(i, c.set(COLORS[i % COLORS.length]).multiplyScalar(1.15));
  }
  let t = 0;
  return {
    mesh,
    /** Starts the confetti falling. */
    start() { mesh.visible = true; },
    update(dt) {
      if (!mesh.visible) return;
      t += dt;
      bits.forEach((b, i) => {
        b.y -= b.v * dt;
        if (b.y < 0) b.y += 5.5;
        dummy.position.set(b.x + Math.sin(t * 1.3 + b.phase) * 0.25, b.y, b.z);
        dummy.rotation.set(t * b.spin, b.phase + t * b.spin * 0.6, 0);
        dummy.updateMatrix();
        mesh.setMatrixAt(i, dummy.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
