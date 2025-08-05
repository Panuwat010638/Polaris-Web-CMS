import type { GlobalConfig } from 'payload'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { adminGroups } from '@/utilities/adminGroups'
export const ServicePage: GlobalConfig = {
  label: 'Service Page',
  slug: 'ServicePage',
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
      name: 'Detail',
      type: 'textarea',
      required: true,
      label: 'Detail',
    },
    {
      type: 'tabs',
      tabs: [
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
