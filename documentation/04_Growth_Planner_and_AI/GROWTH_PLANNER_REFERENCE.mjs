/** The BD Pathway — deterministic client-side service matching reference.
 * This is a reference implementation, not a live backend or a pricing calculator.
 * Caller supplies the canonical service catalogue and verified user-selected answers.
 * Keep server-side validation; never transmit confidential fields to public analytics.
 */
export const servicesForGoal = Object.freeze({
  leads:['BD01','BD02','BD03','BD04','BD05','BD07','BD08','BD09'],
  sales:['SA01','SA02','SA03','SA04','SA05','SA06','SA07','SA08'],
  gtm:['GT01','GT02','GT03','GT04','GT05','GT06','GT07'],
  partnerships:['PT01','PT02','PT03','PT04'],
  marketing:['MK01','MK02','MK03','MK04','MK05','MK06','MK07','MK08','MK09','MK10','MK11','MK12'],
  freelancing:['IN01','IN02','IN03','TR01'],
  training:['TR01','TR02','TR03'],
});

const defaultPriority = {
  leads:['BD01','BD02','BD03','BD04'],
  sales:['SA02','SA01','SA03','SA07'],
  gtm:['GT01','GT02','GT06','GT03'],
  partnerships:['PT01','PT02','PT03'],
  marketing:['MK06','MK02','MK01','MK03'],
  freelancing:['IN01','IN02','IN03','TR01'],
  training:['TR01','TR02','TR03'],
};

/**
 * @param {object} input - intake answers
 * @param {Array<{id:string,name:string}>} catalogue - canonical 46 services
 */
export function recommendGrowthPath(input = {}, catalogue = []) {
  if (!Array.isArray(catalogue) || catalogue.length !== 46 || new Set(catalogue.map(x=>x.id)).size !== 46) {
    throw new Error('Canonical 46-service catalogue required.');
  }
  const ids = new Set(catalogue.map(x=>x.id));
  const goal = input.goal_primary in servicesForGoal ? input.goal_primary : 'leads';
  const person = input.audience === 'individual' || goal === 'freelancing';
  const ready = input.offer_status === 'market_ready' && ['yes','limited'].includes(input.delivery_capacity);
  const regulatedIndustry = ['finance','financial_services','fintech','healthcare','health_services','medical_services'].includes(String(input.industry || '').toLowerCase());
  const regulated = regulatedIndustry || (Array.isArray(input.compliance_flags) && input.compliance_flags.some(f=>['regulated_financial_or_health','regulated_finance','regulated_healthcare'].includes(f)));
  const complex = (input.target_markets || []).length > 1 || input.support_level === 'full_cycle';
  let tier = person ? 'Individual Services' : complex ? 'Pathway Enterprise' : input.support_level === 'managed' ? 'Pathway Growth' : 'Pathway Launch';
  const blockingGates=[];
  if (!person && !ready) blockingGates.push('Offer readiness and delivery capability need human review before acquisition outreach.');
  if (regulated) blockingGates.push('Relevant licensing and jurisdiction-specific compliance must be verified before regulated promotion.');
  let desired = person ? (goal === 'training' ? defaultPriority.training.slice() : defaultPriority.freelancing.slice()) : defaultPriority[goal].slice();
  if (goal === 'leads') {
    const channels = Array.isArray(input.current_channels) ? input.current_channels : [];
    if(channels.includes('calling')) desired.unshift('BD07');
    if(channels.includes('linkedin')) desired.unshift('BD02');
    if(channels.includes('email')) desired.unshift('BD03');
  }
  if (!person && (!ready || regulated)) {
    desired = goal === 'gtm' ? ['GT01','GT02','GT06'] : ['GT01','GT02','SA02'];
    tier = 'Discovery First';
  }
  const service_ids = [...new Set(desired)].filter(x=>ids.has(x)).slice(0,4);
  const three_month_plan = person ? [] : [
    {phase:'Month 1',focus:'Validate offer, ICP, channels, roles and readiness; scope setup.'},
    {phase:'Month 2',focus:'Execute approved acquisition or preparatory work; report and refine.'},
    {phase:'Month 3',focus:'Progress qualified pipeline or strategy validation; review and plan renewal.'},
  ];
  return {
    recommended_tier:tier,
    service_ids,
    rationale:`Indicative match for ${goal} based on selected scope and readiness; a human advisor must confirm final fit.`,
    readiness_gates:blockingGates,
    three_month_plan,
    client_inputs_needed:['Confirmed sellable offer','Target buyers/regions','Pricing authority and sales owner','Agreed resources, tools and privacy permissions'],
    price:null,
    disclosure:'Indicative service recommendation only. Not a quotation, commitment, revenue prediction or guaranteed result.'
  };
}
