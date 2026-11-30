import './app/head-start.ts';
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/screens.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App.tsx';
import { AppProvider } from './app/store.tsx';
import { ToastProvider } from './ui/feedback.tsx';
import { applyTextZoom } from './platform/textZoom.ts';
import { trackWorldHeight } from './platform/worldHeight.ts';
import { NoShop, TestShop } from './domain/shop.ts';
import { isNative, platformName } from './platform/native.ts';
import { PlayShop } from './platform/play-shop.ts';

const container = document.getElementById('root');
if (!container) throw new Error('#root missing');
applyTextZoom();
trackWorldHeight();
// V08: nothing is sold in the browser (M6). `VITE_SHOP=test` builds a shop without a store for
// E2E and screenshots; the constant is replaced at build time, so the test shop is not shipped.
// In the Android app the shop is Google Play Billing (V08.3).
const shop = import.meta.env.VITE_SHOP === 'test' ? TestShop({ storage: window.sessionStorage }) : isNative() && platformName() === 'android' ? PlayShop() : NoShop;

createRoot(container).render(
  <StrictMode>
    <AppProvider shop={shop}>
      <ToastProvider>
        <div className="world">
          <div className="world__aside" aria-hidden="true" />
          <App />
        </div>
      </ToastProvider>
    </AppProvider>
  </StrictMode>,
);
