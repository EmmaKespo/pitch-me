import "next-auth"
import "next-auth/jwt"

declare module "next-auth" {
  interface Session {
    id: string; // 👈 Tells page.tsx that session.id exists
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string; // 👈 Tells auth.ts that token.id exists
  }
}
