import { getTranslations } from "next-intl/server";
import { BeforeAfterBoard } from "@/components/sections/before-after-board";

export async function BeforeAfter() {
  const t = await getTranslations("beforeAfter");
  const tc = await getTranslations("calculator");

  return (
    <BeforeAfterBoard
      copy={{
        eyebrow: t("eyebrow"),
        title: t("title"),
        subtitle: t("subtitle"),
        yourPc: t("yourPc"),
        cyberRender: t("cyberRender"),
        howTo: t("howTo"),
        resultHint: t("resultHint"),
        pendingNote: t("pendingNote"),
        cta: t("cta"),
        minutesPerFrame: tc("minutesPerFrame"),
        frames: tc("frames"),
        yourCpu: tc("yourCpu"),
        days: tc("days"),
        hours: tc("hours"),
        minutes: tc("minutes"),
        speedup: tc("speedup", { times: "{times}" }),
        disclaimer: tc("disclaimer"),
      }}
    />
  );
}
