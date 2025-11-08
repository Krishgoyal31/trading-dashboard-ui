/**
 * Project: Trading Dashboard UI - Dashboard Specific JavaScript
 * Description: JavaScript for dynamic content and interactivity specific to the main dashboard page.
 * Author: Your Name/AI Assistant
 */

document.addEventListener('DOMContentLoaded', () => {
    // Check if on the dashboard page before initializing
    if (!document.getElementById('main-chart')) {
        return;
    }

    // --- Global Variables (Dashboard specific) ---
    let chartInstance; // Local reference for Chart.js instance
    window.tradingChartInstance = chartInstance; // Expose globally for common.js
    let currentChartTimeframe = '1H'; // Default timeframe
    const sparklineDataPoints = 11; // Number of points for CSS sparkline clip-path (p0 to p10)

    // --- Mock Data ---
    const mockWatchlistData = [
        { name: 'Bitcoin', symbol: 'BTC', price: 65000.75, change: 2.34, sparkline: generateSparklineData(sparklineDataPoints) },
        { name: 'Ethereum', symbol: 'ETH', price: 3200.50, change: -1.89, sparkline: generateSparklineData(sparklineDataPoints) },
        { name: 'Cardano', symbol: 'ADA', price: 0.45, change: 5.12, sparkline: generateSparklineData(sparklineDataPoints) },
        { name: 'Solana', symbol: 'SOL', price: 150.20, change: 3.01, sparkline: generateSparklineData(sparklineDataPoints) },
        { name: 'Ripple', symbol: 'XRP', price: 0.58, change: -0.75, sparkline: generateSparklineData(sparklineDataPoints) },
        { name: 'Dogecoin', symbol: 'DOGE', price: 0.15, change: 1.22, sparkline: generateSparklineData(sparklineDataPoints) },
        { name: 'Litecoin', symbol: 'LTC', price: 85.30, change: -0.33, sparkline: generateSparklineData(sparklineDataPoints) },
    ];

    const mockStatsData = {
        totalBalance: 125000.67,
        profitLoss: 8750.32,
        activeTrades: 7
    };

    // --- Chart.js Functions ---
    /**
     * Generates random sparkline data points for a visual representation.
     * @param {number} length - The number of data points to generate.
     * @returns {number[]} An array of numbers between 0 and 100.
     */
    function generateSparklineData(length) {
        const data = [];
        let lastValue = Math.random() * 50 + 25; // Start somewhere in the middle
        for (let i = 0; i < length; i++) {
            const change = (Math.random() - 0.5) * 20; // Change between -10 and 10
            lastValue = Math.max(0, Math.min(100, lastValue + change)); // Keep between 0 and 100
            data.push(Math.round(lastValue));
        }
        return data;
    }

    /**
     * Gets theme-dependent Chart.js colors for the main chart.
     * Exposed globally for common.js to call during theme changes.
     */
    window.getDashboardChartColors = function() {
        const style = getComputedStyle(document.body);
        return {
            borderColor: style.getPropertyValue('--color-primary'),
            backgroundColor: `rgba(${style.getPropertyValue('--color-primary-rgb')}, 0.2)`,
            gridColor: `rgba(${style.getPropertyValue('--color-text-secondary-rgb')}, 0.2)`,
            textColor: style.getPropertyValue('--color-text-primary')
        };
    }

    /**
     * Initializes the main trading chart.
     */
    function initMainChart() {
        const ctx = document.getElementById('main-chart');
        if (!ctx) return; // Should not happen given the outer check, but good practice

        const colors = window.getDashboardChartColors();

        chartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: [], // Will be filled by updateMainChart
                datasets: [{
                    label: 'BTC/USD Price',
                    data: [], // Will be filled by updateMainChart
                    borderColor: colors.borderColor,
                    backgroundColor: colors.backgroundColor,
                    tension: 0.4,
                    fill: true,
                    pointRadius: 0 // Hide individual points
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    x: {
                        grid: {
                            color: colors.gridColor,
                            drawBorder: false
                        },
                        ticks: {
                            color: colors.textColor,
                            maxRotation: 45,
                            minRotation: 45
                        }
                    },
                    y: {
                        grid: {
                            color: colors.gridColor,
                            drawBorder: false
                        },
                        ticks: {
                            color: colors.textColor,
                            callback: function(value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    }
                },
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: colors.borderColor, // Use primary color for tooltip background
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        caretSize: 0,
                        cornerRadius: 8,
                        displayColors: false,
                        callbacks: {
                            title: (context) => context[0].label,
                            label: (context) => `Price: $${context.parsed.y.toFixed(2)}`
                        }
                    }
                }
            }
        });
        window.tradingChartInstance = chartInstance; // Expose the instance globally
        updateMainChart(currentChartTimeframe); // Load initial data
    }

    /**
     * Updates Chart.js colors based on the current theme.
     * Exposed globally for common.js to call during theme change.
     */
    window.updateDashboardChartColors = function(chart) {
        const colors = window.getDashboardChartColors(); // Call global getDashboardChartColors
        if (chart && chart.data && chart.data.datasets && chart.options) {
            chart.data.datasets[0].borderColor = colors.borderColor;
            chart.data.datasets[0].backgroundColor = colors.backgroundColor;
            chart.options.scales.x.grid.color = colors.gridColor;
            chart.options.scales.x.ticks.color = colors.textColor;
            chart.options.scales.y.grid.color = colors.gridColor;
            chart.options.scales.y.ticks.color = colors.textColor;
            chart.options.plugins.tooltip.backgroundColor = colors.borderColor;
        }
    }

    /**
     * Generates mock chart data for a given timeframe.
     * @param {string} timeframe - '1H', '4H', '1D', '1W', '1M'
     * @returns {{labels: string[], data: number[]}} Generated labels and data.
     */
    function generateRandomChartData(timeframe) {
        let count;
        let unit;
        let now = new Date();
        const startPrice = 60000 + Math.random() * 10000;
        let currentPrice = startPrice;
        const labels = [];
        const data = [];

        switch (timeframe) {
            case '1H': count = 60; unit = 'minute'; break;
            case '4H': count = 240; unit = 'minute'; break;
            case '1D': count = 24; unit = 'hour'; break;
            case '1W': count = 7; unit = 'day'; break;
            case '1M': count = 30; unit = 'day'; break;
            default: count = 60; unit = 'minute'; break;
        }

        for (let i = 0; i < count; i++) {
            let labelDate = new Date(now);
            if (unit === 'minute') labelDate.setMinutes(now.getMinutes() - (count - 1 - i));
            if (unit === 'hour') labelDate.setHours(now.getHours() - (count - 1 - i));
            if (unit === 'day') labelDate.setDate(now.getDate() - (count - 1 - i));

            labels.push(labelDate.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit',
                ...(unit === 'day' && { month: 'short', day: 'numeric' })
            }));

            const volatility = Math.random() * 0.005; // 0.5% volatility
            currentPrice *= (1 + (Math.random() - 0.5) * volatility * 2);
            data.push(currentPrice);
        }
        return { labels, data };
    }

    /**
     * Updates the main chart with new data based on the selected timeframe.
     * @param {string} timeframe - The selected timeframe (e.g., '1H', '1D').
     */
    function updateMainChart(timeframe) {
        currentChartTimeframe = timeframe;
        const { labels, data } = generateRandomChartData(timeframe);

        if (chartInstance) {
            chartInstance.data.labels = labels;
            chartInstance.data.datasets[0].data = data;
            chartInstance.update();
        }
    }

    // --- Render Functions ---

    /**
     * Renders the stats summary cards with mock data.
     */
    function renderStatsSummary() {
        const totalBalanceElement = document.getElementById('total-balance');
        const profitLossElement = document.getElementById('profit-loss');
        const activeTradesElement = document.getElementById('active-trades');

        if (totalBalanceElement) {
            totalBalanceElement.textContent = `$${mockStatsData.totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        }
        if (profitLossElement) {
            const pnlValue = mockStatsData.profitLoss.toLocaleString('en-US', { signDisplay: 'exceptZero', minimumFractionDigits: 2, maximumFractionDigits: 2 });
            profitLossElement.textContent = `${mockStatsData.profitLoss >= 0 ? '+' : ''}$${pnlValue}`; // Prepend + for positive
            profitLossElement.classList.toggle('positive', mockStatsData.profitLoss >= 0);
            profitLossElement.classList.toggle('negative', mockStatsData.profitLoss < 0);
        }
        if (activeTradesElement) {
            activeTradesElement.textContent = mockStatsData.activeTrades;
        }
    }

    /**
     * Renders the watchlist table with mock data.
     */
    function renderWatchlist() {
        const watchlistBody = document.getElementById('watchlist-body');
        if (!watchlistBody) return;

        watchlistBody.innerHTML = ''; // Clear existing rows

        mockWatchlistData.forEach(asset => {
            const row = document.createElement('tr');

            const changeClass = asset.change >= 0 ? 'change-positive' : 'change-negative';
            const changeSign = asset.change >= 0 ? '+' : '';

            // Generate sparkline CSS variables dynamically
            let sparklineStyle = '';
            asset.sparkline.forEach((value, index) => {
                // Invert value for clip-path (0% is top, 100% is bottom)
                sparklineStyle += `--p${index}: ${100 - value}%;`;
            });

            row.innerHTML = `
                <td>
                    <span class="asset-name">${asset.name}</span>
                    <span class="asset-symbol">${asset.symbol}</span>
                </td>
                <td class="price">$${asset.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td class="${changeClass}">${changeSign}${asset.change.toFixed(2)}%</td>
                <td>
                    <div class="sparkline ${asset.change < 0 ? 'negative' : ''}" style="${sparklineStyle}" aria-label="Sparkline for ${asset.name} with ${asset.change.toFixed(2)}% change"></div>
                </td>
                <td class="action-buttons">
                    <button class="buy-btn" data-symbol="${asset.symbol}" title="Buy ${asset.name}"><i class="fas fa-arrow-up"></i></button>
                    <button class="sell-btn" data-symbol="${asset.symbol}" title="Sell ${asset.name}"><i class="fas fa-arrow-down"></i></button>
                    <button class="info-btn" data-symbol="${asset.symbol}" title="View Details for ${asset.name}"><i class="fas fa-info-circle"></i></button>
                </td>
            `;
            watchlistBody.appendChild(row);
        });

        // Add event listeners for action buttons
        watchlistBody.querySelectorAll('.buy-btn').forEach(btn => {
            btn.addEventListener('click', (e) => alert(`Buying ${e.currentTarget.dataset.symbol}!`));
        });
        watchlistBody.querySelectorAll('.sell-btn').forEach(btn => {
            btn.addEventListener('click', (e) => alert(`Selling ${e.currentTarget.dataset.symbol}!`));
        });
        watchlistBody.querySelectorAll('.info-btn').forEach(btn => {
            btn.addEventListener('click', (e) => alert(`Viewing details for ${e.currentTarget.dataset.symbol}...`));
        });
    }

    // --- Simulation Functions ---
    /**
     * Simulates continuous updates for the main chart data.
     */
    function simulateChartDataUpdate() {
        if (chartInstance && chartInstance.data.datasets[0].data.length > 0) {
            const oldData = [...chartInstance.data.datasets[0].data];
            const lastPrice = oldData[oldData.length - 1];
            const change = (Math.random() - 0.5) * (lastPrice * 0.001); // Small random change
            const newPrice = lastPrice + change;

            oldData.shift(); // Remove oldest data point
            oldData.push(newPrice); // Add new data point

            chartInstance.data.datasets[0].data = oldData;
            chartInstance.update('none'); // 'none' for smooth animation without re-drawing scales
        }
    }

    /**
     * Simulates changes to stats data.
     */
    function simulateStatsChanges() {
        mockStatsData.totalBalance += (Math.random() - 0.5) * 1000; // Fluctuate balance
        mockStatsData.profitLoss += (Math.random() - 0.5) * 200; // Fluctuate P/L
        mockStatsData.activeTrades = Math.max(0, mockStatsData.activeTrades + Math.round(Math.random() - 0.5)); // Fluctuate active trades

        // Keep values realistic
        mockStatsData.totalBalance = Math.max(10000, mockStatsData.totalBalance);
        mockStatsData.profitLoss = Math.min(20000, Math.max(-10000, mockStatsData.profitLoss));

        renderStatsSummary();
    }

    /**
     * Simulates price and change updates for watchlist assets.
     */
    function simulateWatchlistChanges() {
        mockWatchlistData.forEach(asset => {
            const priceChangeFactor = (Math.random() - 0.5) * 0.02; // Up to 1% change
            asset.price *= (1 + priceChangeFactor);
            asset.change = asset.change + (Math.random() - 0.5) * 0.5; // Fluctuate change %

            // Keep within reasonable bounds
            asset.price = Math.max(0.01, asset.price);
            asset.change = Math.min(10, Math.max(-10, asset.change));

            // Update sparkline data
            asset.sparkline.shift(); // Remove oldest point
            const lastSparklineValue = asset.sparkline[asset.sparkline.length - 1];
            const sparklineChange = (Math.random() - 0.5) * 10;
            const newSparklineValue = Math.max(0, Math.min(100, lastSparklineValue + sparklineChange));
            asset.sparkline.push(newSparklineValue);
        });
        renderWatchlist();
    }

    // --- Event Listeners and Initializations ---
    // Only run dashboard-specific initializations if on the dashboard page
    if (document.getElementById('main-chart')) {
        // Initialize Chart.js
        initMainChart();

        // Chart timeframe buttons
        const chartTimeframeButtons = document.getElementById('chart-timeframes');
        if (chartTimeframeButtons) {
            chartTimeframeButtons.addEventListener('click', (e) => {
                const target = e.target;
                if (target.classList.contains('chart-btn')) {
                    // Remove active from all buttons
                    chartTimeframeButtons.querySelectorAll('.chart-btn').forEach(btn => btn.classList.remove('active'));
                    // Add active to the clicked button
                    target.classList.add('active');
                    // Update chart
                    updateMainChart(target.dataset.timeframe);
                }
            });
        }

        // Render initial data
        renderStatsSummary();
        renderWatchlist();

        // Start simulations for real-time feel
        setInterval(simulateChartDataUpdate, 2000); // Update main chart every 2 seconds
        setInterval(simulateStatsChanges, 5000); // Update stats every 5 seconds
        setInterval(simulateWatchlistChanges, 3000); // Update watchlist every 3 seconds
    }

    // "Add Asset" button functionality (only present on dashboard)
    const addAssetButton = document.getElementById('add-asset-btn');
    if (addAssetButton) {
        addAssetButton.addEventListener('click', () => {
            alert('Add Asset feature coming soon!');
            // In a real application, this would open a modal or navigate to an add asset page
        });
    }
});