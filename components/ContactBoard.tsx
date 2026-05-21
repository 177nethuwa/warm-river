import { DoodleImage } from "@/components/DoodleImage";
import { SketchCard } from "@/components/SketchCard";
import { type AssetKey } from "@/lib/assets";

const links: Array<{
  label: string;
  href: string;
  icon?: AssetKey;
  mark?: string;
  external?: boolean;
}> = [
  { label: "hello@paun.uk", href: "mailto:hello@paun.uk", icon: "mail" },
  {
    label: "github.com/sapaunn",
    href: "https://github.com/sapaunn",
    icon: "github",
    external: true,
  },
  {
    label: "discord.gg/chaos",
    href: "https://discord.gg/chaos",
    icon: "discord",
    external: true,
  },
  {
    label: "t.me/sapaunn",
    href: "https://t.me/sapaunn",
    icon: "telegram",
    external: true,
  },
];

export function ContactBoard() {
  return (
    <SketchCard
      id="contact"
      rotate="rotate-1"
      className="relative bg-[#f9e6d0] p-5"
    >
      <DoodleImage
        asset="dmMe"
        alt=""
        width={126}
        height={78}
        rotate={-8}
        className="absolute -bottom-10 right-8 hidden md:block"
      />
      <DoodleImage
        asset="pinkArrow"
        alt=""
        width={82}
        height={62}
        rotate={-14}
        className="absolute -right-8 bottom-16 hidden md:block"
        style={{ filter: "hue-rotate(25deg) saturate(1.25)" }}
      />
      <h2 className="mb-4 font-marker text-4xl leading-none">Let&apos;s Connect</h2>
      <DoodleImage
        asset="purpleDash"
        alt=""
        width={150}
        height={28}
        className="-mt-2 mb-3 h-6 w-36 object-fill"
        style={{ filter: "hue-rotate(95deg) saturate(1.35)" }}
      />
      <div className="space-y-3">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="flex min-w-0 items-center gap-3 text-[clamp(1.15rem,2.4vw,1.5rem)] font-bold leading-none transition-transform hover:translate-x-1"
            target={link.external ? "_blank" : undefined}
            rel={link.external ? "noreferrer" : undefined}
          >
            <span className="grid h-11 w-11 place-items-center">
              {link.icon ? (
                <DoodleImage
                  asset={link.icon}
                  alt=""
                  width={42}
                  height={42}
                  className="h-10 w-10 object-contain"
                />
              ) : (
                <span className="grid h-10 w-10 place-items-center border-[3px] border-black bg-white font-marker text-base shadow-sketch-sm">
                  {link.mark}
                </span>
              )}
            </span>
            <span className="min-w-0 break-all">{link.label}</span>
          </a>
        ))}
      </div>
    </SketchCard>
  );
}
