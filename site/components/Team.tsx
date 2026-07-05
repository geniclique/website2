import Reveal from "./Reveal";

type Member = {
  name: string;
  role: string;
  blurb: string;
  photo?: string;
};

const TEAM: Member[] = [
  {
    name: "Aamir Vasim",
    role: "Senior AI Engineer",
    blurb:
      "Designs and trains the agents that answer, book, and support — grounded in your data and guarded against going off-script.",
    photo: "/team/aamir-vasim.jpg",
  },
  {
    name: "Sarah Whitlock",
    role: "Founder & Managing Director",
    blurb:
      "Sets the studio's standard: production-grade systems, honest numbers, and clients who own everything we build.",
  },
  {
    name: "Daniel Okafor",
    role: "Head of AI Automation",
    blurb:
      "Turns tangled operations into clean, monitored workflows — the invisible machinery that runs while you sleep.",
  },
  {
    name: "Priya Nair",
    role: "Lead Software Engineer",
    blurb: "Ships internal tools and platforms in weeks, not quarters, with the reliability of software built to last.",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

export default function Team() {
  return (
    <section data-bg="#060606" data-chapter="dark" className="section hairline-t">
      <div className="container-site">
        <Reveal>
          <p className="mono-label">Meet the team</p>
          <h2 className="type-display-l mt-6 max-w-2xl text-(--text-hi)">The people who build it.</h2>
          <p className="mt-6 max-w-md text-lg text-(--text-mid)">
            Senior builders, not account managers. The people on the call are the people who ship.
          </p>
        </Reveal>
        <ul className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((m, i) => (
            <li key={m.name}>
              <Reveal delay={i * 60}>
                <article className="group rounded-xl border border-(--hairline) bg-ink-2 p-4 transition-colors hover:border-[color:rgba(255,184,41,0.4)]">
                  <div className="relative aspect-square overflow-hidden rounded-lg">
                    {m.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={m.photo}
                        alt={`${m.name}, ${m.role}`}
                        className="h-full w-full object-cover object-top grayscale transition-all duration-500 group-hover:grayscale-0"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-full w-full items-center justify-center"
                        style={{ background: "linear-gradient(150deg, #ff4d6d, #a855f7 55%, #00e5ff)" }}
                      >
                        <span className="text-4xl font-medium tracking-tight text-white/90">{initials(m.name)}</span>
                      </div>
                    )}
                    <span className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-white/10" />
                  </div>
                  <h3 className="mt-5 text-lg font-medium text-(--text-hi)">{m.name}</h3>
                  <p className="mono-label mt-1 !normal-case !text-[#ffb829]">{m.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-(--text-mid)">{m.blurb}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
