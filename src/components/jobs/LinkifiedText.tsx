/** Turn plain text with URLs/emails into clickable words (no raw link dump). */
export function LinkifiedText({ text }: { text: string }) {
  if (!text) return null;

  const parts = text.split(
    /(https?:\/\/[^\s]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g
  );

  function linkLabel(url: string) {
    try {
      const u = new URL(url);
      const host = u.hostname.replace(/^www\./, "");
      if (host.includes("ajira.go.tz")) return "Open Ajira Portal";
      if (host.includes("mitihani")) return "Source page (Mitihani)";
      if (host.includes("nectapastpaper")) return "Source page (Necta)";
      if (/\.pdf$/i.test(u.pathname)) return `Download form (${host})`;
      return `Apply on ${host}`;
    } catch {
      return "Open application link";
    }
  }

  return (
    <div className="whitespace-pre-wrap text-gray-800 dark:text-gray-200 leading-relaxed">
      {parts.map((part, i) => {
        if (/^https?:\/\//i.test(part)) {
          return (
            <a
              key={i}
              href={part}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex font-semibold text-[#00A651] underline underline-offset-2 hover:text-[#008C44]"
            >
              {linkLabel(part)}
            </a>
          );
        }
        if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(part)) {
          return (
            <a
              key={i}
              href={`mailto:${part}?subject=Job%20Application`}
              className="font-semibold text-[#00A651] underline underline-offset-2 hover:text-[#008C44]"
            >
              {part}
            </a>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </div>
  );
}
