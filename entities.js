class Character {
    constructor(x, y, team, weapon) {
        this.x = x; this.y = y;
        this.team = team; // 'T' hoặc 'CT'
        this.hp = 100;
        this.weapon = weapon;
        this.size = 20;
        this.speed = (weapon === "KNIFE") ? 5 : 3.5;
        this.lastShot = 0;
    }

    draw(ctx, camX, camY) {
        ctx.fillStyle = this.team === 'T' ? "#e67e22" : "#3498db";
        ctx.beginPath();
        ctx.arc(this.x - camX, this.y - camY, this.size, 0, Math.PI * 2);
        ctx.fill();
        // Thanh máu nhỏ
        ctx.fillStyle = "red";
        ctx.fillRect(this.x - camX - 15, this.y - camY - 30, 30, 4);
        ctx.fillStyle = "green";
        ctx.fillRect(this.x - camX - 15, this.y - camY - 30, (this.hp / 100) * 30, 4);
    }
}

class Ally extends Character {
    update(enemies, bullets) {
        if (enemies.length > 0) {
            let target = enemies[0]; // Tìm kẻ địch gần nhất
            let dist = Math.hypot(target.x - this.x, target.y - this.y);
            let angle = Math.atan2(target.y - this.y, target.x - this.x);

            if (dist > 200) {
                this.x += Math.cos(angle) * this.speed;
                this.y += Math.sin(angle) * this.speed;
            } else {
                // Tự động bắn
                let now = Date.now();
                if (now - this.lastShot > WEAPONS[this.weapon].fireRate) {
                    bullets.push({ 
                        x: this.x, y: this.y, 
                        vx: Math.cos(angle) * WEAPONS[this.weapon].bulletSpeed, 
                        vy: Math.sin(angle) * WEAPONS[this.weapon].bulletSpeed, 
                        team: this.team, damage: WEAPONS[this.weapon].damage 
                    });
                    this.lastShot = now;
                }
            }
        }
    }
}