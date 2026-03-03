import { Component, signal, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necesario para directivas como @for
import { TareaService } from './services/tarea.service';
import { Tarea } from './models/tarea.model';

@Component({
  selector: 'app-root',
  standalone: true,
  // Agregamos CommonModule para poder usar pipes y directivas
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  // 'inject' es la forma moderna de traer servicios en Angular
  private tareaService = inject(TareaService);

  // Usamos un 'signal' para la lista de tareas. 
  // Esto hace que la pantalla se actualice al instante cuando cambian los datos.
  protected tareas = signal<Tarea[]>([]);
  protected readonly title = signal('SmartTask - Mis Pendientes');

  ngOnInit() {
    this.cargarTareas();
  }

  cargarTareas() {
    // Llamamos al servicio de .NET
    this.tareaService.getTareas().subscribe({
      next: (data) => {
        // Actualizamos el signal con los datos que vienen de SQL Server
        this.tareas.set(data);
      },
      error: (err) => {
        console.error('Error conectando con la API de .NET:', err);
      }
    });
  }
  crearTarea(titulo: string) {
    if (!titulo) return;
    const nueva = { titulo, descripcion: 'Nueva tarea', estaCompleta: false, fechaCreacion: new Date() };

    this.tareaService.postTarea(nueva).subscribe(() => {
      this.cargarTareas(); // Refresca la lista automáticamente
    });
  }
}