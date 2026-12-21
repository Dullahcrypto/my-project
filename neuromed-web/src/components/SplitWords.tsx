import { Fragment } from 'react'

/**
 * Wraps each word so it can rise into view, one after another, when a
 * parent gets the .is-in class (see .split-word in index.css).
 */
export function SplitWords({ text, step = 0.045, offset = 0 }: { text: string; step?: number; offset?: number }) {
  const words = text.split(' ')
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="split-word">
              <span style={{ ['--i' as string]: i + offset, ['--step' as string]: `${step}s` }}>{w}</span>
            </span>
            {i < words.length - 1 ? ' ' : ''}
          </Fragment>
        ))}
      </span>
    </>
  )
}
