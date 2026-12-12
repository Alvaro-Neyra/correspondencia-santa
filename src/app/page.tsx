import { BannerHeaderSanta } from "@/components/BannerHeaderSanta";
import { CorrespondenciaWorkspace } from "@/components/CorrespondenciaWorkspace";
import { FooterNavideno } from "@/components/FooterNavideno";
import { NieveFondo } from "@/components/NieveFondo";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <NieveFondo />

      <div className="relative z-10 flex min-h-screen flex-col">
        <BannerHeaderSanta />

        <main
          id="zona-cartas"
          className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8"
        >
          <CorrespondenciaWorkspace />
        </main>

        <FooterNavideno />
      </div>
    </div>
  );
}
