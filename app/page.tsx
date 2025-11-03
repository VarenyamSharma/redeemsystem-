import Link from "next/link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import SignIn from "@/components/ui/login-signup-demo";
import AuthStatus from "@/components/ui/auth-status";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="w-full border-b border-border">
        <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-3">
          <h1 className="text-lg font-semibold">Redeem System</h1>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <AuthStatus />
          </div>
        </div>
      </header>

      <main className="flex min-h-[calc(100vh-56px)] items-center justify-center px-6">
        <div className="w-full max-w-md">
          <SignIn />

          {/* <div className="mt-4 rounded-md bg-muted p-3 text-sm text-muted-foreground">
            <strong className="block mb-1">Demo Credentials:</strong>
            <div>Admin: <span className="font-medium">admin@demo.com</span> / <span className="font-medium">Admin@123</span></div>
            <div>User: <span className="font-medium">user@demo.com</span> / <span className="font-medium">User@123</span></div>
          </div> */}
        </div>
      </main>
    </div>
  );
}
