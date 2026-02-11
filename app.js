/* ============================================================
   FINCONTROL — APP.JS
   Complete app logic with navigation, modals, CRUD, and more
   ============================================================ */

// ==================== DATA ====================
const MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

const financialData = {
    monthly: {
        ingresos: [12500, 13200, 11800, 14500, 15100, 13800, 16200, 14800, 15600, 13900, 14200, 15230],
        gastos: [7800, 8200, 7500, 9100, 8600, 7900, 9400, 8100, 8800, 7600, 8000, 8420],
    },
    categories: {
        'Alimentación': { amount: 2150, color: '#8b5cf6', percentage: 25.5 },
        'Vivienda': { amount: 1800, color: '#3b82f6', percentage: 21.4 },
        'Transporte': { amount: 1200, color: '#06b6d4', percentage: 14.3 },
        'Entretenimiento': { amount: 980, color: '#f97316', percentage: 11.6 },
        'Servicios': { amount: 850, color: '#ec4899', percentage: 10.1 },
        'Salud': { amount: 720, color: '#10b981', percentage: 8.6 },
        'Educación': { amount: 520, color: '#f59e0b', percentage: 6.2 },
        'Otros': { amount: 200, color: '#64748b', percentage: 2.4 },
    }
};

let transactions = [
    { id: 1, date: '2026-02-10', description: 'Depósito de nómina', category: 'Salario', amount: 8500, type: 'ingreso', status: 'completado' },
    { id: 2, date: '2026-02-09', description: 'Supermercado La Colonia', category: 'Alimentación', amount: -245.80, type: 'gasto', status: 'completado' },
    { id: 3, date: '2026-02-09', description: 'Uber viaje al trabajo', category: 'Transporte', amount: -38.50, type: 'gasto', status: 'completado' },
    { id: 4, date: '2026-02-08', description: 'Pago freelance — Diseño web', category: 'Freelance', amount: 3200, type: 'ingreso', status: 'completado' },
    { id: 5, date: '2026-02-08', description: 'Netflix suscripción', category: 'Entretenimiento', amount: -199.00, type: 'gasto', status: 'completado' },
    { id: 6, date: '2026-02-07', description: 'Renta de departamento', category: 'Vivienda', amount: -1800, type: 'gasto', status: 'completado' },
    { id: 7, date: '2026-02-07', description: 'Factura de luz CFE', category: 'Servicios', amount: -385.00, type: 'gasto', status: 'pendiente' },
    { id: 8, date: '2026-02-06', description: 'Consulta médica', category: 'Salud', amount: -500, type: 'gasto', status: 'completado' },
    { id: 9, date: '2026-02-06', description: 'Dividendos acciones', category: 'Inversiones', amount: 1530, type: 'ingreso', status: 'completado' },
    { id: 10, date: '2026-02-05', description: 'Restaurante italiano', category: 'Alimentación', amount: -680, type: 'gasto', status: 'completado' },
    { id: 11, date: '2026-02-05', description: 'Curso de programación', category: 'Educación', amount: -450, type: 'gasto', status: 'completado' },
    { id: 12, date: '2026-02-04', description: 'Gasolina', category: 'Transporte', amount: -620, type: 'gasto', status: 'completado' },
    { id: 13, date: '2026-02-04', description: 'Freelance — Logo corporativo', category: 'Freelance', amount: 2000, type: 'ingreso', status: 'pendiente' },
    { id: 14, date: '2026-02-03', description: 'Spotify Premium', category: 'Entretenimiento', amount: -115, type: 'gasto', status: 'completado' },
    { id: 15, date: '2026-02-03', description: 'Farmacia', category: 'Salud', amount: -220, type: 'gasto', status: 'completado' },
    { id: 16, date: '2026-02-02', description: 'Pago seguro auto', category: 'Servicios', amount: -465, type: 'gasto', status: 'completado' },
    { id: 17, date: '2026-02-02', description: 'Regalo cumpleaños', category: 'Entretenimiento', amount: -350, type: 'gasto', status: 'completado' },
    { id: 18, date: '2026-02-01', description: 'Depósito de nómina', category: 'Salario', amount: 8500, type: 'ingreso', status: 'completado' },
    { id: 19, date: '2026-01-31', description: 'Supermercado Walmart', category: 'Alimentación', amount: -312, type: 'gasto', status: 'completado' },
    { id: 20, date: '2026-01-31', description: 'Internet Telmex', category: 'Servicios', amount: -599, type: 'gasto', status: 'completado' },
    { id: 21, date: '2026-01-30', description: 'Cine y palomitas', category: 'Entretenimiento', amount: -280, type: 'gasto', status: 'completado' },
    { id: 22, date: '2026-01-30', description: 'Freelance — Presentación PPT', category: 'Freelance', amount: 1500, type: 'ingreso', status: 'completado' },
    { id: 23, date: '2026-01-29', description: 'Mantenimiento auto', category: 'Transporte', amount: -890, type: 'gasto', status: 'completado' },
    { id: 24, date: '2026-01-29', description: 'Libro de negocios', category: 'Educación', amount: -320, type: 'gasto', status: 'completado' },
    { id: 25, date: '2026-01-28', description: 'Dentista limpieza', category: 'Salud', amount: -600, type: 'gasto', status: 'completado' },
    { id: 26, date: '2026-01-28', description: 'Agua potable', category: 'Servicios', amount: -180, type: 'gasto', status: 'completado' },
    { id: 27, date: '2026-01-27', description: 'Frituras y snacks', category: 'Alimentación', amount: -95, type: 'gasto', status: 'completado' },
    { id: 28, date: '2026-01-27', description: 'Rendimiento inversión', category: 'Inversiones', amount: 750, type: 'ingreso', status: 'completado' },
    { id: 29, date: '2026-01-26', description: 'Amazon compras', category: 'Entretenimiento', amount: -1200, type: 'gasto', status: 'completado' },
    { id: 30, date: '2026-01-26', description: 'Uber Eats', category: 'Alimentación', amount: -188, type: 'gasto', status: 'completado' },
    { id: 31, date: '2026-01-25', description: 'Pago agua caliente', category: 'Servicios', amount: -210, type: 'gasto', status: 'cancelado' },
    { id: 32, date: '2026-01-25', description: 'Curso de inglés', category: 'Educación', amount: -380, type: 'gasto', status: 'completado' },
    { id: 33, date: '2026-01-24', description: 'Verduras mercado', category: 'Alimentación', amount: -145, type: 'gasto', status: 'completado' },
    { id: 34, date: '2026-01-24', description: 'Estacionamiento', category: 'Transporte', amount: -60, type: 'gasto', status: 'completado' },
    { id: 35, date: '2026-01-23', description: 'Gym mensualidad', category: 'Salud', amount: -550, type: 'gasto', status: 'completado' },
];

let financialGoals = [
    { id: 1, name: 'Fondo de emergencia', current: 15000, target: 30000, colorClass: 'purple' },
    { id: 2, name: 'Vacaciones Europa', current: 8500, target: 25000, colorClass: 'blue' },
    { id: 3, name: 'Inversión en crypto', current: 4200, target: 10000, colorClass: 'green' },
    { id: 4, name: 'Auto nuevo', current: 45000, target: 120000, colorClass: 'orange' },
];

const upcomingPayments = [
    { name: 'Tarjeta de crédito', date: '15 Feb 2026', amount: 3450 },
    { name: 'Seguro de salud', date: '18 Feb 2026', amount: 1200 },
    { name: 'Préstamo hipotecario', date: '28 Feb 2026', amount: 5800 },
    { name: 'Suscripción Adobe', date: '01 Mar 2026', amount: 899 },
];

let userCategories = [
    { name: 'Alimentación', color: '#8b5cf6' },
    { name: 'Transporte', color: '#06b6d4' },
    { name: 'Vivienda', color: '#3b82f6' },
    { name: 'Entretenimiento', color: '#f97316' },
    { name: 'Salud', color: '#10b981' },
    { name: 'Educación', color: '#f59e0b' },
    { name: 'Servicios', color: '#ec4899' },
    { name: 'Salario', color: '#22c55e' },
    { name: 'Freelance', color: '#a855f7' },
    { name: 'Inversiones', color: '#14b8a6' },
];

// ==================== STATE ====================
let currentPage = 1;
const rowsPerPage = 8;
let filteredTransactions = [...transactions];
let txCurrentPage = 1;
const txRowsPerPage = 10;
let txFilteredTransactions = [...transactions];
let txSortField = null;
let txSortAsc = true;
let nextTransactionId = 36;
let nextGoalId = 5;
let currentSection = 'dashboard';

// ==================== INIT ====================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initSidebar();
    initPeriodSelector();
    initKPIAnimations();
    renderTransactions();
    renderGoals();
    renderCategoryBars();
    renderUpcomingPayments();
    renderSparklines();
    initSearch();
    initTransactionsView();
    initModals();
    initSettings();
});

// ==================== NAVIGATION ====================
function initNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const views = document.querySelectorAll('.section-view');
    const pageTitle = document.getElementById('page-title');
    const pageSubtitle = document.getElementById('page-subtitle');

    const sectionTitles = {
        dashboard: { title: 'Dashboard', subtitle: 'Bienvenido de vuelta, Carlos 👋' },
        transacciones: { title: 'Transacciones', subtitle: 'Gestiona tus ingresos y gastos 💰' },
        analytics: { title: 'Analíticas', subtitle: 'Visualiza tus tendencias financieras 📊' },
        metas: { title: 'Metas', subtitle: 'Alcanza tus objetivos financieros 🎯' },
        ajustes: { title: 'Ajustes', subtitle: 'Personaliza tu experiencia ⚙️' },
    };

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const section = item.dataset.section;
            if (section === currentSection) return;
            currentSection = section;

            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');

            views.forEach(v => v.classList.remove('active'));
            const targetView = document.getElementById('view-' + section);
            if (targetView) targetView.classList.add('active');

            const info = sectionTitles[section] || { title: section, subtitle: '' };
            pageTitle.textContent = info.title;
            pageSubtitle.textContent = info.subtitle;

            // Init section-specific content
            if (section === 'transacciones') initTransactionsViewData();
            if (section === 'analytics') window.initAnalyticsCharts?.();
            if (section === 'metas') initMetasView();
            if (section === 'ajustes') renderSettingsCategories();

            // Close sidebar on mobile
            if (window.innerWidth <= 768) {
                document.getElementById('sidebar').classList.remove('active');
                document.getElementById('sidebar-overlay').classList.remove('active');
            }
        });
    });
}

// ==================== SIDEBAR ====================
function initSidebar() {
    const sidebar = document.getElementById('sidebar');
    const menuToggle = document.getElementById('menu-toggle');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        sidebarOverlay.classList.toggle('active');
    });
    sidebarOverlay.addEventListener('click', () => {
        sidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
    });
}

// ==================== PERIOD SELECTOR ====================
function initPeriodSelector() {
    document.querySelectorAll('.period-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

// ==================== KPI ANIMATIONS ====================
function initKPIAnimations() {
    const kpiValues = document.querySelectorAll('.kpi-value');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    kpiValues.forEach(el => observer.observe(el));
}

function animateCounter(element) {
    const target = parseFloat(element.dataset.target);
    const duration = 2000;
    const startTime = performance.now();
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = '$' + formatNumber(target * eased);
        if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
}

function formatNumber(num) {
    return num.toLocaleString('es-MX', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// ==================== DASHBOARD TABLE ====================
function renderTransactions() {
    const body = document.getElementById('transactions-body');
    const start = (currentPage - 1) * rowsPerPage;
    const pageData = filteredTransactions.slice(start, start + rowsPerPage);
    const totalPages = Math.max(1, Math.ceil(filteredTransactions.length / rowsPerPage));
    body.innerHTML = '';
    pageData.forEach((tx, index) => {
        const tr = document.createElement('tr');
        tr.style.animationDelay = `${index * 0.06}s`;
        const statusClass = tx.status === 'completado' ? 'status-completed' : tx.status === 'pendiente' ? 'status-pending' : 'status-cancelled';
        const amountClass = tx.amount >= 0 ? 'amount-positive' : 'amount-negative';
        const amountPrefix = tx.amount >= 0 ? '+' : '';
        tr.innerHTML = `
            <td>${formatDate(tx.date)}</td>
            <td style="color:var(--text-primary);font-weight:500">${tx.description}</td>
            <td><span class="transaction-category">${tx.category}</span></td>
            <td class="${amountClass}">${amountPrefix}$${formatNumber(Math.abs(tx.amount))}</td>
            <td><span class="transaction-status ${statusClass}">${tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}</span></td>
        `;
        body.appendChild(tr);
    });
    document.getElementById('pagination-info').textContent = `Página ${currentPage} de ${totalPages}`;
    document.getElementById('prev-page').disabled = currentPage === 1;
    document.getElementById('next-page').disabled = currentPage >= totalPages;
}

function formatDate(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    return `${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

document.getElementById('prev-page').addEventListener('click', () => { if (currentPage > 1) { currentPage--; renderTransactions(); } });
document.getElementById('next-page').addEventListener('click', () => { const tp = Math.ceil(filteredTransactions.length / rowsPerPage); if (currentPage < tp) { currentPage++; renderTransactions(); } });
document.getElementById('filter-category').addEventListener('change', applyDashboardFilters);
document.getElementById('filter-type').addEventListener('change', applyDashboardFilters);

function applyDashboardFilters() {
    const cat = document.getElementById('filter-category').value;
    const type = document.getElementById('filter-type').value;
    filteredTransactions = transactions.filter(tx => (cat === 'todas' || tx.category === cat) && (type === 'todos' || tx.type === type));
    currentPage = 1;
    renderTransactions();
}

function initSearch() {
    document.getElementById('search-input').addEventListener('input', (e) => {
        const q = e.target.value.toLowerCase().trim();
        filteredTransactions = q === '' ? [...transactions] : transactions.filter(tx => tx.description.toLowerCase().includes(q) || tx.category.toLowerCase().includes(q));
        currentPage = 1;
        renderTransactions();
    });
}

// ==================== GOALS (Dashboard) ====================
function renderGoals() {
    const list = document.getElementById('goals-list');
    list.innerHTML = '';
    financialGoals.forEach((goal, i) => {
        const pct = Math.round((goal.current / goal.target) * 100);
        const el = document.createElement('div');
        el.className = 'goal-item';
        el.innerHTML = `<div class="goal-info"><span class="goal-name">${goal.name}</span><span class="goal-amount">$${formatNumber(goal.current)} / $${formatNumber(goal.target)}</span></div><div class="goal-bar"><div class="goal-bar-fill ${goal.colorClass}" data-width="${pct}" style="width:0%"></div></div>`;
        list.appendChild(el);
        setTimeout(() => el.querySelector('.goal-bar-fill').style.width = pct + '%', 800 + i * 200);
    });
}

function renderCategoryBars() {
    const container = document.getElementById('category-bars');
    container.innerHTML = '';
    const cats = financialData.categories;
    const maxAmt = Math.max(...Object.values(cats).map(c => c.amount));
    Object.entries(cats).forEach(([name, data], i) => {
        const w = Math.round((data.amount / maxAmt) * 100);
        const el = document.createElement('div');
        el.className = 'category-bar-item';
        el.innerHTML = `<div class="category-bar-header"><span class="category-bar-name">${name}</span><span class="category-bar-amount">$${formatNumber(data.amount)}</span></div><div class="category-bar-track"><div class="category-bar-fill" style="width:0%;background:${data.color}"></div></div>`;
        container.appendChild(el);
        setTimeout(() => el.querySelector('.category-bar-fill').style.width = w + '%', 1000 + i * 100);
    });
}

function renderUpcomingPayments() {
    const list = document.getElementById('upcoming-list');
    list.innerHTML = '';
    upcomingPayments.forEach(p => {
        const el = document.createElement('div');
        el.className = 'upcoming-item';
        el.innerHTML = `<div class="upcoming-info"><span class="upcoming-name">${p.name}</span><span class="upcoming-date">${p.date}</span></div><span class="upcoming-amount">-$${formatNumber(p.amount)}</span>`;
        list.appendChild(el);
    });
}

function renderSparklines() {
    drawSparkline('sparkline-balance', [35200, 37800, 39500, 41200, 43800, 42600, 45100, 44200, 46300, 45800, 46900, 47850], '#8b5cf6');
    drawSparkline('sparkline-income', [12500, 13200, 11800, 14500, 15100, 13800, 16200, 14800, 15600, 13900, 14200, 15230], '#10b981');
    drawSparkline('sparkline-expenses', [7800, 8200, 7500, 9100, 8600, 7900, 9400, 8100, 8800, 7600, 8000, 8420], '#ef4444');
    drawSparkline('sparkline-savings', [4700, 5000, 4300, 5400, 6500, 5900, 6800, 6700, 6800, 6300, 6200, 6809], '#3b82f6');
}

function drawSparkline(canvasId, data, color) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height, p = 4;
    const min = Math.min(...data), max = Math.max(...data), range = max - min || 1;
    ctx.clearRect(0, 0, w, h);
    ctx.beginPath(); ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.lineJoin = 'round';
    data.forEach((v, i) => {
        const x = p + (i / (data.length - 1)) * (w - p * 2);
        const y = h - p - ((v - min) / range) * (h - p * 2);
        i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    });
    ctx.stroke();
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, color + '40');
    grad.addColorStop(1, color + '00');
    ctx.lineTo(w - p, h); ctx.lineTo(p, h); ctx.closePath();
    ctx.fillStyle = grad; ctx.fill();
}

// ==================== TRANSACCIONES VIEW ====================
function initTransactionsView() {
    document.getElementById('tx-filter-category').addEventListener('change', applyTxFilters);
    document.getElementById('tx-filter-type').addEventListener('change', applyTxFilters);
    document.getElementById('tx-search').addEventListener('input', applyTxFilters);
    document.getElementById('tx-prev-page').addEventListener('click', () => { if (txCurrentPage > 1) { txCurrentPage--; renderTxFullTable(); } });
    document.getElementById('tx-next-page').addEventListener('click', () => { const tp = Math.ceil(txFilteredTransactions.length / txRowsPerPage); if (txCurrentPage < tp) { txCurrentPage++; renderTxFullTable(); } });

    // Sortable headers
    document.querySelectorAll('#tx-full-table .sortable').forEach(th => {
        th.addEventListener('click', () => {
            const field = th.dataset.sort;
            if (txSortField === field) txSortAsc = !txSortAsc;
            else { txSortField = field; txSortAsc = true; }
            applyTxFilters();
        });
    });
}

function initTransactionsViewData() {
    applyTxFilters();
    updateTxSummary();
}

function applyTxFilters() {
    const cat = document.getElementById('tx-filter-category').value;
    const type = document.getElementById('tx-filter-type').value;
    const search = document.getElementById('tx-search').value.toLowerCase().trim();
    txFilteredTransactions = transactions.filter(tx => {
        const mc = cat === 'todas' || tx.category === cat;
        const mt = type === 'todos' || tx.type === type;
        const ms = !search || tx.description.toLowerCase().includes(search) || tx.category.toLowerCase().includes(search);
        return mc && mt && ms;
    });
    if (txSortField) {
        txFilteredTransactions.sort((a, b) => {
            let va, vb;
            if (txSortField === 'date') { va = a.date; vb = b.date; }
            else if (txSortField === 'amount') { va = a.amount; vb = b.amount; }
            if (va < vb) return txSortAsc ? -1 : 1;
            if (va > vb) return txSortAsc ? 1 : -1;
            return 0;
        });
    }
    txCurrentPage = 1;
    renderTxFullTable();
    updateTxSummary();
}

function renderTxFullTable() {
    const body = document.getElementById('tx-full-body');
    const start = (txCurrentPage - 1) * txRowsPerPage;
    const pageData = txFilteredTransactions.slice(start, start + txRowsPerPage);
    const totalPages = Math.max(1, Math.ceil(txFilteredTransactions.length / txRowsPerPage));
    body.innerHTML = '';
    pageData.forEach((tx, index) => {
        const tr = document.createElement('tr');
        tr.style.animationDelay = `${index * 0.05}s`;
        const statusClass = tx.status === 'completado' ? 'status-completed' : tx.status === 'pendiente' ? 'status-pending' : 'status-cancelled';
        const amountClass = tx.amount >= 0 ? 'amount-positive' : 'amount-negative';
        const amountPrefix = tx.amount >= 0 ? '+' : '';
        tr.innerHTML = `
            <td>${formatDate(tx.date)}</td>
            <td style="color:var(--text-primary);font-weight:500">${tx.description}</td>
            <td><span class="transaction-category">${tx.category}</span></td>
            <td class="${amountClass}">${amountPrefix}$${formatNumber(Math.abs(tx.amount))}</td>
            <td><span class="transaction-status ${statusClass}">${tx.status.charAt(0).toUpperCase() + tx.status.slice(1)}</span></td>
            <td>
                <button class="action-btn delete" title="Eliminar" onclick="deleteTransaction(${tx.id})">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
                </button>
            </td>
        `;
        body.appendChild(tr);
    });
    document.getElementById('tx-pagination-info').textContent = `Página ${txCurrentPage} de ${totalPages}`;
    document.getElementById('tx-prev-page').disabled = txCurrentPage === 1;
    document.getElementById('tx-next-page').disabled = txCurrentPage >= totalPages;
}

function updateTxSummary() {
    const income = transactions.filter(t => t.type === 'ingreso').reduce((s, t) => s + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'gasto').reduce((s, t) => s + Math.abs(t.amount), 0);
    document.getElementById('tx-total-income').textContent = '$' + formatNumber(income);
    document.getElementById('tx-total-expenses').textContent = '$' + formatNumber(expenses);
    document.getElementById('tx-total-count').textContent = transactions.length;
}

function deleteTransaction(id) {
    if (!confirm('¿Estás seguro de eliminar esta transacción?')) return;
    transactions = transactions.filter(t => t.id !== id);
    applyTxFilters();
    applyDashboardFilters();
    showToast('Transacción eliminada', 'info');
}

// ==================== MODALS ====================
function initModals() {
    // Transaction modal
    const overlay = document.getElementById('modal-overlay');
    const closeBtn = document.getElementById('modal-close');
    const cancelBtn = document.getElementById('modal-cancel');
    const addBtn = document.getElementById('btn-add-transaction');
    const form = document.getElementById('transaction-form');

    addBtn.addEventListener('click', () => {
        document.getElementById('form-date').value = new Date().toISOString().split('T')[0];
        overlay.classList.add('active');
    });
    closeBtn.addEventListener('click', () => overlay.classList.remove('active'));
    cancelBtn.addEventListener('click', () => overlay.classList.remove('active'));
    overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.classList.remove('active'); });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const type = document.getElementById('form-type').value;
        const date = document.getElementById('form-date').value;
        const desc = document.getElementById('form-description').value;
        const cat = document.getElementById('form-category').value;
        const amount = parseFloat(document.getElementById('form-amount').value);
        const status = document.getElementById('form-status').value;
        const newTx = {
            id: nextTransactionId++,
            date, description: desc, category: cat,
            amount: type === 'gasto' ? -Math.abs(amount) : Math.abs(amount),
            type, status
        };
        transactions.unshift(newTx);
        overlay.classList.remove('active');
        form.reset();
        applyTxFilters();
        applyDashboardFilters();
        showToast('Transacción agregada exitosamente', 'success');
    });

    // Goal modal
    const goalOverlay = document.getElementById('modal-goal-overlay');
    const goalClose = document.getElementById('modal-goal-close');
    const goalCancel = document.getElementById('modal-goal-cancel');
    const goalAddBtn = document.getElementById('btn-add-goal');
    const goalForm = document.getElementById('goal-form');
    let selectedGoalColor = 'purple';

    goalAddBtn.addEventListener('click', () => goalOverlay.classList.add('active'));
    goalClose.addEventListener('click', () => goalOverlay.classList.remove('active'));
    goalCancel.addEventListener('click', () => goalOverlay.classList.remove('active'));
    goalOverlay.addEventListener('click', (e) => { if (e.target === goalOverlay) goalOverlay.classList.remove('active'); });

    document.querySelectorAll('.color-option').forEach(opt => {
        opt.addEventListener('click', () => {
            document.querySelectorAll('.color-option').forEach(o => o.classList.remove('active'));
            opt.classList.add('active');
            selectedGoalColor = opt.dataset.color;
        });
    });

    goalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('goal-name').value;
        const current = parseFloat(document.getElementById('goal-current').value);
        const target = parseFloat(document.getElementById('goal-target').value);
        financialGoals.push({ id: nextGoalId++, name, current, target, colorClass: selectedGoalColor });
        goalOverlay.classList.remove('active');
        goalForm.reset();
        renderGoals();
        if (currentSection === 'metas') initMetasView();
        showToast('Meta creada exitosamente', 'success');
    });
}

// ==================== METAS VIEW ====================
function initMetasView() {
    const totalSaved = financialGoals.reduce((s, g) => s + g.current, 0);
    const totalTarget = financialGoals.reduce((s, g) => s + g.target, 0);
    const pct = totalTarget > 0 ? Math.round((totalSaved / totalTarget) * 100) : 0;

    document.getElementById('metas-total-saved').textContent = '$' + formatNumber(totalSaved);
    document.getElementById('metas-total-target').textContent = '$' + formatNumber(totalTarget);
    document.getElementById('metas-progress-pct').textContent = pct + '%';

    // Progress ring
    drawProgressRing(pct);

    // Detail cards
    const grid = document.getElementById('metas-detail-grid');
    grid.innerHTML = '';
    const colorMap = { purple: '#8b5cf6', blue: '#3b82f6', green: '#10b981', orange: '#f97316' };
    financialGoals.forEach((goal, i) => {
        const p = Math.round((goal.current / goal.target) * 100);
        const remaining = goal.target - goal.current;
        const color = colorMap[goal.colorClass] || '#8b5cf6';
        const card = document.createElement('div');
        card.className = 'meta-detail-card';
        card.style.animationDelay = `${i * 0.1}s`;
        card.innerHTML = `
            <div class="meta-detail-header">
                <span class="meta-detail-name">${goal.name}</span>
                <span class="meta-detail-pct" style="color:${color}">${p}%</span>
            </div>
            <div class="meta-detail-amounts">
                <span>$${formatNumber(goal.current)}</span>
                <span>$${formatNumber(goal.target)}</span>
            </div>
            <div class="meta-detail-bar">
                <div class="meta-detail-bar-fill" style="width:0%;background:${color}" data-width="${p}"></div>
            </div>
            <div class="meta-detail-footer">
                <span class="meta-remaining">Faltan: $${formatNumber(remaining)}</span>
                <div class="meta-actions">
                    <button class="action-btn" title="Agregar fondos" onclick="addFundsToGoal(${goal.id})">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
                    </button>
                    <button class="action-btn delete" title="Eliminar" onclick="deleteGoal(${goal.id})">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/></svg>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
        setTimeout(() => card.querySelector('.meta-detail-bar-fill').style.width = p + '%', 300 + i * 150);
    });

    // Savings trend chart
    if (window.initMetasSavingsChart) window.initMetasSavingsChart();
}

function drawProgressRing(pct) {
    const canvas = document.getElementById('metas-ring-chart');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    const cx = w / 2, cy = h / 2, r = 85, lw = 12;
    ctx.clearRect(0, 0, w, h);

    // Background
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.06)'; ctx.lineWidth = lw; ctx.stroke();

    // Progress
    const startAngle = -Math.PI / 2;
    const endAngle = startAngle + (pct / 100) * Math.PI * 2;
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#8b5cf6'); grad.addColorStop(0.5, '#3b82f6'); grad.addColorStop(1, '#06b6d4');
    ctx.beginPath(); ctx.arc(cx, cy, r, startAngle, endAngle);
    ctx.strokeStyle = grad; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.stroke();

    // Text
    ctx.font = "800 2rem 'Inter', sans-serif"; ctx.fillStyle = '#f1f5f9';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(pct + '%', cx, cy - 6);
    ctx.font = "500 0.75rem 'Inter', sans-serif"; ctx.fillStyle = '#64748b';
    ctx.fillText('completado', cx, cy + 18);
}

function addFundsToGoal(id) {
    const amount = prompt('¿Cuánto deseas agregar a esta meta?');
    if (!amount || isNaN(amount) || parseFloat(amount) <= 0) return;
    const goal = financialGoals.find(g => g.id === id);
    if (goal) {
        goal.current = Math.min(goal.current + parseFloat(amount), goal.target);
        initMetasView();
        renderGoals();
        showToast('Fondos agregados a la meta', 'success');
    }
}

function deleteGoal(id) {
    if (!confirm('¿Eliminar esta meta?')) return;
    financialGoals = financialGoals.filter(g => g.id !== id);
    initMetasView();
    renderGoals();
    showToast('Meta eliminada', 'info');
}

// ==================== SETTINGS ====================
function initSettings() {
    renderSettingsCategories();

    document.getElementById('btn-save-profile').addEventListener('click', () => {
        showToast('Perfil guardado exitosamente', 'success');
    });

    document.getElementById('btn-add-category').addEventListener('click', () => {
        const name = document.getElementById('new-category-name').value.trim();
        const color = document.getElementById('new-category-color').value;
        if (!name) return showToast('Ingresa un nombre de categoría', 'error');
        if (userCategories.find(c => c.name.toLowerCase() === name.toLowerCase())) return showToast('La categoría ya existe', 'error');
        userCategories.push({ name, color });
        document.getElementById('new-category-name').value = '';
        renderSettingsCategories();
        showToast('Categoría agregada', 'success');
    });

    document.getElementById('btn-export-csv').addEventListener('click', () => {
        const csv = ['Fecha,Descripción,Categoría,Monto,Tipo,Estado', ...transactions.map(t => `${t.date},"${t.description}",${t.category},${t.amount},${t.type},${t.status}`)].join('\n');
        downloadFile('transacciones.csv', csv, 'text/csv');
        showToast('CSV exportado exitosamente', 'success');
    });

    document.getElementById('btn-export-json').addEventListener('click', () => {
        const json = JSON.stringify({ transactions, financialGoals, categories: userCategories }, null, 2);
        downloadFile('fincontrol-data.json', json, 'application/json');
        showToast('JSON exportado exitosamente', 'success');
    });

    document.getElementById('btn-reset-data').addEventListener('click', () => {
        if (!confirm('¿Estás seguro? Esta acción eliminará TODOS tus datos.')) return;
        transactions = [];
        financialGoals = [];
        applyTxFilters();
        applyDashboardFilters();
        renderGoals();
        showToast('Datos reseteados', 'error');
    });

    // Toggle animations
    document.getElementById('toggle-animations').addEventListener('change', (e) => {
        document.body.style.setProperty('--transition-fast', e.target.checked ? '0.2s cubic-bezier(0.4, 0, 0.2, 1)' : '0s');
        document.body.style.setProperty('--transition-medium', e.target.checked ? '0.3s cubic-bezier(0.4, 0, 0.2, 1)' : '0s');
        showToast(e.target.checked ? 'Animaciones activadas' : 'Animaciones desactivadas', 'info');
    });
}

function renderSettingsCategories() {
    const list = document.getElementById('settings-categories-list');
    if (!list) return;
    list.innerHTML = '';
    userCategories.forEach((cat, i) => {
        const el = document.createElement('div');
        el.className = 'category-tag';
        el.innerHTML = `
            <div class="category-tag-left">
                <div class="category-tag-color" style="background:${cat.color}"></div>
                <span class="category-tag-name">${cat.name}</span>
            </div>
            <button class="action-btn delete" title="Eliminar" onclick="deleteCategory(${i})">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
        `;
        list.appendChild(el);
    });
}

function deleteCategory(index) {
    userCategories.splice(index, 1);
    renderSettingsCategories();
    showToast('Categoría eliminada', 'info');
}

function downloadFile(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
}

// ==================== TOAST NOTIFICATIONS ====================
function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = {
        success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️'
    };
    toast.innerHTML = `<span>${icons[type] || ''}</span><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'toastOut 0.4s ease-in forwards';
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}
