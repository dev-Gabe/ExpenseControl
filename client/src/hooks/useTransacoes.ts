/**
 * Hook customizado para gerenciar operações com Transações.
 * 
 * Responsabilidades:
 * - Buscar lista de transações
 * - Criar nova transação
 * - Buscar totais por pessoa
 * - Buscar totais por categoria
 * - Gerenciar estado de carregamento e erros
 */

import { useEffect, useState } from 'react';
import { apiGet, apiPost } from '@/lib/api';
import {
  CreateTransacaoInput,
  ResumoTotais,
  TotalPorCategoria,
  TotalPorPessoa,
  TotaisPorCategoriaResponse,
  TotaisPorPessoaResponse,
  Transacao,
} from '@/lib/types';

export function useTransacoes() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  /**
   * Busca todas as transações cadastradas.
   */
  const buscarTransacoes = async () => {
    setCarregando(true);
    setErro(null);
    try {
      const dados = await apiGet<Transacao[]>('/api/transacoes');
      setTransacoes(dados);
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : 'Erro ao buscar transações';
      setErro(mensagem);
    } finally {
      setCarregando(false);
    }
  };

  /**
   * Cria uma nova transação.
   */
  const criarTransacao = async (dados: CreateTransacaoInput): Promise<Transacao | null> => {
    setCarregando(true);
    setErro(null);
    try {
      const novaTransacao = await apiPost<Transacao>('/api/transacoes', dados);
      setTransacoes([...transacoes, novaTransacao]);
      return novaTransacao;
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : 'Erro ao criar transação';
      setErro(mensagem);
      return null;
    } finally {
      setCarregando(false);
    }
  };

  /**
   * Busca o resumo de totais por pessoa.
   */
  const buscarTotaisPorPessoa = async (): Promise<{
    pessoas: TotalPorPessoa[];
    resumo: ResumoTotais;
  } | null> => {
    setCarregando(true);
    setErro(null);
    try {
      const dados = await apiGet<TotaisPorPessoaResponse>('/api/transacoes/totais/por-pessoa');
      return dados;
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : 'Erro ao buscar totais por pessoa';
      setErro(mensagem);
      return null;
    } finally {
      setCarregando(false);
    }
  };

  /**
   * Busca o resumo de totais por categoria.
   */
  const buscarTotaisPorCategoria = async (): Promise<{
    categorias: TotalPorCategoria[];
    resumo: ResumoTotais;
  } | null> => {
    setCarregando(true);
    setErro(null);
    try {
      const dados = await apiGet<TotaisPorCategoriaResponse>('/api/transacoes/totais/por-categoria');
      return dados;
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : 'Erro ao buscar totais por categoria';
      setErro(mensagem);
      return null;
    } finally {
      setCarregando(false);
    }
  };

  // Buscar transações ao montar o componente
  useEffect(() => {
    buscarTransacoes();
  }, []);

  return {
    transacoes,
    carregando,
    erro,
    buscarTransacoes,
    criarTransacao,
    buscarTotaisPorPessoa,
    buscarTotaisPorCategoria,
  };
}
