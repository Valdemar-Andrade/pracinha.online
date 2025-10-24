import { Component, OnInit } from '@angular/core';
import { FuncionalidadeService } from '../../services/funcionalidade.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from '../shared/header/header.component';
import { RouterModule } from '@angular/router';

interface TipoFuncionalidade {
  id: number;
  designacao: string;
  cor?: string;
}

interface AppInfo {
  id: number;
  nome: string;
}

interface Funcionalidade {
  pkFuncionalidade: number;
  designacao: string;
  descricao: string;
  url?: string;
  fkTipoFuncionalidade: TipoFuncionalidade;
  app: AppInfo;
  fkFuncionalidadePai?: Funcionalidade;
  compartilhadaEm?: Funcionalidade[];
}

@Component({
  selector: 'app-funcionalidade-list',
  imports: [CommonModule, FormsModule, RouterModule, HeaderComponent],
  templateUrl: './funcionalidade-list.component.html',
  styleUrls: ['./funcionalidade-list.component.css']
})
export class FuncionalidadeListComponent implements OnInit {

  funcionalidades: Funcionalidade[] = [];
  funcionalidadesFiltradas: Funcionalidade[] = []; // lista após filtros
  funcionalidadesPagina: Funcionalidade[] = [];    // lista só da página atual

  tiposFuncionalidade: TipoFuncionalidade[] = [];
  apps: AppInfo[] = [];

  loading = true;
  errorMessage = '';

  filtroBusca: string = '';
  filtroTipo: string = '';
  filtroApp: string = '';

  paginaAtual: number = 1;
  itensPorPagina: number = 10;
  totalPaginas: number = 1;

  constructor(private funcionalidadeService: FuncionalidadeService) {}

  ngOnInit(): void {
    this.carregarFuncionalidades();
  }

  carregarFuncionalidades(): void {
    this.loading = true;
    this.errorMessage = '';

    this.funcionalidadeService.listarTodas().subscribe({
      next: (data) => {
        this.funcionalidades = data;

        // Extrai todos os tipos e apps possíveis
        this.tiposFuncionalidade = this.extrairTipos(data);
        this.apps = this.extrairApps(data);

        // Aplica filtros iniciais (nenhum filtro -> lista inteira)
        this.aplicarFiltros();

        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erro ao carregar funcionalidades.';
        console.error(err);
        this.loading = false;
      }
    });
  }

  extrairTipos(lista: Funcionalidade[]): TipoFuncionalidade[] {
    const map = new Map<number, TipoFuncionalidade>();
    lista.forEach(func => {
      if (func.fkTipoFuncionalidade) {
        map.set(func.fkTipoFuncionalidade.id, func.fkTipoFuncionalidade);
      }
    });
    return Array.from(map.values());
  }

  extrairApps(lista: Funcionalidade[]): AppInfo[] {
    const map = new Map<number, AppInfo>();
    lista.forEach(func => {
      if (func.app) {
        map.set(func.app.id, func.app);
      }
    });
    return Array.from(map.values());
  }

  aplicarFiltros(): void {
    // Filtra baseado nos campos
    this.funcionalidadesFiltradas = this.funcionalidades.filter(func => {
      const matchBusca =
        func.designacao.toLowerCase().includes(this.filtroBusca.toLowerCase()) ||
        (func.descricao && func.descricao.toLowerCase().includes(this.filtroBusca.toLowerCase()))

      return matchBusca;
    });

    // Calcula total de páginas
    this.totalPaginas = Math.ceil(this.funcionalidadesFiltradas.length / this.itensPorPagina) || 1;
    this.paginaAtual = 1;

    // Atualiza página atual
    this.atualizarPagina();
  }

  atualizarPagina(): void {
    const inicio = (this.paginaAtual - 1) * this.itensPorPagina;
    const fim = inicio + this.itensPorPagina;
    this.funcionalidadesPagina = this.funcionalidadesFiltradas.slice(inicio, fim);
  }

  mudarPagina(pagina: number): void {
    if (pagina < 1 || pagina > this.totalPaginas) return;
    this.paginaAtual = pagina;
    this.atualizarPagina();
  }
}
