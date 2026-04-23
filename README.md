# 💰 Moedas & Economia Global – Jogo Educativo

> **Jogo educativo interativo** baseado na aula de Geografia do 9º Ano (2º Bimestre) sobre Moedas e Circuitos da Economia Global.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Licença](https://img.shields.io/badge/Licença-MIT-green?style=flat-square)

---

## 🎮 Visão Geral

Este jogo educativo cobre os conteúdos da aula **"Moedas e circuitos da economia global"** (EF09GE05), tornando o aprendizado dinâmico e interativo com:

- ✅ **5 fases temáticas** com 5 perguntas cada (25 questões no total)
- ⏱️ **Timer por pergunta** (20 segundos) com bônus de pontos por velocidade
- 💡 **Feedback imediato** com explicações pedagógicas em cada resposta
- 🏆 **Sistema de pontuação** com medalhas e ranking
- 💾 **Salva progresso** no navegador (localStorage)
- 📱 **Responsivo** – funciona em celular, tablet e computador

---

## 📚 Conteúdo das Fases

| Fase | Tema | Conteúdo |
|------|------|----------|
| 1 📖 | **O que é Moeda?** | Funções da moeda, reserva de valor, trocas internacionais |
| 2 🌍 | **Moedas do Mundo** | Dólar, Euro, Yuan e Real – características e papel global |
| 3 💱 | **Câmbio e Conversão** | Taxa de câmbio, sistema SWIFT, reservas internacionais |
| 4 ⚔️ | **Poder Geopolítico** | Influência das moedas fortes, BRICS, dependência do dólar |
| 5 🏆 | **Desafio Final** | Revisão completa de todos os temas |

---

## 🚀 Como Jogar

### Opção 1 – Direto no navegador (sem instalação)

1. Faça o download ou clone este repositório
2. Abra o arquivo `index.html` no seu navegador
3. Clique em **COMEÇAR AVENTURA** e jogue!

```bash
git clone https://github.com/seu-usuario/moedas-economia-global.git
cd moedas-economia-global
# Abra index.html no navegador
```

### Opção 2 – GitHub Pages

1. Faça um fork deste repositório
2. Vá em **Settings → Pages**
3. Em "Source", selecione `main` e a pasta `/root`
4. Acesse o link gerado pelo GitHub Pages

---

## 📁 Estrutura do Projeto

```
moedas-economia-global/
│
├── index.html          # Página principal do jogo
├── README.md           # Este arquivo
│
├── css/
│   └── style.css       # Estilos completos (responsivo, animações)
│
├── js/
│   ├── data.js         # Fases, perguntas e configurações
│   └── game.js         # Lógica do jogo (timer, pontuação, navegação)
│
└── assets/
    └── images/         # Imagens e ilustrações (opcional)
```

---

## 🎯 Sistema de Pontuação

| Ação | Pontos |
|------|--------|
| Resposta correta | 100 pts base |
| Bônus de velocidade | +5 pts × segundos restantes |
| Resposta errada | 0 pts |
| Tempo esgotado | 0 pts |

### Medalhas Finais

| Desempenho | Medalha |
|-----------|---------|
| ≥ 90% do máximo | 🥇 Medalha de Ouro – Economista Global |
| ≥ 75% do máximo | 🥈 Medalha de Prata – Analista Econômico |
| ≥ 60% do máximo | 🥉 Medalha de Bronze – Estudante Dedicado |
| < 60% do máximo | 📖 Continue estudando! |

---

## 🛠️ Personalização

### Adicionar novas perguntas

Edite o arquivo `js/data.js` e adicione perguntas no array `questions` de qualquer fase:

```javascript
{
  text: "Sua pergunta aqui?",
  image: { type: "emoji", content: "💡" },
  options: [
    "Opção A",
    "Opção B",   // <- índice 1 (correto)
    "Opção C",
    "Opção D",
  ],
  correct: 1,   // índice da resposta correta (0-based)
  feedback: "Explicação que aparece após a resposta.",
},
```

### Adicionar imagens reais

Coloque a imagem em `assets/images/` e use:

```javascript
image: { type: "url", url: "assets/images/sua-imagem.jpg" }
```

### Alterar tempo por pergunta

No arquivo `js/data.js`, mude a constante:

```javascript
const TIME_LIMIT_SEC = 20; // segundos
```

---

## 📖 Base Curricular

- **Disciplina:** Geografia
- **Série:** 9º Ano – Ensino Fundamental (Anos Finais)
- **Bimestre:** 2º Bimestre
- **Habilidade BNCC:** EF09GE05 – Analisar fatos e situações referentes à integração mundial econômica, política e cultural
- **Tema:** Moedas e circuitos da economia global

---

## 📝 Licença

Este projeto é de uso educacional, desenvolvido com base em material didático da SEDUC-SP.

Distribuído sob licença [MIT](https://opensource.org/licenses/MIT).

---

## 🤝 Contribuições

Contribuições são bem-vindas! Para contribuir:

1. Faça um **Fork** do projeto
2. Crie uma branch: `git checkout -b feature/nova-fase`
3. Commit suas mudanças: `git commit -m 'Adiciona Fase 6 sobre criptomoedas'`
4. Push: `git push origin feature/nova-fase`
5. Abra um **Pull Request**

---

*Desenvolvido para tornar o aprendizado de Economia Global mais interativo e divertido* 🌍💰
