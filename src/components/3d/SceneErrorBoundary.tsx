import { Component, type ReactNode } from 'react'
import StaticFallback from './StaticFallback'
import type { SectionAccent } from '../../lib/theme'

interface Props {
  accent: SectionAccent
  children: ReactNode
}

interface State {
  hasError: boolean
}

export default class SceneErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error: unknown) {
    // eslint-disable-next-line no-console
    console.warn('3D scene failed, falling back to static background:', error)
  }

  render() {
    if (this.state.hasError) return <StaticFallback accent={this.props.accent} />
    return this.props.children
  }
}
