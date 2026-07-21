//dynamic view that change in real time

import { client } from "@/sanity/lib/client"
import Pink from "./Pink"
import { STARTUP_VIEWS_QUERY } from "@/sanity/lib/queries"
   const View = async ({ id }: { id: string }) => {
  
  const result = await client
    .withConfig({ useCdn: false }) 
    .fetch(STARTUP_VIEWS_QUERY, { id });

  // SAFE DESTRUCTURING (Fallback to 0 if data layout hasn't populated yet)
  const totalViews = result?.views ?? 0;

  // TODO: UPDATE VIEWS WHEN SOMEONE SEES IT

  return (
    <div className="view-container">
      <div className="absolute -top-2 -right-2">
          
           <Pink />

      </div>
      <p className="view-text">
          <span className="font-black">Views: {totalViews}</span>
      </p>
 
    </div>
  )
}

export default View