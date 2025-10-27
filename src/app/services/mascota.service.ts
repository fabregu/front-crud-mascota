import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MascotaService {
  private appUrl: string = 'http://localhost:5086/';
  private apiUrl: string = 'api/mascota/';

  constructor(private http: HttpClient) { }

  getMascotas(): Observable<any> {
    return this.http.get(this.appUrl + this.apiUrl);
  }
}
