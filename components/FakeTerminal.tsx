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
      <div className="mb-3 flex gap-2">
        <span className="h-4 w-4 rounded-full bg-crayon-red" />
        <span className="h-4 w-4 rounded-full bg-crayon-yellow" />
        <span className="h-4 w-4 rounded-full bg-crayon-green" />
      </div>
      <pre className="whitespace-pre-wrap font-mono text-sm leading-7 md:text-base">
        {lines.join("\n")}
      </pre>
    </section>
  );
}
