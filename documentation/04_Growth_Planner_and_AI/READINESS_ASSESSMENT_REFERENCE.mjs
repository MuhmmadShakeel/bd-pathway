/** Transparent reference assessor; client must still validate inputs on server if a result is submitted. */
import {readFileSync} from 'node:fs';
const rules = JSON.parse(readFileSync(new URL('./READINESS_ASSESSMENT_RULES.json', import.meta.url)));
const cap = (v) => Math.min(2, Math.max(0, Number.isInteger(v)?v:0));
export function assessReadiness(answers = {}, flags = []) {
  const results = rules.questions.map(q => ({id:q.id,dimension:q.dimension,weight:q.weight,score:cap(answers[q.id])}));
  const max = rules.questions.reduce((n,q)=>n+2*q.weight,0);
  const got = results.reduce((n,q)=>n+q.score*q.weight,0);
  const percent = Math.round(100*got/max);
  const band = rules.bands.find(x=>percent>=x.min&&percent<=x.max);
  const top = results.filter(x=>x.score<2).sort((a,b)=>(2-b.score)*b.weight-(2-a.score)*a.weight).slice(0,3);
  const alert = Array.isArray(flags)?flags.filter(x=>rules.critical_independent_gates.includes(x)):[];
  const gate = results.filter(x=>['offer_clarity','delivery_capacity','sales_owner'].includes(x.id)&&x.score===0).map(x=>x.dimension+' requires human validation');
  return {readiness_percent:percent,readiness_band:band.label,dimension_scores:results,
    top_three_improvement_actions:top.map(x=>'Review '+x.dimension.toLowerCase()+' and document its owner, scope and next action.'),
    critical_gates:[...new Set([...gate,...alert])],recommended_next_step:alert.length||gate.length?'Discovery and readiness clarification':'Discuss a scoped engagement with a human BD advisor',
    disclosure:'Informational self-assessment only, not a verified business audit, quotation or guarantee.'};
}
