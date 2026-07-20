'use client'
import { X } from "lucide-react";
import Link from "next/link"; 

export default function SearchFormReset() {
  const reset = () => {
    const form = document.querySelector(".search-form") as HTMLFormElement;
    if (form) form.reset();
  };

  return (
       <Link href="/" onClick={reset} className="search-btn text-white-100 flex items-center justify-center">
      <X className="size-5" />
    </Link>

  );
}
