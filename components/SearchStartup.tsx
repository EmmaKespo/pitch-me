import StartupCard, { startupTypeCard } from "@/components/StartupCard"; 
import { sanityFetch } from "@/sanity/lib/live"; 
import { STARTUPS_QUERY } from "@/sanity/lib/queries"; 
import { cacheLife, cacheTag } from "next/cache"; 
import { SearchParams } from "@/app/(root)/page";  // Adjust path to match where your home page is

// 1. Caching logic stays here alongside the data fetch operations
async function getCachedPosts(params: { search: string | null }) { 
  "use cache"; 
  cacheLife('minutes'); 
  cacheTag('startups'); 
  const { data } = (await sanityFetch({ query: STARTUPS_QUERY, params })) as { data: startupTypeCard[] }; 
  return data || []; 
}

export default async function SearchStartup({ searchParams }: { searchParams: SearchParams }) {
  // 2. Awaiting the parameters safely INSIDE the Suspense boundary
  const { query } = await searchParams; 
  const params = { search: query || null }; 
  
  const posts = await getCachedPosts(params);

  return (
    <ul className="mt-7 card_grid"> 
      {posts?.length > 0 ? ( 
        posts.map((post: startupTypeCard) => ( 
          <StartupCard key={post?._id} post={post} /> 
        )) 
      ) : ( 
        <p className="no-result">No startups found</p> 
      )} 
    </ul> 
  );
}
