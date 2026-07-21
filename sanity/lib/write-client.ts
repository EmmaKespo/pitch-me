import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId, token } from '../env'

export const writeClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // Set to false if statically generating pages, using ISR or tag-based revalidation//catch any content for 60 sec if set to false
  token,
})
if (!writeClient.config().token){
    throw new Error("Write Token Not Found.");
}