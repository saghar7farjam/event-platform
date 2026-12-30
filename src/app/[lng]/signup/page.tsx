import { AuthScreen } from "@/features/auth/components/auth-screen";

export default async function SignupPage({
  params,
}: PageProps<"/[lng]/signup">) {
  const { lng } = await params;

  return <AuthScreen mode="signup" lng={lng} />;
}
