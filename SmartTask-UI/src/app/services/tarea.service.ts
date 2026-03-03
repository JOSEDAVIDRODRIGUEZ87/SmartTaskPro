import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tarea } from '../models/tarea.model';

@Injectable({
  providedIn: 'root'
})
export class TareaService {
  // IMPORTANTE: Cambia el número de puerto (ej. 7000 o 5000) 
  // por el que te sale cuando corres 'dotnet run'
  private apiUrl = 'http://localhost:5039/api/tareas';

  constructor(private http: HttpClient) { }

  // Método para obtener la lista desde .NET
  getTareas(): Observable<Tarea[]> {
    return this.http.get<Tarea[]>(this.apiUrl);
  }
 postTarea(tarea: Tarea): Observable<Tarea> {
    return this.http.post<Tarea>(this.apiUrl, tarea);
  }
}