const API_KEY = "bba3961d230a0b3c3a79a2e488ca6c19";
const BASE_URL = "https://gnews.io/api/v4/top-headlines";

async function fetchNews(category, containerId) {
  try {
    const response = await fetch(
      `${BASE_URL}?category=${category}&lang=en&max=3&apikey=${API_KEY}`
    );
    const data = await response.json();

    displayNews(data.articles, containerId);
  } catch (error) {
    console.error("Error fetching news:", error);
  }
}

function displayNews(articles, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";

  articles.forEach(article => {
    const card = `
     <a href="${article.url}" target="_blank">
      <div class="bg-surface-container rounded-xl overflow-hidden group">
        <div class="h-48 relative overflow-hidden">
       
          <img class="w-full h-full object-cover transition-transform group-hover:scale-110"
               src="${article.image || 'https://via.placeholder.com/400'}" />

        
          <div class="absolute top-4 left-4">
            <span class="bg-secondary/20 text-secondary text-[10px] font-bold px-2 py-1 rounded-full backdrop-blur-md">
              ${article.source.name}
            </span>
          </div>
        </div>
        <div class="p-6">
          <span class="text-on-surface-variant text-[10px] uppercase block mb-2">
            ${new Date(article.publishedAt).toLocaleString()}
          </span>
          <h3 class="font-headline text-xl font-bold mb-3 leading-snug group-hover:text-primary transition-colors">
            ${article.title}
          </h3>
          <p class="text-on-surface-variant text-sm line-clamp-2">
            ${article.description || ""}
          </p>
        </div>
      </div></a>
    `;
    container.innerHTML += card;
  });
}

fetchNews("sports", "sports-news");
fetchNews("health", "health-news");
fetchNews("technology", "technology-news");