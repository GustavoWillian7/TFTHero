const searchButton = document.getElementById("searchButton");
const riotIdInput = document.getElementById("riotIdInput");
const matchList = document.getElementById("matchList");
const loadingDiv = document.getElementById("loading");

searchButton.addEventListener("click", async () => {
  const fullRiotId = riotIdInput.value;
  if (!fullRiotId.includes("#")) {
    alert(
      "Por favor, insira um Riot ID válido no formato Nome#TAG (ex: MeuNome#BR1)"
    );
    return;
  }

  const [gameName, tagLine] = fullRiotId.split("#");

  matchList.innerHTML = "";
  loadingDiv.classList.remove("hidden");

  try {
    // Busca a lista de partidas e o PUUID do jogador
    const matchesResponse = await fetch(
      `http://localhost:3000/get-matches/${gameName}/${tagLine}`
    );
    if (!matchesResponse.ok) throw new Error("Jogador não encontrado.");

    const { puuid, matchIds } = await matchesResponse.json();

    // Para cada ID de partida, busca seus detalhes
    for (const matchId of matchIds) {
      const detailsResponse = await fetch(
        `http://localhost:3000/get-match-details/${matchId}`
      );
      if (!detailsResponse.ok) continue; // Pula esta partida se der erro

      const participants = await detailsResponse.json();

      // Encontra os dados do nosso jogador na lista de participantes
      const player = participants.find((p) => p.puuid === puuid);

      if (player) {
        // Cria os elementos HTML para exibir a partida
        const matchElement = createMatchElement(player, matchId);
        matchList.appendChild(matchElement);
      }
    }
  } catch (error) {
    matchList.innerHTML = `<li>Erro: ${error.message}</li>`;
    console.error(error);
  } finally {
    loadingDiv.classList.add("hidden");
  }
});

function createMatchElement(player, matchId) {
  const matchDiv = document.createElement("div");
  matchDiv.className = "match-card";

  // Adiciona uma classe de cor baseada na colocação
  if (player.placement <= 4) matchDiv.classList.add("top4");
  else matchDiv.classList.add("bot4");

  // Limpa o nome dos campeões (ex: "TFT9_Kaisa" vira "Kaisa")
  const cleanUnitName = (name) => name.replace(/TFT\d+_/g, "");

  // Monta o HTML interno
  matchDiv.innerHTML = `
        <h3>${
          player.placement
        }º Lugar <span class="match-id">${matchId}</span></h3>
        <div class="units-container">
            ${player.units
              .map(
                (unit) => `
                <div class="unit">
                    <span>${cleanUnitName(unit.name)}</span>
                    <span class="tier">${"★".repeat(unit.tier)}</span>
                </div>
            `
              )
              .join("")}
        </div>
    `;
  return matchDiv;
}
