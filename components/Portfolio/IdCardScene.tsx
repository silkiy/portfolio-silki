"use client";

import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import {
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
} from "react";
import {
  ACESFilmicToneMapping,
  BufferGeometry,
  CanvasTexture,
  CatmullRomCurve3,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Group,
  MathUtils,
  RepeatWrapping,
  Shape,
  ShapeGeometry,
  SRGBColorSpace,
  TextureLoader,
  Vector3,
  type Texture,
} from "three";
import { loadRoomEnvironment } from "./roomEnvironment";

export type CardInput = {
  x: number;
  y: number;
  pitch: number;
  yaw: number;
  dragging: boolean;
  snap?: boolean;
};
type Props = {
  input: MutableRefObject<CardInput>;
  requestRender: MutableRefObject<(() => void) | null>;
  paused: boolean;
  onReady: () => void;
  onFailure: () => void;
};

function cardOutline(width: number, height: number, radius: number) {
  const shape = new Shape();
  const left = -width / 2,
    bottom = -height / 2;
  shape.moveTo(left + radius, bottom);
  shape.lineTo(left + width - radius, bottom);
  shape.quadraticCurveTo(left + width, bottom, left + width, bottom + radius);
  shape.lineTo(left + width, bottom + height - radius);
  shape.quadraticCurveTo(
    left + width,
    bottom + height,
    left + width - radius,
    bottom + height,
  );
  shape.lineTo(left + radius, bottom + height);
  shape.quadraticCurveTo(left, bottom + height, left, bottom + height - radius);
  shape.lineTo(left, bottom + radius);
  shape.quadraticCurveTo(left, bottom, left + radius, bottom);
  return shape;
}

function makeStrap() {
  const curve = new CatmullRomCurve3([
    new Vector3(-0.18, 2.2, -0.04),
    new Vector3(-0.55, 3.05, -0.18),
    new Vector3(0.25, 3.5, -0.55),
    new Vector3(0.75, 3.05, -0.3),
    new Vector3(0.18, 2.2, -0.12),
  ]);
  const vertices: number[] = [],
    uvs: number[] = [],
    indices: number[] = [];
  const side = new Vector3();
  const normal = new Vector3();
  for (let index = 0; index <= 60; index++) {
    const t = index / 60,
      center = curve.getPoint(t);
    side
      .crossVectors(curve.getTangent(t), new Vector3(0, 0, 1))
      .normalize()
      .multiplyScalar(0.16);
    normal.crossVectors(curve.getTangent(t), side).normalize();
    for (const [direction, face] of [
      [-1, 1],
      [1, 1],
      [-1, -1],
      [1, -1],
    ]) {
      const vertex = center
        .clone()
        .addScaledVector(side, direction)
        .addScaledVector(normal, face * 0.012);
      vertices.push(vertex.x, vertex.y, vertex.z);
      uvs.push(direction === -1 ? 0 : 1, t * 8);
    }
    if (index < 60) {
      const a = index * 4,
        b = a + 4;
      indices.push(a, a + 1, b, a + 1, b + 1, b);
      indices.push(a + 2, b + 2, a + 3, a + 3, b + 2, b + 3);
      indices.push(a, b, a + 2, a + 2, b, b + 2);
      indices.push(a + 1, a + 3, b + 1, a + 3, b + 3, b + 1);
    }
  }
  indices.push(0, 2, 1, 1, 2, 3, 240, 241, 242, 241, 243, 242);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function makeFace(image: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  canvas.width = 840;
  canvas.height = 1260;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#f4f5f1";
  ctx.fillRect(0, 0, 840, 1260);
  ctx.fillStyle = "#2e4ccc";
  ctx.fillRect(0, 0, 88, 1260);
  ctx.save();
  ctx.translate(44, 86);
  ctx.scale(11, -11);
  ctx.translate(0.05, 0);
  ctx.fillStyle = "#f4f5f1";
  ctx.fill(
    new Path2D(
      "M-2.9 1.4H-2.22L-1.8-.35-1.22 1.4H-.65L-.08-.35.34 1.4H2.8V.75H1.29V.36L2.8-.29V-1.4H.45V-.75H2.15V-.36L.65.29.26-1.4H-.38L-.94.3-1.51-1.4H-2.15Z",
    ),
  );
  ctx.restore();
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(112, 70, 682, 880, 20);
  ctx.clip();
  const scale =
    Math.max(682 / image.naturalWidth, 880 / image.naturalHeight) * 1.25;
  ctx.drawImage(
    image,
    112 + (682 - image.naturalWidth * scale) / 2,
    70 + (880 - image.naturalHeight * scale) * 0.9,
    image.naturalWidth * scale,
    image.naturalHeight * scale,
  );
  ctx.restore();
  ctx.fillStyle = "#202320";
  const displayFont =
    getComputedStyle(document.body).getPropertyValue("--font-display").trim() ||
    "sans-serif";
  ctx.font = `600 64px ${displayFont}`;
  ctx.fillText("Wildan Silki", 120, 1040);
  ctx.font = "36px sans-serif";
  ctx.fillText("Software engineer", 120, 1110);
  ctx.fillText("Indonesia", 120, 1168);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

function makeFabric() {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#102783";
  ctx.fillRect(0, 0, 64, 64);
  for (let offset = 0; offset < 64; offset += 4) {
    ctx.fillStyle = "#213b9d";
    ctx.fillRect(offset, 0, 1, 64);
    ctx.fillStyle = "#182f8c";
    ctx.fillRect(0, offset, 64, 2);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  return texture;
}

function Card({ input, requestRender, paused, onReady, onFailure }: Props) {
  const fabric = useMemo(makeFabric, []);
  const photo = useLoader(TextureLoader, "/images/wildan-silki-profile.jpeg");
  const face = useMemo(
    () => makeFace(photo.image as HTMLImageElement),
    [photo],
  );
  const geometries = useMemo(() => {
    const shape = cardOutline(2.8, 4.2, 0.16);
    const body = new ExtrudeGeometry(shape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelSize: 0.055,
      bevelThickness: 0.035,
      bevelSegments: 3,
      steps: 1,
    });
    body.translate(0, 0, -0.08);
    const clip = new ExtrudeGeometry(cardOutline(0.46, 0.5, 0.065), {
      depth: 0.1,
      bevelEnabled: true,
      bevelSize: 0.025,
      bevelThickness: 0.02,
      bevelSegments: 3,
      steps: 1,
    });
    const front = new ShapeGeometry(cardOutline(2.69, 4.08, 0.12));
    const position = front.getAttribute("position"),
      uv = front.getAttribute("uv");
    for (let index = 0; index < position.count; index++)
      uv.setXY(
        index,
        (position.getX(index) + 1.345) / 2.69,
        (position.getY(index) + 2.04) / 4.08,
      );
    return { body, front, clip, strap: makeStrap() };
  }, []);
  const group = useRef<Group>(null);
  const visible = useRef(true);
  const initialized = useRef(false);
  const { gl, scene, camera, invalidate, viewport } = useThree();

  useEffect(() => {
    let active = true;
    requestRender.current = invalidate;
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.isIntersecting;
      if (entry.isIntersecting) invalidate();
    });
    observer.observe(gl.domElement);
    const visibility = () => {
      if (!document.hidden) invalidate();
    };
    const loss = (event: Event) => {
      event.preventDefault();
      onFailure();
    };
    document.addEventListener("visibilitychange", visibility);
    gl.domElement.addEventListener("webglcontextlost", loss);
    void gl
      .compileAsync(scene, camera)
      .then(() => {
        if (!active) return;
        if (group.current) group.current.visible = true;
        onReady();
        invalidate();
      })
      .catch(() => {
        if (active) onFailure();
      });
    return () => {
      active = false;
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      gl.domElement.removeEventListener("webglcontextlost", loss);
      requestRender.current = null;
    };
  }, [gl, scene, camera, invalidate, requestRender, onReady, onFailure]);
  useEffect(
    () => () => {
      face.dispose();
      fabric.dispose();
      Object.values(geometries).forEach((geometry) => geometry.dispose());
    },
    [face, fabric, geometries],
  );
  useEffect(() => {
    invalidate();
  }, [paused, invalidate]);

  useFrame((_, delta) => {
    if (!group.current || !visible.current || document.hidden) return;
    const target = input.current;
    const scale = Math.min(viewport.width / 3.9, viewport.height / 6.2);
    group.current.scale.setScalar(scale);
    if (!initialized.current) {
      group.current.position.y = -0.5 * scale;
      initialized.current = true;
    }
    if (target.snap) {
      group.current.position.set(0, -0.5 * scale, 0);
      group.current.rotation.set(0.04, -0.16, -0.12);
      target.snap = false;
    }
    let error = 0;
    const approach = (current: number, destination: number) => {
      const next = MathUtils.damp(
        current,
        destination,
        10,
        Math.min(delta, 0.05),
      );
      error = Math.max(error, Math.abs(next - destination));
      return next;
    };
    if (!paused) {
      group.current.position.x = approach(
        group.current.position.x,
        target.x * scale,
      );
      group.current.position.y = approach(
        group.current.position.y,
        (-0.5 + target.y) * scale,
      );
      group.current.rotation.x = approach(
        group.current.rotation.x,
        target.pitch,
      );
      group.current.rotation.y = approach(group.current.rotation.y, target.yaw);
      group.current.rotation.z = approach(
        group.current.rotation.z,
        -0.12 + target.x * -0.12,
      );
    }
    gl.domElement.dataset.sceneSettled = error < 0.0005 ? "true" : "false";
    gl.domElement.dataset.cardYaw = group.current.rotation.y.toFixed(4);
    gl.domElement.dataset.cardPitch = group.current.rotation.x.toFixed(4);
    gl.domElement.dataset.cardX = group.current.position.x.toFixed(4);
    gl.domElement.dataset.cardDragging = String(target.dragging);
    if (error >= 0.0005) invalidate();
  });

  return (
    <group ref={group} visible={false} rotation={[0.04, -0.16, -0.12]}>
      <mesh geometry={geometries.body}>
        <meshStandardMaterial
          color="#11151b"
          roughness={0.48}
          metalness={0.12}
          envMapIntensity={0.35}
        />
      </mesh>
      <mesh geometry={geometries.front} position={[0, 0, 0.12]}>
        <meshBasicMaterial map={face} toneMapped={false} />
      </mesh>
      <mesh geometry={geometries.strap}>
        <meshStandardMaterial
          map={fabric}
          roughness={0.95}
          metalness={0}
          side={DoubleSide}
        />
      </mesh>
      <mesh geometry={geometries.clip} position={[0, 2.12, 0.12]}>
        <meshStandardMaterial
          color="#aeb6c1"
          roughness={0.24}
          metalness={0.95}
        />
      </mesh>
      <mesh position={[0, 1.98, 0.25]}>
        <boxGeometry args={[0.24, 0.055, 0.025]} />
        <meshStandardMaterial color="#15191e" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0, -0.12]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[2.5, 3.9]} />
        <meshStandardMaterial color="#2e4ccc" roughness={0.7} />
      </mesh>
    </group>
  );
}

export default function IdCardScene(props: Props) {
  const [environment, setEnvironment] = useState<Texture | null>(null);
  const onFailure = props.onFailure;
  useEffect(() => {
    const controller = new AbortController();
    let lighting: Texture | undefined;
    void loadRoomEnvironment(controller.signal)
      .then((texture) => {
        if (controller.signal.aborted) {
          texture.dispose();
          return;
        }
        lighting = texture;
        setEnvironment(texture);
      })
      .catch(() => {
        if (!controller.signal.aborted) onFailure();
      });
    return () => {
      controller.abort();
      lighting?.dispose();
    };
  }, [onFailure]);
  if (!environment) return null;
  return (
    <Canvas
      aria-hidden="true"
      frameloop="demand"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 10], fov: 40 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      onCreated={({ gl, scene }) => {
        scene.environment = environment;
        gl.setClearColor(0, 0);
        gl.toneMapping = ACESFilmicToneMapping;
        gl.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
      }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[-3, 6, 7]} intensity={2.5} />
      <directionalLight position={[4, -2, 3]} intensity={0.8} />
      <Suspense fallback={null}>
        <Card {...props} />
      </Suspense>
    </Canvas>
  );
}
