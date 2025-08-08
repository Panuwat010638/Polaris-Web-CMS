import type { GlobalConfig } from 'payload'
import { adminGroups } from '@/utilities/adminGroups'
export const Cta: GlobalConfig = {
  label: 'Call To Action',
  slug: 'cta',
  admin: {
    group: adminGroups?.settings,
  },
  access: {
    read: () => true,
  },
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
  ],
}
