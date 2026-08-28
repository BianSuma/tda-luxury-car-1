/* TDA Luxury Cars — My Garage view. */
(function () {
  const { useState, useRef, useCallback } = React;
  const {
    Plus, Crown, Wrench, Shield, FileText, Tow, Phone, Clock, Calendar,
    Download, Share, Close, Activity, Gauge, Check, Sparkle, ChevronR, ChevronLeft,
    TopBar, SectionHead, QRCode, CarGallery,
  } = window;
  const D = window.TDA;
  const VEHICLES = D.GARAGE_VEHICLES;
  const OWNER = D.OWNER;
  const STRIDE = 316;

  /* ── header ── */
  function GarageHeader({ onAdd }) {
    return (
      <div className="gh">
        <div className="gh-l">
          <div className="k">TDA · Ownership</div>
          <h1>My Garage</h1>
        </div>
        <div className="add-btn" onClick={onAdd}><Plus size={16} />Add Vehicle</div>
      </div>
    );
  }

  /* ── membership mini ── */
  function MemberMini({ onOpen }) {
    return (
      <div className="section reveal">
        <div className="mem-mini" onClick={onOpen}>
          <div className="mm-crown"><Crown size={22} /></div>
          <div className="mm-info">
            <div className="mm-tier"><b>Gold</b><span className="chip">Tier III</span></div>
            <div className="mm-pts"><span className="n">48,250</span><span className="u">Points · No. TDA·0427</span></div>
          </div>
          <div className="qr-tile"><QRCode seed={427} n={21} /></div>
        </div>
      </div>
    );
  }

  /* ── vehicle carousel ── */
  function Vehicles({ active, setActive }) {
    const trackRef = useRef(null);
    const onScroll = useCallback(() => {
      const el = trackRef.current; if (!el) return;
      const i = Math.max(0, Math.min(VEHICLES.length - 1, Math.round(el.scrollLeft / STRIDE)));
      setActive(i);
    }, [setActive]);
    const go = (i) => trackRef.current?.scrollTo({ left: i * STRIDE, behavior: 'smooth' });

    return (
      <div className="section">
        <SectionHead eyebrow="My Vehicles" title="The Collection" action={`${VEHICLES.length} cars`} />
        <div className="veh-track no-sb" ref={trackRef} onScroll={onScroll}>
          {VEHICLES.map((v, i) => (
            <div className={'veh-card' + (i === active ? ' active' : '')} key={v.model} onClick={() => go(i)}>
              <img src={v.img} alt={v.model} loading="lazy" />
              <div className="vg" />
              <div className="veh-badge">{v.badge}</div>
              <div className="veh-plate">{v.plate}</div>
              <div className="veh-body">
                <div className="veh-model">{v.brand} {v.model}</div>
                <div className="veh-meta">
                  <span><Calendar size={13} />Owned since {v.since}</span>
                  <span><Gauge size={13} />{v.km}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="veh-dots">
          {VEHICLES.map((_, i) => <div key={i} className={'vdot' + (i === active ? ' on' : '')} onClick={() => go(i)} />)}
        </div>
      </div>
    );
  }

  /* ── detail panel (inline summary) ── */
  function Detail({ v, onDoc, onViewDetail }) {
    const st = D.statusOf(v.service.days);
    const docs = [
      { id: 'STNK', label: 'STNK', sub: `Exp ${v.stnk}`, ok: true },
      { id: 'BPKB', label: 'BPKB', sub: 'Secured', ok: true },
      { id: 'INS', label: 'Asuransi', sub: v.insType, ok: true },
    ];
    return (
      <div className="section">
        <SectionHead eyebrow="Vehicle Detail" title={`${v.model} · Overview`} />
        <div className="detail-anim" key={v.model}>
          <div className="d-row">
            <div className="card reminder" style={{ '--accentC': st.c }}>
              <div className="card-k"><Wrench size={14} />Next Service</div>
              <div className="rem-date">{v.service.date}</div>
              <div className="rem-sub">{v.service.sub}</div>
              <div className="status-pill"><span className="pdot" />{st.t}</div>
            </div>
            <div className="card">
              <div className="card-k"><Shield size={14} />Warranty</div>
              <div className="war-state"><span className="tick"><Check size={12} /></span>Active</div>
              <div className="war-until">Covered until<br /><b style={{ color: 'var(--text)', fontWeight: 600 }}>{v.warranty}</b></div>
              <div className="war-until" style={{ marginTop: 10 }}>Plate · <b style={{ color: 'var(--gold2)' }}>{v.plate}</b></div>
            </div>
          </div>

          <div style={{ marginTop: 18 }}>
            <div className="card-k" style={{ padding: '0 2px' }}><FileText size={14} />Digital Documents</div>
            <div className="docs">
              {docs.map((d) => (
                <div className="doc" key={d.id} onClick={() => onDoc(d.id)}>
                  <div className="di"><FileText size={18} /></div>
                  <div>
                    <b>{d.label}</b>
                    <small className="ok" style={{ display: 'block', marginTop: 2 }}>{d.sub}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="vdetail-btn" onClick={onViewDetail}>
            View Full Detail <ChevronR size={14} />
          </div>
        </div>
      </div>
    );
  }

  /* ── garage car detail full-screen page ── */
  function GarageCarDetailPage({ v, onClose, onDoc }) {
    const st = D.statusOf(v.service.days);
    const imgs = v.imgs || [v.img];
    const docs = [
      { id: 'STNK', label: 'STNK', sub: `Exp ${v.stnk}` },
      { id: 'BPKB', label: 'BPKB', sub: 'Secured' },
      { id: 'INS', label: 'Asuransi', sub: v.insType },
    ];
    return (
      <div className="cdetail-page open">
        <TopBar scrolled={false}>
          <div className="cdetail-topbar">
            <div className="iconbtn" onClick={onClose}><ChevronLeft size={20} /></div>
            <div className="cdetail-title">
              <div className="eyebrow">My Vehicle</div>
            </div>
            <div style={{ width: 40 }} />
          </div>
        </TopBar>
        <div className="cdetail-body no-sb">
          <CarGallery imgs={imgs} />
          <div className="cdetail-info">
            <div className="cdetail-brand">{v.brand}</div>
            <div className="cdetail-model">{v.model}</div>
            <div className="cdetail-plate">{v.plate}</div>

            <div className="d-row" style={{ marginTop: 4 }}>
              <div className="card reminder" style={{ '--accentC': st.c }}>
                <div className="card-k"><Wrench size={14} />Next Service</div>
                <div className="rem-date" style={{ fontSize: 16 }}>{v.service.date}</div>
                <div className="rem-sub">{v.service.sub}</div>
                <div className="status-pill"><span className="pdot" />{st.t}</div>
              </div>
              <div className="card">
                <div className="card-k"><Shield size={14} />Warranty</div>
                <div className="war-state" style={{ fontSize: 16 }}><span className="tick"><Check size={12} /></span>Active</div>
                <div className="war-until">Until<br /><b style={{ color: 'var(--text)', fontWeight: 600 }}>{v.warranty}</b></div>
              </div>
            </div>

            <div style={{ marginTop: 18 }}>
              <div className="card-k" style={{ padding: '0 2px' }}><FileText size={14} />Digital Documents</div>
              <div className="docs" style={{ marginTop: 12 }}>
                {docs.map((d) => (
                  <div className="doc" key={d.id} onClick={() => onDoc(d.id)}>
                    <div className="di"><FileText size={18} /></div>
                    <div><b>{d.label}</b><small className="ok" style={{ display: 'block', marginTop: 2 }}>{d.sub}</small></div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginTop: 18 }}>
              <div className="card-k" style={{ padding: '0 2px' }}><Clock size={14} />Service History</div>
              <div className="timeline mt">
                {v.history.map((h, i) => (
                  <div className="tl-item" key={i}>
                    <div className="tl-dot" />
                    <div className="tl-date">{h.date}</div>
                    <div className="tl-title">{h.title}</div>
                    <div className="tl-note">{h.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="footspace" />
        </div>
        <div className="cdetail-cta">
          <div className="btn-ghost" onClick={onClose}><ChevronLeft size={18} /></div>
          <div className="btn-primary"><Wrench size={16} />Book Service</div>
        </div>
      </div>
    );
  }

  /* ── quick actions ── */
  function QuickActions() {
    return (
      <div className="section">
        <div className="qa2">
          <div className="qa-btn">
            <div className="qi"><Wrench size={18} /></div>
            <div className="qt"><b>Book Service</b><small>Date &amp; valet</small></div>
          </div>
          <div className="qa-btn">
            <div className="qi"><Activity size={18} /></div>
            <div className="qt"><b>Track Status</b><small>Live updates</small></div>
          </div>
        </div>
        <div className="tow">
          <div className="ti"><span className="pulse" /><Tow size={24} /></div>
          <div className="tt"><b>Emergency Towing</b><small>24/7 concierge · Avg. 18 min response</small></div>
          <div className="tcall"><Phone size={17} /></div>
        </div>
      </div>
    );
  }

  /* ── add vehicle sheet ── */
  function AddVehicleSheet({ onClose, closing }) {
    const open = !closing;
    const [saved, setSaved] = useState(false);
    const [form, setForm] = useState({ brand: '', model: '', year: '', plate: '', color: '', since: '' });
    const set = (k, v) => setForm(p => ({ ...p, [k]: v }));
    const years = Array.from({ length: 12 }, (_, i) => String(2026 - i));

    if (saved) {
      return (
        <>
          <div className={'scrim' + (open ? ' open' : '')} onClick={onClose} />
          <div className={'sheet no-sb' + (open ? ' open' : '')}>
            <div className="sheet-handle" />
            <div className="avform-success confirm-c">
              <div className="ring" style={{ color: 'var(--gold2)', background: 'rgba(201,166,107,0.12)', borderColor: 'rgba(201,166,107,0.3)' }}>
                <Check size={28} />
              </div>
              <h3>Vehicle Added</h3>
              <p>Your {form.brand} {form.model} has been added to your garage.</p>
              <div className="confirm-cta">
                <div className="b" style={{ background: 'var(--grad-gold)', color: '#1a140a' }} onClick={onClose}>Done</div>
              </div>
            </div>
          </div>
        </>
      );
    }

    return (
      <>
        <div className={'scrim' + (open ? ' open' : '')} onClick={onClose} />
        <div className={'sheet no-sb' + (open ? ' open' : '')}>
          <div className="sheet-handle" />
          <div className="sheet-head">
            <div><div className="k">Garage</div><h3>Add Vehicle</h3></div>
            <div className="sheet-x" onClick={onClose}><Close size={16} /></div>
          </div>
          <div className="field">
            <div className="fk">Brand / Manufacturer</div>
            <input placeholder="e.g. Rolls-Royce" value={form.brand} onChange={e => set('brand', e.target.value)} />
          </div>
          <div className="field">
            <div className="fk">Model</div>
            <input placeholder="e.g. Ghost" value={form.model} onChange={e => set('model', e.target.value)} />
          </div>
          <div className="field">
            <div className="fk">Year</div>
            <select value={form.year} onChange={e => set('year', e.target.value)}>
              <option value="">Select year</option>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div className="field">
            <div className="fk">License Plate</div>
            <input placeholder="e.g. B 1234 ABC" value={form.plate}
              onChange={e => set('plate', e.target.value.toUpperCase())} style={{ textTransform: 'uppercase' }} />
          </div>
          <div className="field">
            <div className="fk">Colour</div>
            <input placeholder="e.g. Diamond Black" value={form.color} onChange={e => set('color', e.target.value)} />
          </div>
          <div className="field">
            <div className="fk">Purchase Year</div>
            <select value={form.since} onChange={e => set('since', e.target.value)}>
              <option value="">Select year</option>
              {years.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <button className="sheet-confirm" onClick={() => form.brand && form.model ? setSaved(true) : null}>
            <Check size={17} />Save Vehicle
          </button>
        </div>
      </>
    );
  }

  /* ── bottom sheet (docs + member pass) ── */
  function DocSheet({ type, v, onClose, closing }) {
    if (!type) return null;
    const open = !closing;
    let body;
    if (type === 'MEMBER') {
      body = (
        <>
          <div className="sheet-head">
            <div className="st"><div className="k">TDA Privé</div><h3>Member Pass</h3></div>
            <div className="sheet-x" onClick={onClose}><Close size={16} /></div>
          </div>
          <div className="memqr">
            <div className="big"><QRCode seed={427} n={25} /></div>
            <div className="nm">{OWNER}</div>
            <div className="id">GOLD · NO. TDA·0427</div>
            <div className="hint">Present this pass at any TDA showroom, padel club, or restaurant for instant member recognition.</div>
          </div>
        </>
      );
    } else {
      const map = {
        STNK: {
          k: 'Vehicle Registration', title: 'STNK',
          fields: [
            { k: 'Plate No.', v: v.plate }, { k: 'Owner', v: OWNER },
            { k: 'Brand & Type', v: `${v.brand} ${v.model}`, full: true },
            { k: 'Year', v: v.year }, { k: 'Colour', v: v.color },
          ],
          valid: v.stnk, vlabel: 'Valid until',
        },
        BPKB: {
          k: 'Ownership Book', title: 'BPKB',
          fields: [
            { k: 'Owner', v: OWNER }, { k: 'Plate No.', v: v.plate },
            { k: 'Vehicle', v: `${v.brand} ${v.model}`, full: true },
            { k: 'Chassis (VIN)', v: v.vin }, { k: 'Custody', v: 'TDA Vault' },
          ],
          valid: 'Secured', vlabel: 'Status',
        },
        INS: {
          k: 'Insurance Policy', title: 'Asuransi',
          fields: [
            { k: 'Policy No.', v: `TDA-${v.seedDoc}94-IN` }, { k: 'Insurer', v: 'TDA Assurance' },
            { k: 'Vehicle', v: `${v.brand} ${v.model}`, full: true },
            { k: 'Coverage', v: v.insType }, { k: 'Sum Insured', v: 'On file' },
          ],
          valid: v.insExp, vlabel: 'Active until',
        },
      }[type];
      body = (
        <>
          <div className="sheet-head">
            <div className="st"><div className="k">{map.k}</div><h3>{map.title} Preview</h3></div>
            <div className="sheet-x" onClick={onClose}><Close size={16} /></div>
          </div>
          <div className="docmock">
            <div className="dm-top">
              <div className="dm-brand"><div className="m">T</div><b>TDA Luxury Cars</b></div>
              <div className="dm-type">{map.title}</div>
            </div>
            <div className="dm-fields">
              {map.fields.map((f, i) => (
                <div className={'dm-f' + (f.full ? ' full' : '')} key={i}>
                  <div className="k">{f.k}</div><div className="v">{f.v}</div>
                </div>
              ))}
            </div>
            <div className="dm-foot">
              <div className="dm-valid">{map.vlabel} <b>{map.valid}</b></div>
              <div className="dm-stamp"><Sparkle size={14} /></div>
            </div>
          </div>
          <div className="sheet-actions">
            <div className="sa ghost"><Share size={16} />Share</div>
            <div className="sa primary"><Download size={16} />Download</div>
          </div>
        </>
      );
    }
    return (
      <>
        <div className={'scrim' + (open ? ' open' : '')} onClick={onClose} />
        <div className={'sheet no-sb' + (open ? ' open' : '')}>
          <div className="sheet-handle" />
          {body}
        </div>
      </>
    );
  }

  /* ── view ── */
  function Garage() {
    const [scrolled, setScrolled] = useState(false);
    const [active, setActive] = useState(0);
    const [sheet, setSheet] = useState(null);
    const [closing, setClosing] = useState(false);
    const [addOpen, setAddOpen] = useState(false);
    const [detailVeh, setDetailVeh] = useState(null);
    const screenRef = useRef(null);

    const openSheet = (type) => { setClosing(false); setSheet(type); };
    const closeSheet = () => { setClosing(true); setTimeout(() => { setSheet(null); setClosing(false); }, 320); };
    const openAdd = () => { setClosing(false); setAddOpen(true); };
    const closeAdd = () => { setClosing(true); setTimeout(() => { setAddOpen(false); setClosing(false); }, 320); };

    const v = VEHICLES[active];

    if (detailVeh) {
      return (
        <>
          <GarageCarDetailPage v={detailVeh} onClose={() => setDetailVeh(null)} onDoc={(type) => openSheet(type)} />
          <DocSheet type={sheet} v={detailVeh} onClose={closeSheet} closing={closing} />
        </>
      );
    }

    return (
      <>
        <div className="screen no-sb" ref={screenRef} onScroll={() => setScrolled((screenRef.current?.scrollTop || 0) > 30)}>
          <TopBar scrolled={scrolled}><GarageHeader onAdd={openAdd} /></TopBar>
          <MemberMini onOpen={() => openSheet('MEMBER')} />
          <Vehicles active={active} setActive={setActive} />
          <Detail v={v} onDoc={openSheet} onViewDetail={() => setDetailVeh(v)} />
          <QuickActions />
          <div className="footspace" />
        </div>
        <DocSheet type={sheet} v={v} onClose={closeSheet} closing={closing} />
        {addOpen && <AddVehicleSheet onClose={closeAdd} closing={false} />}
      </>
    );
  }

  Object.assign(window, { Garage });
})();
