import { featuredSet, pilotCopy, revenueShares } from "@/lib/pilot";
import type { Locale } from "@/lib/i18n";
import styles from "./PilotStoryFlow.module.css";

const labels = {
  en: { viewing: ["In the guide", "Free opening", "Full set and replay"], artist: "Agreed fees and approved travel" },
  id: { viewing: ["Di panduan", "Pembuka gratis", "Siaran lengkap dan ulang"], artist: "Honor dan perjalanan yang disetujui" },
};

export function PilotStoryFlow({ locale, net, rupiah }: { locale: Locale; net: number; rupiah: (amount: number) => string }) {
  const copy = pilotCopy[locale];
  const text = labels[locale];

  return (
    <div className={styles.flow} aria-hidden="true" data-pilot-flow>
      <div className={styles.viewing} data-pilot-viewing>
        <div className={styles.event} data-pilot-event>
          <strong>{copy.channels.music.title}</strong>
          <time dateTime={featuredSet.time}>{copy.days[featuredSet.day]} {featuredSet.time} WIB</time>
        </div>
        <div className={styles.viewRail}><span /></div>
        <ol className={styles.steps}>{text.viewing.map(label => <li key={label}>{label}</li>)}</ol>
      </div>
      <div className={styles.settlement} data-pilot-settlement>
        <div className={styles.receipt}>{copy.netLabel} <strong>{rupiah(net)}</strong></div>
        <div className={styles.fork} />
        <ul className={styles.payees}>
          {revenueShares.map(({ id, percentage }) => (
            <li key={id} data-flow-payee={id}>
              <div className={styles.branch} />
              <div className={styles.payment}>
                <strong>{percentage}%</strong><span>{copy.payees[id]}</span>
                <span>{rupiah(net * percentage / 100)}</span>
              </div>
            </li>
          ))}
        </ul>
        <div className={styles.uses} data-pilot-fund-use>{text.artist}</div>
      </div>
    </div>
  );
}
