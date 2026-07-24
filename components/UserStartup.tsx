import { client } from '@/sanity/lib/client'
import { STARTUPS_BY_AUTHOR_QUERY } from '@/sanity/lib/queries'
import StartupCard, { startupTypeCard } from './StartupCard'

const UserStartup = async ({ id }: { id: string}) => {
    const startUps = await client.fetch(STARTUPS_BY_AUTHOR_QUERY, { id })
  return (
    <>
    {startUps.lenght > 0 ? startUps.map((startup: startupTypeCard) =>
    <StartupCard key={startup._id} post={startup} />
): (
    <p className="no-result"> No Post Yet</p>
)}
    </>
  )
}

export default UserStartup