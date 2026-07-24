import { z } from "zod"
export const formSchema = z.object({
    // pass validation rule 
   title: z.string().min(3).max(1000),
   description: z.string().min(15).max(1000),
   category: z.string().min(4).max(1000),
     link: z.string()
    .refine( (url) => {
         // Allows general web images, including data links and standard formats
      return url.match(/\.(jpeg|jpg|gif|png|webp)$/i) || url.includes("gstatic.com") || url.startsWith('https://') || url.startsWith('data:image/');
    },{ message: "URL must point to a valid image" }),
    pitch: z.string().min(10)
})