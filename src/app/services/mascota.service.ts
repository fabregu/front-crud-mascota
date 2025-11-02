import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Mascota } from '../interfaces/mascota';

@Injectable({
  providedIn: 'root'
})
export class MascotaService {
  private appUrl: string = 'http://localhost:5086/';
  private apiUrl: string = 'api/mascota/';

  constructor(private http: HttpClient) { }

  getMascotas(): Observable<Mascota[]> {
    return this.http.get<Mascota[]>(this.appUrl + this.apiUrl);
  }

  getMascotaById(id: number): Observable<Mascota> {
    return this.http.get<Mascota>(this.appUrl + this.apiUrl + id);
  }

  addMascota(mascota: Mascota): Observable<Mascota> {
    return this.http.post<Mascota>(this.appUrl + this.apiUrl, mascota);
  }

  updateMascota(id: number, mascota: Mascota): Observable<void> {
    return this.http.put<void>(this.appUrl + this.apiUrl + id, mascota);
  }
  
  deleteMascota(id: number): Observable<void> {
    return this.http.delete<void>(this.appUrl + this.apiUrl + id);
  }
}
