import type { GlobalConfig } from 'payload'

export const Str: GlobalConfig = {
  label: 'Strength',
  slug: 'str',
  admin: {
    group: 'ShareComponent',
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'list',
      type: 'array',
      fields: [
        {
          name: 'title',
          type: 'textarea',
          localized: true,
          admin: {
            width: '50%',
          },
          label: 'Title',
          required: true,
        },
        {
          name: 'detail',
          type: 'textarea',
          localized: true,
          admin: {
            width: '50%',
          },
          label: 'Detail',
          required: true,
        },

        {
          name: 'svg',
          type: 'upload',
          relationTo: 'media',
          label: 'Icon',
        },
      ],
      maxRows: 3,
    },
  ],
}
