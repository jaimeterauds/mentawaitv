"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { conceptLabel } from "@/lib/editorial-art";
import type { Locale } from "@/lib/i18n";
import type { Asset, Chapter, Phase } from "@/lib/prototype-story";
import { BroadcastSequence, BroadcastSummary } from "./BroadcastSequence";
import styles from "./ScrollJourney.module.css";

type Props = {
  kind: "home" | "pilot" | "live-events" | "studios" | "creators" | "making";
  locale: Locale;
  title: string;
  introLabel?: string;
  chapters: Chapter[];
  anchors?: Record<string, readonly string[]>;
  renderPanel: (index: number, phase: Phase, compact: boolean) => ReactNode;
};

const stops = [0, 0.35, 0.7, 1] as const;
const clamp = (number: number) => Math.min(1, Math.max(0, number));

const ui = {
  en: { navigation: "Story chapters", continue: "Scroll to continue", status: "Review preview", guide: "Island guide", channels: "Transport · Dining · Activities · Music" },
  id: { navigation: "Bab cerita", continue: "Gulir untuk melanjutkan", status: "Pratinjau untuk ditinjau", guide: "Panduan pulau", channels: "Transportasi · Kuliner · Aktivitas · Musik" }
};

function imageStyle(image: Asset) {
  return {
    "--focus": image.focus ?? "center",
    "--phone-focus": image.mobileFocus ?? image.focus ?? "center"
  } as CSSProperties;
}

export function ScrollJourney({ kind, locale, title, introLabel, chapters, anchors, renderPanel }: Props) {
  const labels = ui[locale];
  const titleId = useId();
  const track = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [current, setCurrent] = useState<{ index: number; phase: Phase }>({ index: 0, phase: 0 });
  const chapter = chapters[current.index];
  const shot = chapter.shots[current.phase];
  const following = current.phase === 3
    ? chapters[current.index + 1]?.shots[0]
    : chapter.shots[current.phase + 1];
  const nextShot = following && following.src !== shot.src ? following : undefined;
  const panel = renderPanel(current.index, current.phase, false);
  const initialArt = current.index === 0 && current.phase === 0;
  const guideTurnsOn = chapter.id === "island-guide" && current.phase === 1;
  const currentArt = (
    <Image
      key={"current-" + shot.src}
      src={shot.src}
      alt=""
      fill
      sizes="100vw"
      priority={initialArt}
      loading={initialArt ? undefined : "eager"}
      className={styles.art}
      data-image-placement={shot.placement}
      style={imageStyle(shot)}
    />
  );
  const incomingArt = nextShot ? (
    <Image
      key={"next-" + nextShot.src}
      src={nextShot.src}
      alt=""
      fill
      sizes="100vw"
      loading="eager"
      className={styles.incoming}
      data-image-placement={nextShot.placement}
      style={imageStyle(nextShot)}
    />
  ) : null;

  useEffect(() => {
    const root = track.current;
    const sticky = pin.current;
    if (!root || !sticky) return;
    const markers = Array.from(root.querySelectorAll<HTMLElement>("[data-journey-beat]"))
      .map(node => ({ node, ruler: node.querySelector<HTMLElement>("[data-travel]") }));
    const header = document.querySelector<HTMLElement>(".site-header");
    const compact = matchMedia("(max-width: 1023px)");
    const short = matchMedia("(max-height: 570px)");
    const quiet = matchMedia("(prefers-reduced-motion: reduce)");
    let request = 0;

    function update() {
      request = 0;
      if (!root || !sticky || markers.length === 0) return;
      const offset = header?.getBoundingClientRect().bottom ?? 0;
      const line = offset + (compact.matches && !short.matches && !quiet.matches ? sticky.clientHeight : 0) + 1;
      let index = 0;
      for (let i = 1; i < markers.length; i++) {
        if (markers[i].node.getBoundingClientRect().top > line) break;
        index = i;
      }
      const { node, ruler } = markers[index];
      const bounds = node.getBoundingClientRect();
      const travel = Math.max(1, Math.min(bounds.height, ruler?.getBoundingClientRect().height ?? bounds.height));
      const hold = Math.max(0, bounds.height - travel);
      const distance = line - bounds.top;
      const progress = clamp(distance / travel);
      const phase: Phase = progress >= 0.999 ? 3 : progress >= stops[2] ? 2 : progress >= stops[1] ? 1 : 0;
      const end = phase === 3 ? 1 : stops[phase + 1];
      const fade = phase === 3 ? clamp((distance - travel - hold * 0.5) / Math.max(1, hold * 0.5))
        : clamp((progress - end + 0.11) / 0.11);
      root.style.setProperty("--scroll-progress", String((index + progress) / chapters.length));
      root.style.setProperty("--shot-progress", String(progress));
      root.style.setProperty("--shot-fade", String(quiet.matches ? 0 : fade));
      if (kind === "home") {
        const crossing = phase === 3
          ? clamp((distance - travel) / Math.max(1, hold))
          : clamp((progress - end + 0.22) / 0.22);
        root.style.setProperty("--camera-progress", String(clamp(distance / Math.max(1, bounds.height))));
        root.style.setProperty("--scene-crossing", String(crossing * crossing * (3 - 2 * crossing)));
      }
      root.dataset.sceneProgress = String(Math.round(progress * 100));
      setCurrent(previous => previous.index === index && previous.phase === phase ? previous : { index, phase });
    }

    function schedule() {
      if (!request) request = requestAnimationFrame(update);
    }

    function motionPreference() {
      setReducedMotion(quiet.matches);
      schedule();
    }

    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    observer.observe(sticky);
    for (const { node } of markers) observer.observe(node);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    compact.addEventListener("change", schedule);
    short.addEventListener("change", schedule);
    quiet.addEventListener("change", motionPreference);
    motionPreference();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(request);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
      compact.removeEventListener("change", schedule);
      short.removeEventListener("change", schedule);
      quiet.removeEventListener("change", motionPreference);
    };
  }, [chapters.length, kind]);

  return (
    <section
      ref={track}
      className={styles.journey}
      aria-labelledby={titleId}
      data-journey={kind}
      data-scroll-chapter-current={chapter.id}
      data-scroll-phase={current.phase}
      style={{ "--chapter-count": chapters.length, "--phone-chapters": Math.ceil(chapters.length / 2) } as CSSProperties}
    >
      <h1 id={titleId} className={styles.sr}>{title}</h1>
      <div ref={pin} className={styles.pin}>
        <div className={styles.stage}>
          <div className={styles.media} aria-hidden="true" data-next-scene={kind === "home" && nextShot ? "" : undefined}>
            {kind === "home" ? (
              <>
                <div className={styles.scene} data-scene="current">{currentArt}</div>
                {incomingArt ? <div className={styles.scene} data-scene="incoming">{incomingArt}</div> : null}
              </>
            ) : <>{currentArt}{incomingArt}</>}
            {shot.inset ? (
              <div className={styles.inset}>
                <Image src={shot.inset.src} alt="" fill sizes="32vw" style={imageStyle(shot.inset)} data-image-placement={shot.inset.placement} />
              </div>
            ) : null}
          </div>
          <span className={styles.caption}>{conceptLabel(locale, shot.review)}</span>
          {kind === "home" && current.index === 0 ? <BroadcastSequence locale={locale} /> : null}
          {guideTurnsOn ? <div className={styles.guideScreen} aria-hidden="true"><strong>{labels.guide}</strong><span>{labels.channels}</span></div> : null}
          <div className={styles.desktop} data-panel={Boolean(panel)}>
            <div className={styles.headline}>
              <p className={styles.eyebrow}>{current.index === 0 ? introLabel ?? labels.status : chapter.label}</p>
              <h2 data-frame-title>{chapter.titles[current.phase]}</h2>
              <p>{chapter.detail}</p>
              {current.index === 0 && current.phase === 0 ? (
                <a className={styles.scrollLink} href={"#" + chapter.id + "-opening"}>{labels.continue} <span aria-hidden="true">↓</span></a>
              ) : null}
            </div>
            {panel ? <div className={styles.panel}>{panel}</div> : null}
          </div>
          <p className={styles.mobileTitle} data-frame-title>{chapter.titles[current.phase]}</p>
        </div>
        <nav className={styles.rail} aria-label={labels.navigation}>
          <div className={styles.railTrack} aria-hidden="true"><div /></div>
          <div className={styles.chapterLinks}>
            {chapters.map((item, index) =>
              <a key={item.id} href={"#" + item.id} aria-current={index === current.index ? "step" : undefined}>
                {item.label}
              </a>
            )}
          </div>
        </nav>
      </div>

      <ol className={styles.steps}>
        {chapters.map((item, index) => {
          const style = {
            "--desktop-travel": item.desktop + "svh",
            "--mobile-travel": item.mobile + "svh",
            "--mobile-panel-start": item.mobile * (item.mobilePanelAt ?? 1) + "svh"
          } as CSSProperties;
          return (
            <li key={item.id} id={item.id} data-journey-beat className={styles.beat} style={style}>
              <span data-travel className={styles.travel} aria-hidden="true" />
              {anchors?.[item.id]?.map(anchor => <span key={anchor} id={anchor} className={styles.alias} />)}
              {index === 0 ? <span className={styles.opening} id={item.id + "-opening"} /> : null}
              <div className={styles.reading}>
                <figure className={styles.staticArt}>
                  <Image src={item.shots[0].src} alt="" fill sizes="(max-width: 640px) 100vw, 70vw" style={imageStyle(item.shots[0])} data-image-placement={item.shots[0].placement} />
                  <figcaption>{conceptLabel(locale, item.shots[0].review)}</figcaption>
                </figure>
                <div className={styles.readingLead}>
                  <div>
                    <p className={styles.eyebrow}>{item.label}</p>
                    <h2>{item.titles[0]}</h2>
                    <p>{item.detail}</p>
                    {kind === "home" && index === 0 ? <BroadcastSummary locale={locale} /> : null}
                  </div>
                </div>
                {renderPanel(index, reducedMotion || index !== current.index ? 3 : current.phase, true)}
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
