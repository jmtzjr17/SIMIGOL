// --- Metodo para obtener gitbox ---

export function getHitbox(entidad) {

    return {
        x: (entidad.posX ?? entidad.x) + (entidad.offsetX || 0),
        y: (entidad.posY ?? entidad.y) + (entidad.offsetY || 0),
        width: entidad.hitboxWidth || entidad.width,
        height: entidad.hitboxHeight || entidad.height
    };
    
}