import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import { gallery } from "./data";
import { DeferredImage } from "./primitives";

const cinematicGallery = gallery.slice(0, 6);

type CinematicGalleryProps = {
  showHeading?: boolean;
  singleSlide?: boolean;
};

export function CinematicGallery({
  showHeading = true,
  singleSlide = false,
}: CinematicGalleryProps) {
  return (
    <section
      id="past-conferences"
      aria-label={showHeading ? "Last year's conference" : "Conference photos"}
      className="relative py-20 md:py-28"
    >
      {showHeading ? (
        <div className="mx-auto mb-10 flex w-[min(94vw,80rem)] items-end justify-between gap-6 px-1">
          <div>
            <p className="eyebrow">ICDF International Conference on Digital Forensic</p>
            <h2 className="mt-3 font-display text-[clamp(1.5rem,3vw,2.4rem)] leading-tight font-medium">
              Last year, in frames.
            </h2>
          </div>
          <p className="hidden max-w-xs text-sm leading-relaxed text-muted-foreground md:block">
            Two days. 500 attendees. Drag to explore the archive.
          </p>
        </div>
      ) : null}

      <div className={singleSlide ? "mx-auto w-[min(90vw,64rem)]" : undefined}>
        <Swiper
          modules={[Autoplay, FreeMode]}
          slidesPerView={singleSlide ? 1 : "auto"}
          spaceBetween={20}
          speed={singleSlide ? 700 : 300}
          loop={singleSlide}
          autoplay={
            singleSlide
              ? {
                  delay: 4000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
              : false
          }
          grabCursor
          freeMode={singleSlide ? false : { enabled: true, momentum: true, momentumRatio: 0.35 }}
          allowTouchMove
          className={singleSlide ? "!px-0" : "!px-[3vw]"}
        >
          {cinematicGallery.map((item, i) => (
            <SwiperSlide
              key={`${item.title}-${i}`}
              className={singleSlide ? "!w-full" : "!w-[78vw] sm:!w-[46vw] lg:!w-[32vw]"}
            >
              <figure
                className={`group relative overflow-hidden border border-border bg-background shadow-none ${
                  singleSlide ? "aspect-video rounded-2xl" : "aspect-[4/3] rounded-sm"
                }`}
              >
                <DeferredImage
                  src={item.src}
                  alt={`${item.title} — ${item.location}, ${item.year}`}
                  width={item.width}
                  height={item.height}
                  className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-luxe)] group-hover:scale-105"
                  draggable={false}
                />
              </figure>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
