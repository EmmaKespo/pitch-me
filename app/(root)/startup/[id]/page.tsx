import { client } from '@/sanity/lib/client' 
import { STARTUP_BY_ID_QUERY } from '@/sanity/lib/queries' 
import { notFound } from 'next/navigation' 
import { cacheTag, cacheLife } from 'next/cache'
import { Suspense } from 'react'

// 1. DATA LAYER CACHE FUNCTION
async function getCachedPost(id: string) {
  "use cache";
  cacheLife('minutes');
  cacheTag(`startup-${id}`);
  return await client.fetch(STARTUP_BY_ID_QUERY, { id });
}

// 2. PARENT FRAME COMPONENT (No dynamic awaits here, so it never blocks layouts)
export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p>Loading startup information...</p>}>
      <StartupDetails params={params} />
    </Suspense>
  );
}

// 3. INTERNAL RESOLVER COMPONENT (Safely awaits request metadata)
async function StartupDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  
  console.log("Fetching details safely for ID:", { id });

  const post = await getCachedPost(id);

  if (!post) return notFound();

  return (
    <>
      <h1 className='text-lg'> {post.title} </h1>
    </>
  );
}
