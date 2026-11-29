import { goBack, navigate, type ParsedRoute } from '../../app/router.ts';
import { useApp } from '../../app/store.tsx';
import { IconBack } from '../../ui/Icons.tsx';

/*
 * Back link and "not found" of the detail pages. Its own small file (B-08), so the screens that
 * use it do not pull the grimoire details and the oracle into their chunk.
 */

export function DetailHeader({ parsed }: { parsed: ParsedRoute }) {
  const { t } = useApp();
  return (
    <div className="detail__top">
      <button type="button" className="back-link" onClick={() => goBack(parsed)}>
        <IconBack size={20} /> {t.common.back}
      </button>
    </div>
  );
}

export function NotFound({ parsed }: { parsed: ParsedRoute }) {
  const { t } = useApp();
  return (
    <div className="screen detail">
      <DetailHeader parsed={parsed} />
      <div className="empty">
        <h1 className="display h2" tabIndex={-1}>
          {t.detail.notFound}
        </h1>
        <button type="button" className="btn btn--ghost" onClick={() => navigate('/grimoire', { replace: true })}>
          {t.detail.toGrimoire}
        </button>
      </div>
    </div>
  );
}
