/**
 * Página de Relatórios.
 * 
 * Funcionalidades:
 * - Exibir totais por pessoa (receitas, despesas, saldo)
 * - Exibir totais por categoria (receitas, despesas, saldo)
 * - Exibir resumo geral consolidado
 */

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useTransacoes } from '@/hooks/useTransacoes';
import { TotalPorCategoria, TotalPorPessoa, ResumoTotais } from '@/lib/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function Relatorios() {
  const { buscarTotaisPorPessoa, buscarTotaisPorCategoria } = useTransacoes();

  const [totaisPessoa, setTotaisPessoa] = useState<TotalPorPessoa[]>([]);
  const [resumoPessoa, setResumoPessoa] = useState<ResumoTotais | null>(null);
  const [totaisCategoria, setTotaisCategoria] = useState<TotalPorCategoria[]>([]);
  const [resumoCategoria, setResumoCategoria] = useState<ResumoTotais | null>(null);
  const [carregando, setCarregando] = useState(false);
  const [abaAtiva, setAbaAtiva] = useState<'pessoa' | 'categoria'>('pessoa');

  /**
   * Carrega os dados de totais por pessoa.
   */
  const carregarTotaisPessoa = async () => {
    setCarregando(true);
    const dados = await buscarTotaisPorPessoa();
    if (dados) {
      setTotaisPessoa(dados.pessoas);
      setResumoPessoa(dados.resumo);
    }
    setCarregando(false);
  };

  /**
   * Carrega os dados de totais por categoria.
   */
  const carregarTotaisCategoria = async () => {
    setCarregando(true);
    const dados = await buscarTotaisPorCategoria();
    if (dados) {
      setTotaisCategoria(dados.categorias);
      setResumoCategoria(dados.resumo);
    }
    setCarregando(false);
  };

  /**
   * Carrega os dados ao montar o componente.
   */
  useEffect(() => {
    carregarTotaisPessoa();
    carregarTotaisCategoria();
  }, []);

  /**
   * Formata um valor monetário.
   */
  const formatarValor = (valor: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(valor);
  };

  /**
   * Retorna a cor baseada no saldo.
   */
  const getCorSaldo = (saldo: number) => {
    if (saldo > 0) return 'text-green-600 font-semibold';
    if (saldo < 0) return 'text-red-600 font-semibold';
    return 'text-gray-600';
  };

  /**
   * Prepara dados para gráfico de pizza.
   */
  const dadosGraficoPizza = resumoPessoa ? [
    { name: 'Receitas', value: resumoPessoa.totalReceitas },
    { name: 'Despesas', value: resumoPessoa.totalDespesas },
  ] : [];

  const CORES = ['#22c55e', '#ef4444'];

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Relatórios</h1>

      {/* Abas */}
      <div className="flex gap-2 border-b">
        <Button
          variant={abaAtiva === 'pessoa' ? 'default' : 'ghost'}
          onClick={() => setAbaAtiva('pessoa')}
        >
          Por Pessoa
        </Button>
        <Button
          variant={abaAtiva === 'categoria' ? 'default' : 'ghost'}
          onClick={() => setAbaAtiva('categoria')}
        >
          Por Categoria
        </Button>
      </div>

      {carregando ? (
        <div className="text-center py-8">Carregando...</div>
      ) : abaAtiva === 'pessoa' ? (
        <div className="space-y-6">
          {/* Gráfico de Pizza */}
          {resumoPessoa && (resumoPessoa.totalReceitas > 0 || resumoPessoa.totalDespesas > 0) && (
            <div className="bg-white p-6 rounded-lg border">
              <h2 className="text-xl font-bold mb-4">Distribuição Geral</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={dadosGraficoPizza}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${formatarValor(value)}`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {CORES.map((cor, index) => (
                      <Cell key={`cell-${index}`} fill={cor} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => formatarValor(value as number)} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Tabela de Pessoas */}
          <div className="bg-white p-6 rounded-lg border">
            <h2 className="text-xl font-bold mb-4">Totais por Pessoa</h2>
            {totaisPessoa.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                Nenhum dado disponível
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Pessoa</TableHead>
                      <TableHead className="text-right">Receitas</TableHead>
                      <TableHead className="text-right">Despesas</TableHead>
                      <TableHead className="text-right">Saldo</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {totaisPessoa.map((pessoa) => (
                      <TableRow key={pessoa.id}>
                        <TableCell className="font-medium">{pessoa.nome}</TableCell>
                        <TableCell className="text-right text-green-600">
                          {formatarValor(pessoa.totalReceitas)}
                        </TableCell>
                        <TableCell className="text-right text-red-600">
                          {formatarValor(pessoa.totalDespesas)}
                        </TableCell>
                        <TableCell className={`text-right ${getCorSaldo(pessoa.saldo)}`}>
                          {formatarValor(pessoa.saldo)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>

          {/* Resumo Geral */}
          {resumoPessoa && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                <div className="text-sm text-gray-600">Total de Receitas</div>
                <div className="text-2xl font-bold text-green-600">
                  {formatarValor(resumoPessoa.totalReceitas)}
                </div>
              </div>
              <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                <div className="text-sm text-gray-600">Total de Despesas</div>
                <div className="text-2xl font-bold text-red-600">
                  {formatarValor(resumoPessoa.totalDespesas)}
                </div>
              </div>
              <div className={`p-6 rounded-lg border ${resumoPessoa.saldoLiquido >= 0 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                <div className="text-sm text-gray-600">Saldo Líquido</div>
                <div className={`text-2xl font-bold ${resumoPessoa.saldoLiquido >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatarValor(resumoPessoa.saldoLiquido)}
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Tabela de Categorias */}
          <div className="bg-white p-6 rounded-lg border">
            <h2 className="text-xl font-bold mb-4">Totais por Categoria</h2>
            {totaisCategoria.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                Nenhum dado disponível
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Categoria</TableHead>
                      <TableHead className="text-right">Receitas</TableHead>
                      <TableHead className="text-right">Despesas</TableHead>
                      <TableHead className="text-right">Saldo</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {totaisCategoria.map((categoria) => (
                      <TableRow key={categoria.id}>
                        <TableCell className="font-medium">{categoria.descricao}</TableCell>
                        <TableCell className="text-right text-green-600">
                          {formatarValor(categoria.totalReceitas)}
                        </TableCell>
                        <TableCell className="text-right text-red-600">
                          {formatarValor(categoria.totalDespesas)}
                        </TableCell>
                        <TableCell className={`text-right ${getCorSaldo(categoria.saldo)}`}>
                          {formatarValor(categoria.saldo)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>

          {/* Resumo Geral */}
          {resumoCategoria && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                <div className="text-sm text-gray-600">Total de Receitas</div>
                <div className="text-2xl font-bold text-green-600">
                  {formatarValor(resumoCategoria.totalReceitas)}
                </div>
              </div>
              <div className="bg-red-50 p-6 rounded-lg border border-red-200">
                <div className="text-sm text-gray-600">Total de Despesas</div>
                <div className="text-2xl font-bold text-red-600">
                  {formatarValor(resumoCategoria.totalDespesas)}
                </div>
              </div>
              <div className={`p-6 rounded-lg border ${resumoCategoria.saldoLiquido >= 0 ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                <div className="text-sm text-gray-600">Saldo Líquido</div>
                <div className={`text-2xl font-bold ${resumoCategoria.saldoLiquido >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatarValor(resumoCategoria.saldoLiquido)}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
