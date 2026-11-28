import Image from "next/image";
import { shots } from "../../sequence";

export default function Media() {
  return (
    <div className="mx-auto max-w-[104rem] p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl font-semibold tracking-tight">Assets</h1>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shots.map((shot) => (
          <li
            className="overflow-hidden rounded-lg border border-line bg-panel"
            key={shot.id}
          >
            <div className="relative aspect-video">
              <Image
                alt=""
                className="object-cover"
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                src={shot.image}
                unoptimized
              />
            </div>
            <p className="p-3 text-sm font-medium">{shot.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
