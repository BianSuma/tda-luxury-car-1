/* TDA Luxury Cars — Home view. */
(function () {
  const { useState, useEffect, useRef, useCallback } = React;
  const {
    Bell,
    Search,
    Filter,
    ChevronR,
    ArrowUR,
    Bolt,
    Gauge,
    Seat,
    Crown,
    Diamond,
    Close,
    Grid,
    ChevronLeft,
    TopBar,
    SectionHead,
    Logo,
    CarGallery,
    CarHotelSection,
    RoomDetailPage,
    BookingSheet,
  } = window;
  const D = window.TDA;

  /* ── header ── */
  function HomeHeader() {
    return (
      <div className="header">
        <Logo className="wordmark-img" />
        <div className="h-actions">
          <div className="iconbtn">
            <Bell size={20} />
            <span className="dot" />
          </div>
          <div className="avatar">
            <div>AR</div>
          </div>
        </div>
      </div>
    );
  }

  /* ── hero campaign slider ── */
  function Hero() {
    const trackRef = useRef(null);
    const vidRefs = useRef([]);
    const [active, setActive] = useState(0);

    useEffect(() => {
      const tryPlay = () =>
        vidRefs.current.forEach((v) => {
          if (v) v.play().catch(() => {});
        });
      tryPlay();
      const id = setTimeout(tryPlay, 400);
      document.addEventListener("click", tryPlay, { once: true });
      document.addEventListener("touchstart", tryPlay, { once: true });
      return () => clearTimeout(id);
    }, []);

    const onScroll = useCallback(() => {
      const el = trackRef.current;
      if (!el) return;
      setActive(Math.round(el.scrollLeft / el.clientWidth));
    }, []);

    const go = (i) => {
      const el = trackRef.current;
      if (!el) return;
      el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
    };

    useEffect(() => {
      const id = setInterval(() => {
        const el = trackRef.current;
        if (!el) return;
        const next =
          (Math.round(el.scrollLeft / el.clientWidth) + 1) % D.CAMPAIGNS.length;
        el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
      }, 15000);
      return () => clearInterval(id);
    }, []);

    return (
      <div className="hero">
        <div className="hero-track no-sb" ref={trackRef} onScroll={onScroll}>
          {D.CAMPAIGNS.map((c, i) => (
            <div className="hero-slide" key={i}>
              <video
                ref={(el) => (vidRefs.current[i] = el)}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster={c.poster}
              >
                <source src={c.v} type="video/mp4" />
              </video>
              <div className="hero-grad" />
              <div className="hero-content">
                <div className="hero-eyebrow">{c.eyebrow}</div>
                <h1 className="hero-title">
                  {c.t1}
                  <br />
                  <em>{c.t2}</em>
                </h1>
                <div className="hero-cta">
                  {c.cta}
                  <ArrowUR size={13} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="hero-dots">
          {D.CAMPAIGNS.map((_, i) => (
            <div
              key={i}
              className={"hdot" + (i === active ? " on" : "")}
              onClick={() => go(i)}
            />
          ))}
        </div>
      </div>
    );
  }

  /* ── quick access ── */
  function QuickAccess({ onGo, onMoreMenu }) {
    const primary = D.QUICK.slice(0, 2);
    return (
      <div className="section">
        <div className="qa-grid">
          {primary.map(({ ic: Ic, label, view }) => (
            <div
              className="qa-item"
              key={label}
              onClick={() => view && onGo(view)}
            >
              <div className="qa-tile">
                <Ic size={25} />
              </div>
              <div className="qa-label">{label}</div>
            </div>
          ))}
          <div className="qa-item" onClick={onMoreMenu}>
            <div className="qa-tile">
              <Grid size={22} />
            </div>
            <div className="qa-label">Lainnya</div>
          </div>
        </div>
      </div>
    );
  }

  function MoreMenuSheet({ onGo, onClose }) {
    const secondary = D.QUICK.slice(2);
    return (
      <>
        <div className="scrim open" onClick={onClose} />
        <div className="sheet open no-sb">
          <div className="sheet-handle" />
          <div className="sheet-head">
            <div>
              <div className="k">Quick Access</div>
              <h3>Layanan Lainnya</h3>
            </div>
            <div className="sheet-x" onClick={onClose}>
              <Close size={16} />
            </div>
          </div>
          <div className="qa-grid" style={{ marginTop: 8 }}>
            {secondary.map(({ ic: Ic, label, view }) => (
              <div
                className="qa-item"
                key={label}
                onClick={() => {
                  onClose();
                  view && onGo(view);
                }}
              >
                <div className="qa-tile">
                  <Ic size={25} />
                </div>
                <div className="qa-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }

  /* ── car detail full-screen page with gallery ── */
  function InvCarDetailPage({ d, onClose, closing }) {
    if (!d) return null;
    const open = !closing;
    const imgs = d.imgs || [d.img];
    return (
      <div className={"cdetail-page" + (open ? " open" : "")}>
        <TopBar scrolled={false}>
          <div className="cdetail-topbar">
            <div className="iconbtn" onClick={onClose}>
              <ChevronLeft size={20} />
            </div>
            <div className="cdetail-title">
              <div className="eyebrow">{d.badge}</div>
            </div>
            <div style={{ width: 40 }} />
          </div>
        </TopBar>
        <div className="cdetail-body no-sb">
          <CarGallery imgs={imgs} />
          <div className="cdetail-info">
            <div className="cdetail-brand">{d.brand}</div>
            <div className="cdetail-model">{d.model}</div>
            <div className="inv-specs">
              <div className="inv-spec-item">
                <div className="k">Power</div>
                <div className="v">{d.hp}</div>
              </div>
              <div className="inv-spec-item">
                <div className="k">Top Speed</div>
                <div className="v">{d.top}</div>
              </div>
              <div className="inv-spec-item">
                <div className="k">Seats</div>
                <div className="v">{d.seats}</div>
              </div>
              <div className="inv-spec-item">
                <div className="k">Price</div>
                <div className="v" style={{ fontSize: 13 }}>
                  {d.price}
                </div>
              </div>
            </div>
          </div>
          <div className="footspace" />
        </div>
        <div className="cdetail-cta">
          <div className="btn-ghost" onClick={onClose}>
            <Close size={18} />
          </div>
          <div className="btn-primary" onClick={onClose}>
            Request Enquiry <ChevronR size={14} />
          </div>
        </div>
      </div>
    );
  }

  /* ── inventory ── */
  function InvCard({ d, showPrice, onView }) {
    const [liked, setLiked] = useState(false);
    return (
      <div className="inv-card" onClick={() => onView(d)}>
        <div className="inv-imgwrap">
          <img src={d.img} alt={d.model} loading="lazy" />
          <div className="inv-badge">{d.badge}</div>
          <div
            className={"inv-heart" + (liked ? " liked" : "")}
            onClick={(e) => {
              e.stopPropagation();
              setLiked((v) => !v);
            }}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill={liked ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="1.7"
            >
              <path d="M12 20s-7-4.6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.4-7 10-7 10Z" />
            </svg>
          </div>
        </div>
        <div className="inv-body">
          <div className="inv-brand">{d.brand}</div>
          <div className="inv-model">{d.model}</div>
          <div className="spec-row">
            <span className="spec">
              <Bolt size={13} />
              {d.hp}
            </span>
            <span className="spec">
              <Gauge size={13} />
              {d.top}
            </span>
            <span className="spec">
              <Seat size={13} />
              {d.seats}
            </span>
          </div>
          <div className="inv-foot">
            <div>
              <div className="price-k">
                {showPrice ? "Starting at" : "Price"}
              </div>
              <div className="price-v">
                {showPrice ? d.price : "On request"}
              </div>
            </div>
            <div className="view-btn">
              View
              <ChevronR size={13} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  function Inventory({ showPrice, onView, onSeeAll }) {
    return (
      <div className="section">
        <SectionHead
          eyebrow="Featured Inventory"
          title="The Showroom"
          action="See all"
          onAction={onSeeAll}
        />
        <div className="h-scroll no-sb">
          {D.INVENTORY.map((d) => (
            <InvCard
              key={d.model}
              d={d}
              showPrice={showPrice}
              onView={onView}
            />
          ))}
        </div>
      </div>
    );
  }

  /* ── lifestyle ── */
  function Lifestyle() {
    return (
      <div className="section">
        <SectionHead
          eyebrow="Lifestyle Ecosystem"
          title="Beyond the Drive"
          action="See all"
        />
        <div className="h-scroll no-sb">
          {D.LIFESTYLE.map(({ ic: Ic, img, name, sub, cta }) => (
            <div className="life-card" key={name}>
              <img src={img} alt={name} loading="lazy" />
              <div className="lg" />
              <div className="life-ico">
                <Ic size={20} />
              </div>
              <div className="life-body">
                <div className="life-name">{name}</div>
                <div className="life-sub">{sub}</div>
                <div className="life-cta">
                  {cta}
                  <ArrowUR size={13} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ── membership teaser ── */
  function MembershipTeaser({ onGo }) {
    return (
      <div className="section">
        <div className="mem" onClick={() => onGo("membership")}>
          <div className="mem-top">
            <div className="mem-tier">
              <div className="tg">
                <Crown size={20} />
              </div>
              <div>
                <small>Your Tier</small>
                <b>Gold</b>
              </div>
            </div>
            <div className="mem-id">NO. TDA·0427</div>
          </div>
          <div className="mem-pts">
            <span className="n">48,250</span>
            <span className="u">Points</span>
          </div>
          <div className="mem-bar">
            <i />
          </div>
          <div className="mem-next">
            <span>
              18,750 pts to <b>Diamond</b>
            </span>
            <span>72%</span>
          </div>
          <button className="mem-btn">
            <Diamond size={16} />
            View Benefits
          </button>
        </div>
      </div>
    );
  }

  /* ── view ── */
  function Home({ onGo, showPrice }) {
    const [scrolled, setScrolled] = useState(false);
    const [sel, setSel] = useState(null);
    const [closing, setClosing] = useState(false);
    const [showMore, setShowMore] = useState(false);
    const [room, setRoom] = useState(null);
    const [roomClosing, setRoomClosing] = useState(false);
    const [bookOpen, setBookOpen] = useState(false);
    const [bookClosing, setBookClosing] = useState(false);
    const screenRef = useRef(null);

    const openDetail = (d) => {
      setClosing(false);
      setSel(d);
    };
    const closeDetail = () => {
      setClosing(true);
      setTimeout(() => {
        setSel(null);
        setClosing(false);
      }, 320);
    };

    const openRoom = (r) => { setRoomClosing(false); setRoom(r); };
    const closeRoom = () => {
      setRoomClosing(true);
      setTimeout(() => { setRoom(null); setRoomClosing(false); }, 320);
    };
    const openBook = () => { setBookClosing(false); setBookOpen(true); };
    const closeBook = () => {
      setBookClosing(true);
      setTimeout(() => { setBookOpen(false); setBookClosing(false); }, 320);
    };

    return (
      <>
        <div
          className="screen no-sb"
          ref={screenRef}
          onScroll={() => setScrolled((screenRef.current?.scrollTop || 0) > 36)}
        >
          <TopBar scrolled={scrolled}>
            <HomeHeader />
          </TopBar>
          <Hero />
          <div className="section">
            <div className="searchrow">
              <div className="searchbar">
                <Search size={19} />
                <input placeholder="Search luxury cars…" />
              </div>
              <div className="filterbtn">
                <Filter size={20} />
              </div>
            </div>
          </div>
          <QuickAccess onGo={onGo} onMoreMenu={() => setShowMore(true)} />
          <Inventory showPrice={showPrice} onView={openDetail} onSeeAll={() => onGo('showroom')} />
          <Lifestyle />
          <MembershipTeaser onGo={onGo} />
          <CarHotelSection onView={openRoom} />
          <div className="footspace" />
        </div>
        {sel && (
          <InvCarDetailPage d={sel} onClose={closeDetail} closing={closing} />
        )}
        {showMore && (
          <MoreMenuSheet onGo={onGo} onClose={() => setShowMore(false)} />
        )}
        {room && (
          <RoomDetailPage room={room} onClose={closeRoom} closing={roomClosing} onBook={openBook} />
        )}
        {bookOpen && (
          <BookingSheet room={room} onClose={closeBook} closing={bookClosing} />
        )}
      </>
    );
  }

  Object.assign(window, { Home, InvCarDetailPage });
})();
