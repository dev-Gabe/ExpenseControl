/**
 * Definição de tipos TypeScript para as entidades do sistema.
 * 
 * Estes tipos espelham os DTOs do back-end e garantem
 * type-safety ao trabalhar com os dados da API.
 */

/**
 * Representa uma pessoa no sistema.
 */
export interface Pessoa {
  id: number;
  nome: string;
  idade: number;
  dataCriacao: string;
}

/**
 * Dados necessários para criar uma nova pessoa.
 */
export interface CreatePessoaInput {
  nome: string;
  idade: number;
}

/**
 * Dados necessários para atualizar uma pessoa.
 */
export interface UpdatePessoaInput {
  nome: string;
  idade: number;
}

/**
 * Representa uma categoria de transação.
 */
export interface Categoria {
  id: number;
  descricao: string;
  finalidade: 'Despesa' | 'Receita' | 'Ambas';
  dataCriacao: string;
}

/**
 * Dados necessários para criar uma nova categoria.
 */
export interface CreateCategoriaInput {
  descricao: string;
  finalidade: 'Despesa' | 'Receita' | 'Ambas';
}

/**
 * Representa uma transação financeira.
 */
export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  tipo: 'Despesa' | 'Receita';
  data: string;
  pessoaId: number;
  categoriaId: number;
}

/**
 * Dados necessários para criar uma nova transação.
 */
export interface CreateTransacaoInput {
  descricao: string;
  valor: number;
  tipo: 'Despesa' | 'Receita';
  pessoaId: number;
  categoriaId: number;
}

/**
 * Resumo de totais de uma pessoa.
 */
export interface TotalPorPessoa {
  id: number;
  nome: string;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

/**
 * Resumo de totais de uma categoria.
 */
export interface TotalPorCategoria {
  id: number;
  descricao: string;
  totalReceitas: number;
  totalDespesas: number;
  saldo: number;
}

/**
 * Resumo geral de totais.
 */
export interface ResumoTotais {
  totalReceitas: number;
  totalDespesas: number;
  saldoLiquido: number;
}

/**
 * Resposta da API para totais por pessoa.
 */
export interface TotaisPorPessoaResponse {
  pessoas: TotalPorPessoa[];
  resumo: ResumoTotais;
}

/**
 * Resposta da API para totais por categoria.
 */
export interface TotaisPorCategoriaResponse {
  categorias: TotalPorCategoria[];
  resumo: ResumoTotais;
}
