import { Component, signal, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { TareaService } from './services/tarea.service';
import { UsuarioService } from './services/usuario.service';
import { Tarea } from './models/tarea.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private tareaService = inject(TareaService);
  private usuarioService = inject(UsuarioService);

  // --- Signals de Estado ---
  protected tareas = signal<Tarea[]>([]);
  protected title = signal('SmartTask Pro');
  protected mostrandoRegistro = signal(false);

  // --- Formulario de Usuario ---
  usuarioForm = new FormGroup({
    nombre: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)])
  });

  ngOnInit() {
    this.cargarTareas();
  }

  // --- LÓGICA DE TAREAS ---
  cargarTareas() {
    this.tareaService.getTareas().subscribe({
      next: (data) => this.tareas.set(data),
      error: (err) => console.error('Error al cargar tareas:', err)
    });
  }

  // AQUÍ ESTÁ LA FUNCIÓN QUE TE FALTABA:
  crearTarea(titulo: string) {
    if (!titulo.trim()) return;

    const nueva: Tarea = {
      titulo,
      descripcion: 'Nueva tarea',
      estaCompleta: false,
      fechaCreacion: new Date()
    };

    this.tareaService.postTarea(nueva).subscribe({
      next: () => {
        this.cargarTareas(); // Refresca la lista
      },
      error: (err) => console.error('Error al crear tarea:', err)
    });
  }

  // --- LÓGICA DE USUARIOS ---
  registrarUsuario() {
    if (this.usuarioForm.valid) {
      this.usuarioService.postUsuario(this.usuarioForm.value as any).subscribe({
        next: () => {
          alert('¡Usuario registrado con éxito!');
          this.usuarioForm.reset();
          this.mostrandoRegistro.set(false); // Vuelve a la vista de tareas
        },
        error: (err) => console.error('Error al registrar usuario:', err)
      });
    }
  }
}