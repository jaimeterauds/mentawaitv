import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section cta">
      <h1>404</h1>
      <p className="lede">This page is not on air. / Halaman ini tidak tersedia.</p>
      <Link className="button" href="/">Mentawai TV</Link>
    </section>
  );
}
