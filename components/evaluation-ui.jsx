import React, {useState} from 'react';
import {Controls, useQuery, useUrlState} from '@malloyyo/dashboard';
export const number = (v,d=2) => v == null || !Number.isFinite(Number(v)) ? '—' : Number(v).toFixed(d);
const pct = v => v == null ? '—' : `${number(v*100)}%`;
export function SurfaceBars({rows=[],detailed=true}) {
  const [hover,setHover]=useState(null);
  const extent=Math.max(.1,...rows.map(r=>Math.abs(r.mae_delta)))*1.18;
  const x=v=>350+(v/extent)*260;
  return <div>
    <svg viewBox={`0 0 720 ${rows.length*66+80}`} style={{width:'100%',maxHeight:380}} role="img" aria-label="Change in mean absolute error by surface. Negative favors Model B.">
      <line x1="350" x2="350" y1="10" y2={rows.length*66+20} stroke="var(--dash-muted)"/>
      {rows.map((r,i)=><g key={r.surface} tabIndex="0" role="img" aria-label={tooltip(r,detailed)} onFocus={()=>setHover(r)} onBlur={()=>setHover(null)} onMouseEnter={()=>setHover(r)} onMouseLeave={()=>setHover(null)}>
        <title>{tooltip(r,detailed)}</title>
        <text x="12" y={i*66+39} fill="currentColor" fontSize="16">{r.surface}</text>
        <rect x={Math.min(350,x(r.mae_delta))} y={i*66+17} width={Math.max(1,Math.abs(x(r.mae_delta)-350))} height="30" rx="3" fill="#2563eb"/>
        <text x={r.mae_delta<0 ? x(r.mae_delta)-8 : x(r.mae_delta)+8} y={i*66+38} textAnchor={r.mae_delta<0?'end':'start'} fill="currentColor" fontSize="14">{r.mae_delta>0?'+':''}{number(r.mae_delta,3)}</text>
      </g>)}
      <text x="90" y={rows.length*66+52} fill="currentColor" fontSize="11">← Surface average is more accurate</text>
      <text x="350" y={rows.length*66+52} fill="currentColor" textAnchor="middle" fontSize="13">0</text>
      <text x="610" y={rows.length*66+52} textAnchor="end" fill="currentColor" fontSize="11">Overall average is more accurate →</text>
    </svg>
    <p aria-live="polite" style={{minHeight:48,color:'var(--dash-muted)'}}>{hover ? tooltip(hover,detailed) : 'Hover over a bar, or use Tab, for details. To select a surface, use the Surface menu above.'}</p>
  </div>;
}
export function tooltip(r,detailed) {
 const delta=`${r.surface}: B − A error = ${number(r.mae_delta,3)} min`;
 return detailed?`${delta}. A: ${number(r.mae_a)} min; B: ${number(r.mae_b)} min. ${Number(r.test_n).toLocaleString()} matches. ${r.mae_delta<0?'B reduces':'B increases'} average absolute error.`:delta;
}
function Scorecards({r}) {
 const cards=[['Average prediction error (MAE)',r.mae_a,r.mae_b,r.mae_delta,'min',false],['Error with extra weight on large misses (RMSE)',r.rmse_a,r.rmse_b,r.rmse_delta,'min',false],['Within 30 minutes',r.within_30_a,r.within_30_b,r.within_30_delta,'pp',true]];
 return <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(235px,1fr))',gap:16,margin:'24px 0'}}>
  {cards.map(([title,a,b,delta,unit,rate])=><section key={title} style={{border:'1px solid var(--dash-border)',borderRadius:12,padding:20,background:'var(--dash-control-bg)'}}>
   <h2 style={{fontSize:16,margin:'0 0 18px'}}>{title}</h2>
   <div style={{color:'var(--dash-muted)'}}>A · Overall average <strong>{rate?pct(a):number(a)+' min'}</strong></div>
   <div style={{marginTop:12,color:'#2563eb'}}>B · Surface average <strong style={{fontSize:28}}>{rate?pct(b):number(b)}</strong>{!rate?' min':''}</div>
   <p style={{fontSize:13}}>B − A: {delta>0?'+':''}{number(rate?delta*100:delta,rate?2:3)} {unit} · {rate?'higher is better':'lower is better'}</p>
   <small>Same n = {Number(r.test_n).toLocaleString()} test matches</small>
  </section>)}
 </div>;
}
export default function EvaluationLayout({givens,layer,Chart,main=false}) {
 const totals=useQuery({query:'scorecard',givens});
 const segments=useQuery({query:'surface_comparison',givens});
 const [mode,setMode]=useUrlState('tooltip','context');
 const detailed=mode==='context';
 const rows=segments.rows||[];
 const r=totals.rows?.[0];
 const loading=totals.loading||segments.loading;
 const error=totals.error||segments.error;
 return <main style={{maxWidth:1100,margin:'0 auto',padding:'28px 24px 40px',color:'var(--dash-fg)'}}>
  <p style={{letterSpacing:2,fontSize:12,color:'var(--dash-muted)'}}>WTA · DURATION PLANNING · 2019 TEST SET</p>
  <h1 style={{fontSize:'clamp(28px,4vw,42px)',margin:'12px 0'}}>Does surface improve match scheduling?</h1>
  <p>Compare one overall average (A) with surface-specific averages (B). Trained on 2016–2018; tested on 2019.</p>
  <Controls/>
  {error?<p role="alert">Unable to load evaluation: {String(error.message||error)}</p>:loading?<p role="status">Calculating metrics…</p>:!r||!Number(r.test_n)?<p>No valid 2019 durations match these filters. Reset the filters to continue.</p>:<>
   {main&&<>
    <section style={{marginTop:24,padding:18,borderLeft:'4px solid #2563eb',background:'var(--dash-control-bg)'}}>
      <h2 style={{fontSize:20,marginTop:0}}>Recommendation for the full test set</h2>
      <p>Use one overall average as a starting estimate: both models miss by about 25.64 minutes on average. Surface-specific averages add very little overall accuracy. A match can still run much longer than either estimate.</p>
    </section>
    <Scorecards r={r}/>
    <p style={{fontSize:14}}><strong>Reading the metrics:</strong> MAE is the average size of a prediction mistake in minutes. RMSE gives extra weight to larger mistakes. “Within 30 minutes” counts predictions no more than 30 minutes from the actual duration. “pp” means percentage points.</p>
   </>}
   <section style={{border:'1px solid var(--dash-border)',borderRadius:12,padding:24,marginTop:24}}>
    <h2 style={{marginTop:0}}>{main?(Math.abs(r.mae_delta)<.1?'Surface changes average error by less than 0.1 minute':r.mae_delta<0?'Surface reduces average error in this selection':'The overall average has lower error in this selection'):'Where does the surface model help?'}</h2>
    <p style={{color:'var(--dash-muted)'}}>How much does using surface change the average prediction mistake? B − A, in minutes. Based on {Number(r.test_n).toLocaleString()} matches.</p>
    <p><strong>Left / negative:</strong> the surface average makes smaller mistakes. <strong>Right / positive:</strong> the overall average makes smaller mistakes. These bars compare prediction errors, not match lengths.</p>
    <label style={{display:'block',margin:'16px 0'}}>Mouse-over detail: <select value={mode} onChange={e=>setMode(e.target.value)} style={{padding:6}}><option value="context">Comparison + sample size</option><option value="compact">Difference only</option></select></label>
    <Chart rows={rows} detailed={detailed}/>
    <p style={{fontSize:12,color:'var(--dash-muted)'}}>Rendered with {layer}. All metrics and differences come from the same Malloy query.</p>
   </section>
   {main&&<>
    <section style={{marginTop:28,padding:20,border:'1px solid var(--dash-border)',borderRadius:12}}>
      <h2 style={{fontSize:20,marginTop:0}}>How often did matches last longer than predicted?</h2>
      <p><strong>A · Overall average: {pct(r.longer_than_pred_a)}</strong> <span style={{color:'#2563eb',marginLeft:16}}><strong>B · Surface average: {pct(r.longer_than_pred_b)}</strong></span></p>
      <p>Same {Number(r.test_n).toLocaleString()} selected test matches. A hit here means actual duration was strictly greater than the prediction; exactly equal durations do not count.</p>
      <p style={{fontSize:13,color:'var(--dash-muted)'}}>This shows underestimation frequency, not how many minutes a tournament schedule would run late. It does not determine a safe scheduling buffer.</p>
    </section>
    <section style={{marginTop:28}}><h2>Compare the evidence</h2><div style={{overflowX:'auto'}}><table style={{width:'100%',borderCollapse:'collapse',textAlign:'left'}}>
      <caption style={{textAlign:'left',marginBottom:12}}>Held-out matches by surface · errors in minutes</caption>
      <thead><tr>{['Surface','n','A MAE','B MAE','B − A','A RMSE','B RMSE','A within 30','B within 30'].map(c=><th key={c} style={{padding:10,borderBottom:'2px solid var(--dash-border)'}}>{c}</th>)}</tr></thead>
      <tbody>{rows.map(s=><tr key={s.surface}>{[s.surface,Number(s.test_n).toLocaleString(),number(s.mae_a),number(s.mae_b),number(s.mae_delta,3),number(s.rmse_a),number(s.rmse_b),pct(s.within_30_a),pct(s.within_30_b)].map((v,i)=><td key={i} style={{padding:10,borderBottom:'1px solid var(--dash-border)'}}>{v}</td>)}</tr>)}</tbody>
    </table></div></section>
    <section style={{marginTop:28,padding:20,borderLeft:'4px solid #2563eb',background:'var(--dash-control-bg)'}}><h2 style={{fontSize:20}}>Planning implication</h2>
     <p>Across the full test set, surface alone adds little predictive value. Keep the overall average as a simple starting estimate and monitor errors by surface. An average is not a guaranteed court slot: neither model puts even two-thirds of matches within 30 minutes overall.</p>
     <p style={{fontSize:13}}>These results do not estimate a safe schedule buffer or the cost of overruns. Test any scheduling policy prospectively before relying on it.</p>
    </section>
   </>}
  </>}
  <footer style={{marginTop:28,fontSize:13,color:'var(--dash-muted)'}}><p>Source: Jeff Sackmann / Tennis Abstract WTA results, 2015–2019. Positive recorded minutes only; retirements may be included. Years refer to tournament start. 2015 excluded from fitting because only 1 of 2,651 matches has usable duration. Historical results do not establish current performance.</p><p>Tournament codes: G Grand Slam · PM Premier Mandatory · P Premier · I International · F Finals/Elite Trophy · W WTA Finals · O Olympics · D Fed Cup.</p></footer>
 </main>;
}
