import { auth, signIn } from "@/auth";
import Image from "next/image";
import Link from "next/link";
import LogoutButton from "./LogoutButton"; 

async function Navbar() {
  const session = await auth();

  return (
    <header className="px-5 py-3 shadow-sm bg-white font-work-sans">
      <nav className="flex justify-between items-center">
        <Link href="/">
          <Image src="/logo.png" alt="logo" width={144} height={30} />
        </Link>

        <div className="flex items-center gap-5 text-black">
          {session && session?.user ? (
            <>
              <Link href="/startup/create">
                <span>Create</span>
              </Link>

              {/* 👈 Use the Client Component here */}
              <LogoutButton />

              <Link href={`/user/${session?.user?.id}`}>
                <span>{session?.user?.name}</span>
              </Link>
            </>
          ) : (
            <form
              action={async () => {
                "use server";
                await signIn("github");
              }}
            >
              <button type="submit">
                <span>Login</span>
              </button>
            </form>
          )}
        </div>
      </nav>
    </header>
  );
}

export default Navbar;





// import { auth } from '@/auth' 
// import { signIn } from "@/auth";
// import { signOut } from 'next-auth/react'; 
// import Image from 'next/image' 
// import Link from 'next/link' 

// // 1. Added async to the component function
// async function Navbar() { 
//   const session = await auth(); 
  
//   return ( 
//     <header className='px-5 py-3 shadow-sm bg-white font-work-sans'> 
//       <nav className='flex justify-between items-center'> 
//         <Link href='/'> 
//           <Image src="/logo.png" alt="logo" width={144} height={30} /> 
//         </Link> 
        
//         <div className="flex items-center gap-5 text-black"> 
//           {session && session?.user ? ( 
//             <> 
            
//               <Link href='/startup/create'> 
//                 <span>Create</span> 
//               </Link> 
              
//               <button onClick={() => signOut()}> 
//                 <span>Log Out</span> 
//               </button> 
              
//               <Link href={`/user/${session?.user?.id}`}> 
//                 <span>{session?.user?.name}</span> 
//               </Link> 
//             </> 
//           ) : ( 
//             <form action={async () => {
//               'use server';
//               await signIn('github');
//             }}>
//               <button type="submit"> 
//                 <span>Login</span> 
//               </button> 
//             </form>
//           )} 
//         </div> 
//       </nav> 
//     </header>





    //         {/* 5. Fixed onClick syntax with an arrow function and valid object keys */}
    //         <button onClick={async () => 
     //        "use server";
    //            await signIn( provider: 'github');
     //   }}>
    //           <span>Login</span> 
    //         </button> 
    //       )} 
    //     </div> 
    //   </nav> 
    // </header> 
//   ) 
// } 

// export default Navbar
