/* TDA Luxury Cars — line icon set.
   All icons inherit `color` via stroke="currentColor". Pass {size}.
   Exposed on window for the data + view modules. */
(function () {
  const I = (size, children, opts = {}) => (
    <svg
      width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth={opts.sw || 1.6}
      strokeLinecap="round" strokeLinejoin="round"
      style={{ display: 'block' }}
    >{children}</svg>
  );

  const Bell = ({ size = 22 }) => I(size, <>
    <path d="M18 8.5a6 6 0 1 0-12 0c0 6-2 7.5-2 7.5h16s-2-1.5-2-7.5Z" />
    <path d="M10.3 20a2 2 0 0 0 3.4 0" />
  </>);

  const Search = ({ size = 20 }) => I(size, <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m20 20-3.6-3.6" />
  </>);

  const Filter = ({ size = 20 }) => I(size, <>
    <path d="M4 7h10M18 7h2M4 12h2M10 12h10M4 17h7M15 17h5" />
    <circle cx="16" cy="7" r="2" /><circle cx="8" cy="12" r="2" /><circle cx="13" cy="17" r="2" />
  </>);

  // Quick-access
  const Car = ({ size = 24 }) => I(size, <>
    <path d="M3 13.5 4.6 8.7A3 3 0 0 1 7.45 6.6h9.1a3 3 0 0 1 2.85 2.1L21 13.5" />
    <path d="M3 13.5h18v4a1 1 0 0 1-1 1h-1.5a1 1 0 0 1-1-1v-1H6.5v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z" />
    <path d="M6.5 16h.01M17.5 16h.01" strokeWidth="2" />
  </>);

  const Tag = ({ size = 24 }) => I(size, <>
    <path d="M12.6 3.4 20 10.8a2 2 0 0 1 0 2.8l-5.6 5.6a2 2 0 0 1-2.8 0L4.2 11.8A2 2 0 0 1 3.6 10.4V5a1.4 1.4 0 0 1 1.4-1.4h5.4a2 2 0 0 1 1.4.6Z" />
    <circle cx="8.2" cy="8.2" r="1.3" />
  </>);

  const Wrench = ({ size = 24 }) => I(size, <>
    <path d="M15.5 7.5a3.5 3.5 0 0 1-4.6 4.6L5 18a2.1 2.1 0 0 1-3-3l5.9-5.9A3.5 3.5 0 0 1 12.5 3.5l-2.3 2.3 1.5 1.5 2.3-2.3a3.5 3.5 0 0 1 1.5 2.5Z" />
  </>);

  const Crown = ({ size = 24 }) => I(size, <>
    <path d="M3 7.5 6.5 14h11L21 7.5l-4.5 3L12 4 7.5 10.5 3 7.5Z" />
    <path d="M6 17.5h12" />
  </>);

  const Racket = ({ size = 24 }) => I(size, <>
    <ellipse cx="10" cy="9" rx="6" ry="6.5" />
    <path d="M7.5 5.2 12.5 12.8M12.5 5.2 7.5 12.8M6 9h8" strokeWidth="1" opacity="0.6" />
    <path d="m6.2 13.8-2.6 5a1.4 1.4 0 0 0 2 1.9l4.4-3.1" />
  </>);

  const Fork = ({ size = 24 }) => I(size, <>
    <path d="M7 3v6.5a2 2 0 0 0 4 0V3M9 9.5V21" />
    <path d="M16 3c-1.5 0-2.5 1.6-2.5 4s1 4 2.5 4M16 11v10" />
  </>);

  const Calendar = ({ size = 24 }) => I(size, <>
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" />
    <path d="M7.5 13h2M11 13h2M14.5 13h2M7.5 16.5h2M11 16.5h2" strokeWidth="1.3" />
  </>);

  const Hotel = ({ size = 24 }) => I(size, <>
    <path d="M2 22h20" />
    <path d="M12 22V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v17" />
    <path d="M12 11h8a2 2 0 0 1 2 2v9" />
    <path d="M5 8h4" />
    <path d="M5 6v4" />
    <path d="M9 6v4" />
  </>);

  // Bottom nav
  const Home = ({ size = 22 }) => I(size, <>
    <path d="M4 10.5 12 4l8 6.5" />
    <path d="M5.5 9.5V19a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.5" />
    <path d="M9.5 20v-5a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v5" />
  </>);

  const Garage = ({ size = 22 }) => I(size, <>
    <path d="M3.5 9.5 12 4l8.5 5.5V20a1 1 0 0 1-1 1H4.5a1 1 0 0 1-1-1Z" />
    <path d="M7 21v-5.5a1 1 0 0 1 1-1h8a1 1 0 0 1 1 1V21" />
    <path d="M7 17.5h10M7 14h10" strokeWidth="1.2" opacity="0.7" />
  </>);

  const User = ({ size = 22 }) => I(size, <>
    <circle cx="12" cy="8" r="3.6" />
    <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
  </>);

  // Misc
  const ChevronR = ({ size = 18 }) => I(size, <path d="m9 5 7 7-7 7" />, { sw: 1.8 });
  const ArrowUR = ({ size = 18 }) => I(size, <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>, { sw: 1.8 });
  const MapPin = ({ size = 16 }) => I(size, <>
    <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.4" />
  </>);
  const Diamond = ({ size = 18 }) => I(size, <>
    <path d="M5 4h14l3 5-10 11L2 9Z" />
    <path d="M5 4 8 9h8l3-5M2 9h20M12 20 8 9l4-5 4 5-4 11" strokeWidth="1.1" opacity="0.55" />
  </>);
  const Bolt = ({ size = 16 }) => I(size, <path d="M13 2 5 13h5l-1 9 8-12h-5l1-8Z" />);
  const Check = ({ size = 15 }) => I(size, <path d="m4 12 5 5L20 6" />, { sw: 2 });
  const Plus = ({ size = 18 }) => I(size, <path d="M12 5v14M5 12h14" />, { sw: 1.8 });
  const Gauge = ({ size = 15 }) => I(size, <>
    <path d="M4 16a8 8 0 1 1 16 0" />
    <path d="m12 13 4-3.5" /><circle cx="12" cy="16" r="1.4" />
  </>);
  const Seat = ({ size = 15 }) => I(size, <>
    <path d="M6 4h2.5a2 2 0 0 1 2 1.7L11.5 12H7a2 2 0 0 1-2-1.7Z" />
    <path d="M11.5 12h6a2 2 0 0 1 2 2v3M7 17v2M16.5 17v2M7 17h12.5" />
  </>);

  // Garage set
  const FileText = ({ size = 22 }) => I(size, <>
    <rect x="5" y="3" width="14" height="18" rx="2.5" />
    <path d="M8.5 8h7M8.5 12h7M8.5 16h4.5" strokeWidth="1.4" />
  </>);
  const Shield = ({ size = 22 }) => I(size, <>
    <path d="M12 3 5 5.8v5.4c0 4.3 3 7.5 7 9 4-1.5 7-4.7 7-9V5.8L12 3Z" />
    <path d="m9 11.6 2 2 3.8-4" strokeWidth="1.6" />
  </>);
  const Tow = ({ size = 22 }) => I(size, <>
    <path d="M2.5 14.5V9a1 1 0 0 1 1-1h5l2.5 3.5h3.5a3 3 0 0 1 3 3v0" />
    <path d="M2.5 14.5h13.5" />
    <circle cx="6" cy="17" r="2" /><circle cx="15" cy="17" r="2" />
    <path d="M16 8.5 21.5 4M18 4h3.5v3.5" strokeWidth="1.4" />
  </>);
  const Phone = ({ size = 18 }) => I(size, <path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 5 5l1.4-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 4.5 5.7 2 2 0 0 1 6.5 3.5Z" />);
  const Clock = ({ size = 16 }) => I(size, <>
    <circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" />
  </>);
  const Download = ({ size = 18 }) => I(size, <>
    <path d="M12 4v10M8 11l4 3.5 4-3.5" /><path d="M5.5 19h13" />
  </>);
  const Share = ({ size = 18 }) => I(size, <>
    <circle cx="6" cy="12" r="2.3" /><circle cx="17" cy="6" r="2.3" /><circle cx="17" cy="18" r="2.3" />
    <path d="m8 10.9 7-3.7M8 13.1l7 3.7" />
  </>);
  const ChevronDown = ({ size = 18 }) => I(size, <path d="m5 9 7 7 7-7" />, { sw: 1.8 });
  const Activity = ({ size = 18 }) => I(size, <path d="M3 12h4l2.5-7 5 14L17 12h4" />);
  const Sparkle = ({ size = 16 }) => I(size, <path d="M12 3l1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" />);
  const Close = ({ size = 18 }) => I(size, <path d="M6 6l12 12M18 6 6 18" />, { sw: 1.8 });
  const Pencil = ({ size = 16 }) => I(size, <>
    <path d="M4 20h4L19 9a2 2 0 0 0-3-3L5 17v3Z" /><path d="M14.5 7.5 16.5 9.5" />
  </>);

  // Membership set
  const Gift = ({ size = 22 }) => I(size, <>
    <rect x="4" y="11" width="16" height="9.5" rx="1.5" />
    <path d="M2.8 7.5h18.4V11H2.8zM12 7.5V21" />
    <path d="M12 7.5C11 5 9.7 3.8 8.2 4.2 6.6 4.7 6.8 7.5 9 7.5h3ZM12 7.5c1-2.5 2.3-3.7 3.8-3.3 1.6.5 1.4 3.3-.8 3.3h-3Z" />
  </>);
  const Ticket = ({ size = 22 }) => I(size, <>
    <path d="M4 7.5h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4V7.5Z" />
    <path d="M13.5 7.5v10" strokeDasharray="2 2.4" />
  </>);
  const Star = ({ size = 18 }) => I(size, <path d="M12 3.6l2.6 5.3 5.8.85-4.2 4.1 1 5.75L12 17l-5.2 2.6 1-5.75-4.2-4.1 5.8-.85L12 3.6Z" />);
  const Percent = ({ size = 18 }) => I(size, <>
    <path d="M5.5 18.5 18.5 5.5" /><circle cx="7.5" cy="7.5" r="2.4" /><circle cx="16.5" cy="16.5" r="2.4" />
  </>);
  const Users = ({ size = 18 }) => I(size, <>
    <circle cx="9" cy="8" r="3" /><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5" />
    <path d="M16 5.3a3 3 0 0 1 0 5.4M21 19c0-2.3-1.5-4-4-4.7" />
  </>);
  const Lock = ({ size = 16 }) => I(size, <>
    <rect x="5" y="10.5" width="14" height="10" rx="2.5" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
  </>);
  const Concierge = ({ size = 18 }) => I(size, <>
    <path d="M4 18h16M5 18v-1a7 7 0 0 1 14 0v1M12 6V4M9.5 4.5h5" />
  </>);
  const Navigation = ({ size = 18 }) => I(size, <path d="M11 21 21 3 3 11l8 2 0 8Z" />);
  const Tyre = ({ size = 18 }) => I(size, <>
    <circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="3.2" />
    <path d="M12 3.5v5M12 15.5v5M3.5 12h5M15.5 12h5" strokeWidth="1.2" />
  </>);
  const Droplet = ({ size = 18 }) => I(size, <path d="M12 3.5s6 6.3 6 10.2A6 6 0 0 1 6 13.7C6 9.8 12 3.5 12 3.5Z" />);
  const Gear = ({ size = 18 }) => I(size, <>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
  </>);
  const Mail = ({ size = 18 }) => I(size, <>
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="m4 7 8 6 8-6" />
  </>);
  const LogOut = ({ size = 18 }) => I(size, <>
    <path d="M14 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8" /><path d="M16 12H9.5M16 12l-3-3M16 12l-3 3" />
  </>);
  const Help = ({ size = 18 }) => I(size, <>
    <circle cx="12" cy="12" r="8.5" /><path d="M9.5 9.3a2.5 2.5 0 0 1 4.6 1.2c0 1.7-2.1 2-2.1 3.3" /><circle cx="12" cy="17" r="1" fill="currentColor" stroke="none" />
  </>);
  const Chat = ({ size = 18 }) => I(size, <path d="M5 5h14a1.5 1.5 0 0 1 1.5 1.5v8A1.5 1.5 0 0 1 19 16H9l-4 3.5V6.5A1.5 1.5 0 0 1 6.5 5Z" />);

  const Wifi = ({ size = 18 }) => I(size, <>
    <path d="M5 12.5a10 10 0 0 1 14 0M8.5 15.5a6 6 0 0 1 7 0M11 18.5a2.5 2.5 0 0 1 2 0" />
    <circle cx="12" cy="20.5" r="1" fill="currentColor" stroke="none" />
  </>);

  const Grid = ({ size = 18 }) => I(size, <>
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </>, { sw: 1.4 });

  const ChevronLeft = ({ size = 18 }) => I(size, <path d="m15 5-7 7 7 7" />, { sw: 1.8 });

  const Eye = ({ size = 18 }) => I(size, <>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="2.5" />
  </>);

  const EyeOff = ({ size = 18 }) => I(size, <>
    <path d="M3 3l18 18M10.6 10.6A3 3 0 0 0 14.9 15M7.4 7.4C4.8 9 3 11.3 3 12s3 7 9 7a10 10 0 0 0 4.6-1.1M9.9 4.2A10 10 0 0 1 12 4c6 0 9 7 9 7a14 14 0 0 1-2.1 2.9" />
  </>);

  const Building = ({ size = 18 }) => I(size, <>
    <rect x="3" y="8" width="18" height="13" rx="1.5" />
    <path d="M3 12h18M7 12V8M17 12V8" />
    <path d="M3 8l9-5 9 5" />
    <rect x="9.5" y="15" width="5" height="6" rx="1" />
  </>, { sw: 1.4 });

  const Store = ({ size = 18 }) => I(size, <>
    <path d="M4 3h16l2 5H2L4 3Z" />
    <path d="M2 8v1a4 4 0 0 0 4 4 4 4 0 0 0 4-4 4 4 0 0 0 4 4 4 4 0 0 0 4-4V8" />
    <path d="M3 21h18M3 21V12M21 21V12" />
    <rect x="9" y="14" width="6" height="7" rx="1" />
  </>, { sw: 1.4 });

  Object.assign(window, {
    Bell, Search, Filter, Car, Tag, Wrench, Crown, Racket, Fork, Calendar, Hotel,
    Home, Garage, User, ChevronR, ArrowUR, MapPin, Diamond, Bolt, Check, Plus, Gauge, Seat,
    FileText, Shield, Tow, Phone, Clock, Download, Share, ChevronDown, Activity, Sparkle, Close, Pencil,
    Gift, Ticket, Star, Percent, Users, Lock, Concierge,
    Navigation, Tyre, Droplet, Gear, Mail, LogOut, Help, Chat,
    Wifi, Grid, ChevronLeft, Eye, EyeOff, Building, Store,
  });
})();
