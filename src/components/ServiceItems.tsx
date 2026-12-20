import type { ServiceGroup } from "@/lib/content";
import { SERVICE_THEME } from "@/lib/serviceTheme";

/** Everything included in one service, as a divided grid. */
export default function ServiceItems({ group }: { group: ServiceGroup }) {
  const theme = SERVICE_THEME[group.accent];
  return (
    <div className="grid md:grid-cols-2">
      {group.items.map((item, index) => (
        <div
          key={item.name}
          className={`border-char/10 p-6 md:p-8 ${index > 0 ? "border-t" : ""} ${
            index === 1 ? "md:border-t-0" : ""
          } ${index % 2 === 1 ? "md:border-l" : ""}`}
        >
          <div className="flex items-start gap-4">
            <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${theme.line}`} />
            <div>
              <h3 className="font-display text-[16.5px] font-bold tracking-[-.3px] text-ink">
                {item.name}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{item.desc}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
