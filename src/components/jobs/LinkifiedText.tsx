/** Turn plain text with URLs/emails into clickable words (no raw link dump). */
export function LinkifiedText({ text }: { text: string }) {
  if (!text) return null;

  // Split keeping URLs and emails
  const parts = text.split(
    /(https?:\/\/[^\s]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g
  );

  return (
    <div className="whitespace-pre-wrap text-gray-800 dark:text-gray-200 leading-relaxed">
      {parts.map((part, i) => {
        if (/^https?:\/\//i.test(part)) {
          const label = part.includes("ajira.go.tz")
            ? "Open Ajira Portal"
            : part.includes("mitihani")
              ? "View on Mitihani Careers"
              : part.includes("nectapastpapers")
                ? "View on Necta Jobs"
                : part.includes("careers") || part.includes("career")
                  ? "Open careers page"
                  : "Open application page";
          return (
            <a
              key={i}
              href={part}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#00A651] underline underline-offset-2 hover:text-[#008C44]"
            >
              {label}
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
