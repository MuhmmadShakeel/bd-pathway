import {ListChecks,UsersRound,Route} from "lucide-react"; import OwnerPortrait from "./owner-portrait";
const values=[{icon:ListChecks,title:"Clear scope",text:"Define the work, responsibilities and expected deliverables together."},{icon:UsersRound,title:"Human judgment",text:"Use AI as an assistant while people remain responsible for decisions."},{icon:Route,title:"Practical progress",text:"Review activity, learn from the work and agree on what comes next."}];
export default function Values(){return <section className="section"><div className="container"><h2>Clarity at every step.</h2><div className="owner-layout"><div className="owner-introduction"><h3>Muahmmad Burhan Tariq</h3><p className="owner-role">Owner, The BD Pathway</p><p>As the owner of The BD Pathway, Muahmmad Burhan Tariq leads a business focused on helping clients find a clearer path forward through human-led business development, sales and growth support.</p></div><OwnerPortrait/></div><div className="three-grid values owner-values">{values.map(({icon:Icon,title,text},i)=><article key={title} data-aos={i===1?"fade-left":"fade-up"} data-aos-delay={i*80}><Icon size={27} className="owner-value-icon"/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>}




