/* TDA Luxury Cars — shared primitives.
   SectionHead · StatusBar · TopBar shell · BottomNav · QRCode · MapThumb
   Exposed on window for the view modules. */
(function () {
  const { useState, useEffect } = React;
  const { Home, Garage, Crown, Wrench, User, ChevronR, MapPin } = window;

  /* iOS status bar row (time + signal/wifi/battery) */
  function StatusBar() {
    return (
      <div className="statusbar">
        <div className="sb-time">9:41</div>
        <div className="sb-icons">
          <svg width="18" height="11" viewBox="0 0 18 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx=".6" /><rect x="4.5" y="4.6" width="3" height="6.4" rx=".6" /><rect x="9" y="2.2" width="3" height="8.8" rx=".6" /><rect x="13.5" y="0" width="3" height="11" rx=".6" /></svg>
          <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor"><path d="M8 2.8c2 0 3.9.8 5.3 2.1l1-1A9 9 0 0 0 8 1 9 9 0 0 0 1.7 3.9l1 1A7.4 7.4 0 0 1 8 2.8Z" /><path d="M8 6c1.1 0 2.1.4 2.8 1.1l1-1A6 6 0 0 0 8 4.5 6 6 0 0 0 4.2 6.1l1 1A4 4 0 0 1 8 6Z" /><circle cx="8" cy="9.4" r="1.3" /></svg>
          <svg width="25" height="12" viewBox="0 0 25 12" fill="none"><rect x="1" y="1" width="21" height="10" rx="2.6" stroke="currentColor" strokeOpacity=".4" /><rect x="2.6" y="2.6" width="16" height="6.8" rx="1.4" fill="currentColor" /><path d="M23.4 4v4c.8-.3 1.3-1 1.3-2s-.5-1.7-1.3-2Z" fill="currentColor" fillOpacity=".5" /></svg>
        </div>
      </div>
    );
  }

  /* Sticky top bar shell — pass the per-view header row as children. */
  function TopBar({ scrolled, children }) {
    return (
      <div className={'topbar' + (scrolled ? ' scrolled' : '')}>
        <StatusBar />
        {children}
      </div>
    );
  }

  function SectionHead({ eyebrow, title, action, onAction }) {
    return (
      <div className="sechead">
        <div>
          <div className="eyebrow">{eyebrow}</div>
          <h2 className="sectitle">{title}</h2>
        </div>
        {action && (
          <div className="seeall" onClick={onAction} style={onAction ? { cursor: 'pointer' } : {}}>
            {action}<ChevronR size={13} />
          </div>
        )}
      </div>
    );
  }

  /* Bottom navigation — switches the active view via onGo(id). */
  const NAV = [
    { id: 'home', ic: Home, label: 'Home' },
    { id: 'garage', ic: Garage, label: 'Garage' },
    { id: 'membership', ic: Crown, label: 'Membership' },
    { id: 'service', ic: Wrench, label: 'Service' },
    { id: 'profile', ic: User, label: 'Profile' },
  ];
  function BottomNav({ active, onGo }) {
    return (
      <div className="bottomnav">
        {NAV.map(({ id, ic: Ic, label }) => (
          <div key={id} className={'nav-item' + (active === id ? ' on' : '')} onClick={() => onGo(id)}>
            <span className="ni"><Ic size={22} /></span>
            <span className="nl">{label}</span>
          </div>
        ))}
        <div className="home-ind" />
      </div>
    );
  }

  /* Decorative faux-QR — deterministic from a seed (no real payload). */
  function QRCode({ seed = 7, n = 23, color = '#16130c' }) {
    const boxes = [[0, 0], [0, n - 7], [n - 7, 0]];
    const finderOn = (x, y) => {
      for (const [ox, oy] of boxes) {
        const lx = x - ox, ly = y - oy;
        if (lx >= 0 && lx <= 6 && ly >= 0 && ly <= 6) {
          const ring = lx === 0 || lx === 6 || ly === 0 || ly === 6;
          const center = lx >= 2 && lx <= 4 && ly >= 2 && ly <= 4;
          return ring || center;
        }
      }
      return null;
    };
    const cells = [];
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const inBox = boxes.some(([ox, oy]) => x >= ox && x <= ox + 6 && y >= oy && y <= oy + 6);
      const near = boxes.some(([ox, oy]) => x >= ox - 1 && x <= ox + 7 && y >= oy - 1 && y <= oy + 7);
      let on = false;
      if (inBox) on = finderOn(x, y);
      else if (near) on = false;
      else on = (((x + 1) * (y + 5) * (seed + 3) + x * x + y * 7) % 11) < 5;
      if (on) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1.05" height="1.05" rx="0.22" fill={color} />);
    }
    return (
      <svg viewBox={`-0.5 -0.5 ${n + 1} ${n + 1}`} width="100%" height="100%" shapeRendering="crispEdges">{cells}</svg>
    );
  }

  /* Stylised workshop map thumbnail (service view). */
  function MapThumb() {
    return (
      <svg className="map-svg" width="100%" height="100%" viewBox="0 0 300 138" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="mapbg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#101319" /><stop offset="1" stopColor="#0a0b0e" />
          </linearGradient>
        </defs>
        <rect width="300" height="138" fill="url(#mapbg)" />
        <g fill="#161a21" opacity="0.8">
          <rect x="14" y="14" width="70" height="40" rx="3" /><rect x="98" y="10" width="80" height="34" rx="3" />
          <rect x="196" y="16" width="64" height="46" rx="3" /><rect x="20" y="70" width="58" height="50" rx="3" />
          <rect x="120" y="74" width="70" height="48" rx="3" /><rect x="210" y="80" width="74" height="44" rx="3" />
        </g>
        <g stroke="#272c35" strokeWidth="7" strokeLinecap="round">
          <path d="M0 62 H300" /><path d="M92 0 V138" /><path d="M200 0 V138" /><path d="M0 128 H300" />
        </g>
        <path d="M40 124 L92 124 L92 62 L200 62 L200 28" fill="none" stroke="#C9A66B" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 9" />
        <circle cx="40" cy="124" r="4.5" fill="#C9A66B" />
      </svg>
    );
  }

  /* Reusable car image gallery / slider. */
  function CarGallery({ imgs }) {
    const [idx, setIdx] = useState(0);
    const trackRef = React.useRef(null);
    const onScroll = React.useCallback(() => {
      const el = trackRef.current; if (!el) return;
      setIdx(Math.round(el.scrollLeft / el.clientWidth));
    }, []);
    const go = (i) => trackRef.current?.scrollTo({ left: i * trackRef.current.clientWidth, behavior: 'smooth' });
    return (
      <div className="cg-wrap">
        <div className="cg-track no-sb" ref={trackRef} onScroll={onScroll}>
          {imgs.map((src, i) => (
            <img key={i} src={src} className="cg-slide" alt="" loading="lazy" />
          ))}
        </div>
        <div className="cg-dots">
          {imgs.map((_, i) => (
            <div key={i} className={'cg-dot' + (i === idx ? ' on' : '')} onClick={() => go(i)} />
          ))}
        </div>
      </div>
    );
  }

  /* Brand logo — image asset with a TDA monogram fallback if it's missing. */
  const LOGO_SRC = 'app/media/tda-logo.png';
  function Logo({ className = '', showWord = false }) {
    const [err, setErr] = useState(false);
    if (!err) {
      return <img src={LOGO_SRC} alt="TDA Luxury Cars"
        className={'logo-img ' + className} onError={() => setErr(true)} />;
    }
    return (
      <div className={'logo-fallback ' + className}>
        <div className="splash-logo">
          <span className="logo-dash" />
          <div className="splash-mono">
            <span className="mono-t">T</span><span className="mono-d">D</span><span className="mono-a">A</span>
          </div>
          <span className="logo-dash" />
        </div>
        {showWord && <div className="splash-word">LUXURY CARS</div>}
      </div>
    );
  }

  /* Splash — logo reveal inside a drawn gold ring (shows once on launch). */
  function Splash({ onDone }) {
    const [leaving, setLeaving] = useState(false);
    useEffect(() => {
      const a = setTimeout(() => setLeaving(true), 1850);
      const b = setTimeout(onDone, 2450);
      return () => { clearTimeout(a); clearTimeout(b); };
    }, []);
    return (
      <div className={'splash' + (leaving ? ' leaving' : '')}>
        <div className="splash-stage">
          <svg className="splash-ring-svg" viewBox="0 0 200 200" width="240" height="240">
            <circle className="ring-track" cx="100" cy="100" r="78" />
            <circle className="ring-draw" cx="100" cy="100" r="78" />
          </svg>
          <Logo className="splash-logo-img" showWord />
        </div>
      </div>
    );
  }

  /* LoadingOverlay — shimmering logo shown briefly between view changes. */
  function LoadingOverlay({ show }) {
    if (!show) return null;
    return (
      <div className="loadwrap">
        <div className="load-logo-wrap">
          <Logo className="load-logo-img" />
          <div className="load-shimmer" />
        </div>
      </div>
    );
  }

  Object.assign(window, { StatusBar, TopBar, SectionHead, BottomNav, QRCode, MapThumb, Logo, Splash, LoadingOverlay, CarGallery });
})();
