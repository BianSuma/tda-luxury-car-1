/* TDA Luxury Cars — Membership & Loyalty view. */
(function () {
  const { useState, useEffect, useRef } = React;
  const {
    Crown, Diamond, Lock, Check, Gift, Ticket, Close,
    TopBar, SectionHead, QRCode,
  } = window;
  const D = window.TDA;
  const { fmt, OWNER, BALANCE, BENEFITS, REWARDS, VOUCHERS, ACTIVITY, TIERS, TO_VIP, FILL_PCT } = D;

  /* ── header ── */
  function MembershipHeader() {
    return (
      <div className="mh">
        <div><div className="k">TDA · Privé</div><h1>Membership</h1></div>
        <div className="pts-pill"><Diamond size={15} />{fmt(BALANCE)}</div>
      </div>
    );
  }

  function MemberCard({ onQR }) {
    return (
      <div className="section reveal">
        <div className="mcard" onClick={onQR}>
          <div className="mc-top">
            <div className="mc-brand"><b>TDA</b><small>MAISON AUTOMOBILE</small></div>
            <div className="mc-tier">
              <span className="t"><Crown size={14} />Gold</span>
              <small>MEMBER SINCE 2021</small>
            </div>
          </div>
          <div className="mc-mid">
            <div className="mc-chip" />
            <svg className="mc-wave" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <path d="M9 8a6 6 0 0 1 0 8M13 5a10 10 0 0 1 0 14M5 11a2.5 2.5 0 0 1 0 2" />
            </svg>
          </div>
          <div className="mc-points">
            <span className="n">{fmt(BALANCE)}</span><span className="u">Points</span>
          </div>
          <div className="mc-bottom">
            <div className="mc-name"><b>{OWNER}</b><small>NO. TDA·0427</small></div>
            <div className="mc-qr"><QRCode seed={427} n={21} /></div>
          </div>
        </div>
      </div>
    );
  }

  function TierProgress() {
    return (
      <div className="section">
        <SectionHead eyebrow="Your Status" title="Tier Progress" />
        <div className="tier-row">
          <div className="tier-fill" style={{ width: FILL_PCT + '%' }} />
          {TIERS.map((t) => (
            <div className={'tier-node ' + t.state} key={t.name}>
              <span className="tn-dot">
                {t.state === 'locked' ? <Lock size={13} /> : t.state === 'current' ? <Crown size={15} /> : <Check size={14} />}
              </span>
              <span className="tn-label">{t.name}</span>
            </div>
          ))}
        </div>
        <div className="tier-foot">
          <div className="l"><b>{fmt(TO_VIP)} pts</b> to unlock <b style={{ color: 'var(--gold2)' }}>Diamond</b></div>
          <div className="r">64%</div>
        </div>
      </div>
    );
  }

  function Benefits() {
    return (
      <div className="section">
        <SectionHead eyebrow="Gold Tier" title="Your Benefits" action="All tiers" />
        <div className="benefits">
          {BENEFITS.map(({ ic: Ic, t, s }) => (
            <div className="benefit" key={t}>
              <div className="b-ic"><Ic size={18} /></div>
              <div className="b-tx"><b>{t}</b><small>{s}</small></div>
              <span className="b-chk"><Check size={16} /></span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function Rewards({ onRedeem }) {
    return (
      <div className="section">
        <SectionHead eyebrow="Spend Your Points" title="Reward Catalogue" action="See all" />
        <div className="h-scroll no-sb">
          {REWARDS.map((r) => (
            <div className="reward" key={r.id} onClick={() => onRedeem(r)}>
              <div className="ri"><img src={r.img} alt={r.name} loading="lazy" /><div className="r-tag">{r.tag}</div></div>
              <div className="r-body">
                <div className="r-name">{r.name}</div>
                <div className="r-foot">
                  <span className="r-pts"><Diamond size={14} />{fmt(r.pts)}</span>
                  <span className="redeem">Redeem</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function Vouchers() {
    return (
      <div className="section">
        <SectionHead eyebrow="Ready to Use" title="Vouchers & Coupons" action={`${VOUCHERS.length} active`} />
        <div className="h-scroll no-sb">
          {VOUCHERS.map(({ ic: Ic, val, unit, title, sub, code, exp }) => (
            <div className="voucher" key={code}>
              <div className="v-left">
                <span className="vi"><Ic size={20} /></span>
                <span className="vv">{val}</span>
                <span className="vu">{unit}</span>
              </div>
              <div className="v-notch top" /><div className="v-notch bot" />
              <div className="v-right">
                <b>{title}</b>
                <div className="vsub">{sub}</div>
                <div className="vcode"><Ticket size={13} />{code}</div>
                <div className="v-exp">{exp}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  function ActivityList() {
    return (
      <div className="section">
        <SectionHead eyebrow="Loyalty Ledger" title="Point Activity" action="Filter" />
        <div className="acts">
          {ACTIVITY.map(({ ic: Ic, t, d, amt, earn }, i) => (
            <div className="act" key={i}>
              <div className="ai"><Ic size={18} /></div>
              <div className="atx"><b>{t}</b><small>{d}</small></div>
              <div className={'amt ' + (earn ? 'earn' : 'spend')}>{earn ? '+' : '−'}{fmt(amt)}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  /* ── redeem sheet ── */
  function RedeemSheet({ reward, onClose, closing }) {
    const [done, setDone] = useState(false);
    useEffect(() => { setDone(false); }, [reward]);
    if (!reward) return null;
    const open = !closing;
    const after = BALANCE - reward.pts;
    return (
      <>
        <div className={'scrim' + (open ? ' open' : '')} onClick={onClose} />
        <div className={'sheet no-sb' + (open ? ' open' : '')}>
          <div className="sheet-handle" />
          {done ? (
            <div className="rd-success">
              <div className="rd-qr-center">
                <div className="rd-qr-wrap">
                  <QRCode seed={reward.pts} n={25} />
                </div>
                <div className="rd-qr-label">Redemption Code</div>
              </div>
              <h3>Reward Redeemed!</h3>
              <p>Show this QR code to claim <b>{reward.name}</b> at any TDA outlet. Valid for 30 days.</p>
              <div className="sheet-cta"><div className="b primary" onClick={onClose}>Done</div></div>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 4 }}>
                <div className="sheet-x" onClick={onClose}><Close size={16} /></div>
              </div>
              <div className="rd-hero">
                <img src={reward.img} alt={reward.name} />
                <div className="cap"><div className="k">{reward.tag} · Reward</div><h3>{reward.name}</h3></div>
              </div>
              <div className="rd-line"><span className="k">Redemption cost</span><span className="v gold">{fmt(reward.pts)} pts</span></div>
              <div className="rd-line"><span className="k">Current balance</span><span className="v">{fmt(BALANCE)} pts</span></div>
              <div className="rd-line total"><span className="k">Balance after redeem</span><span className="v">{fmt(after)} pts</span></div>
              <div className="sheet-cta">
                <div className="b ghost" onClick={onClose}>Cancel</div>
                <div className="b primary" onClick={() => setDone(true)}><Gift size={17} />Confirm Redeem</div>
              </div>
            </>
          )}
        </div>
      </>
    );
  }

  function MemberPassSheet({ open, onClose, closing }) {
    if (!open) return null;
    const vis = !closing;
    return (
      <>
        <div className={'scrim' + (vis ? ' open' : '')} onClick={onClose} />
        <div className={'sheet no-sb' + (vis ? ' open' : '')}>
          <div className="sheet-handle" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div><div className="eyebrow">TDA Privé</div><h2 className="sectitle">Member Pass</h2></div>
            <div className="sheet-x" onClick={onClose}><Close size={16} /></div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', paddingBottom: 6 }}>
            <div style={{ width: 196, height: 196, borderRadius: 20, padding: 14, background: 'linear-gradient(180deg,#F6F1E6,#E7DFCD)', boxShadow: '0 16px 40px -16px rgba(0,0,0,0.7)' }}>
              <QRCode seed={427} n={25} />
            </div>
            <div style={{ fontFamily: 'var(--serif)', fontWeight: 700, fontSize: 21, marginTop: 18 }}>{OWNER}</div>
            <div style={{ fontSize: 10.5, letterSpacing: '.2em', color: 'var(--gold)', fontWeight: 600, marginTop: 5 }}>GOLD · NO. TDA·0427</div>
            <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 10, maxWidth: 250, lineHeight: 1.5 }}>Present this pass at any TDA showroom, padel club, or restaurant for instant recognition.</div>
          </div>
        </div>
      </>
    );
  }

  /* ── view ── */
  function Membership() {
    const [scrolled, setScrolled] = useState(false);
    const [reward, setReward] = useState(null);
    const [pass, setPass] = useState(false);
    const [closing, setClosing] = useState(false);
    const screenRef = useRef(null);

    const openReward = (r) => { setClosing(false); setReward(r); };
    const openPass = () => { setClosing(false); setPass(true); };
    const close = () => { setClosing(true); setTimeout(() => { setReward(null); setPass(false); setClosing(false); }, 320); };

    return (
      <>
        <div className="screen no-sb" ref={screenRef} onScroll={() => setScrolled((screenRef.current?.scrollTop || 0) > 30)}>
          <TopBar scrolled={scrolled}><MembershipHeader /></TopBar>
          <MemberCard onQR={openPass} />
          <TierProgress />
          <Benefits />
          <Rewards onRedeem={openReward} />
          <Vouchers />
          <ActivityList />
          <div className="footspace" />
        </div>
        <RedeemSheet reward={reward} onClose={close} closing={closing} />
        <MemberPassSheet open={pass} onClose={close} closing={closing} />
      </>
    );
  }

  Object.assign(window, { Membership });
})();
