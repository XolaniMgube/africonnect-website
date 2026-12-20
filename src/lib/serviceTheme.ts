/** Keeps "E-commerce" on one line in large headings (invisible word joiner). */
export const unbroken = (name: string) => name.replace("-", "-\u2060");

// One colour per service, used wherever the services are shown.
export const SERVICE_THEME = {
  lime: {
    icon: "bg-lime text-ink",
    number: "text-lime-2",
    line: "bg-lime-2",
    soft: "bg-[#eef6dd]",
  },
  orange: {
    icon: "bg-[#f0a35b] text-ink",
    number: "text-[#d77c31]",
    line: "bg-[#f0a35b]",
    soft: "bg-[#fff1df]",
  },
  brand: {
    icon: "bg-brand text-white",
    number: "text-brand",
    line: "bg-brand",
    soft: "bg-[#e6f1fb]",
  },
  char: {
    icon: "bg-[#ece8ff] text-[#6555a3]",
    number: "text-[#6555a3]",
    line: "bg-[#9d8cff]",
    soft: "bg-[#f0edff]",
  },
} as const;
