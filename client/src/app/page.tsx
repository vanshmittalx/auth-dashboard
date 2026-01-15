import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <div className="text-center space-y-6 max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          Manage your tasks with ease
        </h1>
        <p className="text-lg text-gray-600">
          A scalable web application with secure authentication and a powerful dashboard to keep you organized.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/login">
            <Button size="lg">Get Started</Button>
          </Link>
          <Link href="/register">
            <Button variant="outline" size="lg">Create Account</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
