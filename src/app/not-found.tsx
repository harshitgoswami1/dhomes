import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";

export default function NotFound() {
  return (
    <MainLayout>
      <div className="min-h-screen flex items-center justify-center bg-[#0d0d0d]">
        <div className="text-center px-6">
          <p className="font-display text-[120px] md:text-[180px] font-light text-white/[0.06] leading-none select-none">
            404
          </p>
          <h1 className="font-display text-3xl font-semibold text-white -mt-4 mb-4">
            Property Not Found
          </h1>
          <p className="text-white/50 mb-8 max-w-sm mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/"
              className="px-6 py-3 bg-[#c9a84c] text-white text-sm font-medium hover:bg-[#a8882a] transition-colors"
            >
              Go Home
            </Link>
            <Link
              href="/properties"
              className="px-6 py-3 border border-white/20 text-white text-sm font-medium hover:bg-white/10 transition-all"
            >
              Browse Properties
            </Link>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
