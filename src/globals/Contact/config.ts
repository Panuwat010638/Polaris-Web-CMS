import type { GlobalConfig } from 'payload'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { adminGroups } from '@/utilities/adminGroups'
export const Contact: GlobalConfig = {
  label: 'Contact Page',
  slug: 'contact',
  admin: {
    group: adminGroups?.pages,
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'HeaderTop',
      type: 'text',
      required: true,
      label: 'Header Top',
    },
    {
      name: 'HeaderBottom',
      type: 'text',
      required: true,
      label: 'Header Bottom',
    },
    {
      name: 'Detail',
      type: 'textarea',
      required: true,
      label: 'Detail',
    },
    {
      type: 'tabs',
      tabs: [
        
        {
          label: 'Form',
          fields: [
            {
              name: 'imageForm',
              type: 'upload',
              relationTo: 'media',
              label: 'Image',
            },
            {
              name: 'headerForm',
              type: 'textarea',
              required: true,
              
              label: 'Contact Form: Header',
            },
            {
              name: 'detailForm',
              type: 'textarea',
              required: true,
              
              label: 'Contact Form: Detail',
            },
          ],
        },
        {
          label: 'Contact',
          fields: [
            {
              name: 'headerContact',
              type: 'text',
              admin: {
                width: '50%',
              },
              label: 'Header',

              required: true,
            },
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
              name: 'map',
              type: 'text',
              required: true,

              label: 'Map',
            },
            {
              name: 'location',
              type: 'textarea',
              required: true,

              label: 'Location',
            },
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
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),
            MetaDescriptionField({}),
            {
              name: 'keywords',
              type: 'text',
              label: 'Keywords',
              admin: {
                description:
                  'ใส่ keywords สำหรับ SEO (คั่นด้วยเครื่องหมายจุลภาค เช่น keyword1, keyword2)',
              },
            },
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
  ],
}
