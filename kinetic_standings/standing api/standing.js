const apiKey = "e1467d43d7542e5a3e9cf54972314b301039b53a2cf489f9984860f54d651dbd";
const BASE_URL = "https://apiv2.allsportsapi.com/football/";

let teams = [];
let leagueId = 152;

document.addEventListener("DOMContentLoaded", () => {
    getData();
    document.getElementById("searchInput")?.addEventListener("input", search);
    document.getElementById("leagueSelect")?.addEventListener("change", changeLeague);
});

async function getData() {
    try {
        const url = `${BASE_URL}?met=Standings&leagueId=${leagueId}&APIkey=${apiKey}`;
        const res = await fetch(url);
        const data = await res.json();

        if (data.result && data.result.total) {
            teams = data.result.total;
        } else if (Array.isArray(data.result)) {
            teams = data.result;
        } else {
            console.error("ُnot accsess data", data);
            return;
        }

        render(teams);
    } catch (err) {
        console.error("Error:", err);
    }
}

function render(arr) {
    const tableBody = document.getElementById("tableBody");
    if (!tableBody || !Array.isArray(arr)) return;

    let html = "";
    arr.forEach((t, i) => {
        let highlight = i < 4 ? "background:rgba(0, 51, 200, 0.13)" : "";

        const pos    = t.standing_place || (i + 1);
        const name   = t.standing_team || "Unknown";
        const played = t.standing_P || 0;
        const w      = t.standing_W || 0;
        const d      = t.standing_D || 0;
        const l      = t.standing_L || 0;
        const gf     = t.standing_F || 0;
        const ga     = t.standing_A || 0;
        const gd     = t.standing_GD || 0;
        const pts    = t.standing_PTS || 0;
        const badge  = t.team_logo ;

        html += `
        <tr style="${highlight}">
            <td>${pos}</td>
            <td style="display:flex; gap:10px; align-items:center">
                <img src="${badge}" width="25" onerror="this.style.visibility='hidden'">
                ${name}
            </td>
            <td>${played}</td>
            <td>${w}</td>
            <td>${d}</td>
            <td>${l}</td>
            <td>${gf}</td>
            <td>${ga}</td>
            <td>${gd}</td>
            <td><b>${pts}</b></td>
            <td>
                <small>${t.standing_LP || ''}</small>
            </td>
        </tr>
        `;
    });

    tableBody.innerHTML = html;
}

function search(e) {
    let val = e.target.value.toLowerCase();
    let filtered = teams.filter(t => 
        (t.standing_team || "").toLowerCase().includes(val)
    );
    render(filtered);
}

function changeLeague(e) {
    leagueId = e.target.value;
    getData();
}
setInterval(getData, 60000);