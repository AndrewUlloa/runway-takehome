import Image from "next/image";
import Link from "next/link";
import { shots } from "../sequence";

const cover = shots[0];

export default function Home() {
  return (
    <div className="mx-auto max-w-[104rem] p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
      <Link
        className="mt-5 block max-w-md overflow-hidden rounded-lg border border-line bg-panel hover:bg-hover"
        href="/timeline"
      >
        <div className="relative aspect-video bg-panel">
          <Image
            alt=""
            className="object-cover"
            fill
            loading="eager"
            sizes="(min-width: 448px) 448px, 100vw"
            src={cover.image}
            unoptimized
          />
        </div>
        <div className="flex items-center justify-between gap-3 p-4">
          <h2 className="text-sm font-semibold">Sample sequence</h2>
          <span className="text-xs font-medium text-accent">
            Open timeline →
          </span>
        </div>
      </Link>
    </div>
  );
}
