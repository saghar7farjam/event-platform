import { getT } from "@/i18n/server";
import { Button } from "@/components/ui/button";

export default async function HomePage() {
  const { t } = await getT("landing");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-3xl font-bold">{t("title")}</h1>

      <p className="text-muted-foreground">{t("description")}</p>

      <Button>{t("cta")}</Button>
    </main>
  );
}
