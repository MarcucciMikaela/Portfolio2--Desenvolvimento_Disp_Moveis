import { Injectable } from '@angular/core';
import { Tecnico, Especialidade, Situacao } from '../models/tecnico.model';

/**
 * Service centralizado para gerenciamento de Técnicos.
 * Utiliza um array privado em memória como fonte de dados (sem banco de dados).
 * Ao recarregar ou fechar o app, os dados cadastrados serão perdidos.
 * O decorator providedIn: 'root' garante uma instância única (Singleton),
 * permitindo o compartilhamento dos dados entre todas as páginas.
 */
@Injectable({
  providedIn: 'root'
})
export class TecnicoService {

  // Array privado que armazena todos os técnicos em memória.
  // Dados iniciais mockados servem para demonstração e testes.
  private tecnicos: Tecnico[] = [
    {
      id: '1',
      nome: 'Carlos Admin',
      especialidade: Especialidade.REDE,
      telefone: '(11) 98888-1111',
      email: 'carlos@empresa.com',
      situacao: Situacao.ATIVO
    },
    {
      id: '2',
      nome: 'Ana Suporte',
      especialidade: Especialidade.SOFTWARE,
      telefone: '(11) 99999-0000',
      email: 'ana@empresa.com',
      situacao: Situacao.ATIVO
    }
  ];

  constructor() {}

  /** Retorna uma cópia do array de técnicos (evita mutação externa). */
  getTecnicos(): Tecnico[] {
    return [...this.tecnicos];
  }

  /** Busca um técnico específico pelo seu ID. */
  getTecnicoById(id: string): Tecnico | undefined {
    return this.tecnicos.find(t => t.id === id);
  }

  /** Adiciona um novo técnico ao array, gerando ID automaticamente. */
  addTecnico(tecnico: Omit<Tecnico, 'id'>): Tecnico {
    const novo: Tecnico = {
      ...tecnico,
      id: Math.random().toString(36).substring(2, 9)
    };
    this.tecnicos.push(novo);
    return novo;
  }

  /** Atualiza parcialmente um técnico existente. */
  updateTecnico(id: string, updates: Partial<Tecnico>): Tecnico | null {
    const index = this.tecnicos.findIndex(t => t.id === id);
    if (index > -1) {
      this.tecnicos[index] = { ...this.tecnicos[index], ...updates };
      return this.tecnicos[index];
    }
    return null;
  }

  /** Remove um técnico do array pelo ID. Retorna true se encontrado e removido. */
  deleteTecnico(id: string): boolean {
    const index = this.tecnicos.findIndex(t => t.id === id);
    if (index > -1) {
      this.tecnicos.splice(index, 1);
      return true;
    }
    return false;
  }

  /** Retorna apenas os técnicos com situação Ativa. */
  getTecnicosAtivos(): Tecnico[] {
    return this.tecnicos.filter(t => t.situacao === Situacao.ATIVO);
  }
}
