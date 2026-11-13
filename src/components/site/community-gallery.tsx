import Image from "next/image";

/**
 * Photo gallery showing community events in a masonry-style grid:
 * one tall photo column, a highlighted event card, and a wide photo.
 */
export function CommunityGallery() {
  return (
    <section id="community" className="bg-[#faf8f4] w-full">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-xl">
          <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase">
            From the community
          </p>
          <h2 className="text-accent-slate font-serif mt-3 text-4xl leading-tight font-semibold sm:text-5xl">
            This is what <span className="text-brand italic">together</span>{" "}
            looks like.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3">
          {/* Tall photo, column 1 */}
          <div className="relative row-span-2 min-h-64 overflow-hidden rounded-sm md:min-h-[26rem]">
            <Image
              src="/community-dinner.jpg"
              alt="Neighbors sharing a meal at a community dinner"
              fill
              className="object-cover"
            />
          </div>

          {/* Highlighted event photo with floating label */}
          <div className="relative min-h-64 overflow-hidden rounded-sm">
            <Image
              src="/hands-huddle.jpg"
              alt="Volunteers stacking hands at Eastside Garden Day"
              fill
              className="object-cover"
            />
            <div className="bg-white/85 absolute right-3 bottom-3 left-3 rounded-sm p-3 backdrop-blur-sm">
              <p className="text-accent-slate font-serif text-sm font-semibold">
                Eastside Garden Day
              </p>
              <p className="text-muted-foreground text-xs">
                Every Saturday &middot; open to all
              </p>
            </div>
          </div>

          {/* Small photo, column 3 */}
          <div className="relative min-h-64 overflow-hidden rounded-sm">
            <Image
              src="/kids-group.jpg"
              alt="Kids smiling together at a neighborhood gathering"
              fill
              className="object-cover"
            />
          </div>

          {/* Wide photo spanning columns 2 and 3 */}
          <div className="relative col-span-2 min-h-44 overflow-hidden rounded-sm">
            <Image
              src="/community-children.jpg"
              alt="A large group of children after a day out together"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
