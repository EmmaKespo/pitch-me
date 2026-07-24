import { auth } from "@/auth" 
import StartupForm from "@/components/StartupForm" 
import { redirect } from "next/navigation" 
import { Suspense } from "react"

// 1. The protected content component that awaits auth
const AuthenticatedForm = async () => {
  const session = await auth() 
  
  if (!session) redirect("/") 
  
  return <StartupForm />
}

// 2. The main page with the Suspense boundary
const Page = () => { 
  return ( 
    <> 
      <section className="pink_container"> 
        <h1 className="heading">Submit Your Startup</h1> 
      </section> 

      {/* Suspense allows the static title above to load immediately */}
      <Suspense fallback={<p className="text-center">Loading form...</p>}>
        <AuthenticatedForm /> 
      </Suspense>
    </> 
  ) 
} 

export default Page
