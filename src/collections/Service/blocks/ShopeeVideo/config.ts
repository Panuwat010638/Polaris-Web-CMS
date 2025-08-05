import type { Block } from 'payload'

export const ShopeeVideo: Block = {
  slug: 'ShopeeVideo',
  fields: [
    {
      name: 'between',
      type: 'textarea',
      required: true,

      label: 'Between Text',
    },
    {
      name: 'right',
      type: 'group',
      label: 'Content Right',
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
    {
      name: 'left',
      type: 'group',
      label: 'Content Left',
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
