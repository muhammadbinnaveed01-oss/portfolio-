import { address } from "../content/address";
import { useState, useRef, lazy, Suspense, useEffect } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { FaLinkedinIn, FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";
import SEO from "../Component/SEO";
import { useMediaQuery } from "../hooks/useMediaQuery";

// ── Lazy-load the entire Three.js scene chunk ──
// UI renders immediately; 3D downloads + initializes after.
const ContactScene = lazy(() => import("../Component/ContactScene"));



// Thin placeholder shown while the 3D chunk is downloading
function SceneFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-6 h-6 rounded-full border-2 border-purple-500/40 border-t-purple-400 animate-spin" />
    </div>
  );
}

const APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycby8CYopNlI8e_9_A0ilrsyHOeMOWdg_OPMD9x-JX4E_Goa4WWOXdXXFbL9gtlfZePm_/exec";

const RECAPTCHA_SITE_KEY = "6LfeztIsAAAAAPDnfiV42dmdj3JhiXNxcbkE9rsk";

export default function LandingPage() {
  const [formState, setFormState] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [captchaToken, setCaptchaToken] = useState("");
  const [captchaMessage, setCaptchaMessage] = useState("");
  const recaptchaBoxRef = useRef(null);
  const recaptchaWidgetRef = useRef(null);
  const container1Ref = useRef(null);
  const container2Ref = useRef(null);
  const [earthReady, setEarthReady] = useState(false);
  const [captchaReady, setCaptchaReady] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (entry.target === container2Ref.current) setEarthReady(true);
        else setCaptchaReady(true);
        observer.unobserve(entry.target);
      }
    }, { rootMargin: "0px" });
    observer.observe(container2Ref.current);
    observer.observe(recaptchaBoxRef.current);
    return () => observer.disconnect();
  }, []);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  // Explicitly render reCAPTCHA once its script is ready. This covers both a
  // direct /Contact load (script still downloading) and SPA navigation (API ready).
  useEffect(() => {
    if (!captchaReady) return;
    if (!window.grecaptcha?.render && !document.getElementById("contact-captcha")) {
      window.onRecaptchaLoad = () => window.dispatchEvent(new Event("recaptcha-ready"));
      const script = document.createElement("script");
      script.id = "contact-captcha";
      script.src = "https://www.google.com/recaptcha/api.js?render=explicit&onload=onRecaptchaLoad";
      script.async = true;
      script.onerror = () => script.remove();
      document.head.append(script);
    }
    let cancelled = false;
    let pollId;
    let timeoutId;

    const stopWaiting = () => {
      if (pollId) window.clearInterval(pollId);
      if (timeoutId) window.clearTimeout(timeoutId);
      pollId = undefined;
      timeoutId = undefined;
    };

    const tryRender = () => {
      if (cancelled) return false;
      if (recaptchaWidgetRef.current !== null) return true;
      const box = recaptchaBoxRef.current;
      if (!box || typeof window.grecaptcha?.render !== "function") return false;
      if (box.childElementCount > 0) return true;

      try {
        recaptchaWidgetRef.current = window.grecaptcha.render(box, {
          sitekey: RECAPTCHA_SITE_KEY,
          callback: (token) => {
            setCaptchaToken(token);
            setCaptchaMessage("");
          },
          "expired-callback": () => setCaptchaToken(""),
          "error-callback": () => setCaptchaToken(""),
        });
        return true;
      } catch (error) {
        console.error("reCAPTCHA render failed:", error);
        return false;
      }
    };

    if (!tryRender()) {
      const onReady = () => {
        if (tryRender()) {
          stopWaiting();
          window.removeEventListener("recaptcha-ready", onReady);
        }
      };

      window.addEventListener("recaptcha-ready", onReady);
      // Poll as well, in case the script finished before this effect subscribed.
      pollId = window.setInterval(onReady, 500);
      timeoutId = window.setTimeout(() => {
        if (!tryRender()) {
          stopWaiting();
          setCaptchaMessage(
            "reCAPTCHA could not load. Please email or WhatsApp me directly."
          );
        }
      }, 20000);

      return () => {
        cancelled = true;
        window.removeEventListener("recaptcha-ready", onReady);
        stopWaiting();
      };
    }

    return () => {
      cancelled = true;
    };
  }, [captchaReady]);

  const scrollToForm = (event) => {
    event.preventDefault();
    const formSection = document.getElementById("contact-form");
    if (!formSection) return;

    if (window.__lenis?.scrollTo) {
      window.__lenis.scrollTo(formSection, { offset: -80 });
    } else {
      formSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  if (!captchaToken) {
    setCaptchaMessage("Please complete the reCAPTCHA verification first.");
    return;
  }

  setCaptchaMessage("");
  setStatus("sending");

  const body = new URLSearchParams();
  body.append("name", formState.name);
  body.append("email", formState.email);
  body.append("phone", formState.phone);
  body.append("message", formState.message);
  body.append("token", captchaToken);
  body.append("key", "IQX_PORTFOLIO_2026_SECURE");

  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    });

    // Add response validation before parsing JSON
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const contentType = res.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      throw new Error("Expected JSON response");
    }

    const text = await res.text();
    const data = JSON.parse(text);

    if (data.status === "success") {
      setStatus("success");
      setFormState({ name: "", email: "", phone: "", message: "" });
      if (typeof window.grecaptcha?.reset === "function") {
        window.grecaptcha.reset(recaptchaWidgetRef.current ?? undefined);
      }
      setCaptchaToken("");
    } else {
      setStatus("error");
    }

  } catch (err) {
    console.error(err);
    setStatus("error");
  }
};
  return (
    <div className="bg-black text-white">
      <SEO page="contact" />

      {/* ================= HERO SECTION ================= */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-28 sm:pt-24">
        <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT CONTENT */}
          <div className="space-y-4 sm:space-y-6 text-center md:text-left">
            <p className="text-purple-500 tracking-widest uppercase text-[10px] sm:text-sm">
              <img src="/portrait-128.webp" width="40" height="40" className="inline-block mr-3 rounded-full object-cover size-10" alt="Muhammad Bin Naveed" loading="lazy" />Welcome to My World
            </p>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Hire a <span className="text-purple-500">React</span>
              <br />
              Developer
            </h1>

            <p className="text-gray-400 text-sm sm:text-base md:text-lg leading-relaxed max-w-md mx-auto md:mx-0">
              I’m Muhammad Bin Naveed, a freelance web developer and SEO specialist in Lahore. I’m available for MERN projects, technical SEO audits and AI search marketing worldwide.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center md:justify-start">
              <a
                href="#contact-form"
                onClick={scrollToForm}
                className="bg-purple-600 hover:bg-purple-500 transition-colors px-6 py-3 rounded-xl font-medium w-full sm:w-auto text-center"
              >
                Get Started
              </a>
              <Link
                to="/Project"
                className="bg-purple-600/20 border border-purple-500/40 hover:border-purple-400 hover:text-white transition-colors px-6 py-3 rounded-xl text-purple-200 w-full sm:w-auto text-center"
              >
                View Work
              </Link>
            </div>
          </div>

          {/* RIGHT CARD — telephone model */}
          {isDesktop && (
            <div
              ref={container1Ref}
              style={{ position: "relative" }}
              className="w-full h-62.5 sm:h-75 md:h-87.5 lg:h-100
                overflow-hidden
                bg-linear-to-br from-gray-500/50 via-purple-950/40 to-black
                border border-white/20
                rounded-[0px_200px_0px_200px]
                shadow-[0_0_60px_rgba(168,85,247,0.15)]"
            >
              <Suspense fallback={<SceneFallback />}>
                <ContactScene model="telephone" containerRef={container1Ref} />
              </Suspense>
            </div>
          )}

        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}
<section id="contact-form" className="min-h-screen flex items-center justify-center px-4 sm:px-6 py-14 sm:py-20 bg-black scroll-mt-24">

  <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 items-center">

    {/* LEFT: 3D MODEL — earth */}
    <div
      ref={container2Ref}
      style={{ position: "relative" }}
      className="w-full h-60 sm:h-80 md:h-125 rounded-full overflow-hidden bg-purple-600/10 border border-white/60"
    >
      <Suspense fallback={<SceneFallback />}>
        {earthReady && <ContactScene model="earth" containerRef={container2Ref} />}
      </Suspense>
    </div>

    {/* RIGHT: FORM + INFO */}
    <div className="space-y-6 text-white">

      <div className="text-center md:text-left">
        <h2 className="text-2xl sm:text-3xl font-bold">
          Contact <span className="text-purple-400">Me</span>
        </h2>
        <p className="text-gray-400 mt-2 text-sm sm:text-base">
          Share your website, target audience and timeline. I’ll help you decide where to start.
        </p>
      </div>

      {/* INFO CARD */}
      <div className="bg-linear-to-br from-white/10 to-white/5 border border-white/10 rounded-2xl p-4 sm:p-5 backdrop-blur-xl shadow-[0_0_30px_rgba(168,85,247,0.15)]">

        <div className="space-y-4 text-gray-300 text-sm sm:text-base">

          <div className="flex items-start gap-3">
            <Mail className="text-purple-400 w-5 h-5 sm:w-6 sm:h-6 mt-1" />
            <a href="mailto:muhammadbinnaveed01@gmail.com" className="break-all hover:text-purple-300 transition-colors">
              muhammadbinnaveed01@gmail.com
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="text-purple-400 w-5 h-5 sm:w-6 sm:h-6" />
            <a href="tel:+923215081609" className="hover:text-purple-300 transition-colors">
              +92 321 5081609
            </a>
          </div>

          <div className="flex items-start gap-3">
            <MapPin className="text-purple-400 w-6 h-6 sm:w-6 sm:h-6 mt-1" />
            <span className="leading-relaxed text-sm sm:text-base">
              {address}
            </span>
          </div>

          {/* SOCIAL */}
          <div className="flex flex-wrap gap-3 pt-1">

            <a href="https://www.linkedin.com/in/muhammad-bin-naveed-236409252"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-600/20 border border-blue-500/30 text-blue-300 text-xs hover:bg-blue-600/40 transition-colors">
              <FaLinkedinIn /> LinkedIn
            </a>

            <a href="https://www.facebook.com/share/1B8xo1mvwx"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-800/20 border border-blue-700/30 text-blue-200 text-xs hover:bg-blue-800/40 transition-colors">
              <FaFacebookF /> Facebook
            </a>

            <a href="https://www.instagram.com/musilmuham?igsh=MTR3OXQzZmxwY2Mxdw=="
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-pink-600/20 border border-pink-500/30 text-pink-300 text-xs hover:bg-pink-600/40 transition-colors">
              <FaInstagram /> Instagram
            </a>

            <a href="https://wa.me/923215081609"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-600/20 border border-green-500/30 text-green-300 text-xs hover:bg-green-600/40 transition-colors">
              <FaWhatsapp /> Hire Me on WhatsApp
            </a>

          </div>

        </div>
      </div>

      {/* FORM */}
      <div className="bg-linear-to-br from-black/60 via-black/40 to-purple-900/10 border border-white/10 rounded-2xl shadow-2xl p-5 sm:p-8 backdrop-blur-xl">

        <form className="space-y-4 sm:space-y-5" onFocus={() => setCaptchaReady(true)} onSubmit={handleSubmit}>

          <div>
            <label htmlFor="name" className="sr-only">Your Name</label>
            <input
              type="text"
              id="name"
              placeholder="Your Name"
              value={formState.name}
              onChange={(e) => setFormState(s => ({ ...s, name: e.target.value }))}
              required
              className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="sr-only">Your Email</label>
            <input
              type="email"
              id="email"
              placeholder="Your Email"
              value={formState.email}
              onChange={(e) => setFormState(s => ({ ...s, email: e.target.value }))}
              required
              className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label htmlFor="phone" className="sr-only">Your Phone Number (optional)</label>
            <input
              type="tel"
              id="phone"
              placeholder="Your Phone Number (optional)"
              value={formState.phone}
              onChange={(e) => setFormState(s => ({ ...s, phone: e.target.value }))}
              className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label htmlFor="message" className="sr-only">Write your message...</label>
            <textarea
              id="message"
              rows="4"
              placeholder="Write your message..."
              value={formState.message}
              onChange={(e) => setFormState(s => ({ ...s, message: e.target.value }))}
              required
              className="w-full bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="flex justify-center">
            <div
              ref={recaptchaBoxRef}
              id="recaptcha-box"
              className="min-h-[78px]"
            />
          </div>

          {captchaMessage && (
            <p className="text-red-400 text-sm text-center py-2" role="alert">
              {captchaMessage}
            </p>
          )}

          <div aria-live="polite" className="sr-only" id="form-status">
            {status === "success" && "Message sent successfully. I'll get back to you soon."}
            {status === "error" && "Something went wrong. Please try again or email me directly."}
          </div>

          {status === "success" && (
            <p className="text-green-400 text-sm text-center py-2" role="status">
              ✓ Message sent! I'll get back to you soon.
            </p>
          )}

          {status === "error" && (
            <p className="text-red-400 text-sm text-center py-2" role="alert">
              Something went wrong. Please try again or email me directly.
            </p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-60 disabled:cursor-not-allowed text-white py-3 rounded-xl font-medium transition-colors"
          >
            {status === "sending" ? "Sending..." : "Send Message"}
          </button>

        </form>

      </div>

    </div>
  </div>
</section>

    </div>
  );
}
