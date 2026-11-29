import { useState } from 'react';
import { navigate } from '../../app/router.ts';
import { useApp } from '../../app/store.tsx';
import { IconInfo, IconMoon } from '../../ui/Icons.tsx';
import { Flank } from '../../ui/Ornaments.tsx';
import { cardSrc } from '../../ui/OracleCard.tsx';
import { useToast } from '../../ui/feedback.tsx';

/* ----------------------------------------------------------------- Welcome */

export function Welcome() {
  const { t, actions } = useApp();
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const skip = async () => {
    setBusy(true);
    try {
      await actions.skipOnboarding();
      navigate('/today', { replace: true });
    } catch {
      toast(t.errors.writeFailed, 'error');
      setBusy(false);
    }
  };
  return (
    <div className="screen screen--center welcome">
      <div className="welcome__fan rise" aria-hidden="true">
        <span className="welcome__ring" />
        <img src={cardSrc('card-back', true)} alt="" className="welcome__card welcome__card--l" />
        <img src={cardSrc('card-back', true)} alt="" className="welcome__card welcome__card--r" />
        <img src={cardSrc('card-back')} alt="" className="welcome__card welcome__card--c" />
      </div>
      <p className="welcome__wordmark rise rise-1" aria-hidden="true">
        {t.common.appName}
      </p>
      <Flank className="screen-head__flank rise rise-1">{t.welcome.eyebrow}</Flank>
      <h1 className="display h1 welcome__title rise rise-2" tabIndex={-1}>
        {t.welcome.title}
      </h1>
      <p className="lead welcome__body rise rise-3">{t.welcome.body}</p>
      <p className="notice welcome__note rise rise-3">
        <IconInfo size={18} />
        <span>{t.welcome.symbolic}</span>
      </p>
      <div className="btn-stack welcome__actions rise rise-4">
        <button type="button" className="btn btn--primary btn--block" onClick={() => navigate('/onboarding/1')}>
          {t.welcome.start}
        </button>
        <p className="small welcome__privacy">
          <IconMoon size={14} /> {t.welcome.privacy}
        </p>
        <button type="button" className="btn btn--quiet" onClick={skip} disabled={busy}>
          {t.welcome.skipAll}
        </button>
      </div>
    </div>
  );
}
