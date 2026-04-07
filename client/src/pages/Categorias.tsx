/**
 * Página de gerenciamento de Categorias.
 * 
 * Funcionalidades:
 * - Listar todas as categorias
 * - Criar nova categoria
 * 
 * Validações:
 * - Descrição é obrigatória e máximo 400 caracteres
 * - Finalidade deve ser "Despesa", "Receita" ou "Ambas"
 */

import { useState } from 'react';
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
import { useCategorias } from '@/hooks/useCategorias';
import { CreateCategoriaInput } from '@/lib/types';
import { toast } from 'sonner';
import { Plus } from 'lucide-react';

export default function Categorias() {
  const { categorias, carregando, erro, criarCategoria } = useCategorias();
  const [aberto, setAberto] = useState(false);
  const [descricao, setDescricao] = useState('');
  const [finalidade, setFinalidade] = useState<'Despesa' | 'Receita' | 'Ambas'>('Ambas');

  /**
   * Limpa o formulário.
   */
  const limparFormulario = () => {
    setDescricao('');
    setFinalidade('Ambas');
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

    return true;
  };

  /**
   * Salva a categoria.
   */
  const salvarCategoria = async () => {
    if (!validarFormulario()) return;

    const dados: CreateCategoriaInput = {
      descricao: descricao.trim(),
      finalidade,
    };

    const resultado = await criarCategoria(dados);
    if (resultado) {
      toast.success('Categoria criada com sucesso');
      limparFormulario();
      setAberto(false);
    } else {
      toast.error('Erro ao criar categoria');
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
   * Retorna a cor do badge baseado na finalidade.
   */
  const getBadgeColor = (finalidade: string) => {
    switch (finalidade) {
      case 'Despesa':
        return 'bg-red-100 text-red-800';
      case 'Receita':
        return 'bg-green-100 text-green-800';
      case 'Ambas':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Categorias</h1>
        <Dialog open={aberto} onOpenChange={setAberto}>
          <DialogTrigger asChild>
            <Button onClick={() => limparFormulario()}>
              <Plus className="w-4 h-4 mr-2" />
              Nova Categoria
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Criar Nova Categoria</DialogTitle>
              <DialogDescription>
                Preencha os dados da categoria abaixo.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="descricao">Descrição (máximo 400 caracteres)</Label>
                <Input
                  id="descricao"
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  placeholder="Ex: Alimentação, Transporte, Salário"
                  maxLength={400}
                />
              </div>
              <div>
                <Label htmlFor="finalidade">Finalidade</Label>
                <Select value={finalidade} onValueChange={(value: any) => setFinalidade(value)}>
                  <SelectTrigger id="finalidade">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Despesa">Despesa</SelectItem>
                    <SelectItem value="Receita">Receita</SelectItem>
                    <SelectItem value="Ambas">Ambas</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={salvarCategoria} disabled={carregando} className="w-full">
                {carregando ? 'Salvando...' : 'Salvar'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {carregando && <div className="text-center py-8">Carregando...</div>}

      {categorias.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          Nenhuma categoria cadastrada. Crie uma para começar!
        </div>
      ) : (
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Descrição</TableHead>
                <TableHead>Finalidade</TableHead>
                <TableHead>Data de Criação</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {categorias.map((categoria) => (
                <TableRow key={categoria.id}>
                  <TableCell className="font-medium">{categoria.descricao}</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded text-sm font-medium ${getBadgeColor(categoria.finalidade)}`}>
                      {categoria.finalidade}
                    </span>
                  </TableCell>
                  <TableCell>
                    {new Date(categoria.dataCriacao).toLocaleDateString('pt-BR')}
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
