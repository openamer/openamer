import { Component, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  /** Rendered in place of the subtree when a render throws. */
  fallback: ReactNode
  /** Changing this clears a caught error (e.g. new source for a re-parse). */
  resetKey?: string
}

interface State {
  failed: boolean
}

/**
 * Boundary around one rich renderer (Mermaid parse, malformed SVG, a provider
 * widget that blows up). The blast radius is a single self-contained block, so
 * every render error is caught here rather than bubbling to the message tree:
 * the block degrades to `fallback` (typically its own source) and is retried
 * once `resetKey` names a different input.
 */
export class RichBoundary extends Component<Props, State> {
  state: State = { failed: false }

  static getDerivedStateFromError(): State {
    return { failed: true }
  }

  componentDidUpdate(previous: Props) {
    const recovered = this.state.failed && previous.resetKey !== this.props.resetKey

    if (recovered) {
      this.setState({ failed: false })
    }
  }

  render(): ReactNode {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
