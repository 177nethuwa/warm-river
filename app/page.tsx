import { ContactBoard } from "@/components/ContactBoard";
import { DoodleImage } from "@/components/DoodleImage";
import { FakeTerminal } from "@/components/FakeTerminal";
import { HeroIDCard } from "@/components/HeroIDCard";
import { QuestCard } from "@/components/QuestCard";
import { SkillBar } from "@/components/SkillBar";
import { SketchCard } from "@/components/SketchCard";

const quests = [
  {
    title: "ECILA Network",
    body: "Building a fintech network for the next gen.",
    cta: "Open Quest",
    hue: 0,
    icon: "globe" as const,
    rotate: "-rotate-2",
  },
  {
    title: "XODO",
    body: "Full-stack platform for creators and communities.",
    cta: "Inspect Damage",
    hue: 235,
    icon: "claudeCode" as const,
    rotate: "rotate-2",
  },
  {
    title: "Flarum Marketplace",
    body: "Plugins, extensions, chaos monetized.",
    cta: "See Build",
    hue: 72,
    icon: "cart" as const,
    rotate: "-rotate-1",
  },
  {
    title: "Fintech Wizardry",
    body: "Open Banking, payments, APIs and magic.",
    cta: "View Spells",
    hue: 320,
    icon: "darkPurpleStar" as const,
    rotate: "rotate-1",
  },
  {
    title: "Disappearing Profile App",
    body: "Because privacy is cooler than attention.",
    cta: "Sneak In",
    hue: 165,
    icon: "ghost" as const,
    rotate: "rotate-2",
  },
];

const skills = [
  ["JavaScript Damage", 90, "bg-crayon-yellow"],
  ["Debug Patience", 97, "bg-crayon-green"],
  ["Coffee", 100, "bg-crayon-red"],
  ["Creativity", 85, "bg-crayon-purple"],
  ["Sleep", 4, "bg-crayon-blue"],
  ["Procrastination", 99, "bg-crayon-pink"],
] as const;

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-5 font-hand text-ink md:px-8 lg:px-10">
      <div className="mx-auto max-w-[1500px]">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1.2fr)_420px]">
          <HeroIDCard />

          <aside id="about" className="grid content-start gap-5">
            <SketchCard rotate="rotate-2" className="relative bg-[#f8bad7] p-5">
              <DoodleImage
                asset="crown"
                alt=""
                width={72}
                height={56}
                rotate={12}
                className="absolute -right-5 -top-8"
              />
              <h2 className="font-marker text-4xl leading-none">No Maidens? No Problem.</h2>
              <p className="mt-3 text-2xl font-bold leading-tight">
                I ship strange little web machines, useful platforms, and code that somehow
                survives production.
              </p>
              <DoodleImage
                asset="brokenHeart"
                alt=""
                width={62}
                height={62}
                rotate={10}
                className="mt-3"
              />
            </SketchCard>
          </aside>
        </div>

        <section
          className="my-8 flex flex-wrap justify-center gap-4 md:justify-start"
          aria-label="Primary actions"
        >
          <a href="#quests" className="image-button rotate-[-1deg]">
            <DoodleImage
              asset="viewQuests"
              alt="View quests"
              width={284}
              height={92}
              useNextImage
            />
          </a>
          <a href="/Stefan-Paun-CV.pdf" className="image-button rotate-[1deg]">
            <DoodleImage
              asset="summonCv"
              alt="Summon CV"
              width={284}
              height={92}
              useNextImage
            />
          </a>
          <a href="#contact" className="image-button rotate-[-1deg]">
            <DoodleImage
              asset="contactMe"
              alt="Contact me"
              width={284}
              height={92}
              useNextImage
            />
          </a>
        </section>

        <section id="quests" className="my-10">
          <div className="mb-6 flex items-center justify-center gap-3">
            <div className="text-center">
              <h2 className="font-marker text-4xl leading-none md:text-5xl">
                Current Side Quests
              </h2>
              <DoodleImage
                asset="purpleDash"
                alt=""
                width={260}
                height={36}
                rotate={0}
                className="mx-auto mt-1 h-7 w-64 max-w-full object-fill"
                style={{ filter: "hue-rotate(175deg) saturate(1.4)" }}
              />
            </div>
            <DoodleImage asset="yellowStar" alt="" width={42} height={42} rotate={12} />
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {quests.map((quest) => (
              <QuestCard key={quest.title} {...quest} />
            ))}
          </div>
        </section>

        <section className="my-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <SketchCard id="skills" rotate="-rotate-1" className="relative bg-[#fff1d0] p-5">
            <DoodleImage
              asset="coffeeDev"
              alt=""
              width={128}
              height={128}
              rotate={-6}
              className="absolute -right-8 -top-8 hidden md:block"
            />
            <h2 className="font-marker text-4xl">Developer Stats</h2>
            <DoodleImage
              asset="purpleDash"
              alt=""
              width={180}
              height={30}
              className="mb-2 h-6 w-44 object-fill"
              style={{ filter: "hue-rotate(35deg) saturate(1.35)" }}
            />
            <p className="mb-5 inline-block rotate-1 bg-crayon-yellow px-3 py-1 font-marker text-2xl">
              Level: OVER 9000
            </p>
            <div className="grid gap-4">
              {skills.map(([label, value, color]) => (
                <SkillBar key={label} label={label} value={value} color={color} />
              ))}
            </div>
          </SketchCard>

          <div className="grid gap-6">
            <FakeTerminal />
            <SketchCard rotate="rotate-1" className="relative bg-[#e8f3c8] p-5">
              <DoodleImage
                asset="coffeeDev"
                alt=""
                width={92}
                height={92}
                rotate={-6}
                className="absolute right-3 top-3 hidden sm:block"
              />
              <h2 className="font-marker text-5xl leading-tight">
                <span className="block text-crayon-purple">CODE.</span>
                <span className="block text-crayon-green">COFFEE.</span>
                <span className="block text-crayon-red">CHAOS.</span>
                <span className="block">REPEAT.</span>
              </h2>
              <div className="mt-5 sketch-border bg-white p-3 shadow-sketch-sm">
                <p className="font-marker text-lg uppercase">Now Playing</p>
                <div className="mt-2 flex items-center gap-3">
                  <div className="grid h-16 w-16 place-items-center border-[3px] border-black bg-black text-sm text-white">
                    PLAY
                  </div>
                  <div>
                    <p className="text-2xl font-bold leading-none">Lo-fi Beats To Ship Code</p>
                    <div className="mt-2 h-2 w-44 rounded-full bg-black">
                      <div className="h-2 w-20 rounded-full bg-crayon-blue" />
                    </div>
                  </div>
                </div>
              </div>
            </SketchCard>
          </div>
        </section>

        <section className="my-10 grid gap-5 lg:grid-cols-[1fr_0.8fr_0.8fr]">
          <ContactBoard />
          <SketchCard rotate="-rotate-1" className="bg-[#fff8df] p-5">
            <h2 className="font-marker text-3xl">Fun Facts</h2>
            <DoodleImage
              asset="purpleDash"
              alt=""
              width={120}
              height={24}
              className="h-5 w-28 object-fill"
              style={{ filter: "hue-rotate(250deg) saturate(1.4)" }}
            />
            <ul className="mt-4 list-inside list-disc text-2xl font-bold leading-tight">
              <li>I talk to rubber ducks</li>
              <li>I break things so I can fix them</li>
              <li>I ship ideas at 3AM</li>
            </ul>
            <DoodleImage
              asset="fish"
              alt=""
              width={92}
              height={92}
              rotate={-10}
              className="ml-auto mt-2"
            />
          </SketchCard>
          <SketchCard rotate="rotate-1" className="relative bg-[#f3f1e6] p-5">
            <h2 className="font-marker text-3xl">Visitors</h2>
            <DoodleImage
              asset="purpleDash"
              alt=""
              width={120}
              height={24}
              className="h-5 w-28 object-fill"
              style={{ filter: "hue-rotate(125deg) saturate(1.4)" }}
            />
            <div className="my-5 inline-flex gap-1 border-[3px] border-black bg-white p-2 font-mono text-3xl shadow-sketch-sm">
              {"001337".split("").map((n, index) => (
                <span key={`${n}-${index}`} className="border border-black px-1">
                  {n}
                </span>
              ))}
            </div>
            <p className="font-marker text-2xl leading-tight">Humans found this site</p>
            <DoodleImage
              asset="dyno"
              alt=""
              width={126}
              height={126}
              rotate={3}
              className="ml-auto mt-1"
            />
          </SketchCard>
        </section>

        <div className="mb-4 flex flex-wrap justify-center gap-5 md:justify-start">
          <DoodleImage
            asset="barcode"
            alt=""
            width={805}
            height={28}
            className="h-auto max-h-8 w-full max-w-[805px] object-contain object-center md:object-left"
          />
        </div>

        <footer className="mb-8 mt-6 flex flex-col items-center justify-between gap-4 border-t-[4px] border-black pt-5 md:flex-row">
          <a
            href="https://xodo.ro"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 rounded-[6px] border-[3px] border-black bg-white/55 px-4 py-3 shadow-sketch-sm transition-transform hover:-rotate-1 hover:translate-y-[-2px]"
          >
            <DoodleImage
              asset="xodoLogo"
              alt="XODO"
              width={180}
              height={72}
              useNextImage
              className="h-auto w-32 object-contain sm:w-40"
            />
            <span className="max-w-[18rem] font-marker text-xl leading-none">
              Built while shipping XODO chaos
            </span>
          </a>
          <p className="text-center font-marker text-lg leading-none">
            PAUN.UK / full-stack sketchbook / 2026
          </p>
        </footer>
      </div>
    </main>
  );
}
