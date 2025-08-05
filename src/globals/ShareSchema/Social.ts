import type { GlobalConfig } from 'payload'
import { adminGroups } from '@/utilities/adminGroups'
export const Social: GlobalConfig = {
  label: 'Social',
  slug: 'social',
  admin: {
    group: adminGroups?.settings,
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'instagramCheckbox',
          type: 'checkbox',
          label: 'Instagram On/Off',
          admin: {
            width: '25%',
          },
        },
        {
          name: 'instagram',
          type: 'text',

          label: 'Instagram Link',
          admin: {
            width: '75%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'lineCheckbox',
          type: 'checkbox',
          label: 'Line On/Off',
          admin: {
            width: '25%',
          },
        },
        {
          name: 'line',
          type: 'text',
          label: 'Line Link',
          admin: {
            width: '75%',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'facebookCheckbox',
          type: 'checkbox',
          label: 'Facebook On/Off',
          admin: {
            width: '25%',
          },
        },
        {
          name: 'facebook',
          type: 'text',
          label: 'Facebook Link',
          admin: {
            width: '75%',
          },
        },
      ],
    },
  ],
}
