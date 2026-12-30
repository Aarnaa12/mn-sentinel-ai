import { useState } from 'react';
import { Activity, Atom, Box, ChevronDown, CircleHelp, Database, FileText, Layers3, MapPin, Menu, Mountain, Search, Settings2, ShieldCheck, Signal, SlidersHorizontal } from 'lucide-react';

type Module = 'Mission Control' | 'Geospatial Intelligence' | 'Spectral Analysis' | 'Prospectivity' | 'Data Observatory' | 'Reports & Findings';
const modules: { name: Module; icon: typeof Box }[] = [
  { name: 'Mission Control', icon: Activity },
  { name: 'Geospatial Intelligence', icon: MapPin },
  { name: 'Spectral Analysis', icon: Atom },
  { name: 'Prospectivity', icon: Layers3 },
  { name: 'Data Observatory', icon: Database },
  { name: 'Reports & Findings', icon: FileText },
];

function TerrainMap() {
  return <div className="map-stage" aria-label="Illustrative simulated terrain map of Kalahandi">
    <div className="map-art"><div className="terrain t1"/><div className="terrain t2"/><div className="terrain t3"/>
      <svg className="study-boundary" viewBox="0 0 700 500" preserveAspectRatio="none" aria-hidden="true"><path d="M340 25 390 48 425 40 458 70 495 79 522 126 550 148 535 190 553 235 523 270 506 315 466 330 447 380 409 400 384 452 337 444 302 465 266 438 230 446 210 410 168 398 151 365 119 340 132 300 109 270 130 238 123 201 158 187 175 151 212 149 226 114 260 102 277 65 311 69Z"/></svg>
      <div className="map-label"><span className="place-dot"/> Kalahandi</div><div className="north">N<span>↑</span></div>
      <div className="scale"><span>0</span><i/><span>10</span><i/><span>20 km</span></div>
      <div className="map-note"><span className="boundary-key"/> Study area boundary · illustrative</div>
    </div>
    <div className="map-controls"><button title="Zoom in" aria-label="Zoom in">+</button><button title="Zoom out" aria-label="Zoom out">−</button><button title="Map settings" aria-label="Map settings"><Settings2 size={15}/></button></div>
  </div>;
}

export default function App() {
  const [active, setActive] = useState<Module>('Geospatial Intelligence');
  const [layers, setLayers] = useState({ imagery: true, geology: true, prospectivity: false });
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const toggle = (key: keyof typeof layers) => setLayers(v => ({ ...v, [key]: !v[key] }));
  return <div className="app-shell">
    <header className="topbar"><div className="brand">ORESPACE <b>AI</b></div><span className="top-divider"/><div className="product-name">Mn-Sentinel</div><span className="crumb-divider">/</span><div className="current-module">{active}</div>
      <div className="study-select"><span>STUDY AREA</span><button onClick={() => setMenuOpen(!menuOpen)}>Kalahandi, Odisha <ChevronDown size={14}/></button>{menuOpen && <div className="dropdown">Kalahandi, Odisha <small>Current study area</small></div>}</div>
      <div className="top-actions"><label className="search"><Search size={14}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search workspace"/></label><button className="icon-button" aria-label="Help"><CircleHelp size={17}/></button><div className="status"><span/> LOCAL PROTOTYPE</div></div>
    </header>
    <aside className="sidebar"><div className="nav-caption">WORKSPACE</div>{modules.map(item => { const Icon = item.icon; return <button key={item.name} className={`nav-item ${active === item.name ? 'selected' : ''}`} onClick={() => setActive(item.name)}><Icon size={17}/><span>{item.name}</span>{active === item.name && <i/>}</button>; })}<div className="side-bottom"><div className="side-rule"/><div className="data-integrity"><ShieldCheck size={15}/><span>Evidence labels active</span></div><div className="version">ORESPACE · DESIGN BUILD 0.1</div></div></aside>
    <main className="main-content"><div className="page-heading"><div><div className="eyebrow">ORESPACE AI / MN-SENTINEL</div><h1>{active}</h1><p>Study area <b>Kalahandi, Odisha</b><span>·</span> Design prototype</p></div><button className="filter-btn"><SlidersHorizontal size={15}/> View settings</button></div>
      {active === 'Geospatial Intelligence' ? <div className="workspace-grid"><section className="map-panel"><div className="panel-head"><div><h2>Regional overview</h2><p>Map content is illustrative; no verified imagery is connected.</p></div><div className="scene-tag"><Signal size={13}/> DEMO VIEW</div></div><div className="map-layout"><div className="layer-panel"><div className="layer-title">MAP LAYERS <span>03</span></div><div className="layer-group">BASE DATA</div><Layer name="Satellite imagery" detail="Illustrative raster" checked={layers.imagery} onClick={() => toggle('imagery')}/><Layer name="Geological context" detail="Demo overlay" checked={layers.geology} onClick={() => toggle('geology')}/><div className="layer-group space-top">ANALYSIS</div><Layer name="Mn suitability" detail="No model run" checked={layers.prospectivity} onClick={() => toggle('prospectivity')}/><div className="layer-warning">{layers.prospectivity ? 'No prospectivity model is connected.' : 'No model output available'}</div><div className="opacity-row">LAYER OPACITY <b>72%</b></div><div className="opacity-track"><i/></div></div><TerrainMap/></div><div className="panel-foot"><span><i className="green-dot"/> DEMONSTRATION UI</span><span>Coordinate reference system: WGS 84 (display concept)</span></div></section>
        <aside className="inspector"><div className="inspector-head"><div><div className="eyebrow">REGION INSPECTOR</div><h2>Study area</h2></div><button className="icon-button" aria-label="Inspector options"><Menu size={16}/></button></div><div className="region-name"><Mountain size={17}/><div><b>Kalahandi</b><small>Odisha, India</small></div></div><div className="detail-block"><div className="detail-label">BOUNDARY</div><div className="detail-value">Illustrative outline</div><small>Replace with an approved study geometry</small></div><div className="detail-block"><div className="detail-label">DATA AVAILABILITY</div><DataRow name="Satellite imagery" value="Not connected"/><DataRow name="Geological source" value="Not connected"/><DataRow name="Prospectivity model" value="Not run"/></div><div className="integrity-box"><ShieldCheck size={16}/><div><b>Evidence status</b><p>All map details in this prototype are simulated.</p></div></div><button className="outline-action" onClick={() => setActive('Data Observatory')}>Review data sources <span>→</span></button></aside></div> : <ModuleView active={active} setActive={setActive}/>}
    </main>
    <footer className="statusbar"><span className="status-led"/> <b>DEMONSTRATION DATA</b><span className="status-sep"/> No satellite, geological, or model integrations connected<span className="status-spacer"/> Mn-Sentinel · Local design prototype</footer>
  </div>;
}
function Layer({name,detail,checked,onClick}:{name:string;detail:string;checked:boolean;onClick:()=>void}) { return <button className="layer-row" onClick={onClick}><span className={`toggle ${checked?'on':''}`}><i/></span><span className="layer-copy"><b>{name}</b><small>{detail}</small></span></button> }
function DataRow({name,value}:{name:string;value:string}) { return <div className="data-row"><span>{name}</span><b>{value}</b></div> }
function ModuleView({active,setActive}:{active:Module;setActive:(v:Module)=>void}) { const desc:Record<Module,string> = {'Mission Control':'Study area status and recent analysis activity.','Spectral Analysis':'Band and spectral tools will be designed around traceable scene inputs.','Prospectivity':'Model results will appear here only after a real analysis run.','Data Observatory':'Dataset catalogue and acquisition status for connected sources.','Reports & Findings':'Saved evidence-linked findings and export-ready summaries.','Geospatial Intelligence':''}; return <section className="empty-module"><div className="empty-icon"><Box size={23}/></div><div className="eyebrow">DESIGN BUILD · MODULE FRAME</div><h2>{active}</h2><p>{desc[active]}</p><div className="empty-note"><ShieldCheck size={16}/> This area is a design scaffold. No datasets, model outputs, or backend services are connected.</div><button className="outline-action" onClick={() => setActive('Geospatial Intelligence')}>Return to map workspace <span>→</span></button></section> }
