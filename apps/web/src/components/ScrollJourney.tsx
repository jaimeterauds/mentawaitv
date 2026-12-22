"use client";

import Image from "next/image";
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { conceptLabel } from "@/lib/editorial-art";
import type { Locale } from "@/lib/i18n";
import type { Asset, Chapter, Phase } from "@/lib/prototype-story";
import { BroadcastSequence, BroadcastSummary } from "./BroadcastSequence";
import { chapterSpan, clamp, connectJourneyFrames, ease, frameCues, stops } from "./journey-frames";
import styles from "./ScrollJourney.module.css";

type Props = {
  kind: "home" | "pilot" | "live-events" | "studios" | "creators" | "making" | "vision" | "cultural-protocols" | "roadmap" | "partners" | "programme";
  locale: Locale;
  title: string;
  introLabel?: ReactNode;
  chapters: Chapter[];
  anchors?: Record<string, readonly string[]>;
  overlay?: ReactNode;
  renderPanel: (index: number, phase: Phase, compact: boolean) => ReactNode;
};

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

export function ScrollJourney({ kind, locale, title, introLabel, chapters, anchors, overlay, renderPanel }: Props) {
  const labels = ui[locale];
  const titleId = useId();
  const track = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [current, setCurrent] = useState<{ index: number; phase: Phase; frame: number }>({ index: 0, phase: 0, frame: 0 });
  const { frames, insets } = useMemo(() => frameCues(chapters), [chapters]);
  const chapter = chapters[current.index];
  const guideIndex = chapters.findIndex(item => item.id === "island-guide");
  const hasOverlay = Boolean(overlay);
  const panel = renderPanel(current.index, current.phase, false);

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
    const frameNodes = sticky.querySelectorAll<HTMLDivElement>("[data-journey-frame]");
    const insetNodes = sticky.querySelectorAll<HTMLDivElement>("[data-journey-inset]");
    let request = 0;
    const playback = connectJourneyFrames(frames, frameNodes, schedule);

    function update(now: number) {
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
      const tail = clamp((distance - travel) / Math.max(1, hold));
      const target = index * chapterSpan + progress + (chapterSpan - 1) * tail;
      root.style.setProperty("--scroll-progress", String((index + progress) / chapters.length));
      let frame = 0;
      if (!quiet.matches) {
        const visual = playback.paint(target, now);
        frame = visual.active;
        if (hasOverlay) root.style.setProperty("--story-position", String(visual.position / chapterSpan));
        if (kind === "home") {
          root.style.setProperty("--arrival-progress", String(clamp(visual.position)));
          root.style.setProperty("--arrival-exit", String(ease((visual.position - 1.025) / .245)));
        }
        if (guideIndex >= 0 && !hasOverlay) {
          const cue = visual.position - guideIndex * chapterSpan;
          root.style.setProperty("--guide-presence", String(ease((cue - .28) / .16) * (1 - ease((cue - .65) / .16))));
        }
        insets.forEach(({ at }, slot) => {
          const cue = visual.position - at;
          insetNodes[slot].style.setProperty("--inset-presence", String(ease((cue + .08) / .18) * (1 - ease((cue - .21) / .17))));
        });
        if (visual.moving) schedule();
      }
      root.dataset.sceneProgress = String(Math.round(progress * 100));
      setCurrent(previous => previous.index === index && previous.phase === phase && previous.frame === frame ? previous : { index, phase, frame });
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
      playback.disconnect();
      cancelAnimationFrame(request);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("pageshow", schedule);
      compact.removeEventListener("change", schedule);
      short.removeEventListener("change", schedule);
      quiet.removeEventListener("change", motionPreference);
    };
  }, [chapters.length, frames, guideIndex, hasOverlay, insets, kind]);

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
        <div className={styles.stage} data-story-overlay={hasOverlay || undefined}>
          <div className={styles.media} aria-hidden="true">
            {frames.map(({ asset, at }, index) => (
              <div key={at} className={styles.scene} data-journey-frame data-buffered={index === 0 ? "" : undefined} data-visible={index === 0 ? "" : undefined}>
                <Image src={asset.src} alt="" fill sizes="100vw" priority={index === 0} className={styles.art} style={imageStyle(asset)} data-image-placement={asset.placement} />
              </div>
            ))}
            {insets.map(({ asset, at }) => (
              <div key={at} className={styles.inset} data-journey-inset>
                <Image src={asset.src} alt="" fill sizes="32vw" style={imageStyle(asset)} data-image-placement={asset.placement} />
              </div>
            ))}
          </div>
          <span className={styles.caption}>{conceptLabel(locale, frames[current.frame].asset.review)}</span>
          {kind === "home" ? <BroadcastSequence locale={locale} active={current.index === 0} /> : null}
          {guideIndex >= 0 && !hasOverlay ? <div className={styles.guideScreen} aria-hidden="true"><strong>{labels.guide}</strong><span>{labels.channels}</span></div> : null}
          {overlay}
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
