/* ============================= DATA ============================= */
let eventsData = [
  { id:1, title:'TechFest 2025 — Annual Technical Festival', cat:'Tech', emoji:'💻', date:'2025-08-15', time:'9:00 AM', venue:'Main Auditorium', organizer:'Tech Club', orgInitials:'TC', orgColor:'rgba(26,60,255,.3)', desc:'The biggest technical festival of the year. Hackathons, coding contests, robotics, AI demos, and much more. Open to all branches.', featured:true, bg:'linear-gradient(135deg,#1a3cff33,#00d4ff22)', maxParticipants:500 },
  { id:2, title:'Cultural Extravaganza 2025', cat:'Culture', emoji:'🎭', date:'2025-08-22', time:'6:00 PM', venue:'Open Air Theatre', organizer:'Cultural Club', orgInitials:'CC', orgColor:'rgba(236,72,153,.3)', desc:'A magical evening of dance, drama, music, and art. Show your creative side and let your talent shine before the entire campus.', featured:true, bg:'linear-gradient(135deg,#ec489933,#7c3aed22)', maxParticipants:800 },
  { id:3, title:'Inter-College Sports Meet', cat:'Sports', emoji:'⚽', date:'2025-09-05', time:'8:00 AM', venue:'Sports Complex', organizer:'Sports Committee', orgInitials:'SC', orgColor:'rgba(16,185,129,.3)', desc:'Annual inter-college sports tournament with events including cricket, football, basketball, athletics, and badminton.', featured:false, bg:'linear-gradient(135deg,#10b98133,#059669 22)', maxParticipants:300 },
  { id:4, title:'Web Development Bootcamp', cat:'Workshop', emoji:'🌐', date:'2025-07-28', time:'10:00 AM', venue:'CS Lab 3, Block B', organizer:'Coding Club', orgInitials:'Co', orgColor:'rgba(249,115,22,.3)', desc:'3-day intensive workshop covering HTML, CSS, JavaScript, React, and deployment. Certificates issued to all participants.', featured:false, bg:'linear-gradient(135deg,#f9731633,#f59e0b22)', maxParticipants:60 },
  { id:5, title:'AI/ML in Real World — Seminar', cat:'Seminar', emoji:'🤖', date:'2025-08-10', time:'2:00 PM', venue:'Seminar Hall, Block C', organizer:'AI Research Club', orgInitials:'AI', orgColor:'rgba(124,58,237,.3)', desc:'Leading industry experts from Google and Microsoft will discuss practical AI applications, career paths, and the future of machine learning.', featured:true, bg:'linear-gradient(135deg,#7c3aed33,#2952ff22)', maxParticipants:200 },
  { id:6, title:'Photography & Filmmaking Workshop', cat:'Workshop', emoji:'📸', date:'2025-08-05', time:'11:00 AM', venue:'Media Studio, Block D', organizer:'Media Club', orgInitials:'MC', orgColor:'rgba(0,212,255,.2)', desc:'Learn composition, lighting, storytelling, and editing from professional photographers and filmmakers. Bring your own camera or phone.', featured:false, bg:'linear-gradient(135deg,#00d4ff22,#1a3cff22)', maxParticipants:40 },
  { id:7, title:'Entrepreneurship Summit 2025', cat:'Seminar', emoji:'🚀', date:'2025-09-12', time:'10:00 AM', venue:'Conference Hall, Admin Block', organizer:'E-Cell', orgInitials:'EC', orgColor:'rgba(249,115,22,.3)', desc:'Meet successful founders, pitch your startup idea, and network with investors. The summit includes panel discussions and a startup expo.', featured:false, bg:'linear-gradient(135deg,#f9731633,#ec489922)', maxParticipants:250 },
  { id:8, title:'Classical Music Night', cat:'Culture', emoji:'🎵', date:'2025-08-30', time:'7:00 PM', venue:'College Amphitheatre', organizer:'Music Club', orgInitials:'Mu', orgColor:'rgba(168,85,247,.3)', desc:'An evening of classical Indian and western music performed by talented student musicians and guest artists. Entry is free for all.', featured:false, bg:'linear-gradient(135deg,#a855f733,#7c3aed22)', maxParticipants:400 },
];

let clubs = [
  { name:'Tech Club', emoji:'💻', color:'rgba(26,60,255,.15)', colorText:'#7eb3ff', desc:'Building tomorrow\'s technology through hackathons, coding contests, and open-source projects.', members:148, events:12 },
  { name:'Cultural Club', emoji:'🎭', color:'rgba(236,72,153,.15)', colorText:'#f9a8d4', desc:'Celebrating diversity through dance, drama, music, and art events throughout the year.', members:213, events:18 },
  { name:'Sports Committee', emoji:'⚽', color:'rgba(16,185,129,.12)', colorText:'#6ee7b7', desc:'Managing inter-college and intra-college sports tournaments across 15+ sports disciplines.', members:89, events:8 },
  { name:'Coding Club', emoji:'🖥️', color:'rgba(249,115,22,.12)', colorText:'#fdba74', desc:'Weekly coding challenges, project mentorship, and competitive programming sessions.', members:167, events:20 },
  { name:'AI Research Club', emoji:'🤖', color:'rgba(124,58,237,.15)', colorText:'#c4b5fd', desc:'Exploring artificial intelligence and machine learning through research and real-world projects.', members:94, events:9 },
  { name:'Media Club', emoji:'📸', color:'rgba(0,212,255,.1)', colorText:'var(--cyan)', desc:'Photography, filmmaking, journalism, and storytelling for the campus community.', members:76, events:14 },
  { name:'E-Cell', emoji:'🚀', color:'rgba(239,68,68,.12)', colorText:'#fca5a5', desc:'Fostering entrepreneurship with startup pitches, workshops, and investor networking events.', members:121, events:7 },
  { name:'Music Club', emoji:'🎵', color:'rgba(168,85,247,.12)', colorText:'#d8b4fe', desc:'Classical and contemporary music performances, jam sessions, and music production workshops.', members:103, events:11 },
];

let announcements = [
  { title:'Registration Deadline Extended: TechFest 2025', body:'Due to overwhelming demand, the registration deadline for TechFest 2025 has been extended to August 10, 2025. Register now before slots fill up!', type:'urgent', club:'Tech Club', time:'2 hours ago', emoji:'⚡' },
  { title:'New Club: Cybersecurity Society Launched', body:'We are proud to announce the launch of the Cybersecurity Society at our college. Interested students can register on the Clubs page.', type:'success', club:'Admin Office', time:'Yesterday', emoji:'🛡️' },
  { title:'Certificates for Web Dev Bootcamp Ready', body:'Participation certificates for the Web Development Bootcamp (July 2025) are now available for download in your student dashboard.', type:'info', club:'Coding Club', time:'2 days ago', emoji:'📜' },
  { title:'Hostel Block C Gym Renovation Complete', body:'The gym in Hostel Block C has been fully renovated with new equipment. Open from 5 AM to 10 PM for all hostel residents.', type:'info', club:'Administration', time:'3 days ago', emoji:'🏋️' },
  { title:'TechFest 2025 Schedule Released', body:'The complete schedule for TechFest 2025 has been published. Check the Events page for detailed session timings and speaker information.', type:'success', club:'Tech Club', time:'4 days ago', emoji:'📅' },
  { title:'Semester End Examinations Notice', body:'Semester end examinations commence from September 25, 2025. Detailed time tables will be posted on the college website by September 1.', type:'urgent', club:'Examination Cell', time:'1 week ago', emoji:'📋' },
];

const certificates = [
  { title:'Participation – Web Development Bootcamp', event:'Web Dev Bootcamp', date:'Jul 20, 2025', type:'Participation', emoji:'🏅' },
  { title:'Merit Certificate – Coding Contest 2024', event:'Coding Contest', date:'Dec 15, 2024', type:'Merit', emoji:'🥈' },
  { title:'Winner – UI Design Challenge', event:'Design Challenge', date:'Mar 5, 2025', type:'Winner', emoji:'🏆' },
];

let registrations = JSON.parse(localStorage.getItem('cc_regs') || '[]');
let users = JSON.parse(localStorage.getItem('cc_users') || '[]');
let currentUser = JSON.parse(localStorage.getItem('cc_user') || 'null');
let currentEventForReg = null;
let currentFilter = 'All';
let featuredSlideIndex = 0;
let featuredSliderInterval = null;

/* ============================= INIT ============================= */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loadingScreen').style.opacity = '0';
    setTimeout(() => document.getElementById('loadingScreen').style.display = 'none', 500);
  }, 1400);
  loadStoredData();
  renderFeaturedEvents();
  renderAllEvents();
  renderClubs();
  renderAnnouncements();
  loadStoredUser();
  renderDashboard();
  renderAdminTables();
  loadLatestApiUpdates();
  startCountdown();
  updateNavScroll();
});

window.addEventListener('scroll', updateNavScroll);
function updateNavScroll() {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
}

function loadStoredData() {
  const storedEvents = JSON.parse(localStorage.getItem('cc_events') || 'null');
  const storedAnnouncements = JSON.parse(localStorage.getItem('cc_announcements') || 'null');
  const storedCertificates = JSON.parse(localStorage.getItem('cc_certs') || 'null');
  if (Array.isArray(storedEvents) && storedEvents.length) eventsData = storedEvents;
  if (Array.isArray(storedAnnouncements) && storedAnnouncements.length) announcements = storedAnnouncements;
  if (Array.isArray(storedCertificates) && storedCertificates.length) certificates = storedCertificates;
  updateNavForUser();
}

function saveLocalData() {
  localStorage.setItem('cc_events', JSON.stringify(eventsData));
  localStorage.setItem('cc_announcements', JSON.stringify(announcements));
  localStorage.setItem('cc_certs', JSON.stringify(certificates));
  localStorage.setItem('cc_regs', JSON.stringify(registrations));
  localStorage.setItem('cc_users', JSON.stringify(users));
  if (currentUser) localStorage.setItem('cc_user', JSON.stringify(currentUser));
}

function logoutUser() {
  currentUser = null;
  localStorage.removeItem('cc_user');
  updateUserDisplay();
  showToast('Logged Out', 'You have been signed out.', 'info');
  showPage('home');
}

function updateNavForUser() {
  const logoutBtn = document.getElementById('logoutBtn');
  if (!logoutBtn) return;
  logoutBtn.style.display = currentUser ? 'inline-flex' : 'none';
}

function getUserRegistrations() {
  return currentUser ? registrations.filter(r => r.userEmail === currentUser.email) : registrations;
}

function getNextReminderEvent() {
  const userRegs = getUserRegistrations();
  if (!userRegs.length) return null;
  const now = new Date();
  const upcoming = userRegs
    .map(r => ({ ...r, dateObj: new Date(r.eventDate) }))
    .filter(r => r.dateObj >= now)
    .sort((a, b) => a.dateObj - b.dateObj);
  return upcoming.length ? upcoming[0] : userRegs.sort((a, b) => new Date(a.eventDate) - new Date(b.eventDate))[0];
}

async function loadLatestApiUpdates() {
  const grid = document.getElementById('apiUpdatesGrid');
  if (!grid) return;
  grid.innerHTML = `<div class="empty-state"><i class="fa fa-sync-alt fa-spin"></i><h3>Loading updates…</h3><p>Fetching the latest campus-friendly resources.</p></div>`;
  try {
    const response = await fetch('https://api.publicapis.org/entries?category=education&https=true');
    const data = await response.json();
    const entries = data.entries?.slice(0, 3) || [];
    if (!entries.length) throw new Error('No updates available');
    grid.innerHTML = entries.map(entry => `
      <div class="api-card">
        <div class="api-tag">${entry.Auth || 'Open'} · ${entry.HTTPS ? 'HTTPS' : 'HTTP'}</div>
        <h3>${entry.API}</h3>
        <p>${entry.Description}</p>
        <a href="${entry.Link}" target="_blank" rel="noopener" class="btn-secondary">Learn More</a>
      </div>
    `).join('');
  } catch (error) {
    grid.innerHTML = `<div class="empty-state"><i class="fa fa-exclamation-triangle"></i><h3>Live feed unavailable</h3><p>Try again later — showing the latest campus announcements below.</p></div>`;
  }
}

/* ============================= PAGE NAV ============================= */
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === page);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (page === 'dashboard') {
    renderDashboard();
    if (!currentUser) {
      showToast('Login required', 'Please login to access your dashboard.', 'info');
      showPage('auth');
      return;
    }
  }
  if (page === 'admin') renderAdminTables();
  if (page === 'auth') setAuthTab('login');
}

function toggleMobileMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

function setAuthTab(tab) {
  const loginForm = document.getElementById('authLoginForm');
  const signupForm = document.getElementById('authSignupForm');
  const loginBtn = document.getElementById('authLoginBtn');
  const signupBtn = document.getElementById('authSignupBtn');
  loginForm.classList.toggle('active', tab === 'login');
  signupForm.classList.toggle('active', tab === 'signup');
  loginBtn.classList.toggle('active', tab === 'login');
  signupBtn.classList.toggle('active', tab === 'signup');
}

function loadStoredUser() {
  if (!currentUser) return;
  updateUserDisplay();
}

function updateUserDisplay() {
  const name = currentUser?.name || 'Campus User';
  const roll = currentUser?.roll || currentUser?.email || 'student@campusconnect.edu';
  const initials = name.split(' ').map(part => part[0]).slice(0,2).join('').toUpperCase() || 'CC';
  document.getElementById('dashboardAvatar').textContent = initials;
  document.getElementById('dashboardName').textContent = name;
  document.getElementById('dashboardRoll').textContent = roll;
  document.getElementById('dashWelcomeName').textContent = name.split(' ')[0] || 'Student';
  updateNavForUser();
}

function submitLogin() {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value.trim();
  if (!email || !password) {
    showToast('Missing Fields', 'Please enter your email and password.', 'info');
    return;
  }
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    showToast('Account Not Found', 'Please signup or check the email.', 'info');
    return;
  }
  if (user.password !== password) {
    showToast('Invalid Password', 'Please check your password and try again.', 'info');
    return;
  }
  currentUser = user;
  localStorage.setItem('cc_user', JSON.stringify(currentUser));
  updateUserDisplay();
  showToast('Welcome back!', `Let's continue, ${currentUser.name}.`, 'success');
  showPage('dashboard');
}

function submitSignup() {
  const name = document.getElementById('signupName').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  const password = document.getElementById('signupPassword').value.trim();
  const confirm = document.getElementById('signupPasswordConfirm').value.trim();
  const dept = document.getElementById('signupDept').value;
  const roll = document.getElementById('signupRoll').value.trim();
  if (!name || !email || !password || !confirm || !dept || !roll) {
    showToast('Missing Fields', 'Complete all signup fields to continue.', 'info');
    return;
  }
  if (password !== confirm) {
    showToast('Password Mismatch', 'Please make sure both passwords match.', 'info');
    return;
  }
  if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    showToast('Account Exists', 'This email is already registered. Please login.', 'info');
    return;
  }
  const newUser = { name, email, password, dept, roll };
  users.push(newUser);
  currentUser = newUser;
  saveLocalData();
  updateUserDisplay();
  showToast('Account Created', 'Welcome to CampusConnect! You are now logged in.', 'success');
  showPage('dashboard');
}

/* ============================= EVENTS ============================= */
function renderFeaturedEvents() {
  const featured = eventsData.filter(e => e.featured);
  const slider = document.getElementById('featuredEventsSlider');
  const dots = document.getElementById('featuredSliderDots');
  if (!slider || !dots) return;
  slider.innerHTML = featured.map((e, index) => `
    <div class="featured-slide" data-index="${index}">
      ${eventCardHTML(e)}
    </div>
  `).join('');
  dots.innerHTML = featured.map((_, index) => `
    <button class="slider-dot ${index === featuredSlideIndex ? 'active' : ''}" onclick="moveFeaturedSlide(${index - featuredSlideIndex})"></button>
  `).join('');
  slider.style.transform = `translateX(-${featuredSlideIndex * 100}%)`;
  clearInterval(featuredSliderInterval);
  featuredSliderInterval = setInterval(() => moveFeaturedSlide(1), 9000);
}

function moveFeaturedSlide(offset) {
  const featured = eventsData.filter(e => e.featured);
  if (!featured.length) return;
  featuredSlideIndex = (featuredSlideIndex + offset + featured.length) % featured.length;
  const slider = document.getElementById('featuredEventsSlider');
  if (slider) slider.style.transform = `translateX(-${featuredSlideIndex * 100}%)`;
  const dots = document.getElementById('featuredSliderDots');
  if (dots) {
    dots.querySelectorAll('.slider-dot').forEach((dot, index) => {
      dot.classList.toggle('active', index === featuredSlideIndex);
    });
  }
}

function renderAllEvents() {
  const search = (document.getElementById('eventSearch')?.value || '').toLowerCase();
  let filtered = eventsData.filter(e => {
    const matchCat = currentFilter === 'All' || e.cat === currentFilter;
    const matchSearch = !search || e.title.toLowerCase().includes(search) || e.organizer.toLowerCase().includes(search) || e.cat.toLowerCase().includes(search);
    return matchCat && matchSearch;
  });
  document.getElementById('eventsGrid').innerHTML = filtered.length
    ? filtered.map(e => eventCardHTML(e)).join('')
    : '<div class="empty-state"><i class="fa fa-search"></i><h3>No events found</h3><p>Try adjusting your search or filters</p></div>';
}

function eventCardHTML(e) {
  const isReg = currentUser ? registrations.some(r => r.eventId === e.id && r.userEmail === currentUser.email) : false;
  const badgeClass = `badge-${e.cat.toLowerCase()}`;
  return `
  <div class="event-card" onclick="openEventModal(${e.id})">
    <div class="event-banner" style="background:${e.bg}">
      <div style="font-size:3.5rem;position:relative;z-index:1">${e.emoji}</div>
      <div class="event-banner-overlay"></div>
      <span class="event-category-badge ${badgeClass}">${e.cat}</span>
      ${e.featured ? '<span class="event-featured-badge">⭐ Featured</span>' : ''}
    </div>
    <div class="event-body">
      <div class="event-meta">
        <span class="event-meta-item"><i class="fa fa-calendar"></i>${formatDate(e.date)}</span>
        <span class="event-meta-item"><i class="fa fa-clock"></i>${e.time}</span>
        <span class="event-meta-item"><i class="fa fa-map-marker-alt"></i>${e.venue.split(',')[0]}</span>
      </div>
      <h3>${e.title}</h3>
      <p>${e.desc.substring(0, 90)}...</p>
      <div class="event-card-footer">
        <div class="event-organizer">
          <div class="organizer-avatar" style="background:${e.orgColor};color:var(--white)">${e.orgInitials}</div>
          ${e.organizer}
        </div>
        ${isReg
          ? '<button class="btn-register registered" disabled><i class="fa fa-check"></i> Registered</button>'
          : `<button class="btn-register" onclick="openRegisterModal(event, ${e.id})">Register →</button>`
        }
      </div>
    </div>
  </div>`;
}

function setFilter(btn, cat) {
  document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = cat;
  renderAllEvents();
}

function filterEvents() { renderAllEvents(); }

function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-IN', { day:'numeric', month:'short', year:'numeric' });
}

/* ============================= EVENT MODAL ============================= */
function openEventModal(id) {
  const e = eventsData.find(ev => ev.id === id);
  if (!e) return;
  const isReg = registrations.find(r => r.eventId === id);
  document.getElementById('modalContent').innerHTML = `
    <div class="modal-header">
      <h3>${e.title}</h3>
      <button class="modal-close" onclick="closeModal()"><i class="fa fa-times"></i></button>
    </div>
    <div class="modal-body">
      <div class="modal-event-banner" style="background:${e.bg}">${e.emoji}</div>
      <p>${e.desc}</p>
      <div class="modal-detail"><i class="fa fa-calendar-alt"></i><span>Date: <strong>${formatDate(e.date)}</strong></span></div>
      <div class="modal-detail"><i class="fa fa-clock"></i><span>Time: <strong>${e.time}</strong></span></div>
      <div class="modal-detail"><i class="fa fa-map-marker-alt"></i><span>Venue: <strong>${e.venue}</strong></span></div>
      <div class="modal-detail"><i class="fa fa-users"></i><span>Organized by: <strong>${e.organizer}</strong></span></div>
      <div class="modal-detail"><i class="fa fa-user-friends"></i><span>Max Participants: <strong>${e.maxParticipants}</strong></span></div>
    </div>
    <div class="modal-footer">
      ${isReg
        ? '<button class="btn-secondary" style="flex:1;justify-content:center" disabled><i class="fa fa-check"></i> Already Registered</button>'
        : `<button class="btn-primary" style="flex:1;justify-content:center" onclick="closeModal();openRegisterModal(${e.id})"><i class="fa fa-pen"></i> Register Now</button>`
      }
      <button class="btn-secondary" onclick="closeModal()">Close</button>
    </div>`;
  document.getElementById('eventModal').classList.add('open');
}
function closeModal() { document.getElementById('eventModal').classList.remove('open'); }

/* ============================= REGISTER MODAL ============================= */
function openRegisterModal(evt, id) {
  if (evt && evt.stopPropagation) evt.stopPropagation();
  const e = eventsData.find(ev => ev.id === id);
  if (!e) return;
  currentEventForReg = id;
  document.getElementById('regEventName').textContent = e.title;
  if (currentUser) {
    document.getElementById('regName').value = currentUser.name;
    document.getElementById('regEmail').value = currentUser.email;
    document.getElementById('regRoll').value = currentUser.roll || '';
    document.getElementById('regDept').value = currentUser.dept || '';
  } else {
    document.getElementById('regName').value = '';
    document.getElementById('regEmail').value = '';
    document.getElementById('regRoll').value = '';
    document.getElementById('regDept').value = '';
  }
  document.getElementById('registerModal').classList.add('open');
}
function closeRegisterModal() { document.getElementById('registerModal').classList.remove('open'); }

function submitRegistration() {
  const name = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const roll = document.getElementById('regRoll').value.trim();
  const dept = document.getElementById('regDept').value;
  if (!name || !email || !roll || !dept) { showToast('Missing Fields', 'Please fill in all fields.', 'info'); return; }
  const event = eventsData.find(e => e.id === currentEventForReg);
  if (!event) return;
  const reg = {
    eventId: currentEventForReg,
    eventTitle: event.title,
    eventDate: event.date,
    eventTime: event.time,
    eventVenue: event.venue,
    name,
    email,
    roll,
    dept,
    userEmail: currentUser?.email || email,
    regDate: new Date().toLocaleDateString('en-IN')
  };
  registrations.push(reg);
  saveLocalData();
  closeRegisterModal();
  renderAllEvents();
  renderFeaturedEvents();
  renderDashboard();
  showToast('🎉 Registered!', `You're registered for ${event.title}`, 'success');
}

/* ============================= CLUBS ============================= */
function renderClubs() {
  document.getElementById('clubsGrid').innerHTML = clubs.map(c => `
    <div class="club-card">
      <div class="club-logo" style="background:${c.color};color:${c.colorText}">${c.emoji}</div>
      <h3>${c.name}</h3>
      <p>${c.desc}</p>
      <div class="club-stats">
        <div class="club-stat"><strong>${c.members}</strong><span>Members</span></div>
        <div class="club-stat"><strong>${c.events}</strong><span>Events</span></div>
      </div>
    </div>`).join('');
}

/* ============================= ANNOUNCEMENTS ============================= */
function renderAnnouncements() {
  const list = [...announcements].reverse();
  document.getElementById('announcementsList').innerHTML = list.map(a => `
    <div class="announcement-card">
      <div class="ann-icon" style="background:rgba(255,255,255,.05);border:1px solid var(--card-border);font-size:1.1rem">${a.emoji}</div>
      <div class="ann-content">
        <h4>${a.title}</h4>
        <p>${a.body}</p>
        <div class="ann-meta">
          <span class="ann-time"><i class="fa fa-clock"></i> ${a.time} · ${a.club}</span>
          <span class="ann-tag ${a.type}">${a.type.charAt(0).toUpperCase()+a.type.slice(1)}</span>
        </div>
      </div>
    </div>`).join('');
}

/* ============================= COUNTDOWN ============================= */
function parseEventDate(dateStr, timeStr) {
  const [year, month, day] = dateStr.split('-').map(Number);
  let hour = 0;
  let minute = 0;
  const matches = (timeStr || '').match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (matches) {
    hour = Number(matches[1]);
    minute = Number(matches[2]);
    const period = matches[3].toUpperCase();
    if (period === 'PM' && hour < 12) hour += 12;
    if (period === 'AM' && hour === 12) hour = 0;
  }
  return new Date(year, month - 1, day, hour, minute);
}

function getNextCampusEvent() {
  const now = new Date();
  const upcoming = eventsData
    .map(e => ({ ...e, eventDateObj: parseEventDate(e.date, e.time) }))
    .filter(e => e.eventDateObj >= now)
    .sort((a, b) => a.eventDateObj - b.eventDateObj);
  return upcoming[0] || eventsData.slice().sort((a, b) => new Date(a.date) - new Date(b.date))[0];
}

function startCountdown() {
  let countdownTarget = getNextCampusEvent();
  function update() {
    countdownTarget = getNextCampusEvent();
    const targetDate = countdownTarget ? parseEventDate(countdownTarget.date, countdownTarget.time) : new Date(Date.now() + 86400000);
    const now = new Date();
    let diff = targetDate - now;
    if (diff < 0) diff = 0;
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);
    const html = `
      <div class="countdown-unit"><span class="countdown-number">${String(d).padStart(2,'0')}</span><span class="countdown-label">Days</span></div>
      <div class="countdown-unit"><span class="countdown-number">${String(h).padStart(2,'0')}</span><span class="countdown-label">Hours</span></div>
      <div class="countdown-unit"><span class="countdown-number">${String(m).padStart(2,'0')}</span><span class="countdown-label">Minutes</span></div>
      <div class="countdown-unit"><span class="countdown-number">${String(s).padStart(2,'0')}</span><span class="countdown-label">Seconds</span></div>`;
    const ct = document.getElementById('countdownTimer');
    const rt = document.getElementById('reminderTimer');
    const rn = document.getElementById('reminderEventName');
    if (ct) {
      ct.innerHTML = html;
      const nextEvent = getNextCampusEvent();
      if (nextEvent) {
        document.querySelector('.countdown-event-name').textContent = `${nextEvent.title}`;
      }
    }
    const nextReminder = getNextReminderEvent();
    if (rt) {
      if (nextReminder) {
        const nextReminderDate = parseEventDate(nextReminder.eventDate, nextReminder.eventTime || '9:00 AM');
        let reminderDiff = nextReminderDate - now;
        if (reminderDiff < 0) reminderDiff = 0;
        const rd = Math.floor(reminderDiff / 86400000);
        const rh = Math.floor((reminderDiff % 86400000) / 3600000);
        const rm = Math.floor((reminderDiff % 3600000) / 60000);
        const rs = Math.floor((reminderDiff % 60000) / 1000);
        rt.innerHTML = `
          <div class="countdown-unit"><span class="countdown-number">${String(rd).padStart(2,'0')}</span><span class="countdown-label">Days</span></div>
          <div class="countdown-unit"><span class="countdown-number">${String(rh).padStart(2,'0')}</span><span class="countdown-label">Hours</span></div>
          <div class="countdown-unit"><span class="countdown-number">${String(rm).padStart(2,'0')}</span><span class="countdown-label">Minutes</span></div>
          <div class="countdown-unit"><span class="countdown-number">${String(rs).padStart(2,'0')}</span><span class="countdown-label">Seconds</span></div>`;
        if (rn) rn.textContent = nextReminder.eventTitle;
      } else {
        rt.innerHTML = '';
        if (rn) rn.textContent = 'No events registered yet';
      }
    }
  }
  update();
  setInterval(update, 1000);
}

/* ============================= DASHBOARD ============================= */
function renderDashboard() {
  const userRegs = getUserRegistrations();
  const regCount = currentUser ? userRegs.length : 0;
  const el = id => document.getElementById(id);
  if (el('regCount')) el('regCount').textContent = regCount;
  if (el('upCount2')) el('upCount2').textContent = regCount;
  if (el('upcomingCount')) el('upcomingCount').textContent = regCount;

  // Overview registered
  if (el('overviewRegistered')) {
    if (regCount === 0) {
      el('overviewRegistered').innerHTML = `<div class="no-data"><i class="fa fa-calendar-plus"></i><p>No events registered yet. <span style="color:var(--cyan);cursor:pointer" onclick="showPage('events')">Browse events →</span></p></div>`;
    } else {
      el('overviewRegistered').innerHTML = userRegs.slice(-3).reverse().map(r => regEventItemHTML(r)).join('');
    }
  }

  // All registered
  if (el('allRegisteredList')) {
    el('allRegisteredList').innerHTML = regCount === 0
      ? `<div class="no-data"><i class="fa fa-calendar-plus"></i><p>No registrations found.</p></div>`
      : userRegs.map(r => regEventItemHTML(r)).join('');
  }

  // Upcoming campus events
  if (el('upcomingList')) {
    el('upcomingList').innerHTML = eventsData.map(e => `
      <div class="registered-event-item">
        <div class="reg-event-icon" style="background:${e.bg};font-size:1.2rem">${e.emoji}</div>
        <div class="reg-event-info">
          <strong>${e.title}</strong>
          <span>${formatDate(e.date)} · ${e.venue.split(',')[0]}</span>
        </div>
        <span class="reg-event-status status-upcoming">${e.cat}</span>
      </div>`).join('');
  }

  // Reminders
  if (el('remindersList')) {
    el('remindersList').innerHTML = regCount === 0
      ? `<div class="no-data"><i class="fa fa-bell-slash"></i><p>Register for events to see reminders here.</p></div>`
      : userRegs.map(r => `
        <div class="registered-event-item">
          <div class="reg-event-icon" style="background:rgba(26,60,255,.15)"><i class="fa fa-bell" style="color:#7eb3ff"></i></div>
          <div class="reg-event-info">
            <strong>${r.eventTitle}</strong>
            <span>Event on ${formatDate(r.eventDate)} · Registered on ${r.regDate}</span>
          </div>
          <span class="reg-event-status status-upcoming">Upcoming</span>
        </div>`).join('');
  }

  // Certificates
  if (el('certList')) {
    el('certList').innerHTML = certificates.map(c => `
      <div class="cert-card">
        <div class="cert-icon">${c.emoji}</div>
        <div class="cert-info">
          <strong>${c.title}</strong>
          <span>Issued: ${c.date} · ${c.type}</span>
        </div>
        <button class="btn-download" onclick="downloadCert('${c.title}')"><i class="fa fa-download"></i> Download</button>
      </div>`).join('');
  }
}

function regEventItemHTML(r) {
  return `
    <div class="registered-event-item">
      <div class="reg-event-icon" style="background:rgba(26,60,255,.15)"><i class="fa fa-calendar-check" style="color:#7eb3ff"></i></div>
      <div class="reg-event-info">
        <strong>${r.eventTitle}</strong>
        <span>${formatDate(r.eventDate)} · Registered on ${r.regDate}</span>
      </div>
      <span class="reg-event-status status-upcoming">Upcoming</span>
    </div>`;
}

function showDashPanel(panel, el) {
  document.querySelectorAll('#page-dashboard .dash-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('panel-' + panel).classList.add('active');
  document.querySelectorAll('#page-dashboard .sidebar-nav-item').forEach(i => i.classList.remove('active'));
  if (el) el.classList.add('active');
  renderDashboard();
}

function downloadCert(title) {
  showToast('📜 Downloading', `${title}`, 'success');
}

/* ============================= ADMIN ============================= */
function showAdminPanel(panel, el) {
  document.querySelectorAll('#page-admin .dash-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('admin-' + panel).classList.add('active');
  document.querySelectorAll('#page-admin .sidebar-nav-item').forEach(i => i.classList.remove('active'));
  if (el) el.classList.add('active');
  renderAdminTables();
}

function adminAddEvent() {
  const title = document.getElementById('ae-title').value.trim();
  const cat = document.getElementById('ae-cat').value;
  const organizer = document.getElementById('ae-organizer').value.trim();
  const date = document.getElementById('ae-date').value;
  const time = document.getElementById('ae-time').value;
  const venue = document.getElementById('ae-venue').value.trim();
  const desc = document.getElementById('ae-desc').value.trim();
  const emoji = document.getElementById('ae-emoji').value;
  const featured = document.getElementById('ae-featured').value === 'true';
  if (!title || !organizer || !date || !venue || !desc) { showToast('Missing Fields', 'Please fill all required fields.', 'info'); return; }
  const newEvent = {
    id: Date.now(), title, cat, emoji, date,
    time: time || '10:00 AM', venue, organizer,
    orgInitials: organizer.substring(0,2).toUpperCase(),
    orgColor: 'rgba(26,60,255,.3)',
    desc, featured, bg: 'linear-gradient(135deg,#1a3cff33,#00d4ff22)',
    maxParticipants: parseInt(document.getElementById('ae-max').value) || 100
  };
  eventsData.push(newEvent);
  saveLocalData();
  renderAllEvents(); renderFeaturedEvents(); renderAdminTables();
  clearEventForm();
  showToast('✅ Event Published!', `${title} is now live`, 'success');
}

function clearEventForm() {
  ['ae-title','ae-organizer','ae-date','ae-time','ae-venue','ae-desc','ae-max'].forEach(id => {
    const el = document.getElementById(id);
    if(el) el.value = '';
  });
}

function adminPostAnn() {
  const title = document.getElementById('ann-title').value.trim();
  const body = document.getElementById('ann-body').value.trim();
  const type = document.getElementById('ann-type').value;
  const club = document.getElementById('ann-club').value.trim() || 'Admin';
  if (!title || !body) { showToast('Missing Fields', 'Please fill all required fields.', 'info'); return; }
  announcements.push({ title, body, type, club, time:'Just now', emoji:'📢' });
  saveLocalData();
  renderAnnouncements();
  document.getElementById('ann-title').value = '';
  document.getElementById('ann-body').value = '';
  document.getElementById('ann-club').value = '';
  showToast('📢 Published!', 'Announcement is now live', 'success');
}

function adminUploadCert() {
  const title = document.getElementById('cert-title').value.trim();
  if (!title) { showToast('Missing Fields', 'Please add a certificate title.', 'info'); return; }
  certificates.push({ title, event:'Manual Upload', date: new Date().toLocaleDateString('en-IN'), type: document.getElementById('cert-type').value, emoji:'📜' });
  saveLocalData();
  renderDashboard();
  document.getElementById('cert-title').value = '';
  showToast('📜 Certificate Issued!', title, 'success');
}

function renderAdminTables() {
  const evTbody = document.getElementById('adminEventsTable');
  if (evTbody) {
    evTbody.innerHTML = eventsData.map(e => {
      const regCount = registrations.filter(r => r.eventId === e.id).length;
      return `<tr>
        <td><strong style="color:var(--white)">${e.emoji} ${e.title}</strong></td>
        <td><span class="ann-tag info">${e.cat}</span></td>
        <td>${formatDate(e.date)}</td>
        <td>${e.venue.split(',')[0]}</td>
        <td><strong style="color:var(--cyan)">${regCount}</strong></td>
        <td><button class="btn-download" style="font-size:.75rem;padding:5px 10px" onclick="removeEvent(${e.id})"><i class="fa fa-trash"></i></button></td>
      </tr>`;
    }).join('');
  }

  const regTbody = document.getElementById('adminRegsTable');
  if (regTbody) {
    regTbody.innerHTML = registrations.length === 0
      ? '<tr><td colspan="5" style="text-align:center;color:var(--gray);padding:30px">No registrations yet</td></tr>'
      : registrations.map(r => `<tr>
          <td><strong style="color:var(--white)">${r.name}</strong><br><span style="font-size:.75rem;color:var(--gray)">${r.email}</span></td>
          <td>${r.roll}</td>
          <td>${r.dept}</td>
          <td>${r.eventTitle}</td>
          <td>${r.regDate}</td>
        </tr>`).join('');
  }

  // Populate cert event select
  const certSel = document.getElementById('cert-event');
  if (certSel) {
    certSel.innerHTML = eventsData.map(e => `<option>${e.title}</option>`).join('');
  }
}

function removeEvent(id) {
  const idx = eventsData.findIndex(e => e.id === id);
  if (idx > -1) {
    eventsData.splice(idx, 1);
    saveLocalData();
    renderAllEvents(); renderFeaturedEvents(); renderAdminTables();
    showToast('Deleted', 'Event removed', 'info');
  }
}

/* ============================= CONTACT ============================= */
function sendContact() {
  const first = document.getElementById('cfFirst').value.trim();
  const email = document.getElementById('cfEmail').value.trim();
  const msg = document.getElementById('cfMessage').value.trim();
  if (!first || !email || !msg) { showToast('Missing Fields', 'Please fill required fields.', 'info'); return; }
  ['cfFirst','cfLast','cfEmail','cfSubject','cfMessage'].forEach(id => document.getElementById(id).value = '');
  showToast('✉️ Message Sent!', 'We\'ll get back to you within 24 hours', 'success');
}

/* ============================= TOAST ============================= */
function showToast(title, msg, type='info') {
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<div class="toast-icon">${type==='success'?'✅':'ℹ️'}</div><div class="toast-text"><strong>${title}</strong><span>${msg}</span></div>`;
  document.getElementById('toast-container').appendChild(t);
  setTimeout(() => { t.style.opacity='0'; t.style.transform='translateX(20px)'; t.style.transition='all .3s'; setTimeout(()=>t.remove(),350); }, 3500);
}

/* ============================= CLOSE MODALS ON BG CLICK ============================= */
document.getElementById('eventModal').addEventListener('click', function(e) { if(e.target===this) closeModal(); });
document.getElementById('registerModal').addEventListener('click', function(e) { if(e.target===this) closeRegisterModal(); });
