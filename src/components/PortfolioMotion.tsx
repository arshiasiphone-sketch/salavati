"use client";

import { useEffect } from "react";

export default function PortfolioMotion({ language }: { language: "fa" | "en" }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    let revert: (() => void) | undefined;
    const scope = document.querySelector<HTMLElement>(".portfolio");
    if (!scope) return;
    scope.classList.add("motion-ready");

    const loadScrollMotion = () => {
      void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([gsapModule, triggerModule]) => {
        if (cancelled) return;
        const gsap = gsapModule.gsap;
        const ScrollTrigger = triggerModule.ScrollTrigger;
        gsap.registerPlugin(ScrollTrigger);

        const context = gsap.context(() => {
          // One-way reveals are intentional: reverse-on-scroll could leave an
          // element at opacity 0 when ScrollTrigger initializes after it passed.
          gsap.utils.toArray<HTMLElement>("[data-reveal]", scope).forEach((element) => {
            gsap.fromTo(element, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.82, ease: "power2.out", immediateRender: false, scrollTrigger: { trigger: element, start: "top 88%", once: true } });
          });
          // The hero's orbital instrument turns as the visitor scrolls away
          // from the opening scene, giving the first visual a scroll narrative.
          gsap.to(".orbital-mark svg", { rotate: 180, scale: 0.9, ease: "none", transformOrigin: "50% 50%", scrollTrigger: { trigger: ".hero-section", start: "top top", end: "bottom top", scrub: 1 } });
          gsap.utils.toArray<SVGPathElement>(".process-path", scope).forEach((path) => {
            const length = path.getTotalLength();
            gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
            gsap.to(path, { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".process-section", start: "top 65%", end: "bottom 70%", scrub: 0.8 } });
          });
          gsap.utils.toArray<SVGSVGElement>(".project-art", scope).forEach((artwork) => {
            gsap.from(artwork, { opacity: 0, clipPath: "inset(8% 8% 8% 8%)", duration: 1.15, ease: "power3.out", scrollTrigger: { trigger: artwork, start: "top 82%", toggleActions: "play none none reverse" } });
          });
          gsap.utils.toArray<SVGElement>(".art-orbit", scope).forEach((orbit, index) => {
            gsap.to(orbit, { rotate: index % 2 ? -360 : 360, duration: index % 2 ? 42 : 54, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
          });
          gsap.utils.toArray<SVGElement>(".art-node, .seo-node, .campaign-node", scope).forEach((node, index) => {
            gsap.to(node, { y: index % 2 ? -5 : 5, scale: 1.045, duration: 1.8 + (index % 4) * 0.28, ease: "sine.inOut", repeat: -1, yoyo: true, delay: index * 0.09, transformOrigin: "50% 50%" });
          });
          gsap.utils.toArray<SVGPathElement>(".art-branch, .art-wire", scope).forEach((path, index) => {
            const length = path.getTotalLength();
            gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
            gsap.to(path, { strokeDashoffset: 0, duration: 1.8 + index * 0.12, ease: "power2.inOut", repeat: -1, yoyo: true, delay: index * 0.06 });
          });
          gsap.to(".art-core", { scale: 1.08, duration: 2.4, ease: "sine.inOut", repeat: -1, yoyo: true, transformOrigin: "50% 50%" });
          gsap.to(".seo-pulse", { scale: 1.14, opacity: 0.55, duration: 2.2, ease: "sine.inOut", repeat: -1, yoyo: true, transformOrigin: "50% 50%" });
          gsap.to(".campaign-arrow", { y: 8, opacity: 0.55, duration: 1.2, ease: "sine.inOut", repeat: -1, yoyo: true });
          gsap.from(".process-step", { y: 24, opacity: 0.4, stagger: 0.12, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: ".process-track", start: "top 75%", toggleActions: "play none none reverse" } });
          gsap.to(".contact-orbit", { rotate: 360, duration: 70, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
          gsap.utils.toArray<HTMLElement>("[data-gallery-frame]", scope).forEach((frame, index) => {
            const depth = frame.querySelector<HTMLElement>(".gallery-image-depth");
            if (!depth) return;
            gsap.fromTo(frame, { clipPath: "inset(12% 0 12% 0)", opacity: 0.35 }, { clipPath: "inset(0% 0 0% 0)", opacity: 1, duration: 1.2, ease: "power3.out", immediateRender: false, scrollTrigger: { trigger: frame, start: "top 84%", once: true } });
            gsap.to(depth, { yPercent: index % 2 ? 11 : -11, ease: "none", scrollTrigger: { trigger: frame, start: "top bottom", end: "bottom top", scrub: 1.1, invalidateOnRefresh: true } });
          });
        }, scope);
        revert = () => context.revert();
      }).catch(() => {
        // The complete page remains visible and functional when the optional motion chunk cannot load.
      });
    };

    // Initialize scroll-linked motion as soon as the component mounts. Deferring
    // the GSAP chunk until the first scroll made touch users miss the reveal
    // setup when they began scrolling before the chunk finished loading.
    loadScrollMotion();
    const projectVisuals = scope.querySelectorAll<HTMLElement>(".project-visual");
    const galleryWindows = scope.querySelectorAll<HTMLElement>("[data-gallery-window]");
    const handlePointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = event.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--pointer-x", `${((event.clientX - rect.left) / rect.width - 0.5) * 2}`);
      target.style.setProperty("--pointer-y", `${((event.clientY - rect.top) / rect.height - 0.5) * 2}`);
    };
    const resetPointer = (event: PointerEvent) => {
      const target = event.currentTarget as HTMLElement;
      target.style.setProperty("--pointer-x", "0"); target.style.setProperty("--pointer-y", "0");
    };
    const handleGalleryPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = event.currentTarget as HTMLElement;
      const rect = target.getBoundingClientRect();
      target.style.setProperty("--gallery-x", `${((event.clientX - rect.left) / rect.width - 0.5) * 2}`);
      target.style.setProperty("--gallery-y", `${((event.clientY - rect.top) / rect.height - 0.5) * 2}`);
      target.style.setProperty("--gallery-tilt-x", `${((event.clientX - rect.left) / rect.width - 0.5) * 4.8}deg`);
      target.style.setProperty("--gallery-tilt-y", `${((event.clientY - rect.top) / rect.height - 0.5) * -4.8}deg`);
    };
    const resetGalleryPointer = (event: PointerEvent) => {
      const target = event.currentTarget as HTMLElement;
      target.style.setProperty("--gallery-x", "0"); target.style.setProperty("--gallery-y", "0"); target.style.setProperty("--gallery-tilt-x", "0deg"); target.style.setProperty("--gallery-tilt-y", "0deg");
    };
    projectVisuals.forEach((visual) => { visual.addEventListener("pointermove", handlePointer); visual.addEventListener("pointerleave", resetPointer); });
    galleryWindows.forEach((visual) => { visual.addEventListener("pointermove", handleGalleryPointer); visual.addEventListener("pointerleave", resetGalleryPointer); });
    return () => { cancelled = true; scope.classList.remove("motion-ready"); projectVisuals.forEach((visual) => { visual.removeEventListener("pointermove", handlePointer); visual.removeEventListener("pointerleave", resetPointer); }); galleryWindows.forEach((visual) => { visual.removeEventListener("pointermove", handleGalleryPointer); visual.removeEventListener("pointerleave", resetGalleryPointer); }); revert?.(); };
  }, [language]);

  return null;
}


