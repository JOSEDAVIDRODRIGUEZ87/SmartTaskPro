export interface Tarea {
    id?: number;          // El ? significa que es opcional (lo genera la BD)
    titulo: string;
    descripcion: string;
    estaCompleta: boolean;
    fechaCreacion: Date;
}