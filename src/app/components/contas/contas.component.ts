import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContasService } from '../../services/conta.service';
import { HeaderComponent } from '../shared/header/header.component';

interface Conta {
  pkConta: number;
  nome: string;
  username: string;
  senha: string;
  role: string;
}

@Component({
  selector: 'app-contas',
  standalone: true,
  imports: [CommonModule, FormsModule, HeaderComponent],
  templateUrl: './contas.component.html',
  styleUrls: ['./contas.component.css'],
  providers: [ContasService]
})
export class ContasComponent implements OnInit {
  contas: Conta[] = [];
  contasFiltradas: Conta[] = [];

  nome = '';
  username = '';
  senha = '';
  role = 'ADMIN';

  editandoId: number | null = null;

  filtroBusca = '';

  loading = true;
  errorMessage = '';
  successMessage = '';

  paginaAtual = 1;
  itensPorPagina = 10;
  totalPaginas = 1;

  constructor(private contasService: ContasService) {}

  ngOnInit(): void {
    this.carregarContas();
  }

  carregarContas(): void {
    this.loading = true;
    this.errorMessage = '';
    this.contasService.listarTodos().subscribe({
      next: (data) => {
        this.contas = data;
        this.aplicarFiltros();
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Erro ao carregar contas.';
        console.error(err);
        this.loading = false;
      }
    });
  }

  salvarConta(): void {
    this.errorMessage = '';
    this.successMessage = '';

    if (!this.nome.trim() || !this.username.trim() || !this.senha.trim()) {
      this.errorMessage = 'Nome e telefone são obrigatórios.';
      return;
    }

    const conta: Conta = {
      pkConta: this.editandoId !== null ? this.editandoId : 0,
      nome: this.nome.trim(),
      username: this.username.trim(),
      senha: this.senha.trim(),
      role: this.role
    };

    if (this.editandoId) {
      // Atualizar conta existente
      this.contasService.atualizar(this.editandoId, conta).subscribe({
        next: () => {
          this.successMessage = 'Conta atualizada com sucesso!';
          this.resetForm();
          this.carregarContas();
        },
        error: () => {
          this.errorMessage = 'Erro ao atualizar conta.';
        }
      });
    } else {
      // Criar nova conta
      this.contasService.salvar(conta).subscribe({
        next: () => {
          this.successMessage = 'Conta criada com sucesso!';
          this.resetForm();
          this.carregarContas();
        },
        error: () => {
          this.errorMessage = 'Erro ao criar conta.';
        }
      });
    }
  }

  editarConta(conta: Conta): void {
    this.editandoId = conta.pkConta ?? null;
    this.nome = conta.nome;
    this.username = conta.username ?? '';
    this.senha = ''; // Senha só é definida ao criar ou resetar
    this.role = conta.role;
  }

  excluirConta(id: number): void {
    if (confirm('Tem certeza que deseja excluir esta conta?')) {
      this.contasService.excluir(id).subscribe({
        next: () => {
          this.successMessage = 'Conta excluída com sucesso!';
          this.carregarContas();
        },
        error: () => {
          this.errorMessage = 'Erro ao excluir conta.';
        }
      });
    }
  }

  resetForm(): void {
    this.nome = '';
    this.username = '';
    this.senha = '';
    this.role = 'ADMIN';
    this.editandoId = null;
  }

  aplicarFiltros() {
    const busca = this.filtroBusca.toLowerCase();
    this.contasFiltradas = this.contas.filter(
      c =>
        c.nome.toLowerCase().includes(busca)
    );
    this.totalPaginas = Math.ceil(this.contasFiltradas.length / this.itensPorPagina);
    this.paginaAtual = 1;
  }

  getPaginaAtual(): Conta[] {
    const inicio = (this.paginaAtual - 1) * this.itensPorPagina;
    return this.contasFiltradas.slice(inicio, inicio + this.itensPorPagina);
  }

  mudarPagina(pagina: number) {
    if (pagina < 1 || pagina > this.totalPaginas) return;
    this.paginaAtual = pagina;
  }
}
