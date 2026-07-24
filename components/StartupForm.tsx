'use client'
import { useActionState, useState } from "react"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import dynamic from "next/dynamic"
import { Send } from "lucide-react"
import { formSchema } from "@/lib/validation"
import { z } from "zod"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { createPitch } from "@/lib/action"


const MDEditor = dynamic(
  () => import("@uiw/react-md-editor"),
  { ssr: false }
)
const StartupForm = () => {

    const [errors, setErrors] = useState<Record<string, string>>({})
    const [pitch, setPitch] = useState("") 
     const router = useRouter();
    

        interface FormState {
  status: 'IDLE' | 'ERROR' | 'SUCCESS' | 'INITIAL';
  error?: string;
}
     const handleFormSubmit = async (prevState: FormState | undefined,
       formData: FormData
      ): Promise<FormState> => {
      try {
         const formValues = {
          title: formData.get('title') as string,
          description: formData.get('description') as string,
          category: formData.get('category') as string,
          link: formData.get('link') as string,
          pitch: formData.get('pitch') as string
         }
         // Validates local field constraints
         await formSchema.parseAsync(formValues);
         console.log(formValues)
           
    // Submits validated properties directly to your database function
    const result = await createPitch(prevState, formData, pitch); 
    
    // Check if the server action actually succeeded
    if (result.status === 'SUCCESS') {
        // Clear inputs and errors only when database updates successfully
        setErrors({}); 
        setPitch(""); 
        
          toast.success("Your idea pitch has been submitted successfully!");
              
         router.push(`/startup/${result._id}`)
       // return { status: 'SUCCESS', error: "" };
    } else {
        // Handle server-side logic errors (e.g., duplicate title, database offline)
         toast.error(result.error || "Failed to create startup idea.");

        return { status: 'ERROR', error: result.error || "Server error" };
    }
    return result;

        //  setErrors({}); 
        // setPitch(""); 
        // toast.success("Your idea pitch has been submitted successfully!");
        // return { status: 'SUCCESS', error: "" };
}   
 catch (error) {
  if (error instanceof z.ZodError) {

      const fieldErrors =  z.flattenError(error).fieldErrors;
        
        const formattedErrors = Object.fromEntries(
            Object.entries(fieldErrors).map(([key, value]) => [
                key, 
                Array.isArray(value) ? value[0] : "Invalid input"
            ])
        );
           
         // Trigger Destructive Validation Error Toast
            toast.error("Validation Failed: Please check the highlighted fields below.");

                 setErrors(formattedErrors);
                return { status: 'ERROR', error: 'validation failed'}
   
      }

      // 3. Trigger Generic Unexpected Error Toast
            toast.error("An unexpected error occurred. Please try again.");
            
      return {
       error: "An unexpected error has occured",
       status: "ERROR"
      }
    } 
       
    }
    const [state, formAction, isPending] = useActionState(handleFormSubmit, 
        {
        error: "",
        status: 'INITIAL'
      });

  return (
    <form  action={(formData: FormData) => {
        formData.set('pitch', pitch); // Forces the absolute latest pitch value into FormData
        formAction(formData);
    }} 
    className='startup-form'>
       <div>
        <label htmlFor="title" className='startup-form_label'>Title</label>
        <Input
         id="title" 
        name='title' 
        className='startup-form_input'
         required 
        placeholder='Startup Title' 
        />
        {errors.title && <p className="startup-form_error">{errors.title} </p>  }
       </div>

         <div>
        <label htmlFor="description" className='startup-form_label'>Description</label>
        <Textarea
         id="description" 
        name='description' 
        className='startup-form_textarea'
         required 
        placeholder='Startup Description' 
        />
        {errors.description && <p className="startup-form_error">{errors.description} </p>  }
       </div>

         <div>
        <label htmlFor="category" className='startup-form_label'>Category</label>
        <Input
         id="category" 
        name='category' 
        className='startup-form_input'
         required 
        placeholder='Startup Category (Tech, Health, Education .....' 
        />
        {errors.category && <p className="startup-form_error">{errors.category} </p>  }
       </div>

         <div>
        <label htmlFor="link" className='startup-form_label'>Image URL</label>
        <Input
         id="link" 
        name='link' 
        className='startup-form_input'
         required 
        placeholder='Startup Image URL' 
        />
        {errors.link && <p className="startup-form_error">{errors.link} </p>  }
       </div>

       <div data-color-mode='light'>
        <label htmlFor="title" className='startup-form_label'>Pitch</label>
        <MDEditor 
          value={pitch}
          onChange={(value) => setPitch(value || "")} 
          id="pitch"
          preview="edit"
          height={300}
          style={{ borderRadius: 20, overflow: "hidden"}}
          textareaProps={{
            placeholder:
            "Breifly describe your idea and what problem it solves,"
          }}
          previewOptions={{
            disallowedElements: ["styles"]
          }}
        />
        {errors.pitch && <p className="startup-form_error">{errors.pitch} </p>  }
       </div>

       <button
       type="submit"
       className="startup-form_btn text-white"
       disabled={isPending}
       >
       {isPending ? "Submitting...." : "Submit Your pitch"}
       <Send className="size-6 ml-2" />
       </button>

    </form>
  )
}

export default StartupForm;