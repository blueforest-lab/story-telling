import * as THREE from "three";
import { OrbitControls } from "./vendor/OrbitControls.js";
import { OBJLoader } from "./vendor/OBJLoader.js";

const stage = document.querySelector("#stage");
const status = document.querySelector("#status");
const buttons = document.querySelector("#controls");

function showError(error) {
  status.textContent = "3Dモデルを表示できませんでした。ページ上の「見取り図」に切り替えられます。";
  buttons.disabled = true;
  console.warn(error);
}

async function start() {
  // ローカルビューアと同じOBJ描画・カメラ操作を、1モデル用に使います。
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  const canvas = renderer.domElement;
  canvas.setAttribute("aria-label", "車いす対応トイレの内部");
  canvas.setAttribute("aria-describedby", "instructions");
  stage.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.01, 100);
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableZoom = false;
  // スマホで縦にスワイプすると、物語の続きを読むスクロールができます。
  canvas.style.touchAction = "pan-y";

  let frame = 0;
  const observer = new ResizeObserver(resize);
  function invalidate() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      renderer.render(scene, camera);
    });
  }

  function resize() {
    const { clientWidth, clientHeight } = stage;
    if (!clientWidth || !clientHeight) return;
    renderer.setSize(clientWidth, clientHeight, false);
    camera.aspect = clientWidth / clientHeight;
    camera.updateProjectionMatrix();
    invalidate();
  }

  let contextLost = false;
  canvas.addEventListener("webglcontextlost", () => {
    contextLost = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    controls.dispose();
    canvas.removeAttribute("tabindex");
    showError(new Error("WebGL context lost"));
  });

  const [model, texture] = await Promise.all([
    new OBJLoader().loadAsync("./model/toilet.obj"),
    new THREE.TextureLoader().loadAsync("./model/toilet.jpg"),
  ]);
  if (contextLost) return;

  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide });
  model.traverse((object) => {
    if (!object.isMesh) return;
    for (const original of [].concat(object.material)) original.dispose();
    object.material = material;
  });
  scene.add(model);

  const box = new THREE.Box3().setFromObject(model);
  const bounds = box.getBoundingSphere(new THREE.Sphere());
  const initialDirection = new THREE.Vector3(0.3, 1.0, 1).normalize();
  controls.target.copy(bounds.center);
  controls.minDistance = bounds.radius * 0.25;
  controls.maxDistance = bounds.radius * 12;
  camera.near = bounds.radius * 0.01;
  camera.far = bounds.radius * 20;

  function reset() {
    // ローカルビューアと同じく、外接箱の8つの角が画面に入る距離を計算します。
    const right = new THREE.Vector3().crossVectors(camera.up, initialDirection).normalize();
    const up = new THREE.Vector3().crossVectors(initialDirection, right);
    const vertical = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const horizontal = vertical * camera.aspect;
    const corner = new THREE.Vector3();
    let distance = 0;
    for (const x of [box.min.x, box.max.x]) {
      for (const y of [box.min.y, box.max.y]) {
        for (const z of [box.min.z, box.max.z]) {
          corner.set(x, y, z).sub(bounds.center);
          const depth = corner.dot(initialDirection);
          const edge = Math.max(Math.abs(corner.dot(right)) / horizontal, Math.abs(corner.dot(up)) / vertical);
          distance = Math.max(distance, depth + edge);
        }
      }
    }
    camera.position.copy(controls.target).addScaledVector(initialDirection, distance * 1.1);
    controls.update();
    invalidate();
  }

  function zoom(factor) {
    const offset = camera.position.clone().sub(controls.target);
    const distance = THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance);
    camera.position.copy(controls.target).add(offset.setLength(distance));
    controls.update();
  }

  const keyboardRotation = new Map([
    ["ArrowLeft", [0.16, 0]],
    ["ArrowRight", [-0.16, 0]],
    ["ArrowUp", [0, 0.16]],
    ["ArrowDown", [0, -0.16]],
  ]);
  canvas.addEventListener("keydown", (event) => {
    const rotation = keyboardRotation.get(event.key);
    if (!rotation || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const offset = camera.position.clone().sub(controls.target);
    const angle = new THREE.Spherical().setFromVector3(offset);
    angle.theta += rotation[0];
    angle.phi += rotation[1];
    camera.position.copy(controls.target).add(offset.setFromSpherical(angle.makeSafe()));
    controls.update();
  });

  document.querySelector("#zoom-in").addEventListener("click", () => zoom(0.8));
  document.querySelector("#zoom-out").addEventListener("click", () => zoom(1.25));
  document.querySelector("#reset").addEventListener("click", reset);
  controls.addEventListener("change", invalidate);

  observer.observe(stage);
  resize();
  reset();
  canvas.tabIndex = 0;
  buttons.disabled = false;
  status.textContent = "";
}

start().catch(showError);
