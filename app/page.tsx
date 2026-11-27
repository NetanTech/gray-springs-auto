import Image from "next/image";
import { Archivo } from "next/font/google";

const archivo = Archivo({
  subsets: ["latin"],
  weight: "variable",
  axes: ["wdth"],
  display: "swap",
});

const services = [
  { name: "Collision repair", note: "Frames, panels and bumpers" },
  { name: "Paint and refinish", note: "Colour-matched, sprayed in-house" },
  { name: "Dent removal", note: "Small dings to full panels" },
];

export default function Home() {
  return (
    <main
      className={`${archivo.className} [font-stretch:75%] relative isolate flex min-h-screen flex-col overflow-hidden bg-[#12171A] text-white`}
    >
      {/* One moment of motion: the glass clears on load to reveal the photo */}
      <style>{`
        @keyframes defog {
          from { opacity: 1; backdrop-filter: blur(28px); -webkit-backdrop-filter: blur(28px); }
          to   { opacity: 0; backdrop-filter: blur(0px);  -webkit-backdrop-filter: blur(0px); }
        }
        .defog { animation: defog 1.8s cubic-bezier(.4,0,.2,1) .3s forwards; will-change: opacity, backdrop-filter; }
        @media (prefers-reduced-motion: reduce) { .defog { display: none; } }
      `}</style>

      <Image
        src="/assets/repair.jpg"
        alt="A car being spray painted in a paint booth"
        fill
        priority
        sizes="100vw"
        className="-z-30 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-20 bg-gradient-to-b from-black/60 via-black/15 to-black/70"
      />
      <div
        aria-hidden
        className="defog pointer-events-none absolute inset-0 -z-10 bg-white/10"
      />

      {/* Top bar */}
      <header className="px-6 pt-8 sm:px-12 sm:pt-10">
        <Image
          src="/assets/logo.png"
          alt="Gray Springs Auto"
          width={260}
          height={96}
          priority
          className="h-15 w-auto sm:h-25"
        />
      </header>

      {/* Headline sits directly on the photo */}
      <section className="flex flex-1 flex-col justify-end px-6 py-14 sm:px-12">
        <p className="mb-6 inline-flex w-fit items-center gap-3 rounded-full bg-white px-5 py-2.5 text-xl font-extrabold uppercase tracking-wide text-[#12171A] shadow-[0_6px_30px_rgba(0,0,0,0.35)] sm:text-2xl">
          <span
            aria-hidden
            className="h-3 w-3 rounded-full bg-[#E5493D] shadow-[0_0_12px_3px_rgba(229,73,61,0.6)] motion-safe:animate-pulse"
          />
          Coming soon
        </p>
        <h1 className="max-w-5xl text-[clamp(3rem,9vw,8rem)] font-extrabold uppercase leading-[0.92] tracking-tight [text-shadow:0_2px_30px_rgba(0,0,0,0.45)]">
          Straight panels.
          <br />
          Flawless finish.
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-8 text-white/85">
          Gray Springs Auto is almost ready. Collision repair and paint,
          done properly. Check back soon.
        </p>
      </section>

      {/* Frosted glass slab: services, contact and the big gray name */}
      <section className="relative overflow-hidden rounded-t-[2rem] border-t border-white/30 bg-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_-20px_60px_rgba(0,0,0,0.3)] backdrop-blur-2xl">
        <div className="flex flex-col gap-8 px-6 pt-8 lg:flex-row lg:items-end lg:justify-between sm:px-12 sm:pt-10">
          <ul className="grid gap-5 sm:grid-cols-3 sm:gap-10">
            {services.map((s) => (
              <li key={s.name} className="border-l-2 border-white/40 pl-4">
                <p className="text-xl font-medium">{s.name}</p>
                <p className="mt-1 text-base text-white/70">{s.note}</p>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:+447943810786"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-white px-6 text-base font-medium text-[#12171A] transition-colors hover:bg-white/85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Call +44 7943 810786
            </a>
            <a
              href="mailto:hello@grayspringsauto.com"
              className="inline-flex h-12 shrink-0 items-center justify-center rounded-full border border-white/50 px-6 text-base font-medium text-white transition-colors hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Email us
            </a>
          </div>
        </div>

        {/* Big gray wordmark, cropped by the bottom edge on wide screens */}
        <p
          aria-hidden
          className="select-none px-[2vw] pt-8 text-center text-[26vw] font-extrabold uppercase leading-[0.8] tracking-tight text-transparent sm:translate-y-[16%] sm:whitespace-nowrap sm:pt-10 sm:text-[11vw]"
          style={{
            backgroundImage:
              "linear-gradient(to bottom, #D3D8D5 0%, #9AA19D 55%, rgba(154,161,157,0.2) 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
          }}
        >
          Gray{" "}
          <span className="block sm:inline">Springs</span>{" "}
          <span className="block sm:inline">Auto</span>
        </p>
      </section>
    </main>
  );
}