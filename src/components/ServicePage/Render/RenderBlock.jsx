import React, { Fragment } from 'react'
import Service1Card from './Service1Card';
import Service2Card from './Service2Card';
import Service3Card from './Service3Card';
import Service2Card3Img from './Service2Card3Img';
import ShopeeVideo from './ShopeeVideo';

const blockComponents = {
    Service1Card:  Service1Card,
    Service2Card: Service2Card,
    Service3Card: Service3Card,
    Service2Card3Img: Service2Card3Img,
    ShopeeVideo:ShopeeVideo,

  }

export default function RenderBlock({blocks}) {
    const hasBlocks = blocks && Array.isArray(blocks) && blocks.length > 0;

    if (hasBlocks) {
        return (
          <div className='flex flex-col w-full h-full'>
            {blocks?.map((block, index) => {
      
    
              if (block?.blockType && block?.blockType in blockComponents) {
                const Block = blockComponents[block?.blockType]
    
                if (Block) {
                  return (
         
                      <Block key={index} {...block} />
                 
                  )
                }
              }
              return null
            })}
          </div>
        )
      }
    
      return null
}
