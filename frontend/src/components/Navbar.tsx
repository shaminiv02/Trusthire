"use strict";

import Link from "next/link";
import { UserButton, SignInButton, SignUpButton, SignedIn, SignedOut } from "@/lib/clerk-shim";
import { Button } from "@/components/ui/button";
import { Briefcase } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 z-50 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500 shadow-lg shadow-sky-500/20">
            <Briefcase className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">TrustHire <span className="text-sky-400">AI</span></span>
        </Link>

        <div className="hidden md:flex md:items-center md:gap-8">
          <Link href="#features" className="text-sm font-medium text-slate-400 transition-colors hover:text-white">Features</Link>
          <Link href="#solutions" className="text-sm font-medium text-slate-400 transition-colors hover:text-white">Solutions</Link>
          <Link href="#pricing" className="text-sm font-medium text-slate-400 transition-colors hover:text-white">Pricing</Link>
        </div>

        <div className="flex items-center gap-4">
          <SignedOut>
            <SignInButton mode="modal">
              <Button variant="ghost" className="text-slate-400 hover:text-white hover:bg-slate-800">Log in</Button>
            </SignInButton>
            <SignUpButton mode="modal">
              <Button className="bg-sky-500 hover:bg-sky-600 shadow-lg shadow-sky-500/20">Get Started</Button>
            </SignUpButton>
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard">
               <Button variant="ghost" className="text-slate-400 hover:text-white hover:bg-slate-800">Dashboard</Button>
            </Link>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>
      </div>
    </nav>
  );
}
