import React, { useMemo, useState } from 'react'
import { Search, Atom, FlaskConical, Layers3, X, ChevronRight, Sparkles, Info, Github } from 'lucide-react'
import { elements } from './data/elements'

const categories = ['All elements', 'Alkali metal', 'Alkaline earth metal', 'Transition metal', 'Post-transition metal', 'Metalloid', 'Nonmetal', 'Halogen', 'Noble gas', 'Lanthanide', 'Actinide', 'Unknown']
const colors = {
  'Alkali metal':'alkali','Alkaline earth metal':'alkaline','Transition metal':'transition',
  'Post-transition metal':'post','Metalloid':'metalloid','Nonmetal':'nonmetal',
  'Halogen':'halogen','Noble gas':'noble','Lanthanide':'lanth','Actinide':'actinide','Unknown':'unknown'
}
const byPosition = new Map(elements.map(e => [`${e.period}-${e.group}`, e]))
const seriesPosition = e => {
  if (e.category === 'Lanthanide') return { gridColumn: e.number - 54, gridRow: 9 }
  if (e.category === 'Actinide') return { gridColumn: e.number - 86, gridRow: 10 }
  return { gridColumn: e.group, gridRow: e.period }
}

function ElementTile({ element, onClick, selected }) {
  return <button
    className={`element ${colors[element.category]} ${selected ? 'selected' : ''}`}
    style={seriesPosition(element)} onClick={() => onClick(element)}
    aria-label={`${element.name}, atomic number ${element.number}`}
  >
    <span className="atomic-number">{element.number}</span>
    <strong className="symbol">{element.symbol}</strong>
    <span className="element-name">{element.name}</span>
    <span className="atomic-mass">{element.mass}</span>
  </button>
}

function DetailPanel({ element, onClose }) {
  if (!element) return null
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}>
    <section className="detail-panel" role="dialog" aria-modal="true" aria-label={`${element.name} details`}>
      <button className="close-button" onClick={onClose} aria-label="Close details"><X size={19}/></button>
      <div className={`detail-hero ${colors[element.category]}`}>
        <span className="detail-number">ATOMIC NUMBER {element.number}</span>
        <div className="detail-symbol">{element.symbol}</div>
        <h2>{element.name}</h2>
        <span className="detail-category">{element.category}</span>
      </div>
      <div className="detail-content">
        <div className="stat-grid">
          <div className="stat"><span>Atomic mass</span><b>{element.mass} u</b></div>
          <div className="stat"><span>Period</span><b>{element.period}</b></div>
          <div className="stat"><span>Group</span><b>{element.group}</b></div>
          <div className="stat"><span>Atomic number</span><b>{element.number}</b></div>
        </div>
        <div className="detail-section"><h3><FlaskConical size={16}/> Electron configuration</h3><code>{element.configuration}</code></div>
        <div className="detail-section"><h3><Info size={16}/> About this element</h3><p>{element.summary}</p></div>
      </div>
    </section>
  </div>
}

export default function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All elements')
  const [selected, setSelected] = useState(null)
  const [view, setView] = useState('table')

  const filtered = useMemo(() => elements.filter(e => {
    const matchesCategory = category === 'All elements' || e.category === category
    const q = query.trim().toLowerCase()
    const matchesQuery = !q || [e.name, e.symbol, String(e.number), e.category].some(v => v.toLowerCase().includes(q))
    return matchesCategory && matchesQuery
  }), [query, category])
  const visible = new Set(filtered.map(e => e.number))

  return <main className="app-shell">
    <header className="topbar">
      {/*<a className="brand" href="#"><span className="brand-icon"><Atom size={22}/></span><span>elementa<span className="brand-dot">.</span></span></a> */}
      <div className="topbar-right"><span className="edition">THE INTERACTIVE PERIODIC TABLE</span><span className="live-dot"/></div>
    </header>

    <section className="hero">
      <div className="hero-copy">
        {/*<div className="eyebrow"><Sparkles size={14}/> EXPLORE THE BUILDING BLOCKS OF MATTER</div>
        <h1>The universe,<br/><em>element by element.</em></h1>  */}
        <p>Discover all 118 known elements. Search, explore families, and uncover the science behind everything.</p>
        <div className="hero-stats">
          <div><b>118</b><span>ELEMENTS</span></div><i/>
          <div><b>18</b><span>GROUPS</span></div><i/>
          <div><b>7</b><span>PERIODS</span></div>
        </div>  
      </div>
      <div className="orbital-art" aria-hidden="true">
        <div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit orbit-three"/>
        <div className="nucleus"><Atom size={55} strokeWidth={1.1}/></div>
        <span className="orbit-label label-one">e⁻</span><span className="orbit-label label-two">e⁻</span><span className="orbit-label label-three">e⁻</span>
      </div>
    </section>

    <section className="explorer">
      <div className="section-heading">
        <div><div className="eyebrow muted">THE ELEMENT LIBRARY</div><h2>Periodic table <span>of elements</span></h2></div>
        <div className="view-switch"><button className={view==='table'?'active':''} onClick={()=>setView('table')}><Layers3 size={15}/> Table</button><button className={view==='list'?'active':''} onClick={()=>setView('list')}>List</button></div>
      </div>
      <div className="toolbar">
        <label className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search by name, symbol, atomic number..."/>{query && <button onClick={()=>setQuery('')} aria-label="Clear search"><X size={16}/></button>}<kbd>⌘ K</kbd></label>
        <label className="filter-select"><span>FILTER</span><select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
        <span className="result-count">{filtered.length} / 118 elements</span>
      </div>

      {view === 'table' ? <div className="table-scroll"><div className="periodic-grid">
        {elements.map(e => <ElementTile key={e.number} element={e} selected={selected?.number===e.number} onClick={setSelected}/>)}
        <div className="series-label lanth-label">57–71&nbsp; LANTHANIDES</div><div className="series-label act-label">89–103&nbsp; ACTINIDES</div>
        {elements.filter(e=>!visible.has(e.number)).map(e=><div key={`ghost-${e.number}`} className="filtered-placeholder" style={seriesPosition(e)}/>)}
      </div></div> : <div className="element-list">{filtered.map(e=><button key={e.number} className="list-row" onClick={()=>setSelected(e)}><span className={`list-symbol ${colors[e.category]}`}>{e.symbol}</span><span className="list-name"><b>{e.name}</b><small>{e.category}</small></span><span className="list-number">#{e.number}</span><span className="list-mass">{e.mass} u</span><ChevronRight size={16}/></button>)}</div>}

      <div className="legend-wrap"><div className="legend-title">ELEMENT FAMILIES</div><div className="legend">{Object.entries(colors).map(([name, cls])=><button key={name} onClick={()=>setCategory(category===name?'All elements':name)} className={category===name?'legend-active':''}><i className={cls}/>{name}</button>)}</div></div>
    </section>
    <footer>
      {/*<div className="footer-brand"><Atom size={17}/> elementa<span>.</span></div> */}
      <p>Built for the curious. Explore responsibly.</p><span>CHEMISTRY · SCIENCE · DISCOVERY</span></footer>
    <DetailPanel element={selected} onClose={()=>setSelected(null)}/>
  </main>
}