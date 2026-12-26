/**
 * Route: /sign-in
 * Description: OAuth sign-in. First-time users get an account automatically, so there is no separate sign-up page.
 */

import { redirect } from "next/navigation";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { auth, authOptions } from "@/lib/auth";

import { OAuthButtons } from "./_components/oauth-buttons";

interface SignInPageProps {
  searchParams: { callbackUrl?: string; error?: string };
}

const SignInPage = async ({ searchParams }: SignInPageProps) => {
  const { userId } = await auth();

  if (userId) {
    return redirect("/dashboard");
  }

  const providers = authOptions.providers.map(({ id, name }) => ({ id, name }));

  return (
    <Card className="w-full max-w-sm mx-4">
      <CardHeader>
        <CardTitle className="text-center">Sign in to Learning Hub</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {searchParams.error && (
          <p role="alert" className="text-sm text-center text-red-600">
            Sign-in failed. Please try again.
          </p>
        )}
        {providers.length > 0 ? (
          <OAuthButtons
            providers={providers}
            callbackUrl={searchParams.callbackUrl || "/dashboard"}
          />
        ) : (
          <p className="text-sm text-center text-muted-foreground">
            No sign-in providers are configured.
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default SignInPage;
