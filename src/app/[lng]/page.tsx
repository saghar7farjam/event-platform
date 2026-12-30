import { getT } from "@/i18n/server";

import { AuthButton } from "@/features/auth";

export default async function HomePage() {
  const { t } = await getT("landing");

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-3xl font-bold">{t("title")}</h1>

      <p className="text-muted-foreground">{t("description")}</p>

      <div className="flex items-center gap-3">
        <AuthButton
          mode="login"
          className="rounded-full bg-teal-900 px-5 text-white hover:bg-teal-800"
        />

        <AuthButton
          mode="signup"
          className="rounded-full bg-teal-900 px-5 text-white hover:bg-teal-800"
        />
      </div>
    </main>
  );
}
