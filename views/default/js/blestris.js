class Blestris {
    constructor() {
        this.canvas = document.getElementById('blestris-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.nextCanvas = document.getElementById('blestris-next-canvas');
        this.nextCtx = this.nextCanvas.getContext('2d');
        
        this.BOARD_WIDTH = 10;
        this.BOARD_HEIGHT = 20;
        this.BLOCK_SIZE = 30;
        
        this.board = [];
        this.currentPiece = null;
        this.nextPiece = null;
        this.score = 0;
        this.lines = 0;
        this.level = 1;
        this.gameRunning = false;
        this.gamePaused = false;
        this.fallTime = 0;
        this.fallSpeed = 500;
        
        this.colors = {
            'I': '#00f5ff',
            'O': '#ffff00', 
            'T': '#a000f0',
            'S': '#00ff00',
            'Z': '#ff0000',
            'J': '#0000ff',
            'L': '#ff8000'
        };
        
        this.pieces = {
            'I': [
                [1, 1, 1, 1]
            ],
            'O': [
                [1, 1],
                [1, 1]
            ],
            'T': [
                [0, 1, 0],
                [1, 1, 1]
            ],
            'S': [
                [0, 1, 1],
                [1, 1, 0]
            ],
            'Z': [
                [1, 1, 0],
                [0, 1, 1]
            ],
            'J': [
                [1, 0, 0],
                [1, 1, 1]
            ],
            'L': [
                [0, 0, 1],
                [1, 1, 1]
            ]
        };
        
        this.pieceTypes = Object.keys(this.pieces);
        
        this.init();
    }
    
    init() {
        this.initBoard();
        this.bindEvents();
        this.showStartScreen();
    }
    
    initBoard() {
        this.board = Array(this.BOARD_HEIGHT).fill().map(() => Array(this.BOARD_WIDTH).fill(0));
    }
    
    bindEvents() {
        document.getElementById('blestris-start-btn').addEventListener('click', () => this.startGame());
        document.getElementById('blestris-restart-btn').addEventListener('click', () => this.startGame());
        document.getElementById('blestris-pause-btn').addEventListener('click', () => this.togglePause());
        document.getElementById('blestris-new-game-btn').addEventListener('click', () => this.startGame());
        
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        this.canvas.focus();
    }
    
    showStartScreen() {
        document.getElementById('blestris-start-screen').style.display = 'block';
        document.getElementById('blestris-game-over').style.display = 'none';
    }
    
    hideScreens() {
        document.getElementById('blestris-start-screen').style.display = 'none';
        document.getElementById('blestris-game-over').style.display = 'none';
    }
    
    startGame() {
        this.hideScreens();
        this.initBoard();
        this.score = 0;
        this.lines = 0;
        this.level = 1;
        this.gameRunning = true;
        this.gamePaused = false;
        this.fallTime = 0;
        this.fallSpeed = 500;
        
        this.currentPiece = this.createPiece();
        this.nextPiece = this.createPiece();
        
        this.updateScore();
        this.gameLoop();
    }
    
    createPiece() {
        const type = this.pieceTypes[Math.floor(Math.random() * this.pieceTypes.length)];
        return {
            type: type,
            shape: JSON.parse(JSON.stringify(this.pieces[type])),
            x: Math.floor(this.BOARD_WIDTH / 2) - Math.floor(this.pieces[type][0].length / 2),
            y: 0
        };
    }
    
    gameLoop() {
        if (!this.gameRunning || this.gamePaused) return;
        
        const now = Date.now();
        const deltaTime = now - (this.lastTime || now);
        this.lastTime = now;
        
        this.fallTime += deltaTime;
        
        if (this.fallTime >= this.fallSpeed) {
            this.movePieceDown();
            this.fallTime = 0;
        }
        
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
    
    movePieceDown() {
        if (this.canMovePiece(this.currentPiece, 0, 1)) {
            this.currentPiece.y++;
        } else {
            this.placePiece();
            this.clearLines();
            this.currentPiece = this.nextPiece;
            this.nextPiece = this.createPiece();
            
            if (!this.canMovePiece(this.currentPiece, 0, 0)) {
                this.gameOver();
            }
        }
    }
    
    canMovePiece(piece, dx, dy) {
        const newX = piece.x + dx;
        const newY = piece.y + dy;
        
        for (let y = 0; y < piece.shape.length; y++) {
            for (let x = 0; x < piece.shape[y].length; x++) {
                if (piece.shape[y][x]) {
                    const boardX = newX + x;
                    const boardY = newY + y;
                    
                    if (boardX < 0 || boardX >= this.BOARD_WIDTH || 
                        boardY >= this.BOARD_HEIGHT || 
                        (boardY >= 0 && this.board[boardY][boardX])) {
                        return false;
                    }
                }
            }
        }
        return true;
    }
    
    placePiece() {
        for (let y = 0; y < this.currentPiece.shape.length; y++) {
            for (let x = 0; x < this.currentPiece.shape[y].length; x++) {
                if (this.currentPiece.shape[y][x]) {
                    const boardY = this.currentPiece.y + y;
                    const boardX = this.currentPiece.x + x;
                    
                    if (boardY >= 0) {
                        this.board[boardY][boardX] = this.currentPiece.type;
                    }
                }
            }
        }
    }
    
    clearLines() {
        let linesCleared = 0;
        
        for (let y = this.BOARD_HEIGHT - 1; y >= 0; y--) {
            if (this.board[y].every(cell => cell !== 0)) {
                this.board.splice(y, 1);
                this.board.unshift(Array(this.BOARD_WIDTH).fill(0));
                linesCleared++;
                y++;
            }
        }
        
        if (linesCleared > 0) {
            this.lines += linesCleared;
            this.score += [0, 100, 300, 500, 800][linesCleared] * this.level;
            this.level = Math.floor(this.lines / 10) + 1;
            this.fallSpeed = Math.max(50, 500 - (this.level - 1) * 50);
            this.updateScore();
        }
    }
    
    rotatePiece() {
        const rotated = this.currentPiece.shape[0].map((_, i) => 
            this.currentPiece.shape.map(row => row[i]).reverse()
        );
        
        const originalShape = this.currentPiece.shape;
        this.currentPiece.shape = rotated;
        
        if (!this.canMovePiece(this.currentPiece, 0, 0)) {
            let wallKick = false;
            
            for (let dx of [-1, 1, -2, 2]) {
                if (this.canMovePiece(this.currentPiece, dx, 0)) {
                    this.currentPiece.x += dx;
                    wallKick = true;
                    break;
                }
            }
            
            if (!wallKick) {
                this.currentPiece.shape = originalShape;
            }
        }
    }
    
    hardDrop() {
        while (this.canMovePiece(this.currentPiece, 0, 1)) {
            this.currentPiece.y++;
        }
        this.movePieceDown();
    }
    
    handleKeyPress(e) {
        if (!this.gameRunning || this.gamePaused) {
            if (e.code === 'KeyP' && this.gameRunning) {
                this.togglePause();
            }
            return;
        }
        
        switch (e.code) {
            case 'ArrowLeft':
                e.preventDefault();
                if (this.canMovePiece(this.currentPiece, -1, 0)) {
                    this.currentPiece.x--;
                }
                break;
            case 'ArrowRight':
                e.preventDefault();
                if (this.canMovePiece(this.currentPiece, 1, 0)) {
                    this.currentPiece.x++;
                }
                break;
            case 'ArrowDown':
                e.preventDefault();
                if (this.canMovePiece(this.currentPiece, 0, 1)) {
                    this.currentPiece.y++;
                    this.score += 1;
                    this.updateScore();
                }
                break;
            case 'ArrowUp':
                e.preventDefault();
                this.rotatePiece();
                break;
            case 'Space':
                e.preventDefault();
                this.hardDrop();
                break;
            case 'KeyP':
                e.preventDefault();
                this.togglePause();
                break;
        }
    }
    
    togglePause() {
        if (!this.gameRunning) return;
        
        this.gamePaused = !this.gamePaused;
        
        if (this.gamePaused) {
            document.getElementById('blestris-pause-btn').textContent = 'Resume';
        } else {
            document.getElementById('blestris-pause-btn').textContent = 'Pause';
            this.gameLoop();
        }
    }
    
    gameOver() {
        this.gameRunning = false;
        document.getElementById('blestris-final-score').textContent = `Final Score: ${this.score}`;
        document.getElementById('blestris-game-over').style.display = 'block';
        document.getElementById('blestris-pause-btn').textContent = 'Pause';
    }
    
    updateScore() {
        document.getElementById('blestris-score').textContent = this.score;
        document.getElementById('blestris-lines').textContent = this.lines;
        document.getElementById('blestris-level').textContent = this.level;
    }
    
    draw() {
        this.ctx.fillStyle = '#0e1946';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.drawBoard();
        if (this.currentPiece) {
            this.drawPiece(this.currentPiece, this.ctx);
        }
        this.drawGrid();
        
        if (this.nextPiece) {
            this.drawNextPiece();
        }
        
        if (this.gamePaused) {
            this.drawPauseOverlay();
        }
    }
    
    drawBoard() {
        for (let y = 0; y < this.BOARD_HEIGHT; y++) {
            for (let x = 0; x < this.BOARD_WIDTH; x++) {
                if (this.board[y][x]) {
                    this.ctx.fillStyle = this.colors[this.board[y][x]];
                    this.ctx.fillRect(x * this.BLOCK_SIZE, y * this.BLOCK_SIZE, 
                                    this.BLOCK_SIZE - 1, this.BLOCK_SIZE - 1);
                    
                    this.ctx.strokeStyle = '#fff';
                    this.ctx.lineWidth = 1;
                    this.ctx.strokeRect(x * this.BLOCK_SIZE, y * this.BLOCK_SIZE, 
                                      this.BLOCK_SIZE - 1, this.BLOCK_SIZE - 1);
                }
            }
        }
    }
    
    drawPiece(piece, context, offsetX = 0, offsetY = 0) {
        context.fillStyle = this.colors[piece.type];
        
        for (let y = 0; y < piece.shape.length; y++) {
            for (let x = 0; x < piece.shape[y].length; x++) {
                if (piece.shape[y][x]) {
                    const drawX = (piece.x + x + offsetX) * this.BLOCK_SIZE;
                    const drawY = (piece.y + y + offsetY) * this.BLOCK_SIZE;
                    
                    context.fillRect(drawX, drawY, this.BLOCK_SIZE - 1, this.BLOCK_SIZE - 1);
                    
                    context.strokeStyle = '#fff';
                    context.lineWidth = 1;
                    context.strokeRect(drawX, drawY, this.BLOCK_SIZE - 1, this.BLOCK_SIZE - 1);
                }
            }
        }
    }
    
    drawGrid() {
        this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        this.ctx.lineWidth = 1;
        
        for (let x = 0; x <= this.BOARD_WIDTH; x++) {
            this.ctx.beginPath();
            this.ctx.moveTo(x * this.BLOCK_SIZE, 0);
            this.ctx.lineTo(x * this.BLOCK_SIZE, this.canvas.height);
            this.ctx.stroke();
        }
        
        for (let y = 0; y <= this.BOARD_HEIGHT; y++) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y * this.BLOCK_SIZE);
            this.ctx.lineTo(this.canvas.width, y * this.BLOCK_SIZE);
            this.ctx.stroke();
        }
    }
    
    drawNextPiece() {
        this.nextCtx.fillStyle = '#0e1946';
        this.nextCtx.fillRect(0, 0, this.nextCanvas.width, this.nextCanvas.height);
        
        const blockSize = 20;
        const centerX = (this.nextCanvas.width - this.nextPiece.shape[0].length * blockSize) / 2;
        const centerY = (this.nextCanvas.height - this.nextPiece.shape.length * blockSize) / 2;
        
        this.nextCtx.fillStyle = this.colors[this.nextPiece.type];
        
        for (let y = 0; y < this.nextPiece.shape.length; y++) {
            for (let x = 0; x < this.nextPiece.shape[y].length; x++) {
                if (this.nextPiece.shape[y][x]) {
                    const drawX = centerX + x * blockSize;
                    const drawY = centerY + y * blockSize;
                    
                    this.nextCtx.fillRect(drawX, drawY, blockSize - 1, blockSize - 1);
                    
                    this.nextCtx.strokeStyle = '#fff';
                    this.nextCtx.lineWidth = 1;
                    this.nextCtx.strokeRect(drawX, drawY, blockSize - 1, blockSize - 1);
                }
            }
        }
    }
    
    drawPauseOverlay() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.ctx.fillStyle = '#fff';
        this.ctx.font = 'bold 24px monospace';
        this.ctx.textAlign = 'center';
        this.ctx.fillText('PAUSED', this.canvas.width / 2, this.canvas.height / 2);
        
        this.ctx.font = '14px monospace';
        this.ctx.fillText('Press P to resume', this.canvas.width / 2, this.canvas.height / 2 + 30);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Blestris();
});