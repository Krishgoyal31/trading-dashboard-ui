/**
 * Project: Trading Dashboard UI - Portfolio Specific JavaScript
 * Description: JavaScript for dynamic content and interactivity specific to the portfolio page.
 * Author: Your Name/AI Assistant
 */

document.addEventListener('DOMContentLoaded', () => {
    // Check if on the portfolio page before initializing
    if (!document.getElementById('portfolio-total-value')) {
        return;
    }

    // --- Global Variables (Portfolio specific) ---
    let portfolioDistributionChartInstance = null; // Chart.js instance for asset distribution
    window.portfolioDistributionChartInstance = portfolioDistributionChartInstance; // Expose globally for common.js

    // --- Mock Data ---
    const mockPortfolioHoldings = [
        { id: 'BTC', name: 'Bitcoin', quantity: 0.5, avgBuyPrice: 58000.00, currentPrice: 65000.75 },
        { id: 'ETH', name: 'Ethereum', quantity: 3.2, avgBuyPrice: 2800.00, currentPrice: 3200.50 },
        { id: 'ADA', name: 'Cardano', quantity: 1500, avgBuyPrice: 0.35, currentPrice: 0.45 },
        { id: 'SOL', name: 'Solana', quantity: 10, avgBuyPrice: 120.00, currentPrice: 150.20 },
        { id: 'XRP', name: 'Ripple', quantity: 5000, avgBuyPrice: 0.60, currentPrice: 0.58 },
    ];

    const mockTransactionHistory = [
        { date: '2023-10-26', asset: 'BTC', type: 'Buy', quantity: 0.2, price: 62000.00, total: 12400.00 },
        { date: '2023-10-25', asset: 'ETH', type: 'Buy', quantity: 1.0, price: 3100.00, total: 3100.00 },
        { date: '2023-10-24', asset: 'ADA', type: 'Buy', quantity: 500, price: 0.40, total: 200.00 },
        { date: '2023-10-23', asset: 'XRP', type: 'Sell', quantity: 1000, price: 0.62, total: 620.00 },
        { date: '2023-10-22', asset: 'SOL', type: 'Buy', quantity: 2, price: 145.00, total: 290.00 },
    ];

    // --- Utility Functions ---
    /**
     * Gets theme-dependent Chart.js colors for the portfolio distribution chart.
     * Exposed globally for common.js to call during theme changes.
     */
    window.getPortfolioChartColors = function() {
        const style = getComputedStyle(document.body);
        return [
            style.getPropertyValue('--chart-color-1'),
            style.getPropertyValue('--chart-color-2'),
            style.getPropertyValue('--chart-color-3'),
            style.getPropertyValue('--chart-color-4'),
            style.getPropertyValue('--chart-color-5'),
            style.getPropertyValue('--chart-color-6'),
            style.getPropertyValue('--chart-color-7'),
            style.getPropertyValue('--chart-color-8'),
        ];
    }

    // --- Calculations ---
    function calculatePortfolioSummary() {
        let totalValue = 0;
        let totalInvested = 0;
        let pnlToday = 0; // This would typically come from an API based on last 24h performance

        mockPortfolioHoldings.forEach(holding => {
            const currentValue = holding.quantity * holding.currentPrice;
            const investedValue = holding.quantity * holding.avgBuyPrice;
            totalValue += currentValue;
            totalInvested += investedValue;
            // For simplicity, we'll just generate a random P/L for today based on 0.5% fluctuation
            pnlToday += (holding.quantity * (holding.currentPrice * (1 + (Math.random() - 0.5) * 0.005) - holding.currentPrice));
        });

        const pnlAllTime = totalValue - totalInvested;

        return {
            totalValue: totalValue,
            pnlAllTime: pnlAllTime,
            pnlToday: pnlToday // Simplified random P/L for demonstration
        };
    }

    // --- Render Functions ---

    /**
     * Renders the portfolio summary cards.
     */
    function renderPortfolioSummary() {
        const { totalValue, pnlAllTime, pnlToday } = calculatePortfolioSummary();

        document.getElementById('portfolio-total-value').textContent = `$${totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

        const pnlAllTimeElement = document.getElementById('portfolio-pnl-alltime');
        pnlAllTimeElement.textContent = `${pnlAllTime >= 0 ? '+' : ''}$${pnlAllTime.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        pnlAllTimeElement.classList.toggle('positive', pnlAllTime >= 0);
        pnlAllTimeElement.classList.toggle('negative', pnlAllTime < 0);

        const pnlTodayElement = document.getElementById('portfolio-pnl-today');
        pnlTodayElement.textContent = `${pnlToday >= 0 ? '+' : ''}$${pnlToday.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        pnlTodayElement.classList.toggle('positive', pnlToday >= 0);
        pnlTodayElement.classList.toggle('negative', pnlToday < 0);
    }

    /**
     * Renders the current holdings table.
     */
    function renderHoldings() {
        const holdingsBody = document.getElementById('holdings-body');
        if (!holdingsBody) return;

        holdingsBody.innerHTML = '';

        mockPortfolioHoldings.forEach(holding => {
            const currentValue = holding.quantity * holding.currentPrice;
            const investedValue = holding.quantity * holding.avgBuyPrice;
            const pnl = currentValue - investedValue;
            const pnlPercentage = (investedValue !== 0) ? (pnl / investedValue) * 100 : 0; // Avoid division by zero

            const pnlClass = pnl >= 0 ? 'change-positive' : 'change-negative';
            const pnlSign = pnl >= 0 ? '+' : '';

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <span class="asset-name">${holding.name}</span>
                    <span class="asset-symbol">${holding.id}</span>
                </td>
                <td>${holding.quantity.toFixed(4)}</td>
                <td>$${holding.avgBuyPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td>$${holding.currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td>$${currentValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td class="${pnlClass}">
                    ${pnlSign}$${pnl.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} (${pnlSign}${pnlPercentage.toFixed(2)}%)
                </td>
            `;
            holdingsBody.appendChild(row);
        });
    }

    /**
     * Renders the transaction history table.
     */
    function renderTransactionHistory() {
        const transactionsBody = document.getElementById('transactions-body');
        if (!transactionsBody) return;

        transactionsBody.innerHTML = '';

        mockTransactionHistory.sort((a, b) => new Date(b.date) - new Date(a.date)); // Sort by date descending

        mockTransactionHistory.forEach(transaction => {
            const total = transaction.quantity * transaction.price;
            const typeClass = transaction.type === 'Buy' ? 'change-positive' : 'change-negative';

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${transaction.date}</td>
                <td>${transaction.asset}</td>
                <td class="${typeClass}">${transaction.type}</td>
                <td>${transaction.quantity.toFixed(4)}</td>
                <td>$${transaction.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td>$${total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
            `;
            transactionsBody.appendChild(row);
        });
    }

    /**
     * Initializes the asset distribution donut chart.
     */
    function initAssetDistributionChart() {
        const ctx = document.getElementById('asset-distribution-chart');
        if (!ctx) return;

        const chartLabels = mockPortfolioHoldings.map(h => h.name);
        const chartDataValues = mockPortfolioHoldings.map(h => h.quantity * h.currentPrice);
        const backgroundColors = window.getPortfolioChartColors(); // Get theme-dependent colors
        const textColor = getComputedStyle(document.body).getPropertyValue('--color-text-primary');

        portfolioDistributionChartInstance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: chartLabels,
                datasets: [{
                    data: chartDataValues,
                    backgroundColor: backgroundColors,
                    borderColor: getComputedStyle(document.body).getPropertyValue('--color-card-bg'), // Border color from CSS variable
                    borderWidth: 2,
                    hoverOffset: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%', // Make it a donut chart
                plugins: {
                    legend: {
                        position: 'right',
                        labels: {
                            color: textColor, // Label color from CSS variable
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                let label = context.label || '';
                                if (label) {
                                    label += ': ';
                                }
                                if (context.parsed !== null) {
                                    label += `$${context.parsed.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
                                }
                                return label;
                            }
                        }
                    }
                }
            }
        });
        window.portfolioDistributionChartInstance = portfolioDistributionChartInstance; // Expose the instance globally
    }

    /**
     * Updates Chart.js colors for the portfolio chart based on the current theme.
     * Exposed globally for common.js.
     */
    window.updatePortfolioChartColors = function(chart) {
        if (!chart) return;
        const colors = window.getPortfolioChartColors();
        const textColor = getComputedStyle(document.body).getPropertyValue('--color-text-primary');
        const cardBgColor = getComputedStyle(document.body).getPropertyValue('--color-card-bg');

        chart.data.datasets[0].backgroundColor = colors;
        chart.data.datasets[0].borderColor = cardBgColor; // Update border color as well
        chart.options.plugins.legend.labels.color = textColor;
        chart.update();
    };


    // --- Simulation Functions ---
    /**
     * Simulates live price updates for holdings.
     */
    function simulateHoldingsUpdates() {
        mockPortfolioHoldings.forEach(holding => {
            const volatility = Math.random() * 0.005; // Up to 0.5% change
            holding.currentPrice *= (1 + (Math.random() - 0.5) * volatility * 2);
            holding.currentPrice = Math.max(0.01, holding.currentPrice); // Prevent price from going zero or negative
        });
        renderPortfolioSummary();
        renderHoldings();
        updateAssetDistributionChart();
    }

    /**
     * Updates the data in the asset distribution chart.
     */
    function updateAssetDistributionChart() {
        if (portfolioDistributionChartInstance) {
            const chartDataValues = mockPortfolioHoldings.map(h => h.quantity * h.currentPrice);
            portfolioDistributionChartInstance.data.datasets[0].data = chartDataValues;
            portfolioDistributionChartInstance.update();
        }
    }


    // --- Event Listeners and Initializations ---

    // Initial renders
    renderPortfolioSummary();
    renderHoldings();
    renderTransactionHistory();
    initAssetDistributionChart();

    // Simulate updates every few seconds
    setInterval(simulateHoldingsUpdates, 5000); // Update holdings and summary every 5 seconds

    // "View All" button for transactions (simple alert for now)
    const viewAllTransactionsBtn = document.getElementById('view-all-transactions-btn');
    if (viewAllTransactionsBtn) {
        viewAllTransactionsBtn.addEventListener('click', () => {
            alert('Displaying all transactions... (This would navigate to a dedicated transactions page in a full app)');
        });
    }
});