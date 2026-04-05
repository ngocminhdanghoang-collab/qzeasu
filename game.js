const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let player, enemies = [], allies = [], bullets = [];
let camera = { x: 0, y: 0 }, keys = {}, mouse = { x: 0, y: 0, down: false };
let money = 800, myTeam = '', isShopOpen = false;

function chooseTeam(team) {
    myTeam = team;
    player = new Character(1500, 1500, team, team === 'T' ? "AK-47" : "M4A4");
    document.getElementById('menu').style.display = 'none';
    document.getElementById('team-name').innerText = team;
    
    // Tạo 2 đồng đội ban đầu
    for(let i=0; i<2; i++) allies.push(new Ally(1500 + Math.random()*100, 1500 + Math.random()*100, team, player.weapon));
    
    spawnEnemies();
    gameLoop();
}

function spawnEnemies() {
    let enemyTeam = myTeam === 'T' ? 'CT' : 'T';
    let enemyWeapon = enemyTeam === 'CT' ? 'M4A4' : 'AK-47';
    for(let i=0; i<5; i++) {
        enemies.push(new Ally(Math.random()*3000, Math.random()*3000, enemyTeam, enemyWeapon));
    }
}

window.onkeydown = (e) => { 
    keys[e.key.toLowerCase()] = true; 
    if(e.key === 'b') toggleShop();
};
window.onkeyup = (e) => keys[e.key.toLowerCase()] = false;
window.onmousemove = (e) => { mouse.x = e.clientX; mouse.y = e.clientY; };
window.onmousedown = () => { if(!isShopOpen) mouse.down = true; };
window.onmouseup = () => mouse.down = false;

function toggleShop() {
    isShopOpen = !isShopOpen;
    document.getElementById('shop-overlay').style.display = isShopOpen ? 'flex' : 'none';
}

function update() {
    if(isShopOpen) return;

    // Camera follow
    camera.x += (player.x - canvas.width/2 - camera.x) * 0.1;
    camera.y += (player.y - canvas.height/2 - camera.y) * 0.1;

    // Player Move
    if(keys['w']) player.y -= player.speed;
    if(keys['s']) player.y += player.speed;
    if(keys['a']) player.x -= player.speed;
    if(keys['d']) player.x += player.speed;

    // Player Shoot
    let now = Date.now();
    if(mouse.down && now - player.lastShot > WEAPONS[player.weapon].fireRate) {
        let angle = Math.atan2(mouse.y + camera.y - player.y, mouse.x + camera.x - player.x);
        bullets.push({ 
            x: player.x, y: player.y, 
            vx: Math.cos(angle) * WEAPONS[player.weapon].bulletSpeed, 
            vy: Math.sin(angle) * WEAPONS[player.weapon].bulletSpeed, 
            team: myTeam, damage: WEAPONS[player.weapon].damage 
        });
        player.lastShot = now;
    }

    // Update Allies & Enemies
    allies.forEach(a => a.update(enemies, bullets));
    enemies.forEach(e => e.update([player, ...allies], bullets));

    // Update Bullets & Collisions
    bullets.forEach((b, bi) => {
        b.x += b.vx; b.y += b.vy;
        
        // Kiểm tra trúng địch
        enemies.forEach((en, ei) => {
            if(b.team !== en.team && Math.hypot(en.x - b.x, en.y - b.y) < en.size) {
                en.hp -= b.damage;
                bullets.splice(bi, 1);
                if(en.hp <= 0) { 
                    enemies.splice(ei, 1); 
                    money += 300; 
                    document.getElementById('money').innerText = `$${money}`;
                }
            }
        });

        // Kiểm tra trúng mình/đồng đội
        [player, ...allies].forEach(p => {
            if(b.team !== p.team && Math.hypot(p.x - b.x, p.y - b.y) < p.size) {
                p.hp -= b.damage;
                bullets.splice(bi, 1);
            }
        });
    });

    if(enemies.length === 0) spawnEnemies();
    document.getElementById('allies-count').innerText = allies.length;
    document.getElementById('hp-bar').style.width = player.hp + "%";
    if(player.hp <= 0) { alert("Thất bại!"); location.reload(); }
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Vẽ nền
    ctx.strokeStyle = "#333";
    for(let i=0; i<3000; i+=100) {
        ctx.beginPath(); ctx.moveTo(i-camera.x, 0-camera.y); ctx.lineTo(i-camera.x, 3000-camera.y); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0-camera.x, i-camera.y); ctx.lineTo(3000-camera.x, i-camera.y); ctx.stroke();
    }
    
    player.draw(ctx, camera.x, camera.y);
    allies.forEach(a => a.draw(ctx, camera.x, camera.y));
    enemies.forEach(e => e.draw(ctx, camera.x, camera.y));
    bullets.forEach(b => {
        ctx.fillStyle = "yellow";
        ctx.beginPath(); ctx.arc(b.x - camera.x, b.y - camera.y, 3, 0, Math.PI*2); ctx.fill();
    });
}

function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}