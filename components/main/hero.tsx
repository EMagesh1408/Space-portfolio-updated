import { HeroContent } from "@/components/sub/hero-content";
import { BackgroundVideo } from "@/components/sub/background-video";

export const Hero = () => {
  return (
    <div className="relative flex flex-col h-full w-full">
      <BackgroundVideo
        src="/videos/blackhole.webm"
        className="rotate-180 absolute top-[-340px] left-0 w-full h-full object-cover -z-20"
      />

      <HeroContent />
    </div>
  );
};
