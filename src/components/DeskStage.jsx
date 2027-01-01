import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { ArrowCounterClockwise } from "@phosphor-icons/react";
import stillLight from "../../assets/desk/desk-light.webp";
import stillDark from "../../assets/desk/desk-dark.webp";
import { useMotionPreference } from "../hooks/useMotionPreference";
import { useSceneQuality } from "./DeskScene/useSceneQuality";

const DeskScene = lazy(() => import("./DeskScene/DeskScene"));

class SceneBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function DeskStage({ theme, scrollRef }) {
  const stage = useRef(null);
  const quality = useSceneQuality();
  const reducedMotion = useMotionPreference();
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(true);
  const [resetSignal, setResetSignal] = useState(0);
  const live = quality.webgl && !reducedMotion && !failed;
  const markReady = useCallback(() => setReady(true), []);
  const markFailed = useCallback(() => setFailed(true), []);

  useEffect(() => {
    if (!live) {
      setReady(false);
      return;
    }
    // The text and still image paint first; the 3D download waits for an idle moment.
    const idle = window.requestIdleCallback || ((run) => window.setTimeout(run, 200));
    const cancel = window.cancelIdleCallback || window.clearTimeout;
    const handle = idle(() => setLoad(true), { timeout: 1200 });
    return () => cancel(handle);
  }, [live]);

  useEffect(() => {
    let onScreen = true;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    observer.observe(stage.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div className="pf-desk" ref={stage}>
      <div className="pf-desk-view">
        <img
          className={`pf-desk-still${live && ready ? " is-hidden" : ""}`}
          src={theme === "dark" ? stillDark : stillLight}
          width="1280"
          height="1120"
          alt="A developer desk with a monitor showing John Lester's projects, a keyboard, a lamp, a plant, books and a coffee mug"
          fetchPriority="high"
        />
        {live && load && (
          <div className="pf-desk-canvas" aria-hidden="true">
            <SceneBoundary onFail={markFailed}>
              <Suspense fallback={null}>
                <DeskScene
                  dark={theme === "dark"}
                  quality={quality}
                  active={visible}
                  resetSignal={resetSignal}
                  scrollElement={scrollRef.current}
                  onReady={markReady}
                  onSlow={markFailed}
                />
              </Suspense>
            </SceneBoundary>
          </div>
        )}
      </div>
      {live && ready && (
        <div className="pf-desk-bar">
          <p className="pf-meta">
            {quality.draggable ? "Drag and toss the things on my desk." : "Tap the things on my desk."}
          </p>
          <button type="button" className="pf-text-link" onClick={() => setResetSignal((value) => value + 1)}>
            Reset desk <ArrowCounterClockwise aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
