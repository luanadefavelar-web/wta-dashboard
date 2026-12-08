import React from 'react';
import {VegaChart} from '@malloyyo/dashboard';
import EvaluationLayout from '../components/evaluation-ui.jsx';
function Chart({rows,detailed}) {
 const compact=[{field:'surface',title:'Surface'},{field:'mae_delta',title:'B − A (min)',format:'+.3f'}];
 const context=[...compact,{field:'mae_a',title:'A MAE (min)',format:'.2f'},{field:'mae_b',title:'B MAE (min)',format:'.2f'},{field:'test_n',title:'Test matches n',format:',d'}];
 const spec={width:'container',height:260,mark:{type:'bar',color:'#2563eb',cornerRadiusEnd:3},encoding:{y:{field:'surface',type:'nominal',sort:{field:'mae_delta',order:'ascending'},title:null},x:{field:'mae_delta',type:'quantitative',title:'Change in absolute error: B − A (min)',scale:{zero:true}},tooltip:detailed?context:compact}};
 return <VegaChart spec={spec} data={rows}/>;
}
export default function Dashboard({givens}) {return <EvaluationLayout givens={givens} layer="Vega-Lite" Chart={Chart}/>;}
