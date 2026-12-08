import React from 'react';
import EvaluationLayout, {SurfaceBars} from '../components/evaluation-ui.jsx';
export default function Dashboard({givens}) { return <EvaluationLayout givens={givens} layer="React" Chart={SurfaceBars} main/>; }
