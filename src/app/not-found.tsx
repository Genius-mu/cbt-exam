import Link from "next/link";
import TopBar from "@/components/TopBar";

export default function NotFound() {
  return (
    <div className="cover flex flex-1 flex-col">
      <TopBar />
      <main className="m-auto w-full max-w-2xl px-5 py-20">
        <h1 className="font-display text-5xl font-bold">There&apos;s no course here</h1>
        <p className="mt-4 text-xl">The link may be wrong, or the course hasn&apos;t been added yet.</p>
        <Link href="/" className="btn btn-pop mt-9">
          See all courses
        </Link>
      </main>
    </div>
  );
}
