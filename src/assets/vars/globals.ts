export const image = {
    slug: 'https://grafi-web.com/ciudadlineal/territorio-',
    base: 'https://grafi-web.com/ciudadlineal/'
}

// Los territorios guardados en Firestore pueden traer todavia la URL antigua de
// WordPress (.../ciudadlineal/wp-content/uploads/AAAA/MM/archivo.png). Esta
// funcion la convierte a la carpeta actual y deja intactas el resto de URLs.
const legacyMapUrl = /^https?:\/\/grafi-web\.com\/ciudadlineal\/wp-content\/uploads\/[^/]+\/[^/]+\/(.+)$/i;

export function normalizeMapUrl( map: string | undefined ): string {
    const url = ( map ?? '' ).trim();
    return url.replace( legacyMapUrl, image.base + '$1' );
}
