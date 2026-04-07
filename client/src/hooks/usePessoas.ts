/**
 * Hook customizado para gerenciar operações com Pessoas.
 * 
 * Responsabilidades:
 * - Buscar lista de pessoas
 * - Criar nova pessoa
 * - Atualizar pessoa
 * - Deletar pessoa
 * - Gerenciar estado de carregamento e erros
 */

import { useEffect, useState } from 'react';
import { apiDelete, apiGet, apiPost, apiPut } from '@/lib/api';
import { CreatePessoaInput, Pessoa, UpdatePessoaInput } from '@/lib/types';

export function usePessoas() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  /**
   * Busca todas as pessoas cadastradas.
   */
  const buscarPessoas = async () => {
    setCarregando(true);
    setErro(null);
    try {
      const dados = await apiGet<Pessoa[]>('/api/pessoas');
      setPessoas(dados);
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : 'Erro ao buscar pessoas';
      setErro(mensagem);
    } finally {
      setCarregando(false);
    }
  };

  /**
   * Cria uma nova pessoa.
   */
  const criarPessoa = async (dados: CreatePessoaInput): Promise<Pessoa | null> => {
    setCarregando(true);
    setErro(null);
    try {
      const novaPessoa = await apiPost<Pessoa>('/api/pessoas', dados);
      setPessoas([...pessoas, novaPessoa]);
      return novaPessoa;
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : 'Erro ao criar pessoa';
      setErro(mensagem);
      return null;
    } finally {
      setCarregando(false);
    }
  };

  /**
   * Atualiza uma pessoa existente.
   */
  const atualizarPessoa = async (id: number, dados: UpdatePessoaInput): Promise<Pessoa | null> => {
    setCarregando(true);
    setErro(null);
    try {
      const pessoaAtualizada = await apiPut<Pessoa>(`/api/pessoas/${id}`, dados);
      setPessoas(pessoas.map(p => p.id === id ? pessoaAtualizada : p));
      return pessoaAtualizada;
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : 'Erro ao atualizar pessoa';
      setErro(mensagem);
      return null;
    } finally {
      setCarregando(false);
    }
  };

  /**
   * Deleta uma pessoa.
   */
  const deletarPessoa = async (id: number): Promise<boolean> => {
    setCarregando(true);
    setErro(null);
    try {
      await apiDelete(`/api/pessoas/${id}`);
      setPessoas(pessoas.filter(p => p.id !== id));
      return true;
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : 'Erro ao deletar pessoa';
      setErro(mensagem);
      return false;
    } finally {
      setCarregando(false);
    }
  };

  // Buscar pessoas ao montar o componente
  useEffect(() => {
    buscarPessoas();
  }, []);

  return {
    pessoas,
    carregando,
    erro,
    buscarPessoas,
    criarPessoa,
    atualizarPessoa,
    deletarPessoa,
  };
}
