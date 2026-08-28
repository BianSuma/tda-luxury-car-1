/* TDA Luxury Cars — Car Storage (vehicle storage booking). */
(function () {
  const { useState, useRef } = React;
  const {
    Building, Car, Shield, Calendar, Check, Close, ChevronR, ChevronLeft, Percent,
    TopBar, SectionHead, CarGallery,
  } = window;
  const D = window.TDA;
  const ROOMS = D.HOTEL_ROOMS;
  const DURATIONS = D.HOTEL_DURATIONS;
  const HISTORY = D.HOTEL_HISTORY;
  const idr = D.idr;

  const STATUS_CFG = {
    completed: { label: 'Completed', color: 'var(--ok)' },
    ongoing: { label: 'Ongoing', color: 'var(--warn)' },
    pending: { label: 'Pending', color: 'var(--muted)' },
  };

  /* ── room card (list) ── */
  function RoomCard({ r, onView }) {
    return (
      <div className="inv-card" onClick={() => onView(r)}>
        <div className="inv-imgwrap">
          <img src={r.img} alt={r.name} loading="lazy" />
          <div className="inv-badge">{r.badge}</div>
        </div>
        <div className="inv-body">
          <div className="inv-brand">TDA Car Storage</div>
          <div className="inv-model">{r.name}</div>
          <div className="spec-row">
            <span className="spec"><Building size={13} />{r.size}</span>
            <span className="spec"><Car size={13} />{r.capacity}</span>
          </div>
          <div className="inv-foot">
            <div>
              <div className="price-k">Starting at</div>
              <div className="price-v">{idr(DURATIONS[0].price)}/bln</div>
            </div>
            <div className="view-btn">View<ChevronR size={13} /></div>
          </div>
        </div>
      </div>
    );
  }

  /* ── home section ── */
  function CarHotelSection({ onView }) {
    return (
      <div className="section">
        <SectionHead eyebrow="Car Storage" title="Book a Room for Your Car" />
        <div className="h-scroll no-sb">
          {ROOMS.map((r) => <RoomCard key={r.id} r={r} onView={onView} />)}
        </div>
      </div>
    );
  }

  /* ── room detail (full-screen) ── */
  function RoomDetailPage({ room, onClose, closing, onBook }) {
    if (!room) return null;
    const open = !closing;
    return (
      <div className={'cdetail-page' + (open ? ' open' : '')}>
        <TopBar scrolled={false}>
          <div className="cdetail-topbar">
            <div className="iconbtn" onClick={onClose}><ChevronLeft size={20} /></div>
            <div className="cdetail-title"><div className="eyebrow">{room.badge}</div></div>
            <div style={{ width: 40 }} />
          </div>
        </TopBar>
        <div className="cdetail-body no-sb">
          <CarGallery imgs={room.imgs} />
          <div className="cdetail-info">
            <div className="cdetail-brand">TDA Car Storage</div>
            <div className="cdetail-model">{room.name}</div>
            <div className="cdetail-desc">{room.desc}</div>
            <div className="inv-specs">
              <div className="inv-spec-item"><div className="k">Size</div><div className="v" style={{ fontSize: 14 }}>{room.size}</div></div>
              <div className="inv-spec-item"><div className="k">Capacity</div><div className="v" style={{ fontSize: 14 }}>{room.capacity}</div></div>
              <div className="inv-spec-item"><div className="k">Highlight</div><div className="v" style={{ fontSize: 14 }}>{room.highlight}</div></div>
              <div className="inv-spec-item"><div className="k">Starting Price</div><div className="v" style={{ fontSize: 13 }}>{idr(DURATIONS[0].price)}/bln</div></div>
            </div>
            <div className="card-k" style={{ padding: '0 2px' }}><Shield size={14} />What's Included</div>
            <div className="feat-list">
              {room.features.map((f, i) => (
                <div className="feat-row" key={i}>
                  <div className="fi"><Check size={15} /></div>
                  <b>{f}</b>
                </div>
              ))}
            </div>
          </div>
          <div className="footspace" />
        </div>
        <div className="cdetail-cta">
          <div className="btn-ghost" onClick={onClose}><ChevronLeft size={18} /></div>
          <div className="btn-primary" onClick={onBook}><Calendar size={16} />Book This Room</div>
        </div>
      </div>
    );
  }

  /* ── booking sheet ── */
  function BookingSheet({ room, onClose, closing }) {
    if (!room) return null;
    const open = !closing;
    const [checkIn, setCheckIn] = useState('');
    const [durIdx, setDurIdx] = useState(0);
    const [done, setDone] = useState(false);
    const dur = DURATIONS[durIdx];
    const total = dur.price * dur.months;

    if (done) {
      return (
        <>
          <div className={'scrim' + (open ? ' open' : '')} onClick={onClose} />
          <div className={'sheet no-sb' + (open ? ' open' : '')}>
            <div className="sheet-handle" />
            <div className="rd-success">
              <div className="ok-ring"><Check size={30} /></div>
              <h3>Booking Confirmed</h3>
              <p>Your {room.name} has been reserved. Our concierge will contact you to arrange drop-off.</p>
              <div className="det">
                <div className="row"><span className="k">Room</span><span className="v">{room.name}</span></div>
                <div className="row"><span className="k">Check-in</span><span className="v">{checkIn || '—'}</span></div>
                <div className="row"><span className="k">Duration</span><span className="v">{dur.months} Month{dur.months > 1 ? 's' : ''}</span></div>
                <div className="row"><span className="k">Total</span><span className="v">{idr(total)}</span></div>
              </div>
              <button className="sheet-confirm" onClick={onClose}>Done</button>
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
            <div><div className="k">Car Storage</div><h3>Book — {room.name}</h3></div>
            <div className="sheet-x" onClick={onClose}><Close size={16} /></div>
          </div>

          <div className="field-k" style={{ marginTop: 2 }}>Check-in Date</div>
          <div className="field">
            <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
          </div>

          <div className="field-k">Duration</div>
          <div className="veh-opts">
            {DURATIONS.map((d, i) => (
              <div className={'veh-opt' + (durIdx === i ? ' sel' : '')} key={d.months} onClick={() => setDurIdx(i)}>
                <div className="vo">
                  <b>{d.months} Month{d.months > 1 ? 's' : ''}</b>
                  <small>{idr(d.price)}/bulan</small>
                </div>
                {d.disc > 0 && (
                  <span className="chip sel" style={{ pointerEvents: 'none' }}><Percent size={12} />-{d.disc}%</span>
                )}
                <span className="radio">{durIdx === i && <Check size={12} />}</span>
              </div>
            ))}
          </div>

          <button className="sheet-confirm" onClick={() => checkIn && setDone(true)}>
            <Calendar size={17} />Confirm Booking · {idr(total)}
          </button>
        </div>
      </>
    );
  }

  /* ── history row (list) ── */
  function HistoryRow({ h, room, onView }) {
    const cfg = STATUS_CFG[h.status];
    return (
      <div className="veh-opt" onClick={() => onView(h)}>
        <img src={room.img} alt={room.name} />
        <div className="vo">
          <b>{room.name}</b>
          <small>{h.checkIn} · {h.duration} Month{h.duration > 1 ? 's' : ''}</small>
        </div>
        <span className="status-pill" style={{ '--accentC': cfg.color }}><span className="pdot" />{cfg.label}</span>
        <ChevronR size={14} style={{ color: 'var(--muted)', flexShrink: 0 }} />
      </div>
    );
  }

  /* ── history section ── */
  function HotelHistorySection({ onView }) {
    return (
      <div className="section">
        <SectionHead eyebrow="Car Storage" title="Booking History" />
        <div className="veh-opts">
          {HISTORY.map((h) => {
            const room = ROOMS.find((r) => r.id === h.roomId);
            return <HistoryRow key={h.id} h={h} room={room} onView={onView} />;
          })}
        </div>
      </div>
    );
  }

  /* ── history detail sheet ── */
  function HistoryDetailSheet({ item, onClose, closing }) {
    if (!item) return null;
    const open = !closing;
    const room = ROOMS.find((r) => r.id === item.roomId);
    const cfg = STATUS_CFG[item.status];
    const showCheckIn = item.status === 'ongoing' || item.status === 'completed';
    const showCheckOut = item.status === 'completed';

    return (
      <>
        <div className={'scrim' + (open ? ' open' : '')} onClick={onClose} />
        <div className={'sheet no-sb' + (open ? ' open' : '')}>
          <div className="sheet-handle" />
          <div className="sheet-head">
            <div><div className="k">Booking Detail</div><h3>{room.name}</h3></div>
            <div className="sheet-x" onClick={onClose}><Close size={16} /></div>
          </div>

          <span className="status-pill" style={{ '--accentC': cfg.color, marginBottom: 16 }}>
            <span className="pdot" />{cfg.label}
          </span>

          {showCheckIn || showCheckOut ? (
            <div className={'hist-imgs' + (showCheckIn && showCheckOut ? '' : ' single')}>
              {showCheckIn && (
                <div className="hist-img">
                  <img src={item.checkInImg} alt="Check-in" loading="lazy" />
                  <div className="cap">Check-in Photo</div>
                </div>
              )}
              {showCheckOut && (
                <div className="hist-img">
                  <img src={item.checkOutImg} alt="Check-out" loading="lazy" />
                  <div className="cap">Check-out Photo</div>
                </div>
              )}
            </div>
          ) : (
            <div className="hist-empty">Photos will appear here once the vehicle is dropped off.</div>
          )}

          <div className="det-card">
            <div className="row"><span className="k">Room Type</span><span className="v">{room.name}</span></div>
            <div className="row"><span className="k">Check-in Date</span><span className="v">{item.checkIn}</span></div>
            <div className="row"><span className="k">Duration</span><span className="v">{item.duration} Month{item.duration > 1 ? 's' : ''}</span></div>
            <div className="row"><span className="k">Check-out Date</span><span className="v">{item.checkOut}</span></div>
          </div>
        </div>
      </>
    );
  }

  /* ── standalone Car Storage view (Quick Access → Storage) ── */
  function HotelHeader() {
    return (
      <div className="mh">
        <div><div className="k">TDA · Car Storage</div><h1>Book a Room</h1></div>
      </div>
    );
  }

  function Hotel() {
    const [scrolled, setScrolled] = useState(false);
    const [room, setRoom] = useState(null);
    const [closing, setClosing] = useState(false);
    const [bookOpen, setBookOpen] = useState(false);
    const [bookClosing, setBookClosing] = useState(false);
    const [histItem, setHistItem] = useState(null);
    const [histClosing, setHistClosing] = useState(false);
    const screenRef = useRef(null);

    const openRoom = (r) => { setClosing(false); setRoom(r); };
    const closeRoom = () => { setClosing(true); setTimeout(() => { setRoom(null); setClosing(false); }, 320); };
    const openBook = () => { setBookClosing(false); setBookOpen(true); };
    const closeBook = () => { setBookClosing(true); setTimeout(() => { setBookOpen(false); setBookClosing(false); }, 320); };
    const openHist = (h) => { setHistClosing(false); setHistItem(h); };
    const closeHist = () => { setHistClosing(true); setTimeout(() => { setHistItem(null); setHistClosing(false); }, 320); };

    return (
      <>
        <div className="screen no-sb" ref={screenRef} onScroll={() => setScrolled((screenRef.current?.scrollTop || 0) > 30)}>
          <TopBar scrolled={scrolled}><HotelHeader /></TopBar>
          <div className="section">
            <SectionHead eyebrow="Car Storage" title="All Rooms" action={`${ROOMS.length} rooms`} />
            <div className="h-scroll no-sb">
              {ROOMS.map((r) => <RoomCard key={r.id} r={r} onView={openRoom} />)}
            </div>
          </div>
          <HotelHistorySection onView={openHist} />
          <div className="footspace" />
        </div>
        {room && <RoomDetailPage room={room} onClose={closeRoom} closing={closing} onBook={openBook} />}
        {bookOpen && <BookingSheet room={room} onClose={closeBook} closing={bookClosing} />}
        {histItem && <HistoryDetailSheet item={histItem} onClose={closeHist} closing={histClosing} />}
      </>
    );
  }

  Object.assign(window, { Hotel, CarHotelSection, RoomDetailPage, BookingSheet });
})();
