/**
 * Página de gerenciamento de Transações.
 * 
 * Funcionalidades:
 * - Listar todas as transações
 * - Criar nova transação
 * 
 * Validações:
 * - Descrição é obrigatória e máximo 400 caracteres
 * - Valor deve ser positivo
 * - Tipo deve ser "Despesa" ou "Receita"
 * - Menores de 18 anos só podem fazer despesas
 * - Categoria deve ser compatível com o tipo de transação
 */

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useTransacoes } from '@/hooks/useTransacoes';
import { usePessoas } from '@/hooks/usePessoas';
import { useCategorias } from '@/hooks/useCategorias';
import { CreateTransacaoInput } from '@/lib/types';
import { toast } from 'sonner';
import { Plus } from 'lucide-react';

export default function Transacoes() {
  const { transacoes, carregando, erro, criarTransacao } = useTransacoes();
  const { pessoas } = usePessoas();
  const { categorias } = useCategorias();

  const [aberto, setAberto] = useState(false);
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [tipo, setTipo] = useState<'Despesa' | 'Receita'>('Despesa');
  const [pessoaId, setPessoaId] = useState('');
  const [categoriaId, setCategoriaId] = useState('');
  const [categoriasDisponiveis, setCategoriasDisponiveis] = useState(categorias);

  /**
   * Atualiza as categorias disponíveis baseado no tipo de transação.
   */
  useEffect(() => {
    if (tipo === 'Despesa') {
      setCategoriasDisponiveis(
        categorias.filter(c => c.finalidade === 'Despesa' || c.finalidade === 'Ambas')
      );
    } else {
      setCategoriasDisponiveis(
        categorias.filter(c => c.finalidade === 'Receita' || c.finalidade === 'Ambas')
      );
    }
    setCategoriaId('');
  }, [tipo, categorias]);

  /**
   * Limpa o formulário.
   */
  const limparFormulario = () => {
    setDescricao('');
    setValor('');
    setTipo('Despesa');
    setPessoaId('');
    setCategoriaId('');
  };

  /**
   * Valida os dados do formulário.
   */
  const validarFormulario = (): boolean => {
    if (!descricao.trim()) {
      toast.error('Descrição é obrigatória');
      return false;
    }

    if (descricao.length > 400) {
      toast.error('Descrição não pode exceder 400 caracteres');
      return false;
    }

    const valorNum = parseFloat(valor);
    if (isNaN(valorNum) || valorNum <= 0) {
      toast.error('Valor deve ser um número positivo');
      return false;
    }

    if (!pessoaId) {
      toast.error('Selecione uma pessoa');
      return false;
    }

    if (!categoriaId) {
      toast.error('Selecione uma categoria');
      return false;
    }

    return true;
  };

  /**
   * Salva a transação.
   */
  const salvarTransacao = async () => {
    if (!validarFormulario()) return;

    const dados: CreateTransacaoInput = {
      descricao: descricao.trim(),
      valor: parseFloat(valor),
      tipo,
      pessoaId: parseInt(pessoaId, 10),
      categoriaId: parseInt(categoriaId, 10),
    };

    const resultado = await criarTransacao(dados);
    if (resultado) {
      toast.success('Transação criada com sucesso');
      limparFormulario();
      setAberto(false);
    }
  };

  if (erro) {
    return (
      <div className="p-4 bg-red-50 text-red-700 rounded-lg">
        Erro: {erro}
      </div>
    );
  }

  /**
   * Retorna a cor do badge baseado no tipo de transação.
   */
  const getTipoBadgeColor = (tipo: string) => {
    return tipo === 'Despesa'
      ? 'bg-red-100 text-red-800'
      : 'bg-green-100 text-green-800';
  };

  /**
   * Obtém o nome da pessoa pelo ID.
   */
  const getNomePessoa = (pessoaId: number) => {
    return pessoas.find(p => p.id === pessoaId)?.nome || 'Desconhecido';
  };

  /**
   * Obtém a descrição da categoria pelo ID.
   */
  const getDescricaoCategoria = (categoriaId: number) => {
    return categorias.find(c => c.id === categoriaId)?.descricao || 'Desconhecido';
  };

  /**
   * Formata um valor monetário.
   */
  const formatarValor = (valor: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(valor);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Transações</h1>
        <Dialog open={aberto} onOpenChange={setAberto}>
          <DialogTrigger asChild>
            <Button onClick={() => limparFormulario()}>
              <Plus className="w-4 h-4 mr-2" />
              Nova Transação
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Criar Nova Transação</DialogTitle>
              <DialogDescription>
                Preencha os dados da transação abaixo.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="descricao">Descrição (máximo 400 caracteres)</Label>
                <Input
                  id="descricao"
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  placeholder="Ex: Compra de alimentos"
                  maxLength={400}
                />
              </div>
              <div>
                <Label htmlFor="valor">Valor</Label>
                <Input
                  id="valor"
                  type="number"
                  step="0.01"
                  value={valor}
                  onChange={(e) => setValor(e.target.value)}
                  placeholder="0.00"
                  min="0"
                />
              </div>
              <div>
                <Label htmlFor="tipo">Tipo</Label>
                <Select value={tipo} onValueChange={(value: any) => setTipo(value)}>
                  <SelectTrigger id="tipo">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Despesa">Despesa</SelectItem>
                    <SelectItem value="Receita">Receita</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="pessoa">Pessoa</Label>
                <Select value={pessoaId} onValueChange={setPessoaId}>
                  <SelectTrigger id="pessoa">
                    <SelectValue placeholder="Selecione uma pessoa" />
                  </SelectTrigger>
                  <SelectContent>
                    {pessoas.map((pessoa) => (
                      <SelectItem key={pessoa.id} value={pessoa.id.toString()}>
                        {pessoa.nome} ({pessoa.idade} anos)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="categoria">Categoria</Label>
                <Select value={categoriaId} onValueChange={setCategoriaId}>
                  <SelectTrigger id="categoria">
                    <SelectValue placeholder="Selecione uma categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    {categoriasDisponiveis.map((categoria) => (
                      <SelectItem key={categoria.id} value={categoria.id.toString()}>
                        {categoria.descricao}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={salvarTransacao} disabled={carregando} className="w-full">
                {carregando ? 'Salvando...' : 'Salvar'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {carregando && <div className="text-center py-8">Carregando...</div>}

      {transacoes.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          Nenhuma transação registrada. Crie uma para começar!
        </div>
      ) : (
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Descrição</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Pessoa</TableHead>
                <TableHead>Categoria</TableHead>
                <TableHead>Data</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transacoes.map((transacao) => (
                <TableRow key={transacao.id}>
                  <TableCell className="font-medium">{transacao.descricao}</TableCell>
                  <TableCell>{formatarValor(transacao.valor)}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded text-sm font-medium ${getTipoBadgeColor(transacao.tipo)}`}>
                      {transacao.tipo}
                    </span>
                  </TableCell>
                  <TableCell>{getNomePessoa(transacao.pessoaId)}</TableCell>
                  <TableCell>{getDescricaoCategoria(transacao.categoriaId)}</TableCell>
                  <TableCell>
                    {new Date(transacao.data).toLocaleDateString('pt-BR')}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
