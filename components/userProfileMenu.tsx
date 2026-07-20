import { auth, signIn } from "@/auth";
import Link from "next/link";
import LogoutButton from "./LogoutButton";

export default async function UserProfileMenu() {
  // Safe: This is isolated inside the Suspense boundary declared in Navbar
  const session = await auth();

  return (
    <div className="flex items-center gap-5 text-black">
      {session && session?.user ? (
        <>
          <Link href="/startup/create">
            <span>Create</span>
          </Link>
          
          <LogoutButton />

          <Link href={`/user/${session?.user?.id}`}>
            <span>{session?.user?.name}</span>
          </Link>
        </>
      ) : (
        <form
          action={async () => {
            "use server";
            await signIn("github");
          }}
        >
          <button type="submit">
            <span>Login</span>
          </button>
        </form>
      )}
    </div>
  );
}
