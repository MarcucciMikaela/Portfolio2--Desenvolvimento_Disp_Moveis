/**
 * Enumeração de áreas de especialização dos técnicos.
 * Utilizada para categorizar a competência de cada profissional.
 */
export enum Especialidade {
  HARDWARE = 'Hardware',
  SOFTWARE = 'Software',
  REDE = 'Rede',
  IMPRESSORA = 'Impressora',
  SISTEMA_INTERNO = 'Sistema interno',
  OUTROS = 'Outros'
}

/**
 * Enumeração de situação cadastral do técnico.
 * Técnicos inativos não devem receber novos chamados.
 */
export enum Situacao {
  ATIVO = 'Ativo',
  INATIVO = 'Inativo'
}

/**
 * Interface que define a estrutura de um Técnico.
 * Os dados são armazenados em array na memória (sem banco de dados).
 */
export interface Tecnico {
  id: string;                      // Identificador único gerado automaticamente
  nome: string;                    // Nome completo do técnico
  especialidade: Especialidade;    // Área de atuação do técnico
  telefone: string;                // Telefone de contato
  email: string;                   // E-mail de contato
  situacao: Situacao;              // Situação cadastral (Ativo/Inativo)
}
