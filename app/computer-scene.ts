import {
  CanvasTexture,
  CatmullRomCurve3,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  OrthographicCamera,
  PCFShadowMap,
  PlaneGeometry,
  PointLight,
  Scene,
  Shape,
  SphereGeometry,
  SRGBColorSpace,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

const mint = 0x8eebc9;
const white = 0xfffae9;
const ivory = 0xdad8cd;
const ink = 0x103c3b;
const gold = 0xffbc36;
const purple = 0xb09afa;
const pink = 0xff879c;

function plastic(color: number) {
  return new MeshStandardMaterial({ color, roughness: 0.36 });
}

function box(
  parent: Group,
  color: number,
  size: [number, number, number],
  position: [number, number, number],
  radius: number,
) {
  const mesh = new Mesh(
    new RoundedBoxGeometry(...size, 4, radius),
    plastic(color),
  );
  mesh.position.set(...position);
  parent.add(mesh);
  return mesh;
}

function texture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D) => void,
) {
  const surface = document.createElement("canvas");
  surface.width = width;
  surface.height = height;
  const ctx = surface.getContext("2d");
  if (ctx) draw(ctx);
  const map = new CanvasTexture(surface);
  map.colorSpace = SRGBColorSpace;
  return map;
}

// Draw the CRT phosphors in pixel units so the symbol needs no external font.
function screenTexture() {
  return texture(640, 480, (ctx) => {
    ctx.beginPath();
    ctx.roundRect(0, 0, 640, 480, 75);
    ctx.clip();
    const glass = ctx.createRadialGradient(330, 300, 5, 320, 230, 390);
    glass.addColorStop(0, "#214f54");
    glass.addColorStop(0.82, "#112e38");
    glass.addColorStop(1, "#071820");
    ctx.fillStyle = glass;
    ctx.fillRect(0, 0, 640, 480);

    ctx.fillStyle = "#ffffff0a";
    for (let row = 0; row < 480; row += 7) ctx.fillRect(0, row, 640, 2);
    ctx.fillStyle = "#ffffff0d";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(470, 0);
    ctx.lineTo(130, 480);
    ctx.lineTo(0, 480);
    ctx.fill();

    ctx.shadowBlur = 18;
    ctx.fillStyle = ctx.shadowColor = "#8affd1";
    for (let row = -4; row <= 4; row++) {
      const offset = Math.abs(row) * 20;
      ctx.fillRect(90 + offset, 230 + row * 20, 40, 20);
      ctx.fillRect(510 - offset, 230 + row * 20, 40, 20);
    }
    ctx.fillStyle = ctx.shadowColor = "#d0bfff";
    for (let row = 0; row < 11; row++) {
      ctx.fillRect(350 - Math.floor(row / 2) * 20, 130 + row * 20, 40, 20);
    }
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#cefff657";
    ctx.beginPath();
    ctx.roundRect(52, 38, 108, 15, 8);
    ctx.roundRect(175, 38, 25, 15, 8);
    ctx.fill();
  });
}

function monitor(root: Group) {
  const pc = new Group();
  root.add(pc);
  box(pc, 0x286c62, [2.85, 0.26, 1.83], [0, 0.14, -0.55], 0.1);
  box(pc, 0x5fcba9, [3.17, 3.02, 1.98], [0, 1.74, -0.87], 0.29);
  box(pc, 0x328b79, [3.19, 3.03, 0.38], [0, 1.74, -0.12], 0.17);
  box(pc, mint, [3.34, 3.18, 0.74], [0, 1.74, 0.24], 0.26);

  // Inset screen with a soft, rounded lip.
  box(pc, 0x469c88, [3.01, 2.29, 0.75], [0, 1.96, 0.592], 0.37).scale.z = 0.18;
  box(pc, 0x123234, [2.86, 2.16, 0.78], [0, 1.96, 0.632], 0.39).scale.z = 0.17;
  const screen = new Mesh(
    new PlaneGeometry(2.65, 1.95),
    new MeshBasicMaterial({ map: screenTexture(), transparent: true }),
  );
  screen.position.set(0, 1.96, 0.699);
  pc.add(screen);

  box(pc, 0x276d62, [1.24, 0.15, 0.08], [0.68, 0.54, 0.606], 0.04);
  box(pc, ink, [1.14, 0.072, 0.04], [0.68, 0.54, 0.64], 0.02);
  box(pc, 0x357967, [0.39, 0.24, 0.1], [-1.13, 0.54, 0.626], 0.05);
  box(pc, gold, [0.32, 0.18, 0.12], [-1.13, 0.55, 0.67], 0.056);
  box(pc, 0x33836b, [0.13, 0.13, 0.12], [-0.68, 0.54, 0.579], 0.06);
  box(pc, 0xd8ff94, [0.088, 0.088, 0.09], [-0.68, 0.54, 0.61], 0.044);
  const vents = new InstancedMesh(
    new RoundedBoxGeometry(0.05, 0.64, 0.095, 2, 0.024),
    plastic(0x197967),
    6,
  );
  for (let i = 0; i < 6; i++)
    vents.setMatrixAt(
      i,
      new Matrix4().makeTranslation(1.58, 2.41, -0.49 - i * 0.172),
    );
  pc.add(vents);
}

function peripherals(root: Group) {
  const board = new Group();
  root.add(board);
  board.position.set(-0.19, 0.16, 1.83);
  board.rotation.x = -0.1;
  box(board, 0x4fbea2, [3.09, 0.23, 1.17], [0, -0.03, 0], 0.105);
  box(board, 0xb1f8de, [3.12, 0.19, 1.19], [0, 0.04, 0], 0.092);
  box(board, 0x37675f, [2.91, 0.05, 1.01], [0, 0.13, 0], 0.025);

  const keys = new InstancedMesh(
    new RoundedBoxGeometry(0.197, 0.15, 0.186, 2, 0.04),
    plastic(0xffffff),
    48,
  );
  let count = 0;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 12; col++) {
      if (row === 3 && col >= 3 && col < 9) continue;
      const color =
        row === 0 && col === 0
          ? gold
          : col === 11 && row === 2
            ? pink
            : col === 0 || col === 11 || row === 3
              ? purple
              : ivory;
      keys.setMatrixAt(
        count,
        new Matrix4().makeTranslation(
          (col - 5.5) * 0.239,
          0.21,
          (row - 1.5) * 0.24,
        ),
      );
      keys.setColorAt(count++, new Color(color));
    }
  }
  keys.count = count;
  board.add(keys);
  box(board, ivory, [1.394, 0.15, 0.186], [0, 0.21, 0.36], 0.04);

  const mouse = new Group();
  mouse.position.set(1.94, 0, 1.59);
  mouse.rotation.y = 0.15;
  root.add(mouse);
  box(mouse, 0x49ac98, [0.55, 0.37, 0.84], [0, 0.095, 0], 0.18).scale.y = 0.49;
  box(mouse, ivory, [0.59, 0.54, 0.88], [0, 0.23, 0], 0.264).scale.y = 0.62;
  box(mouse, purple, [0.076, 0.11, 0.19], [0, 0.39, -0.138], 0.038);

  const cable = new CatmullRomCurve3([
    new Vector3(1.88, 0.14, 1.23),
    new Vector3(1.95, 0.09, 0.85),
    new Vector3(2.42, 0.055, 0.2),
    new Vector3(2.37, 0.05, -0.59),
    new Vector3(1.22, 0.095, -0.95),
  ]);
  root.add(new Mesh(new TubeGeometry(cable, 40, 0.031, 8), plastic(0x1c665c)));
}

function disk() {
  const disk = new Group();
  box(disk, purple, [1, 1.04, 0.17], [0, 0, 0], 0.073);
  box(disk, 0x624785, [0.69, 0.42, 0.03], [0, 0.31, 0.078], 0.015);
  box(disk, 0xe8e4ff, [0.52, 0.39, 0.058], [-0.064, 0.329, 0.092], 0.028);
  box(disk, 0x4d4664, [0.113, 0.244, 0.028], [0.058, 0.336, 0.121], 0.013);
  box(disk, white, [0.738, 0.46, 0.04], [0, -0.238, 0.084], 0.02);
  box(disk, pink, [0.738, 0.093, 0.042], [0, -0.42, 0.086], 0.02);
  for (let i = 0; i < 2; i++)
    box(
      disk,
      0x8479a8,
      [0.48, 0.028, 0.02],
      [0, -0.13 - i * 0.107, 0.104],
      0.01,
    );
  return disk;
}

function sparkle() {
  const path = new Shape();
  path.moveTo(0, 0.5);
  path.quadraticCurveTo(0.08, 0.08, 0.41, 0);
  path.quadraticCurveTo(0.08, -0.08, 0, -0.5);
  path.quadraticCurveTo(-0.08, -0.08, -0.41, 0);
  path.quadraticCurveTo(-0.08, 0.08, 0, 0.5);
  return new Mesh(
    new ExtrudeGeometry(path, {
      depth: 0.06,
      bevelSegments: 5,
      bevelThickness: 0.07,
      bevelSize: 0.049,
    }),
    plastic(gold),
  );
}

function ground() {
  const shade = texture(128, 128, (ctx) => {
    const fade = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    fade.addColorStop(0, "#0a5049");
    fade.addColorStop(0.62, "#0a504980");
    fade.addColorStop(1, "#0a504900");
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, 128, 128);
  });
  const group = new Group();
  function shadow(x: number, z: number, w: number, d: number, opacity: number) {
    const plane = new Mesh(
      new PlaneGeometry(w, d),
      new MeshBasicMaterial({
        map: shade,
        transparent: true,
        opacity,
        depthWrite: false,
      }),
    );
    plane.rotation.x = -Math.PI / 2;
    plane.position.set(x, 0, z);
    group.add(plane);
  }
  shadow(0.14, -0.27, 5.6, 4.5, 0.25);
  shadow(0, -0.4, 4.3, 3.25, 0.53);
  shadow(-0.18, 1.83, 4.55, 1.93, 0.53);
  shadow(1.95, 1.58, 0.93, 1.37, 0.6);
  return group;
}

export function mountComputer(canvas: HTMLCanvasElement) {
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  // Keep the drawing buffer below a megapixel, including on high-DPI screens.
  const scale = canvas.clientWidth <= 400 ? 110 : 160;
  renderer.setSize(7 * scale, 5 * scale, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  // Only the camera and the floating accessories move. Cache the model shadows.
  renderer.shadowMap.autoUpdate = false;

  const scene = new Scene();
  const camera = new OrthographicCamera(-3.5, 3.5, 2.5, -2.5, 0.1, 36);
  const key = new DirectionalLight(0xfff6e2, 1.97);
  key.position.set(-4, 7, 4.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.normalBias = 0.014;
  key.shadow.bias = -0.00013;
  key.shadow.radius = 4;
  const rim = new DirectionalLight(0xd0fff7, 1.85);
  rim.position.set(3, 4, -5);
  const fill = new PointLight(0xfffbe6, 14);
  fill.position.set(-1.45, 4.7, 3.9);
  scene.add(key, rim, fill, new HemisphereLight(0xfffaff, 0xa1c2df, 1.55));

  const model = new Group();
  monitor(model);
  peripherals(model);
  model.traverse((child) => {
    if (child instanceof Mesh && !child.material.transparent) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });
  scene.add(model, ground());

  const decor = new Group();
  const floppy = disk();
  floppy.position.set(-2.52, 2.3, 0.6);
  floppy.rotation.set(-0.08, -0.32, 0.32);
  decor.add(floppy);
  const star = sparkle();
  star.scale.setScalar(0.74);
  star.position.set(2.84, 2.06, 0.48);
  star.rotation.set(-0.28, -0.18, -0.17);
  decor.add(star);
  const twinkle = star.clone();
  twinkle.scale.setScalar(0.37);
  twinkle.position.set(2.53, 2.69, 0.48);
  decor.add(twinkle);
  const dot = new Mesh(new SphereGeometry(0.125, 24, 16), plastic(pink));
  dot.position.set(-2.08, 3.11, 0);
  decor.add(dot);
  scene.add(decor);

  let yaw = 0,
    pitch = 0,
    targetYaw = 0,
    targetPitch = 0,
    frame = 0;
  const introStart = performance.now();
  let last = introStart;
  let intro = true;
  // After the opening orbit, draw only in response to the pointer.
  function draw(now: number) {
    frame = 0;
    if (intro) {
      const progress = Math.min(Math.max(0, now - introStart) / 2100, 1);
      const phase = progress * Math.PI;
      targetYaw = -0.2 * Math.sin(phase * 2) * Math.sin(phase);
      targetPitch = 0.052 * Math.sin(phase);
      intro = progress < 1;
    }
    const step = 1 - Math.exp(-Math.max(0, now - last) / 115);
    last = now;
    yaw += (targetYaw - yaw) * step;
    pitch += (targetPitch - pitch) * step;
    const angle = 0.45 + yaw;
    const elevation = 0.3 + pitch;
    camera.position.setFromSphericalCoords(14, Math.PI / 2 - elevation, angle);
    const center = 1.53 + pitch * 0.37;
    camera.position.y += center;
    camera.lookAt(0, center, 0);
    camera.zoom = 1 - Math.max(0, pitch) * 0.95;
    camera.updateProjectionMatrix();
    decor.rotation.y = angle;
    floppy.position.y = 2.3 - yaw * 0.4;
    star.position.y = 2.06 + yaw * 0.45;
    floppy.rotation.y = -0.32 - yaw * 1.8;
    floppy.rotation.z = 0.32 + pitch;
    star.rotation.y = -0.18 + yaw * 1.5;
    twinkle.rotation.z = -0.1 - yaw;
    renderer.render(scene, camera);
    if (
      intro ||
      Math.abs(targetYaw - yaw) + Math.abs(targetPitch - pitch) > 0.0005
    )
      frame = requestAnimationFrame(draw);
  }
  function animate() {
    intro = false;
    if (frame || !canvas.hasAttribute("data-ready")) return;
    last = performance.now();
    frame = requestAnimationFrame(draw);
  }
  function move(event: PointerEvent) {
    const r = canvas.getBoundingClientRect();
    targetYaw = Math.max(
      -0.33,
      Math.min(0.33, ((event.clientX - r.left) / r.width - 0.5) * 0.66),
    );
    targetPitch = Math.max(
      -0.105,
      Math.min(0.105, (0.5 - (event.clientY - r.top) / r.height) * 0.21),
    );
    animate();
  }
  function reset() {
    targetYaw = targetPitch = 0;
    animate();
  }
  function lost() {
    cancelAnimationFrame(frame);
    frame = 0;
    delete canvas.dataset.ready;
  }
  function renderScene() {
    renderer.shadowMap.needsUpdate = true;
    draw(performance.now());
    canvas.dataset.ready = "";
  }
  renderScene();
  canvas.addEventListener("webglcontextlost", lost);
  canvas.addEventListener("webglcontextrestored", renderScene);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerdown", move);
  canvas.addEventListener("pointerleave", reset);
  canvas.addEventListener("pointercancel", reset);
  return () => {
    lost();
    canvas.removeEventListener("webglcontextlost", lost);
    canvas.removeEventListener("webglcontextrestored", renderScene);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerdown", move);
    canvas.removeEventListener("pointerleave", reset);
    canvas.removeEventListener("pointercancel", reset);
    scene.traverse((child) => {
      if (child instanceof Mesh) {
        child.geometry.dispose();
        child.material.map?.dispose();
        child.material.dispose();
        if (child instanceof InstancedMesh) child.dispose();
      }
    });
    key.shadow.dispose();
    renderer.clear();
    renderer.dispose();
  };
}
