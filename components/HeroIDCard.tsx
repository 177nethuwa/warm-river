import { DoodleImage } from "@/components/DoodleImage";
import { DraggableSticker } from "@/components/DraggableSticker";
import { SketchCard } from "@/components/SketchCard";

const fields = [
  ["NAME", 'Stefan "Big Papi" Paun'],
  ["CLASS", "Developer Legendary"],
  ["LOCATION", "The Internet"],
  ["STATUS", "Building weird stuff"],
  ["XP LEVEL", "999 MAX"],
  ["BUG SURVIVAL RATE", "73%"],
  ["COFFEE RESISTANCE", "Critical"],
  ["FAVORITE LANGUAGE", "TypeScript"],
  ["MISSION", "Make the internet cooler"],
];

export function HeroIDCard() {
  return (
    <SketchCard
      id="home"
      rotate="-rotate-1"
      className="relative overflow-visible bg-[#fff2cb] p-4 md:p-6"
    >
      <DraggableSticker
        id="hero-crown"
        asset="crown"
        width={82}
        height={66}
        rotate={-8}
        className="absolute -top-8 right-10 z-10 hidden md:block"
      />
      <DraggableSticker
        id="hero-dyno"
        asset="dyno"
        width={118}
        height={118}
        rotate={3}
        className="absolute -right-14 top-16 hidden xl:block"
      />
      <DraggableSticker
        id="hero-heart"
        asset="heart"
        width={54}
        height={54}
        rotate={-8}
        className="absolute bottom-28 -right-6 hidden md:block"
      />

      <div className="grid gap-5 lg:grid-cols-[240px_1fr] 2xl:grid-cols-[280px_1fr]">
        <div className="relative">
          <DoodleImage
            asset="avatar"
            alt="Illustrated portrait of Stefan Paun"
            width={520}
            height={520}
            priority
            useNextImage
            rotate={-1}
            className="h-auto w-full"
          />
          <DoodleImage
            asset="100"
            alt=""
            width={62}
            height={44}
            rotate={-12}
            className="absolute left-2 top-2"
          />
        </div>

        <div className="relative">
          <div className="mb-3 flex flex-wrap items-start gap-3">
            <div>
              <h1 className="font-marker text-5xl leading-none text-crayon-red text-stroke md:text-6xl 2xl:text-7xl">
                PAUN.UK
              </h1>
              <p className="marker-strip mt-2 inline-block rotate-[-1deg] px-3 py-1 font-marker text-base uppercase sm:whitespace-nowrap md:text-xl 2xl:text-2xl">
                Full-Stack Chaos Engineer
              </p>
            </div>
            <DraggableSticker
              id="hero-smiley"
              asset="smiley"
              width={58}
              height={58}
              rotate={8}
              className="mt-2"
            />
          </div>

          <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-4 gap-y-2 text-lg leading-tight xl:text-xl 2xl:text-2xl">
            {fields.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="whitespace-nowrap font-marker text-crayon-blue">{label}:</dt>
                <dd
                  className={
                    label === "MISSION"
                      ? "font-marker text-crayon-green"
                      : label === "COFFEE RESISTANCE"
                        ? "font-marker text-crayon-red"
                        : "font-bold"
                  }
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-5 grid items-end gap-3 md:grid-cols-[1fr_auto]">
            <DoodleImage
              asset="barcode"
              alt=""
              width={805}
              height={28}
              className="h-auto max-h-8 w-full object-contain object-left"
            />
            <p className="rotate-1 font-marker text-xl uppercase md:text-2xl">
              License to ship chaos
            </p>
          </div>
        </div>
      </div>
    </SketchCard>
  );
}
