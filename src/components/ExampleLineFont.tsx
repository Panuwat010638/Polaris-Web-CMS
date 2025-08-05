import React from 'react'
import { lineFont } from '@/lib/fonts'

export default function ExampleComponent() {
  return (
    <div className="p-6 space-y-6">
      {/* Headers with different weights */}
      <div className="space-y-4">
        <h1 className="heading-line-1 text-gray-900">
          หัวข้อใหญ่ด้วยฟอนต์ Line Bold
        </h1>
        <h2 className="heading-line-2 text-gray-800">
          หัวข้อรองด้วยฟอนต์ Line Bold
        </h2>
        <h3 className="heading-line-3 text-gray-700">
          หัวข้อย่อยด้วยฟอนต์ Line Medium
        </h3>
        <h4 className="heading-line-4 text-gray-600">
          หัวข้อเล็กด้วยฟอนต์ Line Medium
        </h4>
      </div>

      {/* Body text examples */}
      <div className="space-y-4">
        <p className="body-line text-gray-700">
          ข้อความปกติด้วยฟอนต์ Line Regular - เหมาะสำหรับเนื้อหาทั่วไป
        </p>
        <p className="body-line-large text-gray-700">
          ข้อความใหญ่ด้วยฟอนต์ Line Regular - เหมาะสำหรับเนื้อหาสำคัญ
        </p>
        <p className="body-line-small text-gray-600">
          ข้อความเล็กด้วยฟอนต์ Line Regular - เหมาะสำหรับข้อความช่วยเหลือ
        </p>
      </div>

      {/* Product examples */}
      <div className="space-y-4">
        <h3 className="product-title-line-large text-gray-900">
          ชื่อสินค้า - ต้นไผ่ญี่ปุ่น
        </h3>
        <p className="product-title-line text-gray-700">
          ชื่อสินค้าแบบปกติ - ต้นโบนไซ
        </p>
        <div className="price-line-large text-green-600">
          ฿1,290
        </div>
        <div className="price-line text-gray-600">
          ฿890
        </div>
      </div>

      {/* Buttons */}
      <div className="space-y-4">
        <button className="btn-line-large bg-blue-600 text-white px-6 py-3 rounded-lg">
          ปุ่มใหญ่
        </button>
        <button className="btn-line bg-gray-600 text-white px-4 py-2 rounded">
          ปุ่มปกติ
        </button>
      </div>

      {/* Navigation */}
      <nav className="space-x-6">
        <a href="#" className="nav-line text-gray-700 hover:text-blue-600">
          หน้าแรก
        </a>
        <a href="#" className="nav-line text-gray-700 hover:text-blue-600">
          สินค้า
        </a>
        <a href="#" className="nav-line text-gray-700 hover:text-blue-600">
          เกี่ยวกับเรา
        </a>
      </nav>

      {/* Thai text specific */}
      <div className="thai-text-line text-gray-700">
        ข้อความภาษาไทยที่มี line-height เพิ่มขึ้นเพื่อให้อ่านง่ายขึ้น 
        เหมาะสำหรับเนื้อหายาวๆ ที่ต้องการความชัดเจนในการอ่าน
      </div>

      {/* Font weight examples */}
      <div className="space-y-2">
        <p className="font-line-thin">ตัวอย่างฟอนต์ Line Thin (100)</p>
        <p className="font-line-regular">ตัวอย่างฟอนต์ Line Regular (400)</p>
        <p className="font-line-medium">ตัวอย่างฟอนต์ Line Medium (500)</p>
        <p className="font-line-bold">ตัวอย่างฟอนต์ Line Bold (700)</p>
        <p className="font-line-extra-bold">ตัวอย่างฟอนต์ Line Extra Bold (900)</p>
      </div>

      {/* Form elements */}
      <div className="space-y-4">
        <input 
          type="text" 
          placeholder="ช่องป้อนข้อมูลด้วยฟอนต์ Line"
          className="input-line w-full p-3 border border-gray-300 rounded"
        />
        <textarea 
          placeholder="พื้นที่ข้อความด้วยฟอนต์ Line"
          className="input-line w-full p-3 border border-gray-300 rounded h-24"
        />
      </div>

      {/* Caption text */}
      <p className="caption-line text-gray-500">
        ข้อความอธิบายเล็กๆ ด้วยฟอนต์ Line
      </p>
    </div>
  )
}
