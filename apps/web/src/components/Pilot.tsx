"use client";

import { useState } from "react";
import Link from "next/link";
import { localisedPath, type Locale } from "@/lib/i18n";
import { exampleDeduction, guideChannels, pilotCopy, revenueShares, schedule, stationPrice, venues } from "@/lib/pilot";
import styles from "./Pilot.module.css";

const featuredSet = schedule.find((event) => event.access === "featured");

export function Pilot({ locale }: { locale: Locale }) {
  const copy = pilotCopy[locale];
  const [channel, setChannel] = useState<(typeof guideChannels)[number]>("music");
  const [subscribers, setSubscribers] = useState(100);
  const guide = copy.channels[channel];
  const format = new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-GB");
  const rupiah = (amount: number) => `Rp${format.format(amount)}`;
  const gross = subscribers * stationPrice;
  const deductions = subscribers * exampleDeduction;
  const net = gross - deductions;

  return (
    <div className={styles.pilot}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1>{copy.title}</h1>
            <p className="lede">{copy.introduction}</p>
            <div className={styles.heroLinks}>
              <a className="button" href="#music-schedule">{copy.scheduleLink}</a>
              <a className="text-link" href="#revenue-share">{copy.revenueLink} &darr;</a>
            </div>
          </div>
          <div className={styles.guide} aria-labelledby="pilot-guide-title">
            <div className={styles.guideHeader}>
              <h2 id="pilot-guide-title">{copy.guideTitle}</h2>
              <span>{copy.guideExample}</span>
            </div>
            <div className={styles.channels} role="group" aria-label={copy.guideTitle}>
              {guideChannels.map((name) => (
                <button key={name} type="button" aria-pressed={channel === name} onClick={() => setChannel(name)}>
                  {copy.channels[name].label}
                </button>
              ))}
            </div>
            <div className={styles.guidePreview} aria-live="polite">
              {channel === "music" && featuredSet && (
                <p className={styles.onAir}>{copy.days[featuredSet.day]} · {featuredSet.time} WIB</p>
              )}
              <h3>{guide.title}</h3>
              <p>{guide.detail}</p>
              {"action" in guide && <a className="text-link" href="#music-schedule">{guide.action} &rarr;</a>}
            </div>
            <p className={styles.guideNote}>{copy.guideNote}</p>
          </div>
        </div>
      </section>

      <section className="section" id="music-schedule" aria-labelledby="pilot-schedule-title">
        <div className="heading">
          <h2 id="pilot-schedule-title">{copy.scheduleTitle}</h2>
          <p className="lede">{copy.scheduleIntro}</p>
        </div>
        <ol className={styles.schedule}>
          {schedule.map((event) => (
            <li key={event.id} data-access={event.access}>
              <span className={styles.showTime}>{copy.days[event.day]} <time dateTime={event.time}>{event.time}</time></span>
              <div className={styles.showDetails}>
                <strong>{copy.events[event.id]}</strong>
                <a href={`#${event.venue}`}>{copy.venues[event.venue].name} &rarr;</a>
              </div>
              <span className={styles.access}>{copy.access[event.access]}</span>
            </li>
          ))}
        </ol>
        <p className={styles.note}>{copy.scheduleNote}</p>
      </section>

      <section className={`section ${styles.stations}`} aria-labelledby="pilot-stations-title">
        <div className="heading">
          <h2 id="pilot-stations-title">{copy.stationsTitle}</h2>
          <p className="lede">{copy.stationsIntro}</p>
        </div>
        <div className={styles.stationGrid}>
          {venues.map((venue) => (
            <article className="card" key={venue} id={venue}>
              <h3>{copy.venues[venue].name}</h3>
              <p>{copy.venues[venue].detail}</p>
            </article>
          ))}
        </div>
        <div className={styles.stationNote}>
          <p><strong>{rupiah(stationPrice)}</strong> {copy.priceSuffix}</p>
          <p>{copy.stationsNote}</p>
        </div>
      </section>

      <section className={`section ${styles.revenue}`} id="revenue-share" aria-labelledby="pilot-revenue-title">
        <div className="heading">
          <h2 id="pilot-revenue-title">{copy.revenueTitle}</h2>
          <p className="lede">{copy.revenueIntro}</p>
        </div>
        <div className={styles.revenueGrid}>
          <div className={styles.calculator}>
            <div className={styles.sliderLabel}>
              <label htmlFor="pilot-subscribers">{copy.subscriberLabel}</label>
              <output htmlFor="pilot-subscribers">{format.format(subscribers)}</output>
            </div>
            <input id="pilot-subscribers" type="range" min={0} max={500} value={subscribers} onChange={(event) => setSubscribers(event.currentTarget.valueAsNumber)} />
            <dl className={styles.receipts}>
              <div><dt>{copy.grossLabel}</dt><dd>{rupiah(gross)}</dd></div>
              <div><dt>{copy.deductionLabel}</dt><dd>{deductions ? "−" : ""}{rupiah(deductions)}</dd></div>
              <div><dt>{copy.netLabel}</dt><dd>{rupiah(net)}</dd></div>
            </dl>
            <p className={styles.note}>{copy.deductionNote}</p>
          </div>
          <div className={styles.distribution}>
            <div className={styles.shareBar} aria-hidden="true">
              {revenueShares.map(({ id, percentage }) => <span key={id} data-share={id} style={{ flexGrow: percentage }} />)}
            </div>
            <dl className={styles.shares}>
              {revenueShares.map(({ id, percentage }) => (
                <div key={id} data-share={id}>
                  <dt><strong>{percentage}%</strong> {copy.payees[id]}</dt>
                  <dd>{rupiah(net * percentage / 100)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className={styles.fund}>
          <div>
            <h3>{copy.fundTitle}</h3>
            <p>{copy.fundIntro}</p>
          </div>
          <div>{copy.fundTerms.map((term) => <p key={term}>{term}</p>)}</div>
        </div>
      </section>

      <section className={`section ${styles.proof}`} aria-labelledby="pilot-proof-title">
        <h2 id="pilot-proof-title">{copy.proofTitle}</h2>
        <p className="prose">{copy.production}</p>
        <ul>{copy.proof.map((item) => <li key={item}>{item}</li>)}</ul>
        <Link className="text-link" href={localisedPath(locale, "studios")}>{copy.studiosLink} &rarr;</Link>
      </section>
    </div>
  );
}
