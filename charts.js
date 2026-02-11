/* ============================================================
   FINCONTROL — CHARTS.JS
   All Chart.js charts: Dashboard + Analytics + Metas
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        initIncomeExpensesChart();
        initCategoriesChart();
    }, 100);
});

// ==================== CHART.JS DEFAULTS ====================
Chart.defaults.color = '#94a3b8';
Chart.defaults.font.family = "'Inter', sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(15, 20, 35, 0.95)';
Chart.defaults.plugins.tooltip.titleColor = '#f1f5f9';
Chart.defaults.plugins.tooltip.bodyColor = '#94a3b8';
Chart.defaults.plugins.tooltip.borderColor = 'rgba(139, 92, 246, 0.3)';
Chart.defaults.plugins.tooltip.borderWidth = 1;
Chart.defaults.plugins.tooltip.cornerRadius = 10;
Chart.defaults.plugins.tooltip.padding = 12;
Chart.defaults.plugins.tooltip.displayColors = true;
Chart.defaults.plugins.tooltip.boxPadding = 4;

const CHART_MONTHS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

// ==================== DASHBOARD: Income vs Expenses ====================
function initIncomeExpensesChart() {
    const ctx = document.getElementById('chart-income-expenses');
    if (!ctx) return;
    const chartCtx = ctx.getContext('2d');
    const incGrad = chartCtx.createLinearGradient(0, 0, 0, 280);
    incGrad.addColorStop(0, 'rgba(16, 185, 129, 0.25)');
    incGrad.addColorStop(1, 'rgba(16, 185, 129, 0.0)');
    const expGrad = chartCtx.createLinearGradient(0, 0, 0, 280);
    expGrad.addColorStop(0, 'rgba(239, 68, 68, 0.2)');
    expGrad.addColorStop(1, 'rgba(239, 68, 68, 0.0)');
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: CHART_MONTHS,
            datasets: [
                { label: 'Ingresos', data: financialData.monthly.ingresos, borderColor: '#10b981', backgroundColor: incGrad, borderWidth: 2.5, fill: true, tension: 0.4, pointRadius: 4, pointHoverRadius: 7, pointBackgroundColor: '#10b981', pointBorderColor: '#0a0e1a', pointBorderWidth: 2, pointHoverBorderColor: '#fff', pointHoverBorderWidth: 2 },
                { label: 'Gastos', data: financialData.monthly.gastos, borderColor: '#ef4444', backgroundColor: expGrad, borderWidth: 2.5, fill: true, tension: 0.4, pointRadius: 4, pointHoverRadius: 7, pointBackgroundColor: '#ef4444', pointBorderColor: '#0a0e1a', pointBorderWidth: 2, pointHoverBorderColor: '#fff', pointHoverBorderWidth: 2 }
            ]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            interaction: { mode: 'index', intersect: false },
            animation: { duration: 1500, easing: 'easeOutCubic' },
            scales: {
                x: { grid: { color: 'rgba(255,255,255,0.04)', drawBorder: false }, ticks: { font: { weight: 500 } } },
                y: { grid: { color: 'rgba(255,255,255,0.04)', drawBorder: false }, ticks: { callback: v => '$' + (v / 1000).toFixed(0) + 'K', font: { weight: 500 } }, beginAtZero: false }
            },
            plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => ctx.dataset.label + ': $' + ctx.parsed.y.toLocaleString('es-MX') } } }
        }
    });
}

// ==================== DASHBOARD: Categories Donut ====================
function initCategoriesChart() {
    const ctx = document.getElementById('chart-categories');
    if (!ctx) return;
    const cats = financialData.categories;
    const labels = Object.keys(cats);
    const data = labels.map(l => cats[l].amount);
    const colors = labels.map(l => cats[l].color);

    const legendContainer = document.getElementById('donut-legend');
    if (legendContainer) {
        legendContainer.innerHTML = labels.map((l, i) => `
            <div class="donut-legend-item">
                <div class="donut-legend-left"><div class="donut-legend-color" style="background:${colors[i]}"></div><span class="donut-legend-label">${l}</span></div>
                <span class="donut-legend-value">$${cats[l].amount.toLocaleString('es-MX')}</span>
            </div>
        `).join('');
    }

    new Chart(ctx, {
        type: 'doughnut',
        data: { labels, datasets: [{ data, backgroundColor: colors, borderColor: '#111827', borderWidth: 3, hoverBorderColor: '#1e293b', hoverOffset: 8 }] },
        options: {
            responsive: true, maintainAspectRatio: false, cutout: '72%',
            animation: { duration: 1500, easing: 'easeOutCubic', animateRotate: true, animateScale: true },
            plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => { const total = ctx.dataset.data.reduce((a, b) => a + b, 0); return `${ctx.label}: $${ctx.parsed.toLocaleString('es-MX')} (${((ctx.parsed / total) * 100).toFixed(1)}%)`; } } } }
        },
        plugins: [{
            id: 'centerText',
            beforeDraw(chart) {
                const ctx = chart.ctx;
                const { width: w, height: h } = chart;
                ctx.save();
                const total = chart.data.datasets[0].data.reduce((a, b) => a + b, 0);
                ctx.font = "800 1.3rem 'Inter', sans-serif"; ctx.fillStyle = '#f1f5f9';
                ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
                ctx.fillText('$' + (total / 1000).toFixed(1) + 'K', w / 2, h / 2 - 8);
                ctx.font = "500 0.7rem 'Inter', sans-serif"; ctx.fillStyle = '#64748b';
                ctx.fillText('Total gastos', w / 2, h / 2 + 14);
                ctx.restore();
            }
        }]
    });
}

// ==================== ANALYTICS CHARTS ====================
let analyticsChartsCreated = false;
const analyticsChartInstances = {};

window.initAnalyticsCharts = function () {
    // Destroy previous instances
    Object.values(analyticsChartInstances).forEach(c => c.destroy());
    analyticsChartsCreated = false;

    // KPI values
    const incomes = financialData.monthly.ingresos;
    const expenses = financialData.monthly.gastos;
    const avgInc = incomes.reduce((a, b) => a + b, 0) / incomes.length;
    const avgExp = expenses.reduce((a, b) => a + b, 0) / expenses.length;
    const savingsRate = ((avgInc - avgExp) / avgInc * 100).toFixed(1);
    const cats = financialData.categories;
    const topCat = Object.entries(cats).sort((a, b) => b[1].amount - a[1].amount)[0];

    document.getElementById('analytics-avg-income').textContent = '$' + avgInc.toLocaleString('es-MX', { maximumFractionDigits: 0 });
    document.getElementById('analytics-avg-expenses').textContent = '$' + avgExp.toLocaleString('es-MX', { maximumFractionDigits: 0 });
    document.getElementById('analytics-savings-rate').textContent = savingsRate + '%';
    document.getElementById('analytics-top-category').textContent = topCat[0];

    // Bar chart: Monthly income
    const barCtx = document.getElementById('analytics-bar-chart');
    if (barCtx) {
        analyticsChartInstances.bar = new Chart(barCtx, {
            type: 'bar',
            data: {
                labels: CHART_MONTHS,
                datasets: [{
                    label: 'Ingresos',
                    data: incomes,
                    backgroundColor: CHART_MONTHS.map((_, i) => i === 11 ? '#8b5cf6' : 'rgba(139, 92, 246, 0.3)'),
                    borderRadius: 8, borderSkipped: false, barThickness: 24,
                }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                animation: { duration: 1200, easing: 'easeOutCubic' },
                scales: {
                    x: { grid: { display: false }, ticks: { font: { weight: 500 } } },
                    y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { callback: v => '$' + (v / 1000).toFixed(0) + 'K' }, beginAtZero: true }
                },
                plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => 'Ingresos: $' + ctx.parsed.y.toLocaleString('es-MX') } } }
            }
        });
    }

    // Savings trend area chart
    const savings = incomes.map((inc, i) => inc - expenses[i]);
    const savingsCtx = document.getElementById('analytics-savings-chart');
    if (savingsCtx) {
        const sGrad = savingsCtx.getContext('2d').createLinearGradient(0, 0, 0, 280);
        sGrad.addColorStop(0, 'rgba(59, 130, 246, 0.3)');
        sGrad.addColorStop(1, 'rgba(59, 130, 246, 0.0)');
        analyticsChartInstances.savings = new Chart(savingsCtx, {
            type: 'line',
            data: {
                labels: CHART_MONTHS,
                datasets: [{ label: 'Ahorro', data: savings, borderColor: '#3b82f6', backgroundColor: sGrad, borderWidth: 2.5, fill: true, tension: 0.4, pointRadius: 4, pointHoverRadius: 7, pointBackgroundColor: '#3b82f6', pointBorderColor: '#0a0e1a', pointBorderWidth: 2 }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                animation: { duration: 1200, easing: 'easeOutCubic' },
                scales: {
                    x: { grid: { color: 'rgba(255,255,255,0.04)' } },
                    y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { callback: v => '$' + (v / 1000).toFixed(1) + 'K' } }
                },
                plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => 'Ahorro: $' + ctx.parsed.y.toLocaleString('es-MX') } } }
            }
        });
    }

    // Category horizontal bar
    const catLabels = Object.keys(cats);
    const catAmounts = catLabels.map(l => cats[l].amount);
    const catColors = catLabels.map(l => cats[l].color);
    const catBarCtx = document.getElementById('analytics-category-bar');
    if (catBarCtx) {
        analyticsChartInstances.catBar = new Chart(catBarCtx, {
            type: 'bar',
            data: {
                labels: catLabels,
                datasets: [{ label: 'Gasto', data: catAmounts, backgroundColor: catColors, borderRadius: 6, barThickness: 20 }]
            },
            options: {
                responsive: true, maintainAspectRatio: false, indexAxis: 'y',
                animation: { duration: 1200, easing: 'easeOutCubic' },
                scales: {
                    x: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { callback: v => '$' + v.toLocaleString('es-MX') } },
                    y: { grid: { display: false } }
                },
                plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => '$' + ctx.parsed.x.toLocaleString('es-MX') } } }
            }
        });
    }

    // Balance evolution
    const balanceData = [35200, 37800, 39500, 41200, 43800, 42600, 45100, 44200, 46300, 45800, 46900, 47850];
    const balCtx = document.getElementById('analytics-balance-chart');
    if (balCtx) {
        const bGrad = balCtx.getContext('2d').createLinearGradient(0, 0, 0, 280);
        bGrad.addColorStop(0, 'rgba(16, 185, 129, 0.3)');
        bGrad.addColorStop(1, 'rgba(16, 185, 129, 0.0)');
        analyticsChartInstances.balance = new Chart(balCtx, {
            type: 'line',
            data: {
                labels: CHART_MONTHS,
                datasets: [{ label: 'Balance', data: balanceData, borderColor: '#10b981', backgroundColor: bGrad, borderWidth: 2.5, fill: true, tension: 0.4, pointRadius: 4, pointHoverRadius: 7, pointBackgroundColor: '#10b981', pointBorderColor: '#0a0e1a', pointBorderWidth: 2 }]
            },
            options: {
                responsive: true, maintainAspectRatio: false,
                animation: { duration: 1200, easing: 'easeOutCubic' },
                scales: {
                    x: { grid: { color: 'rgba(255,255,255,0.04)' } },
                    y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { callback: v => '$' + (v / 1000).toFixed(0) + 'K' } }
                },
                plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => 'Balance: $' + ctx.parsed.y.toLocaleString('es-MX') } } }
            }
        });
    }

    // Insights
    renderInsights(avgInc, avgExp, savingsRate, topCat, savings);
    analyticsChartsCreated = true;
};

function renderInsights(avgInc, avgExp, savingsRate, topCat, savings) {
    const grid = document.getElementById('insights-grid');
    if (!grid) return;
    const bestMonth = savings.indexOf(Math.max(...savings));
    const worstMonth = savings.indexOf(Math.min(...savings));
    const incTrend = financialData.monthly.ingresos[11] > financialData.monthly.ingresos[10] ? 'al alza' : 'a la baja';
    const insights = [
        { title: '💰 Mejor Mes de Ahorro', text: `Tu mejor mes fue ${CHART_MONTHS[bestMonth]} con un ahorro de $${savings[bestMonth].toLocaleString('es-MX')}. ¡Sigue así!` },
        { title: '📉 Mes con Menor Ahorro', text: `${CHART_MONTHS[worstMonth]} fue tu mes más difícil con $${savings[worstMonth].toLocaleString('es-MX')} de ahorro. Revisa tus gastos de ese período.` },
        { title: '🏷️ Mayor Categoría de Gasto', text: `"${topCat[0]}" representa el ${topCat[1].percentage}% de tus gastos con $${topCat[1].amount.toLocaleString('es-MX')} mensuales.` },
        { title: '📊 Tasa de Ahorro', text: `Tu tasa de ahorro es del ${savingsRate}%. ${parseFloat(savingsRate) > 20 ? '¡Excelente! Estás por encima del promedio recomendado.' : 'La meta recomendada es del 20%.'}` },
        { title: '📈 Tendencia de Ingresos', text: `Tus ingresos van ${incTrend}. El último mes registraste $${financialData.monthly.ingresos[11].toLocaleString('es-MX')}.` },
        { title: '🎯 Consejo Financiero', text: `Considera automatizar tu ahorro. Con tu ingreso promedio de $${avgInc.toLocaleString('es-MX', { maximumFractionDigits: 0 })}, podrías ahorrar $${(avgInc * 0.2).toLocaleString('es-MX', { maximumFractionDigits: 0 })} mensuales (20%).` },
    ];
    grid.innerHTML = insights.map(i => `<div class="insight-item"><div class="insight-title">${i.title}</div><div class="insight-text">${i.text}</div></div>`).join('');
}

// ==================== METAS: Savings Trend ====================
let metasSavingsChart = null;

window.initMetasSavingsChart = function () {
    if (metasSavingsChart) metasSavingsChart.destroy();
    const ctx = document.getElementById('metas-savings-trend');
    if (!ctx) return;
    const cumulative = [];
    const monthlySavings = financialData.monthly.ingresos.map((inc, i) => inc - financialData.monthly.gastos[i]);
    let sum = 0;
    monthlySavings.forEach(s => { sum += s; cumulative.push(sum); });

    const grad = ctx.getContext('2d').createLinearGradient(0, 0, 0, 280);
    grad.addColorStop(0, 'rgba(139, 92, 246, 0.3)');
    grad.addColorStop(1, 'rgba(139, 92, 246, 0.0)');

    metasSavingsChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: CHART_MONTHS,
            datasets: [{ label: 'Ahorro Acumulado', data: cumulative, borderColor: '#8b5cf6', backgroundColor: grad, borderWidth: 2.5, fill: true, tension: 0.4, pointRadius: 4, pointHoverRadius: 7, pointBackgroundColor: '#8b5cf6', pointBorderColor: '#0a0e1a', pointBorderWidth: 2 }]
        },
        options: {
            responsive: true, maintainAspectRatio: false,
            animation: { duration: 1200, easing: 'easeOutCubic' },
            scales: {
                x: { grid: { color: 'rgba(255,255,255,0.04)' } },
                y: { grid: { color: 'rgba(255,255,255,0.04)' }, ticks: { callback: v => '$' + (v / 1000).toFixed(0) + 'K' } }
            },
            plugins: { legend: { display: false }, tooltip: { callbacks: { label: ctx => 'Acumulado: $' + ctx.parsed.y.toLocaleString('es-MX') } } }
        }
    });
};
