import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUp, ChevronDown, Headphones } from "lucide-react";
import upiLogo from "../assets/images/upi_logo.png";
import visaLogo from "../assets/images/VISA-Logo-2006.png";
import mastercardLogo from "../assets/images/master_card.png";
import rupayLogo from "../assets/images/Rupay-Logo.png";

const PAYMENT_METHODS = [
  { name: "UPI", src: upiLogo },
  { name: "VISA", src: visaLogo },
  { name: "Mastercard", src: mastercardLogo },
  { name: "RuPay", src: rupayLogo },
];

function FacebookIcon({ size = 18 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function InstagramIcon({ size = 18 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function TwitterIcon({ size = 18 }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

function FooterSection({ id, title, openSection, onToggle, children }) {
  const isOpen = openSection === id;

  return (
    <div className="border-b border-slate-800/80 pb-3 sm:border-b-0 sm:pb-0">
      <button
        type="button"
        onClick={() => onToggle(id)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between py-2 text-left text-base font-bold text-white sm:hidden"
      >
        <span>{title}</span>
        <ChevronDown
          size={18}
          className={`text-slate-400 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <h3 className="mb-4 hidden text-base font-bold text-white sm:block">
        {title}
      </h3>

      <div className={`${isOpen ? "mt-2 block" : "hidden"} sm:block`}>
        {children}
      </div>
    </div>
  );
}

function Footer() {
  const [openSection, setOpenSection] = useState("quick");
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSent, setNewsletterSent] = useState(false);

  const toggleSection = (id) => {
    setOpenSection((prev) => (prev === id ? "" : id));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setNewsletterSent(true);
      setNewsletterEmail("");
    }
  };

  return (
    <footer className="bg-[#101828] pb-24 text-white md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
          {/* Column 1: Brand */}
          <div className="pb-2 sm:pb-0">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="rounded-xl bg-blue-600 p-2">
                <Headphones size={22} />
              </div>
              <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                Electro<span className="text-[#F59E0B]">Mart</span>
              </h2>
            </Link>

            <p className="mt-4 text-sm leading-6 text-slate-400">
              Flagship electronics, curated audio, laptops, and everyday smart
              devices engineered for modern living.
            </p>

            <div className="mt-5 flex gap-2.5">
              <a
                href="#facebook"
                onClick={(e) => e.preventDefault()}
                aria-label="Facebook"
                className="rounded-lg bg-slate-800/90 p-2.5 text-slate-300 transition hover:bg-blue-600 hover:text-white"
              >
                <FacebookIcon size={17} />
              </a>
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="Instagram"
                className="rounded-lg bg-slate-800/90 p-2.5 text-slate-300 transition hover:bg-blue-600 hover:text-white"
              >
                <InstagramIcon size={17} />
              </a>
              <a
                href="#twitter"
                onClick={(e) => e.preventDefault()}
                aria-label="Twitter"
                className="rounded-lg bg-slate-800/90 p-2.5 text-slate-300 transition hover:bg-blue-600 hover:text-white"
              >
                <TwitterIcon size={17} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <FooterSection
            id="quick"
            title="Quick Links"
            openSection={openSection}
            onToggle={toggleSection}
          >
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/" className="transition hover:text-[#F59E0B]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition hover:text-[#F59E0B]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/shop" className="transition hover:text-[#F59E0B]">
                  Shop
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-[#F59E0B]">
                  Contact Us
                </Link>
              </li>
            </ul>
          </FooterSection>

          {/* Column 3: Customer Support */}
          <FooterSection
            id="support"
            title="Customer Support"
            openSection={openSection}
            onToggle={toggleSection}
          >
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/faq" className="transition hover:text-[#F59E0B]">
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  to="/shipping-policy"
                  className="transition hover:text-[#F59E0B]"
                >
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/returns-refunds"
                  className="transition hover:text-[#F59E0B]"
                >
                  Returns &amp; Refunds
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="transition hover:text-[#F59E0B]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="transition hover:text-[#F59E0B]">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </FooterSection>

          {/* Column 4: Categories */}
          <FooterSection
            id="categories"
            title="Categories"
            openSection={openSection}
            onToggle={toggleSection}
          >
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link
                  to="/shop?category=smartphones"
                  className="transition hover:text-[#F59E0B]"
                >
                  Smartphones
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=laptops"
                  className="transition hover:text-[#F59E0B]"
                >
                  Laptops
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=headphones"
                  className="transition hover:text-[#F59E0B]"
                >
                  Headphones
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?category=smartwatches"
                  className="transition hover:text-[#F59E0B]"
                >
                  Smartwatches
                </Link>
              </li>
            </ul>
          </FooterSection>
        </div>

        {/* Newsletter & Payment Strip */}
        <div className="mt-8 flex flex-col gap-5 border-t border-slate-800 pt-7 lg:mt-12 lg:flex-row lg:items-center lg:justify-between">
          <form
            onSubmit={handleNewsletter}
            className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
          >
            <label htmlFor="footer-newsletter" className="sr-only">
              Subscribe to newsletter
            </label>
            <input
              id="footer-newsletter"
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Get launch alerts & exclusive offers..."
              className="min-h-[42px] flex-1 rounded-xl border border-slate-700 bg-slate-900 px-3.5 text-sm text-white outline-none placeholder:text-slate-400 focus:border-cyan-400"
            />
            <button
              type="submit"
              className="min-h-[42px] shrink-0 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              {newsletterSent ? "Subscribed" : "Subscribe"}
            </button>
          </form>

          {/* ------- pyaments logo -------- */}

    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-300">
        <span className="text-slate-400">Accepted Payments:</span>
        {PAYMENT_METHODS.map(({ name, src }) => (
          <span
            key={name}
            className="inline-flex h-[34px] w-[78px] items-center justify-center rounded-md border border-slate-700 bg-white px-1 py-0.5"
          >
            <img
              src={src}
              alt={name}
              width={70}
              height={30}
              className="h-[30px] w-[70px] object-contain"
              loading="lazy"
            />
          </span>
        ))}
     </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-6 flex flex-col items-start justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:text-sm">
          <p>© Design and Develop by <a href="https://beltus.in/">Beltus</a></p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
          >
            Back to top
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
