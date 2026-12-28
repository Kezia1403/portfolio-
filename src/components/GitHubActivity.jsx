import { useEffect, useState } from 'react';
import { profile } from '../data/profile.js';

const user = profile.github.split('/').filter(Boolean).pop();
// Real data, fetched in the visitor's browser from a free third-party service.
export default function GitHubActivity() {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    fetch(`https://github-contributions-api.jogruber.de/v4/${user}?y=last`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => live && (Array.isArray(d.contributions) ? setData(d) : setFailed(true)))
      .catch(() => live && setFailed(true));
    return () => { live = false; };
  }, []);
  const pad = data?.contributions.length ? new Date(`${data.contributions[0].date}T00:00:00Z`).getUTCDay() : 0;
  const months = [];
  data?.contributions.forEach((d, i) => {
    if (!d.date.endsWith('-01')) return;
    months.push([Math.floor((i + pad) / 7), new Date(`${d.date}T00:00:00Z`).toLocaleString('en', { month: 'short', timeZone: 'UTC' })]);
  });
  return (
    <div className="activity">
      <div className="activity-top">
        <div><h2>Build log / GitHub</h2><p>@{user}{data && ` · ${data.total.lastYear} contributions in the last year`}</p></div>
        <a className="btn btn-small btn-outline" href={profile.github} target="_blank" rel="noreferrer">Open GitHub ↗</a>
      </div>
      {data ? (
        <>
          <div className="heat-scroll" role="img" aria-label={`${data.total.lastYear} GitHub contributions in the last year`} tabIndex={0}>
            <div className="heat-inner">
              <div className="months">{months.map(([week, name]) => <span key={week} style={{ left: week * 17 }}>{name}</span>)}</div>
              <div className="days"><span>Mon</span><span>Wed</span><span>Fri</span></div>
              <div className="heat">
                {Array.from({ length: pad }, (_, i) => <i key={`p${i}`} className="blank" />)}
                {data.contributions.map((d, i) => <i key={d.date} className={`l${d.level}`} title={`${d.date}: ${d.count}`} style={{ animationDelay: `${Math.floor(i / 7) * 18}ms` }} />)}
              </div>
            </div>
          </div>
          <p className="legend">Less {[0, 1, 2, 3, 4].map((l) => <i key={l} className={`l${l}`} />)} More</p>
        </>
      ) : <p className="activity-note">{failed ? 'The activity graph could not be loaded here. See it on GitHub.' : 'Loading activity…'}</p>}
    </div>
  );
}
