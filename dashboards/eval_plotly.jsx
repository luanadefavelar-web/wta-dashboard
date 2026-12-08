import React,{useRef,useEffect} from 'react';
import Plotly from 'plotly.js-dist-min';
import EvaluationLayout from '../components/evaluation-ui.jsx';
function Chart({rows,detailed}) {
 const ref=useRef(null);
 useEffect(()=>{
  if(!ref.current)return;
  Plotly.react(ref.current,[{type:'bar',orientation:'h',y:rows.map(r=>r.surface),x:rows.map(r=>r.mae_delta),marker:{color:'#2563eb'},customdata:rows.map(r=>[r.mae_a,r.mae_b,r.test_n]),hovertemplate:detailed?'<b>%{y}</b><br>B − A: %{x:+.3f} min<br>A MAE: %{customdata[0]:.2f} min<br>B MAE: %{customdata[1]:.2f} min<br>Test matches n: %{customdata[2]:,d}<extra></extra>':'%{y}<br>B − A: %{x:+.3f} min<extra></extra>'}],{height:330,margin:{l:60,r:20,t:20,b:70},xaxis:{title:{text:'Change in absolute error: B − A (min)'},zeroline:true,zerolinewidth:2,rangemode:'tozero'},yaxis:{autorange:'reversed'},paper_bgcolor:'#fff',plot_bgcolor:'#fff',font:{color:'#242424'}},{responsive:true,displaylogo:false});
  const el=ref.current; return ()=>Plotly.purge(el);
 },[rows,detailed]);
 return <div ref={ref} style={{width:'100%',minHeight:330}}/>;
}
export default function Dashboard({givens}) {return <EvaluationLayout givens={givens} layer="Plotly" Chart={Chart}/>;}
