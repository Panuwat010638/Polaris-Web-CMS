import type { GlobalConfig } from 'payload'

import { adminGroups } from '@/utilities/adminGroups'
export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
  },
  admin: {
    group: adminGroups?.settings,
  },
  fields: [
    {
      name: 'caption',
      type: 'textarea',
      admin: {
        width: '50%',
      },
      label: 'Caption',

      required: true,
    },
    {
      name: 'location',
      type: 'textarea',
      required: true,

      label: 'Location',
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Quick link',
          fields: [
            {
              name: 'QuickItems',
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
        },
        {
          label: 'Contact',
          fields: [
            {
              name: 'ListContact',
              type: 'array',
              label: 'Telephone',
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

              admin: {
                initCollapsed: true,
                components: {
                  RowLabel: '@/Header/RowLabel#RowLabel',
                },
              },
            },
            {
              name: 'ListEmail',
              type: 'array',
              label: 'Email',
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

              admin: {
                initCollapsed: true,
                components: {
                  RowLabel: '@/Header/RowLabel#RowLabel',
                },
              },
            },
          ],
        },
        {
          label: 'Text Slide',
          fields: [
            {
              name: 'Prefix',
              type: 'text',

              label: 'Prefix',
              required: true,
            },
            {
              name: 'ListText',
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
                      name: 'color',
                      type: 'text',

                      admin: {
                        width: '50%',
                      },
                      label: 'Text Color',
                      required: true,
                    },
                  ],
                },
              ],

              admin: {
                initCollapsed: true,
                components: {
                  RowLabel: '@/Header/RowLabel#RowLabel',
                },
              },
            },
          ],
        },
      ],
    },
  ],
}
