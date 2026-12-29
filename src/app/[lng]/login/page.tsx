import { getT } from "@/i18n/server";

import { AuthForm } from "@/features/auth/components/auth-form";

export default async function LoginPage({ params }: PageProps<"/[lng]/login">) {
  const { lng } = await params;

  const { t } = await getT("auth", { lng });

  return (
    <main className="grid min-h-dvh place-items-center p-5">
      <section className="w-full max-w-sm space-y-6 rounded-xl border p-6">
        <h1 className="text-2xl font-bold">{t("login")}</h1>

        <AuthForm mode="login" />
      </section>
    </main>
  );
}
