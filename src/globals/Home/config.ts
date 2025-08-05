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
              name: 'HeaderBanner',
              type: 'textarea',
              localized: true,

              label: 'Header',
              required: true,
            },
            {
              name: 'detailBanner',
              type: 'textarea',
              localized: true,

              label: 'Detail',
              required: true,
            },
            {
              name: 'ButtonBanner',
              type: 'group',
              label: 'Button Banner',
              fields: [
                {
                  name: 'title',
                  type: 'text',
                  required: true,
                  localized: true,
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
              name: 'banner',
              type: 'array',
              required: true,
              label: 'Banner',
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: 'Logo Slide',
          fields: [
            {
              name: 'LogoSlide',
              type: 'array',
              required: true,
              label: 'Logo Partner Image',
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: 'Promotion',
          fields: [
            {
              name: 'listPromotion',
              type: 'array',
              required: true,
              label: 'Promotion Image',
              fields: [
                {
                  name: 'image',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                },
              ],
            },
          ],
        },
        {
          label: 'Category',
          fields: [
            {
              name: 'listBackground',
              type: 'array',
              fields: [
                {
                  name: 'Header',
                  type: 'textarea',
                  localized: true,

                  label: 'Header',
                  required: true,
                },
                {
                  name: 'detail',
                  type: 'textarea',
                  localized: true,

                  label: 'Detail',
                  required: true,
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
                      localized: true,
                      label: 'Title',
                    },
                    {
                      name: 'url',
                      type: 'text',
                      required: true,
                      label: 'Url',
                    },
                  ],
                },
                {
                  name: 'media',
                  type: 'upload',
                  relationTo: 'media',
                  label: 'Media',
                },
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
                      name: 'svg',
                      type: 'upload',
                      relationTo: 'media',
                      label: 'Icon',
                    },
                  ],
                  maxRows: 3,
                },
              ],
              maxRows: 3,
            },
          ],
        },
        {
          label: 'Products',
          fields: [
            {
              name: 'HeaderProduct',
              type: 'group',
              label: 'Header Product',
              fields: [
                {
                  name: 'header',
                  type: 'textarea',
                  required: true,
                  localized: true,
                  label: 'Header',
                },
                {
                  name: 'subheader',
                  type: 'textarea',
                  required: true,
                  localized: true,
                  label: 'Sub Header',
                },
                {
                  name: 'detail',
                  type: 'textarea',
                  required: true,
                  localized: true,
                  label: 'Detail',
                },
              ],
            },
            {
              name: 'ButtonProduct',
              type: 'group',
              label: 'Button Product',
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
          label: 'choose',
          fields: [
            {
              name: 'chooseHeader',
              type: 'textarea',
              localized: true,

              label: 'Header',
              required: true,
            },
            {
              name: 'listChoose',
              type: 'array',
              required: true,
              label: 'List of Choose',
              fields: [
                {
                  name: 'title',
                  type: 'textarea',
                  localized: true,

                  label: 'Title',
                  required: true,
                },
                {
                  name: 'detail',
                  type: 'textarea',
                  localized: true,

                  label: 'Detail',
                  required: true,
                },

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
          label: 'FAQ',
          fields: [
            {
              name: 'faqMedia',
              type: 'upload',
              relationTo: 'media',
              label: 'Media',
            },
            {
              name: 'faqHeader',
              type: 'textarea',
              localized: true,

              label: 'Header',
              required: true,
            },

            {
              name: 'listFaq',
              type: 'array',
              required: true,
              label: 'List of Faq',
              fields: [
                {
                  name: 'title',
                  type: 'textarea',
                  localized: true,

                  label: 'Title',
                  required: true,
                },
                {
                  name: 'detail',
                  type: 'textarea',
                  localized: true,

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
