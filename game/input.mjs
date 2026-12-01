// input.mjs - Keyboard and mouse input handling

export class Input {
    constructor(player, world, gather, craft) {
        this.player = player;
        this.world = world;
        this.gather = gather;
        this.craft = craft;
        this.keys = {};
        this.mouseX = 0;
        this.mouseY = 0;
        this.mouseDown = false;
        this.canvas = document.getElementById('game');

        this.setupEventListeners();
    }

    setupEventListeners() {
        // Keyboard
        document.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;

            // Movement
            if (e.code === 'KeyW' || e.code === 'ArrowUp') {
                this.player.move(0, -this.player.speed, this.world);
            }
            if (e.code === 'KeyS' || e.code === 'ArrowDown') {
                this.player.move(0, this.player.speed, this.world);
            }
            if (e.code === 'KeyA' || e.code === 'ArrowLeft') {
                this.player.move(-this.player.speed, 0, this.world);
            }
            if (e.code === 'KeyD' || e.code === 'ArrowRight') {
                this.player.move(this.player.speed, 0, this.world);
            }

            // Crafting
            if (e.code === 'KeyC') {
                this.tryCraft(0); // Campfire
            }
        });

        document.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });

        // Mouse
        document.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouseX = e.clientX - rect.left;
            this.mouseY = e.clientY - rect.top;
        });

        document.addEventListener('mousedown', (e) => {
            this.mouseDown = true;
            this.tryHarvest();
        });

        document.addEventListener('mouseup', () => {
            this.mouseDown = false;
        });
    }

    tryHarvest() {
        const result = this.gather.tryHarvest(this.world, this.mouseX, this.mouseY);
        if (result.success) {
            console.log(result.message);
        }
    }

    tryCraft(recipeIndex) {
        const result = this.craft.tryCraft(recipeIndex);
        if (result.success) {
            console.log(result.message);
        } else {
            console.log(result.message);
        }
    }
}
