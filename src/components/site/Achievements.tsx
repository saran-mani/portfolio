import { achievements } from "@/content/resume";
import { Section } from "./Section";

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements" api="achievements" lede="Awards and certifications.">
      <ul className="border-t">
        {achievements.map((entry) => (
          <li key={entry.title} className="grid gap-2 border-b py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
            <span className="pt-1 font-mono text-xs text-signal-ink">{entry.kind}</span>
            <div>
              <h3 className="text-lg font-medium tracking-tight">{entry.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{entry.issuer}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
