import type { GlobalConfig } from 'payload'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { adminGroups } from '@/utilities/adminGroups'
export const FaqPage: GlobalConfig = {
  label: 'FAQ Page',
  slug: 'faq',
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
      name: 'HeaderHighlight',
      type: 'text',
      required: true,
      label: 'Header Highlight',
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
          label: 'FAQ Highlight',
          fields: [
            {
              name: 'listHighlight',
              type: 'array',
              required: true,
              label: 'List of Highlight Faq',
              fields: [
                {
                  name: 'title',
                  type: 'textarea',

                  label: 'Title',
                  required: true,
                },
                {
                  name: 'detail',
                  type: 'textarea',

                  label: 'Detail',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: 'FAQ',
          fields: [
            {
              name: 'listFaq',
              type: 'array',
              required: true,
              label: 'List of Faq',
              fields: [
                {
                  name: 'title',
                  type: 'textarea',

                  label: 'Title',
                  required: true,
                },
                {
                  name: 'detail',
                  type: 'textarea',

                  label: 'Detail',
                  required: true,
                },
              ],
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
