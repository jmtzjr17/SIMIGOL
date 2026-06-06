import { getHitbox } from './hitbox.js';

// --- Metodos para detectar colisiones ---

export function detectarColision(a, b) {

    const hbA = getHitbox(a);
    const hbB = getHitbox(b);

    return (
        hbA.x < hbB.x + hbB.width &&
        hbA.x + hbA.width > hbB.x &&
        hbA.y < hbB.y + hbB.height &&
        hbA.y + hbA.height > hbB.y
    );
    
}

export function detectarColisionFisica(a,b) {

    return (
        a.posX < b.x + b.width &&
        a.posX + a.width > b.x &&
        a.posY < b.y + b.height &&
        a.posY + a.height > b.y
    );

}