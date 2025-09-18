# Analisador de TFT (Protótipo)

Este é um projeto de estudo para criar uma ferramenta de análise de partidas de Teamfight Tactics, utilizando a API oficial da Riot Games. O objetivo principal é permitir que jogadores consultem seu histórico recente e visualizem as composições utilizadas em cada partida.

![Demonstração do Projeto](./assets/tft-hero-01.jpg)

## 🚀 Funcionalidades Atuais

- **Busca por Riot ID:** Permite que um usuário insira seu Riot ID no formato `Nome#TAG`.
- **Listagem de Partidas:** Exibe as últimas 5 partidas de TFT do jogador.
- **Visualização de Composição:** Para cada partida, mostra a colocação final do jogador e a composição de campeões utilizada (com nome e nível de estrelas).
- **Feedback Visual:** Destaca com uma borda colorida se o jogador alcançou o Top 4 (verde) ou não (vermelho).

## 🛠️ Tecnologias Utilizadas

- **Frontend:** HTML5, CSS3, JavaScript (puro)
- **Backend:** Node.js com Express.js para servir como um proxy seguro e proteger a chave da API.
- **Comunicação com a API:** Axios para fazer as requisições HTTP para a API da Riot.

## ⚙️ Como Executar o Projeto Localmente

Para rodar este projeto na sua máquina, siga os passos abaixo.

### Pré-requisitos

- Você precisa ter o [Node.js](https://nodejs.org/) instalado (que inclui o npm).
- Você precisa de uma chave de desenvolvimento da [API da Riot Games](https://developer.riotgames.com/).

### Instalação e Execução

1.  **Clone o repositório:**

    ```bash
    git clone [https://github.com/GustavoWillian7/TFTHero.git](https://github.com/GustavoWillian7/TFTHero.git)
    cd TFTHero
    ```

2.  **Configure e rode o Backend:**

    - Navegue até a pasta do backend:
      ```bash
      cd backend
      ```
    - Instale as dependências:
      ```bash
      npm install
      ```
    - Crie um arquivo chamado `.env` na pasta `backend` e adicione sua chave da API:
      ```
      RIOT_API_KEY="SUA-CHAVE-DE-API-AQUI"
      ```
    - Inicie o servidor backend:
      ```bash
      node server.js
      ```
    - O servidor estará rodando em `http://localhost:3000`.

3.  **Inicie o Frontend:**
    - Navegue até a pasta `frontend`.
    - Abra o arquivo `index.html` diretamente no seu navegador de preferência.

Agora você pode usar a aplicação localmente!

## 📝 Próximos Passos Planejados

- [ ] Substituir os nomes dos campeões por suas imagens oficiais (usando o Data Dragon).
- [ ] Exibir as sinergias (traits) ativas na composição.
- [ ] Mostrar os itens que cada campeão estava usando.
- [ ] Migrar o frontend para um framework como React ou Vue.js para melhor escalabilidade.
