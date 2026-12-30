import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS, GITHUB_REPO_URL, SITE_NAME } from "@/lib/site";

export function SeoSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-border bg-background text-foreground"
    >
      <div className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="max-w-2xl">
          <h2
            id="about-heading"
            className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
          >
            A fast, private JSON formatter built for daily development
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
            {SITE_NAME} is a lightweight online JSON formatter, validator, and
            minifier designed to stay out of your way. Paste any JSON payload to
            pretty-print with custom indentation, pinpoint syntax errors with
            line and column precision, compress for production, or copy clean
            output — all without sending a single byte to a server.
          </p>
        </div>

        <div className="mt-12 grid gap-8 border-t border-border pt-10 sm:grid-cols-3">
          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Format &amp; Beautify
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Reformat compact or messy JSON using 2 spaces, 4 spaces, or tabs.
              Syntax highlighting, code folding, and bracket matching keep deep
              structures easy to read.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Validate with Precision
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Real-time validation flags trailing commas, single quotes,
              unquoted keys, and missing delimiters with inline gutter markers
              and one-click jumping to the error.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground">
              Minify &amp; Keep Private
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Strip unnecessary whitespace in one click for API requests or
              configs. Every operation executes locally in your browser — never
              uploaded, logged, or stored.
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-border pt-10">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            Frequently Asked Questions
          </h2>
          <div className="mt-5 divide-y divide-border border-y border-border">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.question}
                className="group py-4 [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-foreground">
                  <span>{item.question}</span>
                  <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-150 group-open:rotate-180" />
                </summary>
                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>

        <footer className="mt-12 flex flex-col items-start justify-between gap-4 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            {SITE_NAME} — Browser-local JSON processing. No accounts, no data
            collection.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#top"
              className="transition-colors hover:text-foreground"
            >
              Back to editor
            </a>
            <a
              href={GITHUB_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-foreground"
            >
              GitHub
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
