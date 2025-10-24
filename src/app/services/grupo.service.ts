import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

interface Grupo {
  pkGrupo: number;
  nome: string;
  descricao?: string;
}

@Injectable({ providedIn: 'root' })
export class GrupoService {
  private apiUrl = 'http://localhost:8080/service-security/grupos';

  constructor(private http: HttpClient) {}

  listarTodos(): Observable<Grupo[]> {
    return this.http.get<Grupo[]>(this.apiUrl);
  }

  salvar(grupo: Grupo): Observable<Grupo> {
    return this.http.post<Grupo>(this.apiUrl, grupo);
  }

  atualizar(id: number, grupo: Grupo): Observable<Grupo> {
    return this.http.put<Grupo>(`${this.apiUrl}/${id}`, grupo);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
