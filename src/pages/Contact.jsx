import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <main className="min-h-[60vh] bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
          We Are Here To Help
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[#101828] sm:text-4xl">
          Contact ElectroMart
        </h1>
        <p className="mt-2.5 max-w-xl text-sm text-slate-600 sm:text-base">
          Questions about product compatibility, warranty, or an order? Send us
          a message and our electronics specialists will reply promptly.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-[1fr_320px]">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
            className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">
                Your name
                <input
                  required
                  placeholder="Aarav Sharma"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-normal outline-none focus:border-blue-600"
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Email address
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-normal outline-none focus:border-blue-600"
                />
              </label>
            </div>

            <label className="block text-sm font-medium text-slate-700">
              How can we help?
              <textarea
                rows="5"
                required
                placeholder="Tell us what device or order you need assistance with..."
                className="mt-1.5 w-full resize-y rounded-xl border border-slate-200 px-3.5 py-3 text-sm font-normal outline-none focus:border-blue-600"
              />
            </label>

            <button
              type="submit"
              className="min-h-[46px] w-full rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
            >
              Send message
            </button>

            {sent && (
              <p
                role="status"
                className="rounded-xl bg-blue-50 p-3 text-xs font-medium text-blue-800 sm:text-sm"
              >
                Demo UI confirmation: connect a support endpoint or email
                service to deliver submissions.
              </p>
            )}
          </form>

          <aside className="h-fit space-y-5 rounded-2xl bg-[#101828] p-6 text-white">
            <h2 className="text-lg font-bold">Get in touch</h2>
            <p className="flex items-start gap-3 text-sm text-slate-300">
              <Mail size={18} className="mt-0.5 shrink-0 text-cyan-400" />
              <span className="break-all">support@electromart.com</span>
            </p>
            <p className="flex items-start gap-3 text-sm text-slate-300">
              <Phone size={18} className="mt-0.5 shrink-0 text-cyan-400" />
              <span>+91 98765 43210</span>
            </p>
            <p className="flex items-start gap-3 text-sm text-slate-300">
              <MapPin size={18} className="mt-0.5 shrink-0 text-cyan-400" />
              <span>Bengaluru, Karnataka, India</span>
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Contact;
