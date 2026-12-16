import * as THREE from "three";
import { TessellateModifier } from "three/examples/jsm/modifiers/TessellateModifier.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export async function mountRibbon(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
) {
  const data = await fetch("/brand/ribbon-dark.svg").then((r) => r.text());
  const paths = new SVGLoader().parse(data).paths;
  if (paths.length !== 5 || !canvas.isConnected) return;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(27, 1.6, 1, 6000);
  const studio = new RoomEnvironment(),
    pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(studio, 0.04);
  scene.environment = env.texture;
  studio.dispose();
  pmrem.dispose();
  const logo = new THREE.Group();
  scene.add(logo);
  const colors = [0xe6cda0, 0x06432c, 0xffedcb, 0x006339, 0xffb647];
  const compact = matchMedia("(max-width:760px)").matches;
  const parts = paths.map((path, index) => {
    const blank = new THREE.ExtrudeGeometry(SVGLoader.createShapes(path), {
      depth: 64,
      bevelSize: 5,
      bevelThickness: 6,
      bevelSegments: compact ? 2 : 5,
      curveSegments: compact ? 10 : 24,
    });
    const facets = new TessellateModifier(compact ? 82 : 48, 10).modify(blank);
    const geometry = mergeVertices(facets);
    blank.dispose();
    facets.dispose();
    const pos = geometry.attributes.position;
    // Bow the folds back along their upper edge. Keep the base on the shelf.
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i);
      const turn = Math.max(0, (210 - y) / 210);
      const bend =
        index === 2 ? -125 * turn * turn : index === 3 ? -46 * turn * turn : 0;
      pos.setXYZ(
        i,
        x - 658,
        368 - y,
        pos.getZ(i) + bend + 65 * Math.sin(y / 215),
      );
    }
    geometry.computeVertexNormals();
    const material = new THREE.MeshStandardMaterial({
      color: colors[index],
      roughness: index === 4 ? 0.26 : 0.41,
      metalness: index === 4 ? 0.72 : 0.55,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.z = [-110, -184, 0, -12, 0][index];
    logo.add(mesh);
    return mesh;
  });
  const key = new THREE.DirectionalLight(0xffe3ba, 2),
    rim = new THREE.DirectionalLight(0xffedcb, 4);
  rim.position.set(1, 4, -3);
  const softbox = new THREE.PointLight(0xffde9a, 680000);
  softbox.position.set(-560, 600, 340);
  scene.add(softbox, key, rim);
  let frame = 0,
    visible = false,
    x = 0,
    y = 0,
    scroll = 0,
    px = 0,
    py = 0,
    progress = 0,
    day = Number(!document.documentElement.classList.contains("dark")),
    targetDay = day;
  let start = 0;
  function render(now: number) {
    frame = 0;
    if (!visible || document.hidden) return;
    px += (x - px) * 0.12;
    py += (y - py) * 0.12;
    progress += (scroll - progress) * 0.11;
    day += (targetDay - day) * 0.13;
    if (!start) start = now;
    const intro = Math.max(0, 1 - (now - start) / 880) ** 3;
    parts.forEach((part, i) => {
      part.position.y = intro * (i + 1) * 23;
    });
    scene.environmentIntensity = 0.78 + day * 0.18;
    key.intensity = 2.7 - day * 0.7;
    key.position.set(-3 + px * 2, 4 + py, 3);
    rim.intensity = 5 - day * 2;
    camera.position.set(
      440 + px * 380,
      98 + py * 180 + progress * 300,
      2020 - progress * 80,
    );
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    canvas.dataset.ready = "true";
    if (
      intro ||
      Math.abs(x - px) +
        Math.abs(y - py) +
        Math.abs(scroll - progress) +
        Math.abs(day - targetDay) >
        0.001
    )
      request();
  }
  function request() {
    if (!frame && visible && !document.hidden)
      frame = requestAnimationFrame(render);
  }
  function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, compact ? 1.35 : 1.8));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    request();
  }
  function pointer(e: PointerEvent) {
    if (!visible || e.pointerType === "touch") return;
    x = e.clientX / innerWidth - 0.5;
    y = e.clientY / innerHeight - 0.5;
    request();
  }
  function move() {
    if (visible) {
      scroll = Math.min(1, Math.max(0, scrollY / innerHeight));
      request();
    }
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    move();
  });
  const theme = new MutationObserver(() => {
    targetDay = Number(!document.documentElement.classList.contains("dark"));
    request();
  });
  theme.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  observer.observe(canvas);
  window.addEventListener("pointermove", pointer);
  window.addEventListener("scroll", move);
  document.addEventListener("visibilitychange", request);
  return () => {
    visible = false;
    cancelAnimationFrame(frame);
    sizes.disconnect();
    observer.disconnect();
    theme.disconnect();
    window.removeEventListener("pointermove", pointer);
    window.removeEventListener("scroll", move);
    document.removeEventListener("visibilitychange", request);
    parts.forEach((m) => {
      m.geometry.dispose();
      m.material.dispose();
    });
    env.dispose();
    renderer.dispose();
    delete canvas.dataset.ready;
  };
}
