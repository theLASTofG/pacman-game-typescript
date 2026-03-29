interface Position {
    x: number;
    y: number;
}
interface Direction extends Position {
    dx: number;
    dy: number;
}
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
interface Pellet extends Position {
    eaten: boolean;
}
declare class PacManGame {
    private canvas;
    private ctx;
    private tileSize;
    private cols;
    private rows;
    private pacman;
    private ghosts;
    private pellets;
    private score;
    private level;
    private lives;
    private gameRunning;
    private gamePaused;
    private pelletsEaten;
    constructor(canvasId: string);
    private reset;
    private generatePellets;
    private setupEventListeners;
    private handleKeyDown;
    private update;
    private moveGhost;
    private canMove;
    private checkGhostCollision;
    private resetPositions;
    private nextLevel;
    private gameOver;
    private updateUI;
    private draw;
    private drawPacMan;
    private drawGhost;
    start(): void;
    pause(): void;
    private gameLoop;
}
declare let game: PacManGame;
//# sourceMappingURL=game.d.ts.map