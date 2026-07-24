"use client";

import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return (
    <button onClick={() => signOut()}>
      <span className="max-sm:hidden text-red-300">Log Out</span>
      <LogOut className="size-6 sm:hidden text-red-300" />
    </button>
  );
}