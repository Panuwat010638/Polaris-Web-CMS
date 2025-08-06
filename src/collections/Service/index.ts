import type { CollectionConfig } from 'payload'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Service1Card } from './blocks/Service1Card/config'
import { Service3Card } from './blocks/Service3Card/config'
import { Service2Card } from './blocks/Service2Card/config'
import { ShopeeVideo } from './blocks/ShopeeVideo/config'
import { Service2Card3Img } from './blocks/Service2Card3Img/config'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'
import { slugField } from '@/fields/slug'
import { adminGroups } from '@/utilities/adminGroups'
export const Service: CollectionConfig<'service'> = {
  labels: {
    plural: 'Service',
    singular: 'Service',
  },
  slug: 'service',

  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  // This config controls what's populated by default when a post is referenced
  // https://payloadcms.com/docs/queries/select#defaultpopulate-collection-config-property
  // Type safe if the collection slug generic is passed to `CollectionConfig` - `CollectionConfig<'blogs'>
  defaultPopulate: {
    title: true,
    slug: true,
    meta: {
      image: true,
      description: true,
    },
  },
  admin: {
    defaultColumns: ['title', 'slug', 'updatedAt'],
    group: adminGroups.service,
  },
  fields: [
    {
      name: 'title',
      type: 'textarea',
      required: true,
    },
    {
      name: 'subtitle',
      type: 'textarea',
      required: true,
    },
    {
      name: 'number',
      type: 'text',
      label: 'Number',
      required: true,
    },
    {
      name: 'detail',
      type: 'textarea',
      required: true,
      label: 'Detail',
    },
    {
      name: 'serviceTagline',
      type: 'textarea',
      label: 'Service Tagline',
      required: true,
    },
    {
      name: 'caption',
      type: 'textarea',
      label: 'Caption',
      required: true,
    },
    {
      name: 'mainDetail',
      type: 'group',
      label: 'Intro Content',
      required: true,
      fields: [
        {
          name: 'title',
          type: 'textarea',
          required: true,
          label: 'Title',
        },

        {
          name: 'detail',
          type: 'textarea',
          required: true,
          label: 'detail',
        },
        {
          name: 'mainMedia',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [
            {
              name: 'mediaList',
              type: 'array',
              required: true,
              label: 'Media list',
              admin: {
                description: 'Media',
              },
              fields: [
                {
                  name: 'media',
                  type: 'upload',
                  relationTo: 'media',
                  required: true,
                },
              ],
            },
          ],
          label: 'Media Slide',
        },
        {
          fields: [
            {
              name: 'header',
              type: 'text',
              label: 'Header',
              required: true,
            },
            {
              name: 'description',
              type: 'textarea',
              required: true,
              label: 'Description',
            },
            {
              name: 'KeyHighlights',
              type: 'array',
              required: true,
              label: 'Key Highlights',
              fields: [
                {
                  name: 'title',
                  type: 'textarea',
                  required: true,
                  label: 'Title',
                },

                {
                  name: 'detail',
                  type: 'textarea',
                  required: true,
                  label: 'detail',
                },
              ],
            },
            {
              name: 'IdealFor',
              type: 'array',
              required: true,
              label: 'Ideal For',
              fields: [
                {
                  name: 'title',
                  type: 'textarea',
                  required: true,
                  label: 'Title',
                },
              ],
            },
            {
              name: 'Button',
              type: 'group',
              label: 'Button',
              fields: [
                {
                  name: 'next',
                  type: 'text',
                  required: true,

                  label: 'Next Page Url',
                },
                {
                  name: 'back',
                  type: 'text',
                  required: true,
                  label: 'Back Page Url',
                },
              ],
            },
          ],
          label: 'Content',
        },
        {
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: [Service1Card, Service2Card, Service3Card, Service2Card3Img, ShopeeVideo],
              required: true,
              admin: {
                initCollapsed: true,
              },
            },
          ],
          label: 'Layout',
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
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        date: {
          pickerAppearance: 'dayAndTime',
        },
        position: 'sidebar',
      },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) => {
            if (siblingData._status === 'published' && !value) {
              return new Date()
            }
            return value
          },
        ],
      },
    },

    // This field is only used to populate the user data via the `populateAuthors` hook
    // This is because the `user` collection has access control locked to protect user privacy
    // GraphQL will also not return mutated user data that differs from the underlying schema

    {
      name: 'slugtext',
      type: 'text',
      label: 'Slug Text For Generate to Url Content',
      required: true,
      admin: {
        position: 'sidebar',
      },
    },
    ...slugField(),
  ],

  versions: {
    drafts: {
      autosave: {
        interval: 100, // We set this interval for optimal live preview
      },
      schedulePublish: true,
    },
    maxPerDoc: 50,
  },
}
