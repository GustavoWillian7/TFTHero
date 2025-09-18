require("dotenv").config();
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Configurações
app.use(cors());
const RIOT_API_KEY = process.env.RIOT_API_KEY;
const riotApiHeaders = { "X-Riot-Token": RIOT_API_KEY };

app.get("/get-matches/:gameName/:tagLine", async (req, res) => {
  const { gameName, tagLine } = req.params;

  try {
    const accountResponse = await axios.get(
      `https://americas.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${gameName}/${tagLine}`,
      { headers: riotApiHeaders }
    );
    const puuid = accountResponse.data.puuid;

    const matchesResponse = await axios.get(
      `https://americas.api.riotgames.com/tft/match/v1/matches/by-puuid/${puuid}/ids?count=5`,
      { headers: riotApiHeaders }
    );

    // Enviar o PUUID junto com os IDs das partidas
    res.json({
      puuid: puuid,
      matchIds: matchesResponse.data,
    });
  } catch (error) {
    console.error(
      "Erro em /get-matches:",
      error.response?.data || error.message
    );
    res
      .status(error.response?.status || 500)
      .json({ message: "Erro ao buscar dados do jogador." });
  }
});

// Rota para bsucar detalhes de uma partida
app.get("/get-match-details/:matchId", async (req, res) => {
  const { matchId } = req.params;

  try {
    const matchDetailsResponse = await axios.get(
      `https://americas.api.riotgames.com/tft/match/v1/matches/${matchId}`,
      { headers: riotApiHeaders }
    );

    // Processamento de dados
    const participants = matchDetailsResponse.data.info.participants.map(
      (p) => {
        return {
          puuid: p.puuid,
          placement: p.placement,
          units: p.units.map((unit) => ({
            name: unit.character_id,
            tier: unit.tier,
          })),
        };
      }
    );

    res.json(participants);
  } catch (error) {
    console.error(
      "Erro em /get-match-details:",
      error.response?.data || error.message
    );
    res
      .status(error.response?.status || 500)
      .json({ message: "Erro ao buscar detalhes da partida." });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor backend rodando em http://localhost:${PORT}`);
});
