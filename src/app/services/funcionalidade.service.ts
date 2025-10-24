import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TipoFuncionalidade {
  id: number;
  designacao: string;
}

export interface AppInfo {
  id: number;
  codigo: string;
  nome: string;
}

export interface Funcionalidade {
  pkFuncionalidade: number;
  designacao: string;
  descricao: string;
  url: string;
  fkTipoFuncionalidade: TipoFuncionalidade;
  app: AppInfo;
}

@Injectable({
  providedIn: 'root'
})
export class FuncionalidadeService {
  private apiUrl = 'http://localhost:8080/service-security/funcionalidades';

  constructor(private http: HttpClient) {}

  getTodas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  listarTodas(): Observable<Funcionalidade[]> {
    return this.http.get<Funcionalidade[]>(this.apiUrl);
  }
}
