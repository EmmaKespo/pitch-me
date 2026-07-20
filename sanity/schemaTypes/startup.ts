 
import { defineField, defineType } from "sanity"; 

export const startup = defineType({
  name: 'startup', 
  title: 'Startup', 
  type: 'document',  
  fields: [ 
    defineField({ name: 'title', type: 'string' }), 
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' } }), // autogenerate eg slug-name
    defineField({ name: 'author', type: 'reference', to: { type: 'author' } }), 
    defineField({ name: 'views', type: 'number' }), 
    defineField({ name: 'description', type: 'text' }), 
    defineField({ name: 'category', type: 'string',
        validation: (Rules) => Rules.min(1).max(20).required().error('pls enter a category'),
     }),
     defineField({ name: 'image', type: 'url',
        validation: (Rules) => Rules.required(),
      }),
       defineField({ name: 'pitch', type: 'markdown' }),  
  ],
});
