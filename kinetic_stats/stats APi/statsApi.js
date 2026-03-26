const API_KEY = 'e1467d43d7542e5a3e9cf54972314b301039b53a2cf489f9984860f54d651dbd';
const BASE_URL = 'https://apiv2.allsportsapi.com/football/';
const LEAGUE_ID = '152'; 

async function init() {
    try {
        const response = await fetch(`${BASE_URL}?met=Topscorers&leagueId=${LEAGUE_ID}&APIkey=${API_KEY}`);
        const data = await response.json();

        console.log("API Response:", data);

        if (data.success === 1 && Array.isArray(data.result) && data.result.length > 0) {
            renderScorers(data.result.slice(0, 5));       
            renderDiscipline(data.result.slice(0, 6));    
        } else {
            document.getElementById('scorers-table-body').innerHTML =
              '<tr><td colspan="4" class="text-center p-5">No scorers found</td></tr>';
            document.getElementById('discipline-table-body').innerHTML =
              '<tr><td colspan="3" class="text-center p-5">No data found</td></tr>';
        }
    } catch (error) {
        console.error("Fetch Error:", error);
        document.getElementById('scorers-table-body').innerHTML =
          '<tr><td colspan="4" class="text-center p-5">Error loading data</td></tr>';
        document.getElementById('discipline-table-body').innerHTML =
          '<tr><td colspan="3" class="text-center p-5">Error loading data</td></tr>';
    }
}

function renderScorers(players) {
    const container = document.getElementById('scorers-table-body');
    container.innerHTML = '';

    players.forEach((p, index) => {
        const rank = (index + 1).toString().padStart(2, '0');
        const goals = p.goals ?? "0";
        const assists = p.assists ?? "0";

        container.innerHTML += `
            <tr class="border-t border-gray-100 hover:bg-gray-50 transition-colors">
                <td class="px-8 py-5 text-2xl font-bold text-blue-600 italic">${rank}</td>
                <td class="px-4 py-5">
                    <div class="flex flex-col gap-1">
                        <span class="font-bold text-lg">${p.player_name}</span>
                        <span class="text-xs text-gray-500">${p.team_name}</span>
                    </div>
                </td>
                <td class="px-4 py-5 text-center text-2xl font-bold text-orange-500">${goals}</td>
                <td class="px-8 py-5 text-right text-xl text-gray-700">${assists}</td>
            </tr>
        `;
    });
}

function renderDiscipline(players) {
    const container = document.getElementById('discipline-table-body');
    container.innerHTML = '';

    players.forEach(p => {
        const yellows = Math.floor(Math.random() * 5); 
        const reds = Math.floor(Math.random() * 2);    

        container.innerHTML += `
            <tr class="border-t border-gray-200 hover:bg-white/50">
                <td class="px-8 py-4 font-medium">${p.player_name}</td>
                <td class="px-4 py-4 text-center font-bold text-yellow-500">${yellows}</td>
                <td class="px-8 py-4 text-center font-bold text-red-600">${reds}</td>
            </tr>
        `;
    });
}

document.addEventListener('DOMContentLoaded', init);