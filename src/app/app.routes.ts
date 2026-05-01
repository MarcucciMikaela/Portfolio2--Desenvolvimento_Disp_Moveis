import { Routes } from '@angular/router';

/**
 * Configuração de rotas do aplicativo.
 * Utiliza lazy loading (loadComponent) para carregar cada página sob demanda,
 * melhorando a performance inicial do app.
 * A rota padrão '' redireciona para a tela de login.
 */
export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  // Rota padrão: redireciona para o login
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  // Tela de autenticação
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login.page').then( m => m.LoginPage)
  },
  // Menu principal / Dashboard
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard.page').then( m => m.DashboardPage)
  },
  // CRUD de Chamados
  {
    path: 'cadastro-chamado',
    loadComponent: () => import('./pages/cadastro-chamado/cadastro-chamado.page').then( m => m.CadastroChamadoPage)
  },
  {
    path: 'listagem-chamados',
    loadComponent: () => import('./pages/listagem-chamados/listagem-chamados.page').then( m => m.ListagemChamadosPage)
  },
  {
    path: 'detalhes-chamado/:id',
    loadComponent: () => import('./pages/detalhes-chamado/detalhes-chamado.page').then( m => m.DetalhesChamadoPage)
  },
  {
    path: 'atualizar-status/:id',
    loadComponent: () => import('./pages/atualizar-status/atualizar-status.page').then( m => m.AtualizarStatusPage)
  },
  // CRUD de Técnicos
  {
    path: 'cadastro-tecnico',
    loadComponent: () => import('./pages/cadastro-tecnico/cadastro-tecnico.page').then( m => m.CadastroTecnicoPage)
  },
  {
    path: 'listagem-tecnicos',
    loadComponent: () => import('./pages/listagem-tecnicos/listagem-tecnicos.page').then( m => m.ListagemTecnicosPage)
  },
  // Telas informativas
  {
    path: 'resumo',
    loadComponent: () => import('./pages/resumo/resumo.page').then( m => m.ResumoPage)
  },
  {
    path: 'sobre',
    loadComponent: () => import('./pages/sobre/sobre.page').then( m => m.SobrePage)
  },
];
