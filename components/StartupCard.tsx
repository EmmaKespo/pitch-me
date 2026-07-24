import { cn, formatDate } from '@/lib/utils'
import { Eye } from 'lucide-react'
// import React from 'react'
import Link from 'next/link';
import Image from 'next/image';
import { STARTUPS_QUERY_RESULT } from "@/sanity.types"; 
import { Skeleton } from './ui/skeleton';

// This extracts the exact object type of a single item from the query result array
export type startupTypeCard = STARTUPS_QUERY_RESULT[number];

const StartupCard = ({ post }: {post: startupTypeCard  }) => {
    const { _createdAt, views, author, description, image, category, title, _id } = post
  return (
    <li className='startup-card'>
        <div className='flex-between'>
            <p className='startup-card_date'>
                {formatDate(_createdAt)}
            </p>
            <div className='flex gap-1.5'>
                <Eye className='size-6 text-primary' />
                    <span className='text-16-medium'>{views}</span>
            </div>
        </div>
        <div className='flex-between mt-5 gap-5'>
            <div className='flex-1'>
                <Link href={`/user/${author?._id}`}>
                   <p className='text-16-medium line-clamp-1'>
                    {author?.name}
                   </p>
                </Link>   
                <Link href={`/startup/${_id}`}>
                <h3 className='text-26-semibold line-clamp-1'>{title}</h3>
                </Link>
            </div>
             <Link href={`/user/${_id}`}>
                <Image src={author?.image ?? "https://placehold.co"}
                 alt={author?.name ?? "Author profile picture"}
                 className='rounded-full' 
                 width={48} 
                  height={48} />
 </Link> 
        </div>
        <Link href={`/startup/${_id}`}>
        <p className='startup-card_desc'>
            {description} 
        </p>
<a href={`/startup/${author?._id}`}>
  <Image 
    src={image ?? "https://placehold.co"} 
    alt={title ?? "Startup showcase image"} 
    className="startup-card_img" 
    width={600} // Provide a default width matching your CSS design
    height={400} // Provide a default height matching your CSS design
    priority={false} // Keeps lazy-loading active
  />
</a>


        </Link>
        <div className='flex-between gap-3 mt-3'>
            <Link href={`/?query=${category?.toLowerCase()}`}>
               <p className='text-16-medium'>{category}</p>
            </Link>
         <button className='startup-card_btn' > 
            <Link href={`/startup/${_id}`}>Details</Link>

         </button>
        </div>
     
    </li>
  )
};
export const StartupCardSkeleton = () => { 
  return (
    <> 
      {[0, 1, 2, 3, 4].map((index: number) => ( 
        <li key={cn('skeleton', index)}> 
          <Skeleton className='startup-card_skeleton' /> 
        </li> 
      ))} 
    </>
  );
};

export default StartupCard