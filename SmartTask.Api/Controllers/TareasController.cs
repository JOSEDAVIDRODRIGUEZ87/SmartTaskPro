using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SmartTask.Api.Data;
using SmartTask.Api.Models;

namespace SmartTask.Api.Controllers
{
    // Esta ruta define cómo accederás desde el navegador: http://localhost:PORT/api/tareas
    [Route("api/[controller]")]
    [ApiController] // Indica que esta clase es una API y manejará respuestas JSON automáticamente
    public class TareasController : ControllerBase
    {
        private readonly AppDbContext _context;

        // Inyectamos el contexto de la base de datos que configuramos antes
        public TareasController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/tareas
        // Este método devuelve la lista completa de tareas de la base de datos
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Tarea>>> GetTareas()
        {
            return await _context.Tareas.ToListAsync();
        }

        // POST: api/tareas
        // Este método sirve para CREAR una nueva tarea desde Angular
        [HttpPost]
        public async Task<ActionResult<Tarea>> PostTarea(Tarea tarea)
        {
            _context.Tareas.Add(tarea);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetTareas), new { id = tarea.Id }, tarea);
        }
    }
}