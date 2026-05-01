import { Injectable } from '@angular/core';
import { Chamado, Prioridade, Status } from '../models/chamado.model';

/**
 * Service centralizado para gerenciamento de Chamados Técnicos.
 * Utiliza um array privado em memória como fonte de dados (sem banco de dados).
 * Ao recarregar ou fechar o app, os dados cadastrados serão perdidos.
 * O decorator providedIn: 'root' garante uma instância única (Singleton),
 * permitindo o compartilhamento dos dados entre todas as páginas.
 */
@Injectable({
  providedIn: 'root'
})
export class ChamadoService {

  // Array privado que armazena todos os chamados em memória.
  // Dados iniciais mockados servem para demonstração e testes.
  private chamados: Chamado[] = [
    {
      id: '1',
      solicitante: 'João Silva',
      setor: 'Financeiro',
      titulo: 'Impressora sem toner',
      descricao: 'A impressora principal do setor financeiro está sem toner e não imprime.',
      prioridade: Prioridade.MEDIA,
      dataAbertura: new Date().toISOString(),
      status: Status.ABERTO
    },
    {
      id: '2',
      solicitante: 'Maria Souza',
      setor: 'RH',
      titulo: 'Sistema indisponível',
      descricao: 'Não consigo acessar o sistema de folha de pagamento.',
      prioridade: Prioridade.ALTA,
      dataAbertura: new Date().toISOString(),
      tecnicoResponsavel: 'Carlos Admin',
      status: Status.EM_ATENDIMENTO
    }
  ];

  constructor() { }

  /** Retorna uma cópia do array de chamados (evita mutação externa). */
  getChamados(): Chamado[] {
    return [...this.chamados];
  }

  /** Busca um chamado específico pelo seu ID. */
  getChamadoById(id: string): Chamado | undefined {
    return this.chamados.find(c => c.id === id);
  }

  /** Adiciona um novo chamado ao array, gerando ID automaticamente. */
  addChamado(chamado: Omit<Chamado, 'id'>): Chamado {
    const novoChamado: Chamado = {
      ...chamado,
      id: Math.random().toString(36).substring(2, 9),
      dataAbertura: chamado.dataAbertura || new Date().toISOString(),
      status: chamado.status || Status.ABERTO
    };
    this.chamados.push(novoChamado);
    return novoChamado;
  }

  /** Atualiza parcialmente um chamado existente (ex: status, observação). */
  updateChamado(id: string, updates: Partial<Chamado>): Chamado | null {
    const index = this.chamados.findIndex(c => c.id === id);
    if (index > -1) {
      this.chamados[index] = { ...this.chamados[index], ...updates };
      return this.chamados[index];
    }
    return null;
  }

  /** Remove um chamado do array pelo ID. Retorna true se encontrado e removido. */
  deleteChamado(id: string): boolean {
    const index = this.chamados.findIndex(c => c.id === id);
    if (index > -1) {
      this.chamados.splice(index, 1);
      return true;
    }
    return false;
  }
}
