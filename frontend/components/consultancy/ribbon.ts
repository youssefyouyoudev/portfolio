import * as THREE from "three";
import { TessellateModifier } from "three/examples/jsm/modifiers/TessellateModifier.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { SVGLoader } from "three/examples/jsm/loaders/SVGLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export async function mountRibbon(
  canvas: HTMLCanvasElement,
  context: WebGL2RenderingContext,
  initialPointer?: PointerEvent,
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
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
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
  const colors = [0xe6c497, 0x084d30, 0xffe4b8, 0x086040, 0xffac38];
  const compact = matchMedia("(max-width:760px)").matches;
  const parts = paths.map((path, index) => {
    const blank = new THREE.ExtrudeGeometry(SVGLoader.createShapes(path), {
      depth: 86,
      bevelSize: 8,
      bevelThickness: 9,
      bevelSegments: compact ? 2 : 5,
      curveSegments: compact ? 10 : 24,
    });
    const facets = new TessellateModifier(compact ? 82 : 48, 10).modify(blank);
    const geometry = mergeVertices(facets);
    blank.dispose();
    facets.dispose();
    const pos = geometry.attributes.position;
    // SVG Y points down. Mirror the winding as well as the coordinates
    // so that the lit surface faces the camera after conversion.
    const faces = geometry.getIndex()!;
    for (let j = 0; j < faces.count; j += 3) {
      const first = faces.getX(j);
      faces.setX(j, faces.getX(j + 2));
      faces.setX(j + 2, first);
    }
    const tones = new Float32Array(pos.count * 3);
    // Bow the folds back along their upper edge. Keep the base on the shelf.
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i),
        y = pos.getY(i);
      const turn = Math.max(0, (210 - y) / 210);
      const bend =
        index === 2 ? -125 * turn * turn : index === 3 ? -46 * turn * turn : 0;
      const height = (720 - y) / 704;
      const edge = pos.getZ(i) < 86 ? 0.58 : 1;
      const shade =
        index === 1
          ? 0.55 + height * 0.54
          : index === 3
            ? 0.31 + height * 0.83
            : index === 4
              ? 0.45 + height * 2.4
              : 0.62 + height * 0.4;
      tones.fill(edge * shade, i * 3, i * 3 + 3);
      pos.setXYZ(
        i,
        x - 658,
        368 - y,
        pos.getZ(i) + bend + 52 * Math.sin(y / 230) + 22 * Math.cos(x / 190),
      );
    }
    geometry.setAttribute("color", new THREE.BufferAttribute(tones, 3));
    geometry.computeVertexNormals();
    const material = new THREE.MeshPhysicalMaterial({
      color: colors[index],
      vertexColors: true,
      roughness: index === 4 ? 0.3 : 0.48,
      metalness: index === 4 ? 0.76 : 0.48,
      iridescence: index === 4 ? 0.16 : 0,
      iridescenceIOR: 1.3,
      iridescenceThicknessRange: [110, 190],
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.z = [-125, -205, 0, -12, 0][index];
    logo.add(mesh);
    return mesh;
  });
  const key = new THREE.DirectionalLight(0xffe3ba, 2),
    rim = new THREE.DirectionalLight(0xffedcb, 4);
  rim.position.set(1, 4, -3);
  const softbox = new THREE.PointLight(0xffde9a, 335000);
  softbox.position.set(-560, 600, 340);
  scene.add(softbox, key, rim);
  let frame = 0,
    visible = false,
    x = initialPointer ? initialPointer.clientX / innerWidth - 0.5 : 0,
    y = initialPointer ? initialPointer.clientY / innerHeight - 0.5 : 0,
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
    scene.environmentIntensity = 0.68 + day * 0.28;
    renderer.toneMappingExposure = 1.03 + day * 0.17;
    scene.environmentRotation.y = -0.48 + px * 0.7 + day * 1.1;
    key.color.setRGB(1, 0.77 + day * 0.15, 0.49 + day * 0.32);
    softbox.position.x = -550 + px * 480 + progress * 380;
    key.intensity = 2.2 - day * 0.45;
    key.position.set(-3 + px * 2, 4 + py, 3);
    rim.intensity = 5 - day * 2;
    camera.position.set(
      -510 + px * 660,
      80 + py * 220 + progress * 320,
      2150 - progress * 90,
    );
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
    if (!canvas.dataset.ready) canvas.dataset.ready = "true";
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
    const pixels = Math.max(1, canvas.clientWidth * canvas.clientHeight);
    const budget = navigator.hardwareConcurrency <= 4 ? 360000 : 930000;
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio,
        innerWidth <= 760 ? 1.5 : 2,
        Math.sqrt(budget / pixels),
      ),
    );
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    request();
  }
  function pointer(e: PointerEvent) {
    if (!visible) return;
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
  window.addEventListener("pointerdown", pointer);
  window.addEventListener("scroll", move);
  document.addEventListener("visibilitychange", request);
  return () => {
    visible = false;
    cancelAnimationFrame(frame);
    sizes.disconnect();
    observer.disconnect();
    theme.disconnect();
    window.removeEventListener("pointermove", pointer);
    window.removeEventListener("pointerdown", pointer);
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
