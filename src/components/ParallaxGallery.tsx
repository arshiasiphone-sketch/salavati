"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

type Language = "fa" | "en";

const frames = [
  { id: "01", titleFa: "روایت در نور", titleEn: "Narrative in light", noteFa: "فضا · هویت · حس", noteEn: "SPACE · IDENTITY · MOOD", image: "/images/gallery/narrative-light.jpg", shape: "gallery-frame-tall" },
  { id: "02", titleFa: "جزئیات، زبان برند", titleEn: "Detail as a brand language", noteFa: "جزئیات بصری", noteEn: "VISUAL DETAIL", image: "/images/gallery/brand-detail.jpg", shape: "gallery-frame-wide" },
  { id: "03", titleFa: "ساختار و حرکت", titleEn: "Structure in motion", noteFa: "فرم · ریتم · ترکیب", noteEn: "FORM · RHYTHM · COMPOSITION", image: "/images/gallery/structure-motion.jpg", shape: "gallery-frame-tall" },
  { id: "04", titleFa: "نگاه از زاویه‌ای دیگر", titleEn: "A different point of view", noteFa: "الهام بصری", noteEn: "VISUAL INSPIRATION", image: "/images/gallery/different-angle.jpg", shape: "gallery-frame-wide" },
  { id: "05", titleFa: "آرامش در ترکیب", titleEn: "Quiet composition", noteFa: "فضای خلاق", noteEn: "CREATIVE SPACE", image: "/images/gallery/quiet-composition.jpg", shape: "gallery-frame-tall" },
];

export default function ParallaxGallery({ language }: { language: Language }) {
  const galleryRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const isFa = language === "fa";
  const activeFrame = activeIndex === null ? null : frames[activeIndex];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIndex !== null && !dialog.open) dialog.showModal();
    if (activeIndex === null && dialog.open) dialog.close();
  }, [activeIndex]);

  const move = (step: number) => setActiveIndex((index) => index === null ? null : (index + step + frames.length) % frames.length);

  return <section ref={galleryRef} className="visual-gallery section-shell" aria-labelledby="gallery-title">
    <div className="gallery-heading" data-reveal>
      <span className="section-index">B.1 —</span>
      <div><p className="gallery-eyebrow">{isFa ? "آرشیو بصری / نگاه و الهام" : "VISUAL ARCHIVE / OBSERVATION & INSPIRATION"}</p><h2 id="gallery-title">{isFa ? <>تصویر،<br/><em>فراتر از قاب.</em></> : <>Images,<br/><em>beyond the frame.</em></>}</h2></div>
      <p className="gallery-intro">{isFa ? "یک گالری تصویری با عمق، ریتم و حرکت؛ برای تجربه‌ی جزئیات از زاویه‌ای تازه." : "A visual gallery shaped by depth, rhythm, and motion—inviting a closer look from a different angle."}</p>
    </div>
    <div className="gallery-grid">
      {frames.map((frame, index) => <figure className={`gallery-frame ${frame.shape} gallery-frame-${index + 1}`} key={frame.id} data-gallery-frame data-reveal>
        <button className="gallery-frame-trigger" type="button" onClick={() => setActiveIndex(index)}>
          <div className="gallery-image-window" data-gallery-window>
            <div className="gallery-image-depth"><Image className="gallery-image" src={frame.image} alt={isFa ? frame.titleFa : frame.titleEn} fill sizes="(max-width: 600px) 82vw, (max-width: 900px) 48vw, 42vw" /></div>
            <span className="gallery-image-grain" aria-hidden="true"/><span className="gallery-image-shade" aria-hidden="true"/>
            <span className="gallery-frame-index" dir="ltr">{frame.id} / 05</span>
            <span className="gallery-crosshair" aria-hidden="true">+</span>
            <span className="gallery-frame-caption"><strong>{isFa ? frame.titleFa : frame.titleEn}</strong><small>{isFa ? frame.noteFa : frame.noteEn}</small></span>
            <span className="gallery-open-label" aria-hidden="true">{isFa ? "برای مشاهده باز کن" : "OPEN STUDY"}<ChevronLeft size={14}/></span>
          </div>
        </button>
        <figcaption><span>{isFa ? "مطالعه‌ی بصری" : "VISUAL STUDY"}</span><span>{frame.id}</span></figcaption>
      </figure>)}
    </div>
    <div className="gallery-endline"><span/>{isFa ? "ادامه‌ی نگاه؛ همیشه در حال کشف." : "THE VIEW CONTINUES. ALWAYS DISCOVERING."}<span/></div>

    <dialog ref={dialogRef} className="gallery-lightbox" aria-label={isFa ? "نمایشگر گالری" : "Gallery lightbox"} onClose={() => setActiveIndex(null)} onClick={(event) => { if (event.target === event.currentTarget) setActiveIndex(null); }} onKeyDown={(event) => { if (event.key === "ArrowLeft") { event.preventDefault(); move(isFa ? 1 : -1); } if (event.key === "ArrowRight") { event.preventDefault(); move(isFa ? -1 : 1); } }}>
      {activeFrame && <div className="lightbox-stage" dir={isFa ? "rtl" : "ltr"}>
        <div className="lightbox-topline"><span>{isFa ? "آرشیو بصری / مطالعه" : "VISUAL ARCHIVE / STUDY"}</span><span dir="ltr">{activeFrame.id} <i>/</i> 05</span><button type="button" className="lightbox-close" onClick={() => setActiveIndex(null)} aria-label={isFa ? "بستن نمایشگر" : "Close viewer"}><X size={19}/></button></div>
        <div className="lightbox-image-wrap"><Image src={activeFrame.image} alt={isFa ? activeFrame.titleFa : activeFrame.titleEn} fill sizes="90vw" priority /></div>
        <div className="lightbox-bottomline"><div><h3>{isFa ? activeFrame.titleFa : activeFrame.titleEn}</h3><p>{isFa ? activeFrame.noteFa : activeFrame.noteEn}</p></div><div className="lightbox-controls"><button type="button" onClick={() => move(isFa ? 1 : -1)} aria-label={isFa ? "تصویر بعدی" : "Previous image"}><ChevronLeft size={19}/></button><button type="button" onClick={() => move(isFa ? -1 : 1)} aria-label={isFa ? "تصویر قبلی" : "Next image"}><ChevronRight size={19}/></button></div></div>
      </div>}
    </dialog>
  </section>;
}

