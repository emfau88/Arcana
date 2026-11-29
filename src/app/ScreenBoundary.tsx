import { Component, type ErrorInfo, type ReactNode } from 'react';
import { ModuleLoadError } from '../content/modules/registry.ts';
import { ChunkLoadError } from './chunk.tsx';

interface BoundaryTexts {
  title: string;
  body: string;
  action: string;
}

/**
 * Error boundary around each screen (audit F-18). A screen chunk or text module that cannot be
 * loaded (offline before the prefetch) shows the content error with "Reload". Any other error is a
 * bug, for example from a broken record: reloading would only show it again, so it offers the way
 * to "Heute" and writes the error to the console. On "Heute" itself the way out is a reload (the
 * tab bar stays usable in both cases). The boundary is keyed by the route, so leaving resets it.
 */
export class ScreenBoundary extends Component<
  { load: BoundaryTexts; other: BoundaryTexts; atHome: boolean; onHome(): void; children: ReactNode },
  { error: unknown; failed: boolean }
> {
  override state = { error: null as unknown, failed: false };
  static getDerivedStateFromError(error: unknown) {
    return { error, failed: true };
  }
  override componentDidCatch(error: unknown, info: ErrorInfo) {
    if (isLoadError(error)) return;
    // One string, so the Android log shows the message and not "[object Object]" (B-04).
    console.error(`[screen] ${error instanceof Error ? (error.stack ?? `${error.name}: ${error.message}`) : String(error)}${info.componentStack ?? ''}`);
  }
  override render() {
    if (!this.state.failed) return this.props.children;
    const load = isLoadError(this.state.error);
    const texts = load ? this.props.load : this.props.other;
    const home = !load && !this.props.atHome;
    return (
      <div className="screen screen--center">
        <div className="empty">
          <h1 className="display h2" tabIndex={-1}>
            {texts.title}
          </h1>
          <p className="muted">{texts.body}</p>
          <button type="button" className="btn btn--primary" onClick={home ? this.props.onHome : () => window.location.reload()}>
            {home ? texts.action : this.props.load.action}
          </button>
        </div>
      </div>
    );
  }
}

function isLoadError(error: unknown): boolean {
  return error instanceof ChunkLoadError || error instanceof ModuleLoadError;
}
