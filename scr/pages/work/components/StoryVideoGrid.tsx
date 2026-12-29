import type { StoryVideo } from '@/data/stories';

interface StoryVideoGridProps {
  videos: StoryVideo[];
  color: string;
}

export default function StoryVideoGrid({ videos, color }: StoryVideoGridProps) {
  if (videos.length === 0) return null;

  const gridClass = videos.length === 1 ? 'max-w-xs' : 'max-w-2xl sm:grid-cols-2';

  return (
    <div className={`grid grid-cols-1 ${gridClass} gap-4 md:gap-6`}>
      {videos.map((video) => (
        <figure key={video.id}>
          <div className="relative rounded-2xl overflow-hidden border border-white/[0.08] bg-white/[0.03] aspect-[9/16]">
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${video.id}`}
              title={video.label}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>
          <figcaption className="mt-3">
            <span className="flex items-center gap-2 text-white/85 text-sm font-semibold leading-snug">
              <i className="ri-play-circle-line text-base flex-shrink-0" style={{ color }}></i>
              {video.label}
            </span>
            {video.caption && (
              <span className="block text-white/40 text-xs md:text-[13px] leading-snug mt-1 pl-6">
                {video.caption}
              </span>
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}