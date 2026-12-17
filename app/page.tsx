"use client";

import Image from "next/image";
import { type CSSProperties, type FormEvent, useEffect, useRef, useState } from "react";

type Project = {
  title: string;
  category: "Before & After" | "Trim & Details" | "Cabinetry" | "Flooring & Tile" | "Completed Additions";
  image: string;
  alt: string;
  beforeImage?: string;
  beforeAlt?: string;
  gallery?: { image: string; alt: string }[];
  position?: string;
};

const projects: Project[] = [
  { title: "Completed porch enclosure — December 2026", category: "Completed Additions", image: "/images/patels-2026/finished-porch-wide.webp", alt: "Completed porch enclosure with painted walls, white columns, window trim and black railings", gallery: [
    { image: "/images/patels-2026/finished-porch-wide.webp", alt: "Finished porch enclosure with white columns, painted walls and black railings" },
    { image: "/images/patels-2026/finished-interior.webp", alt: "Completed interior paint and window trim beneath the skylight" },
    { image: "/images/patels-2026/finished-window-trim.webp", alt: "Finished window casings and baseboards in the enclosed porch" },
    { image: "/images/patels-2026/finished-stairway.webp", alt: "Finished porch floor, white columns and black railings" },
    { image: "/images/patels-2026/finished-skylight.webp", alt: "Close view of the finished window casing and painted wall" },
    { image: "/images/patels-2026/drywall-progress-wide.webp", alt: "Porch enclosure during drywall finishing before paint and trim" },
    { image: "/images/patels-2026/drywall-progress-porch.webp", alt: "Progress view of the porch with drywall finishing underway" },
    { image: "/images/patels-2026/site-preparation.webp", alt: "Site prepared and forms set for the residential addition" },
    { image: "/images/patels-2026/concrete-slab.webp", alt: "New concrete slab beside the existing brick house" },
    { image: "/images/patels-2026/initial-framing.webp", alt: "Initial wall framing for the addition" },
    { image: "/images/patels-2026/framing-side.webp", alt: "Side view of the addition framing and roof structure" },
    { image: "/images/patels-2026/wall-framing.webp", alt: "Front wall framing and sheathing underway" },
    { image: "/images/patels-2026/sheathing.webp", alt: "Exterior walls sheathed around the new windows" },
    { image: "/images/patels-2026/interior-framing.webp", alt: "Interior view of framing and window openings" },
    { image: "/images/patels-2026/weather-wrap.webp", alt: "Weather wrap installed on the new exterior walls" },
    { image: "/images/patels-2026/roof-framing.webp", alt: "Roof framing and interior wall work in progress" },
    { image: "/images/patels-2026/siding-progress.webp", alt: "Siding installation underway on the addition" },
  ] },
  { title: "Lake Aumond Project — 2019", category: "Before & After", beforeImage: "/images/portfolio-2026/lake-aumond-2019-before.webp", beforeAlt: "Lake Aumond interior before the opening was trimmed and the hardwood floor was refinished", image: "/images/portfolio-2026/lake-aumond-2019-after.webp", alt: "Lake Aumond interior after trim work, painting, and hardwood floor refinishing" },
  { title: "Summerville Bathroom Remodel — 2023", category: "Before & After", beforeImage: "/images/portfolio-2026/bathroom-before.webp", beforeAlt: "Summerville bathroom with the damaged subfloor exposed before reconstruction", image: "/images/portfolio-2026/bathroom-after.webp", alt: "Completed Summerville bathroom remodel with herringbone tile, new vanity, trim, and fixtures" },
  { title: "Fireplace finish package", category: "Trim & Details", image: "/images/portfolio-2026/fireplace-finish.webp", alt: "Completed brick fireplace with a bright white mantel and trim", gallery: [{ image: "/images/portfolio-2026/fireplace-finish.webp", alt: "Completed brick fireplace with a bright white mantel and trim" }, { image: "/images/portfolio-2026/fireplace-brick.webp", alt: "Brick fireplace detail framed by white trim" }] },
  { title: "Refinished hardwood floor", category: "Flooring & Tile", image: "/images/portfolio-2026/hardwood-finish.webp", alt: "Freshly refinished hardwood floor with a polished finish", gallery: [{ image: "/images/portfolio-2026/hardwood-wide.webp", alt: "Wide room view of a refinished hardwood floor" }, { image: "/images/portfolio-2026/hardwood-finish.webp", alt: "Freshly refinished hardwood floor with a polished finish" }, { image: "/images/portfolio-2026/hardwood-detail.webp", alt: "Close detail of the hardwood floor finish" }] },
  { title: "Detailed shower tile", category: "Flooring & Tile", image: "/images/portfolio-2026/shower-tile-detail.webp", alt: "Detailed shower floor tile installation", gallery: [{ image: "/images/portfolio-2026/tile-install.webp", alt: "Herringbone tile being installed" }, { image: "/images/portfolio-2026/bathroom-tile.webp", alt: "Completed bathroom floor tile and trim" }, { image: "/images/portfolio-2026/shower-tile-detail.webp", alt: "Detailed shower floor tile installation" }] },
];

const filters = ["All", "Before & After", "Trim & Details", "Flooring & Tile", "Completed Additions"] as const;

const phoneDisplay = "(706) 434-9522";
const phoneLink = "+17064349522";
const email = "jasonandco.jason@gmail.com";
const facebookUrl = "https://www.facebook.com/profile.php?id=61593028396432";

function FacebookIcon() {
  return <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M14.2 8.1V6.7c0-.7.5-.9 1-.9h1.3V3.1l-1.9-.1c-2.8 0-4.4 1.7-4.4 4.5v.6H8v3h2.2v9.8h3.4v-9.8h2.3l.4-3h-2.1Z" /></svg>;
}

function BeforeAfterSlider({ project }: { project: Project }) {
  const [position, setPosition] = useState(50);

  return (
    <div className="before-after" style={{ "--comparison-position": `${position}%` } as CSSProperties}>
      <Image src={project.beforeImage!} alt={project.beforeAlt ?? `Before ${project.title}`} fill sizes="90vw" />
      <div className="after-image"><Image src={project.image} alt={project.alt} fill sizes="90vw" /></div>
      <span className="comparison-label comparison-label-before">Before</span>
      <span className="comparison-label comparison-label-after">After</span>
      <span className="comparison-handle" aria-hidden="true"><span>↔</span></span>
      <input type="range" min="0" max="100" value={position} onInput={(event) => setPosition(Number(event.currentTarget.value))} aria-label={`Compare before and after for ${project.title}`} />
    </div>
  );
}

function ScrollVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    const progress = progressRef.current;
    if (!video || !progress) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let objectUrl = "";
    const controller = new AbortController();

    const update = () => {
      frame = 0;
      const travel = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const amount = Math.min(1, Math.max(0, window.scrollY / travel));
      progress.style.transform = `scaleX(${amount})`;

      if (!reducedMotion && Number.isFinite(video.duration) && video.duration > 0) {
        const targetTime = amount * Math.max(0, video.duration - 0.05);
        if (Math.abs(video.currentTime - targetTime) > 0.015) video.currentTime = targetTime;
      }
    };

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const unlockVideo = async () => {
      if (reducedMotion) return;
      try {
        await video.play();
        video.pause();
        requestUpdate();
      } catch {
        // Mobile browsers can require the first touch before allowing media control.
      }
    };

    const handleFirstInteraction = () => {
      void unlockVideo();
    };

    const handleMetadata = () => {
      video.pause();
      if (reducedMotion) video.currentTime = 0.01;
      else void unlockVideo();
      requestUpdate();
    };

    video.addEventListener("loadedmetadata", handleMetadata);
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("orientationchange", requestUpdate);
    window.addEventListener("touchstart", handleFirstInteraction, { passive: true, once: true });
    window.addEventListener("pointerdown", handleFirstInteraction, { passive: true, once: true });

    const prepareVideo = async () => {
      try {
        const response = await fetch(video.dataset.scrollSource ?? "", {
          cache: "force-cache",
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Unable to load scroll film");

        const bytes = await response.arrayBuffer();
        objectUrl = URL.createObjectURL(new Blob([bytes], { type: "video/mp4" }));
        video.src = objectUrl;
        video.load();
      } catch {
        if (!controller.signal.aborted) {
          video.src = video.dataset.scrollSource ?? "";
          video.load();
        }
      }
    };

    void prepareVideo();

    return () => {
      video.removeEventListener("loadedmetadata", handleMetadata);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
      window.removeEventListener("orientationchange", requestUpdate);
      window.removeEventListener("touchstart", handleFirstInteraction);
      window.removeEventListener("pointerdown", handleFirstInteraction);
      if (frame) window.cancelAnimationFrame(frame);
      controller.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, []);

  return (
    <div className="scroll-film-backdrop" aria-hidden="true">
      <video
        ref={videoRef}
        className="scroll-film-video"
        muted
        playsInline
        preload="auto"
        poster="/images/scroll-video-poster.webp"
        data-scroll-source="/video/finish-carpentry-scroll.mp4"
        tabIndex={-1}
      />
      <div className="scroll-film-shade" />
      <div className="scroll-film-progress"><span ref={progressRef} /></div>
    </div>
  );
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [estimateStatus, setEstimateStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 650);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
      if (selectedProject.gallery && event.key === "ArrowRight") setGalleryIndex((index) => (index + 1) % selectedProject.gallery!.length);
      if (selectedProject.gallery && event.key === "ArrowLeft") setGalleryIndex((index) => (index - 1 + selectedProject.gallery!.length) % selectedProject.gallery!.length);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [selectedProject]);

  const visibleProjects = projects.filter(
    (project) => activeFilter === "All" || project.category === activeFilter,
  );

  const handleEstimateSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setEstimateStatus("submitting");
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const phone = String(data.get("phone") || "");
    const location = String(data.get("location") || "");
    const projectType = String(data.get("projectType") || "");
    const timeline = String(data.get("timeline") || "");
    const details = String(data.get("details") || "");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, location, projectType, timeline, details }),
      });

      if (!response.ok) throw new Error("Lead submission failed");
      form.reset();
      setEstimateStatus("success");
    } catch {
      setEstimateStatus("error");
    }
  };

  return (
    <main className="site-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HomeAndConstructionBusiness",
            name: "Jason & Co. Construction",
            url: "https://jasonandcoconstruction.com/",
            telephone: phoneLink,
            email,
            areaServed: ["Augusta, Georgia", "Central Savannah River Area"],
            serviceType: [
              "Finish carpentry",
              "Interior trim installation",
              "Crown molding installation",
              "Baseboard installation",
              "Door and window casing",
              "Built-in cabinetry installation",
              "Stair trim and railings",
              "New-construction trim packages",
            ],
          }),
        }}
      />
      <ScrollVideoBackground />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Jason and Company Construction home">
          <span className="brand-mark">J&amp;Co.</span>
          <span className="brand-name">Jason &amp; Co. Construction</span>
        </a>
        <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}><span /><span /></button>
        <nav className={menuOpen ? "nav-open" : ""} aria-label="Main navigation" onClick={() => setMenuOpen(false)}>
          <a href="#services">Services</a>
          <a href="#work">Selected work</a>
          <a href="#family">Our family</a>
          <a href="#estimate">Estimate</a>
        </nav>
        <a className="header-cta" href={`tel:${phoneLink}`}>Call {phoneDisplay}</a>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow light">Family at heart · Augusta &amp; the CSRA</p>
          <h1 id="hero-title">Our family.<br />Your home.<br /><em>Built with care.</em></h1>
          <p className="hero-copy">We’re Jason &amp; Co. — a family brought together by a love for home and the work that makes it special. From custom woodwork to the finishing touches, we bring care to the spaces where your life happens.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#estimate">Let’s talk about your home</a>
            <a className="text-link light-link" href="#work">Explore our work</a>
          </div>
        </div>
        <figure className="family-portrait">
          <Image src="/images/jason-and-co-family.webp" alt="The Jason & Co. Construction family together in their company shirts" width={1254} height={1254} sizes="(max-width: 980px) 92vw, 46vw" priority />
          <figcaption>The family behind the craftsmanship.</figcaption>
        </figure>
        <div className="hero-proof" aria-label="Project focus">
          <span>Family-centered</span><span>Finish carpentry</span><span>Augusta &amp; the CSRA</span>
        </div>
        <p className="scroll-cue">Get to know the people behind the work</p>
      </section>

      <section className="intro family-intro" id="family" aria-labelledby="family-title">
        <div>
          <p className="eyebrow">Meet our family</p>
          <h2 id="family-title">More than a company.<br /><em>We’re a family.</em></h2>
        </div>
        <div className="intro-copy">
          <p>Home is where everyday moments become the memories we keep. It’s where we gather, grow, and make room for the people we love. That’s what makes the work personal for us.</p>
          <p>At Jason &amp; Co. Construction, our family is the heart of our company. We bring that same sense of care to your project: listening to what matters to you, talking through the details, and taking pride in the work we leave behind.</p>
          <p className="family-signoff">From our family to yours, welcome to Jason &amp; Co.</p>
          <a className="text-link" href="#services">See how we can help</a>
        </div>
      </section>

      <section className="services" id="services">
        <div className="section-heading">
          <p className="eyebrow light">What we do</p>
          <h2>Thoughtful details.<br />A home that feels like you.</h2>
        </div>
        <div className="service-list">
          <article><span>01</span><h3>New-construction trim</h3><p>Complete interior trim packages with consistent details from room to room.</p></article>
          <article><span>02</span><h3>Molding &amp; casing</h3><p>Baseboards, crown molding, door casing, window casing, and clean transitions.</p></article>
          <article><span>03</span><h3>Built-ins &amp; cabinetry</h3><p>Fitted cabinetry, shelving, fireplace surrounds, and custom storage details.</p></article>
          <article><span>04</span><h3>Stairs &amp; custom work</h3><p>Stair trim, railings, decorative woodwork, and project-specific finish details.</p></article>
        </div>
      </section>

      <section className="service-area" id="service-area">
        <div>
          <p className="eyebrow light">Where we work</p>
          <h2>Serving Augusta and the CSRA.</h2>
        </div>
        <div className="service-area-copy">
          <p>We’re proud to call this community home. Jason &amp; Co. works with our neighbors, homeowners, and builders throughout Augusta and the Central Savannah River Area on new-construction and residential finish-carpentry projects.</p>
          <div className="service-area-notes">
            <span>Augusta, Georgia</span>
            <span>CSRA</span>
            <span>New construction</span>
            <span>Residential interiors</span>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="What clients can expect">
        <div><span>01</span><strong>A conversation comes first</strong><p>We listen to your ideas and talk through the details together.</p></div>
        <div><span>02</span><strong>Care for your home</strong><p>Thoughtful planning around your space, your schedule, and your family.</p></div>
        <div><span>03</span><strong>Pride in every detail</strong><p>Careful craftsmanship, from the first measurement to the finishing touches.</p></div>
      </section>

      <section className="portfolio" id="work">
        <div className="portfolio-top">
          <div><p className="eyebrow">A little of our work</p><h2>Made with care.<br />Made for living.</h2></div>
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map((filter) => (
              <button key={filter} className={activeFilter === filter ? "active" : ""} onClick={() => setActiveFilter(filter)} aria-pressed={activeFilter === filter}>{filter}</button>
            ))}
          </div>
        </div>
        <div className="project-grid" aria-live="polite">
          {visibleProjects.map((project, index) => (
            <button className={`project-card project-card-${index}`} key={project.title} onClick={() => { setGalleryIndex(0); setSelectedProject(project); }} aria-label={`Open ${project.title} project image`}>
              <span className="project-media"><Image src={project.image} alt={project.alt} fill sizes="(max-width: 720px) 100vw, 50vw" style={{ objectFit: "contain", objectPosition: "center" }} /></span>
              <span className="project-overlay" />
              {project.beforeImage && <span className="comparison-badge">Before &amp; after</span>}
              {project.gallery && <span className="gallery-count">{project.gallery.length} photos</span>}
              <span className="project-caption"><small>{project.category}</small><strong>{project.title}</strong></span>
              <span className="project-open" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </section>

      <section className="process">
        <div className="process-image-wrap"><Image src="/images/portfolio-2026/fireplace-finish.webp" alt="Completed brick fireplace with white mantel and carefully finished trim" fill sizes="(max-width: 900px) 100vw, 45vw" /></div>
        <div className="process-content">
          <p className="eyebrow">How we work</p>
          <h2>Good work starts<br />with a good conversation.</h2>
          <ol>
            <li><span>01</span><div><h3>Review the plans</h3><p>Tell us about your home and what you have in mind. We’ll talk through the scope, materials, and details together.</p></div></li>
            <li><span>02</span><div><h3>Coordinate the installation</h3><p>Plan the sequence around the build so trim and cabinetry fit cleanly into the project schedule.</p></div></li>
            <li><span>03</span><div><h3>Complete the details</h3><p>Install with tight joints, consistent reveals, clean lines, and a jobsite-ready finish.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="estimate" id="estimate">
        <div className="estimate-intro">
          <p className="eyebrow light">Request an estimate</p>
          <h2>Tell us what feels like home.</h2>
          <p>Have an idea, a set of plans, or just a few questions? We’d love to hear from you. Share a little about your project and Jason will follow up to talk it through.</p>
          <ul className="estimate-promises"><li>No-pressure project review</li><li>Clear next steps</li><li>Photos and plans welcome</li></ul>
          <div className="estimate-direct">
            <a href={`tel:${phoneLink}`}>{phoneDisplay}</a>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
        </div>
        <form className="estimate-form" onSubmit={handleEstimateSubmit}>
          <div className="form-grid">
            <label><span>Name</span><input name="name" autoComplete="name" required /></label>
            <label><span>Phone</span><input name="phone" type="tel" autoComplete="tel" required /></label>
            <label className="form-wide"><span>Project location</span><input name="location" autoComplete="street-address" placeholder="City or project address" required /></label>
            <label><span>Project type</span><select name="projectType" defaultValue="" required><option value="" disabled>Select one</option><option>New-construction trim</option><option>Molding and casing</option><option>Built-ins and cabinetry</option><option>Fireplace mantel and wall trim</option><option>Stairs and custom work</option><option>Other finish carpentry</option></select></label>
            <label><span>Desired timeline</span><select name="timeline" defaultValue=""><option value="">Not sure yet</option><option>As soon as possible</option><option>Within 1–3 months</option><option>Within 3–6 months</option><option>More than 6 months out</option></select></label>
            <label className="form-wide"><span>Project details</span><textarea name="details" rows={5} placeholder="Describe the rooms, trim package, plans, or custom work." required /></label>
          </div>
          <button className="button estimate-submit" type="submit" disabled={estimateStatus === "submitting"}>
            {estimateStatus === "submitting" ? "Sending your request…" : "Submit your project request"} <span aria-hidden="true">↗</span>
          </button>
          {estimateStatus === "success" && (
            <p className="form-status form-status-success" role="status">Request received. Thank you — Jason &amp; Co. will follow up soon.</p>
          )}
          {estimateStatus === "error" && (
            <p className="form-status form-status-error" role="alert">We couldn’t send that request. Please call or text (706) 434-9522 so we can help right away.</p>
          )}
          <p className="form-note">Your request is sent directly to Jason &amp; Co. You can include photos or plans when we follow up.</p>
        </form>
      </section>

      <section className="contact" id="contact">
        <div>
          <p className="eyebrow light">Start a conversation</p>
          <h2>Let’s make room<br />for your next chapter.</h2>
          <p>Whether you’re building something new or making a familiar space your own, we’d be glad to be part of it. Give us a call, send a text, or say hello by email.</p>
          <div className="contact-actions">
            <a className="button contact-button" href={`tel:${phoneLink}`}>Call now</a>
            <a className="button contact-button contact-button-outline" href={`sms:${phoneLink}`}>Send a text</a>
            <a className="button contact-button contact-button-outline facebook-button" href={facebookUrl} target="_blank" rel="noreferrer"><FacebookIcon /> Facebook</a>
          </div>
        </div>
        <div className="contact-details">
          <div><span>Phone</span><strong><a href={`tel:${phoneLink}`}>{phoneDisplay}</a></strong></div>
          <div><span>Email</span><strong><a href={`mailto:${email}?subject=Finish%20carpentry%20project`}>{email}</a></strong></div>
          <div><span>Project focus</span><strong>New construction &amp; residential finish carpentry</strong></div>
        </div>
      </section>

      <footer>
        <div className="brand footer-brand"><span className="brand-mark">J&amp;Co.</span><span className="brand-name">Jason &amp; Co. Construction</span></div>
        <p>From our family to yours.<br />Finish carpentry for Augusta and the CSRA.</p>
        <p><a href={`tel:${phoneLink}`}>{phoneDisplay}</a> · <a href={`mailto:${email}`}>Email Jason</a><br /><a className="footer-facebook" href={facebookUrl} target="_blank" rel="noreferrer"><FacebookIcon /> Facebook</a></p>
      </footer>

      <nav className="floating-contact" aria-label="Quick contact">
        <a href={`tel:${phoneLink}`}><span aria-hidden="true">☎</span> Call</a>
        <a href={`sms:${phoneLink}`}><span aria-hidden="true">✦</span> Text</a>
        <a className="floating-estimate" href="#estimate">Request estimate</a>
      </nav>
      {showBackToTop && <button className="back-to-top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top"><span className="back-to-top-arrow" aria-hidden="true">↑</span><span className="back-to-top-mark">J&amp;Co.</span></button>}

      {selectedProject && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={selectedProject.title} onClick={() => setSelectedProject(null)}>
          <button className="lightbox-close" onClick={() => setSelectedProject(null)} aria-label="Close project image">Close ×</button>
          <div className={`lightbox-image ${selectedProject.beforeImage ? "lightbox-comparison" : ""}`} onClick={(event) => event.stopPropagation()}>
            {selectedProject.beforeImage ? (
              <BeforeAfterSlider project={selectedProject} />
            ) : selectedProject.gallery ? (
              <>
                <Image src={selectedProject.gallery[galleryIndex].image} alt={selectedProject.gallery[galleryIndex].alt} fill sizes="90vw" />
                <button className="gallery-nav gallery-prev" onClick={() => setGalleryIndex((galleryIndex - 1 + selectedProject.gallery!.length) % selectedProject.gallery!.length)} aria-label="Previous project photo">←</button>
                <button className="gallery-nav gallery-next" onClick={() => setGalleryIndex((galleryIndex + 1) % selectedProject.gallery!.length)} aria-label="Next project photo">→</button>
                <span className="gallery-position">{galleryIndex + 1} / {selectedProject.gallery.length}</span>
              </>
            ) : (
              <Image src={selectedProject.image} alt={selectedProject.alt} fill sizes="90vw" />
            )}
            <div className="lightbox-caption"><span>{selectedProject.category}</span><strong>{selectedProject.title}</strong></div>
          </div>
        </div>
      )}
    </main>
  );
}

