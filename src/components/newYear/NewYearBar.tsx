"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Slim New Year strip on top of every page (not on the New Year page itself).
const NewYearBar = () => {
  const pathname = usePathname();
  if (pathname === "/new-year-2027" || pathname === "/thank-you") return null;
  return (
    <aside className="bg-secondary px-4 py-2.5 text-center text-white" aria-label="New Year stay">
      <Link className="text-sm md:text-base font-semibold" href="/new-year-2027">
        New Year 2027 in Jim Corbett · 30 Dec – 1 Jan{" "}
        <span className="underline underline-offset-4 whitespace-nowrap">See the programme</span>
      </Link>
    </aside>
  );
};

export default NewYearBar;
