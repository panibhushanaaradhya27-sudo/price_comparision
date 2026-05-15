const offers = [
  // Smartphones
  {
    product: "Samsung Galaxy S25",
    brand: "Samsung",
    category: "Smartphones",
    platform: "Amazon",
    originalPrice: 79999,
    price: 74999,
    delivery: 0,
    rating: 4.5,
    reviews: 12400,
    stock: "In stock",
    url: "https://www.amazon.in",
  },
  {
    product: "Samsung Galaxy S25",
    brand: "Samsung",
    category: "Smartphones",
    platform: "Flipkart",
    originalPrice: 79999,
    price: 72999,
    delivery: 0,
    rating: 4.4,
    reviews: 8900,
    stock: "In stock",
    url: "https://www.flipkart.com",
  },
  {
    product: "Samsung Galaxy S25",
    brand: "Samsung",
    category: "Smartphones",
    platform: "Reliance Digital",
    originalPrice: 79999,
    price: 73999,
    delivery: 0,
    rating: 4.6,
    reviews: 5200,
    stock: "In stock",
    url: "https://www.reliancedigital.in",
  },
  {
    product: "Samsung Galaxy S25",
    brand: "Samsung",
    category: "Smartphones",
    platform: "Croma",
    originalPrice: 79999,
    price: 71999,
    delivery: 0,
    rating: 4.3,
    reviews: 3100,
    stock: "Limited",
    url: "https://www.croma.com",
  },
  {
    product: "Apple iPhone 16",
    brand: "Apple",
    category: "Smartphones",
    platform: "Amazon",
    originalPrice: 79900,
    price: 74900,
    delivery: 0,
    rating: 4.7,
    reviews: 18500,
    stock: "In stock",
    url: "https://www.amazon.in",
  },
  {
    product: "Apple iPhone 16",
    brand: "Apple",
    category: "Smartphones",
    platform: "Flipkart",
    originalPrice: 79900,
    price: 72990,
    delivery: 0,
    rating: 4.6,
    reviews: 14200,
    stock: "In stock",
    url: "https://www.flipkart.com",
  },
  {
    product: "Apple iPhone 16",
    brand: "Apple",
    category: "Smartphones",
    platform: "Tata Cliq",
    originalPrice: 79900,
    price: 73900,
    delivery: 0,
    rating: 4.5,
    reviews: 6800,
    stock: "In stock",
    url: "https://www.tatacliq.com",
  },
  {
    product: "Google Pixel 9",
    brand: "Google",
    category: "Smartphones",
    platform: "Amazon",
    originalPrice: 79900,
    price: 69900,
    delivery: 0,
    rating: 4.4,
    reviews: 8200,
    stock: "In stock",
    url: "https://www.amazon.in",
  },
  {
    product: "Google Pixel 9",
    brand: "Google",
    category: "Smartphones",
    platform: "Flipkart",
    originalPrice: 79900,
    price: 67990,
    delivery: 0,
    rating: 4.3,
    reviews: 5600,
    stock: "In stock",
    url: "https://www.flipkart.com",
  },
  {
    product: "Google Pixel 9",
    brand: "Google",
    category: "Smartphones",
    platform: "Croma",
    originalPrice: 79900,
    price: 65999,
    delivery: 0,
    rating: 4.2,
    reviews: 2400,
    stock: "Limited",
    url: "https://www.croma.com",
  },
  // Laptops
  {
    product: "Apple MacBook Air M3",
    brand: "Apple",
    category: "Laptops",
    platform: "Amazon",
    originalPrice: 99900,
    price: 91900,
    delivery: 0,
    rating: 4.8,
    reviews: 12400,
    stock: "In stock",
    url: "https://www.amazon.in",
  },
  {
    product: "Apple MacBook Air M3",
    brand: "Apple",
    category: "Laptops",
    platform: "Flipkart",
    originalPrice: 99900,
    price: 89900,
    delivery: 0,
    rating: 4.7,
    reviews: 9800,
    stock: "In stock",
    url: "https://www.flipkart.com",
  },
  {
    product: "Apple MacBook Air M3",
    brand: "Apple",
    category: "Laptops",
    platform: "Reliance Digital",
    originalPrice: 99900,
    price: 92900,
    delivery: 0,
    rating: 4.8,
    reviews: 4200,
    stock: "In stock",
    url: "https://www.reliancedigital.in",
  },
  {
    product: "Dell XPS 13",
    brand: "Dell",
    category: "Laptops",
    platform: "Amazon",
    originalPrice: 119990,
    price: 104990,
    delivery: 0,
    rating: 4.5,
    reviews: 6100,
    stock: "In stock",
    url: "https://www.amazon.in",
  },
  {
    product: "Dell XPS 13",
    brand: "Dell",
    category: "Laptops",
    platform: "Flipkart",
    originalPrice: 119990,
    price: 102990,
    delivery: 0,
    rating: 4.4,
    reviews: 4800,
    stock: "In stock",
    url: "https://www.flipkart.com",
  },
  {
    product: "Dell XPS 13",
    brand: "Dell",
    category: "Laptops",
    platform: "Croma",
    originalPrice: 119990,
    price: 99990,
    delivery: 0,
    rating: 4.3,
    reviews: 2100,
    stock: "In stock",
    url: "https://www.croma.com",
  },
  // Wearables
  {
    product: "Apple Watch Series 10",
    brand: "Apple",
    category: "Wearables",
    platform: "Amazon",
    originalPrice: 38900,
    price: 34900,
    delivery: 0,
    rating: 4.7,
    reviews: 16800,
    stock: "In stock",
    url: "https://www.amazon.in",
  },
  {
    product: "Apple Watch Series 10",
    brand: "Apple",
    category: "Wearables",
    platform: "Flipkart",
    originalPrice: 38900,
    price: 33490,
    delivery: 0,
    rating: 4.6,
    reviews: 12400,
    stock: "In stock",
    url: "https://www.flipkart.com",
  },
  {
    product: "Apple Watch Series 10",
    brand: "Apple",
    category: "Wearables",
    platform: "Myntra",
    originalPrice: 38900,
    price: 32900,
    delivery: 0,
    rating: 4.5,
    reviews: 7800,
    stock: "In stock",
    url: "https://www.myntra.com",
  },
  {
    product: "Samsung Galaxy Watch 7",
    brand: "Samsung",
    category: "Wearables",
    platform: "Amazon",
    originalPrice: 27999,
    price: 24999,
    delivery: 0,
    rating: 4.4,
    reviews: 9200,
    stock: "In stock",
    url: "https://www.amazon.in",
  },
  {
    product: "Samsung Galaxy Watch 7",
    brand: "Samsung",
    category: "Wearables",
    platform: "Flipkart",
    originalPrice: 27999,
    price: 23999,
    delivery: 0,
    rating: 4.3,
    reviews: 6800,
    stock: "In stock",
    url: "https://www.flipkart.com",
  },
  {
    product: "Samsung Galaxy Watch 7",
    brand: "Samsung",
    category: "Wearables",
    platform: "Reliance Digital",
    originalPrice: 27999,
    price: 25999,
    delivery: 0,
    rating: 4.5,
    reviews: 3200,
    stock: "In stock",
    url: "https://www.reliancedigital.in",
  },
  // Headphones
  {
    product: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Headphones",
    platform: "Amazon",
    originalPrice: 34990,
    price: 27990,
    delivery: 0,
    rating: 4.7,
    reviews: 11600,
    stock: "In stock",
    url: "https://www.amazon.in",
  },
  {
    product: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Headphones",
    platform: "Flipkart",
    originalPrice: 34990,
    price: 26990,
    delivery: 0,
    rating: 4.6,
    reviews: 8400,
    stock: "In stock",
    url: "https://www.flipkart.com",
  },
  {
    product: "Sony WH-1000XM5",
    brand: "Sony",
    category: "Headphones",
    platform: "Croma",
    originalPrice: 34990,
    price: 25999,
    delivery: 0,
    rating: 4.5,
    reviews: 4200,
    stock: "In stock",
    url: "https://www.croma.com",
  },
  {
    product: "Bose QuietComfort Ultra",
    brand: "Bose",
    category: "Headphones",
    platform: "Amazon",
    originalPrice: 32900,
    price: 28900,
    delivery: 0,
    rating: 4.6,
    reviews: 8900,
    stock: "In stock",
    url: "https://www.amazon.in",
  },
  {
    product: "Bose QuietComfort Ultra",
    brand: "Bose",
    category: "Headphones",
    platform: "Flipkart",
    originalPrice: 32900,
    price: 27990,
    delivery: 0,
    rating: 4.5,
    reviews: 6200,
    stock: "In stock",
    url: "https://www.flipkart.com",
  },
  {
    product: "Bose QuietComfort Ultra",
    brand: "Bose",
    category: "Headphones",
    platform: "Tata Cliq",
    originalPrice: 32900,
    price: 29900,
    delivery: 0,
    rating: 4.4,
    reviews: 3100,
    stock: "In stock",
    url: "https://www.tatacliq.com",
  },
];

const state = {
  product: "Samsung Galaxy S25",
  category: "All categories",
  sort: "score",
  query: "",
  weights: {
    price: 55,
    rating: 25,
    reviews: 15,
  },
};

const elements = {
  productSelect: document.querySelector("#productSelect"),
  categorySelect: document.querySelector("#categorySelect"),
  sortSelect: document.querySelector("#sortSelect"),
  searchInput: document.querySelector("#searchInput"),
  priceWeight: document.querySelector("#priceWeight"),
  ratingWeight: document.querySelector("#ratingWeight"),
  reviewWeight: document.querySelector("#reviewWeight"),
  pageTitle: document.querySelector("#pageTitle"),
  recommendation: document.querySelector("#recommendation"),
  lowestPrice: document.querySelector("#lowestPrice"),
  avgDiscount: document.querySelector("#avgDiscount"),
  priceSpread: document.querySelector("#priceSpread"),
  bestRated: document.querySelector("#bestRated"),
  chartSubtext: document.querySelector("#chartSubtext"),
  priceChart: document.querySelector("#priceChart"),
  insightList: document.querySelector("#insightList"),
  offerCount: document.querySelector("#offerCount"),
  offersGrid: document.querySelector("#offersGrid"),
  dynamicChartsSection: document.querySelector("#dynamicChartsSection"),
  dynamicCharts: document.querySelector("#dynamicCharts"),
  dynamicChartSubtitle: document.querySelector("#dynamicChartSubtitle"),
  backendStatus: document.querySelector("#backendStatus"),
};

function currency(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function percent(value) {
  return `${Math.round(value)}%`;
}

function withDerivedMetrics(items) {
  return items.map((item) => {
    const discountAmount = item.originalPrice - item.price;
    const discountPercent = item.originalPrice > 0 
      ? (discountAmount / item.originalPrice) * 100 
      : 0;
    return {
      ...item,
      finalPrice: item.price + item.delivery,
      discountAmount,
      discountPercent,
    };
  });
}

function filterOffers(items) {
  return items.filter((item) => {
    const matchProduct =
      state.product === "All products" || item.product === state.product;
    const matchCategory =
      state.category === "All categories" || item.category === state.category;
    const matchQuery =
      !state.query ||
      item.product.toLowerCase().includes(state.query.toLowerCase()) ||
      item.brand.toLowerCase().includes(state.query.toLowerCase()) ||
      item.platform.toLowerCase().includes(state.query.toLowerCase());
    return matchProduct && matchCategory && matchQuery;
  });
}

function sortOffers(items) {
  const withMetrics = withDerivedMetrics(items);
  const minPrice = Math.min(...withMetrics.map((item) => item.finalPrice));
  const maxReviews = Math.max(...withMetrics.map((item) => item.reviews));

  return withMetrics.sort((a, b) => {
    if (state.sort === "finalPrice") {
      return a.finalPrice - b.finalPrice;
    }
    if (state.sort === "rating") {
      return b.rating - a.rating;
    }
    if (state.sort === "discountPercent") {
      return b.discountPercent - a.discountPercent;
    }
    // score - default
    const aPriceScore = 100 - ((a.finalPrice - minPrice) / 2000) * 100;
    const bPriceScore = 100 - ((b.finalPrice - minPrice) / 2000) * 100;
    const aRatingScore = (a.rating / 5) * 100;
    const bRatingScore = (b.rating / 5) * 100;
    const aReviewScore = (a.reviews / maxReviews) * 100;
    const bReviewScore = (b.reviews / maxReviews) * 100;
    const aScore =
      aPriceScore * (state.weights.price / 100) +
      aRatingScore * (state.weights.rating / 100) +
      aReviewScore * (state.weights.reviews / 100);
    const bScore =
      bPriceScore * (state.weights.price / 100) +
      bRatingScore * (state.weights.rating / 100) +
      bReviewScore * (state.weights.reviews / 100);
    return bScore - aScore;
  });
}

function platformAverages(items) {
  const platforms = {};
  items.forEach((item) => {
    if (!platforms[item.platform]) {
      platforms[item.platform] = { total: 0, count: 0 };
    }
    platforms[item.platform].total += item.finalPrice;
    platforms[item.platform].count += 1;
  });
  return Object.entries(platforms).map(([platform, data]) => ({
    platform,
    avgPrice: data.total / data.count,
  }));
}

let priceChartInstance = null;

function renderChart(items) {
  if (!items.length) {
    elements.priceChart.innerHTML = `<div class="empty">No chart data available.</div>`;
    elements.chartSubtext.textContent = "";
    return;
  }

  const sortedItems = [...items].sort((a, b) => a.finalPrice - b.finalPrice);
  
  elements.chartSubtext.textContent = "Price comparison across platforms";
  
  if (priceChartInstance) {
    priceChartInstance.destroy();
  }

  elements.priceChart.innerHTML = `<canvas id="priceChartCanvas"></canvas>`;
  
  const ctx = document.getElementById('priceChartCanvas').getContext('2d');
  
  priceChartInstance = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: sortedItems.map(item => item.platform),
      datasets: [
        {
          label: 'Original Price',
          data: sortedItems.map(item => item.originalPrice),
          backgroundColor: 'rgba(156, 163, 175, 0.7)',
          borderColor: 'rgba(156, 163, 175, 1)',
          borderWidth: 1,
          barPercentage: 0.6,
        },
        {
          label: 'Selling Price',
          data: sortedItems.map(item => item.price),
          backgroundColor: 'rgba(96, 165, 250, 0.7)',
          borderColor: 'rgba(96, 165, 250, 1)',
          borderWidth: 1,
          barPercentage: 0.6,
        },
        {
          label: 'Final Price (incl. delivery)',
          data: sortedItems.map(item => item.finalPrice),
          backgroundColor: 'rgba(15, 139, 141, 0.8)',
          borderColor: 'rgba(15, 139, 141, 1)',
          borderWidth: 2,
          barPercentage: 0.6,
        }
      ]
    },
    options: {
      indexAxis: 'y',
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            padding: 20,
            usePointStyle: true,
            pointStyle: 'rect',
            font: { size: 11 }
          }
        },
        tooltip: {
          callbacks: {
            afterBody: function(context) {
              const item = sortedItems[context[0].dataIndex];
              return `\nDiscount: -${percent(item.discountPercent)}\nRating: ★ ${item.rating}\nStock: ${item.stock}`;
            }
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: 'Price (INR)',
            font: { weight: 'bold' }
          },
          grid: { color: 'rgba(0, 0, 0, 0.05)' }
        },
        y: { grid: { display: false } }
      }
    }
  });
}

function renderInsights(items) {
  if (!items.length) {
    elements.insightList.innerHTML = `<li>No insights available for the current filter.</li>`;
    return;
  }

  const sortedByPrice = [...items].sort((a, b) => a.finalPrice - b.finalPrice);
  const sortedByDiscount = [...items].sort((a, b) => b.discountPercent - a.discountPercent);
  const sortedByRating = [...items].sort((a, b) => b.rating - a.rating);
  const best = sortOffers(items)[0];
  const cheapest = sortedByPrice[0];
  const discountLeader = sortedByDiscount[0];
  const ratingLeader = sortedByRating[0];

  const insights = [
    `${cheapest.platform} has the lowest final price at ${currency(cheapest.finalPrice)}.`,
    `${discountLeader.platform} gives the highest discount at ${percent(discountLeader.discountPercent)}.`,
    `${ratingLeader.platform} has the strongest rating signal with ${ratingLeader.rating.toFixed(1)} stars from ${ratingLeader.reviews.toLocaleString()} reviews.`,
    `${best.platform} is recommended because it balances final price, rating, and review confidence better than the other offers.`,
  ];

  elements.insightList.innerHTML = insights.map((insight) => `<li>${insight}</li>`).join("");
}

function visualClass(category) {
  if (category === "Laptops") return "laptop-shape";
  if (category === "Wearables") return "watch-shape";
  return "phone-shape";
}

function renderOffers(items) {
  const sorted = sortOffers(items);
  elements.offerCount.textContent = `${sorted.length} offer${sorted.length === 1 ? "" : "s"}`;

  if (!sorted.length) {
    elements.offersGrid.innerHTML = `<div class="empty">No offers match your search.</div>`;
    return;
  }

  elements.offersGrid.innerHTML = sorted
    .map(
      (item) => `
        <article class="offer-card">
          <div class="product-visual">
            <div class="${visualClass(item.category)}" aria-hidden="true"></div>
          </div>
          <div class="offer-top">
            <div>
              <h4>${item.product}</h4>
              <p>${item.brand} · ${item.stock}</p>
            </div>
            <div class="offer-platform">${item.platform}</div>
          </div>
          <div class="offer-pricing">
            <div class="price-current">${currency(item.finalPrice)}</div>
            <div class="price-original">${currency(item.originalPrice)}</div>
          </div>
          <div class="offer-details">
            <div>
              <span>Discount</span>
              <strong>${percent(item.discountPercent)}</strong>
            </div>
            <div>
              <span>Rating</span>
              <strong>${item.rating}</strong>
            </div>
            <div>
              <span>Reviews</span>
              <strong>${item.reviews.toLocaleString()}</strong>
            </div>
          </div>
          <div class="offer-score">Score ${Math.round(item.discountPercent + item.rating * 10)}</div>
          <div class="offer-delivery">${item.price} price + ${item.delivery} delivery</div>
          <a href="${item.url}" target="_blank" rel="noopener" class="offer-link">Visit ${item.platform}</a>
        </article>
      `
    )
    .join("");
}

function renderMetrics(items) {
  if (!items.length) {
    elements.lowestPrice.textContent = "INR0";
    elements.avgDiscount.textContent = "0%";
    elements.priceSpread.textContent = "INR0";
    elements.bestRated.textContent = "-";
    return;
  }

  const withMetrics = withDerivedMetrics(items);
  const sorted = [...withMetrics].sort((a, b) => a.finalPrice - b.finalPrice);
  const lowest = sorted[0].finalPrice;
  const highest = sorted[sorted.length - 1].finalPrice;
  const avgDiscount =
    withMetrics.reduce((sum, item) => sum + item.discountPercent, 0) /
    withMetrics.length;
  const byRating = [...withMetrics].sort((a, b) => b.rating - a.rating);
  const bestRated = byRating[0];

  elements.lowestPrice.textContent = currency(lowest);
  elements.avgDiscount.textContent = percent(avgDiscount);
  elements.priceSpread.textContent = currency(highest - lowest);
  elements.bestRated.textContent = bestRated.platform;
}

function renderRecommendation(items) {
  if (!items.length) {
    elements.pageTitle.textContent = "Find the best website to shop";
    elements.recommendation.innerHTML = "";
    return;
  }

  const sorted = sortOffers(items);
  const best = sorted[0];

  elements.pageTitle.textContent = `Best deal for ${best.product}`;
  elements.recommendation.innerHTML = `
    <div>
      <p>Best website to shop based on EDA score</p>
      <h3>${best.platform} for ${best.product}</h3>
      <p>${currency(best.finalPrice)} final price, ${best.rating} rating, ${percent(best.discountPercent)} discount</p>
      <a href="${best.url}" target="_blank" rel="noopener">Visit ${best.platform}</a>
    </div>
    <div class="score">
      <span>Value score</span>
      <strong>${Math.round(best.discountPercent + best.rating * 10)}</strong>
    </div>
  `;
}

function renderControls() {
  const products = [...new Set(offers.map((item) => item.product))];
  const categories = [...new Set(offers.map((item) => item.category))];

  elements.productSelect.innerHTML =
    `<option value="All products">All products</option>` +
    products.map((p) => `<option value="${p}">${p}</option>`).join("");

  elements.categorySelect.innerHTML =
    `<option value="All categories">All categories</option>` +
    categories.map((c) => `<option value="${c}">${c}</option>`).join("");

  if (state.product && state.product !== "All products") {
    const firstProduct = state.product;
    if (firstProduct) {
      elements.productSelect.value = firstProduct;
    }
  }
}

// Backend URL - adjust if your Flask server runs on a different port
const BACKEND_URL = "http://localhost:5001";

function chartTitle(chartType) {
  return chartType
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function renderDynamicChartImages(charts) {
  const entries = Object.entries(charts || {});

  if (!entries.length) {
    elements.dynamicCharts.innerHTML = `<div class="empty">No dynamic charts were returned by the backend.</div>`;
    return;
  }

  elements.dynamicCharts.innerHTML = entries
    .map(([chartType, base64Image]) => {
      const title = chartTitle(chartType);
      return `
        <figure>
          <img src="${base64Image}" alt="${title}" loading="lazy" />
          <figcaption>${title}</figcaption>
        </figure>
      `;
    })
    .join("");
}

function showBackendError(message) {
  elements.backendStatus.textContent = "Backend not connected";
  elements.backendStatus.className = "backend-status error";
  elements.dynamicChartSubtitle.textContent = "Start Flask backend on port 5001 and retry";
  elements.dynamicCharts.innerHTML = `
    <div class="empty">
      <p>${message}</p>
      <button class="retry-button" type="button" id="retryDynamicCharts">Retry dynamic charts</button>
    </div>
  `;
  document.querySelector("#retryDynamicCharts")?.addEventListener("click", () => {
    loadDynamicCharts(state.product);
  });
}

async function loadDynamicCharts(productName) {
  try {
    const isAllProducts = productName === "All products";
    const endpoint = isAllProducts
      ? `${BACKEND_URL}/api/overall-analysis`
      : `${BACKEND_URL}/api/product-analysis/${encodeURIComponent(productName)}`;

    elements.backendStatus.textContent = "Generating charts from Flask backend...";
    elements.backendStatus.className = "backend-status";
    elements.dynamicChartSubtitle.textContent = isAllProducts
      ? "Overall charts generated from the full CSV dataset"
      : `Charts generated for ${productName}`;
    elements.dynamicCharts.innerHTML = `<div class="empty">Generating dynamic visualizations...</div>`;

    const response = await fetch(endpoint);

    if (!response.ok) {
      throw new Error(`Failed to fetch charts: ${response.status}`);
    }

    const data = await response.json();

    if (data.error) {
      showBackendError(data.error);
      return;
    }

    renderDynamicChartImages(data.charts);
    elements.backendStatus.textContent = "Backend connected on port 5001";
    elements.backendStatus.className = "backend-status ready";

    const summary = data.summary;
    if (summary?.best_value) {
      elements.dynamicChartSubtitle.innerHTML = `
        Best value: <strong>${summary.best_value}</strong> |
        Price range: ${currency(summary.lowest_price)} - ${currency(summary.highest_price)} |
        Avg rating: ${summary.avg_rating.toFixed(1)}/5
      `;
    } else if (summary) {
      elements.dynamicChartSubtitle.innerHTML = `
        ${summary.total_products} offers |
        ${summary.total_platforms} platforms |
        Avg rating: ${summary.avg_rating.toFixed(1)}/5 |
        Avg discount: ${percent(summary.avg_discount)}
      `;
    }
  } catch (error) {
    console.error("Error loading dynamic charts:", error);
    showBackendError("Unable to load visualizations. Make sure the Flask backend is running on port 5001.");
  }
}

function bindEvents() {
  elements.productSelect.addEventListener("change", (event) => {
    state.product = event.target.value;
    if (state.product !== "All products") {
      const firstProduct = state.product;
      if (firstProduct) {
        elements.productSelect.value = firstProduct;
        loadDynamicCharts(firstProduct);
      }
    } else {
      loadDynamicCharts("All products");
    }
    render();
  });

  elements.categorySelect.addEventListener("change", (event) => {
    state.category = event.target.value;
    render();
  });

  elements.sortSelect.addEventListener("change", (event) => {
    state.sort = event.target.value;
    render();
  });

  elements.searchInput.addEventListener("input", (event) => {
    state.query = event.target.value;
    render();
  });

  elements.priceWeight.addEventListener("input", (event) => {
    state.weights.price = Number(event.target.value);
    render();
  });

  elements.ratingWeight.addEventListener("input", (event) => {
    state.weights.rating = Number(event.target.value);
    render();
  });

  elements.reviewWeight.addEventListener("input", (event) => {
    state.weights.reviews = Number(event.target.value);
    render();
  });
}

function render() {
  const filtered = filterOffers(offers);
  renderRecommendation(filtered);
  renderMetrics(filtered);
  renderChart(filtered);
  renderInsights(filtered);
  renderOffers(filtered);
}

renderControls();
bindEvents();
render();

loadDynamicCharts(state.product);
