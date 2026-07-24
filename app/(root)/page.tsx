import { Suspense } from "react";
//import { auth } from "@/auth"; 
import SearchForm from "@/components/SearchForm"; 
import SearchStartup from "@/components/SearchStartup"; // Importing your new component
import { SanityLive } from "@/sanity/lib/live";

export type SearchParams = Promise<{ query?: string }>; 
export default function Home({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main>
      {/* 2. Wrap the component that actually reads the search query inside Suspense */}
      <Suspense fallback={<p>Searching listings...</p>}>
        <SearchResult searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

  async function SearchResult({ searchParams }: { searchParams: SearchParams }) { 
  // 1. Resolve query right away ONLY for the SearchForm input visual value
  const resolvedParams = await searchParams;
  const query = resolvedParams?.query || "";

    //const session = await auth(); 
  //console.log("Logged in user Sanity ID:", session?.id); 

  return ( 
    <> 
      <section className="pink_container"> 
        <h1 className="heading">
          pitch your startup, <br /> connect with enterpreneures.
        </h1> 
        <p className="sub-heading max-w-3xl"> 
          Submit ideas, vote on pitches, and get noticed in virtual competitions. 
        </p> 
        <SearchForm query={query} /> 
      </section> 

      <section className="section_container"> 
        <p className="text-30-semibold"> 
          {query ? `search results for "${query}"` : "All Startups"} 
        </p> 

        {/* 2. Wrap only the database-heavy grid block inside Suspense */}
        <Suspense key={query} fallback={<p className="no-result">Loading startups...</p>}>
          <SearchStartup searchParams={searchParams} /> 
        </Suspense>
      </section> 

      <SanityLive /> 
    </> 
  ); 
}
