import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const API_URL = (import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000').replace(/\/$/, '');
const STUDENT_EMAIL = 'student1@campus.edu';
const USER_ID = '22222222-2222-2222-2222-222222222222';
const categories = ['All', 'AI', 'Robotics', 'Open Source'];
const palettes = [
  { key: 'ai', label: 'AI & machine learning', icon: '✳', colors: ['#ded8ff', '#b8a9ff', '#7564e8'] },
  { key: 'robotics', label: 'Robotics', icon: '◈', colors: ['#d4f0e8', '#91d5c1', '#378e79'] },
  { key: 'opensource', label: 'Open source', icon: '⌘', colors: ['#ffe4ce', '#ffc28e', '#e88943'] },
  { key: 'workshop', label: 'Workshop', icon: '✦', colors: ['#d9eafa', '#9bc8ef', '#508ab9'] },
];
const known = [
  { match: 'ai build night', category: 'AI', date: 'Nov 12', time: '5:00 PM', venue: 'Main Seminar Hall', description: 'Join fellow builders, researchers, and designers for a hands-on evening of rapid AI prototyping. Bring your laptop and team up to ship a working tool with mentors on hand.' },
  { match: 'robotics', category: 'Robotics', date: 'Nov 15', time: '2:00 PM', venue: 'Robotics Lab B2', description: 'Build, test, and race your ideas in a collaborative robotics sprint. All experience levels are welcome.' },
  { match: 'open source', category: 'Open Source', date: 'Nov 18', time: '3:30 PM', venue: 'Innovation Commons', description: 'Make your first contribution, meet maintainers, and learn how open source projects grow.' },
];

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', 'X-User-Id': USER_ID, ...options.headers },
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(body.detail || `Request failed (${response.status})`);
    error.status = response.status;
    throw error;
  }
  return body;
}

function detailsFor(event) {
  const title = (event?.title || '').toLowerCase();
  const detail = known.find((item) => title.includes(item.match));
  const category = detail?.category || (/robot|drone/i.test(title) ? 'Robotics' : /git|source/i.test(title) ? 'Open Source' : /ai|llm/i.test(title) ? 'AI' : 'Workshop');
  const palette = palettes.find((item) => item.key === (category === 'AI' ? 'ai' : category === 'Robotics' ? 'robotics' : category === 'Open Source' ? 'opensource' : 'workshop'));
  return { ...(detail || { date: 'Date to be announced', time: 'Time to be announced', venue: 'Campus venue to be announced', description: 'Join students from across campus to learn something new, meet collaborators, and build your next big idea.' }), category, palette };
}

function Icon({ name, size = 20 }) {
  const common = { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true };
  const paths = {
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 8v6M23 11h-6"/></>,
    check: <><path d="m5 12 4 4L19 6"/></>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    back: <><path d="m15 18-6-6 6-6"/></>,
    hub: <><circle cx="12" cy="12" r="3"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="m7 7 3 3m4 4 3 3m0-10-3 3m-4 4-3 3"/></>,
    user: <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  };
  return <svg {...common}>{paths[name] || paths.hub}</svg>;
}

function App() {
  const [location, setLocation] = useState(window.location.pathname + window.location.search);
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState('');
  const [actionError, setActionError] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  const navigate = (path) => {
    window.history.pushState({}, '', path);
    setLocation(path);
    setActionError('');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  useEffect(() => {
    const onPop = () => setLocation(window.location.pathname + window.location.search);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const path = location.split('?')[0];
  const eventId = new URLSearchParams(location.split('?')[1] || '').get('event');
  const page = path.includes('registrations') ? 'registrations' : path.includes('event') && eventId ? 'detail' : path.includes('confirmation') ? 'confirmation' : 'explore';

  const loadEvents = async () => {
    setLoading(true); setPageError('');
    try { setEvents(await request('/api/events')); }
    catch (error) { setEvents([]); setPageError(error.message.includes('fetch') ? `Can't reach the CampusConnect API at ${API_URL}. Start the backend, then retry.` : error.message); }
    finally { setLoading(false); }
  };
  const loadRegistrations = async () => {
    setLoading(true); setPageError('');
    try { setRegistrations(await request('/api/me/registrations')); }
    catch (error) { setRegistrations([]); setPageError(error.message.includes('fetch') ? `Can't reach the CampusConnect API at ${API_URL}. Start the backend, then retry.` : error.message); }
    finally { setLoading(false); }
  };
  const loadSelectedEvent = async () => {
    if (!eventId) return;
    setLoading(true); setPageError('');
    try { setSelected(await request(`/api/events/${encodeURIComponent(eventId)}`)); }
    catch (error) { setPageError(error.message.includes('fetch') ? `Can't reach the CampusConnect API at ${API_URL}. Start the backend, then retry.` : error.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { if (page === 'explore') loadEvents(); else if (page === 'registrations') loadRegistrations(); }, [page]);
  useEffect(() => {
    if (!eventId) { setSelected(null); return; }
    let live = true; setLoading(true); setPageError('');
    request(`/api/events/${encodeURIComponent(eventId)}`).then((data) => { if (live) setSelected(data); })
      .catch((error) => { if (live) setPageError(error.message.includes('fetch') ? `Can't reach the CampusConnect API at ${API_URL}. Start the backend, then retry.` : error.message); })
      .finally(() => { if (live) setLoading(false); });
    return () => { live = false; };
  }, [eventId]);

  const filteredEvents = useMemo(() => events.filter((event) => {
    const meta = detailsFor(event);
    return (category === 'All' || meta.category === category) && event.title.toLowerCase().includes(query.toLowerCase());
  }), [events, category, query]);
  const register = async (event) => {
    setSaving(true); setActionError('');
    try {
      await request('/api/registrations', { method: 'POST', body: JSON.stringify({ event_id: event.id }) });
      setConfirmed(event);
      await loadRegistrations();
      navigate('/confirmation');
    } catch (error) {
      setActionError(error.message === 'DUPLICATE_REGISTRATION' ? 'You’re already registered for this event.' : error.message === 'EVENT_FULL' ? 'This event just filled up. Take a look at another event.' : error.message);
    } finally { setSaving(false); }
  };

  return <div className="app-shell">
    <header className="topbar"><nav className="nav-wrap" aria-label="Primary navigation">
      <a className="brand" href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }}><span className="brand-mark"><Icon name="hub" size={19}/></span><span>Campus<span className="brand-light">Connect</span></span></a>
      <div className="nav-links">
        <a href="/" className={page === 'explore' || page === 'detail' ? 'active' : ''} onClick={(e) => { e.preventDefault(); navigate('/'); }}>Explore Events</a>
        <a href="/registrations" className={page === 'registrations' || page === 'confirmation' ? 'active' : ''} onClick={(e) => { e.preventDefault(); navigate('/registrations'); }}>My Registrations</a>
      </div>
      <div className="user-pill"><span className="avatar"><Icon name="user" size={15}/></span><span>{STUDENT_EMAIL}</span></div>
    </nav></header>

    {page === 'explore' && <main className="main-container">
      <section className="intro"><span className="eyebrow"><span className="eyebrow-dot"/> YOUR CAMPUS, YOUR COMMUNITY</span><h1>Find your next campus<br className="desktop-break"/> <span>experience.</span></h1><p>Discover student-led workshops, build nights, and technical sessions happening across campus.</p></section>
      <section className="browse-controls" aria-label="Find events">
        <label className="search-box"><Icon name="search" size={19}/><input aria-label="Search events" placeholder="Search events by name..." value={query} onChange={(e) => setQuery(e.target.value)}/><kbd>⌘ K</kbd></label>
        <div className="filter-list" role="group" aria-label="Filter events by category">{categories.map((item) => <button key={item} className={`filter ${category === item ? 'selected' : ''}`} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div>
      </section>
      <div className="section-heading"><div><span className="eyebrow">THE GOOD STUFF</span><h2>Upcoming events</h2></div><span className="results-count">{loading ? 'Loading…' : `${filteredEvents.length} ${filteredEvents.length === 1 ? 'event' : 'events'}`}</span></div>
      {pageError && <ErrorNotice message={pageError} onRetry={loadEvents}/>}
      {loading ? <div className="event-grid">{[1,2,3].map((n) => <div className="skeleton" key={n}><div/><span/><span/></div>)}</div>
        : !pageError && (filteredEvents.length ? <div className="event-grid">{filteredEvents.map((event, i) => <EventCard key={event.id} event={event} index={i} onOpen={() => navigate(`/event?event=${encodeURIComponent(event.id)}`)}/>)}</div> : <div className="empty-state"><span className="empty-icon"><Icon name="search" size={24}/></span><h3>No events found</h3><p>Try another search or switch to a different category.</p><button className="text-button" onClick={() => { setQuery(''); setCategory('All'); }}>Clear filters</button></div>)}
      <footer className="site-footer"><span>Made for the moments between lectures.</span><span>CampusConnect <b>•</b> Student community</span></footer>
    </main>}

    {page === 'detail' && <main className="detail-container">
      <button className="back-link" onClick={() => navigate('/')}><Icon name="back" size={18}/> All events</button>
      {pageError ? <ErrorNotice message={pageError} onRetry={loadSelectedEvent}/> : loading || !selected ? <div className="detail-skeleton"/> : <DetailPage event={selected} onRegister={() => register(selected)} saving={saving} error={actionError} onMyRegistrations={() => navigate('/registrations')}/>}
    </main>}

    {page === 'registrations' && <main className="list-container">
      <section className="page-title"><span className="eyebrow">YOUR CAMPUS CALENDAR</span><h1>My Registrations</h1><p>All the good things you’ve got coming up.</p></section>
      {pageError && <ErrorNotice message={pageError} onRetry={loadRegistrations}/>}
      {!pageError && (loading ? <div className="skeleton list-skeleton"/> : registrations.length ? <><div className="list-heading"><h2>Upcoming events</h2><span className="results-count">{registrations.length} registered</span></div><div className="registration-list">{registrations.map((reg) => <RegistrationCard key={reg.id} registration={reg}/>)}</div></> : <div className="empty-state"><span className="empty-icon"><Icon name="calendar" size={24}/></span><h3>Your calendar has room</h3><p>When you register for an event, you’ll find it right here.</p><button className="button-primary" onClick={() => navigate('/')}>Explore Events <Icon name="arrow" size={17}/></button></div>)}
    </main>}

    {page === 'confirmation' && <main className="confirm-container">
      <section className="confirm-card"><span className="confirm-check"><Icon name="check" size={30}/></span><span className="status-pill"><i/> Registration confirmed</span><span className="eyebrow">YOU’RE ON THE LIST</span><h1>{confirmed ? `You’re registered for ${confirmed.title}!` : 'You’re registered!'}</h1><p>A spot is saved for you. We can’t wait to see you there.</p><div className="confirm-actions"><button className="button-primary" onClick={() => navigate('/registrations')}>Go to My Registrations <Icon name="arrow" size={17}/></button><button className="button-quiet" onClick={() => navigate('/')}>Explore more events</button></div></section>
      <RegistrationSection registrations={registrations} loading={loading} onExplore={() => navigate('/')}/>
    </main>}
  </div>;
}

function ErrorNotice({ message, onRetry }) { return <div className="error-notice" role="alert"><div><strong>We couldn’t load this just now.</strong><p>{message}</p></div><button onClick={onRetry}>Try again</button></div>; }

function EventArt({ palette, index = 0, large = false }) {
  return <div className={`event-art art-${palette.key} ${large ? 'art-large' : ''}`} aria-label={palette.label} role="img"><span className="art-orbit orbit-one"/><span className="art-orbit orbit-two"/><span className="art-grid"/><span className="art-glyph">{palette.icon}</span><span className="art-caption">CAMPUSCONNECT <b>·</b> {palette.label.toUpperCase()}</span><span className="art-index">{String(index + 1).padStart(2, '0')}</span></div>;
}

function EventCard({ event, index, onOpen }) {
  const meta = detailsFor(event);
  const seats = Math.max(0, Number(event.capacity || 0) - Number(event.booked_seats || 0));
  const availability = event.booked_seats == null ? `${event.capacity} spots` : seats ? `${seats} seats left` : 'Almost full';
  return <article className="event-card"><button className="card-art-button" aria-label={`View ${event.title}`} onClick={onOpen}><EventArt palette={meta.palette} index={index}/><span className="category-tag">{meta.category}</span></button><div className="card-content"><div className="card-title-row"><div><h3>{event.title}</h3><p className="card-subtitle">A campus experience worth showing up for.</p></div><span className={`seats-tag ${event.booked_seats != null && seats < 5 ? 'few' : ''}`}>{event.status === 'open' ? availability : 'Closed'}</span></div><div className="event-meta"><span><Icon name="calendar" size={16}/>{meta.date}</span><span><Icon name="pin" size={16}/>{meta.venue}</span></div><button className="card-cta" onClick={onOpen}>View event details <Icon name="arrow" size={17}/></button></div></article>;
}

function DetailPage({ event, onRegister, saving, error, onMyRegistrations }) {
  const meta = detailsFor(event);
  const seats = Math.max(0, Number(event.capacity || 0) - Number(event.booked_seats || 0));
  return <article className="detail-card"><EventArt palette={meta.palette} index={0} large/><div className="detail-body"><div className="detail-topline"><span className="category-tag inline-tag">{meta.category}</span><span className={`seats-tag ${seats < 5 ? 'few' : ''}`}>{seats} seats left</span></div><h1>{event.title}</h1><p className="detail-description">{meta.description}</p><div className="detail-facts"><div><span className="fact-icon"><Icon name="calendar"/></span><span><small>DATE</small><b>{meta.date}</b></span></div><div><span className="fact-icon"><Icon name="clock"/></span><span><small>TIME</small><b>{meta.time}</b></span></div><div><span className="fact-icon"><Icon name="pin"/></span><span><small>LOCATION</small><b>{meta.venue}</b></span></div><div><span className="fact-icon"><Icon name="users"/></span><span><small>CAPACITY</small><b>{event.capacity} students</b></span></div></div><div className="detail-bottom"><div><span className="eyebrow">READY TO JOIN?</span><p>Save your spot in just one click.</p></div><button className="button-primary" disabled={saving || event.status !== 'open' || seats === 0} onClick={onRegister}>{saving ? 'Saving your spot…' : seats === 0 ? 'Event is full' : event.status !== 'open' ? 'Registration closed' : 'Register for event'} <Icon name="arrow" size={17}/></button></div>{error && <div className="inline-error" role="alert">{error} <button onClick={onMyRegistrations}>View My Registrations</button></div>}</div></article>;
}

function RegistrationCard({ registration }) {
  const event = registration.events || {};
  const meta = detailsFor(event);
  return <article className="registration-card"><div className="mini-art"><EventArt palette={meta.palette}/></div><div className="registration-info"><span className="category-label">{meta.category}</span><h3>{event.title || 'Campus event'}</h3><div className="event-meta"><span><Icon name="calendar" size={16}/>{meta.date}</span><span><Icon name="pin" size={16}/>{meta.venue}</span></div></div><span className="registered-pill"><Icon name="check" size={15}/> Registered</span></article>;
}

function RegistrationSection({ registrations, loading, onExplore }) {
  return <section className="confirmation-registrations"><div className="list-heading"><div><span className="eyebrow">ALL SET</span><h2>My Registrations</h2></div><span className="results-count">{loading ? 'Loading…' : `${registrations.length} upcoming`}</span></div>{!loading && registrations.length ? <div className="registration-list">{registrations.slice(0, 3).map((reg) => <RegistrationCard key={reg.id} registration={reg}/>)}</div> : !loading ? <div className="after-confirm-empty"><p>No event list to show yet.</p><button className="text-button" onClick={onExplore}>Find another event <Icon name="arrow" size={16}/></button></div> : null}</section>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
