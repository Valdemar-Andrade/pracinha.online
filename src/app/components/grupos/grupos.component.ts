import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GrupoService } from '../../services/grupo.service';
import { RouterModule } from '@angular/router';
import { HeaderComponent } from "../shared/header/header.component";

interface Grupo {
  pkGrupo: number;
  nome: string;
  descricao?: string;
}

@Component({
  selector: 'app-grupos',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeaderComponent],
  templateUrl: './grupos.component.html',
  styleUrls: ['./grupos.component.css'],
  providers: [GrupoService]
})
export class GruposComponent implements OnInit {
  grupos: Grupo[] = [];
  gruposFiltrados: Grupo[] = [];

  nomeGrupo = '';
  descricaoGrupo = '';
  editandoId: number | null = null; // Para saber se estamos editando um grupo

  filtroBusca = '';

  loading = true;
  errorMessage = '';
  successMessage = '';

  paginaAtual = 1;
  itensPorPagina = 10;
  totalPaginas = 1;

  constructor(private grupoService: GrupoService) {}

  ngOnInit(): void {
    this.carregarGrupos();
  }

  carregarGrupos(): void {
    this.loading = true;
    this.errorMessage = '';
    this.grupoService.listarTodos().subscribe({
      next: (data) => {
        this.grupos = data;
        this.aplicarFiltros();
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erro ao carregar grupos.';
        console.error(err);
        this.loading = false;
      }
    });
  }

  cadastrarGrupo() {
    this.errorMessage = '';
    this.successMessage = '';

    const grupo = {
      pkGrupo: this.editandoId ?? 0,
      nome: this.nomeGrupo.trim(),
      descricao: this.descricaoGrupo.trim()
    };

    if (!grupo.nome) {
      this.errorMessage = "O nome do grupo é obrigatório.";
      return;
    }

    if (this.editandoId) {
      // Atualiza grupo existente
      this.grupoService.atualizar(this.editandoId, grupo).subscribe({
        next: () => {
          this.successMessage = "Grupo atualizado com sucesso!";
          this.resetForm();
          this.carregarGrupos();
        },
        error: () => {
          this.errorMessage = "Erro ao atualizar grupo.";
        }
      });
    } else {
      // Cria novo grupo
      this.grupoService.salvar(grupo).subscribe({
        next: () => {
          this.successMessage = "Grupo cadastrado com sucesso!";
          this.resetForm();
          this.carregarGrupos();
        },
        error: () => {
          this.errorMessage = "Erro ao cadastrar grupo.";
        }
      });
    }
  }

  editarGrupo(grupo: Grupo) {
    this.errorMessage = '';
    this.successMessage = '';
    this.nomeGrupo = grupo.nome;
    this.descricaoGrupo = grupo.descricao ?? '';
    this.editandoId = grupo.pkGrupo;
  }

  resetForm() {
    this.nomeGrupo = '';
    this.descricaoGrupo = '';
    this.editandoId = null;
  }

  excluirGrupo(id: number) {
    this.errorMessage = '';
    this.successMessage = '';

    if (confirm("Tem certeza que deseja excluir este grupo?")) {
      this.grupoService.excluir(id).subscribe({
        next: () => {
          this.successMessage = "Grupo excluído com sucesso!";
          this.resetForm();
          this.carregarGrupos();
        },
        error: () => {
          this.errorMessage = "Erro ao excluir grupo.";
        }
      });
    }
  }

  aplicarFiltros() {
    const busca = this.filtroBusca.toLowerCase();
    this.gruposFiltrados = this.grupos.filter(
      g =>
        g.nome.toLowerCase().includes(busca) ||
        (g.descricao && g.descricao.toLowerCase().includes(busca))
    );
    this.totalPaginas = Math.ceil(this.gruposFiltrados.length / this.itensPorPagina);
    this.paginaAtual = 1;
  }

  getPaginaAtual(): Grupo[] {
    const inicio = (this.paginaAtual - 1) * this.itensPorPagina;
    return this.gruposFiltrados.slice(inicio, inicio + this.itensPorPagina);
  }

  mudarPagina(pagina: number) {
    if (pagina < 1 || pagina > this.totalPaginas) return;
    this.paginaAtual = pagina;
  }
}
