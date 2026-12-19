"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { storyChoices, storyCopy, storyScenes, type StoryChoice } from "@/lib/home-story";
import { localisedPath, type Locale } from "@/lib/i18n";
import styles from "./HomeJourney.module.css";

const choiceStorageKey = "mentawaitv-story-viewing-choice";

type Props = {
  locale: Locale;
  eyebrow?: string;
  title: string;
  description?: string;
};

export function HomeJourney({ locale, eyebrow, title, description }: Props) {
  const copy = storyCopy[locale];
  const [active, setActive] = useState<string>(storyScenes[0].id);
  const [choice, setChoice] = useState<StoryChoice | null>(null);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(choiceStorageKey);
      if (saved === "visit" || saved === "watch") setChoice(saved);
    } catch {
      // The choice still works for the current page when storage is unavailable.
    }

    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) setActive(visible.target.id);
    }, { rootMargin: "-25% 0px -50% 0px" });

    for (const scene of storyScenes) {
      const section = document.getElementById(scene.id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  function choose(next: StoryChoice) {
    setChoice(next);
    try {
      window.sessionStorage.setItem(choiceStorageKey, next);
    } catch {
      // Session storage is a convenience for language changes and revisits.
    }
    window.history.replaceState(window.history.state, "", "#beyond-the-room");
    const nextScene = document.getElementById("beyond-the-room");
    nextScene?.focus({ preventScroll: true });
    nextScene?.scrollIntoView({ block: "start" });
  }

  return (
    <div className={styles.journey}>
      <section className={styles.hero} aria-labelledby="story-title">
        <Image src="/images/story/first-note.webp" alt={copy.heroAlt} fill priority sizes="100vw" className={styles.heroImage} />
        <div className={styles.heroCopy}>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h1 id="story-title">{title}</h1>
          {description && <p className={styles.lede}>{description}</p>}
          <div className={styles.actions}>
            <a className="button" href="#arrival">{copy.start} <span aria-hidden="true">↓</span></a>
            <Link className={styles.secondary} href={localisedPath(locale, "pilot")}>{copy.pilotLink} <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
        <span className={styles.heroCaption}>{copy.concept}</span>
      </section>

      <div className={styles.story}>
        <nav className={styles.rail} aria-label={copy.chapterNav}>
          <div>
            {storyScenes.map((scene) => (
              <a key={scene.id} href={`#${scene.id}`} aria-current={active === scene.id ? "step" : undefined}>{copy.scenes[scene.id].nav}</a>
            ))}
          </div>
        </nav>

        {storyScenes.map((scene) => {
          const text = copy.scenes[scene.id];
          const outcome = choice && "outcomes" in text ? text.outcomes[choice] : null;
          return (
            <section key={scene.id} id={scene.id} tabIndex={-1} className={styles.scene} data-active={active === scene.id} aria-labelledby={`${scene.id}-title`}>
              <figure className={styles.picture}>
                <Image src={`/images/story/${scene.image}`} alt={text.alt} fill sizes="(max-width: 760px) 100vw, 60vw" style={{ objectPosition: scene.position }} />
                <figcaption>{copy.concept}</figcaption>
              </figure>
              <div className={styles.sceneCopy}>
                <h2 id={`${scene.id}-title`}>{text.title}</h2>
                <p>{text.body}</p>

                {scene.id === "first-set" && (
                  <fieldset className={styles.choices}>
                    <legend>{copy.choiceLabel}</legend>
                    {storyChoices.map((option) => (
                      <button type="button" key={option} aria-pressed={choice === option} onClick={() => choose(option)}>
                        {copy.choices[option]} <span aria-hidden="true">↘</span>
                      </button>
                    ))}
                  </fieldset>
                )}
                {outcome && (
                  <div className={styles.outcome}>
                    <h3>{outcome.title}</h3>
                    <p>{outcome.body}</p>
                    <Link href={localisedPath(locale, outcome.href)}>{outcome.link} <span aria-hidden="true">↗</span></Link>
                  </div>
                )}
                {scene.id === "after-the-show" && <Link className="text-link" href={localisedPath(locale, "pilot#revenue-share")}>{copy.pilotLink} <span aria-hidden="true">↗</span></Link>}
              </div>
            </section>
          );
        })}
      </div>

      <section className={styles.editions}>
        <div>
          <h2>{copy.editionsTitle}</h2>
          <p className="lede">{copy.editionsBody}</p>
          <div className={styles.editionLinks}>
            <Link className="text-link" href={localisedPath(locale, "creators")}>{copy.creatorsLink} <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" href={localisedPath(locale, "cultural-protocols")}>{copy.protocolLink} <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
