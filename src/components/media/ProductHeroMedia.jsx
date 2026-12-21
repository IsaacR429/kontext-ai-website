import BackgroundMedia from "./BackgroundMedia.jsx";

const heroAssets = import.meta.glob(
  "../../assets/video/product-heroes/*.{mp4,webp}",
  { eager: true, query: "?url", import: "default" },
);

export default function ProductHeroMedia({ product, t }) {
  const base = "../../assets/video/product-heroes/";
  const name = product.id + "-hero";

  const videoSource = heroAssets[base + name + ".mp4"];
  const posterSource = heroAssets[base + name + ".webp"];

  return (
    <figure className="min-w-0 overflow-hidden rounded-[var(--bmc-radius-xl)] border border-[var(--bmc-border)] bg-[var(--bmc-dark)]">
      <BackgroundMedia
        videoSource={videoSource}
        posterSource={posterSource}
        playLabel={t("common:accessibility.playVideo")}
        pauseLabel={t("common:accessibility.pauseVideo")}
        className="aspect-video bg-[var(--bmc-dark)]"
      >
        {({ control }) => control ? (
          <div className="absolute inset-x-0 bottom-0 z-10 flex justify-end bg-gradient-to-t from-black/70 to-transparent px-3 pb-2">
            {control}
          </div>
        ) : null}
      </BackgroundMedia>

      <figcaption className="border-t border-white/10 px-4 py-3 text-xs text-white/70">
        {t("homepageMedia.illustration")}
      </figcaption>
    </figure>
  );
}
