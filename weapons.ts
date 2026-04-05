export interface Weapon {
    name: string;
    damage: number;
    fireRate: number;
    bulletSpeed: number;
    price: number;
    color: string;
}

export const WEAPONS: Record<string, Weapon> = {
    "AK-47": { name: "AK-47", damage: 40, fireRate: 130, bulletSpeed: 18, price: 2700, color: "#f39c12" },
    "M4A4":  { name: "M4A4",  damage: 35, fireRate: 110, bulletSpeed: 20, price: 3100, color: "#3498db" },
    "AWP":   { name: "AWP",   damage: 200, fireRate: 1500, bulletSpeed: 40, price: 4750, color: "#27ae60" },
    "KNIFE": { name: "KNIFE", damage: 100, fireRate: 400, bulletSpeed: 0, price: 0, color: "#ecf0f1" }
};