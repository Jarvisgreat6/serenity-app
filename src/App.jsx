import { useState, useEffect, useCallback } from "react";

// ============================================================
// DATA
// ============================================================
const MASSAGE_TYPES = [
  { id: 1, name: "Thai Massage", emoji: "🙏", desc: "Traditional pressure & stretching", durations: [60, 90, 120], prices: { 60: 800, 90: 1100, 120: 1400 } },
  { id: 2, name: "Oil Massage", emoji: "💧", desc: "Aromatherapy deep tissue relief", durations: [60, 90, 120], prices: { 60: 900, 90: 1200, 120: 1500 } },
  { id: 3, name: "Foot Massage", emoji: "🦶", desc: "Reflexology & pressure points", durations: [60, 90], prices: { 60: 600, 90: 850 } },
  { id: 4, name: "Head & Shoulder", emoji: "✨", desc: "Tension relief for office syndrome", durations: [30, 60], prices: { 30: 500, 60: 800 } },
  { id: 5, name: "Hot Stone", emoji: "🪨", desc: "Heated basalt stone therapy", durations: [90, 120], prices: { 90: 1500, 120: 1900 } },
  { id: 6, name: "Prenatal Massage", emoji: "🤱", desc: "Gentle care for expecting mothers", durations: [60, 90], prices: { 60: 1000, 90: 1300 } },
];

const THERAPISTS = [
  { id: 1, name: "Khun Noi", photo: "https://images.unsplash.com/photo-1594824476967-48c8b964ac31?w=200&h=200&fit=crop&crop=face", rating: 4.9, reviews: 312, skills: [1,2,3,5], bio: "15 years experience in traditional Thai & oil massage. Former lead therapist at Mandarin Oriental Spa.", available: true, languages: ["Thai", "English"] },
  { id: 2, name: "Khun Ploy", photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop&crop=face", rating: 4.8, reviews: 245, skills: [1,2,4,6], bio: "Certified prenatal specialist. Known for gentle yet effective technique.", available: true, languages: ["Thai", "English", "Chinese"] },
  { id: 3, name: "Khun Som", photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face", rating: 5.0, reviews: 189, skills: [1,2,3,4,5], bio: "Master therapist trained at Wat Pho. Expert in all Thai healing arts.", available: true, languages: ["Thai", "English"] },
  { id: 4, name: "Khun Fah", photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop&crop=face", rating: 4.7, reviews: 156, skills: [2,3,5], bio: "Aromatherapy expert with custom oil blends. Deep tissue specialist.", available: false, languages: ["Thai"] },
  { id: 5, name: "Khun Dao", photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face", rating: 4.9, reviews: 278, skills: [1,2,4,6], bio: "Holistic wellness practitioner. Combines Thai and Swedish techniques.", available: true, languages: ["Thai", "English", "Japanese"] },
  { id: 6, name: "Khun May", photo: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=200&h=200&fit=crop&crop=face", rating: 4.8, reviews: 201, skills: [1,3,4,5], bio: "Sports massage certified. Popular with athletes and active clients.", available: true, languages: ["Thai", "English"] },
];

const TIME_SLOTS = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "12:00", "12:30", "13:00", "13:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
  "18:00", "18:30", "19:00", "19:30", "20:00", "20:30",
];

const BANGKOK_AREAS = [
  "Sukhumvit", "Silom / Sathorn", "Siam / Chidlom", "Thonglor / Ekkamai",
  "Ari / Phahonyothin", "Riverside / Charoen Krung", "Ratchada / Huai Khwang",
  "On Nut / Phra Khanong", "Ladprao", "Bang Na"
];

// ============================================================
// STYLES
// ============================================================
const fonts = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300;1,9..40,400&display=swap');
`;

const css = `
  * { margin: 0; padding: 0; box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
  
  :root {
    --sage: #7C9A82;
    --sage-light: #A8C5AE;
    --sage-dark: #5B7A61;
    --cream: #FBF8F4;
    --cream-dark: #F0EBE3;
    --warm: #D4A574;
    --warm-light: #E8C9A8;
    --warm-dark: #B8865A;
    --charcoal: #2C2C2C;
    --charcoal-light: #4A4A4A;
    --text: #3A3A3A;
    --text-light: #8A8A8A;
    --white: #FFFFFF;
    --red: #D4574A;
    --green: #5BA87C;
    --shadow: 0 2px 16px rgba(0,0,0,0.06);
    --shadow-lg: 0 8px 32px rgba(0,0,0,0.1);
    --radius: 16px;
    --radius-sm: 10px;
  }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--cream);
    color: var(--text);
    min-height: 100vh;
    overflow-x: hidden;
  }

  .app {
    max-width: 480px;
    margin: 0 auto;
    min-height: 100vh;
    background: var(--cream);
    position: relative;
    padding-bottom: 80px;
  }

  /* HEADER */
  .header {
    background: linear-gradient(135deg, var(--sage-dark), var(--sage));
    padding: 20px 20px 24px;
    color: white;
    position: relative;
    overflow: hidden;
  }
  .header::after {
    content: '';
    position: absolute;
    bottom: -20px;
    left: 0;
    right: 0;
    height: 40px;
    background: var(--cream);
    border-radius: 50% 50% 0 0;
  }
  .header-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 16px;
  }
  .logo {
    font-family: 'Cormorant Garamond', serif;
    font-size: 28px;
    font-weight: 600;
    letter-spacing: 2px;
  }
  .header-location {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    opacity: 0.9;
  }
  .header-greeting {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px;
    font-weight: 300;
    font-style: italic;
    opacity: 0.9;
  }

  /* NAV */
  .bottom-nav {
    position: fixed;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    max-width: 480px;
    width: 100%;
    background: var(--white);
    border-top: 1px solid rgba(0,0,0,0.06);
    display: flex;
    padding: 8px 0;
    padding-bottom: max(8px, env(safe-area-inset-bottom));
    z-index: 100;
    box-shadow: 0 -4px 20px rgba(0,0,0,0.05);
  }
  .nav-item {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 3px;
    padding: 6px 0;
    cursor: pointer;
    border: none;
    background: none;
    font-family: 'DM Sans', sans-serif;
    font-size: 10px;
    color: var(--text-light);
    transition: color 0.2s;
  }
  .nav-item.active { color: var(--sage-dark); }
  .nav-item .nav-icon { font-size: 22px; }

  /* SECTIONS */
  .section { padding: 0 20px; margin-bottom: 24px; }
  .section-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 22px;
    font-weight: 600;
    color: var(--charcoal);
    margin-bottom: 14px;
  }
  .section-subtitle {
    font-size: 13px;
    color: var(--text-light);
    margin-top: -10px;
    margin-bottom: 14px;
  }

  /* SERVICE CARDS */
  .services-scroll {
    display: flex;
    gap: 12px;
    overflow-x: auto;
    padding: 0 20px 8px;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  .services-scroll::-webkit-scrollbar { display: none; }
  .service-card {
    min-width: 140px;
    background: var(--white);
    border-radius: var(--radius);
    padding: 18px 14px;
    scroll-snap-align: start;
    cursor: pointer;
    border: 2px solid transparent;
    transition: all 0.25s;
    box-shadow: var(--shadow);
  }
  .service-card:hover, .service-card.selected {
    border-color: var(--sage);
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
  }
  .service-card.selected { background: linear-gradient(135deg, #f0f7f1, var(--white)); }
  .service-emoji { font-size: 32px; margin-bottom: 10px; }
  .service-name { font-weight: 600; font-size: 14px; margin-bottom: 4px; }
  .service-desc { font-size: 11px; color: var(--text-light); line-height: 1.4; }
  .service-price {
    margin-top: 10px;
    font-size: 13px;
    font-weight: 600;
    color: var(--sage-dark);
  }

  /* DURATION PICKER */
  .duration-row {
    display: flex;
    gap: 10px;
    padding: 0 20px;
    margin-bottom: 24px;
  }
  .duration-chip {
    flex: 1;
    padding: 12px;
    border-radius: var(--radius-sm);
    border: 2px solid var(--cream-dark);
    background: var(--white);
    text-align: center;
    cursor: pointer;
    transition: all 0.2s;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
  }
  .duration-chip:hover { border-color: var(--sage-light); }
  .duration-chip.selected {
    border-color: var(--sage);
    background: linear-gradient(135deg, #f0f7f1, var(--white));
  }
  .duration-chip .dur-time { font-weight: 600; font-size: 16px; display: block; }
  .duration-chip .dur-price { color: var(--sage-dark); font-weight: 500; margin-top: 2px; display: block; }

  /* THERAPIST CARDS */
  .therapist-list { display: flex; flex-direction: column; gap: 12px; }
  .therapist-card {
    background: var(--white);
    border-radius: var(--radius);
    padding: 16px;
    display: flex;
    gap: 14px;
    box-shadow: var(--shadow);
    cursor: pointer;
    border: 2px solid transparent;
    transition: all 0.25s;
    position: relative;
  }
  .therapist-card:hover, .therapist-card.selected {
    border-color: var(--sage);
    box-shadow: var(--shadow-lg);
  }
  .therapist-card.selected { background: linear-gradient(135deg, #f0f7f1, var(--white)); }
  .therapist-card.unavailable { opacity: 0.5; pointer-events: none; }
  .therapist-avatar {
    width: 72px;
    height: 72px;
    border-radius: 50%;
    background: linear-gradient(135deg, var(--sage-light), var(--cream-dark));
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 28px;
    flex-shrink: 0;
    overflow: hidden;
  }
  .therapist-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .therapist-info { flex: 1; min-width: 0; }
  .therapist-name { font-weight: 600; font-size: 15px; margin-bottom: 2px; }
  .therapist-rating { font-size: 12px; color: var(--warm-dark); margin-bottom: 4px; }
  .therapist-bio { font-size: 12px; color: var(--text-light); line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
  .therapist-skills {
    display: flex;
    gap: 4px;
    margin-top: 8px;
    flex-wrap: wrap;
  }
  .skill-tag {
    font-size: 10px;
    padding: 3px 8px;
    background: var(--cream);
    border-radius: 20px;
    color: var(--sage-dark);
    font-weight: 500;
  }
  .unavailable-badge {
    position: absolute;
    top: 12px;
    right: 12px;
    font-size: 10px;
    background: var(--red);
    color: white;
    padding: 3px 8px;
    border-radius: 20px;
  }

  /* DATE PICKER */
  .date-scroll {
    display: flex;
    gap: 8px;
    overflow-x: auto;
    padding: 0 20px 8px;
    scroll-snap-type: x mandatory;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }
  .date-scroll::-webkit-scrollbar { display: none; }
  .date-card {
    min-width: 64px;
    padding: 12px 8px;
    border-radius: var(--radius-sm);
    background: var(--white);
    text-align: center;
    cursor: pointer;
    border: 2px solid transparent;
    transition: all 0.2s;
    scroll-snap-align: start;
    box-shadow: var(--shadow);
  }
  .date-card:hover { border-color: var(--sage-light); }
  .date-card.selected { border-color: var(--sage); background: var(--sage); color: white; }
  .date-card.selected .date-day { color: white; }
  .date-card.selected .date-num { color: white; }
  .date-card .date-day { font-size: 11px; color: var(--text-light); margin-bottom: 4px; font-weight: 500; }
  .date-card .date-num { font-size: 20px; font-weight: 600; }
  .date-card .date-month { font-size: 10px; color: var(--text-light); margin-top: 2px; }
  .date-card.today { border-color: var(--warm-light); }
  .date-card.today .date-day { color: var(--warm-dark); }

  /* TIME GRID */
  .time-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 8px;
  }
  .time-slot {
    padding: 10px;
    border-radius: var(--radius-sm);
    background: var(--white);
    text-align: center;
    cursor: pointer;
    border: 1.5px solid var(--cream-dark);
    font-size: 13px;
    font-weight: 500;
    transition: all 0.2s;
    font-family: 'DM Sans', sans-serif;
  }
  .time-slot:hover { border-color: var(--sage-light); }
  .time-slot.selected { border-color: var(--sage); background: var(--sage); color: white; }
  .time-slot.unavailable { opacity: 0.35; pointer-events: none; text-decoration: line-through; }

  /* LOCATION INPUT */
  .input-group { margin-bottom: 16px; }
  .input-label { font-size: 13px; font-weight: 600; margin-bottom: 6px; display: block; }
  .input-field {
    width: 100%;
    padding: 14px 16px;
    border-radius: var(--radius-sm);
    border: 1.5px solid var(--cream-dark);
    background: var(--white);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    color: var(--text);
    transition: border-color 0.2s;
    outline: none;
  }
  .input-field:focus { border-color: var(--sage); }
  .input-field::placeholder { color: var(--text-light); }
  textarea.input-field { min-height: 80px; resize: vertical; }

  .area-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 8px;
  }
  .area-chip {
    padding: 6px 12px;
    border-radius: 20px;
    border: 1.5px solid var(--cream-dark);
    background: var(--white);
    font-size: 12px;
    cursor: pointer;
    transition: all 0.2s;
    font-family: 'DM Sans', sans-serif;
    color: var(--text);
  }
  .area-chip:hover { border-color: var(--sage-light); }
  .area-chip.selected { border-color: var(--sage); background: var(--sage); color: white; }

  /* SUMMARY / CONFIRMATION */
  .summary-card {
    background: var(--white);
    border-radius: var(--radius);
    padding: 20px;
    box-shadow: var(--shadow-lg);
    margin-bottom: 16px;
  }
  .summary-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 0;
    border-bottom: 1px solid var(--cream-dark);
    font-size: 14px;
  }
  .summary-row:last-child { border-bottom: none; }
  .summary-label { color: var(--text-light); font-size: 13px; }
  .summary-value { font-weight: 600; text-align: right; }
  .summary-total {
    display: flex;
    justify-content: space-between;
    padding: 16px 0 0;
    margin-top: 8px;
    border-top: 2px solid var(--sage-light);
    font-size: 18px;
    font-weight: 700;
  }
  .summary-total .amount { color: var(--sage-dark); }

  /* BUTTONS */
  .btn-primary {
    width: 100%;
    padding: 16px;
    border-radius: var(--radius-sm);
    border: none;
    background: linear-gradient(135deg, var(--sage-dark), var(--sage));
    color: white;
    font-family: 'DM Sans', sans-serif;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s;
    letter-spacing: 0.5px;
  }
  .btn-primary:hover { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(92,122,97,0.3); }
  .btn-primary:disabled { opacity: 0.4; pointer-events: none; }

  .btn-secondary {
    width: 100%;
    padding: 14px;
    border-radius: var(--radius-sm);
    border: 2px solid var(--sage);
    background: transparent;
    color: var(--sage-dark);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
  }
  .btn-secondary:hover { background: var(--sage); color: white; }

  /* BOOKING STATUS */
  .status-card {
    text-align: center;
    padding: 40px 20px;
  }
  .status-icon { font-size: 64px; margin-bottom: 16px; }
  .status-title {
    font-family: 'Cormorant Garamond', serif;
    font-size: 28px;
    font-weight: 600;
    margin-bottom: 8px;
  }
  .status-msg { font-size: 14px; color: var(--text-light); line-height: 1.6; max-width: 300px; margin: 0 auto; }

  /* BOOKINGS LIST */
  .booking-item {
    background: var(--white);
    border-radius: var(--radius);
    padding: 16px;
    margin-bottom: 12px;
    box-shadow: var(--shadow);
  }
  .booking-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 10px;
  }
  .booking-status {
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  .booking-status.pending { background: #FFF3E0; color: #E65100; }
  .booking-status.confirmed { background: #E8F5E9; color: #2E7D32; }
  .booking-status.declined { background: #FFEBEE; color: #C62828; }
  .booking-detail { font-size: 13px; color: var(--text-light); margin-bottom: 4px; }

  /* MASSEUSE VIEW */
  .request-card {
    background: var(--white);
    border-radius: var(--radius);
    padding: 20px;
    margin-bottom: 12px;
    box-shadow: var(--shadow-lg);
    border-left: 4px solid var(--warm);
  }
  .request-actions {
    display: flex;
    gap: 10px;
    margin-top: 16px;
  }
  .btn-accept {
    flex: 1;
    padding: 12px;
    border-radius: var(--radius-sm);
    border: none;
    background: var(--green);
    color: white;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
  }
  .btn-decline {
    flex: 1;
    padding: 12px;
    border-radius: var(--radius-sm);
    border: 2px solid var(--red);
    background: transparent;
    color: var(--red);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
  }
  .btn-counter {
    flex: 1;
    padding: 12px;
    border-radius: var(--radius-sm);
    border: 2px solid var(--warm);
    background: transparent;
    color: var(--warm-dark);
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
  }

  /* VIEW TOGGLE */
  .view-toggle {
    display: flex;
    background: var(--cream-dark);
    border-radius: 30px;
    padding: 3px;
    margin: 0 20px 20px;
  }
  .toggle-btn {
    flex: 1;
    padding: 10px;
    border-radius: 30px;
    border: none;
    background: transparent;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    color: var(--text-light);
  }
  .toggle-btn.active {
    background: var(--white);
    color: var(--sage-dark);
    box-shadow: var(--shadow);
  }

  /* STEP INDICATOR */
  .steps {
    display: flex;
    justify-content: center;
    gap: 8px;
    padding: 16px 20px;
  }
  .step-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--cream-dark);
    transition: all 0.3s;
  }
  .step-dot.active { background: var(--sage); width: 24px; border-radius: 4px; }
  .step-dot.done { background: var(--sage-light); }

  /* ANIMATIONS */
  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .fade-in { animation: fadeIn 0.3s ease forwards; }
  .fade-in-delay { animation: fadeIn 0.3s ease 0.1s forwards; opacity: 0; }
  .fade-in-delay-2 { animation: fadeIn 0.3s ease 0.2s forwards; opacity: 0; }

  @keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
  }

  /* COUNTER OFFER INPUT */
  .counter-input {
    margin-top: 12px;
    display: flex;
    gap: 8px;
  }
  .counter-input input {
    flex: 1;
    padding: 10px 14px;
    border: 1.5px solid var(--cream-dark);
    border-radius: var(--radius-sm);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    outline: none;
  }
  .counter-input input:focus { border-color: var(--warm); }
  .counter-input button {
    padding: 10px 16px;
    border: none;
    background: var(--warm);
    color: white;
    border-radius: var(--radius-sm);
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    cursor: pointer;
  }

  .empty-state {
    text-align: center;
    padding: 60px 20px;
    color: var(--text-light);
  }
  .empty-state .empty-icon { font-size: 48px; margin-bottom: 12px; }
  .empty-state p { font-size: 14px; }

  .back-btn {
    background: none;
    border: none;
    font-size: 24px;
    cursor: pointer;
    padding: 4px;
    color: white;
    opacity: 0.9;
  }
`;

// ============================================================
// HELPERS
// ============================================================
function getNext14Days() {
  const days = [];
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  for (let i = 0; i < 14; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push({
      date: d.toISOString().split("T")[0],
      day: dayNames[d.getDay()],
      num: d.getDate(),
      month: monthNames[d.getMonth()],
      isToday: i === 0,
    });
  }
  return days;
}

function formatPrice(thb) {
  return `฿${thb.toLocaleString()}`;
}

// ============================================================
// MAIN APP
// ============================================================
export default function App() {
  const [view, setView] = useState("customer"); // customer | masseuse
  const [tab, setTab] = useState("home"); // home | bookings | profile
  const [step, setStep] = useState(0); // booking flow: 0=service, 1=therapist, 2=datetime, 3=location, 4=confirm, 5=submitted
  
  // Booking state
  const [selectedService, setSelectedService] = useState(null);
  const [selectedDuration, setSelectedDuration] = useState(null);
  const [selectedTherapist, setSelectedTherapist] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [selectedArea, setSelectedArea] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  
  // Bookings
  const [bookings, setBookings] = useState([]);
  const [masseusePendingRequests, setMasseusePendingRequests] = useState([]);
  const [counterMessage, setCounterMessage] = useState("");
  const [showCounter, setShowCounter] = useState(null);
  
  const dates = getNext14Days();

  const resetBooking = () => {
    setStep(0);
    setSelectedService(null);
    setSelectedDuration(null);
    setSelectedTherapist(null);
    setSelectedDate(null);
    setSelectedTime(null);
    setSelectedArea("");
    setAddress("");
    setNotes("");
  };

  const submitBooking = () => {
    const service = MASSAGE_TYPES.find(s => s.id === selectedService);
    const therapist = THERAPISTS.find(t => t.id === selectedTherapist);
    const booking = {
      id: Date.now(),
      service: service.name,
      serviceEmoji: service.emoji,
      duration: selectedDuration,
      therapist: therapist.name,
      therapistPhoto: therapist.photo,
      therapistId: therapist.id,
      date: selectedDate,
      time: selectedTime,
      area: selectedArea,
      address,
      notes,
      price: service.prices[selectedDuration],
      status: "pending",
      createdAt: new Date().toISOString(),
    };
    setBookings(prev => [booking, ...prev]);
    setMasseusePendingRequests(prev => [booking, ...prev]);
    setStep(5);
  };

  const handleMasseuseAction = (bookingId, action, message) => {
    setBookings(prev => prev.map(b =>
      b.id === bookingId ? { ...b, status: action, counterMessage: message } : b
    ));
    setMasseusePendingRequests(prev => prev.filter(b => b.id !== bookingId));
    setShowCounter(null);
    setCounterMessage("");
  };

  const filteredTherapists = selectedService
    ? THERAPISTS.filter(t => t.skills.includes(selectedService))
    : THERAPISTS;

  const selectedServiceData = MASSAGE_TYPES.find(s => s.id === selectedService);

  // Randomly make some time slots unavailable
  const unavailableTimes = ["09:30", "12:00", "14:30", "18:00"];

  // ============================================================
  // RENDER: CUSTOMER BOOKING FLOW
  // ============================================================
  const renderBookingFlow = () => {
    switch (step) {
      case 0: // Select Service
        return (
          <div className="fade-in">
            <div className="section" style={{ marginTop: 8 }}>
              <div className="section-title">Choose Your Treatment</div>
              <p className="section-subtitle">Select a massage style that suits your needs</p>
            </div>
            <div className="services-scroll">
              {MASSAGE_TYPES.map(s => (
                <div
                  key={s.id}
                  className={`service-card ${selectedService === s.id ? "selected" : ""}`}
                  onClick={() => { setSelectedService(s.id); setSelectedDuration(null); }}
                >
                  <div className="service-emoji">{s.emoji}</div>
                  <div className="service-name">{s.name}</div>
                  <div className="service-desc">{s.desc}</div>
                  <div className="service-price">from {formatPrice(s.prices[s.durations[0]])}</div>
                </div>
              ))}
            </div>

            {selectedService && (
              <div className="fade-in" style={{ marginTop: 20 }}>
                <div className="section">
                  <div className="section-title">Duration</div>
                </div>
                <div className="duration-row">
                  {selectedServiceData.durations.map(d => (
                    <div
                      key={d}
                      className={`duration-chip ${selectedDuration === d ? "selected" : ""}`}
                      onClick={() => setSelectedDuration(d)}
                    >
                      <span className="dur-time">{d} min</span>
                      <span className="dur-price">{formatPrice(selectedServiceData.prices[d])}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {selectedDuration && (
              <div className="section fade-in-delay">
                <button className="btn-primary" onClick={() => setStep(1)}>
                  Choose Therapist →
                </button>
              </div>
            )}
          </div>
        );

      case 1: // Select Therapist
        return (
          <div className="fade-in">
            <div className="section" style={{ marginTop: 8 }}>
              <div className="section-title">Choose Your Therapist</div>
              <p className="section-subtitle">
                {filteredTherapists.filter(t => t.available).length} therapists available for {selectedServiceData?.name}
              </p>
            </div>
            <div className="section">
              <div className="therapist-list">
                {filteredTherapists.map(t => (
                  <div
                    key={t.id}
                    className={`therapist-card ${selectedTherapist === t.id ? "selected" : ""} ${!t.available ? "unavailable" : ""}`}
                    onClick={() => t.available && setSelectedTherapist(t.id)}
                  >
                    {!t.available && <span className="unavailable-badge">Unavailable</span>}
                    <div className="therapist-avatar">
                      <img src={t.photo} alt={t.name} />
                    </div>
                    <div className="therapist-info">
                      <div className="therapist-name">{t.name}</div>
                      <div className="therapist-rating">⭐ {t.rating} · {t.reviews} reviews · {t.languages.join(", ")}</div>
                      <div className="therapist-bio">{t.bio}</div>
                      <div className="therapist-skills">
                        {t.skills.map(sId => {
                          const svc = MASSAGE_TYPES.find(m => m.id === sId);
                          return svc ? <span key={sId} className="skill-tag">{svc.name}</span> : null;
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {selectedTherapist && (
              <div className="section fade-in">
                <button className="btn-primary" onClick={() => setStep(2)}>
                  Pick Date & Time →
                </button>
              </div>
            )}
          </div>
        );

      case 2: // Date & Time
        return (
          <div className="fade-in">
            <div className="section" style={{ marginTop: 8 }}>
              <div className="section-title">Select Date</div>
              <p className="section-subtitle">Book up to 14 days in advance</p>
            </div>
            <div className="date-scroll">
              {dates.map(d => (
                <div
                  key={d.date}
                  className={`date-card ${selectedDate === d.date ? "selected" : ""} ${d.isToday ? "today" : ""}`}
                  onClick={() => setSelectedDate(d.date)}
                >
                  <div className="date-day">{d.isToday ? "Today" : d.day}</div>
                  <div className="date-num">{d.num}</div>
                  <div className="date-month">{d.month}</div>
                </div>
              ))}
            </div>

            {selectedDate && (
              <div className="fade-in" style={{ marginTop: 20 }}>
                <div className="section">
                  <div className="section-title">Select Time</div>
                  <p className="section-subtitle">Sessions available from 9 AM to 9 PM</p>
                  <div className="time-grid">
                    {TIME_SLOTS.map(t => (
                      <div
                        key={t}
                        className={`time-slot ${selectedTime === t ? "selected" : ""} ${unavailableTimes.includes(t) ? "unavailable" : ""}`}
                        onClick={() => !unavailableTimes.includes(t) && setSelectedTime(t)}
                      >
                        {t}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {selectedTime && (
              <div className="section fade-in-delay">
                <button className="btn-primary" onClick={() => setStep(3)}>
                  Add Location →
                </button>
              </div>
            )}
          </div>
        );

      case 3: // Location
        return (
          <div className="fade-in">
            <div className="section" style={{ marginTop: 8 }}>
              <div className="section-title">Your Location</div>
              <p className="section-subtitle">Tell us where to send your therapist</p>
            </div>
            <div className="section">
              <div className="input-group">
                <label className="input-label">Area in Bangkok</label>
                <div className="area-chips">
                  {BANGKOK_AREAS.map(a => (
                    <span
                      key={a}
                      className={`area-chip ${selectedArea === a ? "selected" : ""}`}
                      onClick={() => setSelectedArea(a)}
                    >
                      {a}
                    </span>
                  ))}
                </div>
              </div>

              <div className="input-group">
                <label className="input-label">Full Address</label>
                <input
                  type="text"
                  className="input-field"
                  placeholder="Building name, floor, room, soi..."
                  value={address}
                  onChange={e => setAddress(e.target.value)}
                />
              </div>

              <div className="input-group">
                <label className="input-label">Special Requests (optional)</label>
                <textarea
                  className="input-field"
                  placeholder="Allergies, pressure preference, injuries..."
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                />
              </div>

              <button
                className="btn-primary"
                disabled={!selectedArea || !address}
                onClick={() => setStep(4)}
              >
                Review Booking →
              </button>
            </div>
          </div>
        );

      case 4: // Confirm
        const svc = MASSAGE_TYPES.find(s => s.id === selectedService);
        const ther = THERAPISTS.find(t => t.id === selectedTherapist);
        const dateObj = dates.find(d => d.date === selectedDate);
        return (
          <div className="fade-in">
            <div className="section" style={{ marginTop: 8 }}>
              <div className="section-title">Confirm Your Booking</div>
              <p className="section-subtitle">Review the details below</p>
            </div>
            <div className="section">
              <div className="summary-card">
                <div className="summary-row">
                  <span className="summary-label">Treatment</span>
                  <span className="summary-value">{svc.emoji} {svc.name}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Duration</span>
                  <span className="summary-value">{selectedDuration} minutes</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Therapist</span>
                  <span className="summary-value" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <img src={ther.photo} alt={ther.name} style={{ width: 28, height: 28, borderRadius: "50%", objectFit: "cover" }} />
                    {ther.name}
                  </span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Date</span>
                  <span className="summary-value">{dateObj.day}, {dateObj.num} {dateObj.month}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Time</span>
                  <span className="summary-value">{selectedTime}</span>
                </div>
                <div className="summary-row">
                  <span className="summary-label">Location</span>
                  <span className="summary-value" style={{ maxWidth: 200, fontSize: 13 }}>{selectedArea}<br/>{address}</span>
                </div>
                {notes && (
                  <div className="summary-row">
                    <span className="summary-label">Notes</span>
                    <span className="summary-value" style={{ maxWidth: 200, fontSize: 12, fontWeight: 400 }}>{notes}</span>
                  </div>
                )}
                <div className="summary-total">
                  <span>Total</span>
                  <span className="amount">{formatPrice(svc.prices[selectedDuration])}</span>
                </div>
              </div>

              <p style={{ fontSize: 12, color: "var(--text-light)", textAlign: "center", marginBottom: 16 }}>
                Payment will be collected after your therapist confirms. You can pay via credit card or PromptPay.
              </p>

              <button className="btn-primary" onClick={submitBooking}>
                Request Booking 🙏
              </button>
              <div style={{ height: 12 }} />
              <button className="btn-secondary" onClick={() => setStep(3)}>
                ← Edit Details
              </button>
            </div>
          </div>
        );

      case 5: // Submitted
        return (
          <div className="fade-in">
            <div className="status-card">
              <div className="status-icon">🙏</div>
              <div className="status-title">Request Sent!</div>
              <p className="status-msg">
                Your booking request has been sent to your therapist. You'll be notified once they confirm. This usually takes just a few minutes.
              </p>
            </div>
            <div className="section">
              <button className="btn-primary" onClick={() => { resetBooking(); setTab("bookings"); }}>
                View My Bookings
              </button>
              <div style={{ height: 12 }} />
              <button className="btn-secondary" onClick={resetBooking}>
                Book Another Massage
              </button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  // ============================================================
  // RENDER: CUSTOMER BOOKINGS TAB
  // ============================================================
  const renderBookings = () => (
    <div className="fade-in">
      <div className="section" style={{ marginTop: 8 }}>
        <div className="section-title">My Bookings</div>
      </div>
      <div className="section">
        {bookings.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <p>No bookings yet.<br/>Book your first massage!</p>
            <div style={{ height: 16 }} />
            <button className="btn-secondary" onClick={() => { resetBooking(); setTab("home"); }}>
              Browse Services
            </button>
          </div>
        ) : (
          bookings.map(b => (
            <div key={b.id} className="booking-item">
              <div className="booking-header">
                <span style={{ fontWeight: 600 }}>{b.service}</span>
                <span className={`booking-status ${b.status}`}>{b.status}</span>
              </div>
              <div className="booking-detail" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <img src={b.therapistPhoto} alt={b.therapist} style={{ width: 24, height: 24, borderRadius: "50%", objectFit: "cover" }} />
                {b.therapist} · {b.duration} min
              </div>
              <div className="booking-detail">📅 {b.date} at {b.time}</div>
              <div className="booking-detail">📍 {b.area}</div>
              <div className="booking-detail" style={{ fontWeight: 600, color: "var(--sage-dark)", marginTop: 4 }}>
                {formatPrice(b.price)}
              </div>
              {b.status === "counter" && b.counterMessage && (
                <div style={{ marginTop: 8, padding: 12, background: "#FFF8E1", borderRadius: 10, fontSize: 13 }}>
                  💬 Therapist says: "{b.counterMessage}"
                  <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                    <button className="btn-accept" style={{ flex: 1, fontSize: 12, padding: 8 }}
                      onClick={() => handleMasseuseAction(b.id, "confirmed")}>
                      Accept
                    </button>
                    <button className="btn-decline" style={{ flex: 1, fontSize: 12, padding: 8 }}
                      onClick={() => handleMasseuseAction(b.id, "declined")}>
                      Decline
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );

  // ============================================================
  // RENDER: MASSEUSE VIEW
  // ============================================================
  const renderMasseuseView = () => (
    <div className="fade-in">
      <div className="section" style={{ marginTop: 8 }}>
        <div className="section-title">Incoming Requests</div>
        <p className="section-subtitle">Accept, decline, or suggest an alternative</p>
      </div>
      <div className="section">
        {masseusePendingRequests.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">✨</div>
            <p>No pending requests.<br/>You're all caught up!</p>
          </div>
        ) : (
          masseusePendingRequests.map(r => (
            <div key={r.id} className="request-card">
              <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8 }}>{r.service} · {r.duration} min</div>
              <div className="booking-detail">📅 {r.date} at {r.time}</div>
              <div className="booking-detail">📍 {r.area} — {r.address}</div>
              {r.notes && <div className="booking-detail">📝 {r.notes}</div>}
              <div className="booking-detail" style={{ fontWeight: 600, color: "var(--sage-dark)", marginTop: 4 }}>
                {formatPrice(r.price)}
              </div>

              {showCounter === r.id ? (
                <div className="counter-input fade-in">
                  <input
                    placeholder="Suggest alternative time or message..."
                    value={counterMessage}
                    onChange={e => setCounterMessage(e.target.value)}
                  />
                  <button onClick={() => handleMasseuseAction(r.id, "counter", counterMessage)}>
                    Send
                  </button>
                </div>
              ) : (
                <div className="request-actions">
                  <button className="btn-accept" onClick={() => handleMasseuseAction(r.id, "confirmed")}>
                    ✓ Accept
                  </button>
                  <button className="btn-counter" onClick={() => setShowCounter(r.id)}>
                    💬 Counter
                  </button>
                  <button className="btn-decline" onClick={() => handleMasseuseAction(r.id, "declined")}>
                    ✕ Decline
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: fonts + css }} />
      <div className="app">
        {/* HEADER */}
        <div className="header">
          <div className="header-top">
            <div>
              <div className="logo">SERENITY</div>
              <div className="header-location">📍 Bangkok, Thailand</div>
            </div>
            <div className="view-toggle" style={{ margin: 0, width: "auto", background: "rgba(255,255,255,0.15)" }}>
              <button
                className={`toggle-btn ${view === "customer" ? "active" : ""}`}
                onClick={() => { setView("customer"); setTab("home"); }}
                style={view !== "customer" ? { color: "rgba(255,255,255,0.7)" } : {}}
              >
                Customer
              </button>
              <button
                className={`toggle-btn ${view === "masseuse" ? "active" : ""}`}
                onClick={() => setView("masseuse")}
                style={view !== "masseuse" ? { color: "rgba(255,255,255,0.7)" } : {}}
              >
                Therapist
              </button>
            </div>
          </div>
          {view === "customer" && (
            <div className="header-greeting">
              {step === 0 ? "What would you like today?" : ""}
            </div>
          )}
          {view === "masseuse" && (
            <div className="header-greeting">Welcome back, Khun Noi</div>
          )}
        </div>

        {/* STEP INDICATOR */}
        {view === "customer" && tab === "home" && step < 5 && (
          <div className="steps">
            {[0,1,2,3,4].map(i => (
              <div
                key={i}
                className={`step-dot ${i === step ? "active" : ""} ${i < step ? "done" : ""}`}
                onClick={() => i < step && setStep(i)}
                style={{ cursor: i < step ? "pointer" : "default" }}
              />
            ))}
          </div>
        )}

        {/* BACK BUTTON */}
        {view === "customer" && tab === "home" && step > 0 && step < 5 && (
          <div className="section" style={{ marginBottom: 0 }}>
            <button
              onClick={() => setStep(step - 1)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "var(--sage-dark)",
                fontWeight: 600, padding: "4px 0",
              }}
            >
              ← Back
            </button>
          </div>
        )}

        {/* CONTENT */}
        {view === "customer" ? (
          tab === "home" ? renderBookingFlow() :
          tab === "bookings" ? renderBookings() :
          <div className="section fade-in" style={{ marginTop: 8 }}>
            <div className="section-title">Profile</div>
            <div className="summary-card">
              <div style={{ textAlign: "center", padding: 20 }}>
                <div style={{ fontSize: 48, marginBottom: 8 }}>👤</div>
                <div style={{ fontWeight: 600, fontSize: 18 }}>Guest User</div>
                <div style={{ color: "var(--text-light)", fontSize: 13, marginTop: 4 }}>Bangkok, Thailand</div>
                <div style={{ marginTop: 16, fontSize: 13, color: "var(--text-light)" }}>
                  Sign up to save your bookings, earn rewards, and rebook your favourite therapists.
                </div>
                <div style={{ height: 16 }} />
                <button className="btn-primary">Create Account</button>
                <div style={{ height: 8 }} />
                <button className="btn-secondary">Log In</button>
              </div>
            </div>
          </div>
        ) : (
          renderMasseuseView()
        )}

        {/* BOTTOM NAV */}
        {view === "customer" && (
          <div className="bottom-nav">
            <button className={`nav-item ${tab === "home" ? "active" : ""}`} onClick={() => { setTab("home"); resetBooking(); }}>
              <span className="nav-icon">🏠</span>
              Book
            </button>
            <button className={`nav-item ${tab === "bookings" ? "active" : ""}`} onClick={() => setTab("bookings")}>
              <span className="nav-icon">📋</span>
              Bookings
            </button>
            <button className={`nav-item ${tab === "profile" ? "active" : ""}`} onClick={() => setTab("profile")}>
              <span className="nav-icon">👤</span>
              Profile
            </button>
          </div>
        )}
      </div>
    </>
  );
}
