import { HERO_SLIDES } from "@/data/company";

export default function HeroSlideshow({ activeSlide }) {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeSlide;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-[900ms] ease-out ${
              isActive ? "opacity-100 z-[1]" : "opacity-0 z-0"
            }`}
          >
            <img
              src={slide.src}
              alt={slide.alt}
              width={1600}
              height={900}
              loading="eager"
              fetchPriority={idx === 0 ? "high" : "auto"}
              className={`w-full h-full object-cover object-[70%_center] lg:object-center transition-transform duration-[4500ms] ease-out ${
                isActive ? "scale-[1.06]" : "scale-100"
              }`}
            />
          </div>
        );
      })}

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-tr from-[#091B2C]/80 via-[#091B2C]/25 to-transparent z-[2]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#091B2C]/85 via-[#091B2C]/35 to-transparent z-[2]"
      />
    </div>
  );
}
