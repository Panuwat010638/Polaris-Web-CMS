import type { GlobalConfig } from 'payload'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { adminGroups } from '@/utilities/adminGroups'
export const AboutPage: GlobalConfig = {
  label: 'About Page',
  slug: 'AboutPage',
  admin: {
    group: adminGroups?.pages,
  },
  access: {
    read: () => true,
  },
  fields: [
     {
      name: 'HeaderTop',
      type: 'textarea',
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
      name: 'HeaderHighlight',
      type: 'text',
      required: true,
      label: 'Header Highlight',
    },   
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Intro',
          fields: [
            {
              name: 'AboutHeader',
              type: 'textarea',
              required: true,
              label: 'Header',
            },
            {
              name: 'AboutDetail',
              type: 'textarea',
              required: true,
              label: 'Detail',
            },
            {
              name: 'AboutImag',
              type: 'upload',
              relationTo: 'media',
              label: 'Image',
            },
          ],
        },
        {
          label: 'Our Mission',
          fields: [
            {
              name: 'MissionHeader',
              type: 'textarea',
              required: true,
              label: 'Header',
            },
            {
              name: 'MissionDetail',
              type: 'textarea',
              required: true,
              label: 'Detail',
            },
          ],
        },
        {
          label: 'Organization Charts',
          fields: [
            {
              name: 'OrganizationHeader',
              type: 'textarea',
              required: true,
              label: 'Header',
            },
            {
              name: 'OrganizationDetail',
              type: 'textarea',
              required: true,
              label: 'Detail',
            },
            {
              name: 'listOrganization',
              type: 'array',
              fields: [
                {
                  name: 'name',
                  type: 'textarea',
                  

                  label: 'Name',
                  required: true,
                },
                {
                  name: 'role',
                  type: 'textarea',
                  

                  label: 'Role',
                  required: true,
                },

                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Image',
                },
              ],
              maxRows: 4,
            },
          ],
        },
        {
          label: 'Background',
          fields: [
            {
              name: 'BackgroundHeader',
              type: 'textarea',
              required: true,
              label: 'Background Header',
            },
            {
              name: 'BackgroundDetail',
              type: 'textarea',
              required: true,
              label: 'Background Header',
            },
            {
              name: 'BackgroundImag',
              type: 'upload',
              relationTo: 'media',
              label: 'Image',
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
