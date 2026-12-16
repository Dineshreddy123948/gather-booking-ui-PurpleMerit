import { useMemo, useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  CalendarDays,
  CalendarPlus,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  Eye,
  EyeOff,
  LayoutDashboard,
  ListFilter,
  LogOut,
  Mail,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";

type BookingStatus = "Confirmed" | "Pending" | "Cancelled";
type Booking = {
  id: number;
  name: string;
  email: string;
  service: string;
  date: string;
  time: string;
  amount: number;
  status: BookingStatus;
  initials: string;
  color: string;
};
type Page = "Overview" | "Bookings" | "Calendar" | "Clients" | "Availability";

const initialBookings: Booking[] = [
  {
    id: 1,
    name: "Olivia Rhye",
    email: "olivia.rhye@email.com",
    service: "Brand strategy session",
    date: "Dec 17, 2026",
    time: "09:30 AM",
    amount: 240,
    status: "Confirmed",
    initials: "OR",
    color: "lilac",
  },
  {
    id: 2,
    name: "Phoenix Baker",
    email: "phoenix.baker@email.com",
    service: "Creative direction",
    date: "Dec 17, 2026",
    time: "11:00 AM",
    amount: 180,
    status: "Pending",
    initials: "PB",
    color: "peach",
  },
  {
    id: 3,
    name: "Lana Steiner",
    email: "lana.steiner@email.com",
    service: "Portfolio review",
    date: "Dec 17, 2026",
    time: "01:30 PM",
    amount: 120,
    status: "Confirmed",
    initials: "LS",
    color: "blue",
  },
  {
    id: 4,
    name: "Demi Wilkinson",
    email: "demi.wilkinson@email.com",
    service: "Brand strategy session",
    date: "Dec 18, 2026",
    time: "10:00 AM",
    amount: 240,
    status: "Confirmed",
    initials: "DW",
    color: "yellow",
  },
  {
    id: 5,
    name: "Candice Wu",
    email: "candice.wu@email.com",
    service: "One-on-one mentoring",
    date: "Dec 18, 2026",
    time: "02:00 PM",
    amount: 160,
    status: "Pending",
    initials: "CW",
    color: "green",
  },
  {
    id: 6,
    name: "Natali Craig",
    email: "natali.craig@email.com",
    service: "Creative direction",
    date: "Dec 19, 2026",
    time: "12:30 PM",
    amount: 180,
    status: "Cancelled",
    initials: "NC",
    color: "rose",
  },
];

const navItems: { label: Page; icon: typeof LayoutDashboard }[] = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Bookings", icon: CalendarDays },
  { label: "Calendar", icon: CalendarPlus },
  { label: "Clients", icon: UsersRound },
  { label: "Availability", icon: Clock3 },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand${light ? " brand-light" : ""}`} href="#" aria-label="Gather home">
      <span className="brand-mark" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span>gather</span>
    </a>
  );
}

function Login({ onLogin }: { onLogin: () => void }) {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    onLogin();
  }

  return (
    <main className="login-shell">
      <section className="login-visual">
        <div className="login-visual-top">
          <Logo light />
          <span className="visual-tag"><span className="live-dot" /> YOUR CREATIVE SPACE</span>
        </div>
        <div className="visual-copy">
          <div className="eyebrow"><Sparkles size={14} /> MAKE ROOM FOR YOUR BEST WORK</div>
          <h1>Good work<br />starts with<br /><em>good space.</em></h1>
          <p>One calm place to welcome your clients, protect your time, and do what you do best.</p>
        </div>
        <div className="visual-art" aria-hidden="true">
          <div className="art-sun" />
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-leaf leaf-one" />
          <div className="art-leaf leaf-two" />
          <div className="art-stem" />
          <div className="art-card">
            <div className="art-card-head"><span>YOUR WEEK</span><span>17 — 23 DEC</span></div>
            <div className="art-event"><i /> <span><b>Brand strategy</b><small>Olivia · 9:30 am</small></span><span className="event-check"><Check size={13} /></span></div>
            <div className="art-event"><i className="event-peach" /> <span><b>Creative direction</b><small>Phoenix · 11:00 am</small></span><span className="event-check"><Check size={13} /></span></div>
            <div className="art-footer"><span>3 sessions today</span><span className="tiny-avatars"><i>O</i><i>P</i><i>+1</i></span></div>
          </div>
          <div className="art-note"><span className="note-icon"><CalendarDays size={15} /></span><span><b>Your time, your terms.</b><small>Always in your control.</small></span></div>
        </div>
        <div className="visual-foot"><span>LESS ADMIN. MORE YOU.</span><span>01 / 02</span></div>
      </section>

      <section className="login-panel">
        <div className="login-panel-mobile"><Logo /></div>
        <div className="login-content">
          <div className="login-heading">
            <div className="welcome-pill"><span className="welcome-stars">✳</span> WELCOME BACK</div>
            <h2>Sign in to Gather</h2>
            <p>Your next great session is just around the corner.</p>
          </div>
          <form className="login-form" onSubmit={submit}>
            <label htmlFor="email">Email address</label>
            <div className="input-wrap">
              <Mail size={17} aria-hidden="true" />
              <input id="email" type="email" placeholder="you@studio.com" autoComplete="email" required />
            </div>

            <div className="password-label">
              <label htmlFor="password">Password</label>
              <button type="button" className="text-button" onClick={() => setNotice("Password reset instructions are on their way.")}>Forgot password?</button>
            </div>
            <div className="input-wrap">
              <input id="password" type={showPassword ? "text" : "password"} placeholder="Enter your password" autoComplete="current-password" required minLength={4} />
              <button className="icon-button input-action" type="button" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            <label className="remember-row"><input type="checkbox" defaultChecked /> <span>Keep me signed in</span></label>
            {notice && <p className="inline-notice" role="status">{notice}</p>}
            <button type="submit" className="button button-dark button-wide">Sign in <ArrowUpRight size={16} /></button>
            <div className="form-divider"><span /> <small>OR</small> <span /></div>
            <button type="button" className="button button-google button-wide" onClick={onLogin}>
              <span className="google-g">G</span> Continue with Google
            </button>
          </form>
          <p className="signup-line">New to Gather? <button type="button" className="text-button" onClick={() => setNotice("Create an account with your email to get started.")}>Create an account</button></p>
        </div>
        <div className="login-panel-foot"><span>© 2026 Gather Studio</span><a href="#help"><CircleHelp size={14} /> Help center</a></div>
      </section>
    </main>
  );
}

function Avatar({ booking }: { booking: Booking }) {
  return <span className={`avatar avatar-${booking.color}`}>{booking.initials}</span>;
}

function BookingModal({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (booking: Omit<Booking, "id" | "status" | "initials" | "color">) => void;
}) {
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    onSave({
      name: String(formData.get("name")),
      email: String(formData.get("email")),
      service: String(formData.get("service")),
      date: new Date(`${formData.get("date")}T12:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      time: String(formData.get("time")),
      amount: Number(formData.get("amount")),
    });
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-heading">
          <div className="modal-icon"><CalendarPlus size={19} /></div>
          <button type="button" className="icon-button modal-close" aria-label="Close dialog" onClick={onClose}><X size={19} /></button>
          <div>
            <h2 id="modal-title">Add a booking</h2>
            <p>Make a little room for someone new.</p>
          </div>
        </div>
        <form className="booking-form" onSubmit={submit}>
          <div className="field-pair">
            <div className="field"><label htmlFor="client-name">Client name</label><input id="client-name" name="name" placeholder="e.g. Alex Morgan" required /></div>
            <div className="field"><label htmlFor="client-email">Email address</label><input id="client-email" name="email" type="email" placeholder="alex@email.com" required /></div>
          </div>
          <div className="field"><label htmlFor="service">Session type</label>
            <select id="service" name="service" defaultValue="Brand strategy session">
              <option>Brand strategy session</option><option>Creative direction</option><option>Portfolio review</option><option>One-on-one mentoring</option>
            </select>
          </div>
          <div className="field-pair">
            <div className="field"><label htmlFor="date">Date</label><input id="date" name="date" type="date" defaultValue="2026-12-20" required /></div>
            <div className="field"><label htmlFor="time">Start time</label>
              <select id="time" name="time" defaultValue="10:00 AM">
                <option>09:00 AM</option><option>09:30 AM</option><option>10:00 AM</option><option>11:00 AM</option><option>01:30 PM</option><option>02:00 PM</option>
              </select>
            </div>
          </div>
          <div className="field"><label htmlFor="amount">Session price <span className="optional">(USD)</span></label><div className="price-input"><span>$</span><input id="amount" name="amount" type="number" min="0" defaultValue="180" required /></div></div>
          <div className="modal-actions"><button type="button" className="button button-subtle" onClick={onClose}>Cancel</button><button type="submit" className="button button-dark">Create booking <ArrowUpRight size={15} /></button></div>
        </form>
      </section>
    </div>
  );
}

function AvailabilitySettings() {
  const [weeklyHours, setWeeklyHours] = useState({
    Monday: { start: "09:00 AM", end: "06:00 PM", enabled: true },
    Tuesday: { start: "09:00 AM", end: "06:00 PM", enabled: true },
    Wednesday: { start: "09:00 AM", end: "06:00 PM", enabled: true },
    Thursday: { start: "09:00 AM", end: "06:00 PM", enabled: true },
    Friday: { start: "09:00 AM", end: "05:00 PM", enabled: true },
    Saturday: { start: "10:00 AM", end: "02:00 PM", enabled: false },
    Sunday: { start: "Closed", end: "", enabled: false },
  });

  const [unavailableDays, setUnavailableDays] = useState([
    "December 24, 2026",
    "December 25, 2026",
    "January 1, 2027",
  ]);

  const [bookingRules, setBookingRules] = useState({
    minNotice: "24 hours",
    maxAdvance: "3 months",
    duration: "30 minutes",
    buffer: "15 minutes",
  });

  const [saved, setSaved] = useState(false);
  const [newDate, setNewDate] = useState("");

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  function updateDay(day: keyof typeof weeklyHours, field: "enabled" | "start" | "end", value: boolean | string) {
    setWeeklyHours((current) => ({
      ...current,
      [day]: { ...current[day], [field]: value },
    }));
  }

  function addUnavailableDate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!newDate) return;
    const formattedDate = new Date(`${newDate}T12:00:00`).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
    setUnavailableDays((current) => current.includes(formattedDate) ? current : [...current, formattedDate]);
    setNewDate("");
  }

  return (
    <div className="page-content">
      <section className="page-heading">
        <div>
          <div className="greeting-kicker"><span className="greeting-mark">✳</span> THURSDAY, DECEMBER 17</div>
          <h1>Availability<span className="title-period">.</span></h1>
          <p>Set your working hours, unavailable dates, and booking rules.</p>
        </div>
        <div className="heading-actions">
          <button type="button" className="button button-dark" onClick={handleSave}>
            {saved ? <Check size={15} /> : <span>✓</span>} {saved ? "Changes saved" : "Save"}
          </button>
        </div>
      </section>

      <section className="availability-section">
        <div className="availability-card">
          <div className="availability-header">
            <h3>Weekly hours</h3>
            <p>Set your availability for each day of the week.</p>
          </div>
          <div className="weekly-hours">
            {Object.entries(weeklyHours).map(([day, hours]) => (
              <div key={day} className="day-row">
                <label className="day-toggle">
                  <input type="checkbox" checked={hours.enabled} onChange={(event) => updateDay(day as keyof typeof weeklyHours, "enabled", event.target.checked)} />
                  <span>{day}</span>
                </label>
                <div className="day-times">
                  {hours.enabled ? (
                    <>
                      <input type="time" value={hours.start.replace(/ (AM|PM)/i, "")} onChange={(event) => updateDay(day as keyof typeof weeklyHours, "start", event.target.value)} className="time-input" />
                      <span>to</span>
                      <input type="time" value={hours.end.replace(/ (AM|PM)/i, "")} onChange={(event) => updateDay(day as keyof typeof weeklyHours, "end", event.target.value)} className="time-input" />
                    </>
                  ) : (
                    <span className="day-closed">Closed</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="availability-card">
          <div className="availability-header">
            <h3>Unavailable dates</h3>
            <p>Dates when you're not available for bookings.</p>
          </div>
          <div className="unavailable-dates">
            {unavailableDays.map((date, idx) => (
              <div key={idx} className="date-tag">
                <span>{date}</span>
                <button type="button" className="icon-button" aria-label="Remove date" onClick={() => setUnavailableDays(unavailableDays.filter((_, i) => i !== idx))}>
                  <X size={14} />
                </button>
              </div>
            ))}
            <form className="add-date-form" onSubmit={addUnavailableDate}>
              <input type="date" value={newDate} onChange={(event) => setNewDate(event.target.value)} aria-label="Unavailable date" />
              <button type="submit" className="add-date-button">
                <Plus size={14} /> Add date
              </button>
            </form>
          </div>
        </div>

        <div className="availability-card">
          <div className="availability-header">
            <h3>Booking rules</h3>
            <p>Control how clients can book with you.</p>
          </div>
          <div className="booking-rules-grid">
            <div className="rule-item">
              <label>Minimum notice</label>
              <select value={bookingRules.minNotice} onChange={(event) => setBookingRules((current) => ({ ...current, minNotice: event.target.value }))}>
                <option>12 hours</option>
                <option>24 hours</option>
                <option>48 hours</option>
                <option>1 week</option>
              </select>
            </div>
            <div className="rule-item">
              <label>How far in advance</label>
              <select value={bookingRules.maxAdvance} onChange={(event) => setBookingRules((current) => ({ ...current, maxAdvance: event.target.value }))}>
                <option>1 month</option>
                <option>3 months</option>
                <option>6 months</option>
                <option>1 year</option>
              </select>
            </div>
            <div className="rule-item">
              <label>Session duration</label>
              <select value={bookingRules.duration} onChange={(event) => setBookingRules((current) => ({ ...current, duration: event.target.value }))}>
                <option>30 minutes</option>
                <option>45 minutes</option>
                <option>1 hour</option>
                <option>1.5 hours</option>
                <option>2 hours</option>
              </select>
            </div>
            <div className="rule-item">
              <label>Buffer between sessions</label>
              <select value={bookingRules.buffer} onChange={(event) => setBookingRules((current) => ({ ...current, buffer: event.target.value }))}>
                <option>No buffer</option>
                <option>15 minutes</option>
                <option>30 minutes</option>
                <option>1 hour</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      <footer className="page-footer"><span>Made for people who make things.</span><span><a href="#support">Need a hand?</a><span className="footer-dot">·</span><a href="#privacy">Privacy</a></span></footer>
    </div>
  );
}


function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [bookings, setBookings] = useState(initialBookings);
  const [page, setPage] = useState<Page>("Overview");
  const [statusFilter, setStatusFilter] = useState("All bookings");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [dateRange, setDateRange] = useState("This week");
  const [toast, setToast] = useState("");

  const filteredBookings = useMemo(() => bookings.filter((booking) => {
    const matchesSearch = `${booking.name} ${booking.email} ${booking.service}`.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = statusFilter === "All bookings" || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  }), [bookings, query, statusFilter]);

  function createBooking(details: Omit<Booking, "id" | "status" | "initials" | "color">) {
    const initials = details.name.split(/\s+/).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "").join("");
    setBookings((current) => [{
      ...details,
      id: Date.now(),
      status: "Pending",
      initials,
      color: ["lilac", "peach", "blue", "yellow", "green", "rose"][current.length % 6],
    }, ...current]);
    setModalOpen(false);
    setPage("Bookings");
    setToast("Booking added to your schedule");
    window.setTimeout(() => setToast(""), 3200);
  }

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setQuery(search.trim());
  }

  return (
    <main className="dashboard-shell">
      <aside className="sidebar">
        <div className="sidebar-top"><Logo /><button type="button" className="mobile-close icon-button" aria-label="Close navigation"><X size={18} /></button></div>
        <div className="workspace-switcher">
          <span className="workspace-avatar">S</span>
          <span className="workspace-info"><b>Studio April</b><small>Personal workspace</small></span>
          <ChevronDown size={16} />
        </div>
        <p className="nav-label">WORKSPACE</p>
        <nav className="side-nav" aria-label="Main navigation">
          {navItems.map(({ label, icon: Icon }) => (
            <button key={label} type="button" className={`nav-link${page === label ? " active" : ""}`} onClick={() => setPage(label)}>
              <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
              {label === "Bookings" && <span className="nav-count">{bookings.length}</span>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <div className="tip-symbol"><Sparkles size={16} /></div>
            <b>A little note</b>
            <p>Your calendar is looking lovely. Keep protecting your creative time.</p>
            <button type="button" onClick={() => setPage("Calendar")}>View calendar <ArrowUpRight size={13} /></button>
          </div>
          <button type="button" className="nav-link" onClick={() => setToast("Settings are ready for your next update.")}><Settings size={18} strokeWidth={1.8} /><span>Settings</span></button>
          <button type="button" className="profile-link" onClick={onLogout}>
            <span className="profile-avatar">AM</span><span className="profile-info"><b>Alex Morgan</b><small>Studio owner</small></span><LogOut size={15} />
          </button>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><b>{page}</b></div>
          <div className="top-actions">
            <span className="today-label"><span className="live-dot" /> THURSDAY, DECEMBER 17</span>
            <button type="button" className="icon-button notification-button" aria-label="Notifications" onClick={() => setToast("You're all caught up.")}><Bell size={18} /><i /></button>
            <button type="button" className="top-avatar" aria-label="Sign out" onClick={onLogout}>AM</button>
          </div>
        </header>

        {page === "Availability" ? (
          <AvailabilitySettings />
        ) : (
          <div className="page-content">
            <section className="page-heading">
              <div>
                <div className="greeting-kicker"><span className="greeting-mark">✳</span> THURSDAY, DECEMBER 17</div>
                <h1>A little overview<span className="title-period">.</span></h1>
                <p>Here's what's happening in your studio this week.</p>
              </div>
              <div className="heading-actions">
                <button type="button" className="button button-outline"><ArrowUpRight size={15} /> Share booking link</button>
                <button type="button" className="button button-dark" onClick={() => setModalOpen(true)}><Plus size={17} /> New booking</button>
              </div>
            </section>

            <section className="stats-grid" aria-label="Booking summary">
              <article className="stat-card">
                <div className="stat-top"><span>UPCOMING SESSIONS</span><span className="stat-icon mint"><CalendarDays size={16} /></span></div>
                <div className="stat-main"><strong>{bookings.filter((booking) => booking.status !== "Cancelled").length}</strong><span className="stat-change"><ArrowUpRight size={12} /> 12%</span></div>
                <p>Compared to last week</p>
                <div className="mini-bars bars-mint"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
              </article>
              <article className="stat-card">
                <div className="stat-top"><span>HOURS IN SESSION</span><span className="stat-icon lavender"><Clock3 size={16} /></span></div>
                <div className="stat-main"><strong>18.5</strong><span className="stat-change"><ArrowUpRight size={12} /> 8%</span></div>
                <p>A good balance this week</p>
                <div className="mini-bars bars-lavender"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
              </article>
              <article className="stat-card">
                <div className="stat-top"><span>YOUR CLIENTS</span><span className="stat-icon peach"><UsersRound size={16} /></span></div>
                <div className="stat-main"><strong>34</strong><span className="stat-change"><ArrowUpRight size={12} /> 4 new</span></div>
                <p>People you've worked with</p>
                <div className="client-stack"><span className="avatar avatar-lilac">OR</span><span className="avatar avatar-peach">PB</span><span className="avatar avatar-green">CW</span><span className="avatar avatar-more">+31</span></div>
              </article>
              <article className="stat-card earnings-card">
                <div className="stat-top"><span>THIS WEEK'S EARNINGS</span><span className="stat-icon sand"><ArrowDownLeft size={16} /></span></div>
                <div className="stat-main"><strong>$2,840</strong><span className="stat-change"><ArrowUpRight size={12} /> 16%</span></div>
                <p>You're doing wonderful work</p>
                <div className="earnings-note"><span>vs. last week</span><b>+$390</b><ArrowUpRight size={13} /></div>
              </article>
            </section>

            <section className="booking-section">
              <div className="booking-section-head">
                <div className="booking-title-wrap"><div><h2>Your bookings</h2><p>A few good things on the horizon.</p></div><span className="booking-total">{filteredBookings.length} sessions</span></div>
                <div className="booking-tools">
                  <form className="search-box" onSubmit={handleSearch}><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search bookings" aria-label="Search bookings" /><button type="submit" aria-label="Apply search"><ArrowUpRight size={14} /></button></form>
                  <label className="select-wrap"><CalendarDays size={15} /><select aria-label="Date range" value={dateRange} onChange={(event) => setDateRange(event.target.value)}><option>This week</option><option>Next week</option><option>This month</option></select><ChevronDown size={13} /></label>
                  <label className="select-wrap filter-select"><ListFilter size={15} /><select aria-label="Filter by status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option>All bookings</option><option>Confirmed</option><option>Pending</option><option>Cancelled</option></select><ChevronDown size={13} /></label>
                </div>
              </div>
              <div className="table-scroll">
                <table className="booking-table">
                  <thead><tr><th>CLIENT</th><th>SESSION</th><th>DATE &amp; TIME</th><th>AMOUNT</th><th>STATUS</th><th><span className="sr-only">Actions</span></th></tr></thead>
                  <tbody>
                    {filteredBookings.map((booking) => (
                      <tr key={booking.id}>
                        <td><div className="client-cell"><Avatar booking={booking} /><span><b>{booking.name}</b><small>{booking.email}</small></span></div></td>
                        <td><span className="service-name">{booking.service}</span></td>
                        <td><span className="date-cell">{booking.date}</span><small className="time-cell">{booking.time}</small></td>
                        <td><b className="amount">${booking.amount}</b></td>
                        <td><span className={`status status-${booking.status.toLowerCase()}`}><i />{booking.status}</span></td>
                        <td><button type="button" className="icon-button row-menu" aria-label={`More actions for ${booking.name}`}><MoreHorizontal size={18} /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {filteredBookings.length === 0 && <div className="empty-state"><div><Search size={20} /></div><b>No bookings found</b><p>Try a different search or filter.</p><button className="text-button" type="button" onClick={() => { setSearch(""); setStatusFilter("All bookings"); }}>Clear filters</button></div>}
              </div>
              <footer className="table-footer"><span>Showing <b>{filteredBookings.length ? 1 : 0}–{filteredBookings.length}</b> of <b>{bookings.length}</b> bookings</span><div className="pagination"><button type="button" aria-label="Previous page" disabled><ChevronLeft size={16} /></button><button type="button" className="page-current">1</button><button type="button" aria-label="Next page" disabled><ChevronRight size={16} /></button></div></footer>
            </section>

            <footer className="page-footer"><span>Made for people who make things.</span><span><a href="#support">Need a hand?</a><span className="footer-dot">·</span><a href="#privacy">Privacy</a></span></footer>
          </div>
        )}
      </section>
      {modalOpen && <BookingModal onClose={() => setModalOpen(false)} onSave={createBooking} />}
      {toast && <div className="toast" role="status"><span><Check size={15} /></span>{toast}<button type="button" className="icon-button" aria-label="Dismiss notification" onClick={() => setToast("")}><X size={15} /></button></div>}
    </main>
  );
}

export default function App() {
  const [authenticated, setAuthenticated] = useState(false);
  return authenticated
    ? <Dashboard onLogout={() => setAuthenticated(false)} />
    : <Login onLogin={() => setAuthenticated(true)} />;
}
