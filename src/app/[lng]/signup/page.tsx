import { getT } from "@/i18n/server";

export default async function SignupPage({
  params,
}: PageProps<"/[lng]/signup">) {
  const { lng } = await params;

  const { t } = await getT("common", { lng });

  return (
    <main className="grid min-h-dvh place-items-center">
      <h1 className="text-2xl font-bold">{t("actions.signup")}</h1>
    </main>
  );
}
