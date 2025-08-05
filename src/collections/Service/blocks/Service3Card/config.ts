import type { Block} from 'payload'

export const Service3Card: Block = {
  slug: 'Service3Card',

  fields: [
    {
      name: 'content',
      type: 'array',
      label: 'Content',
      fields: [
        {
          name: 'header',
          type: 'textarea',
       

          label: 'Header',
        },
        {
          name: 'detail',
          type: 'textarea',
         

          label: 'Detail',
        },
        {
          name: 'media',
          type: 'upload',
          relationTo: 'media',
        },
      ],
    },
  ],
} 