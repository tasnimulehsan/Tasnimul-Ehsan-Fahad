import React from 'react'

type Node = {
  type?: string
  text?: string
  format?: number
  tag?: string
  listType?: string
  children?: Node[]
  fields?: { url?: string; newTab?: boolean }
}

function renderNode(node: Node, key: number): React.ReactNode {
  if (node.type === 'text') {
    let el: React.ReactNode = node.text
    if (node.format && node.format & 1) el = <strong>{el}</strong>
    if (node.format && node.format & 2) el = <em>{el}</em>
    if (node.format && node.format & 16) el = <code>{el}</code>
    return <React.Fragment key={key}>{el}</React.Fragment>
  }
  const children = (node.children || []).map((c, i) => renderNode(c, i))
  switch (node.type) {
    case 'heading': {
      const Tag = (node.tag || 'h2') as 'h1' | 'h2' | 'h3' | 'h4'
      return <Tag key={key}>{children}</Tag>
    }
    case 'paragraph':
      return <p key={key}>{children}</p>
    case 'quote':
      return <blockquote key={key}>{children}</blockquote>
    case 'list':
      return node.listType === 'number' ? <ol key={key}>{children}</ol> : <ul key={key}>{children}</ul>
    case 'listitem':
      return <li key={key}>{children}</li>
    case 'link':
      return (
        <a key={key} href={node.fields?.url || '#'} target={node.fields?.newTab ? '_blank' : undefined} rel="noreferrer">
          {children}
        </a>
      )
    case 'linebreak':
      return <br key={key} />
    default:
      return <React.Fragment key={key}>{children}</React.Fragment>
  }
}

export function RichText({ data }: { data?: { root?: Node } | null }) {
  if (!data?.root) return null
  return <div className="richtext">{(data.root.children || []).map((c, i) => renderNode(c, i))}</div>
}

export function lexical(paragraphs: string[]): any {
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: 'ltr',
      children: paragraphs.map((text) => ({
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,
        direction: 'ltr',
        textFormat: 0,
        children: [{ type: 'text', text, format: 0, style: '', mode: 'normal', detail: 0, version: 1 }],
      })),
    },
  }
}
