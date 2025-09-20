document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');
    const scoreEl = document.getElementById('score');
    const startGameBtn = document.getElementById('startGameBtn');

    canvas.width = 800;
    canvas.height = 600;

    let score = 0;
    let notes = [];
    let gameLoopInterval;
    let spawnInterval;
    let isPlaying = false;

    // A simple note class
    // This currently draws a circle, but you can replace this with an image
    class Note {
        constructor(x, y, speed) {
            this.x = x;
            this.y = y;
            this.speed = speed;
            this.width = 30;
            this.height = 30;
            this.color = 'crimson';
            // Example of using an image:
            // this.image = new Image();
            // this.image.src = 'path/to/note-image.png';
        }

        draw() {
            // Example of drawing an image:
            // ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.width / 2, 0, Math.PI * 2);
            ctx.fill();
        }

        update() {
            this.y += this.speed;
        }
    }

    function spawnNote() {
        const x = Math.random() * (canvas.width - 30);
        const y = -30;
        const speed = 2 + Math.random() * 3;
        notes.push(new Note(x, y, speed));
    }

    function gameLoop() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Update and draw notes
        for (let i = notes.length - 1; i >= 0; i--) {
            notes[i].update();
            notes[i].draw();

            // Remove notes that are off-screen
            if (notes[i].y > canvas.height) {
                notes.splice(i, 1);
            }
        }
    }

    function startGame() {
        if (isPlaying) {
            // Stop the game
            clearInterval(gameLoopInterval);
            clearInterval(spawnInterval);
            isPlaying = false;
            startGameBtn.textContent = 'Start Game';
            return;
        }

        isPlaying = true;
        score = 0;
        scoreEl.textContent = score;
        notes = [];

        // Clear any existing intervals
        clearInterval(gameLoopInterval);
        clearInterval(spawnInterval);

        gameLoopInterval = setInterval(gameLoop, 1000 / 60);
        spawnInterval = setInterval(spawnNote, 1000); // Spawn a new note every second
        startGameBtn.textContent = 'Stop Game';
    }

    function handleClick(event) {
        if (!isPlaying) return;
        const rect = canvas.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;

        for (let i = notes.length - 1; i >= 0; i--) {
            const note = notes[i];
            const distance = Math.sqrt(Math.pow(x - note.x, 2) + Math.pow(y - note.y, 2));
            if (distance < note.width / 2) {
                score++;
                scoreEl.textContent = score;
                notes.splice(i, 1);
                // Placeholder for playing a sound.
                // To add a sound, uncomment the following lines and provide the path to your sound file.
                // const clickSound = new Audio('path/to/your-sound.mp3');
                // clickSound.play();
                break;
            }
        }
    }

    startGameBtn.addEventListener('click', startGame);
    canvas.addEventListener('click', handleClick);
});
