import Navbar from "@/components/layout/navbar";

const wideBackground =
  "md:bg-[linear-gradient(to_right,#20040a_max(0%,50%-576px),#58111a_50%,#60131b_min(72%,50%+253px),#450b13_min(100%,50%+576px))]";
const pageBackground = `bg-gradient-to-b from-[#28040a] from-20% to-[#3d0a10] to-70% ${wideBackground}`;
const navbarBackground = `bg-[#28040a] ${wideBackground}`;

const message =
  "Merry Christmas and a Prosperous New Year! Wishing you and your family warmth and happiness, and a year of prosperity and new beginnings. With warm regards, Team Catapult.";

export default function BestWishes() {
  return (
    <main className={`flex flex-col w-full min-h-screen ${pageBackground}`}>
      <Navbar className={navbarBackground} />

      <div className="min-h-svh flex flex-col items-center pt-20 before:flex-1 after:flex-[2]">
        <video
          className="w-full max-w-6xl max-h-[calc(100svh-5rem)] object-contain"
          autoPlay
          muted
          loop
          playsInline
          aria-label={message}
        >
          <source
            src="/assets/best-wishes-square.mp4"
            type="video/mp4"
            media="(max-width: 767px)"
          />
          <source src="/assets/best-wishes.mp4" type="video/mp4" />
          {message}
        </video>
      </div>
    </main>
  );
}
