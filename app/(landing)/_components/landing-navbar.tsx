"use client";

import Image from "next/image"
import Link from "next/link"
import { useSession } from "next-auth/react";
import { Montserrat } from "next/font/google";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const font = Montserrat({ weight: '600', subsets: ['latin'] });

export const LandingNavbar = () => {
  const { status } = useSession();
  const isSignedIn = status === "authenticated";

  return (
    <nav className="p-4 bg-transparent flex items-center justify-between">
      <Link href="/" className="flex items-center">
        <div className="relative h-8 w-8 mr-4">
          <Image fill alt="Logo" src="/logo.png" />
        </div>
        <h1 className={cn("text-2xl font-bold text-[#2C2D2E]", font.className)}>
          Learning Hub
        </h1>
      </Link>
      <div className="flex items-center gap-x-2">
        <Link href={isSignedIn ? "/dashboard" : "/sign-in"}>
          <Button variant="default" className="rounded-lg">
            Get Started
          </Button>
        </Link>
      </div>
    </nav>
  )
}