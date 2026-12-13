import { SignIn } from "@clerk/nextjs";
import { Suspense } from "react";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function SignInPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <Suspense>
        <SignIn />
      </Suspense>
    </div>
  );
}
