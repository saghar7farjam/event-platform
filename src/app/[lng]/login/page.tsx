import { AuthScreen } from "@/features/auth/components/auth-screen";

export default async function LoginPage({ params }: PageProps<"/[lng]/login">) {
  const { lng } = await params;

  return <AuthScreen mode="login" lng={lng} />;
}
