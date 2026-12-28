"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { WSMark } from "./WSMark";
import type { CardInput } from "./IdCardScene";

const IdCardScene = dynamic(() => import("./IdCardScene"), { ssr: false });
const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (notify: () => void) => {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
};

class SceneBoundary extends Component<
  { children: ReactNode; onFailure: () => void },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFailure();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function SignatureHero({ children }: { children: ReactNode }) {
  const reduced = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(motionQuery).matches,
    () => true,
  );
  const [supported, setSupported] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const input = useRef<CardInput>({
    x: 0,
    y: 0,
    pitch: 0.04,
    yaw: -0.16,
    dragging: false,
  });
  const invalidate = useRef<(() => void) | null>(null);
  const start = useRef({ x: 0, y: 0 });
  const canRender = supported && !reduced && !failed;
  const onReady = useCallback(() => setReady(true), []);
  const onFailure = useCallback(() => {
    setFailed(true);
    setReady(false);
  }, []);
  const reset = useCallback(() => {
    input.current = { x: 0, y: 0, pitch: 0.04, yaw: -0.16, dragging: false };
    setDragging(false);
    invalidate.current?.();
  }, []);

  useEffect(() => {
    const probe = document.createElement("canvas");
    try {
      const context = probe.getContext("webgl2");
      setSupported(Boolean(context));
      context?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      setSupported(false);
    }
  }, []);

  const navigate = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
      return;
    const target = document.getElementById(id);
    if (!target) return;
    event.preventDefault();
    if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
    target.scrollIntoView({
      behavior: reduced ? "instant" : "smooth",
      block: "start",
    });
  };

  return (
    <>
      <section id="home" className="id-hero" aria-labelledby="intro-title">
        <div className="id-hero-layout page-width">
          <div className="id-hero-copy">
            <h1 id="intro-title">
              Wildan
              <br />
              Silki<span>.</span>
            </h1>
            <p>
              Backend systems, mobile apps,
              <br className="desktop-break" /> and tools for live visuals.
            </p>
            <div className="id-hero-links">
              <a
                className="id-primary"
                href="#resume"
                onClick={(event) => navigate(event, "resume")}
              >
                About me <span aria-hidden="true">↓</span>
              </a>
              <a
                className="id-work-link"
                href="#projects"
                onClick={(event) => navigate(event, "projects")}
              >
                Selected work
              </a>
            </div>
          </div>
          <div className="id-hero-art">
            <figure className="collage-project collage-tani">
              <Image
                src="/images/project-tani-cerdas-agricultural-nextjs.png"
                alt="Tani Cerdas agricultural data website"
                width={1000}
                height={625}
                sizes="(max-width: 760px) 65vw, 31vw"
                loading="eager"
              />
              <span>Tani Cerdas</span>
            </figure>
            <figure className="collage-project collage-maypi">
              <Image
                src="/images/project-maypi-platform-meter-analysis.jpeg"
                alt="MaYPI Platform water management website"
                width={1600}
                height={1000}
                sizes="(max-width: 760px) 65vw, 38vw"
                loading="eager"
              />
              <span>MaYPI Platform</span>
            </figure>
            <figure className="collage-project collage-mit">
              <Image
                src="/images/project-mit-profiling-backend-api.png"
                alt="MIT Profiling job listings interface"
                width={2560}
                height={1600}
                sizes="(max-width: 760px) 55vw, 34vw"
                loading="eager"
              />
              <span>MIT Profiling</span>
            </figure>
            <div
              className={`id-card-stage ${dragging ? "is-dragging" : ""}`}
              role="group"
              aria-label={canRender ? "Interactive WS ID card" : "WS ID card"}
              data-paused={paused || !canRender}
              data-keyboard-focus={keyboardFocus}
              aria-describedby="id-card-help"
              tabIndex={canRender ? 0 : undefined}
              onFocus={(event) =>
                setKeyboardFocus(event.currentTarget.matches(":focus-visible"))
              }
              onBlur={() => setKeyboardFocus(false)}
              onPointerDown={(event) => {
                // Clicking an already focused region can retain :focus-visible.
                setKeyboardFocus(false);
                if (
                  !canRender ||
                  paused ||
                  (event.pointerType === "mouse" && event.button !== 0)
                )
                  return;
                start.current = { x: event.clientX, y: event.clientY };
                input.current.dragging = true;
                setDragging(true);
                event.currentTarget.setPointerCapture(event.pointerId);
                invalidate.current?.();
              }}
              onPointerMove={(event) => {
                if (!canRender || paused) return;
                const bounds = event.currentTarget.getBoundingClientRect();
                if (input.current.dragging) {
                  const dx = (event.clientX - start.current.x) / bounds.width;
                  const dy =
                    event.pointerType === "touch"
                      ? 0
                      : (event.clientY - start.current.y) / bounds.height;
                  input.current.x = Math.max(-0.5, Math.min(0.5, dx * 2));
                  input.current.y = Math.max(-0.35, Math.min(0.35, -dy * 2));
                  input.current.yaw =
                    -0.16 + Math.max(-0.7, Math.min(0.7, dx * 2));
                  input.current.pitch =
                    0.04 + Math.max(-0.35, Math.min(0.35, dy));
                } else if (event.pointerType === "mouse") {
                  input.current.yaw =
                    -0.16 +
                    ((event.clientX - bounds.left) / bounds.width - 0.5) * 0.35;
                  input.current.pitch =
                    0.04 +
                    ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.18;
                }
                invalidate.current?.();
              }}
              onPointerUp={(event) => {
                if (!paused) reset();
                if (event.currentTarget.hasPointerCapture(event.pointerId))
                  event.currentTarget.releasePointerCapture(event.pointerId);
              }}
              onPointerCancel={() => {
                if (!paused) reset();
              }}
              onPointerLeave={() => {
                if (!input.current.dragging && !paused) reset();
              }}
              onKeyDown={(event) => {
                setKeyboardFocus(true);
                if (!canRender || paused) return;
                const change = 0.14;
                switch (event.key) {
                  case "ArrowLeft":
                    input.current.yaw = Math.max(
                      -0.9,
                      input.current.yaw - change,
                    );
                    break;
                  case "ArrowRight":
                    input.current.yaw = Math.min(
                      0.9,
                      input.current.yaw + change,
                    );
                    break;
                  case "ArrowUp":
                    input.current.pitch = Math.max(
                      -0.5,
                      input.current.pitch - change,
                    );
                    break;
                  case "ArrowDown":
                    input.current.pitch = Math.min(
                      0.5,
                      input.current.pitch + change,
                    );
                    break;
                  case "Home":
                    reset();
                    break;
                  default:
                    return;
                }
                event.preventDefault();
                invalidate.current?.();
              }}
            >
              <div
                className={`id-card-fallback signature-fallback ${ready && canRender ? "is-hidden" : ""}`}
              >
                <div className="fallback-strap" />
                <div className="fallback-card">
                  <WSMark />
                  <Image
                    src="/images/wildan-silki-profile.jpeg"
                    alt="Wildan Silki in the Indonesian countryside"
                    width={730}
                    height={973}
                    preload
                    sizes="(max-width: 760px) 48vw, 22vw"
                  />
                  <div>
                    <strong>Wildan Silki</strong>
                    <span>Software engineer</span>
                    <span>Indonesia</span>
                  </div>
                </div>
              </div>
              {canRender && (
                <SceneBoundary onFailure={onFailure}>
                  <IdCardScene
                    input={input}
                    requestRender={invalidate}
                    paused={paused}
                    onReady={onReady}
                    onFailure={onFailure}
                  />
                </SceneBoundary>
              )}
              <span className="id-card-focus-hint" aria-hidden="true">
                Arrow keys: rotate · Home: reset
              </span>
            </div>
          </div>
          <div className="id-hero-tools">
            <p id="id-card-help">
              {canRender
                ? "Drag the card · Arrow keys to rotate"
                : "Wildan Silki · Software engineer"}
            </p>
            <div>
              {canRender && (
                <button
                  type="button"
                  onClick={() => {
                    reset();
                    input.current.snap = true;
                    invalidate.current?.();
                  }}
                >
                  Reset view
                </button>
              )}
              <button
                type="button"
                aria-pressed={paused || reduced}
                disabled={!canRender}
                onClick={() => setPaused(!paused)}
              >
                {reduced
                  ? "Reduced motion"
                  : !canRender
                    ? "Static view"
                    : paused
                      ? "Resume motion"
                      : "Pause motion"}
              </button>
            </div>
          </div>
        </div>
      </section>
      {children}
    </>
  );
}
