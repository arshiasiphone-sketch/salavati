"use client";

import { useEffect, useRef } from "react";
import { ArrowUpLeft, ArrowUpRight, Code2, Workflow, Layers3, Palette, Printer, PenTool } from "lucide-react";
import * as THREE from "three";
import { softwareServices } from "@/content/software-services";
import { graphicServices } from "@/content/graphic-services";

const icons = [Code2, Workflow, Layers3];
const graphicIcons = [PenTool, Palette, Printer];

function ServicesUniverse() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(canvas.clientWidth || 900, canvas.clientHeight || 420, false);
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, (canvas.clientWidth || 900) / (canvas.clientHeight || 420), 0.1, 100);
    camera.position.z = 14;

    const count = window.innerWidth < 760 ? 100 : 190;
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 23;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 7;
      positions.set([x, y, z], i * 3);
      seeds.set([x, y, z], i * 3);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({ color: 0xc5a46d, size: 0.035, transparent: true, opacity: 0.72, sizeAttenuation: true });
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const rings = new THREE.Group();
    scene.add(rings);
    for (let i = 0; i < 3; i++) {
      const ringGeometry = new THREE.TorusGeometry(2.15 + i * 0.62, 0.006, 6, 180);
      const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xc5a46d, transparent: true, opacity: 0.22 - i * 0.045 });
      const ring = new THREE.Mesh(ringGeometry, ringMaterial);
      ring.rotation.x = 0.6 + i * 0.34;
      ring.rotation.y = i * 0.7;
      rings.add(ring);
    }

    let frame = 0;
    let raf = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.7;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.5;
    };
    const onLeave = () => { targetX = 0; targetY = 0; };
    const resize = () => {
      const width = canvas.clientWidth || 900;
      const height = canvas.clientHeight || 420;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    canvas.addEventListener("pointermove", onPointer);
    canvas.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    const animate = () => {
      frame += 0.006;
      pointerX += (targetX - pointerX) * 0.025;
      pointerY += (targetY - pointerY) * 0.025;
      for (let i = 0; i < count; i++) {
        positions[i * 3] = seeds[i * 3] + Math.sin(frame + seeds[i * 3 + 1] * 0.6) * 0.12;
        positions[i * 3 + 1] = seeds[i * 3 + 1] + Math.cos(frame * 0.7 + seeds[i * 3] * 0.45) * 0.16;
      }
      geometry.attributes.position.needsUpdate = true;
      particles.rotation.y += 0.00035;
      rings.rotation.z = Math.sin(frame * 0.22) * 0.08;
      rings.rotation.y += 0.0011;
      scene.rotation.x += (pointerY - scene.rotation.x) * 0.018;
      scene.rotation.y += (pointerX - scene.rotation.y) * 0.018;
      renderer.render(scene, camera);
      raf = window.requestAnimationFrame(animate);
    };
    animate();
    return () => {
      window.cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", onPointer);
      canvas.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
      geometry.dispose(); material.dispose();
      rings.children.forEach((child) => { const mesh = child as THREE.Mesh; mesh.geometry.dispose(); (mesh.material as THREE.Material).dispose(); });
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="services-universe-canvas" aria-hidden="true" />;
}

export default function SoftwareServices({ language }: { language: "fa" | "en" }) {
  const content = softwareServices[language];
  const graphics = graphicServices[language];
  const isFa = language === "fa";

  return <section id="services" className={`software-services-section section-shell ${isFa ? "is-fa" : "is-en"}`} aria-labelledby="services-title">
    <ServicesUniverse />
    <div className="software-services-heading" data-reveal>
      <span className="section-index">B —</span>
      <div><p className="software-services-eyebrow">{content.eyebrow}</p><h2 id="services-title">{content.title}</h2><p className="software-services-intro">{content.intro}</p></div>
    </div>
    <div className="software-service-list">
      {content.groups.map((group, index) => {
        const Icon = icons[index];
        return <article className={`software-service-card service-card-${index + 1}`} key={group.number} data-reveal style={{ "--service-order": index } as React.CSSProperties} onPointerMove={(event) => { if (event.pointerType !== "mouse") return; const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--card-pointer-x", `${event.clientX - rect.left}px`); event.currentTarget.style.setProperty("--card-pointer-y", `${event.clientY - rect.top}px`); }} onPointerLeave={(event) => { event.currentTarget.style.setProperty("--card-pointer-x", "50%"); event.currentTarget.style.setProperty("--card-pointer-y", "0%"); }}>
          <div className="software-card-top"><span className="software-service-number">{group.number} / 03</span><span className="software-card-icon"><Icon size={22} strokeWidth={1.35}/></span></div>
          <h3>{group.title}</h3><p className="software-card-description">{group.description}</p>
          <ul>{group.items.map((item) => <li key={item}><span>{item}</span><span className="service-item-arrow" aria-hidden="true">{isFa ? <ArrowUpLeft size={15}/> : <ArrowUpRight size={15}/>}</span></li>)}</ul>
          <span className="software-card-glow" aria-hidden="true" />
        </article>;
      })}
    </div>
    <div className="software-skills" data-reveal><div className="software-skills-heading"><span className="section-index">{isFa ? "مهارت‌ها" : "SKILLS"}</span><h3>{content.skillsTitle}</h3></div><div className="software-skills-list">{content.skills.map((skill) => <div className="software-skill" key={skill.name}><span>{skill.name}</span><span>{skill.level}</span></div>)}</div></div>

    <div className="graphic-services-block" aria-labelledby="graphic-services-title">
      <div className="graphic-services-heading" data-reveal><span className="graphic-services-divider"/><div><p className="software-services-eyebrow">{graphics.eyebrow}</p><h2 id="graphic-services-title">{graphics.title}</h2><p className="software-services-intro">{graphics.intro}</p></div></div>
      <div className="software-service-list graphic-service-list">{graphics.groups.map((group,index) => { const Icon = graphicIcons[index]; return <article className={`software-service-card graphic-service-card graphic-card-${index+1}`} key={group.number} data-reveal style={{ "--service-order": index } as React.CSSProperties} onPointerMove={(event) => { if(event.pointerType !== "mouse") return; const rect=event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--card-pointer-x",`${event.clientX-rect.left}px`); event.currentTarget.style.setProperty("--card-pointer-y",`${event.clientY-rect.top}px`); }} onPointerLeave={(event)=>{event.currentTarget.style.setProperty("--card-pointer-x","50%");event.currentTarget.style.setProperty("--card-pointer-y","0%");}}>
        <div className="software-card-top"><span className="software-service-number">{group.number} / 03</span><span className="software-card-icon"><Icon size={22} strokeWidth={1.35}/></span></div><h3>{group.title}</h3><p className="software-card-description">{group.description}</p><ul>{group.items.map(item=><li key={item}><span>{item}</span><span className="service-item-arrow" aria-hidden="true">{isFa?<ArrowUpLeft size={15}/>:<ArrowUpRight size={15}/>}</span></li>)}</ul><span className="software-card-glow" aria-hidden="true"/>
      </article>; })}</div>
      <div className="software-skills graphic-skills" data-reveal><div className="software-skills-heading"><span className="section-index">{isFa?"ابزارها":"TOOLS"}</span><h3>{graphics.skillsTitle}</h3></div><div className="software-skills-list">{graphics.skills.map(skill=><div className="software-skill" key={skill.name}><span>{skill.name}</span><span>{skill.level}</span></div>)}</div></div>
      <div className="graphic-approach" data-reveal><span className="graphic-approach-mark" aria-hidden="true">“</span><div><h3>{graphics.approachTitle}</h3><p>{graphics.approach}</p></div></div>
    </div>
  </section>;
}
