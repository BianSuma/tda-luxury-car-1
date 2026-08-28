/* TDA Luxury Cars — Showroom list & car detail view. */
(function () {
  const { useState } = React;
  const {
    ChevronR, ChevronLeft, MapPin, Phone, Clock, Check, Bolt, Gauge, Seat,
    Store, Building,
    TopBar, SectionHead, InvCarDetailPage, CarGallery,
  } = window;
  const D = window.TDA;

  /* ── showroom list ── */
  function ShowroomList({ onSelect, onBack }) {
    return (
      <div className="screen no-sb">
        <TopBar scrolled={false}>
          <div className="sr-back-header">
            <div className="iconbtn" onClick={onBack}><ChevronLeft size={20} /></div>
            <h1>Showrooms</h1>
            <div style={{ width: 40 }} />
          </div>
        </TopBar>
        <div className="section reveal">
          <div className="eyebrow">TDA · Locations</div>
          <h2 className="sectitle" style={{ margin: '5px 0 0' }}>Our Showrooms</h2>
        </div>
        <div className="showroom-list">
          {D.SHOWROOMS.map((sr) => (
            <div className="showroom-card" key={sr.id} onClick={() => onSelect(sr)}>
              <div className="showroom-img">
                <img src={sr.img} alt={sr.name} loading="lazy" />
              </div>
              <div className="showroom-body">
                <div className="showroom-city">{sr.city}</div>
                <div className="showroom-name">{sr.name}</div>
                <div className="showroom-addr">{sr.address}</div>
                <div className="showroom-tags">
                  {sr.services.map(s => <span key={s} className="showroom-tag">{s}</span>)}
                </div>
                <div className="showroom-meta">
                  <span><Clock size={13} />{sr.hours}</span>
                  <span><Phone size={13} />{sr.phone}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="footspace" />
      </div>
    );
  }

  /* ── showroom detail ── */
  function ShowroomDetail({ sr, onBack, onViewCar }) {
    const [open, setOpen] = useState(true);
    return (
      <div className={'sr-detail-screen' + (open ? ' open' : '')}>
        <div className="sr-detail-hero">
          <img src={sr.img} alt={sr.name} />
          <div className="sr-back">
            <div className="iconbtn" onClick={onBack}><ChevronLeft size={20} /></div>
          </div>
        </div>
        <div className="sr-detail-body no-sb" style={{ overflowY: 'auto' }}>
          <div className="sr-detail-city">{sr.city}</div>
          <div className="sr-detail-name">{sr.name}</div>
          <div className="showroom-tags" style={{ marginTop: 10 }}>
            {sr.services.map(s => <span key={s} className="showroom-tag">{s}</span>)}
          </div>

          <div style={{ marginTop: 18, background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 18, padding: '4px 16px' }}>
            <div className="sr-info-row">
              <MapPin size={16} />
              <div className="sit"><b>Address</b><small>{sr.address}, {sr.city}</small></div>
            </div>
            <div className="sr-info-row">
              <Clock size={16} />
              <div className="sit"><b>Operating Hours</b><small>{sr.hours}</small></div>
            </div>
            <div className="sr-info-row">
              <Phone size={16} />
              <div className="sit"><b>Contact</b><small>{sr.phone}</small></div>
            </div>
          </div>

          <div style={{ marginTop: 24 }}>
            <SectionHead eyebrow="Available at This Location" title="Featured Cars" />
            <div className="h-scroll no-sb" style={{ paddingLeft: 0, marginLeft: 0 }}>
              {D.INVENTORY.map((d) => (
                <ShowroomCarCard key={d.model} d={d} onView={onViewCar} />
              ))}
            </div>
          </div>
          <div className="footspace" />
        </div>
      </div>
    );
  }

  function ShowroomCarCard({ d, onView }) {
    return (
      <div className="inv-card" style={{ minWidth: 240, width: 240 }} onClick={() => onView(d)}>
        <div className="inv-imgwrap">
          <img src={d.img} alt={d.model} loading="lazy" />
          <div className="inv-badge">{d.badge}</div>
        </div>
        <div className="inv-body">
          <div className="inv-brand">{d.brand}</div>
          <div className="inv-model">{d.model}</div>
          <div className="spec-row">
            <span className="spec"><Bolt size={13} />{d.hp}</span>
            <span className="spec"><Gauge size={13} />{d.top}</span>
          </div>
          <div className="inv-foot">
            <div className="price-v" style={{ fontSize: 14 }}>{d.price}</div>
            <div className="view-btn">Detail<ChevronR size={13} /></div>
          </div>
        </div>
      </div>
    );
  }

  /* ── main showroom view ── */
  function Showroom({ onGo }) {
    const [mode, setMode] = useState('list'); // 'list' | 'detail' | 'car'
    const [selectedSR, setSelectedSR] = useState(null);
    const [selectedCar, setSelectedCar] = useState(null);
    const [carClosing, setCarClosing] = useState(false);

    const openCar = (d) => { setCarClosing(false); setSelectedCar(d); setMode('car'); };
    const closeCar = () => {
      setCarClosing(true);
      setTimeout(() => { setCarClosing(false); setSelectedCar(null); setMode(selectedSR ? 'detail' : 'list'); }, 320);
    };

    return (
      <div style={{ position: 'absolute', inset: 0 }}>
        {/* always mount list */}
        {mode === 'list' && (
          <ShowroomList
            onSelect={(sr) => { setSelectedSR(sr); setMode('detail'); }}
            onBack={() => onGo('home')}
          />
        )}
        {mode === 'detail' && selectedSR && (
          <ShowroomDetail
            sr={selectedSR}
            onBack={() => setMode('list')}
            onViewCar={openCar}
          />
        )}
        {(mode === 'car' || carClosing) && selectedCar && (
          <InvCarDetailPage d={selectedCar} onClose={closeCar} closing={carClosing} />
        )}
      </div>
    );
  }

  Object.assign(window, { Showroom });
})();
