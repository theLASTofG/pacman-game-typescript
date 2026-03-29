# 🎮 Pac-Man Game - TypeScript Web Version

Um jogo Pac-Man clássico desenvolvido em **TypeScript** com renderização em Canvas HTML5.

## ✨ Características

- ✅ **TypeScript Puro** - Código totalmente tipado e seguro
- ✅ **Canvas 2D** - Renderização de alta performance
- ✅ **IA de Fantasmas** - Lógica inteligente com 70% de acurácia
- ✅ **Sistema de Níveis** - Dificuldade progressiva
- ✅ **Responsivo** - Funciona em desktop e mobile
- ✅ **Sem Dependências** - Apenas HTML5 e TypeScript

## 🚀 Como Usar

### Opção 1: Compilar e Rodar Localmente

```bash
# Instalar dependências
npm install

# Compilar TypeScript
npm run build

# Servir localmente
npm run serve
```

Depois acesse: `http://localhost:8000`

### Opção 2: Usar TypeScript Diretamente

Se tiver TypeScript instalado globalmente:

```bash
# Compilar
tsc

# Servir
python3 -m http.server 8000
```

### Opção 3: Abrir Direto no Navegador

Se já tiver o arquivo `game.js` compilado, basta abrir `index.html` no navegador.

## 🎮 Como Jogar

### Controles
- **⬆️ W** - Mover para cima
- **⬇️ S** - Mover para baixo
- **⬅️ A** - Mover para esquerda
- **➡️ D** - Mover para direita
- **Setas do Teclado** - Alternativa aos controles WASD

### Objetivo
1. Colete todas as bolinhas amarelas (pellets)
2. Desvie dos 3 fantasmas coloridos
3. Complete o nível para avançar
4. Ganhe pontos e suba de nível

### Pontuação
- 🟡 Pellet coletado = **10 pontos**
- 🎯 Nível completo = **100 pontos bônus**
- 👻 Colisão com fantasma = **-1 vida**

## 📁 Estrutura do Projeto

```
pacman-game-ts/
├── game.ts              # Código principal em TypeScript
├── game.js              # Código compilado (gerado)
├── index.html           # Página HTML
├── tsconfig.json        # Configuração TypeScript
├── package.json         # Dependências do projeto
└── README.md            # Este arquivo
```

## 🛠️ Desenvolvimento

### Compilar em Tempo Real
```bash
npm run watch
```

### Modo Desenvolvimento (Compilar + Servir)
```bash
npm run dev
```

## 📝 Estrutura do Código TypeScript

### Interfaces
- `Position` - Coordenadas x, y
- `Direction` - Direção com dx, dy
- `PacMan` - Estado do Pac-Man
- `Ghost` - Estado dos fantasmas
- `Pellet` - Estado dos pellets

### Classe Principal: `PacManGame`

**Métodos Públicos:**
- `start()` - Inicia o jogo
- `pause()` - Pausa/Retoma o jogo

**Métodos Privados:**
- `reset()` - Reseta o jogo
- `generatePellets()` - Gera pellets aleatórios
- `update()` - Atualiza lógica do jogo
- `draw()` - Renderiza o jogo
- `moveGhost()` - Move fantasmas com IA
- `checkGhostCollision()` - Verifica colisões
- `gameLoop()` - Loop principal do jogo

## 🎨 Customização

### Mudar Cores dos Fantasmas
Edite em `game.ts`:
```typescript
this.ghosts = [
  { x: 8, y: 8, dx: 1, dy: 0, color: '#ff0000', speed: 0.8 }, // Vermelho
  { x: 9, y: 9, dx: -1, dy: 0, color: '#ffb8ff', speed: 0.8 }, // Rosa
  { x: 10, y: 8, dx: 0, dy: 1, color: '#00ffff', speed: 0.8 }, // Ciano
];
```

### Ajustar Dificuldade
```typescript
// Número de pellets
for (let i = 0; i < 30; i++) { // Aumentar para mais desafio

// Velocidade dos fantasmas
{ x: 8, y: 8, dx: 1, dy: 0, color: '#ff0000', speed: 0.8 } // Aumentar speed

// IA dos fantasmas (% de chance de ir em direção ao Pac-Man)
if (Math.random() < 0.7) { // Aumentar para mais inteligência
```

### Mudar Tamanho do Canvas
Em `index.html`:
```html
<canvas id="gameCanvas" width="400" height="400"></canvas>
```

## 🔍 Tipos TypeScript

O projeto usa tipos estritos para garantir segurança:

```typescript
interface PacMan extends Position {
  dx: number;
  dy: number;
  nextDx: number;
  nextDy: number;
  speed: number;
}

interface Ghost extends Position {
  dx: number;
  dy: number;
  color: string;
  speed: number;
}
```

## 🐛 Troubleshooting

### Canvas não aparece
- Verifique se o arquivo `game.js` foi compilado
- Abra o console (F12) para ver erros

### Jogo não responde aos controles
- Certifique-se de que o canvas tem foco
- Tente clicar no canvas antes de jogar

### TypeScript não compila
- Instale TypeScript: `npm install -g typescript`
- Verifique a versão: `tsc --version`

## 📊 Compatibilidade

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers

## 🚀 Próximas Melhorias

- [ ] Adicionar mais tipos de inimigos
- [ ] Sistema de power-ups
- [ ] Leaderboard local
- [ ] Múltiplos mapas
- [ ] Modo multiplayer
- [ ] Temas customizáveis
- [ ] Efeitos sonoros
- [ ] Animações suaves

## 📄 Licença

MIT License - Sinta-se livre para usar e modificar!

## 👨‍💻 Autor

**João Vitor Gomes Oliveira Rodrigues Resende**

- 📧 Email: Familiacore1500@gmail.com
- 🐙 GitHub: [theLASTofG](https://github.com/theLASTofG)
- 📍 Contagem - MG, Brasil

---

<div align="center">

**Made with ❤️ in TypeScript**

*"O código é poesia, e todo desenvolvedor é um poeta."*

</div>
