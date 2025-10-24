import { Routes } from '@angular/router';
import { ProductFormComponent } from './components/product-form/product-form.component';
import { HomeComponent } from './components/home/home.component';
import { CadastroComponent } from './components/cadastro/cadastro.component';
import { UnderConstructionComponent } from './components/under-construction/under-construction.component';
import { LoginComponent } from './components/login/login.component';
import { AprovarLojistasComponent } from './components/aprovar-lojistas/aprovar-lojistas.component';
import { AuthSecutiryGuard } from './guards/security-guard/auth-security.guard';
import { RoleGuard } from './guards/role-guard.guard';
import { AuthLojistaGuard } from './guards/lojista-guard/auth-lojista.guard';

export const routes: Routes = [

  {
    path: '',
    component: HomeComponent,
    title: 'pracinha.online - Sua vitrine digital'
  },
  {
    path: 'cadastro',
    component: CadastroComponent,
    title: 'Cadastro de Lojista'
  },
  {
    path: 'login',
    component: LoginComponent,
    title: 'Login'
  },
  {
    path: 'lojista/:merchantId/novo-produto',
    component: ProductFormComponent,
    title: 'Cadastrar Produto'
  },
  {
    path: 'cadastro-vitrine',
    loadComponent: () =>
      import('./components/criar-vitrine/criar-vitrine.component')
        .then(m => m.CriarVitrineComponent),
    canActivate: [AuthSecutiryGuard, RoleGuard],
    title: 'Criar Vitrine'
  },
  {
    path: 'lojista/painel',
    loadComponent: () =>
      import('./components/painel-lojista/painel-lojista.component')
        .then(m => m.PainelLojistaComponent),
    canActivate: [AuthLojistaGuard],
    title: 'Painel do Lojista'
  },
  {
    path: 'admin/aprovar-lojistas',
    component: AprovarLojistasComponent,
    canActivate: [AuthSecutiryGuard, RoleGuard],
    title: 'Aprovar Lojistas'
  },
  {
    path: 'admin/categorias',
    canActivate: [AuthSecutiryGuard, RoleGuard],
    loadComponent: () =>
      import('./components/categoria/categoria.component')
        .then(m => m.CategoriasComponent),
    title: 'Gerenciar Categorias'
  },
  {
    path: 'admin/vitrines',
    canActivate: [AuthSecutiryGuard, RoleGuard],
    loadComponent: () => import('./components/gerir-vitrines/gerir-vitrines.component').then(m => m.GerirVitrinesComponent),
    title: 'Gerenciar Vitrines'
  },
  {
    path: 'security-management/login',
    loadComponent: () =>
      import('./components/login-security/login-security.component')
        .then(m => m.LoginSecurityComponent),
      title: 'Login Segurança'
  },
  {
    path: 'security-management/funcionalidade-import',
    canActivate: [AuthSecutiryGuard],
    loadComponent: () =>
      import('./components/funcionalidade-upload/funcionalidade-upload.component')
        .then(m => m.FuncionalidadeUploadComponent),
    title: 'Importar Funcionalidades'
  },
  {
    path: 'security-management/funcionalidade-list',
    canActivate: [AuthSecutiryGuard],
    loadComponent: () =>
      import('./components/funcionalidade-list/funcionalidade-list.component')
        .then(m => m.FuncionalidadeListComponent),
    title: 'Listar Funcionalidades'
  },
  {
    path: 'security-management/grupos',
    canActivate: [AuthSecutiryGuard],
    loadComponent: () =>
      import('./components/grupos/grupos.component')
        .then(m => m.GruposComponent),
    title: 'Gerenciar Grupos'
  },
  {
    path: 'security-management/contas',
    canActivate: [AuthSecutiryGuard],
    loadComponent: () =>
    import('./components/contas/contas.component')
      .then(m => m.ContasComponent),
    title: 'Gerenciar Contas'
  },
  { path: 'security-management/atribuir', component: UnderConstructionComponent, title: 'Gerenciar Atribuições' },
  { path: 'under-construction', component: UnderConstructionComponent, title: 'Funcionalidade Em Construção' },
  {
    path: '**',
    redirectTo: '' // Rota fallback (404 → redireciona)
  }
];
