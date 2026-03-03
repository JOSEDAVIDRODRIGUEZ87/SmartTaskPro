

namespace SmartTask.Api.Models
{
    public class Tarea
    {
        public int Id { get; set; }// Será la llave primaria automática
        public string Titulo { get; set; } = string.Empty;
        public string Descripcion { get; set; } = string.Empty;
        public bool EstaCompleta { get; set; } = false;
        public DateTime FechaCreacion { get; set; } = DateTime.Now;

    }
}