import { Link } from "react-router-dom";
import { Award, Cpu, ShieldCheck, Truck } from "lucide-react";

const highlights = [
  {
    icon: ShieldCheck,
    title: "Authorized Brand Partners",
    text: "Every smartphone, laptop, and wearable is sourced directly from verified manufacturer channels with official warranty coverage.",
  },
  {
    icon: Cpu,
    title: "Curated Technical Quality",
    text: "We focus on dependable hardware across computing, studio acoustics, and smart living without cluttering shelves with low-grade clones.",
  },
  {
    icon: Truck,
    title: "Insured Express Fulfillment",
    text: "Tamper-evident packaging and insured nationwide delivery keep high-value electronics protected from warehouse to doorstep.",
  },
  {
    icon: Award,
    title: "Transparent Buying Guidance",
    text: "Clear side-by-side specifications, verified customer ratings, and specialist support help you choose the right device the first time.",
  },
];

function About() {
  return (
    <main className="bg-slate-50">
      <section className="bg-[#101828] text-white">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">
            About ElectroMart
          </p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
            Thoughtfully curated technology for work, creativity, and home.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300 sm:text-base">
            ElectroMart brings flagship smartphones, pro-grade laptops, noise
            cancelling audio, and smart home displays together in one clean,
            dependable shopping experience.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
          {highlights.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <Icon size={21} />
              </span>
              <h2 className="mt-4 text-lg font-bold text-[#101828]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl bg-blue-600 p-6 text-white sm:flex-row sm:items-center sm:p-9">
          <div>
            <h2 className="text-xl font-bold sm:text-2xl">
              Ready to upgrade your everyday setup?
            </h2>
            <p className="mt-1 text-sm text-blue-100">
              Browse 30+ flagship devices across 12 curated categories.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex min-h-[44px] shrink-0 items-center rounded-xl bg-white px-5 text-sm font-bold text-[#101828] transition hover:bg-cyan-100"
          >
            Explore Catalog
          </Link>
        </div>
      </section>
    </main>
  );
}

export default About;
