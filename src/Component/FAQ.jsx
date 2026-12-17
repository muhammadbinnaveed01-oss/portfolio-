import { FAQ_BY_PAGE } from "../content/faq";

// Answer-first FAQ (AEO). Uses native <details> so every answer is in the HTML
// for crawlers, keyboard-accessible, and works without JavaScript.
export default function FAQ({ page = "home" }) {
  return (
    <section
      aria-labelledby="faq-heading"
      className="relative mx-auto max-w-4xl px-6 py-24 md:px-10"
    >
      <h2
        id="faq-heading"
        className="mb-10 text-center text-3xl font-bold text-white md:text-4xl"
      >
        Frequently Asked Questions
      </h2>
      <div className="space-y-4">
        {FAQ_BY_PAGE[page].map(({ q, a }, i) => (
          <details
            key={q}
            open={i === 0}
            className="group rounded-2xl border border-purple-400/20 bg-white/[0.03] p-6 backdrop-blur transition-colors open:border-purple-400/40 open:bg-purple-500/[0.06]"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-white">
              <h3 className="text-lg font-semibold">{q}</h3>
              <span
                aria-hidden="true"
                className="text-2xl text-purple-300 transition-transform duration-300 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-4 leading-relaxed text-white/75">{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
