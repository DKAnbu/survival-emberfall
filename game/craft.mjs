// craft.mjs - Crafting system

export class Craft {
    constructor(player) {
        this.player = player;
        this.craftingCooldown = 0;
        this.craftingRecipes = [
            {
                name: 'campfire',
                displayName: 'Campfire',
                resources: { wood: 5 },
                description: 'Provides light at night and warmth',
                produces: 'campfire',
                effect: 'light'
            },
            {
                name: 'arrow',
                displayName: 'Arrow',
                resources: { wood: 1, stone: 1 },
                description: 'Weapon for ranged attacks',
                produces: 'arrow',
                effect: 'weapon'
            }
        ];
    }

    update(deltaTime) {
        if (this.craftingCooldown > 0) {
            this.craftingCooldown -= deltaTime;
        }
    }

    tryCraft(recipeIndex) {
        if (this.craftingCooldown > 0) {
            return { success: false, message: 'Crafting cooldown' };
        }

        const recipe = this.craftingRecipes[recipeIndex];
        if (!recipe) {
            return { success: false, message: 'Invalid recipe' };
        }

        if (!this.player.hasResources(recipe.resources)) {
            return { success: false, message: 'Insufficient resources' };
        }

        // Craft
        this.player.removeResources(recipe.resources);
        this.craftingCooldown = 1000;

        // The crafted item lands in the inventory (visible in the HUD)
        this.player.inventory[recipe.produces] = (this.player.inventory[recipe.produces] || 0) + 1;

        return {
            success: true,
            message: `Crafted ${recipe.displayName}`,
            recipe: recipe
        };
    }

    getRecipes() {
        return this.craftingRecipes;
    }
}
