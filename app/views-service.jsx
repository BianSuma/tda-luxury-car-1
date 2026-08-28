/* TDA Luxury Cars — Service Center view. */
(function () {
  const { useState, useRef } = React;
  const {
    Tow, Phone, Wrench, Calendar, Clock, MapPin, Check, ChevronR, Navigation,
    Car, ArrowUR, Close,
    TopBar, SectionHead, MapThumb,
  } = window;
  const D = window.TDA;
  const { SVC_VEHICLES: VEHICLES, SERVICE_TYPES, STEPS, ACTIVE_STEP, SVC_HISTORY: HISTORY, PROMOS, DATES } = D;

  /* ── header ── */
  function ServiceHeader() {
    return (
      <div className="mh">
        <div><div className="k">TDA · Care</div><h1>Service Center</h1></div>
        <div className="iconbtn"><Phone size={18} /></div>
      </div>
    );
  }

  /* ── booking sheet ── */
  function BookSheet({ onClose, closing }) {
    const open = !closing;
    const [veh, setVeh] = useState('ghost');
    const [type, setType] = useState('routine');
    const [date, setDate] = useState('14');
    const [done, setDone] = useState(false);
    const typeLabel = SERVICE_TYPES.find(s => s.id === type)?.label;
    const vehName = VEHICLES.find(v => v.id === veh)?.name;
    return (
      <>
        <div className={'scrim' + (open ? ' open' : '')} onClick={onClose} />
        <div className={'sheet no-sb' + (open ? ' open' : '')}>
          <div className="sheet-handle" />
          {done ? (
            <div className="rd-success">
              <div className="ok-ring"><Check size={30} /></div>
              <h3>Booking Requested</h3>
              <p>Your service advisor will confirm shortly. A valet pick-up can be arranged at no cost.</p>
              <div className="det">
                <div className="row"><span className="k">Vehicle</span><span className="v">{vehName}</span></div>
                <div className="row"><span className="k">Service</span><span className="v">{typeLabel}</span></div>
                <div className="row"><span className="k">Date</span><span className="v">{date} Jun 2026 · 10:00</span></div>
                <div className="row"><span className="k">Workshop</span><span className="v">SCBD Atelier</span></div>
              </div>
              <button className="sheet-confirm" onClick={onClose}>Done</button>
            </div>
          ) : (
            <>
              <div className="sheet-head">
                <div><div className="k">Schedule</div><h3>Book a Service</h3></div>
                <div className="sheet-x" onClick={onClose}><Close size={16} /></div>
              </div>

              <div className="field-k">Select vehicle</div>
              <div className="veh-opts">
                {VEHICLES.map((v) => (
                  <div className={'veh-opt' + (veh === v.id ? ' sel' : '')} key={v.id} onClick={() => setVeh(v.id)}>
                    <img src={v.img} alt="" />
                    <div className="vo"><b>{v.name}</b><small>{v.plate}</small></div>
                    <span className="radio">{veh === v.id && <Check size={12} />}</span>
                  </div>
                ))}
              </div>

              <div className="field-k">Service type</div>
              <div className="chips">
                {SERVICE_TYPES.map(({ id, label, ic: Ic }) => (
                  <div className={'chip' + (type === id ? ' sel' : '')} key={id} onClick={() => setType(id)}><Ic size={15} />{label}</div>
                ))}
              </div>

              <div className="field-k">Preferred date · June</div>
              <div className="dates no-sb">
                {DATES.map((d) => (
                  <div className={'date-chip' + (date === d.dn ? ' sel' : '')} key={d.dn} onClick={() => setDate(d.dn)}>
                    <span className="dd">{d.dd}</span><span className="dn">{d.dn}</span>
                  </div>
                ))}
              </div>

              <div className="field-k">Workshop</div>
              <div className="veh-opts">
                <div className="veh-opt sel">
                  <span className="radio" style={{ background: 'var(--grad-gold)', borderColor: 'var(--gold)', color: '#1a140a' }}><Check size={12} /></span>
                  <div className="vo"><b>TDA Service Atelier — SCBD</b><small>4.2 km · valet available</small></div>
                  <MapPin size={16} style={{ color: 'var(--gold)' }} />
                </div>
                <div className="veh-opt">
                  <span className="radio" />
                  <div className="vo"><b>TDA Atelier — PIK Avenue</b><small>11.8 km · drop-off</small></div>
                  <MapPin size={16} style={{ color: 'var(--muted)' }} />
                </div>
              </div>

              <button className="sheet-confirm" onClick={() => setDone(true)}><Calendar size={17} />Request Booking</button>
            </>
          )}
        </div>
      </>
    );
  }

  /* ── towing sheet ── */
  function TowSheet({ onClose, closing }) {
    const open = !closing;
    return (
      <>
        <div className={'scrim' + (open ? ' open' : '')} onClick={onClose} />
        <div className={'sheet no-sb' + (open ? ' open' : '')}>
          <div className="sheet-handle" />
          <div className="sheet-head">
            <div><div className="k" style={{ color: '#E0696A' }}>Priority Assistance</div><h3>Emergency Towing</h3></div>
            <div className="sheet-x" onClick={onClose}><Close size={16} /></div>
          </div>
          <div className="tow" style={{ marginBottom: 16 }}>
            <div className="ti"><span className="pulse" /><Tow size={24} /></div>
            <div className="tt"><b>Connecting concierge…</b><small>Locating your nearest TDA unit</small></div>
          </div>
          <div className="veh-opts">
            <div className="veh-opt"><span className="radio" style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}><MapPin size={12} /></span><div className="vo"><b>Share live location</b><small>Jl. Sudirman, Jakarta · GPS on</small></div></div>
            <div className="veh-opt"><span className="radio" style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}><Car size={12} /></span><div className="vo"><b>Rolls-Royce Ghost</b><small>B 8 TDA · flatbed dispatched</small></div></div>
          </div>
          <button className="sheet-confirm" onClick={onClose} style={{ background: 'linear-gradient(135deg,#C0392B,#7a1f1f)', color: '#fff' }}><Phone size={17} />Call Concierge · 0:18 ETA</button>
        </div>
      </>
    );
  }

  /* ── WiFi card ── */
  function WifiCard({ wifi }) {
    const [show, setShow] = useState(false);
    return (
      <div className="section">
        <SectionHead eyebrow="Amenities" title="Guest WiFi" />
        <div className="wifi-card">
          <div className="wifi-head">
            <div className="wifi-ic">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.55a11 11 0 0 1 14.08 0" /><path d="M1.42 9a16 16 0 0 1 21.16 0" />
                <path d="M8.53 16.11a6 6 0 0 1 6.95 0" /><circle cx="12" cy="20" r="1" fill="currentColor" />
              </svg>
            </div>
            <div className="wifi-info">
              <b>{wifi.ssid}</b>
              <small>{wifi.note}</small>
            </div>
          </div>
          <div className="wifi-body">
            <div className={'wifi-pw' + (show ? '' : ' hidden')}>{show ? wifi.password : '•  •  •  •  •  •  •  •'}</div>
            <div className="wifi-toggle" onClick={() => setShow(v => !v)}>
              {show
                ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" /><line x1="1" y1="1" x2="23" y2="23" /></svg>
                : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></svg>
              }
              {show ? 'Hide' : 'Show'}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── view ── */
  function Service() {
    const [scrolled, setScrolled] = useState(false);
    const [sheet, setSheet] = useState(null); // 'book' | 'tow' | null
    const [closing, setClosing] = useState(false);
    const screenRef = useRef(null);

    const open = (k) => { setClosing(false); setSheet(k); };
    const close = () => { setClosing(true); setTimeout(() => { setSheet(null); setClosing(false); }, 320); };

    const reminderC = 'var(--danger)';
    const fillW = (ACTIVE_STEP + 0.5) / STEPS.length;
    const fillPct = ((fillW - 0.125) / 0.75) * 75;

    return (
      <>
        <div className="screen no-sb" ref={screenRef} onScroll={() => setScrolled((screenRef.current?.scrollTop || 0) > 30)}>
          <TopBar scrolled={scrolled}><ServiceHeader /></TopBar>

          {/* Emergency towing */}
          <div className="section reveal">
            <div className="tow" onClick={() => open('tow')}>
              <div className="ti"><span className="pulse" /><Tow size={24} /></div>
              <div className="tt"><b>Emergency Towing</b><small>24/7 concierge · Avg. 18 min response</small></div>
              <div className="tcall"><Phone size={18} /></div>
            </div>
          </div>

          {/* Service reminder */}
          <div className="section">
            <SectionHead eyebrow="Service Reminder" title="Stay Road-Ready" />
            <div className="svc-rem" style={{ '--accentC': reminderC }}>
              <div className="sr-top">
                <img className="sr-thumb" src={VEHICLES[0].img} alt="" />
                <div className="sr-meta"><b>Rolls-Royce Ghost</b><small>B 8 TDA · 12,480 km</small></div>
                <div className="status-pill"><span className="pdot" />Due soon</div>
              </div>
              <div className="sr-bar">
                <div className="sr-due"><div className="k">Next Service</div><div className="v">12 Jun 2026</div></div>
                <div className="sr-count"><b>3</b><small>days<br />left</small></div>
              </div>
            </div>
          </div>

          {/* Book a service */}
          <div className="section">
            <div className="big-cta" onClick={() => open('book')}>
              <div className="ci"><Wrench size={22} /></div>
              <div className="ct"><b>Book a Service</b><small>Vehicle · type · date · workshop</small></div>
              <ChevronR size={20} />
            </div>
          </div>

          {/* Status tracking */}
          <div className="section">
            <SectionHead eyebrow="Live Status" title="Service Tracking" />
            <div className="track">
              <div className="track-top">
                <div className="tt"><b>Ferrari SF90 Stradale</b><small>Major Service · B 21 TDA</small></div>
                <div className="track-ref">#SVC-2261</div>
              </div>
              <div className="stepper">
                <div className="step-fill" style={{ width: fillPct + '%' }} />
                {STEPS.map((s, i) => (
                  <div className={'step ' + (i < ACTIVE_STEP ? 'done' : i === ACTIVE_STEP ? 'active' : '')} key={s}>
                    <span className="st-dot">{i < ACTIVE_STEP ? <Check size={14} /> : i === ACTIVE_STEP ? <Wrench size={13} /> : i + 1}</span>
                    <span className="st-label">{s}</span>
                  </div>
                ))}
              </div>
              <div className="track-eta"><Clock size={15} />Estimated ready by <b>14 Jun, 17:00</b></div>
            </div>
          </div>

          {/* Workshop */}
          <div className="section">
            <SectionHead eyebrow="Nearest Workshop" title="TDA Service Atelier" />
            <div className="workshop">
              <div className="map-thumb">
                <MapThumb />
                <div className="map-pin"><MapPin size={30} /></div>
                <div className="map-badge">4.2 km away</div>
              </div>
              <div className="ws-body">
                <div className="ws-row"><MapPin size={16} /><div className="wt"><b>TDA Service Atelier — SCBD</b><small>Jl. Jend. Sudirman Kav. 52, Jakarta Selatan</small></div></div>
                <div className="ws-row"><Clock size={16} /><div className="wt"><b>Open · closes 20:00</b><small>Mon–Sat · valet pick-up available</small></div></div>
                <div className="ws-dir"><Navigation size={16} />Get Directions</div>
              </div>
            </div>
          </div>

          {/* WiFi */}
          {D.WIFI && <WifiCard wifi={D.WIFI} />}

          {/* History */}
          <div className="section">
            <SectionHead eyebrow="Records" title="Purchase & Service History" action="Export" />
            <div className="timeline">
              {HISTORY.map((h, i) => (
                <div className="tl-item" key={i}>
                  <div className="tl-dot" />
                  <div className="tl-date">{h.date}</div>
                  <div className="tl-title">{h.title}</div>
                  <div className="tl-note">{h.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Promotions */}
          <div className="section">
            <SectionHead eyebrow="Offers" title="Service Promotions" action="See all" />
            <div className="h-scroll no-sb">
              {PROMOS.map((p, i) => (
                <div className="promo" key={i}>
                  <img src={p.img} alt="" loading="lazy" />
                  <div className="pg" />
                  <div className="pc">
                    <div className="pk">{p.k}</div>
                    <div className="ph">{p.h.split('\n').map((l, j) => <React.Fragment key={j}>{l}{j === 0 && <br />}</React.Fragment>)}</div>
                    <div className="ps">{p.s}</div>
                    <div className="pcta">{p.cta}<ArrowUR size={13} /></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="footspace" />
        </div>

        {sheet === 'book' && <BookSheet onClose={close} closing={closing} />}
        {sheet === 'tow' && <TowSheet onClose={close} closing={closing} />}
      </>
    );
  }

  Object.assign(window, { Service });
})();
