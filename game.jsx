import React, { useState, useEffect, useRef } from 'react';
import { Entity } from './Entities';
import { WEAPONS } from './Weapons';

const Game = () => {
    const canvasRef = useRef(null);
    const [gameState, setGameState] = useState('MENU'); // MENU, PLAYING, SPECTATING
    const [team, setTeam] = useState('T');
    const [money, setMoney] = useState(800);
    const [hp, setHp] = useState(100);

    // Refs cho logic game (tránh re-render liên tục)
    const gameData = useRef({
        player: null,
        allies: [],
        enemies: [],
        bullets: [],
        camera: { x: 1500, y: 1500 },
        keys: {}
    });

    const initGame = (selectedTeam) => {
        setTeam(selectedTeam);
        const defaultWeapon = selectedTeam === 'T' ? 'AK-47' : 'M4A4';
        gameData.current.player = new Entity(1500, 1500, selectedTeam, defaultWeapon);
        
        // Spawn Enemies
        const enemyTeam = selectedTeam === 'T' ? 'CT' : 'T';
        for(let i=0; i<10; i++) {
            gameData.current.enemies.push(new Entity(Math.random()*3000, Math.random()*3000, enemyTeam, enemyTeam === 'T' ? 'AK-47' : 'M4A4'));
        }
        
        setGameState('PLAYING');
        requestAnimationFrame(gameLoop);
    };

    const gameLoop = () => {
        const { player, enemies, camera, keys, bullets } = gameData.current;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');

        // Logic Di chuyển & Camera
        if (gameState === 'PLAYING' && player) {
            if (keys['w']) player.y -= 4;
            if (keys['s']) player.y += 4;
            if (keys['a']) player.x -= 4;
            if (keys['d']) player.x += 4;
            
            camera.x += (player.x - canvas.width/2 - camera.x) * 0.1;
            camera.y += (player.y - canvas.height/2 - camera.y) * 0.1;

            if (player.hp <= 0) {
                setGameState('SPECTATING');
            }
            setHp(player.hp);
        } else if (gameState === 'SPECTATING') {
            // Trong chế độ quan sát, camera tự trôi theo kẻ địch còn sống
            if (enemies.length > 0) {
                camera.x += (enemies[0].x - canvas.width/2 - camera.x) * 0.05;
                camera.y += (enemies[0].y - canvas.height/2 - camera.y) * 0.05;
            }
        }

        // Render
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.save();
        ctx.translate(-camera.x, -camera.y);
        
        // Vẽ bản đồ
        ctx.strokeStyle = "#333";
        for(let i=0; i<=3000; i+=100) {
            ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 3000); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(3000, i); ctx.stroke();
        }

        if (player && player.hp > 0) player.draw(ctx, 0, 0);
        enemies.forEach(en => en.draw(ctx, 0, 0));
        
        ctx.restore();
        requestAnimationFrame(gameLoop);
    };

    useEffect(() => {
        const handleKeyDown = (e) => gameData.current.keys[e.key.toLowerCase()] = true;
        const handleKeyUp = (e) => gameData.current.keys[e.key.toLowerCase()] = false;
        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('keyup', handleKeyUp);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('keyup', handleKeyUp);
        };
    }, []);

    return (
        <div style={{ width: '100vw', height: '100vh', position: 'relative', background: '#000' }}>
            {gameState === 'MENU' && (
                <div className="menu-overlay">
                    <h1>CS2 2D REACT</h1>
                    <button onClick={() => initGame('T')} style={{background: '#d35400'}}>TERRORIST (AK)</button>
                    <button onClick={() => initGame('CT')} style={{background: '#2980b9'}}>COUNTER-TERRORIST (M4)</button>
                </div>
            )}

            {gameState === 'SPECTATING' && (
                <div className="spectate-ui">
                    <h2>BẠN ĐÃ CHẾT - ĐANG QUAN SÁT</h2>
                    <button onClick={() => window.location.reload()}>CHƠI LẠI</button>
                </div>
            )}

            <div className="hud">
                <div>HP: {Math.max(0, Math.round(hp))}</div>
                <div>Tiền: ${money}</div>
                <div>Trạng thái: {gameState}</div>
            </div>

            <canvas ref={canvasRef} width={window.innerWidth} height={window.innerHeight} />
        </div>
    );
};

export default Game;