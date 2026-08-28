/* TDA Luxury Cars — App controller.
   Owns tweak tokens, view switching and the device frame; mounts the active
   view from window.{Home,Garage,Membership,Service,Profile}. */
(function () {
  const { useState, useRef } = React;
  const { Home, Garage, Membership, Service, Profile, Notifications, Showroom, Hotel, BottomNav, Splash, LoadingOverlay } = window;
  const { useTweaks, TweaksPanel, TweakSection, TweakColor, TweakSelect, TweakRadio, TweakSlider, TweakToggle } = window;

  /* ── tweak palettes ── */
  const ACCENTS = {
    champagne: ['#C9A66B', '#E6CE9A', '#9C7B43'],
    gold:      ['#E3B23C', '#F4D27A', '#B8841C'],
    platinum:  ['#C7CBD1', '#EAEDF1', '#8A9099'],
    navy:      ['#1C2E4A', '#23395D', '#155238'],
    terracotta:['#E2725B', '#F29E8C', '#802F1F'],
  };
  const SERIFS = {
    'Playfair Display': "'Playfair Display', Georgia, serif",
    'Cormorant Garamond': "'Cormorant Garamond', Georgia, serif",
    'Cinzel': "'Cinzel', Georgia, serif",
  };
  const DENSITY = { Compact: ['16px', '24px'], Regular: ['20px', '30px'], Comfy: ['24px', '38px'] };

  const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
    "accent": ["#C9A66B", "#E6CE9A", "#9C7B43"],
    "serif": "Playfair Display",
    "surface": "Pure Black",
    "radius": 20,
    "density": "Regular",
    "prices": true,
    "loader": true
  }/*EDITMODE-END*/;

  function App() {
    const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
    const [view, setView] = useState('home');
    const [splash, setSplash] = useState(true);
    const [loading, setLoading] = useState(false);
    const busy = useRef(false);

    const acc = t.accent || ACCENTS.champagne;
    const navy = ACCENTS.navy;
    const terracotta = ACCENTS.terracotta;
    const [g0, g1, g2] = acc;
    const [n0, n1, n2] = navy;
    const [t0, t1, t2] = terracotta;
    const [pad, secgap] = DENSITY[t.density] || DENSITY.Regular;
    const charcoal = t.surface === 'Charcoal';

    const phoneVars = {
      '--gold': g0, '--gold2': g1, '--goldDeep': g2,
      '--grad-gold': `linear-gradient(135deg, ${g1}, ${g0} 55%, ${g2})`,
      '--navy': n0, '--navy2': n1, '--navyDeep': n2,
      '--grad-navy': `linear-gradient(135deg, ${n1}, ${n0} 55%, ${n2})`,
      '--terracotta': t0, '--terracotta2': t1, '--terracottaDeep': t2,
      '--grad-terracotta': `linear-gradient(135deg, ${t1}, ${t0} 55%, ${t2})`,
      '--serif': SERIFS[t.serif] || SERIFS['Playfair Display'],
      '--radius': t.radius + 'px',
      '--pad': pad, '--secgap': secgap,
      '--bg': charcoal ? '#0d0d10' : '#000000',
      '--surface': charcoal ? '#17171c' : '#0e0e11',
      '--surface2': charcoal ? '#1e1e24' : '#17171b',
      '--line': `${g0}22`,
    };

    const go = (id) => {
      if (id === view || busy.current) return;
      if (t.loader) {
        busy.current = true;
        const dur = 640;
        setLoading(true);
        setTimeout(() => setView(id), Math.round(dur * 0.42));
        setTimeout(() => { setLoading(false); busy.current = false; }, dur);
      } else {
        setView(id);
      }
    };

    const views = {
      home: <Home onGo={go} showPrice={t.prices} />,
      garage: <Garage />,
      membership: <Membership />,
      service: <Service />,
      profile: <Profile onGo={go} onGoNotif={() => go('notifications')} />,
      notifications: <Notifications onGoBack={() => go('profile')} />,
      showroom: <Showroom onGo={go} />,
      hotel: <Hotel />,
    };

    return (
      <div className="phone" style={phoneVars}>
        <div className="island" />
        {views[view]}
        <LoadingOverlay show={loading} />
        {view !== 'notifications' && view !== 'showroom' && <BottomNav active={view} onGo={go} />}
        {splash && <Splash onDone={() => setSplash(false)} />}

        <TweaksPanel>
          <TweakSection label="Identity" />
          <TweakColor label="Accent metal" value={t.accent}
            options={[ACCENTS.champagne, ACCENTS.gold, ACCENTS.platinum]}
            onChange={(v) => setTweak('accent', v)} />
          <TweakSelect label="Headline serif" value={t.serif}
            options={Object.keys(SERIFS)} onChange={(v) => setTweak('serif', v)} />
          <TweakSection label="Surface & Form" />
          <TweakRadio label="Surface" value={t.surface}
            options={['Pure Black', 'Charcoal']} onChange={(v) => setTweak('surface', v)} />
          <TweakRadio label="Density" value={t.density}
            options={['Compact', 'Regular', 'Comfy']} onChange={(v) => setTweak('density', v)} />
          <TweakSlider label="Corner radius" value={t.radius} min={10} max={28} step={1} unit="px"
            onChange={(v) => setTweak('radius', v)} />
          <TweakSection label="Content" />
          <TweakToggle label="Show prices" value={t.prices} onChange={(v) => setTweak('prices', v)} />
          <TweakSection label="Motion" />
          <TweakToggle label="Loading screen" value={t.loader} onChange={(v) => setTweak('loader', v)} />
        </TweaksPanel>
      </div>
    );
  }

  /* ── device scaler ── */
  function fitPhone() {
    const wrap = document.querySelector('.phone-scale');
    if (!wrap) return;
    const s = Math.min((window.innerHeight - 36) / 844, (window.innerWidth - 28) / 390, 1);
    wrap.style.transform = `scale(${s})`;
  }
  window.addEventListener('resize', fitPhone);

  ReactDOM.createRoot(document.getElementById('root')).render(
    <div className="stage">
      <div className="phone-scale"><App /></div>
    </div>
  );
  requestAnimationFrame(() => { fitPhone(); setTimeout(fitPhone, 60); });
})();
