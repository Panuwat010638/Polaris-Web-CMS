import type { GlobalConfig } from 'payload'

import { link } from '@/fields/link'
import { adminGroups } from '@/utilities/adminGroups'

export const Header: GlobalConfig = {
  slug: 'header',
  access: {
    read: () => true,
  },
  admin: {
    group: adminGroups?.settings,
  },
  fields: [
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: 'Logo',
    },
    {
      name: 'Button',
      type: 'group',
      label: 'Button',
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,

          label: 'Button Title',
        },
        {
          name: 'url',
          type: 'text',
          required: true,
          label: 'Button Url',
        },
      ],
    },
    {
      name: 'navItems',
      type: 'array',
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'label',
              type: 'text',

              admin: {
                width: '50%',
              },
              label: 'Label',
              required: true,
            },
            {
              name: 'url',
              type: 'text',
              admin: {
                width: '50%',
              },
              label: 'URL',
              required: true,
            },
          ],
        },

        {
          name: 'status',
          type: 'checkbox',
          admin: {
            width: '50%',
          },
          label: 'Status On/Off',
        },
      ],
      maxRows: 8,
      admin: {
        initCollapsed: true,
        components: {
          RowLabel: '@/Header/RowLabel#RowLabel',
        },
      },
    },
  ],
}
