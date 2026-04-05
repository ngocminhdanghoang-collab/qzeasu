import { WEAPONS } from './Weapons';

export class Entity {
    x: number; y: number;
    hp: number = 100;
    team: 'T' | 'CT';
    weaponName: string;
    size: number = 20;

    constructor(x: number, y: number, team: 'T' | 'CT', weapon: string) {
        this.x = x; this.y = y; this.team = team; this.weaponName = weapon;
    }

    draw(ctx: CanvasRenderingContext2D, camX: number, camY: number) {
        ctx.fillStyle = this.team === 'T' ? "#e67e22" : "#3498db";
        ctx.beginPath();
        ctx.arc(this.x - camX, this.y - camY, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        // HP Bar
        ctx.fillStyle = "red";
        ctx.fillRect(this.x - camX - 15, this.y - camY - 30, 30, 4);
        ctx.fillStyle = "green";
        ctx.fillRect(this.x - camX - 15, this.y - camY - 30, (this.hp / 100) * 30, 4);
    }
}