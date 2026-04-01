import { Button } from "@/components/ui/Button";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/60 bg-white">
      <div className="container-padded py-14">
        <div className="grid gap-10 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="[font-family:var(--font-poppins)] text-lg font-semibold tracking-tight text-slate-900">
              Penguin Beach Resort
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
              Sea-facing resort in Mandarmani, West Bengal—designed for calm,
              comfort, and premium beach vibes.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="secondary" href="#rooms">
                View Rooms
              </Button>
              <Button variant="secondary" href="#contact">
                Contact
              </Button>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-slate-700">
              QUICK LINKS
            </p>
            <ul className="mt-4 grid gap-2 text-sm text-slate-600">
              {[
                ["Home", "#home"],
                ["Rooms", "#rooms"],
                ["Amenities", "#amenities"],
                ["Dining", "#dining"],
                ["Gallery", "#gallery"],
                ["Contact", "#contact"]
              ].map(([label, href]) => (
                <li key={href}>
                  <a className="hover:text-slate-900" href={href}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.24em] text-slate-700">
              CONTACT
            </p>
            <div className="mt-4 grid gap-1 text-sm text-slate-600">
              <p>Mandarmani, West Bengal – 721455</p>
              <a className="hover:text-slate-900" href="tel:+919153437993">
                +91 9153437993
              </a>
              <a className="hover:text-slate-900" href="tel:+919474858249">
                +91 9474858249
              </a>
              <a className="hover:text-slate-900" href="tel:+918617865180">
                +91 8617865180
              </a>
            </div>
            <div className="mt-5 flex gap-3">
              {[
                { label: "Instagram", href: "#" },
                { label: "Facebook", href: "#" },
                { label: "YouTube", href: "#" }
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200/60 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Penguin Beach Resort. All rights
            reserved.
          </p>
          <p className="text-slate-400">
            Designed as a modern premium template.
          </p>
        </div>
      </div>
    </footer>
  );
}

