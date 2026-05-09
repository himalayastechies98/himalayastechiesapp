/* ══════════════════════════════════════════════════
   AttendX — script.js
   All frontend logic, dummy data, chart rendering
══════════════════════════════════════════════════ */

/* ════ DUMMY DATA ════ */
const employees = [
  { id:'ATX-001', name:'Riya Sharma',   avatar:'riya',   dept:'Engineering', office:'Mumbai HQ',       join:'2022-03-15', status:'active', email:'riya@attendx.io',   phone:'+91 9876543210' },
  { id:'ATX-002', name:'Anil Kumar',    avatar:'anil',   dept:'Design',       office:'Bangalore Tech',  join:'2021-07-22', status:'active', email:'anil@attendx.io',   phone:'+91 9876543211' },
  { id:'ATX-003', name:'Priya Mehta',   avatar:'priya',  dept:'HR',           office:'Hyderabad Hub',   join:'2023-01-10', status:'active', email:'priya@attendx.io',  phone:'+91 9876543212' },
  { id:'ATX-004', name:'Suresh Patel',  avatar:'suresh', dept:'Finance',      office:'Mumbai HQ',       join:'2020-09-05', status:'active', email:'suresh@attendx.io', phone:'+91 9876543213' },
  { id:'ATX-005', name:'Kavya Nair',    avatar:'kavya',  dept:'Marketing',    office:'Chennai Center',  join:'2022-11-18', status:'inactive',email:'kavya@attendx.io',  phone:'+91 9876543214' },
  { id:'ATX-006', name:'Rahul Verma',   avatar:'rahul',  dept:'Engineering',  office:'Delhi NCR',       join:'2021-04-30', status:'active', email:'rahul@attendx.io',  phone:'+91 9876543215' },
  { id:'ATX-007', name:'Sneha Reddy',   avatar:'sneha',  dept:'Design',       office:'Bangalore Tech',  join:'2023-06-01', status:'active', email:'sneha@attendx.io',  phone:'+91 9876543216' },
  { id:'ATX-008', name:'Vikram Singh',  avatar:'vikram', dept:'HR',           office:'Pune Office',     join:'2020-02-14', status:'active', email:'vikram@attendx.io', phone:'+91 9876543217' },
  { id:'ATX-009', name:'Meena Joshi',   avatar:'meena',  dept:'Engineering',  office:'Mumbai HQ',       join:'2022-08-20', status:'active', email:'meena@attendx.io',  phone:'+91 9876543218' },
  { id:'ATX-010', name:'Arjun Iyer',    avatar:'arjun',  dept:'Finance',      office:'Bangalore Tech',  join:'2023-03-07', status:'inactive',email:'arjun@attendx.io',  phone:'+91 9876543219' },
];

const attendance = [
  { name:'Riya Sharma',  avatar:'riya',   dept:'Engineering', checkIn:'09:02 AM', checkOut:'06:15 PM', hours:'9h 13m', office:'Mumbai HQ',      status:'present' },
  { name:'Anil Kumar',   avatar:'anil',   dept:'Design',      checkIn:'—',        checkOut:'—',        hours:'—',      office:'Bangalore Tech', status:'absent'  },
  { name:'Priya Mehta',  avatar:'priya',  dept:'HR',          checkIn:'09:47 AM', checkOut:'06:00 PM', hours:'8h 13m', office:'Hyderabad Hub',  status:'late'    },
  { name:'Suresh Patel', avatar:'suresh', dept:'Finance',     checkIn:'08:55 AM', checkOut:'05:57 PM', hours:'9h 02m', office:'Mumbai HQ',      status:'present' },
  { name:'Kavya Nair',   avatar:'kavya',  dept:'Marketing',   checkIn:'—',        checkOut:'—',        hours:'—',      office:'Chennai Center', status:'absent'  },
  { name:'Rahul Verma',  avatar:'rahul',  dept:'Engineering', checkIn:'09:01 AM', checkOut:'06:30 PM', hours:'9h 29m', office:'Delhi NCR',      status:'present' },
  { name:'Sneha Reddy',  avatar:'sneha',  dept:'Design',      checkIn:'08:48 AM', checkOut:'05:50 PM', hours:'9h 02m', office:'Bangalore Tech', status:'present' },
  { name:'Vikram Singh', avatar:'vikram', dept:'HR',          checkIn:'09:15 AM', checkOut:'06:05 PM', hours:'8h 50m', office:'Pune Office',    status:'present' },
];

const monthlyAtt = [
  {date:'2025-05-01',day:'Thursday', in:'09:05 AM', out:'06:10 PM', hours:'9h 05m', status:'present'},
  {date:'2025-05-02',day:'Friday',   in:'09:15 AM', out:'06:00 PM', hours:'8h 45m', status:'late'},
  {date:'2025-05-05',day:'Monday',   in:'08:58 AM', out:'06:05 PM', hours:'9h 07m', status:'present'},
  {date:'2025-05-06',day:'Tuesday',  in:'—',        out:'—',        hours:'—',      status:'absent'},
  {date:'2025-05-07',day:'Wednesday',in:'09:02 AM', out:'06:12 PM', hours:'9h 10m', status:'present'},
  {date:'2025-05-08',day:'Thursday', in:'09:00 AM', out:'06:00 PM', hours:'9h 00m', status:'present'},
  {date:'2025-05-09',day:'Friday',   in:'09:20 AM', out:'—',        hours:'—',      status:'late'},
];

const offices = [
  { name:'Mumbai HQ',       address:'BKC, Mumbai, Maharashtra', lat:'19.0596° N', lng:'72.8656° E', radius:'250m', capacity:180, staff:72, active:true,  icon:'🏙️', color:'from-indigo-500 to-purple-600' },
  { name:'Bangalore Tech',  address:'Whitefield, Bengaluru',    lat:'12.9698° N', lng:'77.7499° E', radius:'200m', capacity:220, staff:89, active:true,  icon:'💻', color:'from-cyan-500 to-blue-600'   },
  { name:'Delhi NCR',       address:'Cyber City, Gurugram',     lat:'28.4943° N', lng:'77.0886° E', radius:'300m', capacity:140, staff:51, active:true,  icon:'🏛️', color:'from-rose-500 to-orange-500'  },
  { name:'Hyderabad Hub',   address:'HITEC City, Hyderabad',    lat:'17.4486° N', lng:'78.3908° E', radius:'200m', capacity:160, staff:63, active:true,  icon:'🔮', color:'from-violet-500 to-fuchsia-600'},
  { name:'Chennai Center',  address:'Tidel Park, Chennai',      lat:'12.9901° N', lng:'80.2275° E', radius:'150m', capacity:100, staff:38, active:false, icon:'🌊', color:'from-teal-500 to-emerald-600' },
  { name:'Pune Office',     address:'Hinjewadi IT Park, Pune',  lat:'18.5911° N', lng:'73.7389° E', radius:'175m', capacity:90,  staff:29, active:true,  icon:'🏔️', color:'from-amber-500 to-orange-600' },
];

const reportData = [
  { name:'Riya Sharma',  dept:'Engineering', total:22, present:20, absent:1, late:1, pct:95 },
  { name:'Anil Kumar',   dept:'Design',      total:22, present:16, absent:5, late:1, pct:77 },
  { name:'Priya Mehta',  dept:'HR',          total:22, present:19, absent:2, late:1, pct:91 },
  { name:'Suresh Patel', dept:'Finance',     total:22, present:22, absent:0, late:0, pct:100},
  { name:'Kavya Nair',   dept:'Marketing',   total:22, present:14, absent:7, late:1, pct:68 },
  { name:'Rahul Verma',  dept:'Engineering', total:22, present:21, absent:1, late:0, pct:96 },
  { name:'Sneha Reddy',  dept:'Design',      total:22, present:20, absent:2, late:0, pct:91 },
  { name:'Vikram Singh', dept:'HR',          total:22, present:18, absent:3, late:1, pct:86 },
];

/* ════ STATE ════ */
let currentUser  = null;  // 'admin' | 'employee'
let sidebarOpen  = true;
let isDark       = false;
let checkedIn    = false;
let checkInTime  = null;
let checkOutTime = null;
let charts       = {};

/* ════ INIT ════ */
document.addEventListener('DOMContentLoaded', () => {
  showLoading(true);
  document.getElementById('att-date').value = todayStr();
  setTimeout(() => {
    showLoading(false);
    startClock();
  }, 1200);
});

/* ════ LOGIN ════ */
function handleLogin(e) {
  e.preventDefault();
  const btn  = document.getElementById('login-text');
  const spin = document.getElementById('login-spinner');
  btn.textContent = 'Signing in…';
  spin.classList.remove('hidden');

  setTimeout(() => {
    const email = document.getElementById('login-email').value;
    btn.textContent = 'Sign In';
    spin.classList.add('hidden');
    const role = email.includes('admin') ? 'admin' : 'employee';
    launchApp(role);
  }, 1600);
}

function quickLogin(role) {
  document.getElementById('login-email').value =
    role === 'admin' ? 'admin@attendx.io' : 'employee@attendx.io';
  document.getElementById('login-password').value = 'demo1234';
  setTimeout(() => launchApp(role), 400);
}

function togglePass() {
  const inp = document.getElementById('login-password');
  inp.type = inp.type === 'password' ? 'text' : 'password';
}

function launchApp(role) {
  currentUser = role;
  document.getElementById('page-login').classList.add('hidden');
  document.getElementById('page-app').classList.remove('hidden');

  if (role === 'employee') {
    // Adjust sidebar for employee
    document.getElementById('nav-employee-dash').style.display = 'flex';
    document.getElementById('sidebar-name').textContent = 'Priya Mehta';
    document.getElementById('sidebar-role').textContent  = 'UI/UX Designer';
    document.getElementById('sidebar-avatar').src = avatarUrl('priya');
    document.getElementById('nav-avatar').src    = avatarUrl('priya');
    document.getElementById('nav-name').textContent = 'Priya';
    document.getElementById('settings-name').textContent = 'Priya Mehta';
    document.getElementById('settings-role').textContent = 'UI/UX Designer';
    document.getElementById('settings-avatar').src = avatarUrl('priya');
    // Hide admin-only nav items
    const adminItems = document.querySelectorAll('[onclick*="employees"],[onclick*="offices"],[onclick*="reports"]');
    adminItems.forEach(el => el.style.display = 'none');
    showSection('employee-dashboard', null);
  } else {
    showSection('dashboard', null);
  }

  // Set dashboard date
  const d = new Date();
  document.getElementById('dash-date').textContent =
    d.toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' });

  renderAll();
  animateCounters();
}

function doLogout() {
  document.getElementById('page-app').classList.add('hidden');
  document.getElementById('page-login').classList.remove('hidden');
  currentUser = null;
  // Reset nav
  document.getElementById('nav-employee-dash').style.display = 'none';
  document.querySelectorAll('[onclick*="employees"],[onclick*="offices"],[onclick*="reports"]')
    .forEach(el => el.style.display = '');
}

/* ════ SECTION ROUTING ════ */
function showSection(name, el) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const sec = document.getElementById(`section-${name}`);
  if (sec) sec.classList.add('active');
  if (el) el.classList.add('active');

  // Lazy-init charts
  if (name === 'dashboard' && !charts.week) renderWeekChart();
  if (name === 'employee-dashboard' && !charts.donut) renderDonutChart();
  if (name === 'reports' && !charts.line) renderReportCharts();

  // Close mobile sidebar
  document.getElementById('sidebar').classList.remove('mobile-open');
  closeSidebarOverlay();
}

/* ════ RENDER FUNCTIONS ════ */
function renderAll() {
  renderAttendanceTable();
  renderCheckinList();
  renderEmployeeTable(employees);
  renderOffices();
  renderReportTable();
  renderMonthlyAtt();
  renderWeekChart();
}

function renderAttendanceTable() {
  const tbody = document.getElementById('dash-attendance-tbody');
  if (!tbody) return;
  tbody.innerHTML = attendance.map(r => `
    <tr>
      <td>
        <div class="flex items-center gap-2.5">
          <img src="${avatarUrl(r.avatar)}" class="w-8 h-8 rounded-full border border-indigo-200" />
          <span class="font-semibold">${r.name}</span>
        </div>
      </td>
      <td><span class="text-slate-400 text-xs font-medium">${r.dept}</span></td>
      <td class="font-mono text-sm ${r.checkIn==='—'?'text-slate-300':''}">${r.checkIn}</td>
      <td class="font-mono text-sm ${r.checkOut==='—'?'text-slate-300':''}">${r.checkOut}</td>
      <td class="font-semibold text-indigo-600 dark:text-indigo-400 text-sm">${r.hours}</td>
      <td class="text-xs text-slate-500 dark:text-slate-400">${r.office}</td>
      <td>${statusBadge(r.status)}</td>
    </tr>
  `).join('');
}

function renderCheckinList() {
  const el = document.getElementById('checkin-list');
  if (!el) return;
  const recent = attendance.filter(a => a.status !== 'absent').slice(0,5);
  el.innerHTML = recent.map((r,i) => `
    <div class="checkin-item" style="animation-delay:${i*80}ms;animation:fadeUp .4s ease both;">
      <img src="${avatarUrl(r.avatar)}" class="w-9 h-9 rounded-full flex-shrink-0 border-2 border-indigo-200" />
      <div class="flex-1 min-w-0">
        <p class="text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">${r.name}</p>
        <p class="text-xs text-slate-400">${r.checkIn} · ${r.dept}</p>
      </div>
      ${statusBadge(r.status)}
    </div>
  `).join('');
}

function renderEmployeeTable(data) {
  const tbody = document.getElementById('employees-tbody');
  if (!tbody) return;
  tbody.innerHTML = data.map(e => `
    <tr>
      <td>
        <div class="flex items-center gap-2.5">
          <img src="${avatarUrl(e.avatar)}" class="w-9 h-9 rounded-full border border-indigo-200" />
          <div>
            <p class="font-semibold text-slate-700 dark:text-slate-200">${e.name}</p>
            <p class="text-xs text-slate-400">${e.email}</p>
          </div>
        </div>
      </td>
      <td><span class="font-mono text-xs text-indigo-500 font-bold">${e.id}</span></td>
      <td><span class="text-sm text-slate-500 dark:text-slate-400">${e.dept}</span></td>
      <td><span class="text-xs text-slate-500 dark:text-slate-400">${e.office}</span></td>
      <td><span class="text-xs text-slate-400">${formatDate(e.join)}</span></td>
      <td>${e.status==='active'?'<span class="badge badge-active">● Active</span>':'<span class="badge badge-inactive">○ Inactive</span>'}</td>
      <td>
        <div class="flex gap-1.5">
          <button class="action-btn btn-edit" onclick="showToast('Edit: ${e.name}','info')" title="Edit"><i class="fa-solid fa-pen-to-square"></i></button>
          <button class="action-btn btn-delete" onclick="confirmDelete('${e.name}')" title="Delete"><i class="fa-solid fa-trash"></i></button>
        </div>
      </td>
    </tr>
  `).join('');
}

function renderOffices() {
  const grid = document.getElementById('offices-grid');
  if (!grid) return;
  grid.innerHTML = offices.map(o => `
    <div class="office-card">
      <div class="office-map-thumb bg-gradient-to-br ${o.color}">
        <div class="office-ping"></div>
        <div class="office-ping-dot"></div>
        <span class="text-4xl relative z-10">${o.icon}</span>
      </div>
      <div class="flex items-start justify-between mb-2">
        <div>
          <h3 class="font-bold text-slate-700 dark:text-slate-200 text-base">${o.name}</h3>
          <p class="text-xs text-slate-400 mt-0.5">${o.address}</p>
        </div>
        <span class="${o.active?'badge badge-active':'badge badge-inactive'}">${o.active?'Active':'Inactive'}</span>
      </div>
      <div class="grid grid-cols-2 gap-2 mt-3 text-xs">
        <div class="bg-slate-50 dark:bg-slate-800 rounded-lg p-2">
          <p class="text-slate-400 mb-0.5">Latitude</p>
          <p class="font-mono font-semibold text-slate-600 dark:text-slate-300">${o.lat}</p>
        </div>
        <div class="bg-slate-50 dark:bg-slate-800 rounded-lg p-2">
          <p class="text-slate-400 mb-0.5">Longitude</p>
          <p class="font-mono font-semibold text-slate-600 dark:text-slate-300">${o.lng}</p>
        </div>
        <div class="bg-slate-50 dark:bg-slate-800 rounded-lg p-2">
          <p class="text-slate-400 mb-0.5">Geo-fence</p>
          <p class="font-semibold text-indigo-600 dark:text-indigo-400">${o.radius}</p>
        </div>
        <div class="bg-slate-50 dark:bg-slate-800 rounded-lg p-2">
          <p class="text-slate-400 mb-0.5">Staff Today</p>
          <p class="font-semibold text-green-600">${o.staff} / ${o.capacity}</p>
        </div>
      </div>
      <div class="flex gap-2 mt-4">
        <button class="btn-outline text-xs px-3 py-1.5 flex-1" onclick="showToast('Opening map for ${o.name}','info')">
          <i class="fa-solid fa-map-location-dot mr-1"></i>View Map
        </button>
        <button class="action-btn btn-edit w-auto px-3 text-xs" onclick="showToast('Editing ${o.name}','info')">
          <i class="fa-solid fa-pen-to-square mr-1"></i>Edit
        </button>
      </div>
    </div>
  `).join('');
}

function renderReportTable() {
  const tbody = document.getElementById('report-tbody');
  if (!tbody) return;
  tbody.innerHTML = reportData.map(r => `
    <tr>
      <td>
        <div class="flex items-center gap-2.5">
          <img src="${avatarUrl(r.name.split(' ')[0].toLowerCase())}" class="w-8 h-8 rounded-full border border-indigo-200" />
          <span class="font-semibold text-slate-700 dark:text-slate-200">${r.name}</span>
        </div>
      </td>
      <td class="text-xs text-slate-500 dark:text-slate-400">${r.dept}</td>
      <td class="font-semibold text-center">${r.total}</td>
      <td class="text-center"><span class="font-bold text-green-600">${r.present}</span></td>
      <td class="text-center"><span class="font-bold text-rose-500">${r.absent}</span></td>
      <td class="text-center"><span class="font-bold text-amber-500">${r.late}</span></td>
      <td>
        <div class="flex items-center gap-2">
          <div class="flex-1 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
            <div class="h-full rounded-full ${r.pct>=90?'bg-green-500':r.pct>=75?'bg-amber-400':'bg-rose-500'}" style="width:${r.pct}%"></div>
          </div>
          <span class="text-xs font-bold ${r.pct>=90?'text-green-600':r.pct>=75?'text-amber-500':'text-rose-500'}">${r.pct}%</span>
        </div>
      </td>
      <td>${r.pct>=90?'<span class="badge badge-present">Excellent</span>':r.pct>=75?'<span class="badge badge-late">Good</span>':'<span class="badge badge-absent">Poor</span>'}</td>
    </tr>
  `).join('');
}

function renderMonthlyAtt() {
  const tbody = document.getElementById('monthly-att-tbody');
  if (!tbody) return;
  tbody.innerHTML = monthlyAtt.map(r => `
    <tr>
      <td class="font-mono text-xs font-semibold text-slate-600 dark:text-slate-300">${r.date}</td>
      <td class="text-sm text-slate-500 dark:text-slate-400">${r.day}</td>
      <td class="font-mono text-sm ${r.in==='—'?'text-slate-300':''}">${r.in}</td>
      <td class="font-mono text-sm ${r.out==='—'?'text-slate-300':''}">${r.out}</td>
      <td class="font-semibold text-sm text-indigo-600 dark:text-indigo-400">${r.hours}</td>
      <td>${statusBadge(r.status)}</td>
    </tr>
  `).join('');
}

/* ════ CHARTS ════ */
function renderWeekChart() {
  const ctx = document.getElementById('weekChart');
  if (!ctx || charts.week) return;
  const isDarkMode = document.documentElement.classList.contains('dark');
  const grid = isDarkMode ? 'rgba(255,255,255,.06)' : 'rgba(0,0,0,.06)';
  const labels = isDarkMode ? '#94a3b8' : '#94a3b8';

  charts.week = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['Mon','Tue','Wed','Thu','Fri','Sat'],
      datasets: [
        {
          label:'Present',
          data:[98,102,95,108,96,45],
          backgroundColor:'rgba(99,102,241,.8)',
          borderRadius:6, borderSkipped:false
        },
        {
          label:'Absent',
          data:[26,22,29,16,28,12],
          backgroundColor:'rgba(239,68,68,.6)',
          borderRadius:6, borderSkipped:false
        }
      ]
    },
    options: {
      responsive:true, maintainAspectRatio:true,
      plugins:{ legend:{ position:'top', labels:{ color:labels, font:{family:'Plus Jakarta Sans',weight:'600',size:11}, boxWidth:12, boxHeight:12, borderRadius:4, padding:16 } } },
      scales:{
        x:{ grid:{color:grid}, ticks:{color:labels,font:{family:'Plus Jakarta Sans',size:11}} },
        y:{ grid:{color:grid}, ticks:{color:labels,font:{family:'Plus Jakarta Sans',size:11}}, beginAtZero:true }
      }
    }
  });
}

function renderDonutChart() {
  const ctx = document.getElementById('empDonut');
  if (!ctx || charts.donut) return;
  charts.donut = new Chart(ctx, {
    type:'doughnut',
    data:{
      labels:['Present','Absent','Late'],
      datasets:[{
        data:[22,3,1],
        backgroundColor:['#6366f1','#ef4444','#f59e0b'],
        borderWidth:0, hoverOffset:8
      }]
    },
    options:{
      responsive:true, maintainAspectRatio:true,
      plugins:{
        legend:{ display:false },
        tooltip:{ callbacks:{ label: ctx => ` ${ctx.label}: ${ctx.raw} days` } }
      },
      cutout:'70%'
    }
  });
}

function renderReportCharts() {
  const lineCtx = document.getElementById('reportLineChart');
  const barCtx  = document.getElementById('reportBarChart');
  const isDarkMode = document.documentElement.classList.contains('dark');
  const grid = isDarkMode?'rgba(255,255,255,.06)':'rgba(0,0,0,.06)';
  const tick = '#94a3b8';

  if (lineCtx && !charts.line) {
    charts.line = new Chart(lineCtx, {
      type:'line',
      data:{
        labels:['Jan','Feb','Mar','Apr','May'],
        datasets:[
          { label:'Present', data:[88,91,86,93,94], borderColor:'#6366f1', backgroundColor:'rgba(99,102,241,.1)', fill:true, tension:.4, pointBackgroundColor:'#6366f1', pointRadius:4 },
          { label:'Absent',  data:[12, 9,14, 7, 6], borderColor:'#ef4444', backgroundColor:'rgba(239,68,68,.07)', fill:true, tension:.4, pointBackgroundColor:'#ef4444', pointRadius:4 }
        ]
      },
      options:{
        responsive:true, maintainAspectRatio:true,
        plugins:{ legend:{ labels:{ color:tick, font:{family:'Plus Jakarta Sans',size:11}, boxWidth:12 } } },
        scales:{
          x:{ grid:{color:grid}, ticks:{color:tick,font:{family:'Plus Jakarta Sans',size:11}} },
          y:{ grid:{color:grid}, ticks:{color:tick,font:{family:'Plus Jakarta Sans',size:11}}, beginAtZero:true }
        }
      }
    });
  }

  if (barCtx && !charts.bar) {
    charts.bar = new Chart(barCtx, {
      type:'bar',
      data:{
        labels:['Engineering','Design','HR','Marketing','Finance'],
        datasets:[{
          label:'Attendance %',
          data:[94,88,91,72,97],
          backgroundColor:['#6366f1','#8b5cf6','#22c55e','#f59e0b','#06b6d4'],
          borderRadius:8, borderSkipped:false
        }]
      },
      options:{
        responsive:true, maintainAspectRatio:true, indexAxis:'y',
        plugins:{ legend:{ display:false } },
        scales:{
          x:{ grid:{color:grid}, ticks:{color:tick,font:{family:'Plus Jakarta Sans',size:11}}, max:100 },
          y:{ grid:{ display:false }, ticks:{color:tick,font:{family:'Plus Jakarta Sans',size:11}} }
        }
      }
    });
  }
}

/* ════ CHECK-IN / CHECK-OUT ════ */
function doCheckIn() {
  if (checkedIn) return;
  checkedIn = true;
  checkInTime = new Date();
  document.getElementById('btn-checkin').disabled = true;
  document.getElementById('btn-checkout').disabled = false;

  const badge = document.getElementById('checkin-status-badge');
  badge.textContent = '● Checked In';
  badge.className = 'status-badge status-checked-in';

  document.getElementById('checkin-time-info').innerHTML =
    `<i class="fa-solid fa-arrow-right-to-bracket text-green-500 mr-1"></i>Checked in at <strong>${fmtTime(checkInTime)}</strong>`;
  showToast('Checked in successfully!','success');
}

function doCheckOut() {
  if (!checkedIn) return;
  checkedIn = false;
  checkOutTime = new Date();
  document.getElementById('btn-checkin').disabled = false;
  document.getElementById('btn-checkout').disabled = true;

  const duration = Math.round((checkOutTime - checkInTime) / 60000);
  const badge = document.getElementById('checkin-status-badge');
  badge.textContent = '✓ Checked Out';
  badge.className = 'status-badge status-present';

  document.getElementById('checkin-time-info').innerHTML =
    `<i class="fa-solid fa-arrow-right-from-bracket text-rose-500 mr-1"></i>Checked out at <strong>${fmtTime(checkOutTime)}</strong> · <span class="text-indigo-500">${duration} min session</span>`;
  showToast('Checked out. Have a great day!','success');
}

/* ════ CLOCK ════ */
function startClock() {
  function tick() {
    const now = new Date();
    const el = document.getElementById('live-clock');
    const dl = document.getElementById('live-date-str');
    const dl2 = document.getElementById('emp-date-line');
    if (el) el.textContent = now.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
    if (dl) dl.textContent = now.toLocaleDateString('en-IN',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
    if (dl2) dl2.textContent = now.toLocaleDateString('en-IN',{weekday:'long',year:'numeric',month:'long',day:'numeric'});
  }
  tick();
  setInterval(tick, 1000);
}

/* ════ COUNTER ANIMATION ════ */
function animateCounters() {
  document.querySelectorAll('.counter').forEach(el => {
    const target = +el.dataset.target;
    let current  = 0;
    const step   = Math.ceil(target / 60);
    const timer  = setInterval(() => {
      current += step;
      if (current >= target) { el.textContent = target; clearInterval(timer); }
      else el.textContent = current;
    }, 20);
  });
}

/* ════ SIDEBAR ════ */
function toggleSidebar() {
  const sb = document.getElementById('sidebar');
  const isMobile = window.innerWidth < 1024;
  if (isMobile) {
    sb.classList.toggle('mobile-open');
    toggleSidebarOverlay();
  } else {
    sb.classList.toggle('collapsed');
    sidebarOpen = !sidebarOpen;
  }
}

function toggleSidebarOverlay() {
  let ov = document.getElementById('sidebar-overlay');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'sidebar-overlay';
    ov.className = 'sidebar-overlay';
    ov.onclick = () => {
      document.getElementById('sidebar').classList.remove('mobile-open');
      ov.classList.remove('show');
    };
    document.body.appendChild(ov);
  }
  ov.classList.toggle('show');
}
function closeSidebarOverlay() {
  const ov = document.getElementById('sidebar-overlay');
  if (ov) ov.classList.remove('show');
}

/* ════ DARK MODE ════ */
function toggleDark() {
  isDark = !isDark;
  document.documentElement.classList.toggle('dark', isDark);
  // Update toggle button
  const dt = document.getElementById('dark-toggle');
  if (dt) dt.classList.toggle('on', isDark);
  // Rebuild charts with new theme
  if (charts.week) { charts.week.destroy(); charts.week = null; renderWeekChart(); }
  if (charts.line) { charts.line.destroy(); charts.line = null; }
  if (charts.bar)  { charts.bar.destroy();  charts.bar  = null; }
  const sec = document.getElementById('section-reports');
  if (sec && sec.classList.contains('active')) renderReportCharts();
}

/* ════ NOTIFICATIONS ════ */
function toggleNotif() {
  const p = document.getElementById('notif-panel');
  p.classList.toggle('hidden');
}
document.addEventListener('click', e => {
  if (!e.target.closest('.icon-btn') && !e.target.closest('#notif-panel'))
    document.getElementById('notif-panel')?.classList.add('hidden');
});

/* ════ MODALS ════ */
function openAddEmpModal()    { document.getElementById('modal-add-emp').classList.remove('hidden'); }
function openAddOfficeModal() { document.getElementById('modal-add-office').classList.remove('hidden'); }
function closeModal(id, e) {
  if (!e || e.target.id === id)
    document.getElementById(id).classList.add('hidden');
}

function fakeAddEmployee() {
  closeModal('modal-add-emp');
  showToast('Employee added successfully!','success');
}
function fakeAddOffice() {
  closeModal('modal-add-office');
  showToast('Office added successfully!','success');
}

/* ════ FILTERS ════ */
function filterEmployees(val) {
  const lower = val.toLowerCase();
  const filtered = employees.filter(e =>
    e.name.toLowerCase().includes(lower) ||
    e.email.toLowerCase().includes(lower) ||
    e.dept.toLowerCase().includes(lower)
  );
  renderEmployeeTable(filtered);
}
function filterEmpDept(dept) {
  const filtered = dept ? employees.filter(e => e.dept === dept) : employees;
  renderEmployeeTable(filtered);
}

/* ════ MISC ════ */
function fakeDownload() {
  showToast('Report downloading… (demo)','info');
}
function confirmDelete(name) {
  if (confirm(`Delete employee: ${name}?\nThis is a demo — no data will be removed.`))
    showToast(`${name} removed (demo)`, 'error');
}

/* ════ TOAST ════ */
function showToast(msg, type='success') {
  const t  = document.getElementById('toast');
  const ic = document.getElementById('toast-icon');
  const ms = document.getElementById('toast-msg');
  const icons = { success:'fa-circle-check text-green-400', error:'fa-circle-xmark text-rose-400', info:'fa-circle-info text-indigo-400' };
  ic.className = `fa-solid ${icons[type]||icons.success} text-lg`;
  ms.textContent = msg;
  t.classList.remove('hidden');
  setTimeout(() => t.classList.add('hidden'), 3200);
}

/* ════ LOADING ════ */
function showLoading(show) {
  document.getElementById('loading-overlay').classList.toggle('hidden', !show);
}

/* ════ HELPERS ════ */
function avatarUrl(seed) {
  return `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=b6e3f4,c0aede,d1d4f9`;
}
function statusBadge(s) {
  const map = { present:'badge-present', absent:'badge-absent', late:'badge-late', active:'badge-active', inactive:'badge-inactive' };
  const labels = { present:'Present', absent:'Absent', late:'Late In', active:'Active', inactive:'Inactive' };
  return `<span class="badge ${map[s]||''}">${labels[s]||s}</span>`;
}
function todayStr() {
  return new Date().toISOString().split('T')[0];
}
function formatDate(s) {
  return new Date(s).toLocaleDateString('en-IN',{year:'numeric',month:'short',day:'numeric'});
}
function fmtTime(d) {
  return d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
}
