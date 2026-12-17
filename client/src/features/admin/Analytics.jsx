import { useState } from 'react';
import { Link } from 'react-router-dom';
import AdminPage, { RequestState } from './AdminPage';
import AdminIcon from '../../shared/components/AdminIcon';
import { propertyImage, formatPrice } from '../../shared/utils/propertyImages';
import { label, nameOf } from './resources';
import { downloadCsv, useAdminData } from './adminData';

const indicators = [
  ['totalProperties','Total properties','home_work','/all-properties'],
  ['totalCustomers','Customers','group','/customer-management'],
  ['pendingViewings','Pending viewings','calendar_today','/admin-viewing-requests'],
  ['unreadEnquiries','Unread enquiries','mail','/all-enquiries'],
];
const keys = ['properties','registrations','enquiries','viewings','valuations','sales','rentals'];
const series = [['enquiries','var(--accent)'],['viewings','#cb9042'],['properties','#5778b3']];
const listingTypes = [
  ['residential-sale','Residential sale','var(--chart)'],['residential-rent','Residential rent','#519792'],
  ['commercial-sale','Commercial sale','#d6a45b'],['commercial-rent','Commercial rent','#a7b9d8'],
];

function Houses() {
  return <svg className="houses" viewBox="0 0 150 100" aria-hidden="true" stroke="currentColor" fill="none">
    <path d="M0 100V72l27-18 27 18v28M8 100V73l19-13 19 13v27M16 83h7v10h-7zM30 83h7v10h-7zM47 66V39L88 9l42 30v61M55 100V42l33-24 34 24v58M109 23V10h11v21M130 40h20M130 48h20M80 100V79q8-12 16 0v21"/>
    {[65,84,103,138].map(x=><path key={x} d={'M'+x+' 51h8v13h-8z m4 0v13 m-4-7h8'}/>)}
    <circle cx="88" cy="36" r="5"/>
  </svg>;
}

function Metrics({ kpis }) {
  return <div className="agency-kpis">{indicators.map(([key,title,icon,path]) =>
    <Link className="agency-kpi" to={path} key={key}>
      {key==='totalProperties' && <Houses />}
      <span className="kpi-icon"><AdminIcon name={icon} size={20} /></span>
      <div><span>{title}</span><strong>{kpis[key]?.toLocaleString() ?? '—'}</strong></div>
      <AdminIcon name="arrow" size={16} />
    </Link>)}</div>;
}

function Activity({ monthly, months, onPeriod }) {
  const [active,setActive] = useState(null);
  const [visible,setVisible] = useState(series.map(([key])=>key));
  const lines = series.filter(([key])=>visible.includes(key));
  const max = Math.max(1,...monthly.flatMap(row=>lines.map(([key])=>row[key] || 0)));
  const step = Math.max(1,Math.ceil(max/4));
  const x = i => monthly.length===1 ? 50 : 100*i/(monthly.length-1);
  const y = n => 100-100*(n || 0)/(4*step);
  return <section className="activity-panel">
    <div className="panel-heading"><h2>Monthly activity</h2>
      <select value={months} aria-label="Period" onChange={e=>onPeriod(e.target.value)}>
        {[3,6,12].map(n=><option key={n} value={n}>Last {n} months</option>)}
      </select>
    </div>
    <div className="legend">{series.map(([key,color])=><button key={key} aria-pressed={visible.includes(key)}
      onClick={()=>setVisible(v=>v.includes(key) ? (v.length>1 ? v.filter(s=>s!==key) : v) : [...v,key])}>
      <i style={{background:color}}/>{label(key)}</button>)}</div>
    <div className="activity-plot" onMouseLeave={()=>setActive(null)}>
      {[0,1,2,3,4].map(i=><div className="plot-rule" key={i} style={{bottom:i*25+'%'}}><span>{step*i}</span></div>)}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="activity-fill" x2="0" y2="1"><stop stopColor={lines[0][1]} stopOpacity=".16"/><stop offset="1" stopColor={lines[0][1]} stopOpacity=".01"/></linearGradient></defs>
        {lines.map(([key,color],idx)=>{
          const points=monthly.map((row,i)=>x(i)+','+y(row[key])).join(' ');
          return <g key={key}>
            {!idx && monthly.length>1 && <polygon points={'0,100 '+points+' 100,100'} fill="url(#activity-fill)"/>}
            <polyline points={points} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" vectorEffect="non-scaling-stroke"/>
          </g>;
        })}
      </svg>
      {monthly.map((row,i)=><button className="plot-month" key={row.label}
        aria-label={row.label+', '+lines.map(([k])=>k+' '+(row[k]??0)).join(', ')}
        style={{left:x(i)+'%',width:Math.min(25,100/Math.max(1,monthly.length-1))+'%'}}
        onMouseEnter={()=>setActive(i)} onFocus={()=>setActive(i)} onBlur={()=>setActive(null)} onClick={()=>setActive(i)}>
        {lines.map(([key,color])=><i key={key} style={{top:y(row[key])+'%',borderColor:color}}/>)}
        <span>{row.label.slice(0,monthly.length>6 ? 1 : 3)}</span>
      </button>)}
      {monthly[active] && <div className="plot-tip" style={{left:Math.max(20,Math.min(80,x(active)))+'%'}}>
        <b>{monthly[active].label}</b>{lines.map(([key])=><div key={key}>{label(key)} · {monthly[active][key]??0}</div>)}
      </div>}
    </div>
  </section>;
}

function Distribution({ counts }) {
  const total = Object.values(counts).reduce((a,b)=>a+b,0);
  const slices = listingTypes.map(([key,title,color],i)=>{
    const start=listingTypes.slice(0,i).reduce((sum,[k])=>sum+(counts[k]||0),0);
    const value=counts[key]||0;
    return {title,color,value,offset:start/(total||1)*100,share:value/(total||1)*100};
  });
  return <section className="mix-panel">
    <div className="panel-heading"><h2>Listings by type</h2><Link to="/all-properties" aria-label="View properties"><AdminIcon name="arrow"/></Link></div>
    <div className="mix-body">
      <div className="mix-chart">
        <svg viewBox="0 0 110 110" aria-hidden="true">
          <circle cx="55" cy="55" r="45" fill="none" stroke="var(--line)" strokeWidth="14"/>
          {slices.map(({title,color,share,offset})=>share>0 && <circle key={title} cx="55" cy="55" r="45" pathLength="100" transform="rotate(-90 55 55)"
            fill="none" stroke={color} strokeWidth="14" strokeDasharray={Math.max(share*.8,share-(share===100?0:0.7))+' 100'} strokeDashoffset={-offset}/>)}
        </svg>
        <div><strong>{total.toLocaleString()}</strong><small>Properties</small></div>
      </div>
      <div className="mix-list">{slices.map(({title,value,color})=>
        <div key={title}><i style={{background:color}}/>{title}<b>{value}</b></div>)}</div>
    </div>
  </section>;
}

function Recent({ title, path, link, list }) {
  const request=useAdminData(path);
  const isViewing=path==='viewings';
  return <section className="recent-panel">
    <div className="panel-heading"><h2>{title}</h2><Link to={list}>View all <AdminIcon name="arrow" size={15}/></Link></div>
    <RequestState request={request}>{rows=>{
      const entries=isViewing ? rows.filter(row=>row.preferredDate.slice(0,10)>=new Date().toISOString().slice(0,10) && !['Completed','Cancelled'].includes(row.status)) : rows;
      if(!entries.length) return <p className="load-message">No {title.toLowerCase()}.</p>;
      return entries.slice(0,4).map(row=>{
        const date=new Date(row.preferredDate || row.createdAt);
        const day=date.toLocaleDateString('en-GB',{day:'numeric',month:'short',timeZone:'UTC'});
        return <Link className="recent-row" key={row._id} to={link+'?id='+row._id}>
          {path==='properties' ? <img alt="" src={propertyImage(row)}/> : <span className="row-avatar">{isViewing ? day : nameOf(row).charAt(0)}</span>}
          <div><b>{isViewing ? row.property?.title || nameOf(row) : nameOf(row)}</b>
            <small>{isViewing ? row.preferredTimeSlot+' · '+nameOf(row) : path==='properties' ? [row.address?.area,row.propertyType].filter(Boolean).join(' · ') : row.subject || row.enquiryType}</small>
          </div>
          {path==='properties' && <strong>{formatPrice(row)}</strong>}
          <span className="row-status" data-status={row.status}>{row.status}</span>
        </Link>;
      });
    }}</RequestState>
  </section>;
}

export default function Analytics({ reports }) {
  const [today] = useState(() => new Date());
  const [months,setMonths]=useState(6);
  const request=useAdminData('stats?months='+months);
  return <AdminPage title={reports ? 'Reports and analytics' : 'Agency overview'}
    description={reports ? 'Review monthly activity across listings, customers and bookings.' : today.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
    actions={<Link className="action primary" to="/add-new-property"><AdminIcon name="plus"/>Add property</Link>}>
    <RequestState request={request}>{({kpis,monthly,listingsByType})=><>
      <Metrics kpis={kpis}/>
      <div className="analytics-grid">
        <Activity monthly={monthly} months={months} onPeriod={setMonths}/>
        <Distribution counts={listingsByType}/>
      </div>
      {!reports && <div className="analytics-grid">
        <Recent title="Recent properties" path="properties" link="/admin-property-details" list="/all-properties"/>
        <Recent title="Upcoming viewings" path="viewings" link="/admin-viewing-details" list="/viewing-calendar"/>
      </div>}
      {!reports && <Recent title="Recent enquiries" path="enquiries" link="/admin-enquiry-details" list="/all-enquiries"/>}
      <section>
        <div className="panel-heading"><h2>Activity breakdown</h2>
          <div className="report-actions">
            <button onClick={()=>downloadCsv('activity',[['Month',...keys],...monthly.map(row=>[row.label,...keys.map(k=>row[k])])])}><AdminIcon name="download" size={16}/> Export CSV</button>
            <button onClick={()=>window.print()}><AdminIcon name="print" size={16}/> Print</button>
          </div>
        </div>
        <div className="report-totals">{Object.entries(kpis).filter(([k])=>!indicators.some(([id])=>id===k)).map(([k,v])=><div key={k}>{label(k)}<strong>{v}</strong></div>)}</div>
        <table><thead><tr><th>Month</th>{keys.map(k=><th key={k}>{label(k)}</th>)}</tr></thead>
          <tbody>{monthly.map(row=><tr key={row.label}><td>{row.label}</td>{keys.map(k=><td key={k}>{row[k]}</td>)}</tr>)}</tbody></table>
        <small>Months use UTC. Sales and rentals include listings still marked sold or rented. Older listings without a completion date appear only in totals.</small>
      </section>
    </>}</RequestState>
  </AdminPage>;
}
