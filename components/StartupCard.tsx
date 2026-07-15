import { formatDate } from '@/lib/utils'
import { Eye } from 'lucide-react'
import React from 'react'
import Link from 'next/link';
import Image from 'next/image';

const StartupCard = ({ post }: {post: startupTypeCard  }) => {
    const { _createdAt, views, author: { _id, _authorid, name }, descripttion, image, category, title } = post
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
                <Link href={`/user/${_authorid}`}>
                   <p className='text-16-medium line-clamp-1'>
                    {name}
                   </p>
                </Link>   
                <Link href={`/startup/${_id}`}>
                <h3 className='text-26-semibold line-clamp-1'>{title}</h3>
                </Link>
            </div>
             <Link href={`/user/${_authorid}`}>
                <Image src='https://placehold.co/48x48' alt="placeholder" className='rounded-full' width={48}  height={48} />
 </Link> 
        </div>
        <Link href={`/startup/${_id}`}>
        <p className='startup-card_desc'>
            {descripttion}
        </p>
        <img src={image} alt='placeholder' className='startup-card_img' />
        </Link>
        <div className='flex-between gap-3 mt-3'>
            <Link href={`/?query=${category.toLowerCase()}`}>
               <p className='text-16-medium'>{category}</p>
            </Link>
         <button className='startup-card_btn' > 
            <Link href={`/startup/${_id}`}>Details</Link>

         </button>
        </div>
     
    </li>
  )
}

export default StartupCard