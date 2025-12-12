let lastBeta = 0;
let lastGamma = 0;
let velocityBeta = 0;
let velocityGamma = 0;

function handleOrientation(event) {
    let beta = event.beta || 0;   // нахил вперед/назад (-180 до 180)
    let gamma = event.gamma || 0; // нахил вліво/вправо (-90 до 90)

    // Інерційний ефект
    velocityBeta += (beta - lastBeta) * 0.1;
    velocityGamma += (gamma - lastGamma) * 0.1;

    lastBeta += velocityBeta;
    lastGamma += velocityGamma;

    velocityBeta *= 0.8;
    velocityGamma *= 0.8;

    // Перетворюємо нахил у HSL
    let hue = Math.floor(((lastGamma + 90) / 180) * 360);
    let lightness = Math.floor(50 + (lastBeta / 180) * 50);
    let saturation = 85;

    document.body.style.backgroundColor = `hsl(${hue}, ${saturation}%, ${lightness}%)`;
}

// Функція для запуску з запитом дозволу (iOS 13+)
function initOrientation() {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
        // iOS
        const btn = document.getElementById('permissionBtn');
        btn.style.display = 'block';
        btn.addEventListener('click', () => {
            DeviceOrientationEvent.requestPermission()
                .then(permissionState => {
                    if (permissionState === 'granted') {
                        window.addEventListener('deviceorientation', handleOrientation);
                        btn.style.display = 'none';
                    } else {
                        alert("Доступ до сенсорів заборонений.");
                    }
                })
                .catch(console.error);
        });
    } else if (window.DeviceOrientationEvent) {
        // Android та інші
        window.addEventListener('deviceorientation', handleOrientation);
    } else {
        alert("Ваш пристрій не підтримує сенсор нахилу.");
    }
}

initOrientation();
