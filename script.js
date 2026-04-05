// --- KHỞI TẠO MÔI TRƯỜNG 3D ---
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb); // Bầu trời xanh

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Tạo mặt đất
const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(100, 100),
    new THREE.MeshStandardMaterial({ color: 0x555555 })
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

// Ánh sáng
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 10, 7.5);
scene.add(light);
scene.add(new THREE.AmbientLight(0x404040));

// Tạo "Cánh tay/Súng" đơn giản
const gunGeometry = new THREE.BoxGeometry(0.2, 0.2, 1);
const gunMaterial = new THREE.MeshStandardMaterial({ color: 0x333333 });
const gun = new THREE.Mesh(gunGeometry, gunMaterial);
scene.add(gun);

camera.position.z = 5;
camera.position.y = 1.6; // Chiều cao mắt người

// --- LOGIC ĐIỀU KHIỂN ---
let isLeftHanded = false;

window.addEventListener('keydown', (e) => {
    switch(e.key.toLowerCase()) {
        case '1': 
            logConsole("Đã đổi sang Súng chính");
            updateWeaponInfo("Súng chính");
            break;
        case '2': 
            logConsole("Đã đổi sang Súng lục");
            updateWeaponInfo("Súng lục");
            break;
        case '3': 
            logConsole("Đã lấy Dao");
            updateWeaponInfo("Dao");
            break;
        case 'b': // Mở menu mua đồ
            document.getElementById('buy-menu').classList.toggle('hidden');
            break;
        case '`': // Mở Console
        case '~':
            document.getElementById('console').classList.toggle('hidden');
            document.getElementById('console-input').focus();
            break;
        case 'h': // Đổi tay (Phím H thay cho nút riêng)
            isLeftHanded = !isLeftHanded;
            logConsole(isLeftHanded ? "Tay trái" : "Tay phải");
            break;
    }
});

// Xử lý bắn súng (Click chuột)
window.addEventListener('mousedown', () => {
    logConsole("PẰNG! Đã bắn.");
    // Hiệu ứng giật súng nhẹ
    gun.position.z += 0.1;
    setTimeout(() => gun.position.z -= 0.1, 50);
});

function logConsole(msg) {
    const output = document.getElementById('console-output');
    output.innerHTML += `<div>> ${msg}</div>`;
}

function updateWeaponInfo(name) {
    document.getElementById('weapon-info').innerText = `Vũ khí: ${name}`;
}

// Vòng lặp Render
function animate() {
    requestAnimationFrame(animate);

    // Cập nhật vị trí súng theo camera
    gun.position.set(
        camera.position.x + (isLeftHanded ? -0.5 : 0.5), 
        camera.position.y - 0.3, 
        camera.position.z - 0.8
    );

    renderer.render(scene, camera);
}
animate();