// Los 'using' son como las importaciones (como 'import' en Angular)
// Nos permiten usar herramientas que otros ya escribieron.
using Microsoft.EntityFrameworkCore;
using SmartTask.Api.Models; // Importamos tu modelo 'Tarea'

namespace SmartTask.Api.Data
{
    // Esta clase hereda de 'DbContext', que es la clase maestra de Entity Framework
    // para manejar bases de datos.
    public class AppDbContext : DbContext
    {
        // El constructor: recibe la configuración (como la dirección de la BD) 
        // y se la pasa a la clase padre (base).
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {
        }

        // DbSet representa una TABLA en tu base de datos.
        // Aquí le decimos: "Crea una tabla basada en la clase 'Tarea' y llámala 'Tareas'".
        public DbSet<Tarea> Tareas { get; set; }

        // Aquí le decimos: "Crea una tabla basada en la clase 'Usuario' y llámala 'Usuarios'".
        public DbSet<Usuario> Usuarios { get; set; }
    }
}