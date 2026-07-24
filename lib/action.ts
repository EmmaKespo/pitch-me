'use server'

import { auth } from "@/auth"
import { parseServerActionResponse } from "./utils";
import slugify from "slugify"
import { writeClient } from "@/sanity/lib/write-client";

// 1. Define the identical FormState interface matching the frontend
interface FormState {
  status: 'INITIAL' | 'IDLE' | 'ERROR' | 'SUCCESS';
  error?: string;
}

export const createPitch = async (
  state: FormState | undefined, 
  form: FormData, 
  pitch: string
) => {
  const session = await auth(); //  calling auth as a function if using NextAuth v5
  
  if (!session) {
    return parseServerActionResponse({ 
      error: 'Not Signed In', 
      status: "ERROR" 
    });
  }
 
  const { title, description, category, link } = Object.fromEntries(
    Array.from(form).filter(([key]) => key != 'pitch'),
  );
  // handle slug using slugify(slug is a unique id for the post)
 const slug = slugify(title as string, { lower: true, strict: true });
  try{
     const startup = {
       title,
       description,
       category,
       image: link,
       slug: {
        _type: slug,
        current: slug,
       },
       author: {
        _type: 'reference',
        _ref: session?.id,
       },
       pitch,
     };
     const results = await writeClient.create({ _type: 'startup', ...startup })
     return parseServerActionResponse({ 
      ...results,
      error: '',
      status: 'SUCCESS'
      })
  } catch (error) {
    console.log(error)
    return parseServerActionResponse({ error: JSON.stringify(error), status: "ERROR" });
  }

}
