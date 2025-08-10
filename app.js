// app.js
console.log('App loaded. Ready for NGFX logic.');

const settingsForm = document.getElementById('settings-form');

// Major pairs data (static for now)
const majorPairsData = [
  { symbol: 'EUR/USD', price: '1.0847', pct: 0.21, pip: 0.0023 },
  { symbol: 'GBP/USD', price: '1.2634', pct: -0.35, pip: -0.0045 },
  { symbol: 'USD/JPY', price: '149.82', pct: 0.45, pip: 0.67 },
  { symbol: 'AUD/USD', price: '0.6789', pct: -0.18, pip: -0.0012 },
];

function renderMajorPairs() {
  const list = document.getElementById('major-pairs-list');
  if (!list) return;
  list.innerHTML = '';
  majorPairsData.forEach(pair => {
    const card = document.createElement('div');
    card.className = 'major-pair-card';
    card.innerHTML = `
      <div class="major-pair-info">
        <span class="major-pair-symbol">${pair.symbol}</span>
        <span class="major-pair-price">${pair.price}</span>
      </div>
      <div class="major-pair-change">
        <span class="${pair.pct >= 0 ? 'pct-pos' : 'pct-neg'}">${pair.pct >= 0 ? '+' : ''}${pair.pct}%</span>
        <span class="${pair.pip >= 0 ? 'pip-pos' : 'pip-neg'}">${pair.pip >= 0 ? '+' : ''}${pair.pip}</span>
      </div>
    `;
    list.appendChild(card);
  });
}

// Settings form logic (handles personal info and preferences)
if (settingsForm) {
  function loadSettings() {
    document.getElementById('user-name').value = localStorage.getItem('ngfx_name') || '';
    document.getElementById('fav-pair').value = localStorage.getItem('ngfx_fav_pair') || '';
    document.getElementById('style').value = localStorage.getItem('ngfx_style') || '';
    document.getElementById('bio').value = localStorage.getItem('ngfx_bio') || '';
    document.getElementById('theme').value = localStorage.getItem('ngfx_theme') || 'system';
    document.getElementById('notifications').checked = localStorage.getItem('ngfx_notifications') === 'true';
  }
  settingsForm.addEventListener('submit', function(e) {
    e.preventDefault();
    localStorage.setItem('ngfx_name', document.getElementById('user-name').value);
    localStorage.setItem('ngfx_fav_pair', document.getElementById('fav-pair').value);
    localStorage.setItem('ngfx_style', document.getElementById('style').value);
    localStorage.setItem('ngfx_bio', document.getElementById('bio').value);
    localStorage.setItem('ngfx_theme', document.getElementById('theme').value);
    localStorage.setItem('ngfx_notifications', document.getElementById('notifications').checked);
    alert('Settings saved!');
    updateDashboardWelcome();
    renderProfile();
    applyTheme();
  });
  document.querySelector('.settings-reset-btn').addEventListener('click', function() {
    localStorage.removeItem('ngfx_name');
    localStorage.removeItem('ngfx_fav_pair');
    localStorage.removeItem('ngfx_style');
    localStorage.removeItem('ngfx_bio');
    localStorage.removeItem('ngfx_theme');
    localStorage.removeItem('ngfx_notifications');
    settingsForm.reset();
    loadSettings();
    alert('Settings reset.');
    updateDashboardWelcome();
    renderProfile();
    applyTheme();
  });
  loadSettings();
  renderProfile();
}
// Profile display logic (summary only)
function renderProfile() {
  const name = localStorage.getItem('ngfx_name') || '-';
  const favPair = localStorage.getItem('ngfx_fav_pair') || '-';
  const favPairPrice = majorPairsData.find(p => p.symbol === favPair)?.price || '';
  const style = localStorage.getItem('ngfx_style') || '-';
  const bio = localStorage.getItem('ngfx_bio') || '-';
  document.getElementById('profile-name').textContent = name;
  document.getElementById('profile-fav-pair').textContent = favPair;
  document.getElementById('profile-fav-pair-price').textContent = favPairPrice ? `(${favPairPrice})` : '';
  document.getElementById('profile-style').textContent = style;
  document.getElementById('profile-bio').textContent = bio;
  // Avatar: use initials if name exists
  const avatar = document.getElementById('profile-avatar');
  if (avatar) {
    if (name && name !== '-') {
      const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
      avatar.textContent = initials;
    } else {
      avatar.textContent = '👤';
    }
  }
}

document.addEventListener('DOMContentLoaded', function() {
  const navBtns = document.querySelectorAll('.nav-btn');
  const sections = document.querySelectorAll('.ngfx-section');

  navBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      // Remove active from all
      navBtns.forEach(b => b.classList.remove('active'));
      sections.forEach(s => s.classList.remove('active'));
      // Add active to clicked
      this.classList.add('active');
      const target = this.getAttribute('data-target');
      document.getElementById(target).classList.add('active');
    });
  });

  // Personalized dashboard welcome
  function updateDashboardWelcome() {
    const name = localStorage.getItem('ngfx_name') || '';
    const welcomeSpan = document.getElementById('dashboard-welcome-name');
    if (welcomeSpan) {
      welcomeSpan.textContent = name ? `, ${name}` : '';
    }
  }

  // Call on load and after settings change
  updateDashboardWelcome();

  // Also update after saving settings
  if (settingsForm) {
    settingsForm.addEventListener('submit', function() {
      updateDashboardWelcome();
    });
  }

  // Dashboard nav card navigation
  const navCards = document.querySelectorAll('.ngfx-nav-card');
  navCards.forEach(card => {
    card.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = href.replace('#', '');
        // Switch section
        document.querySelectorAll('.ngfx-section').forEach(s => s.classList.remove('active'));
        const section = document.getElementById(target);
        if (section) section.classList.add('active');
        // Update bottom nav
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        const navBtn = document.querySelector(`.nav-btn[data-target='${target}']`);
        if (navBtn) navBtn.classList.add('active');
      }
    });
  });

  // Profile form logic
  const profileForm = document.getElementById('profile-form');
  function loadProfile() {
    document.getElementById('profile-name-input').value = localStorage.getItem('ngfx_name') || '';
    document.getElementById('profile-fav-pair').value = localStorage.getItem('ngfx_fav_pair') || '';
    document.getElementById('profile-style').value = localStorage.getItem('ngfx_style') || '';
    document.getElementById('profile-bio').value = localStorage.getItem('ngfx_bio') || '';
  }
  if (profileForm) {
    profileForm.addEventListener('submit', function(e) {
      e.preventDefault();
      localStorage.setItem('ngfx_name', document.getElementById('profile-name-input').value);
      localStorage.setItem('ngfx_fav_pair', document.getElementById('profile-fav-pair').value);
      localStorage.setItem('ngfx_style', document.getElementById('profile-style').value);
      localStorage.setItem('ngfx_bio', document.getElementById('profile-bio').value);
      alert('Profile saved!');
      renderProfile();
      updateDashboardWelcome();
    });
    document.querySelector('.profile-reset-btn').addEventListener('click', function() {
      localStorage.removeItem('ngfx_name');
      localStorage.removeItem('ngfx_fav_pair');
      localStorage.removeItem('ngfx_style');
      localStorage.removeItem('ngfx_bio');
      profileForm.reset();
      loadProfile();
      alert('Profile reset.');
      renderProfile();
      updateDashboardWelcome();
    });
    loadProfile();
  }

  // Market Position Tool logic
  const mpForm = document.getElementById('market-position-form');
  const mpResult = document.getElementById('mp-result');
  if (mpForm && mpResult) {
    mpForm.addEventListener('submit', function(e) {
      e.preventDefault();
      // Get values
      const pair = document.getElementById('mp-pair').value;
      const stopLoss = parseFloat(document.getElementById('mp-stoploss').value);
      const riskPercent = parseFloat(document.getElementById('mp-risk-percent').value);
      const balance = parseFloat(document.getElementById('mp-balance').value);
      if (!pair || !stopLoss || !riskPercent || !balance) {
        mpResult.style.display = 'block';
        mpResult.innerHTML = '<span style="color: var(--color-danger);">Please fill in all fields.</span>';
        return;
      }
      // Calculate risk per trade
      const risk = balance * (riskPercent / 100);
      // Pip value per lot
      let pipValue = 0.0001;
      if (pair.endsWith('JPY')) pipValue = 0.01;
      // Lot size formula
      // Lot size = risk / (stopLoss * pipValue * 100000)
      // 100,000 is standard lot size
      const lotSize = risk / (stopLoss * pipValue * 100000);
      if (lotSize > 0 && isFinite(lotSize)) {
        mpResult.style.display = 'block';
        mpResult.innerHTML = `<strong>Recommended Lot Size:</strong> <span style="color: var(--color-success); font-size:1.2em;">${lotSize.toFixed(2)}</span>`;
      } else {
        mpResult.style.display = 'block';
        mpResult.innerHTML = '<span style="color: var(--color-danger);">Invalid input or calculation error.</span>';
      }
    });
  }

  // Tool card logic
  const toolCards = document.querySelectorAll('.tool-card');
  const toolsHome = document.getElementById('tools-home');
  const toolMarketPosition = document.getElementById('tool-market-position');
  const toolMarketHours = document.getElementById('tool-market-hours');
  const mpBackBtn = document.getElementById('mp-back-btn');
  const mhBackBtn = document.getElementById('mh-back-btn');
  function hideAllToolPages() {
    if (toolMarketPosition) toolMarketPosition.style.display = 'none';
    if (toolMarketHours) toolMarketHours.style.display = 'none';
    if (toolsHome) toolsHome.style.display = 'none';
  }
  toolCards.forEach(card => {
    card.addEventListener('click', function() {
      const tool = this.getAttribute('data-tool');
      hideAllToolPages();
      if (tool === 'market-position') {
        if (toolMarketPosition) toolMarketPosition.style.display = 'block';
      } else if (tool === 'market-hours') {
        if (toolMarketHours) toolMarketHours.style.display = 'block';
        renderMarketHours();
      }
    });
  });
  if (mpBackBtn) {
    mpBackBtn.addEventListener('click', function() {
      hideAllToolPages();
      if (toolsHome) toolsHome.style.display = 'grid';
      document.getElementById('market-position-form').reset();
      document.getElementById('mp-result').style.display = 'none';
    });
  }
  if (mhBackBtn) {
    mhBackBtn.addEventListener('click', function() {
      hideAllToolPages();
      if (toolsHome) toolsHome.style.display = 'grid';
    });
  }

  // Market hours logic
  const markets = [
    { name: 'Sydney', tz: 'Australia/Sydney', open: 7, close: 16 },
    { name: 'Tokyo', tz: 'Asia/Tokyo', open: 9, close: 18 },
    { name: 'London', tz: 'Europe/London', open: 8, close: 17 },
    { name: 'New York', tz: 'America/New_York', open: 8, close: 17 },
  ];
  const marketHoursTable = document.getElementById('market-hours-table');
  function renderMarketHours() {
    const table = document.getElementById('market-hours-table');
    if (!table) return;
    const now = new Date();
    let html = `<table style='width:100%;border-collapse:collapse;'>
      <tr><th style='text-align:left;'>Market</th><th>Local Time</th><th>Status</th></tr>`;
    markets.forEach(m => {
      const local = new Date(now.toLocaleString('en-US', { timeZone: m.tz }));
      const hour = local.getHours();
      const min = local.getMinutes();
      const open = m.open;
      const close = m.close;
      const isOpen = hour >= open && hour < close;
      html += `<tr style='background:${isOpen ? "var(--color-bg-btn-reset-hover)" : "none"};'>
        <td>${m.name}</td>
        <td>${local.getHours().toString().padStart(2, '0')}:${local.getMinutes().toString().padStart(2, '0')}</td>
        <td style='color:${isOpen ? "var(--color-success)" : "var(--color-danger)"};font-weight:600;'>${isOpen ? 'Open' : 'Closed'}</td>
      </tr>`;
    });
    html += '</table>';
    table.innerHTML = html;
  }
  // Auto-update market hours every minute when open
  let mhInterval;
  function startMarketHoursInterval() {
    if (mhInterval) clearInterval(mhInterval);
    mhInterval = setInterval(() => {
      if (marketHoursTool && marketHoursTool.style.display === 'block') {
        renderMarketHours();
      }
    }, 60000);
  }
  startMarketHoursInterval();

  renderMajorPairs();
  renderProfile();

  // Initialize news feature
  if (document.getElementById('news-list')) {
    window.newsManager = new NewsManager();
  }

  // Initialize calendar feature
  if (document.getElementById('calendar-events')) {
    window.calendarManager = new CalendarManager();
  }

  // Theme switching logic
  function applyTheme() {
    const theme = localStorage.getItem('ngfx_theme') || 'system';
    const body = document.body;
    body.classList.remove('theme-light', 'theme-dark');
    if (theme === 'dark') {
      body.classList.add('theme-dark');
    } else if (theme === 'light') {
      body.classList.add('theme-light');
    } else {
      // system
      if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
        body.classList.add('theme-dark');
      } else {
        body.classList.add('theme-light');
      }
    }
  }
  // Listen for system theme changes if system is selected
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function() {
      if ((localStorage.getItem('ngfx_theme') || 'system') === 'system') {
        applyTheme();
      }
    });
  }
  // Call on load
  applyTheme();

  // Theme switching: update on theme select change
  const themeSelect = document.getElementById('theme');
  if (themeSelect) {
    themeSelect.addEventListener('change', function() {
      localStorage.setItem('ngfx_theme', themeSelect.value);
      applyTheme();
    });
  }

  // Custom number input logic for position tool
  document.querySelectorAll('.custom-number-input .num-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const targetId = this.getAttribute('data-target');
      const action = this.getAttribute('data-action');
      const input = document.getElementById(targetId);
      if (!input) return;
      let step = parseFloat(input.step) || 1;
      let min = input.min !== '' ? parseFloat(input.min) : -Infinity;
      let max = input.max !== '' ? parseFloat(input.max) : Infinity;
      let value = input.value !== '' ? parseFloat(input.value) : (min !== -Infinity ? min : 0);
      if (action === 'increment') {
        value += step;
      } else if (action === 'decrement') {
        value -= step;
      }
      value = Math.max(min, Math.min(max, value));
      input.value = value.toFixed(input.step && input.step < 1 ? 2 : 0);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });
});

// PWA installation prompt
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  console.log('PWA install prompt ready');
});

// News Feature Implementation
class NewsManager {
  constructor() {
    this.newsData = [];
    this.currentCategory = 'all';
    this.isLoading = false;
    this.init();
  }

  init() {
    this.bindEvents();
    this.loadNews();
  }

  bindEvents() {
    const categorySelect = document.getElementById('news-category');
    const refreshBtn = document.getElementById('refresh-news');
    const retryBtn = document.getElementById('retry-news');
    const searchInput = document.getElementById('news-search');

    if (categorySelect) {
      categorySelect.addEventListener('change', (e) => {
        this.currentCategory = e.target.value;
        this.filterNews();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        this.searchNews(e.target.value);
      });
    }

    if (refreshBtn) {
      refreshBtn.addEventListener('click', () => {
        this.loadNews();
      });
    }

    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        this.loadNews();
      });
    }
  }

  async loadNews() {
    this.setLoadingState(true);
    this.hideError();

    try {
      // Simulate API call with realistic forex news data
      const news = await this.fetchNewsData();
      this.newsData = news;
      this.renderNews();
      this.updateCategoryCounts();
      this.updateLastUpdated();
      this.setLoadingState(false);
    } catch (error) {
      console.error('Failed to load news:', error);
      this.showError();
      this.setLoadingState(false);
    }
  }

  async fetchNewsData() {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Return realistic forex and economic news data
    return [
      {
        id: 1,
        title: "EUR/USD Hits 3-Month High as ECB Signals Potential Rate Cut",
        summary: "The Euro strengthened against the US Dollar following comments from European Central Bank officials suggesting a possible interest rate reduction in the coming months.",
        category: "forex",
        source: "Reuters",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
        impact: "high"
      },
      {
        id: 2,
        title: "Federal Reserve Maintains Current Interest Rate Amid Inflation Concerns",
        summary: "The Fed kept rates unchanged at 5.25-5.50% while signaling continued vigilance on inflation, affecting USD strength across major pairs.",
        category: "central-bank",
        source: "Bloomberg",
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
        impact: "high"
      },
      {
        id: 3,
        title: "UK Inflation Data Shows Unexpected Drop, GBP/USD Volatility Expected",
        summary: "British inflation fell to 3.9% in November, below market expectations, potentially influencing Bank of England's monetary policy decisions.",
        category: "economic",
        source: "Financial Times",
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
        impact: "medium"
      },
      {
        id: 4,
        title: "Bank of Japan Maintains Ultra-Loose Policy, USD/JPY Approaches 150",
        summary: "BOJ kept interest rates at -0.1% and maintained yield curve control, leading to continued Yen weakness against major currencies.",
        category: "central-bank",
        source: "Nikkei",
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
        impact: "medium"
      },
      {
        id: 5,
        title: "Oil Prices Surge on Middle East Tensions, CAD Strengthens",
        summary: "Crude oil prices jumped 3% following geopolitical developments, boosting the Canadian Dollar as USD/CAD falls below 1.35.",
        category: "geopolitical",
        source: "MarketWatch",
        timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000), // 10 hours ago
        impact: "medium"
      },
      {
        id: 6,
        title: "Australian Employment Data Surprises to Upside, AUD/USD Rises",
        summary: "Australia added 61,500 jobs in November, well above forecasts, strengthening the Australian Dollar against the Greenback.",
        category: "economic",
        source: "Sydney Morning Herald",
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
        impact: "medium"
      },
      {
        id: 7,
        title: "Swiss National Bank Unexpectedly Holds Rates, CHF Gains",
        summary: "SNB maintained its policy rate at 1.75%, contrary to market expectations of a cut, leading to Swiss Franc appreciation.",
        category: "central-bank",
        source: "Swissinfo",
        timestamp: new Date(Date.now() - 14 * 60 * 60 * 1000), // 14 hours ago
        impact: "high"
      },
      {
        id: 8,
        title: "US Non-Farm Payrolls Report Due Friday, Major Volatility Expected",
        summary: "Traders brace for potential market-moving employment data, with consensus expecting 180K new jobs added in December.",
        category: "economic",
        source: "CNBC",
        timestamp: new Date(Date.now() - 16 * 60 * 60 * 1000), // 16 hours ago
        impact: "high"
      },
      {
        id: 9,
        title: "ECB President Lagarde Hints at Gradual Policy Normalization",
        summary: "European Central Bank President Christine Lagarde suggested a measured approach to policy changes, emphasizing data dependency in future decisions.",
        category: "central-bank",
        source: "Financial Times",
        timestamp: new Date(Date.now() - 18 * 60 * 60 * 1000), // 18 hours ago
        impact: "medium"
      },
      {
        id: 10,
        title: "Chinese Yuan Weakens as PBOC Adjusts Daily Fixing",
        summary: "The People's Bank of China set the daily reference rate weaker than expected, allowing the Yuan to depreciate against the US Dollar.",
        category: "central-bank",
        source: "South China Morning Post",
        timestamp: new Date(Date.now() - 20 * 60 * 60 * 1000), // 20 hours ago
        impact: "medium"
      }
    ];
  }

  setLoadingState(loading) {
    this.isLoading = loading;
    const loadingEl = document.getElementById('news-loading');
    const newsList = document.getElementById('news-list');
    
    if (loadingEl) loadingEl.style.display = loading ? 'flex' : 'none';
    if (newsList) newsList.style.display = loading ? 'none' : 'block';
  }

  showError() {
    const errorEl = document.getElementById('news-error');
    if (errorEl) errorEl.style.display = 'flex';
  }

  hideError() {
    const errorEl = document.getElementById('news-error');
    if (errorEl) errorEl.style.display = 'none';
  }

  filterNews() {
    const filteredNews = this.currentCategory === 'all' 
      ? this.newsData 
      : this.newsData.filter(news => news.category === this.currentCategory);
    
    this.renderNews(filteredNews);
    this.updateCategoryCounts();
  }

  updateCategoryCounts() {
    const categorySelect = document.getElementById('news-category');
    if (!categorySelect) return;

    // Update category counts
    const categories = ['all', 'forex', 'economic', 'central-bank', 'geopolitical'];
    categories.forEach(cat => {
      const option = categorySelect.querySelector(`option[value="${cat}"]`);
      if (option) {
        if (cat === 'all') {
          option.textContent = `All Categories (${this.newsData.length})`;
        } else {
          const count = this.newsData.filter(news => news.category === cat).length;
          option.textContent = `${cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ')} (${count})`;
        }
      }
    });
  }

  updateLastUpdated() {
    const lastUpdatedEl = document.getElementById('last-updated');
    if (lastUpdatedEl) {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      });
      lastUpdatedEl.textContent = `Last updated: ${timeString}`;
    }
  }

  searchNews(query) {
    if (!query.trim()) {
      this.filterNews();
      return;
    }

    const searchTerm = query.toLowerCase();
    const searchResults = this.newsData.filter(news => 
      news.title.toLowerCase().includes(searchTerm) ||
      news.summary.toLowerCase().includes(searchTerm) ||
      news.category.toLowerCase().includes(searchTerm) ||
      news.source.toLowerCase().includes(searchTerm)
    );

    this.renderNews(searchResults);
  }

  renderNews(newsToRender = null) {
    const newsList = document.getElementById('news-list');
    if (!newsList) return;

    const news = newsToRender || this.newsData;
    
    if (news.length === 0) {
      newsList.innerHTML = `
        <div class="ngfx-card" style="text-align: center; padding: 2rem;">
          <span class="ngfx-card-icon">📰</span>
          <div>
            <h3>No news available</h3>
            <p>No news articles found for the selected category.</p>
          </div>
        </div>
      `;
      return;
    }

    newsList.innerHTML = news.map(item => this.createNewsItem(item)).join('');
    
    // Add click handlers to news items
    this.addNewsItemHandlers();
    
    // Update dashboard preview
    this.updateDashboardPreview();
  }

  addNewsItemHandlers() {
    const newsItems = document.querySelectorAll('.news-item');
    newsItems.forEach(item => {
      item.addEventListener('click', () => {
        const newsId = item.getAttribute('data-news-id');
        const news = this.newsData.find(n => n.id == newsId);
        if (news) {
          this.showNewsDetail(news);
        }
      });
    });
  }

  showNewsDetail(news) {
    const modal = document.createElement('div');
    modal.className = 'news-modal';
    modal.innerHTML = `
      <div class="news-modal-content">
        <div class="news-modal-header">
          <h2>${news.title}</h2>
          <button class="news-modal-close">&times;</button>
        </div>
        <div class="news-modal-body">
          <p class="news-modal-summary">${news.summary}</p>
          <div class="news-modal-meta">
            <span class="news-modal-category">${news.category.replace('-', ' ')}</span>
            <span class="news-modal-source">${news.source}</span>
            <span class="news-modal-time">${this.getTimeAgo(news.timestamp)}</span>
          </div>
          <div class="news-modal-impact">
            <strong>Market Impact:</strong> 
            <span class="impact-${news.impact}">${news.impact.toUpperCase()}</span>
          </div>
        </div>
      </div>
    `;

    // Add close functionality
    const closeBtn = modal.querySelector('.news-modal-close');
    closeBtn.addEventListener('click', () => {
      document.body.removeChild(modal);
    });

    // Close on outside click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        document.body.removeChild(modal);
      }
    });

    document.body.appendChild(modal);
  }

  updateDashboardPreview() {
    const previewText = document.getElementById('news-preview-text');
    if (!previewText || this.newsData.length === 0) return;
    
    const latestNews = this.newsData[0];
    const timeAgo = this.getTimeAgo(latestNews.timestamp);
    previewText.textContent = `${latestNews.title.substring(0, 50)}... (${timeAgo})`;
  }

  createNewsItem(news) {
    const timeAgo = this.getTimeAgo(news.timestamp);
    const impactClass = news.impact === 'high' ? 'impact-high' : 'impact-medium';
    
    return `
      <div class="news-item ${impactClass}" data-news-id="${news.id}">
        <div class="news-item-header">
          <h3 class="news-item-title">${news.title}</h3>
          <span class="news-item-time">${timeAgo}</span>
        </div>
        <p class="news-item-summary">${news.summary}</p>
        <div class="news-item-meta">
          <span class="news-item-category">${news.category.replace('-', ' ')}</span>
          <span class="news-item-source">${news.source}</span>
        </div>
      </div>
    `;
  }

  getTimeAgo(timestamp) {
    const now = new Date();
    const diffMs = now - timestamp;
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 60) {
      return `${diffMins}m ago`;
    } else if (diffHours < 24) {
      return `${diffHours}h ago`;
    } else {
      return `${diffDays}d ago`;
    }
  }
}

// Economic Calendar Feature Implementation
class CalendarManager {
  constructor() {
    this.calendarData = [];
    this.currentDate = new Date();
    this.currentImpact = 'all';
    this.currentCurrency = 'all';
    this.isLoading = false;
    this.init();
  }

  init() {
    this.bindEvents();
    this.loadCalendar();
    this.updateDateDisplay();
  }

  bindEvents() {
    const prevDateBtn = document.getElementById('prev-date');
    const nextDateBtn = document.getElementById('next-date');
    const todayBtn = document.getElementById('today-btn');
    const impactSelect = document.getElementById('calendar-impact');
    const currencySelect = document.getElementById('calendar-currency');
    const refreshBtn = document.getElementById('refresh-calendar');
    const retryBtn = document.getElementById('retry-calendar');

    if (prevDateBtn) prevDateBtn.addEventListener('click', () => this.navigateDate(-1));
    if (nextDateBtn) nextDateBtn.addEventListener('click', () => this.navigateDate(1));
    if (todayBtn) todayBtn.addEventListener('click', () => this.goToToday());
    if (impactSelect) impactSelect.addEventListener('change', (e) => this.filterByImpact(e.target.value));
    if (currencySelect) currencySelect.addEventListener('change', (e) => this.filterByCurrency(e.target.value));
    if (refreshBtn) refreshBtn.addEventListener('click', () => this.loadCalendar());
    if (retryBtn) retryBtn.addEventListener('click', () => this.loadCalendar());
  }

  navigateDate(direction) {
    this.currentDate.setDate(this.currentDate.getDate() + direction);
    this.updateDateDisplay();
    this.loadCalendar();
  }

  goToToday() {
    this.currentDate = new Date();
    this.updateDateDisplay();
    this.loadCalendar();
  }

  updateDateDisplay() {
    const dateDisplay = document.getElementById('current-date-display');
    if (dateDisplay) {
      const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      };
      dateDisplay.textContent = this.currentDate.toLocaleDateString('en-US', options);
    }
  }

  filterByImpact(impact) {
    this.currentImpact = impact;
    this.renderCalendar();
  }

  filterByCurrency(currency) {
    this.currentCurrency = currency;
    this.renderCalendar();
  }

  async loadCalendar() {
    this.setLoadingState(true);
    this.hideError();

    try {
      this.calendarData = await this.fetchCalendarData();
      this.renderCalendar();
    } catch (error) {
      console.error('Error loading calendar:', error);
      this.showError();
    } finally {
      this.setLoadingState(false);
    }
  }

  async fetchCalendarData() {
    // Simulate API call with delay
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: 1,
            title: 'US Non-Farm Payrolls',
            summary: 'Monthly employment report showing the number of jobs added to the US economy',
            currency: 'USD',
            impact: 'high',
            time: '08:30',
            date: this.currentDate.toDateString(),
            forecast: '180K',
            previous: '175K',
            description: 'The US Non-Farm Payrolls report is one of the most important economic indicators, released monthly by the Bureau of Labor Statistics. It measures the change in the number of employed people during the previous month, excluding farm workers, private household employees, and non-profit organization employees.'
          },
          {
            id: 2,
            title: 'ECB Interest Rate Decision',
            summary: 'European Central Bank announces changes to key interest rates',
            currency: 'EUR',
            impact: 'high',
            time: '12:45',
            date: this.currentDate.toDateString(),
            forecast: '4.50%',
            previous: '4.50%',
            description: 'The European Central Bank\'s Governing Council meets to set monetary policy for the Eurozone. Interest rate decisions can significantly impact the EUR exchange rate and European financial markets.'
          },
          {
            id: 3,
            title: 'UK GDP Growth Rate',
            summary: 'Quarterly economic growth data for the United Kingdom',
            currency: 'GBP',
            impact: 'medium',
            time: '09:30',
            date: this.currentDate.toDateString(),
            forecast: '0.2%',
            previous: '0.1%',
            description: 'The UK Gross Domestic Product growth rate measures the change in the value of goods and services produced by the UK economy. This data is crucial for understanding the health of the British economy.'
          },
          {
            id: 4,
            title: 'Japan CPI Inflation Rate',
            summary: 'Consumer price index showing inflation trends in Japan',
            currency: 'JPY',
            impact: 'medium',
            time: '23:30',
            date: this.currentDate.toDateString(),
            forecast: '2.8%',
            previous: '2.9%',
            description: 'The Japanese Consumer Price Index measures the change in prices of goods and services purchased by consumers. It\'s a key indicator of inflation and can influence Bank of Japan monetary policy decisions.'
          },
          {
            id: 5,
            title: 'Australia Employment Change',
            summary: 'Monthly change in the number of employed people in Australia',
            currency: 'AUD',
            impact: 'medium',
            time: '01:30',
            date: this.currentDate.toDateString(),
            forecast: '15K',
            previous: '12K',
            description: 'The Australian Employment Change report shows the monthly change in the number of employed people. This data helps assess the health of the Australian labor market and economy.'
          },
          {
            id: 6,
            title: 'Canada Retail Sales',
            summary: 'Monthly retail sales data for Canada',
            currency: 'CAD',
            impact: 'low',
            time: '13:30',
            date: this.currentDate.toDateString(),
            forecast: '0.3%',
            previous: '0.2%',
            description: 'Canadian Retail Sales measures the change in the total value of sales at the retail level. It\'s an indicator of consumer spending and economic health.'
          },
          {
            id: 7,
            title: 'Switzerland Trade Balance',
            summary: 'Monthly trade balance between exports and imports',
            currency: 'CHF',
            impact: 'low',
            time: '08:00',
            date: this.currentDate.toDateString(),
            forecast: '2.5B',
            previous: '2.1B',
            description: 'The Swiss Trade Balance shows the difference between exports and imports. A positive balance indicates more exports than imports, which can strengthen the Swiss Franc.'
          },
          {
            id: 8,
            title: 'New Zealand Business Confidence',
            summary: 'Business sentiment survey for New Zealand',
            currency: 'NZD',
            impact: 'low',
            time: '22:00',
            date: this.currentDate.toDateString(),
            forecast: '45.2',
            previous: '44.8',
            description: 'The New Zealand Business Confidence survey measures business sentiment and expectations for the economy. It can provide insights into future economic activity.'
          }
        ]);
      }, 1000);
    });
  }

  setLoadingState(loading) {
    const loadingEl = document.getElementById('calendar-loading');
    const eventsEl = document.getElementById('calendar-events');
    
    if (loadingEl) loadingEl.style.display = loading ? 'flex' : 'none';
    if (eventsEl) eventsEl.style.display = loading ? 'none' : 'block';
  }

  showError() {
    const errorEl = document.getElementById('calendar-error');
    if (errorEl) errorEl.style.display = 'flex';
  }

  hideError() {
    const errorEl = document.getElementById('calendar-error');
    if (errorEl) errorEl.style.display = 'none';
  }

  renderCalendar() {
    const eventsContainer = document.getElementById('calendar-events');
    if (!eventsContainer) return;

    let filteredEvents = this.calendarData;

    // Apply filters
    if (this.currentImpact !== 'all') {
      filteredEvents = filteredEvents.filter(event => event.impact === this.currentImpact);
    }
    if (this.currentCurrency !== 'all') {
      filteredEvents = filteredEvents.filter(event => event.currency === this.currentCurrency);
    }

    if (filteredEvents.length === 0) {
      eventsContainer.innerHTML = `
        <div class="ngfx-card" style="text-align: center; padding: 2rem;">
          <span class="ngfx-card-icon">📅</span>
          <div>
            <h3>No Events Found</h3>
            <p>No economic events match your current filters.</p>
          </div>
        </div>
      `;
      return;
    }

    // Sort events by time
    filteredEvents.sort((a, b) => {
      const timeA = new Date(`2000-01-01 ${a.time}`);
      const timeB = new Date(`2000-01-01 ${b.time}`);
      return timeA - timeB;
    });

    eventsContainer.innerHTML = filteredEvents.map(event => this.createEventItem(event)).join('');
    this.addEventHandlers();
  }

  createEventItem(event) {
    const impactClass = `impact-${event.impact}`;
    return `
      <div class="calendar-event ${impactClass}" data-event-id="${event.id}">
        <div class="calendar-event-header">
          <h3 class="calendar-event-title">${event.title}</h3>
          <div class="calendar-event-time">
            <div class="event-time">${event.time}</div>
            <div class="event-date">${new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
          </div>
        </div>
        <div class="calendar-event-details">
          <span class="event-currency">${event.currency}</span>
          <div class="event-impact">
            <span class="impact-indicator"></span>
            <span class="impact-text">${event.impact}</span>
          </div>
        </div>
        <p class="calendar-event-summary">${event.summary}</p>
        <div class="calendar-event-meta">
          <span class="event-forecast">Forecast: ${event.forecast}</span>
          <span class="event-previous">Previous: ${event.previous}</span>
        </div>
      </div>
    `;
  }

  addEventHandlers() {
    document.querySelectorAll('.calendar-event').forEach(eventEl => {
      eventEl.addEventListener('click', () => {
        const eventId = parseInt(eventEl.getAttribute('data-event-id'));
        const event = this.calendarData.find(e => e.id === eventId);
        if (event) {
          this.showEventDetail(event);
        }
      });
    });
  }

  showEventDetail(event) {
    const modal = document.createElement('div');
    modal.className = 'calendar-modal';
    modal.innerHTML = `
      <div class="calendar-modal-content">
        <div class="calendar-modal-header">
          <h2>${event.title}</h2>
          <button class="calendar-modal-close">&times;</button>
        </div>
        <div class="calendar-modal-body">
          <div class="calendar-modal-time">
            <div class="event-time">${event.time}</div>
            <div class="event-date">${new Date(event.date).toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</div>
          </div>
          <p class="calendar-modal-summary">${event.description}</p>
          <div class="calendar-modal-details">
            <div class="calendar-modal-detail">
              <h4>Currency</h4>
              <div class="value">${event.currency}</div>
            </div>
            <div class="calendar-modal-detail">
              <h4>Impact</h4>
              <div class="value">${event.impact.charAt(0).toUpperCase() + event.impact.slice(1)}</div>
            </div>
            <div class="calendar-modal-detail">
              <h4>Forecast</h4>
              <div class="value">${event.forecast}</div>
            </div>
            <div class="calendar-modal-detail">
              <h4>Previous</h4>
              <div class="value">${event.previous}</div>
            </div>
          </div>
          <div class="calendar-modal-impact">
            <strong>Market Impact:</strong> ${this.getImpactDescription(event.impact)}
          </div>
        </div>
      </div>
    `;

    // Add close functionality
    const closeBtn = modal.querySelector('.calendar-modal-close');
    closeBtn.addEventListener('click', () => {
      document.body.removeChild(modal);
    });

    // Close on outside click
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        document.body.removeChild(modal);
      }
    });

    // Close on escape key
    document.addEventListener('keydown', function closeOnEscape(e) {
      if (e.key === 'Escape') {
        document.body.removeChild(modal);
        document.removeEventListener('keydown', closeOnEscape);
      }
    });

    document.body.appendChild(modal);
  }

  getImpactDescription(impact) {
    switch (impact) {
      case 'high':
        return 'High impact events can cause significant market volatility and large price movements. Traders should be prepared for increased market activity and potential trading opportunities.';
      case 'medium':
        return 'Medium impact events typically cause moderate market volatility. While not as dramatic as high impact events, they can still provide good trading opportunities.';
      case 'low':
        return 'Low impact events usually have minimal effect on market prices. They may cause small price movements but generally don\'t create significant trading opportunities.';
      default:
        return 'Unknown impact level.';
    }
  }
}

 