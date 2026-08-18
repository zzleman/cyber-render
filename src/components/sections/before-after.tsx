import { getTranslations } from "next-intl/server";
import { BeforeAfterBoard } from "@/components/sections/before-after-board";

export async function BeforeAfter() {
  const t = await getTranslations("beforeAfter");

  return (
    <BeforeAfterBoard
      copy={{
        eyebrow: t("eyebrow"),
        title: t("title"),
        subtitle: t("subtitle"),
        yourPc: t("yourPc"),
        cyberRender: t("cyberRender"),
        pendingNote: t("pendingNote"),
      }}
    />
  );
}
