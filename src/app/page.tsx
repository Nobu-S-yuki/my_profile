export default function Home() {
  const skills = [
    {
      category: "Frontend Development",
      years: 1,
      items: ["HTML / CSS", "JavaScript / TypeScript", "React / Next.js"],
    },
    {
      category: "Barista",
      years: 8,
      items: ["Espresso", "Latte Art", "Coffee Brewing"],
    },
  ];

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col items-center justify-center px-6 py-20">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="w-24 h-24 rounded-full bg-neutral-700 mx-auto mb-6 flex items-center justify-center text-4xl font-bold text-neutral-300">
          N
        </div>
        <h1 className="text-5xl font-bold tracking-tight mb-4">Hi, I&apos;m Nobu</h1>
        <p className="text-neutral-400 text-lg max-w-md mx-auto">
          Frontend developer with a barista background — crafting clean UI and great coffee.
        </p>
      </section>

      {/* Skills */}
      <section className="w-full max-w-2xl">
        <h2 className="text-2xl font-semibold mb-8 text-center">Skills</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {skills.map((skill) => (
            <div
              key={skill.category}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-lg">{skill.category}</h3>
                <span className="text-sm text-neutral-400 bg-neutral-800 px-3 py-1 rounded-full">
                  {skill.years}yr{skill.years > 1 ? "s" : ""}
                </span>
              </div>
              <ul className="space-y-2">
                {skill.items.map((item) => (
                  <li key={item} className="text-neutral-400 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-500 inline-block" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
