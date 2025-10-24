import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HeaderAdminComponent } from "../shared/header-admin/header-admin.component";
import { CategoriaService } from '../../services/categoria.service';
import { HttpStatusCode } from '@angular/common/http';

interface Categoria {
  pkCategoria?: number;
  nome: string;
  descricao?: string;
}

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, HeaderAdminComponent],
  templateUrl: './categoria.component.html',
  styleUrls: ['./categoria.component.css']
})
export class CategoriasComponent implements OnInit {
  categorias: Categoria[] = [];
  categoriasFiltradas: Categoria[] = [];

  nomeCategoria = '';
  descricaoCategoria = '';
  editandoId?: number | null = null;

  filtroBusca = '';

  loading = true;
  errorMessage = '';
  successMessage = '';

  paginaAtual = 1;
  itensPorPagina = 10;
  totalPaginas = 1;

  constructor(private categoriaService: CategoriaService) {}

  ngOnInit(): void {
    this.carregarCategorias();
  }

  carregarCategorias(): void {
    this.loading = true;
    this.errorMessage = '';

    this.categoriaService.listarTodos().subscribe({
      next: (data) => {
        this.categorias = data;
        this.aplicarFiltros();
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erro ao carregar categorias.';
        console.error(err);
        this.loading = false;
      }
    });
  }

  cadastrarCategoria() {
    this.errorMessage = '';
    this.successMessage = '';

    const categoria = {
      pkCategoria: this.editandoId ?? 0,
      nome: this.nomeCategoria.trim(),
      descricao: this.descricaoCategoria.trim()
    };

    if (!categoria.nome) {
      this.errorMessage = "O nome da categoria é obrigatório.";
      return;
    }

    if (this.editandoId) {
      // Atualiza categoria existente
      this.categoriaService.atualizar(this.editandoId, categoria).subscribe({
        next: () => {
          this.successMessage = "Categoria atualizada com sucesso!";
          this.resetForm();
          this.carregarCategorias();
        },
        error: () => {
          this.errorMessage = "Erro ao atualizar categoria.";
        }
      });
    } else {
      // Cria nova categoria
      this.categoriaService.salvar(categoria).subscribe({
        next: () => {
          this.successMessage = "Categoria cadastrada com sucesso!";
          this.resetForm();
          this.carregarCategorias();
        },
        error: () => {
          this.errorMessage = "Erro ao cadastrar categoria.";
        }
      });
    }
  }

  editarCategoria(categoria: Categoria) {
    this.errorMessage = '';
    this.successMessage = '';
    this.nomeCategoria = categoria.nome;
    this.descricaoCategoria = categoria.descricao ?? '';
    this.editandoId = categoria.pkCategoria;
  }

  resetForm() {
    this.nomeCategoria = '';
    this.descricaoCategoria = '';
    this.editandoId = null;
  }

  excluirCategoria(id: number) {
    this.errorMessage = '';
    this.successMessage = '';

    if (confirm("Tem certeza que deseja excluir esta categoria?")) {
      this.categoriaService.excluir(id).subscribe({
        next: () => {
          this.successMessage = "Categoria excluída com sucesso!";
          this.resetForm();
          this.carregarCategorias();
        },
        error: (err) => {
          if (err.status === HttpStatusCode.Conflict) {
            this.errorMessage = "Não é possível excluir esta categoria pois existem Vitrines associados a ela.";
            return;
          }
          this.errorMessage = "Erro ao excluir categoria.";
        }
      });
    }
  }

  aplicarFiltros() {
    const busca = this.filtroBusca.toLowerCase();
    this.categoriasFiltradas = this.categorias.filter(
      c =>
        c.nome.toLowerCase().includes(busca) ||
        (c.descricao && c.descricao.toLowerCase().includes(busca))
    );
    this.totalPaginas = Math.ceil(this.categoriasFiltradas.length / this.itensPorPagina);
    this.paginaAtual = 1;
  }

  getPaginaAtual(): Categoria[] {
    const inicio = (this.paginaAtual - 1) * this.itensPorPagina;
    return this.categoriasFiltradas.slice(inicio, inicio + this.itensPorPagina);
  }

  mudarPagina(pagina: number) {
    if (pagina < 1 || pagina > this.totalPaginas) return;
    this.paginaAtual = pagina;
  }
}
