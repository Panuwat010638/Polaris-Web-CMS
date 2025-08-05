import type { Block } from 'payload'

export const Service2Card3Img: Block = {

  slug: 'Service2Card3Img',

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
          label:'Media 1 : Left',
          relationTo: 'media',
        },
        {
          name: 'media2',
          type: 'upload',
          label:'Media 2 : Left',
          relationTo: 'media',
        },
        {
          name: 'media3',
          type: 'upload',
          label:'Media 3 : Right',
          relationTo: 'media',
        },
  ],
} 