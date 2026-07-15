// Sandboxels Soldier Factions Mod

// --- WEAPONS ---

// Red Team Bullet
elements.red_bullet = {
    color: "#ffaa00",
    category: "soldier",
    state: "solid",
    density: 2000,
    tick: function(pixel) {
        if (!pixel.dir) pixel.dir = 1; // Default direction if spawned manually
        
        // Move multiple spaces per tick to simulate bullet speed
        for (let i = 0; i < 4; i++) { 
            var newX = pixel.x + pixel.dir;
            
            if (isEmpty(newX, pixel.y)) {
                movePixel(pixel, newX, pixel.y);
            } else if (!outOfBounds(newX, pixel.y)) {
                var target = pixelMap[newX][pixel.y];
                
                // If it hits an enemy, kill them
                if (target.element === "blue_soldier") {
                    changePixel(target, "blood");
                    deletePixel(pixel.x, pixel.y);
                    break; // Stop bullet movement
                } 
                // Destroy bullet if it hits a wall (ignore own team)
                else if (target.element !== "red_soldier" && target.element !== "red_bullet") {
                    deletePixel(pixel.x, pixel.y);
                    break;
                }
            } else {
                deletePixel(pixel.x, pixel.y); // Delete if it flies off-screen
                break;
            }
        }
    }
};

// Blue Team Bullet
elements.blue_bullet = {
    color: "#00ccff",
    category: "soldier",
    state: "solid",
    density: 2000,
    tick: function(pixel) {
        if (!pixel.dir) pixel.dir = 1; 
        
        for (let i = 0; i < 4; i++) { 
            var newX = pixel.x + pixel.dir;
            
            if (isEmpty(newX, pixel.y)) {
                movePixel(pixel, newX, pixel.y);
            } else if (!outOfBounds(newX, pixel.y)) {
                var target = pixelMap[newX][pixel.y];
                
                if (target.element === "red_soldier") {
                    changePixel(target, "blood");
                    deletePixel(pixel.x, pixel.y);
                    break; 
                } 
                else if (target.element !== "blue_soldier" && target.element !== "blue_bullet") {
                    deletePixel(pixel.x, pixel.y);
                    break;
                }
            } else {
                deletePixel(pixel.x, pixel.y); 
                break;
            }
        }
    }
};

// --- SOLDIERS ---

// Red Soldier
elements.red_soldier = {
    color: "#ff2222",
    category: "soldier",
    state: "solid",
    density: 1500,
    tick: function(pixel) {
        // Gravity: Fall down if empty space is below
        if (isEmpty(pixel.x, pixel.y + 1)) {
            movePixel(pixel, pixel.x, pixel.y + 1);
        } else {
            // Walk left or right randomly
            if (Math.random() < 0.2) {
                var moveDir = Math.random() < 0.5 ? -1 : 1;
                if (isEmpty(pixel.x + moveDir, pixel.y)) {
                    movePixel(pixel, pixel.x + moveDir, pixel.y);
                    pixel.dir = moveDir; // Remember which way they are facing
                }
            }
        }

        // Shoot bullets
        if (Math.random() < 0.03) { // 3% chance per tick to fire
            var shootDir = pixel.dir || (Math.random() < 0.5 ? -1 : 1);
            if (isEmpty(pixel.x + shootDir, pixel.y)) {
                createPixel("red_bullet", pixel.x + shootDir, pixel.y);
                // Assign the bullet the same direction the soldier is facing
                pixelMap[pixel.x + shootDir][pixel.y].dir = shootDir; 
            }
        }
    }
};

// Blue Soldier
elements.blue_soldier = {
    color: "#2222ff",
    category: "soldier",
    state: "solid",
    density: 1500,
    tick: function(pixel) {
        // Gravity
        if (isEmpty(pixel.x, pixel.y + 1)) {
            movePixel(pixel, pixel.x, pixel.y + 1);
        } else {
            // Walk left or right
            if (Math.random() < 0.2) {
                var moveDir = Math.random() < 0.5 ? -1 : 1;
                if (isEmpty(pixel.x + moveDir, pixel.y)) {
                    movePixel(pixel, pixel.x + moveDir, pixel.y);
                    pixel.dir = moveDir;
                }
            }
        }

        // Shoot bullets
        if (Math.random() < 0.03) { 
            var shootDir = pixel.dir || (Math.random() < 0.5 ? -1 : 1);
            if (isEmpty(pixel.x + shootDir, pixel.y)) {
                createPixel("blue_bullet", pixel.x + shootDir, pixel.y);
                pixelMap[pixel.x + shootDir][pixel.y].dir = shootDir;
            }
        }
    }
};