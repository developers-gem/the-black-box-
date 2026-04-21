import Link from "next/link";

type Props = {
  title: string;
  image: string;
  views: string;
  index: number; // ✅ REQUIRED
};

export default function ShortCard({ title, image, views, index }: Props) {
  return (
    <Link href={`/shorts/${index}`}>
      <div className="w-[160px] flex-shrink-0 cursor-pointer">

        <div className="relative rounded-xl overflow-hidden">
          <video
            src={image}
            className="w-full h-[280px] object-cover"
            muted
          />
        </div>

        <div className="mt-2 px-1">
          <p className="text-sm line-clamp-2">{title}</p>
          <p className="text-xs text-gray-400">{views}</p>
        </div>

      </div>
    </Link>
  );
}