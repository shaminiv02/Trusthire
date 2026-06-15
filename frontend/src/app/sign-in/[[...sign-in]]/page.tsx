import { SignIn } from "@/lib/clerk-shim";

export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4">
      <SignIn appearance={{
        elements: {
          rootBox: "mx-auto",
        }
      }} />
    </div>
  );
}
