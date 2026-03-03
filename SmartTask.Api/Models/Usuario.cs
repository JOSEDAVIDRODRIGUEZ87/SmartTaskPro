namespace SmartTask.Api.Models
{
    public class Usuario
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public string Apellido { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
        public DateTime FechaRegistro { get; set; } = DateTime.Now;

        // Relación: Un usuario puede tener muchas tareas
        public ICollection<Tarea> Tareas { get; set; } = new List<Tarea>();
    }
}