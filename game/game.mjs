// game.mjs - Main entry point that imports all modules
import { World } from './world.mjs';
import { Player } from './player.mjs';
import { Gather } from './gather.mjs';
import { Craft } from './craft.mjs';
import { DayNight } from './daynight.mjs';
import { Render } from './render.mjs';
import { Input } from './input.mjs';
import { Audio } from './audio.mjs';

// Parse URL parameters
const params = new URLSearchParams(window.location.search);
const shotName = params.get('shot');
const seed = parseInt(params.get('seed') || '1', 10);

console.log('Starting Emberfall Survival...');
console.log('Shot:', shotName, 'Seed:', seed);

// Initialize game with seed for deterministic world
const world = new World(seed);
const player = new Player(400, 300);
const gather = new Gather(player);
const craft = new Craft(player);
const dayNight = new DayNight(seed);
const render = new Render(world, player, dayNight);
const input = new Input(player, world, gather, craft);
const audio = new Audio();

// Apply shot-specific initial conditions
if (shotName === 'day') {
    // Day: full resources, player near resources
    player.inventory = { wood: 5, stone: 3, berry: 10 };
    player.health = 100;
    player.hunger = 100;
    // Place player near resources
    player.x = 400;
    player.y = 300;
} else if (shotName === 'night') {
    // Night: campfire built and lit, threat closing in
    player.inventory = { wood: 0, stone: 0, berry: 0 };
    player.health = 80;
    player.hunger = 80;
    // Place player near campfire (near top-left)
    player.x = 200;
    player.y = 150;
    // Force night: cycle time 30000 is the start of the night half
    dayNight.time = 30000;
    dayNight.isDay = false;
    // Lit campfire beside the player (built earlier in the day)
    world.campfires.push({ x: 260, y: 150, size: 36 });
    // A threat close by, in view
    world.threats[0].x = 330;
    world.threats[0].y = 230;
} else if (shotName === 'craft') {
    // Craft: campfire crafted, arrows available
    player.inventory = { wood: 8, stone: 5, berry: 0 };
    player.health = 100;
    player.hunger = 100;
    player.x = 400;
    player.y = 300;
    // Craft for real: campfire (5 wood), then two arrows (cooldown reset between crafts)
    craft.tryCraft(0);
    world.campfires.push({ x: 460, y: 300, size: 36 });
    craft.craftingCooldown = 0;
    craft.tryCraft(1);
    craft.craftingCooldown = 0;
    craft.tryCraft(1);
}

// Game loop
let lastTime = 0;
function gameLoop(timestamp) {
    const deltaTime = timestamp - lastTime;
    lastTime = timestamp;

    // Update game state
    dayNight.update(deltaTime);
    player.update(deltaTime, dayNight);
    gather.update(deltaTime, dayNight);
    craft.update(deltaTime, dayNight);
    render.update(deltaTime);
    audio.update(deltaTime);

    // Render
    render.render();

    requestAnimationFrame(gameLoop);
}

// Start game
requestAnimationFrame(gameLoop);

console.log('Emberfall Survival started!');
