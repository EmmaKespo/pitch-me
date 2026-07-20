import SearchForm from "@/components/SearchForm";
import StartupCard, { startupTypeCard }  from "@/components/StartupCard";
import { sanityFetch, SanityLive } from "@/sanity/lib/live";
import { STARTUPS_QUERY } from "@/sanity/lib/queries";

// fecth data
//const posts = await client.fetch(STARTUPS_QUERY)
//console.log(JSON.stringify(post, null, 2))

type SearchParams = Promise<{ query?: string }>;

export default async function Home({ searchParams }: { searchParams: SearchParams }) {
  const { query } = await searchParams;
  const params = { search: query || null };
  
  
const { data: posts } = (await sanityFetch({ query: STARTUPS_QUERY, params })) as {
    data: startupTypeCard[];
  };


//const { data: posts } = await sanityFetch({ query: STARTUPS_QUERY, params });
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
  )
}