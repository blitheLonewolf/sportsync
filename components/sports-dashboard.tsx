'use client'

import { useMemo, useState } from 'react'
import {
  Activity,
  Award,
  BarChart3,
  Bell,
  CalendarDays,
  Check,
  ChevronDown,
  CircleHelp,
  ClipboardList,
  Clock3,
  Download,
  Flag,
  Gauge,
  LayoutDashboard,
  MapPin,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Shield,
  Trophy,
  UserRound,
  Users,
  X,
} from 'lucide-react'

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Athletes', icon: Users, count: '520' },
  { label: 'Teams', icon: Shield, count: '32' },
  { label: 'Sports', icon: Activity, count: '12' },
  { label: 'Tournaments', icon: Trophy },
  { label: 'Matches', icon: CalendarDays, active: true, count: '86' },
  { label: 'Venues', icon: MapPin },
  { label: 'Registrations', icon: ClipboardList, count: '24' },
]

const secondaryItems = [
  { label: 'Performance', icon: BarChart3 },
  { label: 'Achievements', icon: Award },
  { label: 'Reports', icon: Download },
]

const matches = [
  { id: 'M-042', sport: 'Cricket', tone: 'cricket', time: 'Today, 4:00 PM', venue: 'University Cricket Ground', home: 'SRM Warriors', away: 'SRM Titans', homeMark: 'SW', awayMark: 'ST', status: 'Upcoming', tournament: 'Inter-College Championship' },
  { id: 'M-043', sport: 'Basketball', tone: 'basketball', time: 'Today, 6:30 PM', venue: 'Indoor Sports Complex', home: 'SRM Kings', away: 'SRM Panthers', homeMark: 'SK', awayMark: 'SP', status: 'Upcoming', tournament: 'Summer League 2026' },
  { id: 'M-044', sport: 'Football', tone: 'football', time: 'Tomorrow, 3:30 PM', venue: 'University Football Field', home: 'SRM Warriors', away: 'SRM Knights', homeMark: 'SW', awayMark: 'SK', status: 'Upcoming', tournament: 'Inter-College Championship' },
  { id: 'M-041', sport: 'Volleyball', tone: 'volleyball', time: 'Yesterday, 5:00 PM', venue: 'Indoor Sports Complex', home: 'SRM Titans', away: 'SRM Kings', homeMark: 'ST', awayMark: 'SK', status: 'Completed', tournament: 'Summer League 2026', score: '2 — 1' },
]

const standings = [
  ['01', 'SRM Warriors', 'SW', '4', '4', '0', '8'],
  ['02', 'SRM Titans', 'ST', '4', '3', '1', '6'],
  ['03', 'SRM Kings', 'SK', '4', '1', '3', '2'],
  ['04', 'SRM Panthers', 'SP', '4', '0', '4', '0'],
]

function SportMark({ tone, children }: { tone: string; children: React.ReactNode }) {
  return <span className={`sport-mark ${tone}`}>{children}</span>
}

function StatCard({ label, value, change, icon: Icon }: { label: string; value: string; change: string; icon: typeof Users }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><span className="stat-icon"><Icon size={17} /></span></div><div className="stat-value">{value}</div><div className="stat-change"><span className="trend">↗</span> {change} <span className="muted">vs last month</span></div></div>
}

export default function SportsDashboard() {
  const [activeNav, setActiveNav] = useState('Overview')
  const [sportFilter, setSportFilter] = useState('All sports')
  const [statusFilter, setStatusFilter] = useState('All status')
  const [query, setQuery] = useState('')
  const [showSchedule, setShowSchedule] = useState(false)
  const [toast, setToast] = useState('')

  const filteredMatches = useMemo(() => matches.filter((match) => {
    const matchesSport = sportFilter === 'All sports' || match.sport === sportFilter
    const matchesStatus = statusFilter === 'All status' || match.status === statusFilter
    const matchesQuery = `${match.home} ${match.away} ${match.venue}`.toLowerCase().includes(query.toLowerCase())
    return matchesSport && matchesStatus && matchesQuery
  }), [sportFilter, statusFilter, query])

  function notify(message: string) {
    setToast(message)
    window.setTimeout(() => setToast(''), 3000)
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><Flag size={18} fill="currentColor" /></div><div><strong>SportSync</strong><span>Campus athletics</span></div></div>
      <div className="workspace"><span className="workspace-dot" /> SRM Institute of Science <ChevronDown size={14} /></div>
      <nav className="nav-section"><p>Workspace</p>{navItems.map(({ label, icon: Icon, count }) => <button key={label} className={`nav-item ${activeNav === label ? 'active' : ''}`} onClick={() => setActiveNav(label)}><Icon size={17} /><span>{label}</span>{count && <small>{count}</small>}</button>)}</nav>
      <nav className="nav-section secondary"><p>Insights</p>{secondaryItems.map(({ label, icon: Icon }) => <button key={label} className={`nav-item ${activeNav === label ? 'active' : ''}`} onClick={() => setActiveNav(label)}><Icon size={17} /><span>{label}</span></button>)}</nav>
      <div className="sidebar-bottom"><button className="nav-item"><Settings size={17} /><span>Settings</span></button><button className="nav-item"><CircleHelp size={17} /><span>Help center</span></button><div className="user-card"><div className="avatar">AS</div><div><strong>Arun Sharma</strong><span>Administrator</span></div><MoreHorizontal size={16} /></div></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><div className="breadcrumb"><span>Workspace</span><span>/</span><strong>{activeNav}</strong></div><div className="top-actions"><label className="search"><Search size={16} /><input placeholder="Search anything" value={query} onChange={(e) => setQuery(e.target.value)} /><kbd>⌘ K</kbd></label><button className="icon-button" aria-label="Notifications"><Bell size={18} /><i /></button><div className="top-avatar">AS</div></div></header>
      <div className="content-wrap">
        <section className="page-heading"><div><div className="eyebrow">MONDAY, 11 AUGUST 2026</div><h1>Good morning, Arun.</h1><p>Here&apos;s what&apos;s happening across campus sports today.</p></div><div className="heading-actions"><button className="button secondary-button" onClick={() => notify('Report export queued')}><Download size={16} /> Export report</button><button className="button primary-button" onClick={() => setShowSchedule(true)}><Plus size={17} /> Schedule match</button></div></section>
        <section className="stat-grid"><StatCard label="Total athletes" value="520" change="12.5%" icon={Users} /><StatCard label="Active teams" value="32" change="8.2%" icon={Shield} /><StatCard label="Upcoming matches" value="86" change="14.8%" icon={CalendarDays} /><StatCard label="Active sports" value="12" change="4.1%" icon={Activity} /></section>
        <section className="dashboard-grid"><div className="panel matches-panel"><div className="panel-heading"><div><h2>Upcoming matches</h2><p>Keep an eye on the next fixtures.</p></div><button className="text-button" onClick={() => setActiveNav('Matches')}>View all <span>→</span></button></div><div className="filter-row"><div className="select-wrap"><select value={sportFilter} onChange={(e) => setSportFilter(e.target.value)}><option>All sports</option><option>Cricket</option><option>Basketball</option><option>Football</option><option>Volleyball</option></select><ChevronDown size={14} /></div><div className="select-wrap"><select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}><option>All status</option><option>Upcoming</option><option>Completed</option></select><ChevronDown size={14} /></div><span className="result-count">{filteredMatches.length} fixtures</span></div><div className="match-list">{filteredMatches.slice(0, 3).map((match) => <div className="match-row" key={match.id}><SportMark tone={match.tone}>{match.sport.slice(0, 1)}</SportMark><div className="match-info"><div className="match-teams"><strong>{match.home}</strong><span>vs</span><strong>{match.away}</strong></div><div className="match-meta"><Clock3 size={13} /> {match.time} <span>·</span><MapPin size={13} /> {match.venue}</div></div><div className="match-status"><span className={`status-dot ${match.status === 'Completed' ? 'done' : ''}`} />{match.status}</div><button className="row-more" aria-label={`More options for ${match.id}`}><MoreHorizontal size={18} /></button></div>)}{filteredMatches.length === 0 && <div className="empty-state">No fixtures match those filters.</div>}</div></div>
        <div className="panel activity-panel"><div className="panel-heading"><div><h2>Activity overview</h2><p>Registrations across all tournaments.</p></div><button className="icon-button subtle"><MoreHorizontal size={18} /></button></div><div className="chart-wrap"><div className="chart-labels"><span>240</span><span>180</span><span>120</span><span>60</span><span>0</span></div><div className="chart"><div className="grid-lines"><i /><i /><i /><i /><i /></div><svg viewBox="0 0 500 180" preserveAspectRatio="none" aria-label="Registration activity chart"><path d="M0 150 C35 145, 48 125, 75 130 S110 145, 130 110 S170 90, 190 110 S220 105, 245 75 S275 88, 300 92 S325 48, 350 65 S380 95, 405 54 S445 20, 500 38" fill="none" stroke="currentColor" strokeWidth="3" /><path d="M0 150 C35 145, 48 125, 75 130 S110 145, 130 110 S170 90, 190 110 S220 105, 245 75 S275 88, 300 92 S325 48, 350 65 S380 95, 405 54 S445 20, 500 38 V180 H0Z" fill="currentColor" opacity=".08" /></svg><div className="chart-months"><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span></div></div></div><div className="chart-footer"><div><span className="legend-dot" /> Registrations</div><strong>+24.8% <span>vs last period</span></strong></div></div></section>
        <section className="lower-grid"><div className="panel standings-panel"><div className="panel-heading"><div><h2>Points table</h2><p>Inter-College Cricket Championship</p></div><button className="text-button" onClick={() => setActiveNav('Tournaments')}>Full table <span>→</span></button></div><div className="table-wrap"><table><thead><tr><th>#</th><th>Team</th><th>PL</th><th>W</th><th>L</th><th>PTS</th></tr></thead><tbody>{standings.map(([rank, name, mark, pl, w, l, pts]) => <tr key={name}><td className="rank">{rank}</td><td><div className="team-cell"><span className={`team-mark ${mark.toLowerCase()}`}>{mark}</span><strong>{name}</strong></div></td><td>{pl}</td><td>{w}</td><td>{l}</td><td><strong>{pts}</strong></td></tr>)}</tbody></table></div></div><div className="panel quick-panel"><div className="panel-heading"><div><h2>Quick actions</h2><p>Common tasks for today.</p></div></div><div className="quick-actions"><button onClick={() => notify('Athlete registration opened')}><span className="quick-icon lime"><UserRound size={17} /></span><span><strong>Add athlete</strong><small>Register a new student</small></span><span className="arrow">→</span></button><button onClick={() => setShowSchedule(true)}><span className="quick-icon blue"><CalendarDays size={17} /></span><span><strong>Schedule a match</strong><small>Create a new fixture</small></span><span className="arrow">→</span></button><button onClick={() => notify('Tournament creation opened')}><span className="quick-icon purple"><Trophy size={17} /></span><span><strong>Create tournament</strong><small>Set up a competition</small></span><span className="arrow">→</span></button></div></div></section>
      </div>
    </main>
    {showSchedule && <div className="modal-backdrop" onClick={() => setShowSchedule(false)}><div className="modal" onClick={(e) => e.stopPropagation()}><div className="modal-header"><div><div className="eyebrow">MATCH MANAGEMENT</div><h2>Schedule a match</h2><p>Create a fixture and allocate a venue.</p></div><button className="icon-button" onClick={() => setShowSchedule(false)} aria-label="Close"><X size={18} /></button></div><div className="form-grid"><label>Sport<select><option>Cricket</option><option>Football</option><option>Basketball</option></select></label><label>Tournament<select><option>Inter-College Championship</option><option>Summer League 2026</option></select></label><label>Home team<select><option>SRM Warriors</option><option>SRM Kings</option></select></label><label>Away team<select><option>SRM Titans</option><option>SRM Panthers</option></select></label><label>Date<input type="date" defaultValue="2026-08-12" /></label><label>Time<input type="time" defaultValue="16:00" /></label><label className="full">Venue<select><option>University Cricket Ground</option><option>Indoor Sports Complex</option><option>University Football Field</option></select></label></div><div className="availability"><Check size={15} /> Venue is available at this time</div><div className="modal-footer"><button className="button secondary-button" onClick={() => setShowSchedule(false)}>Cancel</button><button className="button primary-button" onClick={() => { setShowSchedule(false); notify('Match scheduled successfully') }}>Schedule match</button></div></div></div>}
    {toast && <div className="toast"><Check size={16} /> {toast}</div>}
  </div>
}
