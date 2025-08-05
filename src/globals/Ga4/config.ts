import type { GlobalConfig } from 'payload'

export const Ga4: GlobalConfig = {
  label:"Google Analytics 4",
  slug: 'Ga4',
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
              label: 'Google Analytics 4 ID',
         
            },
     
        
          ],
        },
    
      ],
    },
  ],
} 