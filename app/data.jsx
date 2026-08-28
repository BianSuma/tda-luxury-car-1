/* TDA Luxury Cars — content & data layer.
   Loaded after icons.jsx so it can reference icon components from window.
   Everything is exposed on window.TDA for the view modules to consume. */
(function () {
  const {
    Car, Tag, Wrench, Crown, Racket, Fork, Calendar, User, Users, Concierge,
    Star, Bolt, Gear, Droplet, Tyre, Shield, Percent, Help, FileText, Garage,
    Hotel,
  } = window;

  /* ── asset + format helpers ── */
  const photo = (id, w = 900) =>
    `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
  const vid = (id, res) => `https://videos.pexels.com/video-files/${id}/${id}-${res}.mp4`;
  const fmt = (n) => n.toLocaleString('en-US');
  const idr = (n) => 'Rp ' + n.toLocaleString('id-ID');
  const statusOf = (days) =>
    days <= 7 ? { c: 'var(--danger)', t: `Due in ${days} days` }
    : days <= 30 ? { c: 'var(--warn)', t: 'Due soon' }
    : { c: 'var(--ok)', t: 'On track' };

  const OWNER = 'Arya Reksa';
  const BALANCE = 48250;

  /* ── HOME ── */
  const CAMPAIGNS = [
    { v: 'app/media/hero.mp4', poster: '',
      eyebrow: 'MV Agusta', t1: 'Superveloce', t2: 'Pure Italian Soul',
      tag: 'A masterpiece of speed, craftsmanship, and Italian artistry.', cta: 'Explore the Superveloce' },
    { v: vid(10738784, 'hd_1920_1080_24fps'), poster: photo(1402787),
      eyebrow: 'TDA Atelier', t1: 'Crafted Beyond', t2: 'Desire',
      tag: 'Bespoke commissions, engineered for the discerning few.', cta: 'Discover the Atelier' },
    { v: vid(5309353, 'hd_1920_1080_25fps'), poster: photo(919073),
      eyebrow: 'Private Collection', t1: 'The Art of', t2: 'the Drive',
      tag: 'Hand-selected hypercars, delivered with white-glove care.', cta: 'View Collection' },
    { v: vid(1002790, 'hd_1920_1080_30fps'), poster: photo(3802510),
      eyebrow: 'Velocity Series', t1: 'Engineered', t2: 'to Astonish',
      tag: 'Uncompromising performance for the open road.', cta: 'Experience It' },
  ];

  const QUICK = [
    { ic: Car, label: 'Buy Car', view: 'showroom' },
    { ic: Wrench, label: 'Service', view: 'service' },
    { ic: Tag, label: 'Sell Car' },
    { ic: Crown, label: 'Membership', view: 'membership' },
    { ic: Racket, label: 'Padel' },
    { ic: Fork, label: 'Resto' },
    { ic: Hotel, label: 'Storage', view: 'hotel' },
  ];

  const INVENTORY = [
    { brand: 'Koenigsegg', model: 'Jesko Absolut', price: 'Rp 78,0 M', img: photo(3802510), badge: 'Hypercar', hp: '1600 hp', top: '330 km/h', seats: '2',
      imgs: [photo(3802510), photo(1402787), photo(2365572)] },
    { brand: 'Rolls-Royce', model: 'Spectre Black Badge', price: 'Rp 24,5 M', img: photo(3786091), badge: 'Coupé EV', hp: '659 hp', top: '250 km/h', seats: '4',
      imgs: [photo(3786091), photo(919073), photo(116675)] },
    { brand: 'Bugatti', model: 'Chiron Super Sport', price: 'Rp 95,0 M', img: photo(1402787), badge: 'Hypercar', hp: '1578 hp', top: '440 km/h', seats: '2',
      imgs: [photo(1402787), photo(3802510), photo(337909)] },
    { brand: 'Ferrari', model: 'SF90 Stradale', price: 'Rp 18,9 M', img: photo(337909), badge: 'Hybrid', hp: '986 hp', top: '340 km/h', seats: '2',
      imgs: [photo(337909), photo(3802510), photo(2365572)] },
    { brand: 'Mercedes-AMG', model: 'GT 63 S Coupé', price: 'Rp 6,8 M', img: photo(2365572), badge: 'GT', hp: '630 hp', top: '315 km/h', seats: '4',
      imgs: [photo(2365572), photo(337909), photo(116675)] },
    { brand: 'MINI', model: 'Cooper SE Resolute', price: 'Rp 1,2 M', img: photo(116675), badge: 'Electric', hp: '215 hp', top: '170 km/h', seats: '4',
      imgs: [photo(116675), photo(2277981), photo(2365572)] },
  ];

  const LIFESTYLE = [
    { ic: Racket, img: photo(2277981), name: 'TDA Padel Club', sub: '6 championship courts · Jakarta', cta: 'Book a court' },
    { ic: Fork, img: photo(260922), name: 'Octane Dining', sub: "Chef's table · Members only", cta: 'Reserve a table' },
    { ic: Calendar, img: photo(3171837), name: 'Private Events', sub: 'Track days & gala nights', cta: 'View calendar' },
  ];

  /* ── CAR Storage ── */
  const HOTEL_DURATIONS = [
    { months: 1, price: 9000000, disc: 0 },
    { months: 3, price: 8100000, disc: 10 },
    { months: 6, price: 7200000, disc: 20 },
    { months: 12, price: 6300000, disc: 30 },
  ];

  const HOTEL_ROOMS = [
    {
      id: 'standard', name: 'Standard Bay', badge: 'Climate Controlled',
      img: photo(3786091), imgs: [photo(3786091), photo(919073), photo(116675)],
      size: '6m × 3m single bay', capacity: '1 vehicle', highlight: 'Climate Control',
      desc: 'A dedicated, climate-controlled bay for everyday storage — built to keep your car showroom-ready between drives.',
      features: ['24/7 CCTV monitoring', 'Automated fire suppression', 'Monthly dust-sheet detailing', 'Trickle-charge point'],
    },
    {
      id: 'executive', name: 'Executive Suite', badge: 'Private Suite',
      img: photo(1402787), imgs: [photo(1402787), photo(3802510), photo(2365572)],
      size: '8m × 4m private suite', capacity: '1 vehicle', highlight: 'Biometric Access',
      desc: 'A fully enclosed private suite with biometric entry, humidity control, and detailing on a bi-weekly cadence.',
      features: ['Humidity-controlled climate', 'Biometric access only', 'Bi-weekly detailing included', 'Trickle-charge point'],
    },
    {
      id: 'vault', name: 'Diamond Vault', badge: 'Ultra Secure',
      img: photo(3802510), imgs: [photo(3802510), photo(1402787), photo(337909)],
      size: '9m × 4.5m vault bay', capacity: '1 vehicle', highlight: 'Vault-Grade Security',
      desc: 'Our most secure offering — a bank-grade vault bay for hypercars and collector pieces, with white-glove valet handling.',
      features: ['Bank-grade vault security', 'Nitrogen-purged tyre care', 'Concierge valet delivery', 'Insurance-grade fire suppression'],
    },
    {
      id: 'collection', name: 'Collection Hall', badge: 'Multi-Bay',
      img: photo(3171837), imgs: [photo(3171837), photo(2277981), photo(260922)],
      size: 'Open-plan collection hall', capacity: 'Up to 3 vehicles', highlight: 'Rotating Showcase',
      desc: 'Shared, gallery-style storage for a small collection, with a rotating turntable and daily visual inspection.',
      features: ['Rotating showcase turntable', 'Shared climate control', 'Daily visual inspection', 'Access by appointment'],
    },
  ];

  const HOTEL_HISTORY = [
    {
      id: 'bk-1001', roomId: 'vault', status: 'completed',
      checkIn: '02 Mar 2026', duration: 3, checkOut: '02 Jun 2026',
      checkInImg: photo(3802510), checkOutImg: photo(1402787),
    },
    {
      id: 'bk-1002', roomId: 'executive', status: 'ongoing',
      checkIn: '15 Jul 2026', duration: 6, checkOut: '15 Jan 2027',
      checkInImg: photo(1402787), checkOutImg: null,
    },
    {
      id: 'bk-1003', roomId: 'standard', status: 'pending',
      checkIn: '20 Sep 2026', duration: 1, checkOut: '20 Oct 2026',
      checkInImg: null, checkOutImg: null,
    },
    {
      id: 'bk-0987', roomId: 'collection', status: 'completed',
      checkIn: '10 Nov 2025', duration: 1, checkOut: '10 Dec 2025',
      checkInImg: photo(3171837), checkOutImg: photo(2277981),
    },
  ];

  /* ── GARAGE ── */
  const GARAGE_VEHICLES = [
    {
      brand: 'Rolls-Royce', model: 'Ghost', badge: 'Saloon', plate: 'B 8 TDA',
      since: '2023', year: '2023', km: '12,480 km', color: 'Diamond Black', img: photo(3786091),
      imgs: [photo(3786091), photo(1402787), photo(919073)],
      vin: 'SCA664S5•••0427', seedDoc: 8,
      service: { date: '12 Jun 2026', days: 3, sub: 'Annual major service · 13,000 km' },
      warranty: '14 Mar 2028', stnk: '09 / 2026', insType: 'All Risk', insExp: '03 / 2027',
      history: [
        { date: '02 Mar 2026', title: 'Major Service', note: 'Annual inspection · 11,900 km' },
        { date: '18 Nov 2025', title: 'Tyre Replacement', note: '4× Continental SC · 9,400 km' },
        { date: '21 Jun 2025', title: 'Ceramic Detailing', note: 'Full coating refresh' },
      ],
    },
    {
      brand: 'Ferrari', model: 'SF90 Stradale', badge: 'Hypercar', plate: 'B 21 TDA',
      since: '2024', year: '2024', km: '3,920 km', color: 'Rosso Corsa', img: photo(337909),
      imgs: [photo(337909), photo(3802510), photo(2365572)],
      vin: 'ZFF95NLA•••2110', seedDoc: 21,
      service: { date: '04 Sep 2026', days: 87, sub: 'Track inspection · 5,000 km' },
      warranty: '30 Jan 2031', stnk: '11 / 2026', insType: 'All Risk', insExp: '01 / 2027',
      history: [
        { date: '10 Apr 2026', title: 'Track Preparation', note: 'Brakes & fluids · 3,500 km' },
        { date: '12 Jan 2026', title: 'First Service', note: '1,000 km inspection' },
      ],
    },
    {
      brand: 'Range Rover', model: 'Velar P400', badge: 'SUV', plate: 'B 5 TDA',
      since: '2022', year: '2022', km: '41,260 km', color: 'Fuji White', img: photo(116675),
      imgs: [photo(116675), photo(2277981), photo(3171837)],
      vin: 'SALGA2BV•••5530', seedDoc: 5,
      service: { date: '21 Jul 2026', days: 42, sub: '60k km major service' },
      warranty: '08 Aug 2027', stnk: '07 / 2026', insType: 'TLO', insExp: '08 / 2026',
      history: [
        { date: '28 Feb 2026', title: 'Major Service', note: '60k km · 40,800 km' },
        { date: '15 Oct 2025', title: 'Brake Pads', note: 'Front & rear renewed' },
        { date: '03 May 2025', title: 'Air Suspension', note: 'Compressor replaced' },
      ],
    },
  ];

  /* ── MEMBERSHIP ── */
  const BENEFITS = [
    { ic: Wrench, t: 'Complimentary annual service', s: 'Full inspection & valet, on us' },
    { ic: Star, t: 'Priority showroom access', s: 'First look at new arrivals' },
    { ic: Bolt, t: '2× points on dining & padel', s: 'Across the TDA ecosystem' },
    { ic: Concierge, t: 'Airport valet & concierge', s: '24/7 personal assistance' },
    { ic: Calendar, t: 'Exclusive event invitations', s: 'Track days & private galas' },
    { ic: User, t: 'Dedicated relationship manager', s: 'A single point of contact' },
  ];

  const REWARDS = [
    { id: 'track', name: 'Private Track Day', tag: 'Experience', pts: 18000, img: photo(3802510) },
    { id: 'chef', name: "Chef's Table for Two", tag: 'Dining', pts: 9500, img: photo(260922) },
    { id: 'padel', name: 'Padel Pro Clinic', tag: 'Padel', pts: 6000, img: photo(2277981) },
    { id: 'detail', name: 'Ceramic Detailing', tag: 'Service', pts: 12000, img: photo(1402787) },
    { id: 'gala', name: "Members' Gala Seat", tag: 'Event', pts: 25000, img: photo(3171837) },
  ];

  const VOUCHERS = [
    { ic: Wrench, val: 'Rp 5JT', unit: 'Service', title: 'Service Credit', sub: 'Any TDA service centre', code: 'TDA-SVC-5000', exp: 'Exp 31 Dec 2026' },
    { ic: Percent, val: '20%', unit: 'Off', title: 'Detailing & Coating', sub: 'Octane Detailing Studio', code: 'GLOW-20', exp: 'Exp 30 Sep 2026' },
    { ic: Racket, val: '1 Hr', unit: 'Free', title: 'Padel Court Hour', sub: 'TDA Padel Club · Jakarta', code: 'PADEL-1H', exp: 'Exp 15 Aug 2026' },
  ];

  const ACTIVITY = [
    { ic: Car, t: 'Vehicle Purchase — Ghost', d: '02 Mar 2026', amt: 12000, earn: true },
    { ic: Wrench, t: 'Major Service', d: '02 Mar 2026', amt: 850, earn: true },
    { ic: Racket, t: 'Redeemed — Padel Clinic', d: '28 Feb 2026', amt: 6000, earn: false },
    { ic: Fork, t: 'Dining — Octane', d: '18 Feb 2026', amt: 1200, earn: true },
    { ic: Users, t: 'Referral Bonus — Adi P.', d: '05 Feb 2026', amt: 2000, earn: true },
    { ic: Calendar, t: 'Event Check-in — Gala', d: '28 Jan 2026', amt: 300, earn: true },
    { ic: Fork, t: "Redeemed — Chef's Table", d: '20 Jan 2026', amt: 9500, earn: false },
  ];

  const TIERS = [
    { name: 'Blue', state: 'done' }, { name: 'Silver', state: 'done' },
    { name: 'Gold', state: 'current' }, { name: 'Diamond', state: 'locked' },
  ];
  const TO_VIP = 26750;
  const FILL_PCT = 66;

  /* ── SERVICE ── */
  const SVC_VEHICLES = [
    { id: 'ghost', name: 'Rolls-Royce Ghost', plate: 'B 8 TDA · 12,480 km', img: photo(3786091) },
    { id: 'sf90', name: 'Ferrari SF90 Stradale', plate: 'B 21 TDA · 3,920 km', img: photo(337909) },
    { id: 'velar', name: 'Range Rover Velar', plate: 'B 5 TDA · 41,260 km', img: photo(116675) },
  ];
  const SERVICE_TYPES = [
    { id: 'routine', label: 'Routine', ic: Wrench }, { id: 'major', label: 'Major Service', ic: Gear },
    { id: 'detail', label: 'Detailing', ic: Droplet }, { id: 'tyres', label: 'Tyres', ic: Tyre },
    { id: 'inspect', label: 'Inspection', ic: Shield },
  ];
  const STEPS = ['Received', 'In Progress', 'Quality Check', 'Ready'];
  const ACTIVE_STEP = 1;
  const SVC_HISTORY = [
    { date: '02 Mar 2026', title: 'Major Service — Ghost', note: 'Annual inspection · 11,900 km' },
    { date: '18 Nov 2025', title: 'Tyre Replacement', note: '4× Continental SC · 9,400 km' },
    { date: '14 May 2023', title: 'Vehicle Purchase', note: 'Rolls-Royce Ghost · delivered' },
  ];
  const PROMOS = [
    { img: photo(919073), k: 'Monsoon Ready', h: 'Free 30-Point\nRain Check', s: 'Wipers · brakes · tyres · lights', cta: 'Claim' },
    { img: photo(1402787), k: 'Limited · −20%', h: 'Ceramic\nDetailing', s: 'Showroom shine, protected', cta: 'Book now' },
    { img: photo(3802510), k: 'Members Only', h: 'Complimentary\nInspection', s: '50-point health report', cta: 'Reserve' },
  ];
  const DATES = [
    { dd: 'TUE', dn: '10' }, { dd: 'WED', dn: '11' }, { dd: 'THU', dn: '12' },
    { dd: 'FRI', dn: '13' }, { dd: 'SAT', dn: '14' }, { dd: 'MON', dn: '16' }, { dd: 'TUE', dn: '17' },
  ];

  /* ── SHOWROOMS ── */
  const SHOWROOMS = [
    { id: 'scbd', name: 'TDA Atelier SCBD', address: 'Jl. Jend. Sudirman Kav. 52–53', city: 'Jakarta Selatan',
      img: photo(1402787), hours: '10:00 – 22:00', phone: '+62 21 5785 0427',
      services: ['Sales', 'Service', 'Detailing'],
      wifi: { ssid: 'TDA_Atelier_5G', password: 'TDA2024!scbd' } },
    { id: 'pondok', name: 'TDA Gallery Pondok Indah', address: 'Pondok Indah Mall 2, Lt. 3', city: 'Jakarta Selatan',
      img: photo(3786091), hours: '10:00 – 21:00', phone: '+62 21 7590 0427',
      services: ['Sales', 'Lounge'],
      wifi: { ssid: 'TDA_PI_5G', password: 'TDA2024!pi' } },
    { id: 'bsd', name: 'TDA Showroom BSD', address: 'AEON Mall BSD City, Ground Floor', city: 'Tangerang',
      img: photo(919073), hours: '09:00 – 21:00', phone: '+62 21 5316 0427',
      services: ['Sales', 'Service'],
      wifi: { ssid: 'TDA_BSD_5G', password: 'TDA2024!bsd' } },
    { id: 'sby', name: 'TDA Collection Surabaya', address: 'Galaxy Mall 3, Lt. 2', city: 'Surabaya',
      img: photo(3802510), hours: '10:00 – 21:00', phone: '+62 31 5920 0427',
      services: ['Sales'],
      wifi: { ssid: 'TDA_SBY_5G', password: 'TDA2024!sby' } },
  ];

  /* ── WIFI ── */
  const WIFI = { ssid: 'TDA_Lounge_5G', password: 'TDA2024!atelier', note: 'TDA Service Atelier · SCBD' };

  /* ── PROFILE ── */
  const PROFILE_USER = { name: 'Arya Reksa', since: '2021', email: 'arya.reksa@privé.tda', phone: '+62 812 0427 8800', initials: 'AR' };
  const ACCOUNT = [
    { ic: User, label: 'Personal Data', sub: 'Name, ID, address' },
    { ic: Garage, label: 'Vehicle Ownership', sub: '3 vehicles in garage', view: 'garage' },
    { ic: Crown, label: 'Membership Information', sub: 'Platinum · Tier IV', view: 'membership' },
  ];
  const OTHER = [
    { ic: Help, label: 'Help & Support', sub: '24/7 concierge chat' },
    { ic: FileText, label: 'Terms & Privacy', sub: 'Policies & agreements' },
  ];

  window.TDA = {
    photo, vid, fmt, idr, statusOf, OWNER, BALANCE,
    CAMPAIGNS, QUICK, INVENTORY, LIFESTYLE,
    HOTEL_ROOMS, HOTEL_DURATIONS, HOTEL_HISTORY,
    GARAGE_VEHICLES,
    BENEFITS, REWARDS, VOUCHERS, ACTIVITY, TIERS, TO_VIP, FILL_PCT,
    SVC_VEHICLES, SERVICE_TYPES, STEPS, ACTIVE_STEP, SVC_HISTORY, PROMOS, DATES,
    SHOWROOMS, PROFILE_USER, ACCOUNT, OTHER, WIFI,
  };
})();
