/* TDA Luxury Cars — Profile view. */
(function () {
  const { useState, useRef } = React;
  const {
    Gear, Crown, Bell, Mail, Phone, Lock, LogOut, ChevronR, Check, Pencil, Chat, Close, Wrench, Calendar,
    Wifi, Eye, EyeOff,
    TopBar,
  } = window;
  const D = window.TDA;
  const USER = D.PROFILE_USER;
  const { ACCOUNT, OTHER } = D;

  /* ── header ── */
  function ProfileHeader({ onSettings }) {
    return (
      <div className="mh">
        <div><div className="k">TDA · Privé</div><h1>Profile</h1></div>
        <div className="iconbtn" onClick={onSettings}><Gear size={19} /></div>
      </div>
    );
  }

  function ProfileCard({ onEdit }) {
    return (
      <div className="section reveal">
        <div className="pcard">
          <div className="p-top">
            <div className="p-av">
              <div>{USER.initials}</div>
              <span className="cam"><Gear size={11} /></span>
            </div>
            <div className="p-id">
              <div className="p-name">{USER.name}</div>
              <span className="p-badge"><Crown size={12} />Gold Member</span>
            </div>
          </div>
          <div className="p-contact">
            <div className="row"><Mail size={15} />{USER.email}</div>
            <div className="row"><Phone size={15} />{USER.phone}</div>
          </div>
          <div className="p-edit" onClick={onEdit}><Gear size={15} />Edit Profile</div>
        </div>
      </div>
    );
  }

  function Stats() {
    return (
      <div className="section">
        <div className="stats">
          <div className="stat"><div className="sv">48,250</div><div className="sk">Total Points</div></div>
          <div className="stat"><div className="sv">3</div><div className="sk">Owned Vehicles</div></div>
          <div className="stat"><div className="sv">{USER.since}</div><div className="sk">Member Since</div></div>
        </div>
      </div>
    );
  }

  function MenuRow({ ic: Ic, label, sub, tag, onClick }) {
    return (
      <div className="mrow" onClick={onClick}>
        <div className="mi"><Ic size={18} /></div>
        <div className="ml"><b>{label}</b><small>{sub}</small></div>
        <div className="ma">{tag && <span className="tag">{tag}</span>}<ChevronR size={16} /></div>
      </div>
    );
  }

  function Toggle({ on, onClick }) {
    return <div className={'switch' + (on ? ' on' : '')} onClick={onClick}><div className="knob" /></div>;
  }

  function ToggleRow({ ic: Ic, label, sub, on, onToggle }) {
    return (
      <div className="trow">
        <div className="mi"><Ic size={18} /></div>
        <div className="tl"><b>{label}</b><small>{sub}</small></div>
        <Toggle on={on} onClick={onToggle} />
      </div>
    );
  }

  /* ── notification preferences sheet ── */
  function NotifPrefSheet({ onClose, closing }) {
    const open = !closing;
    const [notif, setNotif] = useState({ push: true, email: true, whatsapp: false, service: true, events: true });
    const tog = (k) => setNotif(p => ({ ...p, [k]: !p[k] }));
    return (
      <>
        <div className={'scrim' + (open ? ' open' : '')} onClick={onClose} />
        <div className={'sheet no-sb' + (open ? ' open' : '')}>
          <div className="sheet-handle" />
          <div className="sheet-head">
            <div><div className="k">Preferences</div><h3>Notifications</h3></div>
            <div className="sheet-x" onClick={onClose}><Close size={16} /></div>
          </div>
          <div className="notif-pref-menu menu">
            <ToggleRow ic={Bell} label="Push Notifications" sub="Deals, service status & reminders" on={notif.push} onToggle={() => tog('push')} />
            <ToggleRow ic={Mail} label="Email Updates" sub="Newsletters & receipts" on={notif.email} onToggle={() => tog('email')} />
            <ToggleRow ic={Chat} label="WhatsApp Alerts" sub="Concierge & bookings" on={notif.whatsapp} onToggle={() => tog('whatsapp')} />
            <ToggleRow ic={Wrench} label="Service Reminders" sub="Upcoming & overdue service" on={notif.service} onToggle={() => tog('service')} />
            <ToggleRow ic={Calendar} label="Event Invitations" sub="Track days & exclusive events" on={notif.events} onToggle={() => tog('events')} />
          </div>
        </div>
      </>
    );
  }

  /* ── wifi sheet ── */
  function WifiSheet({ onClose, closing }) {
    const open = !closing;
    const [show, setShow] = useState(false);
    const W = D.WIFI;
    return (
      <>
        <div className={'scrim' + (open ? ' open' : '')} onClick={onClose} />
        <div className={'sheet no-sb' + (open ? ' open' : '')}>
          <div className="sheet-handle" />
          <div className="sheet-head">
            <div><div className="k">TDA Facilities</div><h3>WiFi Outlet</h3></div>
            <div className="sheet-x" onClick={onClose}><Close size={16} /></div>
          </div>
          <div className="wifi-card">
            <div className="wifi-head">
              <div className="wifi-ic"><Wifi size={20} /></div>
              <div className="wifi-info">
                <b>{W.ssid}</b>
                <small>{W.note}</small>
              </div>
            </div>
            <div className="wifi-body">
              <span className={'wifi-pw' + (show ? '' : ' hidden')}>
                {show ? W.password : '•••••••••••••'}
              </span>
              <div className="wifi-toggle" onClick={() => setShow(v => !v)}>
                {show ? <EyeOff size={14} /> : <Eye size={14} />}
                {show ? 'Hide' : 'Reveal'}
              </div>
            </div>
          </div>
          <div className="wifi-sheet-note">Available at all TDA Service Centres &amp; Showrooms</div>
        </div>
      </>
    );
  }

  function EditSheet({ onClose, closing }) {
    const open = !closing;
    const [saved, setSaved] = useState(false);
    return (
      <>
        <div className={'scrim' + (open ? ' open' : '')} onClick={onClose} />
        <div className={'sheet no-sb' + (open ? ' open' : '')}>
          <div className="sheet-handle" />
          {saved ? (
            <div className="confirm-c">
              <div className="ring" style={{ color: 'var(--gold2)', background: 'rgba(201,166,107,0.12)', borderColor: 'rgba(201,166,107,0.3)' }}><Check size={28} /></div>
              <h3>Profile Updated</h3>
              <p>Your changes have been saved securely.</p>
              <div className="confirm-cta"><div className="b" style={{ background: 'var(--grad-gold)', color: '#1a140a' }} onClick={onClose}>Done</div></div>
            </div>
          ) : (
            <>
              <div className="sheet-head">
                <div><div className="k">Account</div><h3>Edit Profile</h3></div>
                <div className="sheet-x" onClick={onClose}><Close size={16} /></div>
              </div>
              <div className="field"><div className="fk">Full name</div><input defaultValue={USER.name} /></div>
              <div className="field"><div className="fk">Email address</div><input defaultValue={USER.email} /></div>
              <div className="field"><div className="fk">Phone number</div><input defaultValue={USER.phone} /></div>
              <button className="sheet-confirm" onClick={() => setSaved(true)}><Check size={17} />Save Changes</button>
            </>
          )}
        </div>
      </>
    );
  }

  function LogoutSheet({ onClose, closing }) {
    const open = !closing;
    return (
      <>
        <div className={'scrim' + (open ? ' open' : '')} onClick={onClose} />
        <div className={'sheet no-sb' + (open ? ' open' : '')}>
          <div className="sheet-handle" />
          <div className="confirm-c">
            <div className="ring"><LogOut size={26} /></div>
            <h3>Log Out?</h3>
            <p>You'll need to sign in again to access your garage, membership and bookings.</p>
            <div className="confirm-cta">
              <div className="b ghost" onClick={onClose}>Cancel</div>
              <div className="b danger" onClick={onClose}><LogOut size={16} />Log Out</div>
            </div>
          </div>
        </div>
      </>
    );
  }

  /* ── view ── */
  function Profile({ onGo, onGoNotif }) {
    const [scrolled, setScrolled] = useState(false);
    const [sheet, setSheet] = useState(null); // 'edit' | 'logout' | 'notif' | 'wifi'
    const [closing, setClosing] = useState(false);
    const screenRef = useRef(null);

    const open = (k) => { setClosing(false); setSheet(k); };
    const close = () => { setClosing(true); setTimeout(() => { setSheet(null); setClosing(false); }, 320); };
    const rowAction = (m) => (m.view ? () => onGo(m.view) : undefined);

    return (
      <>
        <div className="screen no-sb" ref={screenRef} onScroll={() => setScrolled((screenRef.current?.scrollTop || 0) > 30)}>
          <TopBar scrolled={scrolled}><ProfileHeader onSettings={() => open('edit')} /></TopBar>
          <ProfileCard onEdit={() => open('edit')} />
          <Stats />

          <div className="section">
            <div className="sec-k">Account</div>
            <div className="menu">
              {ACCOUNT.map((m) => <MenuRow key={m.label} {...m} onClick={rowAction(m)} />)}
            </div>
          </div>

          <div className="section">
            <div className="sec-k">Preferences</div>
            <div className="menu">
              <MenuRow ic={Bell} label="Notification Preferences" sub="Push, email & WhatsApp alerts" onClick={() => open('notif')} />
              <MenuRow ic={Lock} label="Change Password" sub="Last changed 3 months ago" onClick={() => open('edit')} />
            </div>
          </div>

          <div className="section">
            <div className="sec-k">Other</div>
            <div className="menu">
              <MenuRow ic={Wifi} label="WiFi Outlet TDA" sub="Password Wi-Fi di showroom TDA" onClick={() => open('wifi')} />
              {OTHER.map((m) => <MenuRow key={m.label} {...m} />)}
            </div>
            <div className="logout" onClick={() => open('logout')}><LogOut size={17} />Log Out</div>
            <div className="ver">TDA Luxury Cars · v2.4.0</div>
          </div>

          <div className="footspace" />
        </div>

        {sheet === 'edit' && <EditSheet onClose={close} closing={closing} />}
        {sheet === 'logout' && <LogoutSheet onClose={close} closing={closing} />}
        {sheet === 'notif' && <NotifPrefSheet onClose={close} closing={closing} />}
        {sheet === 'wifi' && <WifiSheet onClose={close} closing={closing} />}
      </>
    );
  }

  /* ── Notifications view ── */
  const NOTIFS_DATA = [
    { id: 1, Ic: Bell, title: 'Service Due Soon', body: 'Rolls-Royce Ghost — annual service in 3 days. Schedule a pick-up now.', time: '2 hrs ago', unread: true },
    { id: 2, Ic: Crown, title: 'Points Earned', body: '+1,200 pts credited from your recent service booking.', time: 'Yesterday', unread: true },
    { id: 3, Ic: Wrench, title: 'Service Complete', body: 'Ferrari SF90 Stradale is ready for collection at TDA Atelier SCBD.', time: '3 days ago', unread: false },
    { id: 4, Ic: Calendar, title: 'Exclusive Event Invitation', body: "Members' Night at Sentul Circuit — Friday 20 Jun · limited slots.", time: '1 week ago', unread: false },
    { id: 5, Ic: Bell, title: 'New Reward Available', body: 'Private Track Day · 18,000 pts — a slot just opened up for July.', time: '2 weeks ago', unread: false },
  ];

  function Notifications({ onGoBack }) {
    const [items, setItems] = useState(NOTIFS_DATA);
    const markAll = () => setItems(prev => prev.map(n => ({ ...n, unread: false })));
    const markOne = (id) => setItems(prev => prev.map(n => n.id === id ? { ...n, unread: false } : n));

    return (
      <div className="screen no-sb">
        <TopBar scrolled={false}>
          <div className="mh">
            <div><div className="k">Alerts</div><h1>Notifications</h1></div>
            <div className="iconbtn" onClick={onGoBack}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </div>
          </div>
        </TopBar>
        <div className="notif-all-read" onClick={markAll}><Check size={15} />Mark all as read</div>
        <div className="notif-list">
          {items.map(n => (
            <div className="notif-item" key={n.id} onClick={() => markOne(n.id)}>
              <div className="notif-item-ic">
                <n.Ic size={18} />
                {n.unread && <div className="notif-unread-dot" />}
              </div>
              <div className="notif-item-body">
                <div className="notif-item-title" style={n.unread ? {} : { color: 'var(--muted)', fontWeight: 600 }}>{n.title}</div>
                <div className="notif-item-text">{n.body}</div>
                <div className="notif-item-time">{n.time}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="footspace" />
      </div>
    );
  }

  Object.assign(window, { Profile, Notifications });
})();
