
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
npx shadcn@latest add button input textarea sonner   npx shadcn@4.11.0 add toast

// to use markdown on react
npm i @uiw/react-md-editor

//sluglify 
create meaningfull slug for each post 
npm i slugify

npm install tailwindcss-animate
$ npm i @tailwindcss/typography

// global.css
@import "tailwindcss";
@tailwind utilities;

//sanity.io  
npm create sanity@latest -- --project sevk0byv --dataset production --template clean

npm install geist // //import { GeistSans } from 'geist/font/sans'; // Import directly from npm package //  or drop the giest loader remove config and import // // // 1. Corrected local Geist Font definition
// const geist = localFont({ 
//   src: './fonts/GeistVF.woff2', 
//   variable: '--font-sans', // This connects it to Tailwind's font-sans
//   fallback: ['sans-serif'] 
// });


rm -rf .next //  whenever configuration scripts crash or complain about resolution changes, clear out the stale local compiler data

npm run dev
npm install next-sanity@canary // for latest sanity update or  
npm install next-sanity sanity // prefare

npm install sanity-plugin-markdown // to install markdown custom plugin  
then call it in sanity.config.ts as a function markdownschema()  
// app/layout.ts
import 'easymde/dist/easymde.min.css // editor looks great
// extrat schema for type safety
npx sanity@latest schema extract --path=./sanity/extract.json and create sanity.typegen.json  
npx sanity@latest typegen generate after typejen.json completed to auto generate ts  
npx sanity schema extract then  npx sanity typegen generate  update package.json  
npm run typegen:watch  
// sanity live API 
clear terminal  
npm i server-only   // making sure a specific modules can only be use for server only

// to convert markdown into a html string 
npm install markdown-it
// shadcn skeleton for suspends fallback
npx shadcn@latest add skeleton

// sanity write client for client to edit and post information
create token and insert into .env


//for http protocols for image next.config.ts
import type { NextConfig } from "next";
import { hostname } from "os";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
      protocol: "https",
      hostname: '**'
      }
    ]
  }
};

export default nextConfig;
