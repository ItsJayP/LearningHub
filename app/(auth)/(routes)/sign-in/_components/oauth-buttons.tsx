"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { FaGithub } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";

import { Button } from "@/components/ui/button";

const icons: Record<string, React.ElementType> = {
  google: FcGoogle,
  github: FaGithub,
};

interface OAuthButtonsProps {
  providers: { id: string; name: string }[];
  callbackUrl: string;
}

export const OAuthButtons = ({ providers, callbackUrl }: OAuthButtonsProps) => {
  const [isLoading, setIsLoading] = useState(false);

  const onClick = async (id: string) => {
    setIsLoading(true);
    try {
      await signIn(id, { callbackUrl });
    } catch {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      {providers.map(({ id, name }) => {
        const Icon = icons[id];
        return (
          <Button
            key={id}
            variant="outline"
            className="w-full"
            disabled={isLoading}
            onClick={() => onClick(id)}
          >
            {Icon && <Icon className="h-5 w-5 mr-2" />}
            Continue with {name}
          </Button>
        );
      })}
    </div>
  );
};
