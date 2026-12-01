export const PORT = Number(process.env.PORT || 4000);
export const DB_URL =
    process.env.DB_URL || 'mongodb://mongo:27017/crud-mean';
export const secret =
    process.env.JWT_SECRET || 'clave-local-solo-pruebas';
