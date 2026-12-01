// player.mjs - Player character with health, hunger, and movement

export class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = 20;
        this.speed = 200;
        this.health = 100;
        this.maxHealth = 100;
        this.hunger = 100;
        this.maxHunger = 100;
        this.inventory = {
            wood: 0,
            stone: 0,
            berry: 0
        };
        this.lastHungerTick = 0;
        this.hungerRate = 5; // hunger per second
    }

    update(deltaTime, dayNight) {
        // Update hunger
        if (Date.now() - this.lastHungerTick > 1000) {
            this.hunger = Math.max(0, this.hunger - this.hungerRate * deltaTime / 1000);
            this.lastHungerTick = Date.now();
        }

        // Check death
        if (this.health <= 0) {
            this.health = 0;
            // Respawn logic could go here
        }
    }

    move(dx, dy, world) {
        const newX = this.x + dx;
        const newY = this.y + dy;

        if (!world.isBlocked(newX, newY)) {
            this.x = newX;
            this.y = newY;
        }
    }

    takeDamage(amount) {
        this.health = Math.max(0, this.health - amount);
    }

    heal(amount) {
        this.health = Math.min(this.maxHealth, this.health + amount);
    }

    eat() {
        if (this.hunger < 100) {
            this.hunger = Math.min(this.maxHunger, this.hunger + 25);
        }
    }

    addResource(type, amount) {
        if (this.inventory.hasOwnProperty(type)) {
            this.inventory[type] += amount;
        }
    }

    hasResources(required) {
        for (const [type, amount] of Object.entries(required)) {
            if (this.inventory[type] < amount) {
                return false;
            }
        }
        return true;
    }

    removeResources(required) {
        for (const [type, amount] of Object.entries(required)) {
            this.inventory[type] -= amount;
        }
    }
}
