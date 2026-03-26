const API_KEY = "e1467d43d7542e5a3e9cf54972314b301039b53a2cf489f9984860f54d651dbd";
const BASE_URL = "https://apiv2.allsportsapi.com/football/";

let matches = [];


document.addEventListener("DOMContentLoaded", () => {
  fetchMatches();
  fetchStandings("152"); 

  document.getElementById("filterBtn")
    .addEventListener("click", applyFilters);
});


async function fetchMatches() {
  try {
    const res = await fetch(`${BASE_URL}?met=Livescore&APIkey=${API_KEY}`);
    const data = await res.json();

    console.log("Matches:", data);

    if (data.success != 1) return;

    matches = data.result;

    displayMatches(matches);

  } catch (err) {
    console.error("Fetch Matches Error:", err);
  }
}


function displayMatches(list) {
  const container = document.getElementById("matches-container");
  container.innerHTML = "";

  if (!list.length) {
    container.innerHTML = `<p class="text-center text-gray-400">No matches found</p>`;
    return;
  }

  list.forEach(match => {

    const status = match.event_status || "NS";
    const isLive = status !== "Finished" && status !== "";

    container.innerHTML += `
      <div class="bg-surface-container-low rounded-xl p-6 flex justify-between items-center">

        <!-- Team A -->
        <div class="flex items-center gap-3">
          <img src="${match.home_team_logo || ''}" class="w-10 h-10"/>
          <span class="font-bold text-sm">${match.event_home_team}</span>
        </div>

        <!-- Score -->
        <div class="text-center">
          <div class="text-xs ${isLive ? "text-secondary" : "text-gray-400"}">
            ${isLive ? status + "'" : status}
          </div>

          <div class="text-2xl font-bold">
            ${match.event_home_final_result || 0}
            :
            ${match.event_away_final_result || 0}
          </div>
        </div>

        <!-- Team B -->
        <div class="flex items-center gap-3">
          <span class="font-bold text-sm">${match.event_away_team}</span>
          <img src="${match.away_team_logo || ''}" class="w-10 h-10"/>
        </div>

      </div>
    `;
  });
}


function applyFilters() {
  const league = document.getElementById("leagueSelect").value;
  const from = document.getElementById("dateFrom").value;
  const to = document.getElementById("dateTo").value;

  let filtered = [...matches];


  if (league !== "all") {
    filtered = filtered.filter(m => String(m.league_key) === league);
    fetchStandings(league);
  }


  if (from && to) {
    filtered = filtered.filter(m =>
      m.event_date >= from && m.event_date <= to
    );
  }

  displayMatches(filtered);
}

async function fetchStandings(leagueId) {
  try {
    const res = await fetch(
      `${BASE_URL}?met=Standings&leagueId=${leagueId}&APIkey=${API_KEY}`
    );

    const data = await res.json();

    console.log("Standings:", data);

    if (data.success != 1) return;

    const top5 = data.result.total.slice(0, 5);

    displayStandings(top5);

  } catch (err) {
    console.error("Standings Error:", err);
  }
}


function displayStandings(teams) {
  const container = document.getElementById("standings-body");
  container.innerHTML = "";

  teams.forEach(team => {

    const name = team.team_name || team.standing_team || "Unknown";
    const logo = team.team_logo || "";

    container.innerHTML += `
      <tr>
        <td class="px-6 py-4 font-bold">${team.standing_place}</td>

        <td class="px-6 py-4">
          <div class="flex items-center gap-2">
            <img src="${logo}" class="w-5 h-5"/>
            <span>${name}</span>
          </div>
        </td>

        <td class="px-6 py-4 text-center font-bold">
          ${team.standing_PTS}
        </td>
      </tr>
    `;
  });
}


setInterval(fetchMatches, 30000);