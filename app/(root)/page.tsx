import SearchForm from "@/components/SearchForm";
import StartupCard, { startupTypeCard }  from "@/components/StartupCard";
import { sanityFetch, SanityLive } from "@/sanity/lib/live";
import { STARTUPS_QUERY } from "@/sanity/lib/queries";
import { cacheLife, cacheTag } from "next/cache";

// 1. ISOLATE FETCH LOGIC INTO A FUNCTION MARKED WITH "use cache"
async function getCachedPosts(params: { search: string | null }) {
  "use cache"; // 👈 Explicit directive required here!
  
  // Set revalidation time rules
  cacheLife('minutes');
  
  // Bind your cache tag safely inside this data layer
  cacheTag('startups'); 

  const { data } = (await sanityFetch({ 
    query: STARTUPS_QUERY, 
    params 
  })) as { data: startupTypeCard[] };

  return data || [];
}

type SearchParams = Promise<{ query?: string }>;

export default async function Home({ searchParams }: { searchParams: SearchParams }) {
  const { query } = await searchParams;
  const params = { search: query || null };
  
    // Fetch the cached data securely without triggering layout crashes
  const posts = await getCachedPosts(params)

  return (
    <>
    <section className="pink_container">
    <h1 className="heading">pitch your startup, <br /> connect with enterpreneures.</h1>
    <p className="sub-heading max-w-3xl!">
      Submit ideas, vote on piches, and get noticed in virtual competitions.
    </p>
    <SearchForm query={query}/>
    </section>
    <section className="section_container">
       <p className="text-30-semibold">
        {query ? `search results for "${query}"` : "All Startups"}
       </p>
    </section>
  <ul className="mt-7 card_grid">
      {posts ?.length > 0 ? (
        posts.map((post: startupTypeCard) => (
          <StartupCard key={post?._id} post={post}  />
        ))
      ) : (
        <p className="no-result">No startups found</p>
      )}
  </ul>
    <SanityLive />
    </>
  );
}