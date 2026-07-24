import NextAuth from "next-auth"
import GitHub from "next-auth/providers/github"
import { client } from "./sanity/lib/client"
import { AUTHOR_BY_GITHUB_ID_QUERY } from "./sanity/lib/queries"
import { writeClient } from "./sanity/lib/write-client";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [GitHub],
  callbacks: {
    async signIn({ user, profile }) {
      const id = profile?.id;
      const login = profile?.login || user?.name;
      const bio = profile?.bio;
      const name = user?.name || profile?.login || "Anonymous Developer";
      const email = user?.email;
      const image = user?.image;
      
      try {
        const existingUser = await client
          .withConfig({ useCdn: false })
          .fetch(AUTHOR_BY_GITHUB_ID_QUERY, { id });
          
        if (!existingUser) {
          await writeClient.create({
            _type: 'author',
            id: id,
            name: name,
            username: login,
            email: email,
            image: image,
            bio: bio || ""
          });
        }
      } catch (error) {
        console.error("Error saving user to Sanity:", error);
        return false; 
      }
      return true; 
    },

    async jwt({ token, account, profile }) {
      if (account && profile) {
        try {
          const user = await client
            .withConfig({ useCdn: false })
            .fetch(AUTHOR_BY_GITHUB_ID_QUERY, { id: profile?.id });
            
          /* 
            SANITY IS SLOW ON FIRST SIGN IN! IF USER IS NEW, 
            THE FETCH ABOVE RETURNS NULL. WE MUST ADD A FALLBACK TO 
            ASSIGN THE RAW SANITY ID FROM THE MANUALLY LOOKED UP OR 
            CREATED RECORD OR ASSIGN A CUSTOM PROPERTY.
          */
          if (user) {
             token.id = user._id;
          } else {
             // FALLBACK: IF TARGET USER IS NOT INDEXED YET, GENERATE THEIR EXPECTED SANITY DOCUMENT ID
             // THIS ENSURES NEW SIGN-INS HAVE A TOKEN ID ASSIGNED IMMEDIATELY
             token.id = `author-${profile.id}`;
          }
            
        } catch (error) {
          console.error("Error fetching user in JWT callback:", error);
        }
      }
      return token;
    },

    async session({ session, token }) {
      Object.assign(session, { id: token.id });
      return session;
    }
  },
});

