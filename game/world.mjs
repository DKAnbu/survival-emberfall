// world.mjs - Procedural world with terrain, resources, and threats

export class World {
    constructor(seed = 1) {
        this.width = 800;
        this.height = 600;
        this.resources = [];
        this.threats = [];
        this.obstacles = [];
        this.campfires = [];
        this.seed = seed;
        this.spawnResources();
        this.spawnThreats();
        this.spawnObstacles();
    }

    // Pseudo-random number generator with seed
    random() {
        const x = Math.sin(this.seed++) * 10000;
        return x - Math.floor(x);
    }

    spawnResources() {
        const resourceTypes = [
            { name: 'tree', emoji: '🌲', color: '#2d5a27', resource: 'wood', value: 10 },
            { name: 'rock', emoji: '🪨', color: '#666666', resource: 'stone', value: 15 },
            { name: 'berry', emoji: '🫐', color: '#4a1c5e', resource: 'berry', value: 5 }
        ];

        for (let i = 0; i < 50; i++) {
            const type = resourceTypes[Math.floor(this.random() * resourceTypes.length)];
            this.resources.push({
                x: this.random() * (this.width - 100) + 50,
                y: this.random() * (this.height - 100) + 50,
                type: type.name,
                emoji: type.emoji,
                color: type.color,
                resource: type.resource,
                value: type.value,
                size: 20 + this.random() * 15,
                harvested: false
            });
        }
    }

    spawnThreats() {
        const threatTypes = [
            { name: 'wolf', emoji: '🐺', color: '#4a4a4a', speed: 1.5, health: 30, damage: 10 },
            { name: 'shadow', emoji: '🌑', color: '#1a1a2e', speed: 2, health: 20, damage: 5 },
            { name: 'bear', emoji: '🐻', color: '#5c4033', speed: 1, health: 50, damage: 20 }
        ];

        for (let i = 0; i < 8; i++) {
            const type = threatTypes[Math.floor(this.random() * threatTypes.length)];
            this.threats.push({
                x: this.random() * (this.width - 100) + 50,
                y: this.random() * (this.height - 100) + 50,
                type: type.name,
                emoji: type.emoji,
                color: type.color,
                speed: type.speed,
                health: type.health,
                maxHealth: type.health,
                damage: type.damage,
                size: 30 + this.random() * 20,
                aggroRange: 200,
                attackCooldown: 0
            });
        }
    }

    spawnObstacles() {
        const obstacleTypes = [
            { name: 'bush', emoji: '🌿', color: '#3a7a3a', size: 25 },
            { name: 'rock', emoji: '🪨', color: '#777777', size: 35 },
            { name: 'tree', emoji: '🌳', color: '#1a5c1a', size: 45 }
        ];

        for (let i = 0; i < 20; i++) {
            const type = obstacleTypes[Math.floor(this.random() * obstacleTypes.length)];
            this.obstacles.push({
                x: this.random() * (this.width - 100) + 50,
                y: this.random() * (this.height - 100) + 50,
                type: type.name,
                emoji: type.emoji,
                color: type.color,
                size: type.size
            });
        }
    }

    getResourceAt(x, y) {
        for (const resource of this.resources) {
            if (!resource.harvested) {
                const dx = x - resource.x;
                const dy = y - resource.y;
                if (Math.sqrt(dx * dx + dy * dy) < resource.size) {
                    return resource;
                }
            }
        }
        return null;
    }

    getThreatAt(x, y) {
        for (const threat of this.threats) {
            const dx = x - threat.x;
            const dy = y - threat.y;
            if (Math.sqrt(dx * dx + dy * dy) < threat.size) {
                return threat;
            }
        }
        return null;
    }

    getObstacleAt(x, y) {
        for (const obstacle of this.obstacles) {
            const dx = x - obstacle.x;
            const dy = y - obstacle.y;
            if (Math.sqrt(dx * dx + dy * dy) < obstacle.size) {
                return obstacle;
            }
        }
        return null;
    }

    isBlocked(x, y) {
        return this.getObstacleAt(x, y) !== null;
    }

    update(deltaTime) {
        // Update threats
        for (const threat of this.threats) {
            // Chase player if in aggro range
            const dx = player.x - threat.x;
            const dy = player.y - threat.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < threat.aggroRange) {
                const moveX = (dx / distance) * threat.speed;
                const moveY = (dy / distance) * threat.speed;

                if (!this.isBlocked(threat.x + moveX, threat.y + moveY)) {
                    threat.x += moveX;
                    threat.y += moveY;
                }

                // Attack cooldown
                if (threat.attackCooldown > 0) {
                    threat.attackCooldown -= deltaTime;
                } else if (distance < threat.size + player.size) {
                    player.takeDamage(threat.damage);
                    threat.attackCooldown = 1000;
                }
            }
        }
    }
}
