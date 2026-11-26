# Growth Planner canonical field names & mapping — binding implementation appendix

This resolves differences between early prose and `GROWTH_PLANNER_RULES.json`/`GROWTH_PLANNER_REFERENCE.mjs`. Implement these canonical names only; accept legacy prose labels as documentation aliases, not distinct fields.

| Canonical field | Earlier prose variants | Validation / meaning |
|---|---|---|
| `audience` | visitor type | `business` or `individual` |
| `goal_primary` | primary objective | `leads`, `sales`, `gtm`, `partnerships`, `marketing`, `freelancing`, `training` |
| `offer_status` | `offer_readiness` | `market_ready`, `planned`, `under_test`, `unknown` |
| `delivery_capacity` | fulfilment readiness | `yes`, `limited`, `no`, `unknown` |
| `target_markets` | `markets` | list of validated market/country labels, max 5 |
| `support_level` | `level_of_support` | `focused`, `managed`, `full_cycle` |
| `timeline` | starting date | approved enum or text length limited by server |
| `optional_budget_band` | `budget_band`, `investment_range` | optional category ONLY; never a generated price |
| `current_channels` | outreach channels | array of approved channel enums |
| `compliance_flags` | regulated/legal | array of known flags; never infer confirmed licensing |

**Fields in output**: `recommended_tier`, `service_ids`, `rationale`, `readiness_gates`, `three_month_plan`, `client_inputs_needed`, `price:null`, `disclosure`. Public UI may relabel these but may not invent prices or results.

**Input resilience**: sanitize types, upper bounds, arrays and unknown values both on client and server. Anonymous planner result must work without consented contact details. Recommender in archive is reference business logic, not a working website or security boundary.
