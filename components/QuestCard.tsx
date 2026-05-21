import { DoodleImage } from "@/components/DoodleImage";
import { type AssetKey } from "@/lib/assets";

type QuestCardProps = {
  title: string;
  body: string;
  cta: string;
  hue: number;
  icon: AssetKey;
  rotate: string;
};

export function QuestCard({
  title,
  body,
  cta,
  hue,
  icon,
  rotate,
}: QuestCardProps) {
  return (
    <article
      className={`relative h-[330px] overflow-visible ${rotate} transition-transform hover:rotate-0 hover:scale-[1.02]`}
    >
      <DoodleImage
        asset="cardVariation"
        alt=""
        width={360}
        height={460}
        rotate={0}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-fill opacity-95"
        style={{ filter: `hue-rotate(${hue}deg) saturate(1.18)` }}
      />
      <DoodleImage
        asset="pin"
        alt=""
        width={42}
        height={42}
        rotate={hue > 100 ? 12 : -8}
        className="absolute left-[calc(50%-22px)] top-1 z-20 h-11 w-11 object-contain"
        style={{ filter: `hue-rotate(${hue + 40}deg) saturate(1.5)` }}
      />
      <div className="absolute bottom-[12%] left-[14%] right-[14%] top-[14%] z-10 flex flex-col">
        <h3 className="min-h-[3rem] text-center font-marker text-[clamp(0.92rem,1.25vw,1.25rem)] leading-[0.96] break-words">
          {title}
        </h3>
        <DoodleImage
          asset={icon}
          alt=""
          width={70}
          height={70}
          rotate={title === "Flarum Marketplace" ? 4 : -4}
          className="mx-auto my-2 h-[48px] w-[48px] object-contain"
        />
        <p className="min-h-[5.3rem] text-[clamp(0.78rem,0.95vw,0.98rem)] font-bold uppercase leading-[1.02] break-words">
          {body}
        </p>
        <a
          href="#contact"
          className="mt-auto inline-block w-fit max-w-full rotate-[-1deg] break-words border-[3px] border-black bg-crayon-yellow px-2.5 py-1 font-marker text-[clamp(0.72rem,0.86vw,0.9rem)] leading-none shadow-sketch-sm transition-transform hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
        >
          {cta}
        </a>
      </div>
    </article>
  );
}
