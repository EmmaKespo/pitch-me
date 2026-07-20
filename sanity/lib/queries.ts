// startup queries
import { defineQuery, groq } from "next-sanity";

export const STARTUPS_QUERY = defineQuery(
  `*[_type == "startup" && defined(slug.current) &&
   !defined($search) || title match $search || category match $search || author->name match $search ] | order(_createdAt desc){
    _id,
    author -> {
      _id,
      name,
      slug,
      image,
      bio
    },
    slug,
    _createdAt,
    title,
    views,
    description,
    category,
    image
  }`
);

export const STARTUP_BY_ID_QUERY = defineQuery(`
  *[_type == "startup" && _id == $id][0] { 
    _id, 
    author -> { _id, username, name, image, bio }, 
    slug, 
    _createdAt, 
    title, 
    views, 
    description, 
    category, 
    image, 
    pitch
  }
`);

// export const STARTUP_BY_ID_QUERY = defineQuery(groq `*[_type == "startup" && _id == $id[0]]{
//   _id,
//    author -> {
//     _id, username, name, image, bio
//   }, 
//   slug,
//   _createdAt,
//   title,
//   views,
//   description,
//   category,
//   image,
//   pitch,
// }` )
// ;