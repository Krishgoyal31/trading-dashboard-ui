/**
 * Project: Trading Dashboard UI - Market News Specific JavaScript
 * Description: JavaScript for dynamic content and interactivity specific to the market news page.
 * Author: Your Name/AI Assistant
 */

document.addEventListener('DOMContentLoaded', () => {
    // Check if on the market news page before initializing
    if (!document.getElementById('news-container')) {
        return;
    }

    // --- Mock Data for Market News ---
    const mockNewsData = [
        {
            id: 1,
            category: 'Crypto',
            title: 'Bitcoin Hits New All-Time High Amidst Institutional Adoption',
            summary: 'BTC surged past previous records as major financial institutions announce increased allocation to digital assets, signaling growing mainstream acceptance.',
            imageUrl: 'https://images.unsplash.com/photo-1621360098555-467323861214?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1MDcxMzJ8MHwxfHNlYXJjaHwxfHxjcnlwdG8lMjBuZXdzfGVufDB8fHx8MTcwMDgxNzA0NXww&ixlib=rb-4.0.3&q=80&w=1080',
            date: '2 hours ago',
            source: 'CoinDesk',
            link: '#'
        },
        {
            id: 2,
            category: 'Stocks',
            title: 'Tech Giants Report Strong Earnings, Drive Market Up',
            summary: 'Leading technology companies exceeded Q3 revenue expectations, calming investor fears about inflation and boosting major indices.',
            imageUrl: 'https://images.unsplash.com/photo-1579532501066-ad2733d19129?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1MDcxMzJ8MHwxfHNlYXJjaHwxfHxzdG9jayUyMG1hcmtldCUyMG5ld3N8ZW58MHx8fHwxNzAwODE3MDQ2fDA&ixlib=rb-4.0.4&q=80&w=1080',
            date: '5 hours ago',
            source: 'Bloomberg',
            link: '#'
        },
        {
            id: 3,
            category: 'Forex',
            title: 'USD Strengthens Against Euro as ECB Hints at Rate Pause',
            summary: 'The US Dollar gained ground against the Euro after recent comments from the European Central Bank suggested a potential pause in interest rate hikes.',
            imageUrl: 'https://images.unsplash.com/photo-1526620577903-832869094772?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1MDcxMzJ8MHwxfHNlYXJjaHwxfHxmb3JleCUyMHRyYWRpbmclMjBuZXdzfGVufDB8fHx8MTcwMDgxNzA0N3ww&ixlib=rb-4.0.4&q=80&w=1080',
            date: '1 day ago',
            source: 'Reuters',
            link: '#'
        },
        {
            id: 4,
            category: 'Crypto',
            title: 'Ethereum Upgrade Successful, Network Fees Drop',
            summary: 'The latest Ethereum network upgrade has been successfully implemented, leading to a significant reduction in transaction fees and increased efficiency.',
            imageUrl: 'https://images.unsplash.com/photo-1628162294107-1b0337856e1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1MDcxMzJ8MHwxfHNlYXJjaHwxfHxlYnRoZXJlYXVtJTIwbmewc3wxNzAwODE3MDQ5fDA&ixlib=rb-4.0.4&q=80&w=1080',
            date: '2 days ago',
            source: 'CryptoNews',
            link: '#'
        },
        {
            id: 5,
            category: 'Stocks',
            title: 'Automotive Sector Faces Supply Chain Headwinds',
            summary: 'Global chip shortages and rising raw material costs continue to impact the automotive industry, with several manufacturers adjusting production forecasts.',
            imageUrl: 'https://images.unsplash.com/photo-1544605963-c35c3c0ef26d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1MDcxMzJ8MHwxfHxhdXRvJTIwc3RvY2tzfGVufDB8fHx8MTcwMDgxNzA1MHww&ixlib=rb-4.0.4&q=80&w=1080',
            date: '3 days ago',
            source: 'Wall Street Journal',
            link: '#'
        },
        {
            id: 6,
            category: 'Forex',
            title: 'Japanese Yen Weakens on Dovish BOJ Stance',
            summary: 'The Japanese Yen experienced further depreciation after the Bank of Japan reaffirmed its commitment to ultra-loose monetary policy, contrasting with global tightening trends.',
            imageUrl: 'https://images.unsplash.com/photo-1582211977797-094155b46e31?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w1MDcxMzJ8MHwxfHxqYXBhbmVzZSUyMHllbnwwfHx8fDE3MDA4MTcwNTF8MA&ixlib=rb-4.0.4&q=80&w=1080',
            date: '4 days ago',
            source: 'FX Street',
            link: '#'
        }
    ];

    let currentNewsFilter = 'all';

    // --- Render Functions ---
    /**
     * Renders news articles based on the current filter.
     */
    function renderMarketNews() {
        const newsContainer = document.getElementById('news-container');
        if (!newsContainer) return;

        newsContainer.innerHTML = ''; // Clear existing news

        const filteredNews = mockNewsData.filter(news =>
            currentNewsFilter === 'all' || news.category.toLowerCase() === currentNewsFilter
        );

        if (filteredNews.length === 0) {
            newsContainer.innerHTML = `<p style="text-align: center; color: var(--color-text-secondary);">No news found for "${currentNewsFilter}" category.</p>`;
            return;
        }

        filteredNews.forEach(news => {
            const newsCard = document.createElement('div');
            newsCard.classList.add('news-card');
            newsCard.setAttribute('data-category', news.category.toLowerCase());

            newsCard.innerHTML = `
                <img src="${news.imageUrl}" alt="${news.title}" class="news-card__image">
                <div class="news-card__content">
                    <span class="news-card__category">${news.category}</span>
                    <h4 class="news-card__title">${news.title}</h4>
                    <div class="news-card__meta">
                        <span class="news-card__date">${news.date}</span>
                        <span class="news-card__source">${news.source}</span>
                    </div>
                    <p class="news-card__summary">${news.summary}</p>
                    <a href="${news.link}" class="news-card__read-more" target="_blank" rel="noopener noreferrer">Read More <i class="fas fa-arrow-right"></i></a>
                </div>
            `;
            newsContainer.appendChild(newsCard);
        });
    }

    // --- Event Listeners and Initializations ---

    // Initialize news articles
    renderMarketNews();

    // News filter buttons
    const newsFilterButtons = document.querySelector('.news-filters');
    if (newsFilterButtons) {
        newsFilterButtons.addEventListener('click', (e) => {
            const target = e.target;
            if (target.classList.contains('chart-btn')) { // Re-using chart-btn style
                // Remove active from all buttons
                newsFilterButtons.querySelectorAll('.chart-btn').forEach(btn => btn.classList.remove('active'));
                // Add active to the clicked button
                target.classList.add('active');
                // Update filter and re-render news
                currentNewsFilter = target.dataset.filter;
                renderMarketNews();
            }
        });
    }
});