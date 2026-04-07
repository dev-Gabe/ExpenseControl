/**
 * Hook customizado para gerenciar operações com Categorias.
 * 
 * Responsabilidades:
 * - Buscar lista de categorias
 * - Criar nova categoria
 * - Gerenciar estado de carregamento e erros
 */

import { useEffect, useState } from 'react';
import { apiGet, apiPost } from '@/lib/api';
import { Categoria, CreateCategoriaInput } from '@/lib/types';

export function useCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState<string | null>(null);

  /**
   * Busca todas as categorias cadastradas.
   */
  const buscarCategorias = async () => {
    setCarregando(true);
    setErro(null);
    try {
      const dados = await apiGet<Categoria[]>('/api/categorias');
      setCategorias(dados);
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : 'Erro ao buscar categorias';
      setErro(mensagem);
    } finally {
      setCarregando(false);
    }
  };

  /**
   * Cria uma nova categoria.
   */
  const criarCategoria = async (dados: CreateCategoriaInput): Promise<Categoria | null> => {
    setCarregando(true);
    setErro(null);
    try {
      const novaCategoria = await apiPost<Categoria>('/api/categorias', dados);
      setCategorias([...categorias, novaCategoria]);
      return novaCategoria;
    } catch (err) {
      const mensagem = err instanceof Error ? err.message : 'Erro ao criar categoria';
      setErro(mensagem);
      return null;
    } finally {
      setCarregando(false);
    }
  };

  // Buscar categorias ao montar o componente
  useEffect(() => {
    buscarCategorias();
  }, []);

  return {
    categorias,
    carregando,
    erro,
    buscarCategorias,
    criarCategoria,
  };
}
