// Get canvases and contexts for both players
const canvas1 = document.getElementById('player1Canvas');
const ctx1 = canvas1.getContext('2d');
const canvas2 = document.getElementById('player2Canvas');
const ctx2 = canvas2.getContext('2d');

// Set canvas dimensions
canvas1.width = window.innerWidth / 2;
canvas1.height = window.innerHeight;
canvas2.width = window.innerWidth / 2;
canvas2.height = window.innerHeight;

// Player definitions
const player1 = {
    vehicle: {
        x: 100,
        y: 100,
        speed: 2,
        width: 50,
        height: 30,
        color: 'green'
    },
    keys: {}
};

const player2 = {
    vehicle: {
        x: 100,
        y: 100,
        speed: 2,
        width: 50,
        height: 30,
        color: 'blue'
    },
    keys: {}
};

// Handle keyboard input for both players
document.addEventListener('keydown', (e) => {
    // Player 1: WASD
    if (e.key === 'w' || e.key === 's' || e.key === 'a' || e.key === 'd') {
        player1.keys[e.key] = true;
    }
    // Player 2: Arrow Keys
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        player2.keys[e.key] = true;
    }
});

document.addEventListener('keyup', (e) => {
    // Player 1: WASD
    if (e.key === 'w' || e.key === 's' || e.key === 'a' || e.key === 'd') {
        player1.keys[e.key] = false;
    }
    // Player 2: Arrow Keys
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        player2.keys[e.key] = false;
    }
});

function update() {
    // Player 1 movement
    if (player1.keys['w']) {
        player1.vehicle.y -= player1.vehicle.speed;
    }
    if (player1.keys['s']) {
        player1.vehicle.y += player1.vehicle.speed;
    }
    if (player1.keys['a']) {
        player1.vehicle.x -= player1.vehicle.speed;
    }
    if (player1.keys['d']) {
        player1.vehicle.x += player1.vehicle.speed;
    }

    // Player 2 movement
    if (player2.keys['ArrowUp']) {
        player2.vehicle.y -= player2.vehicle.speed;
    }
    if (player2.keys['ArrowDown']) {
        player2.vehicle.y += player2.vehicle.speed;
    }
    if (player2.keys['ArrowLeft']) {
        player2.vehicle.x -= player2.vehicle.speed;
    }
    if (player2.keys['ArrowRight']) {
        player2.vehicle.x += player2.vehicle.speed;
    }
}

function draw() {
    // Clear canvases
    ctx1.clearRect(0, 0, canvas1.width, canvas1.height);
    ctx2.clearRect(0, 0, canvas2.width, canvas2.height);

    // Draw backgrounds
    ctx1.fillStyle = 'black';
    ctx1.fillRect(0, 0, canvas1.width, canvas1.height);
    ctx2.fillStyle = 'black';
    ctx2.fillRect(0, 0, canvas2.width, canvas2.height);

    // Draw player vehicles
    ctx1.fillStyle = player1.vehicle.color;
    ctx1.fillRect(player1.vehicle.x, player1.vehicle.y, player1.vehicle.width, player1.vehicle.height);

    ctx2.fillStyle = player2.vehicle.color;
    ctx2.fillRect(player2.vehicle.x, player2.vehicle.y, player2.vehicle.width, player2.vehicle.height);
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Start the game loop
gameLoop();
