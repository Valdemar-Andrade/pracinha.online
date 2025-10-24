import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Vitrine } from '../models/vitrine.model';

@Injectable({
  providedIn: 'root'
})
export class VitrineService {

  private apiUrl = 'http://localhost:8081/api/vitrines';

  constructor(private http: HttpClient) { }

  criarVitrine(vitrineData: Vitrine): Observable<Vitrine> {
    return this.http.post<Vitrine>(this.apiUrl, vitrineData);
  }

  getVitrineById(id: number): Observable<Vitrine> {
    return this.http.get<Vitrine>(`${this.apiUrl}/${id}`);
  }

  listarTodas(): Observable<Vitrine[]> {
    return this.http.get<Vitrine[]>(this.apiUrl);
  }

  listarPorMerchant(username: string): Observable<Vitrine[]> {
    return this.http.get<Vitrine[]>(`${this.apiUrl}/lojista/${username}`);
  }
}
