"use client";

export function SmartlinkButton({
  href,
  children,
  className = "",
}: {
  href?: string | null;
  children: React.ReactNode;
  className?: string;
}) {
  if (!href) return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={
        className ||
        "inline-flex items-center justify-center rounded-full bg-[#FFC700] px-5 py-2.5 text-sm font-semibold text-gray-900 hover:bg-[#e6b400] transition"
      }
    >
      {children}
    </a>
  );
}
