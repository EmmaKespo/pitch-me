import { client } from '@/sanity/lib/client' 
import { PLAYLIST_BY_SLUG_QUERY, STARTUP_BY_ID_QUERY } from '@/sanity/lib/queries' 
import { notFound } from 'next/navigation' 
import { cacheTag, cacheLife } from 'next/cache'
import { Suspense } from 'react'
import { formatDate } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import { compileMarkdown } from '@/sanity/lib/markdown'
import { Skeleton } from '@/components/ui/skeleton'
import View from '@/components/View'
import StartupCard, { startupTypeCard } from '@/components/StartupCard'

// 1. DATA LAYER CACHE FUNCTION
async function getCachedPost(id: string) {
  "use cache";
  cacheLife('minutes');
  cacheTag(`startup-${id}`);
  return await client.fetch(STARTUP_BY_ID_QUERY, { id });
}
async function cachedPlaylist(slug?: string) {
  "use cache";
  cacheLife('minutes');
  //cacheTag(`playlist-${slug}`);
  cacheTag(`playlist-editor-picks`);
  return await client.fetch(PLAYLIST_BY_SLUG_QUERY, { slugs: 'editor-picks-new'});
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

  //console.log("Fetching details safely for ID:", { id });
// using parrellel data fectching
  
const [post, { select: editorPosts }] = await Promise.all([
    getCachedPost(id),  cachedPlaylist(),
])
 // const post = await getCachedPost(id);

  //const { select: editorPosts } = await cachedPlaylist('editor-picks-new')

  if (!post) return notFound();
 
// 1. Compile the markdown pitch from Sanity down to an HTML string
  const parseContent = compileMarkdown(post.pitch || "");

  return (
    <>
    <section className='pink_container min-h-[230px]'>
      <p className='tag'>{formatDate(post?._createdAt)}  </p>
      <h1 className='heading'> {post.title} </h1>
      <p className='sub-heading'>{post.description}  </p>
    </section>
    <section className='section_container'>
      <img
      src={post.image}
      alt="thumbnail"
      className='w-full h-autu rounded-xl'
      />
      <div className='space-y-5 mt-10 max-w-4xl mx-auto'>
        <div className='flex-between gsp-5' >
           <Link href='{`/user/${post.author?._id}`} ' 
           className='flex gap-2 items-center mb-3'
           >
            <Image
            src={post.author?.image || "https://placehold.co" }
            alt="avater"
            width={24}
            height={24}
            className='rounded-full drop-shadow-lg'
            />
            <div>
              <p className='text-20-medium ' >{post.author?.name}</p>
               <p className='text-16-medium !text-black-300 ' >@{post.author?.username}</p>
            </div>
           </Link>
           <p className='category-tag'>{post.category}</p>
        </div>
        <h3 className='text-30-bold'>Pitch Details</h3>
        {parseContent ? (
          <article
          className='prose max-w-4xl font-work-sans break-all'
          dangerouslySetInnerHTML={{ __html: parseContent}}

          />
        ): (
          <p className='no-result'>No Result</p>
        ) }
      </div>
      <hr className='divider' />
      {/* TODO: EDITORS STARTUP */}
      {editorPosts?.lenght > 0 && (
        <div className='max-w-4xl max-auto'>
          <p className="text-30-semibold">Editor picks</p>
          <ul className='mt-7 card_grid-sm'>
            {editorPosts.map((post: startupTypeCard, i: number) =>
                <StartupCard key={i} post={post} />    
            )}

          </ul>
        </div>
      )}

      <Suspense fallback={<Skeleton className='view_skeleton' /> } >
        <View id={id} />
      </Suspense>
    </section>
      
    </>
  );
}
