const API_KEY = "e1467d43d7542e5a3e9cf54972314b301039b53a2cf489f9984860f54d651dbd";
const BASE_URL = "https://apiv2.allsportsapi.com/football/";

async function fetchLiveMatches() {
  try {
    const response = await fetch(`${BASE_URL}?met=Livescore&APIkey=${API_KEY}`);
    const data = await response.json();

    if (data.success !== 1) {
      console.error("API Error");
      return;
    }

    displayMatches(data.result.slice(0, 3));
  } catch (error) {
    console.error("Error fetching matches:", error);
  }
}


function displayMatches(matches) {
  const container = document.getElementById("matches-container");
  const count = document.getElementById("matches-count");

  container.innerHTML = "";
  count.textContent = `${matches.length} ACTIVE`;

  matches.forEach(match => {
    const home = match.event_home_team;
    const away = match.event_away_team;
    const homeScore = match.event_home_final_result || "0";
    const awayScore = match.event_away_final_result || "0";
    const league = match.league_name;
    const time = match.event_status || match.event_time;

    const homeLogo = match.home_team_logo || "https://via.placeholder.com/20";
    const awayLogo = match.away_team_logo || "https://via.placeholder.com/20";

    const card = `
      <div class="p-5 hover:bg-white/5 transition-colors cursor-pointer">
        <div class="flex justify-between items-center mb-3">
          <span class="text-[10px] font-label text-on-surface-variant uppercase">
            ${league} • ${time}'
          </span>
          <span class="text-[10px] font-label text-secondary font-bold uppercase">LIVE</span>
        </div>

        <div class="flex justify-between items-center">
          <div class="flex flex-col gap-2">

            <!-- الفريق الأول -->
            <div class="flex items-center gap-3">
              <img src="${homeLogo}" 
                 class="w-7 h-7 object-contain rounded-full shadow-sm bg-white p-1"
              <span class="font-headline text-sm font-medium">${home}</span>
            </div>

            <!-- الفريق الثاني -->
            <div class="flex items-center gap-3">
              <img src="${awayLogo}" 
                 class="w-7 h-7 object-contain rounded-full shadow-sm bg-white p-1"
              <span class="font-headline text-sm font-medium">${away}</span>
            </div>

          </div>

          <div class="flex flex-col gap-2 text-right">
            <span class="font-headline text-xl font-bold text-secondary">${homeScore}</span>
            <span class="font-headline text-xl font-bold">${awayScore}</span>
          </div>
        </div>
      </div>
    `;

    container.innerHTML += card;
  });
}

fetchLiveMatches();

setInterval(fetchLiveMatches, 600000);