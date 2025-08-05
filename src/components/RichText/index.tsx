import { MediaBlock } from '@/blocks/MediaBlock/Component'
import {
  DefaultNodeTypes,
  SerializedBlockNode,
  SerializedLinkNode,
} from '@payloadcms/richtext-lexical'
import { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import {
  JSXConvertersFunction,
  LinkJSXConverter,
  RichText as RichTextWithoutBlocks,
} from '@payloadcms/richtext-lexical/react'

import { CodeBlock, CodeBlockProps } from '@/blocks/Code/Component'

import { cn } from '@/utilities/ui'

// Define MediaBlockProps inline since it's not in payload-types
interface MediaBlockProps {
  media?: any
  caption?: any
  position?: 'default' | 'wide' | 'fullscreen'
  [key: string]: any
}

type NodeTypes =
  | DefaultNodeTypes
  | SerializedBlockNode< MediaBlockProps  | CodeBlockProps>

const internalDocToHref = ({ linkNode }: { linkNode: SerializedLinkNode }) => {
  const { value, relationTo } = linkNode.fields.doc!
  if (typeof value !== 'object') {
    throw new Error('Expected value to be an object')
  }
  const slug = value.slug
  return relationTo === 'resource' ? `/resource/${slug}` : `/${slug}`
}


const jsxConverters: JSXConvertersFunction<NodeTypes> = ({ defaultConverters }) => ({
  ...defaultConverters,
  ...LinkJSXConverter({ internalDocToHref }),
  heading: ({ node }) => {
    const Tag = node.tag;
    if(Tag=="h2"){
      const headingText = node.children[0] && 'text' in node.children[0] 
        ? node.children[0].text 
        : '';
      return (
        <Tag className='text-[#2D2C3C] text-[20px] sm:text-[328px] font-bold leading-[125%] font-noto' id={encodeURIComponent(String(headingText))}  >
          {String(headingText)}
        </Tag>
      );
    }else{
      const headingText = node.children[0] && 'text' in node.children[0] 
        ? node.children[0].text 
        : '';
      return (
        <Tag>
          {String(headingText)}
        </Tag>
      );
    }
  },

  list: ({ node }) => {
    if (node.tag === 'ul') {
      return (
        <ul className="list-disc font-noto pl-6 mb-4 text-[#000000] marker:text-[#000000] text-[16px] leading-[150%]">
          {node.children.map((child, index) => (
            <li key={index} className=" text-[18px] text-[#000000] font-normal font-noto">
              {'children' in child && (child.children as any[]).map((grandChild, grandIndex) => (
                'text' in grandChild ? <span key={grandIndex}>{grandChild.text as string}</span> : null
              ))}
            </li>
          ))}
        </ul>
      );
    }
    return (
      <ol className="list-decimal font-noto pl-6 mb-4 text-[#000000] marker:text-[#000000] text-[16px] leading-[150%]">
        {node.children.map((child, index) => (
          <li key={index} className="text-[18px] text-[#000000] font-normal font-noto">
            {'children' in child && (child.children as any[]).map((grandChild, grandIndex) => (
              'text' in grandChild ? <span key={grandIndex}>{grandChild.text as string}</span> : null
            ))}
          </li>
        ))}
      </ol>
    );
  },
  listitem: ({ node }) => (
    <li className="mb-2 font-noto">
      {node.children.map((child, index) => (
        'text' in child ? <span key={index}>{child.text as string}</span> : null
      ))}
    </li>
  ),
  link: ({ node }) => (
    <a 
      href={node.fields.url} 
      className="text-blue-600 hover:text-blue-800 underline font-noto"
      target={node.fields.newTab ? '_blank' : undefined}
      rel={node.fields.newTab ? 'noopener noreferrer' : undefined}
    >
      {node.children.map((child, index) => (
        'text' in child ? <span key={index}>{child.text as string}</span> : null
      ))}
    </a>
  ),
  blocks: {
    mediaBlock: ({ node }: { node: any }) => (
      <MediaBlock
        className="col-start-1 col-span-3 rounded-none"
        imgClassName="m-0"
        {...node.fields}
        captionClassName="mx-auto max-w-[48rem]"
        enableGutter={false}
        disableInnerContainer={true}
      />
    ),
    code: ({ node }: { node: any }) => <CodeBlock className="col-start-2" {...node.fields} />,
  },
})

type Props = {
  data: SerializedEditorState
  enableGutter?: boolean
  enableProse?: boolean
} & React.HTMLAttributes<HTMLDivElement>

export default function RichText(props: Props) {
  const { className, enableProse = true, enableGutter = true, ...rest } = props
  return (
    <RichTextWithoutBlocks
      converters={jsxConverters}
      className={cn(
        {
          'container ': enableGutter,
          'max-w-none': !enableGutter,
          'mx-auto prose md:prose-md dark:prose-invert ': enableProse,
        },
        className,
      )}
      {...rest}
    />
  )
}
