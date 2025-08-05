import type { Block } from 'payload'

export const Service1Card: Block = {
  slug: 'Service1Card',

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
} 