"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { exampleDeduction, featuredSet, guideChannels, pilotCopy, revenueShares, schedule, stationPrice, venues } from "@/lib/pilot";
import { chapters, type Phase, type ViewMode } from "@/lib/prototype-story";
import { localisedPath, type Locale } from "@/lib/i18n";
import { ScrollJourney } from "./ScrollJourney";
import { PilotStoryFlow } from "./PilotStoryFlow";
import styles from "./ScrollJourney.module.css";

const choiceKey = "mentawaitv-pilot-viewing-choice";
const venueKey = "mentawaitv-pilot-venue";
type Venue = (typeof venues)[number];
type GuideChannel = (typeof guideChannels)[number];

const text = {
  en: {
    free: "Free to browse", scheduled: "Live at the venue", visit: "Attend in person", watch: "Watch on TV",
    choose: "Choose how to watch", continue: "Open the venue station", guideLink: "See the sample week",
    friday: "Friday · 19:30 WIB", visitDetails: "Venue details and booking",
    visitNote: "The live listing would show where the venue is and how to book a place.",
    watchDetails: "Featured opening preview",
    watchNote: "The island channel would carry the free opening segment. Full streams and permitted replays would be on this venue’s station.",
    follow: "Follow for free", subscribe: "Example subscription", handoff: "Shared TV → personal phone",
    handoffDetail: "Scan the venue’s code on the shared TV. The account stays with you after checkout.",
    reserve: "Pilot reserve and fund ledger", fee: "Venue fee agreed at booking", topUp: "Possible fund top-up",
    programme: "Pilot production", returnTo: "Return to the sample week"
  },
  id: {
    free: "Gratis untuk dijelajahi", scheduled: "Langsung di lokasi", visit: "Datang langsung", watch: "Tonton lewat TV",
    choose: "Pilih cara menonton", continue: "Buka kanal tempat", guideLink: "Lihat contoh jadwal",
    friday: "Jumat · 19.30 WIB", visitDetails: "Detail tempat dan pemesanan",
    visitNote: "Daftar acara akan menjelaskan lokasi dan cara memesan tempat.",
    watchDetails: "Pratinjau siaran pembuka",
    watchNote: "Kanal pulau akan menayangkan bagian pembuka gratis. Siaran lengkap dan tayangan ulang yang disetujui tersedia di kanal tempat pertunjukan.",
    follow: "Ikuti gratis", subscribe: "Contoh langganan", handoff: "TV bersama → ponsel pribadi",
    handoffDetail: "Pindai kode kanal di TV bersama. Akun tetap dapat digunakan setelah meninggalkan penginapan.",
    reserve: "Cadangan uji coba dan pembukuan dana", fee: "Honor disepakati saat pemesanan", topUp: "Kemungkinan tambahan dari dana",
    programme: "Produksi uji coba", returnTo: "Kembali ke contoh jadwal"
  }
};

function venueFromHash(): Venue | undefined {
  return venues.find(item => "#" + item === window.location.hash);
}

export function Pilot({ locale }: { locale: Locale }) {
  const copy = pilotCopy[locale];
  const ui = text[locale];
  const [channel, setChannel] = useState<GuideChannel>("music");
  const [choice, setChoice] = useState<ViewMode | null>(null);
  const [venue, setVenue] = useState<Venue>(featuredSet.venue);
  const [subscribers, setSubscribers] = useState(100);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(choiceKey);
      if (saved === "visit" || saved === "watch") setChoice(saved);
      const savedVenue = venues.find(item => item === window.sessionStorage.getItem(venueKey));
      const initialVenue = venueFromHash() ?? savedVenue;
      if (initialVenue) setVenue(initialVenue);
    } catch {
      const initialVenue = venueFromHash();
      if (initialVenue) setVenue(initialVenue);
    }
    const onHash = () => {
      const selected = venueFromHash();
      if (selected) setVenue(selected);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const format = new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-GB");
  const rupiah = (amount: number) => "Rp" + format.format(amount);
  const gross = subscribers * stationPrice;
  const deductions = subscribers * exampleDeduction;
  const net = gross - deductions;

  function choose(mode: ViewMode) {
    setChoice(mode);
    try { window.sessionStorage.setItem(choiceKey, mode); } catch { /* The current view still updates. */ }
  }

  function chooseVenue(selected: Venue) {
    setVenue(selected);
    try { window.sessionStorage.setItem(venueKey, selected); } catch { /* The current view still updates. */ }
  }

  function panel(index: number, phase: Phase, compact: boolean) {
    switch (index) {
      case 0: {
        const entry = copy.channels[channel];
        return phase > 0 ? (
          <div className={styles.box}>
            <p className={styles.tag}>{ui.free}</p>
            <h3>{copy.guideTitle}</h3>
            {phase >= 2 ? (
              <>
                <div className={styles.controls} role="group" aria-label={copy.guideTitle}>
                  {guideChannels.map(item => (
                    <button key={item} type="button" aria-pressed={item === channel} onClick={() => setChannel(item)}>{copy.channels[item].label}</button>
                  ))}
                </div>
                <div aria-live="polite"><strong>{entry.title}</strong><p>{entry.detail}</p></div>
                {channel === "music" ? <a className={styles.quietLink} href="#music-schedule">{ui.guideLink} ↗</a> : null}
              </>
            ) : <p>{guideChannels.map(item => copy.channels[item].label).join(" · ")}</p>}
          </div>
        ) : null;
      }
      case 1:
        return (
          <div className={styles.box}>
            <p className={styles.tag}>{copy.guideExample} · WIB</p>
            <h3>{copy.scheduleTitle}</h3>
            {phase === 0 ? (
              <ul className={styles.rows}>{venues.map(item => <li key={item}>{copy.venues[item].name}</li>)}</ul>
            ) : (
              <ol className={styles.rows} data-music-schedule>
                {schedule.map(event => (
                  <li key={event.id} className={phase >= 2 && event.access === "featured" ? styles.featured : undefined}>
                    <time dateTime={event.time}>{copy.days[event.day]} {event.time}</time> · {copy.events[event.id]}
                    <small><a href={"#" + event.venue} onClick={() => chooseVenue(event.venue)}>{copy.venues[event.venue].name}</a> · {phase >= 2 ? copy.access[event.access] : ui.scheduled}</small>
                  </li>
                ))}
              </ol>
            )}
            {phase === 3 ? <div className={styles.boxFooter}><small>{copy.scheduleNote}</small></div> : null}
          </div>
        );
      case 2:
        return (
          <div className={styles.box}>
            <p className={styles.tag}>{ui.friday}</p>
            <h3>{copy.channels.music.title}</h3>
            {phase >= 1 ? <p>{copy.access.featured} · {copy.events["visiting-artist"]}</p> : null}
            {phase >= 2 ? (
              <>
                <div className={styles.controls} role="group" aria-label={ui.choose}>
                  <button type="button" data-visit aria-pressed={choice === "visit"} onClick={() => choose("visit")}>{ui.visit}</button>
                  <button type="button" data-watch aria-pressed={choice === "watch"} onClick={() => choose("watch")}>{ui.watch}</button>
                </div>
                {choice ? (
                  <div aria-live="polite"><strong>{choice === "visit" ? ui.visitDetails : ui.watchDetails}</strong><p>{choice === "visit" ? ui.visitNote : ui.watchNote}</p></div>
                ) : null}
              </>
            ) : null}
            {phase === 3 ? <div className={styles.actions}><a className={styles.action} href="#venue-station">{ui.continue} ↗</a></div> : null}
          </div>
        );
      case 3:
        return (
          <div className={styles.box} data-station-choice={choice ?? ""}>
            <p className={styles.tag}>{choice === "visit" ? ui.visitDetails : choice === "watch" ? ui.watchDetails : copy.guideExample}</p>
            <h3>{copy.venues[venue].name}</h3>
            {phase >= 1 ? <p><strong>{ui.follow}</strong> · {copy.venues[venue].detail}</p> : null}
            {phase >= 2 ? <p><strong>{ui.subscribe} · {rupiah(stationPrice)}</strong><br /><small>{copy.priceSuffix}</small></p> : null}
            {phase === 3 ? <div className={styles.boxFooter}><p><strong>{ui.handoff}</strong><br /><small>{ui.handoffDetail}</small></p></div> : null}
          </div>
        );
      case 4: {
        const sliderId = compact ? "pilot-subscribers-mobile" : "pilot-subscribers";
        return (
          <div className={styles.box}>
            <p className={styles.tag}>{copy.guideExample}</p>
            <h3>{copy.revenueTitle}</h3>
            {phase >= 2 ? <div className={styles.ratio} aria-hidden="true">{revenueShares.map(({ id, percentage }) =>
              <span key={id} style={{ flexGrow: percentage }} />
            )}</div> : null}
            {phase === 0 ? <p>{format.format(subscribers)} · {copy.subscriberLabel}</p> : null}
            {phase >= 1 && (
              <dl className={styles.figures}>
                {phase <= 2 ? <>
                  <div><dt>{copy.grossLabel}</dt><dd>{rupiah(gross)}</dd></div>
                  <div><dt>{copy.deductionLabel}</dt><dd>−{rupiah(deductions)}</dd></div>
                </> : null}
                {phase >= 2 ? <>
                  <div><dt>{copy.netLabel}</dt><dd>{rupiah(net)}</dd></div>
                  {revenueShares.map(({ id, percentage }) =>
                    <div key={id} data-share={id}><dt>{percentage}% · {copy.payees[id]}</dt><dd>{rupiah(net * percentage / 100)}</dd></div>
                  )}
                </> : null}
              </dl>
            )}
            {phase === 3 ? (
              <>
                <div className={styles.slider}>
                  <label htmlFor={sliderId}>{copy.subscriberLabel}<output htmlFor={sliderId}>{format.format(subscribers)}</output></label>
                  <input id={sliderId} type="range" min={0} max={500} value={subscribers} onChange={event => setSubscribers(event.currentTarget.valueAsNumber)} />
                </div>
                <small>{copy.deductionNote}</small>
              </>
            ) : null}
          </div>
        );
      }
      case 5:
        return (
          <div className={styles.box}>
            <h3>{copy.fundTitle}</h3>
            {phase >= 1 ? <div className={styles.pair}><span>{ui.fee}</span><span>{ui.topUp}</span></div> : <p>{copy.fundIntro}</p>}
            {phase >= 2 ? <div className={styles.boxFooter}><p>{copy.fundTerms[0]}</p></div> : null}
            {phase === 3 ? <div className={styles.boxFooter}><strong>{ui.reserve}</strong><p>{copy.fundTerms[1]}</p><a className={styles.quietLink} href="#pilot-checklist">{copy.proofTitle} ↓</a></div> : null}
          </div>
        );
      default:
        return null;
    }
  }

  return (
    <>
      <ScrollJourney
        kind="pilot" locale={locale} title={copy.title} introLabel={copy.eyebrow} chapters={chapters.pilot[locale]}
        anchors={{ "venue-station": venues }} overlay={<PilotStoryFlow locale={locale} net={net} rupiah={rupiah} />}
        renderPanel={panel}
      />
      <section className="section" id="pilot-checklist">
        <p className="eyebrow">{ui.programme}</p>
        <h2>{copy.proofTitle}</h2>
        <p className="prose">{copy.production}</p>
        <ul className="prose">{copy.proof.map(item => <li key={item}>{item}</li>)}</ul>
        <div className={styles.actions}>
          <Link className="text-link" href={localisedPath(locale, "studios")}>{copy.studiosLink} ↗</Link>
          <a className="text-link" href="#music-schedule">{ui.returnTo}</a>
        </div>
      </section>
    </>
  );
}
