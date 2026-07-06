import React from 'react'
import { PortableText } from '@portabletext/react'

const portableTextComponents = {
  block: {
    normal: ({children}) => (
      <p className="font-sans text-[16px] md:text-[17px] leading-[1.7] text-ink/85 mb-5">
        {children}
      </p>
    ),
    h1: ({children}) => (
      <h1 className="font-display text-[28px] md:text-[32px] font-bold uppercase tracking-tight text-ink mt-10 mb-4 first:mt-0">
        {children}
      </h1>
    ),
    h2: ({children}) => (
      <h2 className="font-display text-[22px] md:text-[26px] font-bold uppercase tracking-tight text-ink mt-8 mb-3 first:mt-0">
        {children}
      </h2>
    ),
    h3: ({children}) => (
      <h3 className="font-display text-[18px] md:text-[20px] font-bold uppercase tracking-tight text-ink mt-6 mb-3 first:mt-0">
        {children}
      </h3>
    ),
    h4: ({children}) => (
      <h4 className="font-display text-[16px] md:text-[18px] font-bold uppercase tracking-tight text-ink mt-6 mb-2 first:mt-0">
        {children}
      </h4>
    ),
    blockquote: ({children}) => (
      <blockquote className="border-l-4 border-ink pl-4 py-2 my-6 italic text-ink/70">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({children}) => (
      <ul className="list-disc list-inside space-y-2 my-5 text-ink/85">
        {children}
      </ul>
    ),
    number: ({children}) => (
      <ol className="list-decimal list-inside space-y-2 my-5 text-ink/85">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({children}) => <li>{children}</li>,
    number: ({children}) => <li>{children}</li>,
  },
  marks: {
    strong: ({children}) => (
      <strong className="font-bold">{children}</strong>
    ),
    em: ({children}) => (
      <em className="italic">{children}</em>
    ),
    code: ({children}) => (
      <code className="bg-ink/5 px-2 py-1 rounded text-[0.9em] font-mono">
        {children}
      </code>
    ),
    underline: ({children}) => (
      <u>{children}</u>
    ),
    'strike-through': ({children}) => (
      <s>{children}</s>
    ),
    link: ({value, children}) => {
      const target = (value?.href || '').startsWith('http') ? '_blank' : undefined
      return (
        <a
          href={value?.href}
          target={target}
          rel={target ? 'noopener noreferrer' : undefined}
          className="text-blue hover:underline"
        >
          {children}
        </a>
      )
    },
  },
  types: {
    image: ({value}) => {
      if (!value?.asset?.url) return null
      return (
        <figure className="my-8">
          <img
            src={value.asset.url}
            alt={value.alt || ''}
            className="w-full border-[2px] border-ink"
          />
          {value.caption && (
            <figcaption className="text-[14px] text-ink/60 mt-2 text-center italic">
              {value.caption}
            </figcaption>
          )}
        </figure>
      )
    },
  },
} as any

export function PortableTextRenderer({ content }: { content: any }) {
  return <PortableText value={content} components={portableTextComponents} />
}
