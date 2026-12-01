// render.mjs - Canvas rendering

export class Render {
    constructor(world, player, dayNight) {
        this.world = world;
        this.player = player;
        this.dayNight = dayNight;
        this.canvas = document.getElementById('game');
        this.ctx = this.canvas.getContext('2d');
        this.inventory = document.getElementById('inventory');
    }

    update(deltaTime) {
        // Update inventory UI
        this.updateInventoryUI();
    }

    render() {
        const ctx = this.ctx;
        const brightness = this.dayNight.getBrightness();

        // Clear canvas
        ctx.fillStyle = this.dayNight.isDay ? '#87CEEB' : '#1a1a2e';
        ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Apply brightness
        ctx.globalAlpha = brightness;

        // Draw world
        this.renderWorld();
        this.renderPlayer();
        this.renderUI();

        ctx.globalAlpha = 1.0;
    }

    renderWorld() {
        const ctx = this.ctx;

        // Draw obstacles
        for (const obstacle of this.world.obstacles) {
            ctx.font = `${obstacle.size}px Arial`;
            ctx.fillText(obstacle.emoji, obstacle.x - obstacle.size/2, obstacle.y + obstacle.size/2);
        }

        // Draw resources
        for (const resource of this.world.resources) {
            if (!resource.harvested) {
                ctx.font = `${resource.size}px Arial`;
                ctx.fillText(resource.emoji, resource.x - resource.size/2, resource.y + resource.size/2);
            }
        }

        // Draw threats
        for (const threat of this.world.threats) {
            ctx.font = `${threat.size}px Arial`;
            ctx.fillText(threat.emoji, threat.x - threat.size/2, threat.y + threat.size/2);
        }

        // Draw campfires
        for (const fire of this.world.campfires) {
            ctx.font = `${fire.size}px Arial`;
            ctx.fillText('🔥', fire.x - fire.size / 2, fire.y + fire.size / 2);
        }
    }

    renderPlayer() {
        const ctx = this.ctx;

        // Draw player
        ctx.font = `${this.player.size}px Arial`;
        ctx.fillText('🧑', this.player.x - this.player.size/2, this.player.y + this.player.size/2);

        // Draw attack range indicator
        ctx.strokeStyle = 'rgba(255, 0, 0, 0.3)';
        ctx.beginPath();
        ctx.arc(this.player.x, this.player.y, 50, 0, Math.PI * 2);
        ctx.stroke();
    }

    renderUI() {
        const ctx = this.ctx;

        // Update health bar
        const healthFill = document.getElementById('health-fill');
        const healthPercent = (this.player.health / this.player.maxHealth) * 100;
        healthFill.style.width = `${healthPercent}%`;

        // Update hunger bar
        const hungerFill = document.getElementById('hunger-fill');
        const hungerPercent = (this.player.hunger / this.player.maxHunger) * 100;
        hungerFill.style.width = `${hungerPercent}%`;

        // Update day/night indicator
        const indicator = document.getElementById('day-night-indicator');
        indicator.textContent = this.dayNight.getDayNightIndicator();
    }

    updateInventoryUI() {
        const inventory = document.getElementById('inventory');
        inventory.innerHTML = '';

        // Short icon + count per slot (slot is only 40px wide)
        const icons = { wood: '🪵', stone: '🪨', berry: '🫐', campfire: '🔥', arrow: '🏹' };
        for (const [item, count] of Object.entries(this.player.inventory)) {
            if (count > 0) {
                const slot = document.createElement('div');
                slot.className = 'inventory-slot';
                slot.textContent = `${icons[item] || item} ${count}`;
                inventory.appendChild(slot);
            }
        }
    }
}
