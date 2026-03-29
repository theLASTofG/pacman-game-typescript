"use strict";
class PacManGame {
    constructor(canvasId) {
        this.score = 0;
        this.level = 1;
        this.lives = 3;
        this.gameRunning = false;
        this.gamePaused = false;
        this.pelletsEaten = 0;
        this.gameLoop = () => {
            this.update();
            this.draw();
            if (this.gameRunning) {
                requestAnimationFrame(this.gameLoop);
            }
        };
        const canvasElement = document.getElementById(canvasId);
        if (!canvasElement || !(canvasElement instanceof HTMLCanvasElement)) {
            throw new Error(`Canvas com id "${canvasId}" não encontrado`);
        }
        this.canvas = canvasElement;
        const context = this.canvas.getContext('2d');
        if (!context) {
            throw new Error('Não foi possível obter contexto 2D do canvas');
        }
        this.ctx = context;
        this.tileSize = 20;
        this.cols = this.canvas.width / this.tileSize;
        this.rows = this.canvas.height / this.tileSize;
        this.reset();
        this.setupEventListeners();
    }
    reset() {
        // Pac-Man
        this.pacman = {
            x: 1,
            y: 1,
            dx: 0,
            dy: 0,
            nextDx: 0,
            nextDy: 0,
            speed: 1
        };
        // Fantasmas
        this.ghosts = [
            { x: 8, y: 8, dx: 1, dy: 0, color: '#ff0000', speed: 0.8 }, // Vermelho
            { x: 9, y: 9, dx: -1, dy: 0, color: '#ffb8ff', speed: 0.8 }, // Rosa
            { x: 10, y: 8, dx: 0, dy: 1, color: '#00ffff', speed: 0.8 }, // Ciano
        ];
        // Pellets (maçãs/projetos)
        this.pellets = [];
        this.generatePellets();
        // Game state
        this.score = 0;
        this.level = 1;
        this.lives = 3;
        this.gameRunning = false;
        this.gamePaused = false;
        this.pelletsEaten = 0;
    }
    generatePellets() {
        this.pellets = [];
        for (let i = 0; i < 30; i++) {
            let x, y;
            do {
                x = Math.floor(Math.random() * this.cols);
                y = Math.floor(Math.random() * this.rows);
            } while ((x < 2 && y < 2) || this.pellets.some(p => p.x === x && p.y === y));
            this.pellets.push({ x, y, eaten: false });
        }
    }
    setupEventListeners() {
        document.addEventListener('keydown', (e) => this.handleKeyDown(e));
    }
    handleKeyDown(e) {
        const key = e.key.toLowerCase();
        switch (key) {
            case 'arrowup':
            case 'w':
                this.pacman.nextDx = 0;
                this.pacman.nextDy = -1;
                break;
            case 'arrowdown':
            case 's':
                this.pacman.nextDx = 0;
                this.pacman.nextDy = 1;
                break;
            case 'arrowleft':
            case 'a':
                this.pacman.nextDx = -1;
                this.pacman.nextDy = 0;
                break;
            case 'arrowright':
            case 'd':
                this.pacman.nextDx = 1;
                this.pacman.nextDy = 0;
                break;
        }
    }
    update() {
        if (!this.gameRunning || this.gamePaused)
            return;
        // Atualizar direção do Pac-Man
        if (this.canMove(this.pacman.x + this.pacman.nextDx, this.pacman.y + this.pacman.nextDy)) {
            this.pacman.dx = this.pacman.nextDx;
            this.pacman.dy = this.pacman.nextDy;
        }
        // Mover Pac-Man
        const newX = this.pacman.x + this.pacman.dx;
        const newY = this.pacman.y + this.pacman.dy;
        if (this.canMove(newX, newY)) {
            this.pacman.x = newX;
            this.pacman.y = newY;
        }
        // Verificar colisão com pellets
        const pellet = this.pellets.find(p => p.x === this.pacman.x && p.y === this.pacman.y && !p.eaten);
        if (pellet) {
            pellet.eaten = true;
            this.score += 10;
            this.pelletsEaten++;
            if (this.pelletsEaten === this.pellets.length) {
                this.nextLevel();
            }
        }
        // Mover fantasmas
        this.ghosts.forEach(ghost => {
            this.moveGhost(ghost);
        });
        // Verificar colisão com fantasmas
        this.checkGhostCollision();
        // Atualizar UI
        this.updateUI();
    }
    moveGhost(ghost) {
        const directions = [
            { x: 0, y: 0, dx: 1, dy: 0 },
            { x: 0, y: 0, dx: -1, dy: 0 },
            { x: 0, y: 0, dx: 0, dy: 1 },
            { x: 0, y: 0, dx: 0, dy: -1 }
        ];
        // IA simples: tentar se aproximar do Pac-Man
        const distanceToTarget = directions.map(dir => {
            const newX = ghost.x + dir.dx;
            const newY = ghost.y + dir.dy;
            const distance = Math.abs(newX - this.pacman.x) + Math.abs(newY - this.pacman.y);
            return { ...dir, distance };
        });
        // 70% de chance de ir em direção ao Pac-Man, 30% aleatório
        let nextDir;
        if (Math.random() < 0.7) {
            nextDir = distanceToTarget.reduce((min, curr) => curr.distance < min.distance ? curr : min);
        }
        else {
            nextDir = directions[Math.floor(Math.random() * directions.length)];
        }
        const newX = ghost.x + nextDir.dx;
        const newY = ghost.y + nextDir.dy;
        if (this.canMove(newX, newY)) {
            ghost.x = newX;
            ghost.y = newY;
            ghost.dx = nextDir.dx;
            ghost.dy = nextDir.dy;
        }
    }
    canMove(x, y) {
        return x >= 0 && x < this.cols && y >= 0 && y < this.rows;
    }
    checkGhostCollision() {
        for (let ghost of this.ghosts) {
            if (ghost.x === this.pacman.x && ghost.y === this.pacman.y) {
                this.lives--;
                if (this.lives <= 0) {
                    this.gameOver();
                }
                else {
                    this.resetPositions();
                }
                break;
            }
        }
    }
    resetPositions() {
        this.pacman.x = 1;
        this.pacman.y = 1;
        this.pacman.dx = 0;
        this.pacman.dy = 0;
        this.ghosts.forEach((ghost, index) => {
            ghost.x = 8 + index;
            ghost.y = 8 + index;
        });
    }
    nextLevel() {
        this.level++;
        this.score += 100;
        this.pelletsEaten = 0;
        this.generatePellets();
        this.resetPositions();
        // Aumentar dificuldade
        this.ghosts.forEach(ghost => {
            ghost.speed += 0.1;
        });
    }
    gameOver() {
        this.gameRunning = false;
        alert(`Game Over! Pontuação final: ${this.score}`);
    }
    updateUI() {
        const scoreEl = document.getElementById('score');
        const levelEl = document.getElementById('level');
        const livesEl = document.getElementById('lives');
        if (scoreEl)
            scoreEl.textContent = this.score.toString();
        if (levelEl)
            levelEl.textContent = this.level.toString();
        if (livesEl)
            livesEl.textContent = this.lives.toString();
    }
    draw() {
        // Limpar canvas
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        // Desenhar grade
        this.ctx.strokeStyle = '#333';
        this.ctx.lineWidth = 0.5;
        for (let i = 0; i <= this.cols; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(i * this.tileSize, 0);
            this.ctx.lineTo(i * this.tileSize, this.canvas.height);
            this.ctx.stroke();
        }
        for (let i = 0; i <= this.rows; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, i * this.tileSize);
            this.ctx.lineTo(this.canvas.width, i * this.tileSize);
            this.ctx.stroke();
        }
        // Desenhar Pac-Man
        this.drawPacMan();
        // Desenhar fantasmas
        this.ghosts.forEach(ghost => this.drawGhost(ghost));
        // Desenhar pellets
        this.pellets.forEach(pellet => {
            if (!pellet.eaten) {
                this.ctx.fillStyle = '#ffff00';
                this.ctx.fillRect(pellet.x * this.tileSize + 7, pellet.y * this.tileSize + 7, 6, 6);
            }
        });
    }
    drawPacMan() {
        const x = this.pacman.x * this.tileSize + this.tileSize / 2;
        const y = this.pacman.y * this.tileSize + this.tileSize / 2;
        const radius = this.tileSize / 2 - 2;
        // Calcular ângulo baseado na direção
        let angle = 0;
        if (this.pacman.dx === 1)
            angle = 0;
        else if (this.pacman.dx === -1)
            angle = Math.PI;
        else if (this.pacman.dy === 1)
            angle = Math.PI / 2;
        else if (this.pacman.dy === -1)
            angle = -Math.PI / 2;
        this.ctx.fillStyle = '#ffff00';
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, angle + 0.2, angle - 0.2 + Math.PI * 2, false);
        this.ctx.lineTo(x, y);
        this.ctx.fill();
    }
    drawGhost(ghost) {
        const x = ghost.x * this.tileSize;
        const y = ghost.y * this.tileSize;
        const size = this.tileSize;
        this.ctx.fillStyle = ghost.color;
        // Corpo
        this.ctx.fillRect(x + 2, y + 2, size - 4, size - 6);
        // Cabeça
        this.ctx.beginPath();
        this.ctx.arc(x + size / 2, y + size / 2 - 2, size / 2 - 2, Math.PI, 0, false);
        this.ctx.fill();
        // Olhos
        this.ctx.fillStyle = '#fff';
        this.ctx.fillRect(x + 5, y + 4, 3, 3);
        this.ctx.fillRect(x + size - 8, y + 4, 3, 3);
    }
    start() {
        this.gameRunning = true;
        this.gamePaused = false;
        this.gameLoop();
    }
    pause() {
        this.gamePaused = !this.gamePaused;
    }
}
// Inicializar jogo
let game;
document.addEventListener('DOMContentLoaded', () => {
    game = new PacManGame('gameCanvas');
    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const resetBtn = document.getElementById('resetBtn');
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            if (!game['gameRunning']) {
                game.start();
                startBtn.disabled = true;
                pauseBtn.disabled = false;
            }
        });
    }
    if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
            game.pause();
            pauseBtn.textContent = game['gamePaused'] ? 'Retomar' : 'Pausar';
        });
    }
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            game['reset']();
            game['draw']();
            startBtn.disabled = false;
            pauseBtn.disabled = true;
            pauseBtn.textContent = 'Pausar';
        });
    }
    // Desenho inicial
    game['draw']();
});
//# sourceMappingURL=game.js.map