import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function InitialRouteFallback() {
  const { language } = useParams();

  const { t } = useTranslation("common", {
    lng: language === "en" ? "en" : "fr",
  });

  return (
    <div className="grid min-h-screen place-items-center bg-white">
      <div className="flex flex-col items-center gap-5">
        <div
          role="progressbar"
          aria-label={t("brand.name")}
          className="
            h-9 w-9 rounded-full border-2
            border-[var(--bmc-border)]
            border-t-[var(--bmc-blue)]
            motion-safe:animate-spin
          "
        />
        <p className="text-sm font-medium text-[var(--bmc-muted)]">
          {t("brand.name")}
        </p>
      </div>
    </div>
  );
}
