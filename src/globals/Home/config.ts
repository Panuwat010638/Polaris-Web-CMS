import type { GlobalConfig } from 'payload'
import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { adminGroups } from '@/utilities/adminGroups'

export const HomePage: GlobalConfig = {
  label: 'Home Page',
  slug: 'homePage',
  admin: {
    group: adminGroups?.pages,
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Banner',
          fields: [
            {
              name: 'HeaderBannerTop',
              type: 'textarea',

              label: 'Header Top',
              required: true,
            },
            {
              name: 'HeaderBannerBottom',
              type: 'textarea',

              label: 'Header Bottom',
              required: true,
            },
            {
              name: 'detailBanner',
              type: 'textarea',

              label: 'Detail',
              required: true,
            },
            {
              name: 'mediaBanner',
              type: 'upload',
              relationTo: 'media',
              label: 'Media Banner (Video or Image)',
              required: true,
            },
            {
              name: 'ButtonBannerL',
              type: 'group',
              label: 'Button Left',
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
              name: 'ButtonBannerR',
              type: 'group',
              label: 'Button Right',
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
        },
        {
          label: 'mainEntity',
          fields: [
            {
              name: 'mainEntityHeader',
              type: 'textarea',

              label: 'Header',
              required: true,
            },
            {
              name: 'mainEntityHeaderHightlight',
              type: 'textarea',

              label: 'Header Hightlight',
              required: true,
            },
            {
              name: 'mainEntityHeaderBack',
              type: 'textarea',

              label: 'Header Back',
              required: true,
            },
            {
              name: 'mainEntityImage',
              type: 'upload',
              relationTo: 'media',
              label: 'Main Entity Image',
              required: true,
            },
            {
              name: 'mainEntityList',
              type: 'array',
              required: true,
              label: 'Main Entity List',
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
               
                },
              ],
            },
          ],
        },
        {
          label: 'Frontier',
          fields: [
            {
              name: 'FrontierHeader',
              type: 'textarea',

              label: 'Header',
              required: true,
            },
            {
              name: 'ButtonFrontier',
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
              name: 'FrontierDetail',
              type: 'textarea',

              label: 'Detail',
              required: true,
            },
            {
              name: 'FrontierList',
              type: 'array',
              required: true,
              label: 'Promotion Image',
              fields: [
                {
                  name: 'media',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Media',
                  required: true,
                },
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
          label: 'Action',
          fields: [
            {
              name: 'ActionHeader',
              type: 'textarea',

              label: 'Header',
              required: true,
            },
            {
              name: 'ActionHeaderHighlight',
              type: 'textarea',

              label: 'Header Highlight',
              required: true,
            },
            {
              name: 'ActionDetail',
              type: 'textarea',

              label: 'Detail',
              required: true,
            },
            {
              name: 'ActionButton',
              type: 'group',
              label: 'Action Button',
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
              name: 'listBackground',
              type: 'array',
              fields: [
                {
                  name: 'Header',
                  type: 'textarea',

                  label: 'Header',
                  required: true,
                },

                {
                  name: 'media',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Media',
                },
              ],
              maxRows: 6,
            },
          ],
        },
        {
          label: 'Try',
          fields: [
            {
              name: 'headerTry',
              type: 'textarea',

              label: 'Header',
            },
            {
              name: 'detailTry',
              type: 'textarea',

              label: 'Detail',
            },
            {
              name: 'textTry',
              type: 'textarea',

              label: 'Text',
            },
            {
              name: 'TryButton',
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
              name: 'ContentTryTop',
              type: 'group',
              label: 'Content Top',
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Image',
                  required: true,
                },
                {
                  name: 'media',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Media',
                  required: true,
                },
              ],
            },
            {
              name: 'ContentTryBottom',
              type: 'group',
              label: 'Content Bottom',
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Image',
                  required: true,
                },
                {
                  name: 'media',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Media',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: 'Architectural',
          fields: [
            {
              name: 'ArchitecturalHeader',
              type: 'textarea',

              label: 'Header',
              required: true,
            },
            {
              name: 'ButtonArchitectural',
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
              name: 'imageArchitectural',
              type: 'upload',
              relationTo: 'media',
              label: 'Image Left',
            },
            {
              name: 'listArchitectural',
              type: 'array',
              required: true,
              label: 'List of Architectural',
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Image',
                },
              ],
            },
          ],
        },
        {
          label: 'ART',
          fields: [
            {
              name: 'ARTHeader',
              type: 'textarea',

              label: 'Header',
              required: true,
            },
            {
              name: 'ARTHeaderHighlight',
              type: 'textarea',

              label: 'Header Highlight',
              required: true,
            },
            {
              name: 'ARTMedia1',
              type: 'upload',
              relationTo: 'media',
              label: 'Media 1',
            },
            {
              name: 'ARTMedia2',
              type: 'upload',
              relationTo: 'media',
              label: 'Media 2',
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
