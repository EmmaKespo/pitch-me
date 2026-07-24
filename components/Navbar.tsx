import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import UserProfileMenu from "./userProfileMenu";

export default function Navbar() {
  return (
    <header className="px-5 py-3 shadow-sm bg-white font-work-sans">
      <nav className="flex justify-between items-center">
        <Link href="/">
          <Image src="/logo.png" alt="logo" width={144} height={30} priority />
        </Link>
        
        {/* 
          Wrap ONLY the dynamic login/logout buttons in a Suspense boundary.
          This lets Next.js render the logo instantly while it checks the session status.
        */}
        <Suspense fallback={<div className="h-8 w-24 bg-gray-100 animate-pulse rounded" />}>
          <UserProfileMenu />
        </Suspense>
      </nav>
    </header>
  );
}
