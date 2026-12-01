// gather.mjs - Resource gathering mechanics

export class Gather {
    constructor(player) {
        this.player = player;
        this.harvestRange = 50;
        this.harvestCooldown = 0;
    }

    update(deltaTime, dayNight) {
        if (this.harvestCooldown > 0) {
            this.harvestCooldown -= deltaTime;
        }
    }

    tryHarvest(world, x, y) {
        if (this.harvestCooldown > 0) {
            return { success: false, message: 'Cooldown active' };
        }

        const resource = world.getResourceAt(x, y);
        if (!resource) {
            return { success: false, message: 'Nothing to harvest' };
        }

        if (resource.harvested) {
            return { success: false, message: 'Already harvested' };
        }

        // Check distance
        const dx = x - this.player.x;
        const dy = y - this.player.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > this.harvestRange) {
            return { success: false, message: 'Too far' };
        }

        // Harvest
        resource.harvested = true;
        this.player.addResource(resource.resource, resource.value);
        this.harvestCooldown = 500;

        return {
            success: true,
            message: `Harvested ${resource.resource} (+${resource.value})`,
            resource: resource
        };
    }
}
