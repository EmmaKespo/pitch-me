* startup list fecth from sanity.io  
* start up can be searchrd by title or creator name in real time using next form func
which automatically manage the url state and allow form submission while responding to human event   
* date publish -- thunbnail -- more about author -- pitch details -- number of times each post is viewed  
* everything execpt views kept as state context for 60 second before regenerationg while view is rendered with server side  
* ie all details are serverd from cdn cache  and views are recalculated with each request  
* partial pre-renderng gives controls on which part to be static and which part to be requested dynamically  
* user profile are always cache but the content such as submited start up is always generated freash after each request to dispaly the latest data without cache using ppr  
* in order to submit, account need to be created using next auth by using github  social authentication account will be stored in sanity.io  
* zod for form validation  
* after submission startup apper in page immediately
* use shand cn ui and tailwind css  


## steps  
auth.  
//new terminal
npm install next-auth@beta  
npx auth secret  
//auth.ts
import NextAuth from "next-auth"
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [],
})  
///app/api/auth/[...nextauth]/route.ts  
import { handlers } from "@/auth" // Referring to the auth.ts we just created
export const { GET, POST } = handlers  

// shadcn ui
npm install lucide-react tailwind-merge clsx class-variance-authority
npx shadcn@latest init
npx shadcn@latest add anycomponent-name-u-want


npm install tailwindcss-animate
$ npm i @tailwindcss/typography

// global.css
@import "tailwindcss";
@tailwind utilities;









//for http protocols for image
import type { NextConfig } from "next";
import { hostname } from "os";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
      protocol: "http",
      hostname: '*'
      }
    ]
  }
};

export default nextConfig;
