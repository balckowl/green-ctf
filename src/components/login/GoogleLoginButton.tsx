"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "../ui/button";
import { Loader2 } from "lucide-react";

export function GoogleLoginButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (loading) return;
    setLoading(true);

    await authClient.signIn.social(
      {
        provider: "google",
        callbackURL: "/tag/web",
      },
      {
        onSuccess: () => {
          router.push("/");
        },
        onError: ({ error }) => {
          console.error("Google login failed:", error);
        },
        onSettled: () => {
          setLoading(false);
        },
      },
    );
  };

  return (
    <Button
      type="button"
      onClick={handleClick}
      disabled={loading}
    >
      {loading && <Loader2 className="animate-spin"/>}
      <span>ログイン</span>
    </Button>
  );
}
