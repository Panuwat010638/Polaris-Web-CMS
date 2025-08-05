import type { GlobalConfig } from 'payload'

export const Settings: GlobalConfig = {
  slug: 'settings',
  admin: {
    group: 'ระบบ',
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      required: true,
      defaultValue: 'Teacher Fahsai',
      label: 'ชื่อเว็บไซต์',
    },
    {
      name: 'siteDescription',
      type: 'textarea',
      label: 'คำอธิบายเว็บไซต์',
    },
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      label: 'โลโก้',
    },
    {
      name: 'contactEmail',
      type: 'email',
      required: true,
      label: 'อีเมลติดต่อ',
    },
    {
      name: 'contactPhone',
      type: 'text',
      label: 'เบอร์โทรติดต่อ',
    },
    {
      name: 'shippingSettings',
      type: 'group',
      label: 'การจัดส่ง',
      fields: [
        {
          name: 'freeShippingThreshold',
          type: 'number',
          defaultValue: 1000,
          label: 'ยอดขั้นต่ำฟรีค่าส่ง',
        },
        {
          name: 'standardShippingCost',
          type: 'number',
          defaultValue: 50,
          label: 'ค่าจัดส่งมาตรฐาน',
        },
      ],
    },
    {
      name: 'paymentSettings',
      type: 'group',
      label: 'การชำระเงิน',
      fields: [
        {
          name: 'bankAccount',
          type: 'group',
          label: 'บัญชีธนาคาร',
          fields: [
            {
              name: 'bankName',
              type: 'text',
              required: true,
              label: 'ชื่อธนาคาร',
            },
            {
              name: 'accountNumber',
              type: 'text',
              required: true,
              label: 'เลขที่บัญชี',
            },
            {
              name: 'accountName',
              type: 'text',
              required: true,
              label: 'ชื่อบัญชี',
            },
          ],
        },
        {
          name: 'qrCodeImage',
          type: 'upload',
          relationTo: 'media',
          label: 'รูป QR Code สำหรับโอนเงิน',
        },
      ],
    },
    {
      name: 'seoSettings',
      type: 'group',
      label: 'SEO',
      fields: [
        {
          name: 'defaultMetaTitle',
          type: 'text',
          label: 'Meta Title เริ่มต้น',
        },
        {
          name: 'defaultMetaDescription',
          type: 'textarea',
          label: 'Meta Description เริ่มต้น',
        },
        {
          name: 'ogImage',
          type: 'upload',
          relationTo: 'media',
          label: 'รูป Open Graph เริ่มต้น',
        },
      ],
    },
  ],
}
