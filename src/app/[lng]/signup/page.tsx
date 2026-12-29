import { getT } from "@/i18n/server";

import { AuthForm } from "@/features/auth/components/auth-form";

export default async function SignupPage({
  params,
}: PageProps<"/[lng]/signup">) {
  const { lng } = await params;

  const { t } = await getT("auth", { lng });

  return (
    <main className="grid min-h-dvh place-items-center p-5">
      <section className="w-full max-w-sm space-y-6 rounded-xl border p-6">
        <h1 className="text-2xl font-bold">{t("signup")}</h1>

        <AuthForm mode="signup" />
      </section>
    </main>
  );
}
