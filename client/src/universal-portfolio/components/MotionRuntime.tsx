import { Component, lazy, Suspense, useEffect, useRef, useState, type ErrorInfo, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { animate } from "motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useMotionSettings } from "./MotionProvider";

const AmbientScene = lazy(() => import("./AmbientScene"));
gsap.registerPlugin(ScrollTrigger);

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: Error, info: ErrorInfo) {
    console.warn("Ambient WebGL scene unavailable; using the CSS background.", error, info.componentStack);
  }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function MotionRuntime() {
  const { enabled } = useMotionSettings();
  const { pathname } = useLocation();
  const cursor = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(!document.hidden);

  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  useEffect(() => {
    if (!enabled || !visible) return;
    const lenis = new Lenis({ autoRaf: true });
    lenis.on("scroll", ScrollTrigger.update);
    return () => lenis.destroy();
  }, [enabled, visible]);

  useEffect(() => {
    if (!enabled) return;
    const root = document.getElementById("main-content");
    if (!root) return;
    let context: gsap.Context | undefined;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        context?.revert();
        context = gsap.context(() => {
          root.querySelectorAll("main section").forEach((section) => {
            const heading = section.querySelector("h2");
            if (heading) gsap.fromTo(heading, { y: 12 }, {
              y: 0, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "top 35%", scrub: true },
            });
          });
        });
      });
    };
    const observer = new MutationObserver(update);
    observer.observe(root, { childList: true, subtree: true });
    update();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      context?.revert();
    };
  }, [enabled, pathname]);

  useEffect(() => {
    if (!enabled || !window.matchMedia("(pointer: fine)").matches || !cursor.current) return;
    const element = cursor.current;
    const move = (event: PointerEvent) => {
      element.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      element.style.opacity = "1";
      element.classList.toggle("cursor-active", event.target instanceof Element && Boolean(event.target.closest("a, button, input, textarea")));
    };
    const click = () => {
      const animation = animate(element, { scale: [1, 1.8, 1] }, { duration: 0.35 });
      animation.finished.catch((error: unknown) => console.warn("Cursor animation interrupted", error));
    };
    const leave = () => { element.style.opacity = "0"; };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", click);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", click);
      document.removeEventListener("pointerleave", leave);
    };
  }, [enabled]);

  return (
    <>
      {enabled && <SceneBoundary><Suspense fallback={null}><AmbientScene visible={visible} /></Suspense></SceneBoundary>}
      {enabled && <div ref={cursor} aria-hidden="true" className="fixed left-[-12px] top-[-12px] z-[100] size-6 pointer-events-none rounded-full border border-[var(--page-accent)] bg-[var(--page-accent-soft)] opacity-0 shadow-[0_0_22px_var(--page-accent)] transition-[width,height,border-radius,opacity] duration-200 data-[active=true]:size-[38px] data-[active=true]:rounded-[35%]" />}
    </>
  );
}
