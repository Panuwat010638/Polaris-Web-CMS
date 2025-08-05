import type { GlobalConfig } from 'payload'

export const Gtag: GlobalConfig = {
  label:"Google Tag Manager",
  slug: 'Gtag',
  admin:{
    group:"Google Analytics"
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Google Tag',
          fields: [
            {
              name: 'tag',
              type: 'text',
              required: true,
              label: 'Google Tag Manager ID',
         
            },
     
        
          ],
        },
    
      ],
    },
  ],
} 