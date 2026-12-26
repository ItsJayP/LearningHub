"use client";

import Image from "next/image";
import { LogOut } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export const UserMenu = () => {
  const { data: session } = useSession();
  const user = session?.user;

  if (!user) return null;

  const label = user.name || user.email || "Account";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Open user menu"
        className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-slate-200 text-sm font-medium text-slate-700"
      >
        {user.image ? (
          <Image src={user.image} alt="" fill sizes="32px" />
        ) : (
          label.charAt(0).toUpperCase()
        )}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>
          <p>{label}</p>
          {user.email && user.email !== label && (
            <p className="text-xs font-normal text-muted-foreground">
              {user.email}
            </p>
          )}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => signOut({ callbackUrl: "/" })}>
          <LogOut className="h-4 w-4 mr-2" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
