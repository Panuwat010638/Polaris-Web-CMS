import type { Block } from 'payload'

export const Service2Card: Block = {

  slug: 'Service2Card',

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
          name: 'media1',
          type: 'upload',
          label:'Media 1',
          relationTo: 'media',
        },
        {
          name: 'media2',
          type: 'upload',
          label:'Media 2',
          relationTo: 'media',
        },
  ],
} 