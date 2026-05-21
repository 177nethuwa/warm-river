import { DoodleImage } from "@/components/DoodleImage";

const lines = [
  "$ npm install happiness",
  "added 1 package in 0.01s",
  "$ sudo fix-my-life",
  "permission denied",
  "$ cat motivation.txt",
  "lol nope",
  "$ deploy chaos",
  "DEPLOYED OK",
];

export function FakeTerminal() {
  return (
    <section className="sketch-border rotate-1 bg-black p-4 text-[#76ff7a] shadow-sketch">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <DoodleImage
            asset="close"
            alt=""
            width={18}
            height={18}
            className="h-4 w-4 object-contain"
          />
          <DoodleImage
            asset="minimize"
            alt=""
            width={18}
            height={18}
            className="h-4 w-4 object-contain"
          />
          <DoodleImage
            asset="maximize"
            alt=""
            width={18}
            height={18}
            className="h-4 w-4 object-contain"
          />
        </div>
        <span className="font-marker text-xs text-white/60">chaos.sh</span>
      </div>
      <pre className="whitespace-pre-wrap font-mono text-sm leading-7 md:text-base">
        {lines.join("\n")}
      </pre>
    </section>
  );
}
