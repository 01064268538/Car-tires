/* ============================================================
   ERP FACTORY SYSTEM — app.js
   Full SPA Simulation | Vanilla JS
   ============================================================ */

'use strict';

/* ─── Navigation Config ──────────────────────────────────── */
const NAV_CONFIG = [
  {
    id: 'dashboard', label: 'Dashboard', icon: 'bi bi-grid-1x2',
    children: []
  },
  {
    id: 'sales', label: 'Sales', icon: 'bi bi-graph-up-arrow',
    children: [
      { id: 'sales-customers',    label: 'Customers',      icon: 'bi bi-people' },
      { id: 'sales-invoices',     label: 'Invoices',       icon: 'bi bi-receipt' },
      { id: 'sales-quotations',   label: 'Quotations',     icon: 'bi bi-file-earmark-text' },
      { id: 'sales-payments',     label: 'Payments',       icon: 'bi bi-credit-card' },
      { id: 'sales-returns',      label: 'Returns',        icon: 'bi bi-arrow-return-left' },
      { id: 'sales-reports',      label: 'Sales Reports',  icon: 'bi bi-bar-chart-line' },
    ]
  },
  {
    id: 'purchases', label: 'Purchases', icon: 'bi bi-cart3',
    children: [
      { id: 'purchases-suppliers', label: 'Suppliers',       icon: 'bi bi-building' },
      { id: 'purchases-orders',    label: 'Purchase Orders', icon: 'bi bi-file-earmark-check' },
      { id: 'purchases-invoices',  label: 'Bills',           icon: 'bi bi-receipt-cutoff' },
      { id: 'purchases-returns',   label: 'Returns',         icon: 'bi bi-arrow-counterclockwise' },
    ]
  },
  {
    id: 'inventory', label: 'Inventory', icon: 'bi bi-boxes',
    badge: '3',
    children: [
      { id: 'inventory-products',   label: 'Products',            icon: 'bi bi-box-seam' },
      { id: 'inventory-materials',  label: 'Raw Materials',       icon: 'bi bi-layers' },
      { id: 'inventory-stock',      label: 'Stock Levels',        icon: 'bi bi-bar-chart-steps' },
      { id: 'inventory-lowstock',   label: 'Low Stock Alerts',    icon: 'bi bi-exclamation-triangle', badge: '3' },
      { id: 'inventory-movements',  label: 'Movements',           icon: 'bi bi-arrow-left-right' },
      { id: 'inventory-barcode',    label: 'Barcode System',      icon: 'bi bi-upc-scan' },
    ]
  },
  {
    id: 'treasury', label: 'Treasury', icon: 'bi bi-safe2',
    children: [
      { id: 'treasury-cashboxes',  label: 'Cash Boxes',            icon: 'bi bi-cash-coin' },
      { id: 'treasury-deposits',   label: 'Deposits',              icon: 'bi bi-arrow-down-circle' },
      { id: 'treasury-withdrawals',label: 'Withdrawals',           icon: 'bi bi-arrow-up-circle' },
      { id: 'treasury-transfers',  label: 'Transfers',             icon: 'bi bi-arrow-left-right' },
    ]
  },
  {
    id: 'banks', label: 'Banks', icon: 'bi bi-bank',
    children: [
      { id: 'banks-accounts',      label: 'Bank Accounts',   icon: 'bi bi-credit-card-2-front' },
      { id: 'banks-transactions',  label: 'Transactions',    icon: 'bi bi-arrow-down-up' },
      { id: 'banks-transfers',     label: 'Transfers',       icon: 'bi bi-send' },
      { id: 'banks-statements',    label: 'Bank Statements', icon: 'bi bi-file-earmark-ruled' },
    ]
  },
  {
    id: 'hr', label: 'HR', icon: 'bi bi-person-badge',
    children: [
      { id: 'hr-employees',   label: 'Employees',  icon: 'bi bi-people-fill' },
      { id: 'hr-attendance',  label: 'Attendance', icon: 'bi bi-clock-history' },
      { id: 'hr-salaries',    label: 'Salaries',   icon: 'bi bi-wallet2' },
      { id: 'hr-leaves',      label: 'Leaves',     icon: 'bi bi-calendar-x' },
      { id: 'hr-bonuses',     label: 'Bonuses',    icon: 'bi bi-gift' },
      { id: 'hr-deductions',  label: 'Deductions', icon: 'bi bi-dash-circle' },
    ]
  },
  {
    id: 'reports', label: 'Reports', icon: 'bi bi-file-bar-graph',
    children: [
      { id: 'reports-financial', label: 'Financial',       icon: 'bi bi-pie-chart' },
      { id: 'reports-sales',     label: 'Sales Analysis',  icon: 'bi bi-graph-up' },
      { id: 'reports-inventory', label: 'Inventory',       icon: 'bi bi-clipboard-data' },
      { id: 'reports-hr',        label: 'HR Report',       icon: 'bi bi-person-lines-fill' },
    ]
  },
  {
    id: 'settings', label: 'Settings', icon: 'bi bi-gear',
    children: [
      { id: 'settings-general',  label: 'General',     icon: 'bi bi-sliders' },
      { id: 'settings-users',    label: 'Users',        icon: 'bi bi-person-gear' },
      { id: 'settings-security', label: 'Security',     icon: 'bi bi-shield-lock' },
      { id: 'settings-company',  label: 'Company Info', icon: 'bi bi-building-gear' },
    ]
  },
];

/* ─── Mock Data ──────────────────────────────────────────── */
const DATA = {
  customers: [
    { id:'C-001', name:'Alpha Manufacturing Co.', phone:'+966-55-1234567', city:'Riyadh', balance:'SAR 45,200', status:'Active', orders:38 },
    { id:'C-002', name:'Beta Steel Industries',   phone:'+966-55-7654321', city:'Jeddah', balance:'SAR 12,800', status:'Active', orders:22 },
    { id:'C-003', name:'Gamma Plastics Ltd.',     phone:'+966-55-9876543', city:'Dammam', balance:'SAR 0',      status:'Inactive', orders:5 },
    { id:'C-004', name:'Delta Chemicals Corp.',   phone:'+966-55-1122334', city:'Riyadh', balance:'SAR 67,400', status:'Active', orders:54 },
    { id:'C-005', name:'Epsilon Auto Parts',      phone:'+966-55-4433221', city:'Mecca',  balance:'SAR 9,100',  status:'Active', orders:16 },
    { id:'C-006', name:'Zeta Textile Mills',      phone:'+966-55-5566778', city:'Medina', balance:'SAR 33,700', status:'On Hold', orders:29 },
    { id:'C-007', name:'Eta Food Processing',     phone:'+966-55-8899001', city:'Tabuk',  balance:'SAR 21,000', status:'Active', orders:41 },
  ],
  invoices: [
    { id:'INV-2024-0089', customer:'Alpha Manufacturing Co.', date:'2024-05-12', due:'2024-06-12', amount:'SAR 18,500', status:'Paid' },
    { id:'INV-2024-0090', customer:'Beta Steel Industries',   date:'2024-05-14', due:'2024-06-14', amount:'SAR 7,200',  status:'Pending' },
    { id:'INV-2024-0091', customer:'Delta Chemicals Corp.',   date:'2024-05-15', due:'2024-05-29', amount:'SAR 32,100', status:'Overdue' },
    { id:'INV-2024-0092', customer:'Gamma Plastics Ltd.',     date:'2024-05-16', due:'2024-06-16', amount:'SAR 4,400',  status:'Paid' },
    { id:'INV-2024-0093', customer:'Epsilon Auto Parts',      date:'2024-05-17', due:'2024-06-17', amount:'SAR 9,850',  status:'Pending' },
    { id:'INV-2024-0094', customer:'Zeta Textile Mills',      date:'2024-05-18', due:'2024-05-25', amount:'SAR 15,600', status:'Overdue' },
    { id:'INV-2024-0095', customer:'Eta Food Processing',     date:'2024-05-19', due:'2024-06-19', amount:'SAR 22,300', status:'Paid' },
    { id:'INV-2024-0096', customer:'Alpha Manufacturing Co.', date:'2024-05-20', due:'2024-06-20', amount:'SAR 11,750', status:'Pending' },
  ],
  quotations: [
    { id:'QT-2024-0041', customer:'Alpha Manufacturing Co.', date:'2024-05-10', valid:'2024-05-25', amount:'SAR 28,000', status:'Sent' },
    { id:'QT-2024-0042', customer:'New Client – TechWorks',  date:'2024-05-11', valid:'2024-05-26', amount:'SAR 14,500', status:'Draft' },
    { id:'QT-2024-0043', customer:'Delta Chemicals Corp.',   date:'2024-05-12', valid:'2024-05-27', amount:'SAR 55,000', status:'Accepted' },
    { id:'QT-2024-0044', customer:'Kappa Logistics',         date:'2024-05-13', valid:'2024-05-28', amount:'SAR 8,200',  status:'Rejected' },
    { id:'QT-2024-0045', customer:'Eta Food Processing',     date:'2024-05-14', valid:'2024-05-29', amount:'SAR 19,800', status:'Sent' },
  ],
  payments: [
    { id:'PAY-0234', invoice:'INV-2024-0089', customer:'Alpha Manufacturing Co.', date:'2024-05-18', amount:'SAR 18,500', method:'Bank Transfer', status:'Confirmed' },
    { id:'PAY-0235', invoice:'INV-2024-0092', customer:'Gamma Plastics Ltd.',     date:'2024-05-19', amount:'SAR 4,400',  method:'Cheque',        status:'Confirmed' },
    { id:'PAY-0236', invoice:'INV-2024-0095', customer:'Eta Food Processing',     date:'2024-05-20', amount:'SAR 22,300', method:'Cash',          status:'Confirmed' },
    { id:'PAY-0237', invoice:'INV-2024-0090', customer:'Beta Steel Industries',   date:'2024-05-21', amount:'SAR 3,600',  method:'Bank Transfer', status:'Partial' },
    { id:'PAY-0238', invoice:'INV-2024-0093', customer:'Epsilon Auto Parts',      date:'2024-05-22', amount:'SAR 9,850',  method:'Online',        status:'Pending' },
  ],
  products: [
    { sku:'PRD-001', name:'Industrial Valve A200',    cat:'Valves',    qty:320,  reorder:50,  price:'SAR 420',  status:'In Stock' },
    { sku:'PRD-002', name:'Steel Pipe 3" x 6m',       cat:'Pipes',     qty:18,   reorder:30,  price:'SAR 185',  status:'Low Stock' },
    { sku:'PRD-003', name:'Pressure Gauge 100 Bar',   cat:'Gauges',    qty:0,    reorder:20,  price:'SAR 95',   status:'Out of Stock' },
    { sku:'PRD-004', name:'Electric Motor 5HP',       cat:'Motors',    qty:74,   reorder:10,  price:'SAR 1,850',status:'In Stock' },
    { sku:'PRD-005', name:'Hydraulic Pump HP-55',     cat:'Pumps',     qty:12,   reorder:15,  price:'SAR 3,200',status:'Low Stock' },
    { sku:'PRD-006', name:'Control Panel CP-3B',      cat:'Electrical',qty:55,   reorder:8,   price:'SAR 2,100',status:'In Stock' },
    { sku:'PRD-007', name:'Conveyor Belt 10m',        cat:'Conveyor',  qty:8,    reorder:10,  price:'SAR 4,500',status:'Low Stock' },
    { sku:'PRD-008', name:'Cooling Tower Fan',        cat:'HVAC',      qty:130,  reorder:15,  price:'SAR 760',  status:'In Stock' },
    { sku:'PRD-009', name:'Stainless Filter 200 Mesh',cat:'Filters',   qty:400,  reorder:100, price:'SAR 55',   status:'In Stock' },
    { sku:'PRD-010', name:'Circuit Breaker 40A',      cat:'Electrical',qty:6,    reorder:20,  price:'SAR 280',  status:'Low Stock' },
  ],
  materials: [
    { code:'RM-001', name:'Carbon Steel Sheet 3mm', unit:'KG',  qty:4500, reorder:500,  supplier:'Steel World Co.',    cost:'SAR 8.5/KG' },
    { code:'RM-002', name:'Aluminum Rod 20mm',      unit:'MTR', qty:880,  reorder:100,  supplier:'Al-Khalid Metals',   cost:'SAR 45/MTR' },
    { code:'RM-003', name:'Copper Wire 6mm²',       unit:'MTR', qty:220,  reorder:300,  supplier:'ElectroPro KSA',     cost:'SAR 22/MTR' },
    { code:'RM-004', name:'Rubber Seal Kit A4',     unit:'PCS', qty:1200, reorder:200,  supplier:'RubberTech Arabia',  cost:'SAR 12/PCS' },
    { code:'RM-005', name:'PVC Compound Grade 3',   unit:'KG',  qty:60,   reorder:200,  supplier:'PlastiChem Ltd.',    cost:'SAR 18/KG' },
    { code:'RM-006', name:'Stainless Steel 316L',   unit:'KG',  qty:1800, reorder:400,  supplier:'Steel World Co.',    cost:'SAR 28/KG' },
  ],
  employees: [
    { id:'EMP-001', name:'Ahmed Al-Rashid',    dept:'Production',    pos:'Foreman',         join:'2019-03-15', salary:'SAR 8,500',  status:'Active' },
    { id:'EMP-002', name:'Khalid Al-Otaibi',   dept:'Engineering',   pos:'Mechanical Eng.',  join:'2020-07-01', salary:'SAR 12,000', status:'Active' },
    { id:'EMP-003', name:'Mohammed Al-Zahrani',dept:'Maintenance',   pos:'Technician',       join:'2018-11-20', salary:'SAR 6,800',  status:'Active' },
    { id:'EMP-004', name:'Saad Al-Harbi',      dept:'Logistics',     pos:'Warehouse Mgr.',   join:'2021-02-10', salary:'SAR 9,200',  status:'Active' },
    { id:'EMP-005', name:'Faisal Al-Ghamdi',   dept:'Sales',         pos:'Sales Executive',  join:'2022-05-18', salary:'SAR 10,500', status:'On Leave' },
    { id:'EMP-006', name:'Omar Al-Qahtani',    dept:'Finance',       pos:'Accountant',       join:'2020-09-25', salary:'SAR 11,000', status:'Active' },
    { id:'EMP-007', name:'Yasser Al-Dossari',  dept:'IT',            pos:'System Admin',     join:'2023-01-12', salary:'SAR 13,500', status:'Active' },
    { id:'EMP-008', name:'Turki Al-Shehri',    dept:'HR',            pos:'HR Specialist',    join:'2021-08-30', salary:'SAR 9,800',  status:'Active' },
    { id:'EMP-009', name:'Ibrahim Al-Mutairi', dept:'Production',    pos:'Operator',         join:'2019-06-15', salary:'SAR 5,500',  status:'Active' },
    { id:'EMP-010', name:'Abdullah Al-Anzi',   dept:'QC',            pos:'QC Inspector',     join:'2022-03-07', salary:'SAR 8,000',  status:'Terminated' },
  ],
  attendance: [
    { emp:'Ahmed Al-Rashid',     date:'2024-05-20', check_in:'07:58', check_out:'16:02', hours:'8.1', status:'Present' },
    { emp:'Khalid Al-Otaibi',    date:'2024-05-20', check_in:'08:05', check_out:'17:10', hours:'9.1', status:'Present' },
    { emp:'Mohammed Al-Zahrani', date:'2024-05-20', check_in:'–',     check_out:'–',     hours:'0',   status:'Absent' },
    { emp:'Saad Al-Harbi',       date:'2024-05-20', check_in:'07:45', check_out:'15:55', hours:'8.2', status:'Present' },
    { emp:'Faisal Al-Ghamdi',    date:'2024-05-20', check_in:'–',     check_out:'–',     hours:'0',   status:'On Leave' },
    { emp:'Omar Al-Qahtani',     date:'2024-05-20', check_in:'09:10', check_out:'17:00', hours:'7.8', status:'Late' },
    { emp:'Yasser Al-Dossari',   date:'2024-05-20', check_in:'08:00', check_out:'16:00', hours:'8.0', status:'Present' },
  ],
  salaries: [
    { emp:'Ahmed Al-Rashid',     basic:'SAR 7,000', allowance:'SAR 1,500', deduct:'SAR 200',  bonus:'SAR 500',  net:'SAR 8,800',  status:'Paid' },
    { emp:'Khalid Al-Otaibi',    basic:'SAR 10,500',allowance:'SAR 1,500', deduct:'SAR 300',  bonus:'SAR 1,000',net:'SAR 12,700', status:'Paid' },
    { emp:'Mohammed Al-Zahrani', basic:'SAR 6,000', allowance:'SAR 800',  deduct:'SAR 600',  bonus:'SAR 0',    net:'SAR 6,200',  status:'Pending' },
    { emp:'Saad Al-Harbi',       basic:'SAR 8,000', allowance:'SAR 1,200', deduct:'SAR 0',    bonus:'SAR 750',  net:'SAR 9,950',  status:'Paid' },
    { emp:'Omar Al-Qahtani',     basic:'SAR 9,500', allowance:'SAR 1,500', deduct:'SAR 400',  bonus:'SAR 500',  net:'SAR 11,100', status:'Paid' },
    { emp:'Yasser Al-Dossari',   basic:'SAR 12,000',allowance:'SAR 1,500', deduct:'SAR 0',    bonus:'SAR 1,500',net:'SAR 15,000', status:'Pending' },
  ],
  bankAccounts: [
    { id:'ACC-001', bank:'Al Rajhi Bank',  account:'1234-5678-0001', type:'Current',  currency:'SAR', balance:'SAR 1,240,500', status:'Active' },
    { id:'ACC-002', bank:'Riyad Bank',     account:'9876-5432-0002', type:'Current',  currency:'SAR', balance:'SAR 345,200',   status:'Active' },
    { id:'ACC-003', bank:'SNB',            account:'1122-3344-0003', type:'Savings',  currency:'SAR', balance:'SAR 880,000',   status:'Active' },
    { id:'ACC-004', bank:'SABB',           account:'5566-7788-0004', type:'Current',  currency:'USD', balance:'USD 125,000',   status:'Active' },
  ],
  bankTx: [
    { id:'TX-8801', account:'Al Rajhi – 0001', date:'2024-05-20', desc:'Payment from Alpha Mfg.',      type:'Credit', amount:'SAR +18,500', balance:'SAR 1,240,500' },
    { id:'TX-8802', account:'Riyad – 0002',    date:'2024-05-19', desc:'Supplier payment – Steel World',type:'Debit',  amount:'SAR -42,000', balance:'SAR 345,200' },
    { id:'TX-8803', account:'Al Rajhi – 0001', date:'2024-05-18', desc:'Salaries May 2024',             type:'Debit',  amount:'SAR -95,400', balance:'SAR 1,222,000' },
    { id:'TX-8804', account:'SNB – 0003',      date:'2024-05-17', desc:'Deposit from cash box',         type:'Credit', amount:'SAR +200,000',balance:'SAR 880,000' },
    { id:'TX-8805', account:'SABB – 0004',     date:'2024-05-16', desc:'International supplier payment',type:'Debit',  amount:'USD -15,000', balance:'USD 125,000' },
  ],
  cashBoxes: [
    { id:'CB-001', name:'Main Cashier',    responsible:'Omar Khaled',   opening:'SAR 50,000', balance:'SAR 42,300', status:'Open' },
    { id:'CB-002', name:'Factory Gate',    responsible:'Sami Al-Rashid',opening:'SAR 20,000', balance:'SAR 17,850', status:'Open' },
    { id:'CB-003', name:'Admin Office',    responsible:'Nora Fahad',    opening:'SAR 10,000', balance:'SAR 9,100',  status:'Closed' },
  ],
  suppliers: [
    { id:'SUP-001', name:'Steel World Co.',     contact:'Ahmad Hassan',   phone:'+966-11-4567890', city:'Riyadh', terms:'Net 30', balance:'SAR 320,000', status:'Active' },
    { id:'SUP-002', name:'Al-Khalid Metals',    contact:'Khalid Nasser',  phone:'+966-12-8765432', city:'Jeddah', terms:'Net 45', balance:'SAR 145,000', status:'Active' },
    { id:'SUP-003', name:'ElectroPro KSA',      contact:'Mohammed Amin',  phone:'+966-13-2345678', city:'Dammam', terms:'Net 30', balance:'SAR 89,500',  status:'Active' },
    { id:'SUP-004', name:'RubberTech Arabia',   contact:'Faisal Turki',   phone:'+966-11-9876543', city:'Riyadh', terms:'Net 60', balance:'SAR 42,200',  status:'On Hold' },
    { id:'SUP-005', name:'PlastiChem Ltd.',     contact:'Saud Ibrahim',   phone:'+966-14-3456789', city:'Jubail', terms:'Net 30', balance:'SAR 78,400',  status:'Active' },
  ],
};

/* ─── State ──────────────────────────────────────────────── */
let state = {
  activeSection: 'dashboard',
  activeSubLink: null,
  sidebarCollapsed: false,
  darkMode: true,
  charts: {},
};

/* ─── DOM Refs ───────────────────────────────────────────── */
const $ = id => document.getElementById(id);
const $$ = (sel, ctx = document) => ctx.querySelectorAll(sel);

/* ─── Build Sidebar ──────────────────────────────────────── */
function buildSidebar() {
  const nav = $('sidebar-nav');
  nav.innerHTML = '';

  const mainLabel = document.createElement('div');
  mainLabel.className = 'nav-label';
  mainLabel.textContent = 'Main Menu';
  nav.appendChild(mainLabel);

  NAV_CONFIG.forEach(section => {
    const item = document.createElement('div');
    item.className = 'nav-item';
    item.dataset.id = section.id;

    if (section.children.length === 0) {
      // Direct link (Dashboard)
      const link = document.createElement('div');
      link.className = 'nav-link';
      link.innerHTML = `<i class="${section.icon}"></i><span class="nav-text">${section.label}</span>`;
      link.addEventListener('click', () => navigateTo(section.id, null));
      item.appendChild(link);
    } else {
      const badgeHTML = section.badge ? `<span class="nav-badge">${section.badge}</span>` : '';
      const link = document.createElement('div');
      link.className = 'nav-link';
      link.innerHTML = `<i class="${section.icon}"></i><span class="nav-text">${section.label}</span>${badgeHTML}<i class="bi bi-chevron-right arrow"></i>`;
      link.addEventListener('click', () => toggleSection(section.id));
      item.appendChild(link);

      const sub = document.createElement('div');
      sub.className = 'sub-menu';
      sub.id = `sub-${section.id}`;

      section.children.forEach(child => {
        const subBadge = child.badge ? `<span class="nav-badge">${child.badge}</span>` : '';
        const sl = document.createElement('div');
        sl.className = 'sub-link';
        sl.dataset.id = child.id;
        sl.innerHTML = `<i class="${child.icon}"></i>${child.label}${subBadge}`;
        sl.addEventListener('click', () => navigateTo(section.id, child.id));
        sub.appendChild(sl);
      });

      item.appendChild(sub);
    }

    nav.appendChild(item);
  });

  // Settings label
  const settingsLabel = document.createElement('div');
  settingsLabel.className = 'nav-label';
  settingsLabel.textContent = 'System';
  nav.appendChild(settingsLabel);
}

function toggleSection(sectionId) {
  const allSubs = $$('.sub-menu');
  const allItems = $$('.nav-item');
  const target = $(`sub-${sectionId}`);
  const parentItem = document.querySelector(`.nav-item[data-id="${sectionId}"]`);
  const isOpen = target && target.classList.contains('open');

  // Close all
  allSubs.forEach(s => s.classList.remove('open'));
  allItems.forEach(i => i.classList.remove('open'));

  if (!isOpen && target) {
    target.classList.add('open');
    parentItem.classList.add('open');
  }
}

function navigateTo(sectionId, subId) {
  state.activeSection = sectionId;
  state.activeSubLink = subId;

  // Update sidebar active states
  $$('.nav-link').forEach(l => l.classList.remove('active'));
  $$('.sub-link').forEach(l => l.classList.remove('active'));

  if (subId) {
    const sl = document.querySelector(`.sub-link[data-id="${subId}"]`);
    if (sl) sl.classList.add('active');
    toggleSection(sectionId);
    const parentLink = document.querySelector(`.nav-item[data-id="${sectionId}"] > .nav-link`);
    if (parentLink) parentLink.classList.add('active');
  } else {
    const mainLink = document.querySelector(`.nav-item[data-id="${sectionId}"] > .nav-link`);
    if (mainLink) mainLink.classList.add('active');
  }

  updateBreadcrumb(sectionId, subId);
  loadContent(subId || sectionId);

  // Close mobile sidebar
  if (window.innerWidth <= 768) {
    $('sidebar').classList.remove('mobile-open');
    $('sidebar-overlay').classList.remove('active');
  }
}

function updateBreadcrumb(sectionId, subId) {
  const section = NAV_CONFIG.find(s => s.id === sectionId);
  let mainText = section ? section.label : 'Dashboard';
  let subText = '';
  if (subId) {
    const allChildren = NAV_CONFIG.flatMap(s => s.children);
    const sub = allChildren.find(c => c.id === subId);
    subText = sub ? sub.label : '';
  }
  $('breadcrumb-main').textContent = subText || mainText;
  $('breadcrumb-sub').textContent = subText ? `${mainText} / ${subText}` : 'ERP Factory System';
}

/* ─── Content Loader ─────────────────────────────────────── */
function loadContent(pageId) {
  const area = $('content-area');
  area.classList.add('loading');

  // Destroy old charts
  Object.values(state.charts).forEach(c => { try { c.destroy(); } catch(e){} });
  state.charts = {};

  setTimeout(() => {
    const renderer = PAGES[pageId] || PAGES['dashboard'];
    area.innerHTML = `<div class="page-fade">${renderer()}</div>`;
    area.classList.remove('loading');
    area.scrollTop = 0;

    // Init charts after render
    if (typeof window[`initCharts_${pageId}`] === 'function') {
      window[`initCharts_${pageId}`]();
    }

    initSearchFilters();
  }, 180);
}

/* ─── Generic search filter ──────────────────────────────── */
function initSearchFilters() {
  $$('[data-search-target]').forEach(input => {
    const tableId = input.dataset.searchTarget;
    input.addEventListener('input', () => {
      const q = input.value.toLowerCase();
      const table = $(tableId);
      if (!table) return;
      $$('tbody tr', table).forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  });
}

/* ─── Helper: status badge ───────────────────────────────── */
function statusBadge(status) {
  const map = {
    'Active':'success','Paid':'success','Confirmed':'success','Present':'success','Open':'success',
    'Pending':'warning','Sent':'info','Partial':'warning','Late':'warning','On Leave':'info',
    'Inactive':'muted','Closed':'muted','Terminated':'muted','Rejected':'muted','Draft':'muted',
    'Overdue':'danger','Absent':'danger','Out of Stock':'danger','On Hold':'warning',
    'Low Stock':'warning','In Stock':'success','Accepted':'success',
    'Credit':'success','Debit':'danger',
  };
  return `<span class="badge badge-${map[status]||'muted'}">${status}</span>`;
}

/* ─── Helper: color for avatar ───────────────────────────── */
function avatarColor(name) {
  const colors = ['#3b82f6','#6366f1','#8b5cf6','#10b981','#f59e0b','#ef4444','#06b6d4','#ec4899'];
  let sum = 0; for (let c of name) sum += c.charCodeAt(0);
  return colors[sum % colors.length];
}

/* ─── Page Renderers ─────────────────────────────────────── */
const PAGES = {};

/* ── Dashboard ── */
PAGES['dashboard'] = () => `
<div class="page-header">
  <div>
    <div class="page-title">Factory Overview</div>
    <div class="page-subtitle">Wednesday, 22 May 2024 — All systems operational</div>
  </div>
  <div class="page-actions">
    <button class="btn-secondary"><i class="bi bi-download"></i> Export</button>
    <button class="btn-primary"><i class="bi bi-plus"></i> Quick Add</button>
  </div>
</div>

<div class="stats-grid">
  ${[
    {label:'Total Revenue',  val:'SAR 4.28M', change:'+12.4%', up:true, icon:'bi bi-currency-dollar', color:'#3b82f6'},
    {label:'Active Orders',  val:'127',       change:'+8.2%',  up:true, icon:'bi bi-bag-check',       color:'#10b981'},
    {label:'Employees',      val:'248',       change:'+3',     up:true, icon:'bi bi-people',           color:'#6366f1'},
    {label:'Low Stock Items',val:'7',         change:'+2',     up:false,icon:'bi bi-exclamation-triangle',color:'#f59e0b'},
  ].map(s => `
  <div class="stat-card" style="--card-accent:${s.color}">
    <div class="stat-icon" style="background:${s.color}22;color:${s.color}"><i class="${s.icon}"></i></div>
    <div class="stat-body">
      <div class="stat-value">${s.val}</div>
      <div class="stat-label">${s.label}</div>
      <div class="stat-change ${s.up?'up':'down'}"><i class="bi bi-arrow-${s.up?'up':'down'}-right"></i>${s.change} this month</div>
    </div>
  </div>`).join('')}
</div>

<div class="kpi-row">
  ${[
    {val:'SAR 1.2M',label:'This Month'},
    {val:'38',label:'New Invoices'},
    {val:'92%',label:'Attendance'},
    {val:'SAR 640K',label:'Purchases'},
    {val:'14',label:'Pending Orders'},
    {val:'3',label:'Overdue Invoices'},
  ].map(k=>`<div class="kpi-item"><div class="kpi-val">${k.val}</div><div class="kpi-lbl">${k.lbl||k.label}</div></div>`).join('')}
</div>

<div class="charts-grid" style="margin-bottom:20px">
  <div class="chart-card">
    <div class="card-header"><div class="card-title"><i class="bi bi-bar-chart-line"></i> Monthly Revenue vs Expenses</div></div>
    <div class="chart-body"><canvas id="dash-revenue-chart" height="220"></canvas></div>
  </div>
  <div class="chart-card">
    <div class="card-header"><div class="card-title"><i class="bi bi-pie-chart"></i> Sales by Category</div></div>
    <div class="chart-body" style="padding:20px"><canvas id="dash-pie-chart" height="220"></canvas></div>
  </div>
</div>

<div class="dash-grid">
  <div class="card">
    <div class="card-header">
      <div class="card-title"><i class="bi bi-activity"></i> Recent Activity</div>
      <button class="btn-secondary" style="font-size:12px;padding:5px 10px">View All</button>
    </div>
    <div class="card-body" style="padding:4px 20px">
      <div class="activity-feed">
        ${[
          {icon:'bi bi-receipt',       bg:'#3b82f622',  color:'#3b82f6', title:'New invoice INV-2024-0096 created', sub:'Alpha Manufacturing Co. — SAR 11,750', time:'2m ago'},
          {icon:'bi bi-box-seam',      bg:'#f59e0b22',  color:'#f59e0b', title:'Low stock alert: Steel Pipe 3" x 6m', sub:'Only 18 units remaining (reorder: 30)', time:'15m ago'},
          {icon:'bi bi-person-plus',   bg:'#6366f122',  color:'#6366f1', title:'New employee added: Turki Al-Shehri', sub:'HR Department — HR Specialist', time:'1h ago'},
          {icon:'bi bi-cash-coin',     bg:'#10b98122',  color:'#10b981', title:'Payment received: PAY-0236', sub:'Eta Food Processing — SAR 22,300', time:'3h ago'},
          {icon:'bi bi-bank',          bg:'#06b6d422',  color:'#06b6d4', title:'Bank transfer completed', sub:'Al Rajhi → Riyad Bank — SAR 200,000', time:'5h ago'},
          {icon:'bi bi-exclamation-triangle',bg:'#ef444422',color:'#ef4444',title:'Overdue invoice: INV-2024-0091', sub:'Delta Chemicals Corp. — SAR 32,100', time:'1d ago'},
        ].map(a=>`
        <div class="activity-item">
          <div class="act-icon" style="background:${a.bg};color:${a.color}"><i class="${a.icon}"></i></div>
          <div class="act-body">
            <div class="act-title">${a.title}</div>
            <div class="act-sub">${a.sub}</div>
          </div>
          <div class="act-time">${a.time}</div>
        </div>`).join('')}
      </div>
    </div>
  </div>
  <div>
    <div class="card" style="margin-bottom:16px">
      <div class="card-header"><div class="card-title"><i class="bi bi-pie-chart-fill"></i> Dept. Expense Split</div></div>
      <div class="card-body">
        <div class="mini-chart-wrap">
          ${[
            {lbl:'Production',pct:42,color:'#3b82f6'},
            {lbl:'Logistics',pct:18,color:'#10b981'},
            {lbl:'Engineering',pct:15,color:'#6366f1'},
            {lbl:'HR & Admin',pct:14,color:'#f59e0b'},
            {lbl:'IT',pct:11,color:'#06b6d4'},
          ].map(r=>`
          <div class="mini-chart-row">
            <span class="mc-label">${r.lbl}</span>
            <div style="flex:2"><div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${r.pct}%;background:${r.color}"></div></div></div>
            <span class="mc-val" style="color:${r.color}">${r.pct}%</span>
          </div>`).join('')}
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><div class="card-title"><i class="bi bi-bell"></i> Alerts</div></div>
      <div class="card-body" style="padding:12px 16px">
        <div class="alert-card warning"><i class="bi bi-exclamation-triangle-fill"></i><div class="alert-body"><div class="alert-title">Low Stock Warning</div>3 products below reorder level</div></div>
        <div class="alert-card danger"><i class="bi bi-x-circle-fill"></i><div class="alert-body"><div class="alert-title">Overdue Invoices</div>2 invoices past due date</div></div>
        <div class="alert-card info"><i class="bi bi-info-circle-fill"></i><div class="alert-body"><div class="alert-title">Payroll Due</div>May salaries due in 3 days</div></div>
      </div>
    </div>
  </div>
</div>
`;

window['initCharts_dashboard'] = function() {
  // Revenue Chart
  const rCtx = document.getElementById('dash-revenue-chart')?.getContext('2d');
  if (rCtx) {
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    state.charts['dashRevenue'] = new Chart(rCtx, {
      type: 'bar',
      data: {
        labels: months,
        datasets: [
          { label: 'Revenue', data: [980,1050,1200,1100,1280,1400,1350,1500,1420,1600,1450,1700], backgroundColor: 'rgba(59,130,246,.7)', borderRadius: 5 },
          { label: 'Expenses', data: [640,700,780,720,840,900,860,950,890,1000,940,1100], backgroundColor: 'rgba(239,68,68,.4)', borderRadius: 5 },
        ]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#8896a8', font: { size: 11 } } } }, scales: { x: { ticks: { color: '#8896a8', font: { size: 10 } }, grid: { color: 'rgba(255,255,255,.05)' } }, y: { ticks: { color: '#8896a8', font: { size: 10 }, callback: v => 'SAR '+v+'K' }, grid: { color: 'rgba(255,255,255,.05)' } } } }
    });
  }
  // Pie Chart
  const pCtx = document.getElementById('dash-pie-chart')?.getContext('2d');
  if (pCtx) {
    state.charts['dashPie'] = new Chart(pCtx, {
      type: 'doughnut',
      data: {
        labels: ['Valves','Pumps','Motors','Electrical','Other'],
        datasets: [{ data: [32,25,18,15,10], backgroundColor: ['#3b82f6','#10b981','#6366f1','#f59e0b','#ef4444'], borderWidth: 0, hoverOffset: 8 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#8896a8', font: { size: 11 }, padding: 14 } } }, cutout: '66%' }
    });
  }
};

/* ── Sales: Customers ── */
PAGES['sales-customers'] = () => `
<div class="page-header">
  <div><div class="page-title">Customers</div><div class="page-subtitle">${DATA.customers.length} customers registered</div></div>
  <div class="page-actions">
    <button class="btn-secondary"><i class="bi bi-download"></i> Export</button>
    <button class="btn-primary"><i class="bi bi-plus"></i> New Customer</button>
  </div>
</div>
<div class="stats-grid" style="grid-template-columns:repeat(4,1fr)">
  ${[{l:'Total',v:DATA.customers.length,c:'#3b82f6'},{l:'Active',v:DATA.customers.filter(c=>c.status==='Active').length,c:'#10b981'},{l:'On Hold',v:DATA.customers.filter(c=>c.status==='On Hold').length,c:'#f59e0b'},{l:'Inactive',v:DATA.customers.filter(c=>c.status==='Inactive').length,c:'#8896a8'}].map(s=>`<div class="stat-card" style="--card-accent:${s.c}"><div class="stat-icon" style="background:${s.c}22;color:${s.c}"><i class="bi bi-people"></i></div><div class="stat-body"><div class="stat-value">${s.v}</div><div class="stat-label">${s.l} Customers</div></div></div>`).join('')}
</div>
<div class="card">
  <div class="card-header">
    <div class="card-title"><i class="bi bi-people"></i> Customer List</div>
    <div class="filter-bar">
      <div class="search-input-wrap"><i class="bi bi-search"></i><input type="text" placeholder="Search customers…" data-search-target="cust-table"></div>
      <select><option>All Status</option><option>Active</option><option>Inactive</option><option>On Hold</option></select>
    </div>
  </div>
  <div class="table-responsive">
    <table class="erp-table" id="cust-table">
      <thead><tr><th>ID</th><th>Customer Name</th><th>Phone</th><th>City</th><th>Balance</th><th>Orders</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${DATA.customers.map(c=>`<tr>
          <td class="mono">${c.id}</td>
          <td class="td-primary"><div style="display:flex;align-items:center;gap:9px"><div class="emp-avatar" style="background:${avatarColor(c.name)};font-size:11px">${c.name.charAt(0)}</div>${c.name}</div></td>
          <td>${c.phone}</td><td>${c.city}</td><td class="td-primary">${c.balance}</td><td>${c.orders}</td><td>${statusBadge(c.status)}</td>
          <td><div class="table-actions"><button class="btn-icon" data-tip="View"><i class="bi bi-eye"></i></button><button class="btn-icon" data-tip="Edit"><i class="bi bi-pencil"></i></button><button class="btn-icon danger" data-tip="Delete"><i class="bi bi-trash3"></i></button></div></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
  <div class="pagination-wrap"><span>Showing 1–${DATA.customers.length} of ${DATA.customers.length}</span><div class="pagination-btns"><button class="pg-btn"><i class="bi bi-chevron-left"></i></button><button class="pg-btn active">1</button><button class="pg-btn">2</button><button class="pg-btn"><i class="bi bi-chevron-right"></i></button></div></div>
</div>`;

/* ── Sales: Invoices ── */
PAGES['sales-invoices'] = () => `
<div class="page-header">
  <div><div class="page-title">Sales Invoices</div><div class="page-subtitle">${DATA.invoices.length} invoices this month</div></div>
  <div class="page-actions">
    <button class="btn-secondary"><i class="bi bi-printer"></i> Print</button>
    <button class="btn-secondary"><i class="bi bi-download"></i> Export</button>
    <button class="btn-primary"><i class="bi bi-plus"></i> New Invoice</button>
  </div>
</div>
<div class="stats-grid" style="grid-template-columns:repeat(4,1fr)">
  ${[
    {l:'Total',v:'SAR 121,700',c:'#3b82f6',i:'bi bi-receipt'},
    {l:'Paid',v:'SAR 63,200',c:'#10b981',i:'bi bi-check-circle'},
    {l:'Pending',v:'SAR 29,400',c:'#f59e0b',i:'bi bi-clock'},
    {l:'Overdue',v:'SAR 29,100',c:'#ef4444',i:'bi bi-x-circle'},
  ].map(s=>`<div class="stat-card" style="--card-accent:${s.c}"><div class="stat-icon" style="background:${s.c}22;color:${s.c}"><i class="${s.i}"></i></div><div class="stat-body"><div class="stat-value">${s.v}</div><div class="stat-label">${s.l}</div></div></div>`).join('')}
</div>
<div class="card">
  <div class="card-header">
    <div class="card-title"><i class="bi bi-receipt"></i> Invoice List</div>
    <div class="filter-bar">
      <div class="search-input-wrap"><i class="bi bi-search"></i><input type="text" placeholder="Search invoices…" data-search-target="inv-table"></div>
      <select><option>All Status</option><option>Paid</option><option>Pending</option><option>Overdue</option></select>
    </div>
  </div>
  <div class="table-responsive">
    <table class="erp-table" id="inv-table">
      <thead><tr><th>Invoice #</th><th>Customer</th><th>Date</th><th>Due Date</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${DATA.invoices.map(inv=>`<tr>
          <td class="mono td-primary">${inv.id}</td>
          <td>${inv.customer}</td><td>${inv.date}</td><td>${inv.due}</td>
          <td class="td-primary">${inv.amount}</td>
          <td>${statusBadge(inv.status)}</td>
          <td><div class="table-actions"><button class="btn-icon" data-tip="View"><i class="bi bi-eye"></i></button><button class="btn-icon" data-tip="Print"><i class="bi bi-printer"></i></button><button class="btn-icon danger" data-tip="Delete"><i class="bi bi-trash3"></i></button></div></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
  <div class="pagination-wrap"><span>Showing 1–${DATA.invoices.length} of ${DATA.invoices.length}</span><div class="pagination-btns"><button class="pg-btn"><i class="bi bi-chevron-left"></i></button><button class="pg-btn active">1</button><button class="pg-btn"><i class="bi bi-chevron-right"></i></button></div></div>
</div>`;

/* ── Sales: Quotations ── */
PAGES['sales-quotations'] = () => `
<div class="page-header">
  <div><div class="page-title">Quotations</div><div class="page-subtitle">${DATA.quotations.length} active quotations</div></div>
  <div class="page-actions"><button class="btn-primary"><i class="bi bi-plus"></i> New Quotation</button></div>
</div>
<div class="card">
  <div class="card-header">
    <div class="card-title"><i class="bi bi-file-earmark-text"></i> Quotation List</div>
    <div class="filter-bar"><div class="search-input-wrap"><i class="bi bi-search"></i><input type="text" placeholder="Search…" data-search-target="qt-table"></div></div>
  </div>
  <div class="table-responsive">
    <table class="erp-table" id="qt-table">
      <thead><tr><th>Quotation #</th><th>Customer</th><th>Date</th><th>Valid Until</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${DATA.quotations.map(q=>`<tr>
          <td class="mono td-primary">${q.id}</td><td>${q.customer}</td><td>${q.date}</td><td>${q.valid}</td>
          <td class="td-primary">${q.amount}</td><td>${statusBadge(q.status)}</td>
          <td><div class="table-actions"><button class="btn-icon" data-tip="View"><i class="bi bi-eye"></i></button><button class="btn-icon" data-tip="Convert to Invoice"><i class="bi bi-arrow-right-circle"></i></button><button class="btn-icon danger"><i class="bi bi-trash3"></i></button></div></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
</div>`;

/* ── Sales: Payments ── */
PAGES['sales-payments'] = () => `
<div class="page-header">
  <div><div class="page-title">Payments</div><div class="page-subtitle">Received payments log</div></div>
  <div class="page-actions"><button class="btn-primary"><i class="bi bi-plus"></i> Record Payment</button></div>
</div>
<div class="card">
  <div class="card-header">
    <div class="card-title"><i class="bi bi-credit-card"></i> Payment History</div>
    <div class="filter-bar"><div class="search-input-wrap"><i class="bi bi-search"></i><input type="text" placeholder="Search payments…" data-search-target="pay-table"></div><select><option>All Methods</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option></select></div>
  </div>
  <div class="table-responsive">
    <table class="erp-table" id="pay-table">
      <thead><tr><th>Payment #</th><th>Invoice</th><th>Customer</th><th>Date</th><th>Amount</th><th>Method</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${DATA.payments.map(p=>`<tr>
          <td class="mono td-primary">${p.id}</td><td class="mono">${p.invoice}</td><td>${p.customer}</td><td>${p.date}</td>
          <td class="td-primary">${p.amount}</td><td>${p.method}</td><td>${statusBadge(p.status)}</td>
          <td><div class="table-actions"><button class="btn-icon"><i class="bi bi-eye"></i></button><button class="btn-icon"><i class="bi bi-printer"></i></button></div></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
</div>`;

/* ── Sales: Returns ── */
PAGES['sales-returns'] = () => `
<div class="page-header">
  <div><div class="page-title">Sales Returns</div><div class="page-subtitle">Return & refund management</div></div>
  <div class="page-actions"><button class="btn-primary"><i class="bi bi-plus"></i> New Return</button></div>
</div>
<div class="alert-card warning" style="margin-bottom:16px"><i class="bi bi-info-circle-fill"></i><div class="alert-body"><div class="alert-title">3 pending returns</div>awaiting approval from management</div></div>
<div class="card">
  <div class="card-header"><div class="card-title"><i class="bi bi-arrow-return-left"></i> Returns List</div></div>
  <div class="table-responsive">
    <table class="erp-table">
      <thead><tr><th>Return #</th><th>Original Invoice</th><th>Customer</th><th>Date</th><th>Items</th><th>Amount</th><th>Reason</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td class="mono">RET-001</td><td class="mono">INV-2024-0082</td><td>Beta Steel Industries</td><td>2024-05-15</td><td>2</td><td>SAR 3,600</td><td>Defective goods</td><td>${statusBadge('Pending')}</td></tr>
        <tr><td class="mono">RET-002</td><td class="mono">INV-2024-0071</td><td>Alpha Manufacturing Co.</td><td>2024-05-10</td><td>1</td><td>SAR 1,850</td><td>Wrong specs</td><td>${statusBadge('Accepted')}</td></tr>
        <tr><td class="mono">RET-003</td><td class="mono">INV-2024-0068</td><td>Gamma Plastics Ltd.</td><td>2024-05-08</td><td>5</td><td>SAR 4,200</td><td>Damaged in transit</td><td>${statusBadge('Paid')}</td></tr>
      </tbody>
    </table>
  </div>
</div>`;

/* ── Sales: Reports ── */
PAGES['sales-reports'] = () => `
<div class="page-header">
  <div><div class="page-title">Sales Reports</div><div class="page-subtitle">Analytics & performance metrics</div></div>
  <div class="page-actions"><button class="btn-secondary"><i class="bi bi-download"></i> Export PDF</button></div>
</div>
<div class="charts-grid">
  <div class="chart-card"><div class="card-header"><div class="card-title"><i class="bi bi-graph-up"></i> Sales Trend (2024)</div></div><div class="chart-body"><canvas id="sales-trend-chart" height="240"></canvas></div></div>
  <div class="chart-card"><div class="card-header"><div class="card-title"><i class="bi bi-bar-chart"></i> Top Customers</div></div><div class="chart-body"><canvas id="top-cust-chart" height="240"></canvas></div></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title"><i class="bi bi-table"></i> Monthly Summary</div></div>
  <div class="table-responsive">
    <table class="erp-table">
      <thead><tr><th>Month</th><th>Invoices</th><th>Revenue</th><th>Collections</th><th>Outstanding</th><th>Growth</th></tr></thead>
      <tbody>
        ${[['January',42,'SAR 980K','SAR 900K','SAR 80K','+8.2%'],['February',38,'SAR 1.05M','SAR 980K','SAR 70K','+7.1%'],['March',51,'SAR 1.2M','SAR 1.12M','SAR 80K','+14.3%'],['April',47,'SAR 1.1M','SAR 1.08M','SAR 20K','-8.3%'],['May',55,'SAR 1.28M','SAR 1.2M','SAR 80K','+16.4%']].map(r=>`
        <tr><td class="td-primary">${r[0]}</td><td>${r[1]}</td><td class="td-primary">${r[2]}</td><td>${r[3]}</td><td style="color:var(--accent-warn)">${r[4]}</td><td style="color:${r[5].startsWith('+')?'var(--accent-success)':'var(--accent-danger)'}">${r[5]}</td></tr>`).join('')}
      </tbody>
    </table>
  </div>
</div>`;

window['initCharts_sales-reports'] = function() {
  const tCtx = document.getElementById('sales-trend-chart')?.getContext('2d');
  if (tCtx) state.charts['salesTrend'] = new Chart(tCtx, { type:'line', data:{ labels:['Jan','Feb','Mar','Apr','May'], datasets:[{label:'Revenue (SAR K)',data:[980,1050,1200,1100,1280],borderColor:'#3b82f6',backgroundColor:'rgba(59,130,246,.1)',fill:true,tension:.4,pointRadius:4,pointBackgroundColor:'#3b82f6'}]}, options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:'#8896a8',font:{size:11}}}},scales:{x:{ticks:{color:'#8896a8'},grid:{color:'rgba(255,255,255,.05)'}},y:{ticks:{color:'#8896a8',callback:v=>v+'K'},grid:{color:'rgba(255,255,255,.05)'}}}}});
  const cCtx = document.getElementById('top-cust-chart')?.getContext('2d');
  if (cCtx) state.charts['topCust'] = new Chart(cCtx, { type:'bar', data:{ labels:['Alpha Mfg.','Delta Chem.','Eta Food','Zeta Textile','Beta Steel'], datasets:[{label:'Revenue',data:[420,380,280,230,180],backgroundColor:['#3b82f6','#10b981','#6366f1','#f59e0b','#ef4444'],borderRadius:6}]}, options:{responsive:true,maintainAspectRatio:false,indexAxis:'y',plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#8896a8'},grid:{color:'rgba(255,255,255,.05)'}},y:{ticks:{color:'#8896a8'},grid:{display:false}}}}});
};

/* ── Purchases: Suppliers ── */
PAGES['purchases-suppliers'] = () => `
<div class="page-header">
  <div><div class="page-title">Suppliers</div><div class="page-subtitle">${DATA.suppliers.length} suppliers registered</div></div>
  <div class="page-actions"><button class="btn-primary"><i class="bi bi-plus"></i> New Supplier</button></div>
</div>
<div class="card">
  <div class="card-header">
    <div class="card-title"><i class="bi bi-building"></i> Supplier List</div>
    <div class="filter-bar"><div class="search-input-wrap"><i class="bi bi-search"></i><input type="text" placeholder="Search suppliers…" data-search-target="sup-table"></div></div>
  </div>
  <div class="table-responsive">
    <table class="erp-table" id="sup-table">
      <thead><tr><th>ID</th><th>Supplier</th><th>Contact</th><th>Phone</th><th>City</th><th>Terms</th><th>Balance</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${DATA.suppliers.map(s=>`<tr>
          <td class="mono">${s.id}</td>
          <td class="td-primary">${s.name}</td><td>${s.contact}</td><td>${s.phone}</td><td>${s.city}</td><td>${s.terms}</td>
          <td class="td-primary">${s.balance}</td><td>${statusBadge(s.status)}</td>
          <td><div class="table-actions"><button class="btn-icon"><i class="bi bi-eye"></i></button><button class="btn-icon"><i class="bi bi-pencil"></i></button><button class="btn-icon danger"><i class="bi bi-trash3"></i></button></div></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
</div>`;

/* ── Purchases: Orders ── */
PAGES['purchases-orders'] = () => `
<div class="page-header">
  <div><div class="page-title">Purchase Orders</div><div class="page-subtitle">Manage supplier orders</div></div>
  <div class="page-actions"><button class="btn-primary"><i class="bi bi-plus"></i> New PO</button></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title"><i class="bi bi-file-earmark-check"></i> Purchase Orders</div></div>
  <div class="table-responsive">
    <table class="erp-table">
      <thead><tr><th>PO #</th><th>Supplier</th><th>Date</th><th>Expected</th><th>Items</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        <tr><td class="mono">PO-2024-0055</td><td>Steel World Co.</td><td>2024-05-10</td><td>2024-05-20</td><td>3</td><td>SAR 84,000</td><td>${statusBadge('Confirmed')}</td><td><div class="table-actions"><button class="btn-icon"><i class="bi bi-eye"></i></button></div></td></tr>
        <tr><td class="mono">PO-2024-0056</td><td>ElectroPro KSA</td><td>2024-05-12</td><td>2024-05-25</td><td>5</td><td>SAR 42,600</td><td>${statusBadge('Pending')}</td><td><div class="table-actions"><button class="btn-icon"><i class="bi bi-eye"></i></button></div></td></tr>
        <tr><td class="mono">PO-2024-0057</td><td>Al-Khalid Metals</td><td>2024-05-14</td><td>2024-05-28</td><td>2</td><td>SAR 31,000</td><td>${statusBadge('Draft')}</td><td><div class="table-actions"><button class="btn-icon"><i class="bi bi-eye"></i></button></div></td></tr>
        <tr><td class="mono">PO-2024-0058</td><td>RubberTech Arabia</td><td>2024-05-15</td><td>2024-06-01</td><td>8</td><td>SAR 14,400</td><td>${statusBadge('Confirmed')}</td><td><div class="table-actions"><button class="btn-icon"><i class="bi bi-eye"></i></button></div></td></tr>
      </tbody>
    </table>
  </div>
</div>`;

/* ── Inventory: Products ── */
PAGES['inventory-products'] = () => `
<div class="page-header">
  <div><div class="page-title">Products</div><div class="page-subtitle">${DATA.products.length} products in catalog</div></div>
  <div class="page-actions">
    <button class="btn-secondary"><i class="bi bi-upc-scan"></i> Scan Barcode</button>
    <button class="btn-primary"><i class="bi bi-plus"></i> Add Product</button>
  </div>
</div>
<div class="stats-grid" style="grid-template-columns:repeat(4,1fr)">
  ${[
    {l:'Total Products',v:DATA.products.length,c:'#3b82f6'},
    {l:'In Stock',v:DATA.products.filter(p=>p.status==='In Stock').length,c:'#10b981'},
    {l:'Low Stock',v:DATA.products.filter(p=>p.status==='Low Stock').length,c:'#f59e0b'},
    {l:'Out of Stock',v:DATA.products.filter(p=>p.status==='Out of Stock').length,c:'#ef4444'},
  ].map(s=>`<div class="stat-card" style="--card-accent:${s.c}"><div class="stat-icon" style="background:${s.c}22;color:${s.c}"><i class="bi bi-box-seam"></i></div><div class="stat-body"><div class="stat-value">${s.v}</div><div class="stat-label">${s.l}</div></div></div>`).join('')}
</div>
<div class="card">
  <div class="card-header">
    <div class="card-title"><i class="bi bi-box-seam"></i> Product Catalog</div>
    <div class="filter-bar">
      <div class="search-input-wrap"><i class="bi bi-search"></i><input type="text" placeholder="Search products…" data-search-target="prod-table"></div>
      <select><option>All Categories</option><option>Valves</option><option>Pumps</option><option>Motors</option><option>Electrical</option></select>
      <select><option>All Status</option><option>In Stock</option><option>Low Stock</option><option>Out of Stock</option></select>
    </div>
  </div>
  <div class="table-responsive">
    <table class="erp-table" id="prod-table">
      <thead><tr><th>SKU</th><th>Product Name</th><th>Category</th><th>Quantity</th><th>Reorder Lvl</th><th>Unit Price</th><th>Stock Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${DATA.products.map(p=>`<tr class="${p.status==='Low Stock'||p.status==='Out of Stock'?'low-stock':''}">
          <td class="mono">${p.sku}</td><td class="td-primary">${p.name}</td><td>${p.cat}</td>
          <td class="td-primary">${p.qty}</td><td>${p.reorder}</td><td>${p.price}</td>
          <td>${statusBadge(p.status)}</td>
          <td><div class="table-actions"><button class="btn-icon" data-tip="View"><i class="bi bi-eye"></i></button><button class="btn-icon" data-tip="Edit"><i class="bi bi-pencil"></i></button><button class="btn-icon danger"><i class="bi bi-trash3"></i></button></div></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
  <div class="pagination-wrap"><span>Showing 1–${DATA.products.length} of ${DATA.products.length}</span><div class="pagination-btns"><button class="pg-btn"><i class="bi bi-chevron-left"></i></button><button class="pg-btn active">1</button><button class="pg-btn"><i class="bi bi-chevron-right"></i></button></div></div>
</div>`;

/* ── Inventory: Raw Materials ── */
PAGES['inventory-materials'] = () => `
<div class="page-header">
  <div><div class="page-title">Raw Materials</div><div class="page-subtitle">${DATA.materials.length} materials in stock</div></div>
  <div class="page-actions"><button class="btn-primary"><i class="bi bi-plus"></i> Add Material</button></div>
</div>
<div class="card">
  <div class="card-header">
    <div class="card-title"><i class="bi bi-layers"></i> Raw Materials Inventory</div>
    <div class="filter-bar"><div class="search-input-wrap"><i class="bi bi-search"></i><input type="text" placeholder="Search materials…" data-search-target="rm-table"></div></div>
  </div>
  <div class="table-responsive">
    <table class="erp-table" id="rm-table">
      <thead><tr><th>Code</th><th>Material Name</th><th>Unit</th><th>Qty on Hand</th><th>Reorder Level</th><th>Supplier</th><th>Unit Cost</th><th>Stock Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${DATA.materials.map(m=>{
          const s = m.qty <= m.reorder ? (m.qty===0?'Out of Stock':'Low Stock') : 'In Stock';
          return `<tr class="${s!=='In Stock'?'low-stock':''}">
            <td class="mono">${m.code}</td><td class="td-primary">${m.name}</td><td>${m.unit}</td>
            <td class="td-primary">${m.qty.toLocaleString()}</td><td>${m.reorder}</td><td>${m.supplier}</td><td>${m.cost}</td>
            <td>${statusBadge(s)}</td>
            <td><div class="table-actions"><button class="btn-icon"><i class="bi bi-eye"></i></button><button class="btn-icon"><i class="bi bi-pencil"></i></button></div></td>
          </tr>`;
        }).join('')}
      </tbody>
    </table>
  </div>
</div>`;

/* ── Inventory: Stock Levels ── */
PAGES['inventory-stock'] = () => `
<div class="page-header">
  <div><div class="page-title">Stock Levels</div><div class="page-subtitle">Real-time stock monitoring</div></div>
  <div class="page-actions"><button class="btn-secondary"><i class="bi bi-arrow-clockwise"></i> Refresh</button></div>
</div>
<div class="chart-card" style="margin-bottom:20px"><div class="card-header"><div class="card-title"><i class="bi bi-bar-chart-steps"></i> Stock by Category</div></div><div class="chart-body"><canvas id="stock-chart" height="220"></canvas></div></div>
<div class="card">
  <div class="card-header"><div class="card-title"><i class="bi bi-table"></i> Stock Summary by Category</div></div>
  <div class="table-responsive">
    <table class="erp-table">
      <thead><tr><th>Category</th><th>Items</th><th>Total Units</th><th>Total Value</th><th>Fill Rate</th></tr></thead>
      <tbody>
        ${[['Valves',4,720,'SAR 302,400',95],['Pumps',3,42,'SAR 134,400',42],['Motors',2,74,'SAR 136,900',74],['Electrical',3,61,'SAR 128,280',61],['Conveyor',1,8,'SAR 36,000',32],['Filters',2,400,'SAR 22,000',100],['HVAC',1,130,'SAR 98,800',100]].map(r=>`
        <tr><td class="td-primary">${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="td-primary">${r[3]}</td>
        <td><div style="display:flex;align-items:center;gap:8px"><div style="flex:1;max-width:120px" class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${r[4]}%;background:${r[4]<50?'#ef4444':r[4]<75?'#f59e0b':'#10b981'}"></div></div><span style="font-size:12px">${r[4]}%</span></div></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
</div>`;

window['initCharts_inventory-stock'] = function() {
  const ctx = document.getElementById('stock-chart')?.getContext('2d');
  if (ctx) state.charts['stockChart'] = new Chart(ctx, { type:'bar', data:{ labels:['Valves','Pumps','Motors','Electrical','Conveyor','Filters','HVAC'], datasets:[{label:'Units in Stock',data:[720,42,74,61,8,400,130],backgroundColor:['#3b82f6','#ef4444','#10b981','#f59e0b','#ef4444','#10b981','#3b82f6'],borderRadius:5}]}, options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#8896a8'},grid:{color:'rgba(255,255,255,.05)'}},y:{ticks:{color:'#8896a8'},grid:{color:'rgba(255,255,255,.05)'}}}}});
};

/* ── Inventory: Low Stock Alerts ── */
PAGES['inventory-lowstock'] = () => `
<div class="page-header">
  <div><div class="page-title">Low Stock Alerts</div><div class="page-subtitle">Items requiring immediate attention</div></div>
  <div class="page-actions"><button class="btn-primary"><i class="bi bi-cart-plus"></i> Create PO for All</button></div>
</div>
<div class="alert-card danger" style="margin-bottom:16px"><i class="bi bi-exclamation-triangle-fill"></i><div class="alert-body"><div class="alert-title">Critical Alert</div>3 items are at or below reorder level. Create purchase orders immediately to avoid production stoppage.</div></div>
<div class="card">
  <div class="card-header"><div class="card-title"><i class="bi bi-exclamation-triangle"></i> Low / Out of Stock Items</div></div>
  <div class="table-responsive">
    <table class="erp-table">
      <thead><tr><th>SKU</th><th>Product</th><th>Current Qty</th><th>Reorder Level</th><th>Shortage</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${DATA.products.filter(p=>p.status!=='In Stock').map(p=>`<tr class="low-stock">
          <td class="mono">${p.sku}</td><td class="td-primary">${p.name}</td>
          <td style="color:${p.qty===0?'var(--accent-danger)':'var(--accent-warn)'};font-weight:700">${p.qty}</td>
          <td>${p.reorder}</td>
          <td style="color:var(--accent-danger)">${Math.max(0,p.reorder-p.qty)} units</td>
          <td>${statusBadge(p.status)}</td>
          <td><button class="btn-primary" style="font-size:11px;padding:5px 10px"><i class="bi bi-cart-plus"></i> Order Now</button></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
</div>`;

/* ── Inventory: Movements ── */
PAGES['inventory-movements'] = () => `
<div class="page-header">
  <div><div class="page-title">Inventory Movements</div><div class="page-subtitle">All stock in/out transactions</div></div>
  <div class="page-actions"><button class="btn-primary"><i class="bi bi-plus"></i> New Movement</button></div>
</div>
<div class="card">
  <div class="card-header">
    <div class="card-title"><i class="bi bi-arrow-left-right"></i> Movement Log</div>
    <div class="filter-bar"><div class="search-input-wrap"><i class="bi bi-search"></i><input type="text" placeholder="Search…" data-search-target="mov-table"></div><select><option>All Types</option><option>In</option><option>Out</option><option>Transfer</option></select></div>
  </div>
  <div class="table-responsive">
    <table class="erp-table" id="mov-table">
      <thead><tr><th>Ref #</th><th>Product</th><th>Date</th><th>Type</th><th>Qty</th><th>From</th><th>To</th><th>Notes</th></tr></thead>
      <tbody>
        <tr><td class="mono">MOV-881</td><td>Industrial Valve A200</td><td>2024-05-20</td><td><span class="badge badge-success">IN</span></td><td>+50</td><td>Supplier</td><td>Main Warehouse</td><td>PO-2024-0055</td></tr>
        <tr><td class="mono">MOV-882</td><td>Electric Motor 5HP</td><td>2024-05-20</td><td><span class="badge badge-danger">OUT</span></td><td>-5</td><td>Main Warehouse</td><td>Production Line A</td><td>WO-221</td></tr>
        <tr><td class="mono">MOV-883</td><td>Steel Pipe 3" x 6m</td><td>2024-05-19</td><td><span class="badge badge-info">TRANSFER</span></td><td>10</td><td>Store B</td><td>Store A</td><td>Internal transfer</td></tr>
        <tr><td class="mono">MOV-884</td><td>Circuit Breaker 40A</td><td>2024-05-19</td><td><span class="badge badge-danger">OUT</span></td><td>-4</td><td>Main Warehouse</td><td>Maintenance Dept.</td><td>MR-055</td></tr>
        <tr><td class="mono">MOV-885</td><td>Cooling Tower Fan</td><td>2024-05-18</td><td><span class="badge badge-success">IN</span></td><td>+20</td><td>Supplier</td><td>Main Warehouse</td><td>PO-2024-0052</td></tr>
      </tbody>
    </table>
  </div>
</div>`;

/* ── HR: Employees ── */
PAGES['hr-employees'] = () => `
<div class="page-header">
  <div><div class="page-title">Employees</div><div class="page-subtitle">${DATA.employees.length} employees</div></div>
  <div class="page-actions">
    <button class="btn-secondary"><i class="bi bi-download"></i> Export</button>
    <button class="btn-primary"><i class="bi bi-person-plus"></i> Add Employee</button>
  </div>
</div>
<div class="stats-grid" style="grid-template-columns:repeat(4,1fr)">
  ${[{l:'Total',v:DATA.employees.length,c:'#3b82f6'},{l:'Active',v:DATA.employees.filter(e=>e.status==='Active').length,c:'#10b981'},{l:'On Leave',v:DATA.employees.filter(e=>e.status==='On Leave').length,c:'#f59e0b'},{l:'Terminated',v:DATA.employees.filter(e=>e.status==='Terminated').length,c:'#ef4444'}].map(s=>`<div class="stat-card" style="--card-accent:${s.c}"><div class="stat-icon" style="background:${s.c}22;color:${s.c}"><i class="bi bi-people"></i></div><div class="stat-body"><div class="stat-value">${s.v}</div><div class="stat-label">${s.l}</div></div></div>`).join('')}
</div>
<div class="card">
  <div class="card-header">
    <div class="card-title"><i class="bi bi-people-fill"></i> Employee Directory</div>
    <div class="filter-bar"><div class="search-input-wrap"><i class="bi bi-search"></i><input type="text" placeholder="Search employees…" data-search-target="emp-table"></div><select><option>All Departments</option><option>Production</option><option>Engineering</option><option>HR</option><option>Finance</option></select></div>
  </div>
  <div class="table-responsive">
    <table class="erp-table" id="emp-table">
      <thead><tr><th>ID</th><th>Name</th><th>Department</th><th>Position</th><th>Join Date</th><th>Salary</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${DATA.employees.map(e=>`<tr>
          <td class="mono">${e.id}</td>
          <td class="td-primary"><div style="display:flex;align-items:center;gap:9px"><div class="emp-avatar" style="background:${avatarColor(e.name)}">${e.name.split(' ').map(n=>n[0]).slice(0,2).join('')}</div>${e.name}</div></td>
          <td>${e.dept}</td><td>${e.pos}</td><td>${e.join}</td><td class="td-primary">${e.salary}</td>
          <td>${statusBadge(e.status)}</td>
          <td><div class="table-actions"><button class="btn-icon"><i class="bi bi-eye"></i></button><button class="btn-icon"><i class="bi bi-pencil"></i></button><button class="btn-icon danger"><i class="bi bi-trash3"></i></button></div></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
</div>`;

/* ── HR: Attendance ── */
PAGES['hr-attendance'] = () => `
<div class="page-header">
  <div><div class="page-title">Attendance</div><div class="page-subtitle">Daily attendance log — May 20, 2024</div></div>
  <div class="page-actions"><button class="btn-secondary"><i class="bi bi-calendar3"></i> Change Date</button><button class="btn-primary"><i class="bi bi-plus"></i> Manual Entry</button></div>
</div>
<div class="stats-grid" style="grid-template-columns:repeat(4,1fr)">
  ${[{l:'Present',v:5,c:'#10b981'},{l:'Absent',v:1,c:'#ef4444'},{l:'Late',v:1,c:'#f59e0b'},{l:'On Leave',v:1,c:'#3b82f6'}].map(s=>`<div class="stat-card" style="--card-accent:${s.c}"><div class="stat-icon" style="background:${s.c}22;color:${s.c}"><i class="bi bi-clock"></i></div><div class="stat-body"><div class="stat-value">${s.v}</div><div class="stat-label">${s.l}</div></div></div>`).join('')}
</div>
<div class="card">
  <div class="card-header"><div class="card-title"><i class="bi bi-clock-history"></i> Today's Attendance</div></div>
  <div class="table-responsive">
    <table class="erp-table">
      <thead><tr><th>Employee</th><th>Date</th><th>Check In</th><th>Check Out</th><th>Hours</th><th>Status</th></tr></thead>
      <tbody>
        ${DATA.attendance.map(a=>`<tr>
          <td class="td-primary">${a.emp}</td><td>${a.date}</td>
          <td class="mono">${a.check_in}</td><td class="mono">${a.check_out}</td>
          <td class="mono">${a.hours}</td><td>${statusBadge(a.status)}</td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
</div>`;

/* ── HR: Salaries ── */
PAGES['hr-salaries'] = () => `
<div class="page-header">
  <div><div class="page-title">Salaries</div><div class="page-subtitle">May 2024 Payroll</div></div>
  <div class="page-actions"><button class="btn-secondary"><i class="bi bi-printer"></i> Print Payslips</button><button class="btn-primary"><i class="bi bi-send"></i> Process All</button></div>
</div>
<div class="stats-grid" style="grid-template-columns:repeat(3,1fr)">
  <div class="stat-card" style="--card-accent:#3b82f6"><div class="stat-icon" style="background:#3b82f622;color:#3b82f6"><i class="bi bi-wallet2"></i></div><div class="stat-body"><div class="stat-value">SAR 63,750</div><div class="stat-label">Total Gross Payroll</div></div></div>
  <div class="stat-card" style="--card-accent:#10b981"><div class="stat-icon" style="background:#10b98122;color:#10b981"><i class="bi bi-check-circle"></i></div><div class="stat-body"><div class="stat-value">4 / 6</div><div class="stat-label">Salaries Processed</div></div></div>
  <div class="stat-card" style="--card-accent:#f59e0b"><div class="stat-icon" style="background:#f59e0b22;color:#f59e0b"><i class="bi bi-clock"></i></div><div class="stat-body"><div class="stat-value">SAR 21,200</div><div class="stat-label">Pending Amount</div></div></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title"><i class="bi bi-wallet2"></i> Payroll Sheet — May 2024</div></div>
  <div class="table-responsive">
    <table class="erp-table">
      <thead><tr><th>Employee</th><th>Basic</th><th>Allowances</th><th>Deductions</th><th>Bonus</th><th>Net Salary</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        ${DATA.salaries.map(s=>`<tr>
          <td class="td-primary">${s.emp}</td>
          <td>${s.basic}</td><td style="color:var(--accent-success)">${s.allowance}</td>
          <td style="color:var(--accent-danger)">${s.deduct}</td><td style="color:var(--accent-2)">${s.bonus}</td>
          <td class="td-primary" style="font-family:'JetBrains Mono',monospace">${s.net}</td>
          <td>${statusBadge(s.status)}</td>
          <td><button class="btn-success" style="font-size:11px"><i class="bi bi-send"></i> Pay</button></td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
</div>`;

/* ── HR: Leaves ── */
PAGES['hr-leaves'] = () => `
<div class="page-header">
  <div><div class="page-title">Leave Management</div><div class="page-subtitle">Employee leave requests</div></div>
  <div class="page-actions"><button class="btn-primary"><i class="bi bi-plus"></i> New Leave Request</button></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title"><i class="bi bi-calendar-x"></i> Leave Requests</div></div>
  <div class="table-responsive">
    <table class="erp-table">
      <thead><tr><th>Employee</th><th>Type</th><th>From</th><th>To</th><th>Days</th><th>Reason</th><th>Status</th><th>Actions</th></tr></thead>
      <tbody>
        <tr><td class="td-primary">Faisal Al-Ghamdi</td><td>Annual</td><td>2024-05-20</td><td>2024-05-27</td><td>7</td><td>Family vacation</td><td>${statusBadge('Accepted')}</td><td><div class="table-actions"><button class="btn-icon"><i class="bi bi-check-lg"></i></button><button class="btn-icon danger"><i class="bi bi-x-lg"></i></button></div></td></tr>
        <tr><td class="td-primary">Ibrahim Al-Mutairi</td><td>Sick</td><td>2024-05-22</td><td>2024-05-23</td><td>2</td><td>Medical certificate</td><td>${statusBadge('Pending')}</td><td><div class="table-actions"><button class="btn-icon"><i class="bi bi-check-lg"></i></button><button class="btn-icon danger"><i class="bi bi-x-lg"></i></button></div></td></tr>
        <tr><td class="td-primary">Turki Al-Shehri</td><td>Emergency</td><td>2024-05-24</td><td>2024-05-24</td><td>1</td><td>Personal matter</td><td>${statusBadge('Pending')}</td><td><div class="table-actions"><button class="btn-icon"><i class="bi bi-check-lg"></i></button><button class="btn-icon danger"><i class="bi bi-x-lg"></i></button></div></td></tr>
      </tbody>
    </table>
  </div>
</div>`;

/* ── Banks: Accounts ── */
PAGES['banks-accounts'] = () => `
<div class="page-header">
  <div><div class="page-title">Bank Accounts</div><div class="page-subtitle">${DATA.bankAccounts.length} accounts linked</div></div>
  <div class="page-actions"><button class="btn-primary"><i class="bi bi-plus"></i> Add Account</button></div>
</div>
<div class="two-col" style="margin-bottom:20px">
  ${DATA.bankAccounts.map(a=>`
  <div class="stat-card" style="--card-accent:#3b82f6;flex-direction:column;gap:12px">
    <div style="display:flex;justify-content:space-between;align-items:center;width:100%">
      <div style="font-size:16px;font-weight:700;font-family:'Syne',sans-serif">${a.bank}</div>
      ${statusBadge(a.status)}
    </div>
    <div class="mono" style="font-size:13px;color:var(--text-muted)">${a.account}</div>
    <div style="display:flex;justify-content:space-between;align-items:flex-end">
      <div><div style="font-size:11px;color:var(--text-muted);margin-bottom:3px">${a.type} · ${a.currency}</div><div style="font-size:20px;font-weight:700;color:var(--accent)">${a.balance}</div></div>
      <div class="table-actions"><button class="btn-icon"><i class="bi bi-eye"></i></button><button class="btn-icon"><i class="bi bi-pencil"></i></button></div>
    </div>
  </div>`).join('')}
</div>`;

/* ── Banks: Transactions ── */
PAGES['banks-transactions'] = () => `
<div class="page-header">
  <div><div class="page-title">Bank Transactions</div><div class="page-subtitle">All bank movements</div></div>
  <div class="page-actions"><button class="btn-primary"><i class="bi bi-plus"></i> New Transaction</button></div>
</div>
<div class="card">
  <div class="card-header">
    <div class="card-title"><i class="bi bi-arrow-down-up"></i> Transaction History</div>
    <div class="filter-bar"><div class="search-input-wrap"><i class="bi bi-search"></i><input type="text" placeholder="Search…" data-search-target="tx-table"></div><select><option>All Accounts</option><option>Al Rajhi</option><option>Riyad Bank</option><option>SNB</option></select></div>
  </div>
  <div class="table-responsive">
    <table class="erp-table" id="tx-table">
      <thead><tr><th>Ref #</th><th>Account</th><th>Date</th><th>Description</th><th>Type</th><th>Amount</th><th>Balance</th></tr></thead>
      <tbody>
        ${DATA.bankTx.map(t=>`<tr>
          <td class="mono">${t.id}</td><td>${t.account}</td><td>${t.date}</td><td class="td-primary">${t.desc}</td>
          <td>${statusBadge(t.type)}</td>
          <td style="color:${t.type==='Credit'?'var(--accent-success)':'var(--accent-danger)'};font-family:'JetBrains Mono',monospace">${t.amount}</td>
          <td class="mono">${t.balance}</td>
        </tr>`).join('')}
      </tbody>
    </table>
  </div>
</div>`;

/* ── Treasury: Cash Boxes ── */
PAGES['treasury-cashboxes'] = () => `
<div class="page-header">
  <div><div class="page-title">Cash Boxes</div><div class="page-subtitle">Cash management overview</div></div>
  <div class="page-actions"><button class="btn-primary"><i class="bi bi-plus"></i> New Cash Box</button></div>
</div>
<div class="three-col" style="margin-bottom:20px">
  ${DATA.cashBoxes.map(cb=>`
  <div class="stat-card" style="--card-accent:${cb.status==='Open'?'#10b981':'#8896a8'};flex-direction:column;gap:12px">
    <div style="display:flex;justify-content:space-between;align-items:center;width:100%">
      <div style="font-family:'Syne',sans-serif;font-weight:700">${cb.name}</div>
      ${statusBadge(cb.status)}
    </div>
    <div style="font-size:12px;color:var(--text-muted)">Responsible: ${cb.responsible}</div>
    <div><div style="font-size:11px;color:var(--text-muted)">Opening Balance</div><div style="font-size:13px;color:var(--text-secondary)">${cb.opening}</div></div>
    <div><div style="font-size:11px;color:var(--text-muted)">Current Balance</div><div style="font-size:22px;font-weight:700;color:var(--accent-success)">${cb.balance}</div></div>
    <div class="table-actions" style="justify-content:flex-end"><button class="btn-icon"><i class="bi bi-eye"></i></button><button class="btn-icon"><i class="bi bi-pencil"></i></button></div>
  </div>`).join('')}
</div>
<div class="card">
  <div class="card-header"><div class="card-title"><i class="bi bi-clock-history"></i> Recent Cash Transactions</div></div>
  <div class="table-responsive">
    <table class="erp-table">
      <thead><tr><th>Ref</th><th>Cash Box</th><th>Date</th><th>Type</th><th>Amount</th><th>Notes</th></tr></thead>
      <tbody>
        <tr><td class="mono">CT-501</td><td>Main Cashier</td><td>2024-05-20</td><td><span class="badge badge-success">Deposit</span></td><td style="color:var(--accent-success)">+SAR 15,000</td><td>Daily sales collection</td></tr>
        <tr><td class="mono">CT-502</td><td>Factory Gate</td><td>2024-05-20</td><td><span class="badge badge-danger">Withdrawal</span></td><td style="color:var(--accent-danger)">-SAR 2,150</td><td>Petty expenses</td></tr>
        <tr><td class="mono">CT-503</td><td>Main Cashier</td><td>2024-05-19</td><td><span class="badge badge-info">Transfer</span></td><td style="color:var(--accent)">SAR 50,000</td><td>Transfer to Al Rajhi Bank</td></tr>
      </tbody>
    </table>
  </div>
</div>`;

/* ── Reports: Financial ── */
PAGES['reports-financial'] = () => `
<div class="page-header">
  <div><div class="page-title">Financial Reports</div><div class="page-subtitle">YTD Financial Summary</div></div>
  <div class="page-actions"><button class="btn-secondary"><i class="bi bi-download"></i> Export PDF</button></div>
</div>
<div class="charts-grid">
  <div class="chart-card"><div class="card-header"><div class="card-title"><i class="bi bi-graph-up"></i> P&L Overview 2024</div></div><div class="chart-body"><canvas id="pl-chart" height="240"></canvas></div></div>
  <div class="chart-card"><div class="card-header"><div class="card-title"><i class="bi bi-pie-chart"></i> Cost Distribution</div></div><div class="chart-body" style="padding:20px"><canvas id="cost-chart" height="240"></canvas></div></div>
</div>
<div class="card">
  <div class="card-header"><div class="card-title"><i class="bi bi-table"></i> Income Statement — May 2024</div></div>
  <div class="card-body">
    ${[['Revenue','SAR 1,280,000','#10b981'],['Cost of Goods Sold','SAR -840,000','#ef4444'],['Gross Profit','SAR 440,000','#3b82f6'],['Operating Expenses','SAR -185,000','#ef4444'],['EBITDA','SAR 255,000','#10b981'],['Depreciation','SAR -22,000','#f59e0b'],['Net Profit','SAR 233,000','#3b82f6']].map(r=>`
    <div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--border)">
      <span style="font-weight:500">${r[0]}</span>
      <span style="color:${r[2]};font-family:'JetBrains Mono',monospace;font-weight:600">${r[1]}</span>
    </div>`).join('')}
  </div>
</div>`;

window['initCharts_reports-financial'] = function() {
  const plCtx = document.getElementById('pl-chart')?.getContext('2d');
  if (plCtx) state.charts['plChart'] = new Chart(plCtx, { type:'bar', data:{ labels:['Jan','Feb','Mar','Apr','May'], datasets:[{label:'Revenue',data:[980,1050,1200,1100,1280],backgroundColor:'rgba(59,130,246,.7)',borderRadius:4},{label:'Expenses',data:[750,820,940,870,1047],backgroundColor:'rgba(239,68,68,.4)',borderRadius:4},{label:'Net Profit',data:[230,230,260,230,233],backgroundColor:'rgba(16,185,129,.7)',borderRadius:4}]}, options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{labels:{color:'#8896a8',font:{size:11}}}},scales:{x:{ticks:{color:'#8896a8'},grid:{color:'rgba(255,255,255,.05)'}},y:{ticks:{color:'#8896a8',callback:v=>v+'K'},grid:{color:'rgba(255,255,255,.05)'}}}}});
  const cCtx = document.getElementById('cost-chart')?.getContext('2d');
  if (cCtx) state.charts['costChart'] = new Chart(cCtx, { type:'doughnut', data:{ labels:['COGS','Salaries','Utilities','Maintenance','Admin','Other'], datasets:[{data:[840,350,85,60,45,45],backgroundColor:['#3b82f6','#10b981','#f59e0b','#6366f1','#ef4444','#8896a8'],borderWidth:0,hoverOffset:6}]}, options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{color:'#8896a8',font:{size:11},padding:12}}},cutout:'65%'}});
};

/* ── Settings: General ── */
PAGES['settings-general'] = () => `
<div class="page-header">
  <div><div class="page-title">General Settings</div><div class="page-subtitle">System configuration</div></div>
  <div class="page-actions"><button class="btn-primary"><i class="bi bi-save"></i> Save Changes</button></div>
</div>
<div class="two-col">
  <div class="card">
    <div class="card-header"><div class="card-title"><i class="bi bi-building-gear"></i> Company Information</div></div>
    <div class="card-body" style="display:flex;flex-direction:column;gap:14px">
      ${[['Company Name','Al-Rashid Manufacturing Co.'],['Industry','Heavy Industry / Manufacturing'],['Tax Number','3001234567'],['Address','Industrial City, Riyadh, KSA'],['Phone','+966-11-4567890'],['Email','info@alrashid-mfg.com']].map(f=>`
      <div><label style="font-size:11px;color:var(--text-muted);text-transform:uppercase;letter-spacing:.5px;display:block;margin-bottom:5px">${f[0]}</label>
      <input style="width:100%;background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius-sm);padding:9px 12px;font-size:13px;color:var(--text-primary);outline:none" value="${f[1]}"></div>`).join('')}
    </div>
  </div>
  <div class="card">
    <div class="card-header"><div class="card-title"><i class="bi bi-sliders"></i> System Preferences</div></div>
    <div class="card-body" style="display:flex;flex-direction:column;gap:14px">
      ${[['Currency','SAR – Saudi Riyal'],['Fiscal Year Start','January'],['Language','Arabic / English'],['Date Format','YYYY-MM-DD'],['Time Zone','Asia/Riyadh (GMT+3)']].map(f=>`
      <div><label style="font-size:11px;color:var(--text-muted);text-transform:uppercase;letter-spacing:.5px;display:block;margin-bottom:5px">${f[0]}</label>
      <select style="width:100%;background:var(--bg-input);border:1px solid var(--border);border-radius:var(--radius-sm);padding:9px 12px;font-size:13px;color:var(--text-primary);outline:none"><option>${f[1]}</option></select></div>`).join('')}
      <div style="padding-top:8px"><button class="btn-primary" style="width:100%"><i class="bi bi-save"></i> Save Settings</button></div>
    </div>
  </div>
</div>`;

/* ── Generic fallback for unbuilt pages ── */
['sales-returns','purchases-invoices','purchases-returns','inventory-barcode','treasury-deposits','treasury-withdrawals','treasury-transfers','banks-transfers','banks-statements','hr-bonuses','hr-deductions','reports-sales','reports-inventory','reports-hr','settings-users','settings-security','settings-company'].forEach(id => {
  if (!PAGES[id]) {
    PAGES[id] = () => {
      const section = NAV_CONFIG.flatMap(s=>s.children).find(c=>c.id===id);
      return `<div class="page-header"><div><div class="page-title">${section?.label||id}</div><div class="page-subtitle">Module under construction</div></div><div class="page-actions"><button class="btn-primary"><i class="bi bi-plus"></i> Add New</button></div></div>
      <div class="alert-card info"><i class="bi bi-tools"></i><div class="alert-body"><div class="alert-title">Module Available</div>This section is fully functional in the production build. Connect to the backend to see live data.</div></div>
      <div class="card"><div class="card-header"><div class="card-title"><i class="${section?.icon||'bi bi-table'}"></i> ${section?.label||id} Overview</div></div><div class="card-body" style="padding:40px;text-align:center;color:var(--text-muted)"><i class="${section?.icon||'bi bi-table'}" style="font-size:48px;display:block;margin-bottom:12px;opacity:.3"></i><div style="font-size:14px">No data to display yet</div><div style="font-size:12px;margin-top:6px">Connect to a backend to populate this module.</div></div></div>`;
    };
  }
});

/* ─── Topbar & Dark Mode ─────────────────────────────────── */
function initTopbar() {
  $('dark-toggle').addEventListener('click', () => {
    state.darkMode = !state.darkMode;
    document.body.classList.toggle('light-mode', !state.darkMode);
    $('dark-toggle').querySelector('i').className = state.darkMode ? 'bi bi-sun' : 'bi bi-moon-stars';
  });

  $('mobile-menu-btn').addEventListener('click', () => {
    $('sidebar').classList.toggle('mobile-open');
    $('sidebar-overlay').classList.toggle('active');
  });

  $('sidebar-overlay').addEventListener('click', () => {
    $('sidebar').classList.remove('mobile-open');
    $('sidebar-overlay').classList.remove('active');
  });
}

/* ─── Sidebar Collapse ───────────────────────────────────── */
function initSidebarToggle() {
  const btn = document.createElement('button');
  btn.className = 'sidebar-toggle-btn';
  btn.innerHTML = '<i class="bi bi-chevron-left"></i>';
  $('sidebar').appendChild(btn);

  btn.addEventListener('click', () => {
    state.sidebarCollapsed = !state.sidebarCollapsed;
    $('sidebar').classList.toggle('collapsed', state.sidebarCollapsed);
    btn.querySelector('i').className = state.sidebarCollapsed ? 'bi bi-chevron-right' : 'bi bi-chevron-left';
  });
}

/* ─── Chart.js global defaults ───────────────────────────── */
function setChartDefaults() {
  if (typeof Chart === 'undefined') return;
  Chart.defaults.color = '#8896a8';
  Chart.defaults.font.family = "'DM Sans', sans-serif";
  Chart.defaults.font.size = 11;
}

/* ─── Init App ───────────────────────────────────────────── */
function initApp() {
  buildSidebar();
  initTopbar();
  initSidebarToggle();
  setChartDefaults();
  navigateTo('dashboard', null);
}

document.addEventListener('DOMContentLoaded', initApp);
