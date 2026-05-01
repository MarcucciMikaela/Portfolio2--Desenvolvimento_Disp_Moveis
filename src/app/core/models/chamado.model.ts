/**
 * Enumeração de níveis de prioridade do chamado técnico.
 * Utilizada nos formulários de cadastro e na listagem.
 */
export enum Prioridade {
  BAIXA = 'Baixa',
  MEDIA = 'Média',
  ALTA = 'Alta',
  URGENTE = 'Urgente'
}

/**
 * Enumeração de status possíveis para um chamado técnico.
 * Controla o ciclo de vida do chamado: abertura → atendimento → conclusão/cancelamento.
 */
export enum Status {
  ABERTO = 'Aberto',
  EM_ATENDIMENTO = 'Em atendimento',
  CONCLUIDO = 'Concluído',
  CANCELADO = 'Cancelado'
}

/**
 * Interface que define a estrutura de um Chamado Técnico.
 * Os dados são armazenados em array na memória (sem banco de dados).
 */
export interface Chamado {
  id: string;                    // Identificador único gerado automaticamente
  solicitante: string;           // Nome de quem abriu o chamado
  setor: string;                 // Setor do solicitante (ex: RH, TI, Financeiro)
  titulo: string;                // Título resumido do problema
  descricao: string;             // Descrição detalhada do problema
  prioridade: Prioridade;        // Nível de urgência do chamado
  dataAbertura: Date | string;   // Data em que o chamado foi registrado
  tecnicoResponsavel?: string;   // Nome do técnico designado para o atendimento
  status: Status;                // Situação atual do chamado
  observacao?: string;           // Anotações adicionais sobre o atendimento
}
