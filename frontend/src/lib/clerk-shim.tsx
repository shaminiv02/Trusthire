"use client";
import React from "react";
import { useRouter } from "next/navigation";
import {
  ClerkProvider as RealClerkProvider,
  SignInButton as RealSignInButton,
  SignUpButton as RealSignUpButton,
  UserButton as RealUserButton,
  SignedIn as RealSignedIn,
  SignedOut as RealSignedOut,
  SignIn as RealSignIn,
  SignUp as RealSignUp,
  useAuth as realUseAuth,
} from "@clerk/nextjs";

const PUB_KEY = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || "";
const hasValidKey = !!PUB_KEY && !PUB_KEY.includes("your_clerk") && !PUB_KEY.endsWith("...");

export function ClerkProvider(props: any) {
  if (!hasValidKey) return <>{props.children}</>;
  return <RealClerkProvider {...props} />;
}

export const UserButton = (props: any) => {
  if (!hasValidKey) return null;
  return <RealUserButton {...props} />;
};

export const SignInButton = ({ children, ...props }: any) => {
  const router = useRouter();
  
  if (!hasValidKey) {
    return (
      <div 
        onClick={() => router.push("/sign-in")} 
        className="inline-block cursor-pointer"
        role="button"
        tabIndex={0}
      >
        {children}
      </div>
    );
  }
  
  return <RealSignInButton {...props}>{children}</RealSignInButton>;
};

export const SignUpButton = ({ children, ...props }: any) => {
  const router = useRouter();
  
  if (!hasValidKey) {
    return (
      <div 
        onClick={() => router.push("/sign-up")} 
        className="inline-block cursor-pointer"
        role="button"
        tabIndex={0}
      >
        {children}
      </div>
    );
  }
  
  return <RealSignUpButton {...props}>{children}</RealSignUpButton>;
};

export const SignedIn = ({ children }: { children: React.ReactNode }) => {
  if (!hasValidKey) return null;
  const { isSignedIn } = realUseAuth();
  if (!isSignedIn) return null;
  return <>{children}</>;
};

export const SignedOut = ({ children }: { children: React.ReactNode }) => {
  if (!hasValidKey) return <>{children}</>;
  const { isSignedIn } = realUseAuth();
  if (isSignedIn) return null;
  return <>{children}</>;
};

export function useAuth() {
  if (!hasValidKey) {
    return {
      userId: null,
      getToken: async () => undefined,
      isSignedIn: false,
    } as any;
  }
  return realUseAuth();
}

export const SignIn = (props: any) => {
  if (!hasValidKey) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-4">Clerk Key Required</h2>
        <p className="text-slate-400 mb-6">
          To enable authentication, please add your Clerk Publishable Key to <code className="bg-slate-800 px-1.5 py-0.5 rounded text-sky-400">.env.local</code>.
        </p>
        <div className="text-xs text-slate-500 bg-slate-950 p-4 rounded-lg text-left overflow-x-auto">
          NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
        </div>
      </div>
    );
  }
  return <RealSignIn {...props} />;
};

export const SignUp = (props: any) => {
  if (!hasValidKey) {
    return (
      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-4">Clerk Key Required</h2>
        <p className="text-slate-400 mb-6">
          To enable authentication, please add your Clerk Publishable Key to <code className="bg-slate-800 px-1.5 py-0.5 rounded text-sky-400">.env.local</code>.
        </p>
        <div className="text-xs text-slate-500 bg-slate-950 p-4 rounded-lg text-left overflow-x-auto">
          NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
        </div>
      </div>
    );
  }
  return <RealSignUp {...props} />;
};

export default null;

