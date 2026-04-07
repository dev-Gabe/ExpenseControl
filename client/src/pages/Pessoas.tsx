/**
 * Página de gerenciamento de Pessoas.
 * 
 * Funcionalidades:
 * - Listar todas as pessoas
 * - Criar nova pessoa
 * - Editar pessoa existente
 * - Deletar pessoa
 * 
 * Validações:
 * - Nome é obrigatório e máximo 200 caracteres
 * - Idade deve ser um número válido
 */

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
import { usePessoas } from '@/hooks/usePessoas';
import { CreatePessoaInput, Pessoa, UpdatePessoaInput } from '@/lib/types';
import { toast } from 'sonner';
import { Trash2, Edit2, Plus } from 'lucide-react';

export default function Pessoas() {
  const { pessoas, carregando, erro, criarPessoa, atualizarPessoa, deletarPessoa } = usePessoas();
  const [aberto, setAberto] = useState(false);
  const [editando, setEditando] = useState<Pessoa | null>(null);
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');

  /**
   * Limpa o formulário.
   */
  const limparFormulario = () => {
    setNome('');
    setIdade('');
    setEditando(null);
  };

  /**
   * Abre o diálogo para editar uma pessoa.
   */
  const abrirEdicao = (pessoa: Pessoa) => {
    setEditando(pessoa);
    setNome(pessoa.nome);
    setIdade(pessoa.idade.toString());
    setAberto(true);
  };

  /**
   * Valida os dados do formulário.
   */
  const validarFormulario = (): boolean => {
    if (!nome.trim()) {
      toast.error('Nome é obrigatório');
      return false;
    }

    if (nome.length > 200) {
      toast.error('Nome não pode exceder 200 caracteres');
      return false;
    }

    const idadeNum = parseInt(idade, 10);
    if (isNaN(idadeNum) || idadeNum < 0) {
      toast.error('Idade deve ser um número válido e não negativo');
      return false;
    }

    return true;
  };

  /**
   * Salva a pessoa (criar ou atualizar).
   */
  const salvarPessoa = async () => {
    if (!validarFormulario()) return;

    const dados = {
      nome: nome.trim(),
      idade: parseInt(idade, 10),
    };

    let sucesso = false;

    if (editando) {
      const resultado = await atualizarPessoa(editando.id, dados as UpdatePessoaInput);
      sucesso = resultado !== null;
      if (sucesso) {
        toast.success('Pessoa atualizada com sucesso');
      }
    } else {
      const resultado = await criarPessoa(dados as CreatePessoaInput);
      sucesso = resultado !== null;
      if (sucesso) {
        toast.success('Pessoa criada com sucesso');
      }
    }

    if (sucesso) {
      limparFormulario();
      setAberto(false);
    }
  };

  /**
   * Deleta uma pessoa com confirmação.
   */
  const handleDeletar = async (pessoa: Pessoa) => {
    if (confirm(`Tem certeza que deseja deletar ${pessoa.nome}? Todas as suas transações também serão deletadas.`)) {
      const sucesso = await deletarPessoa(pessoa.id);
      if (sucesso) {
        toast.success('Pessoa deletada com sucesso');
      } else {
        toast.error('Erro ao deletar pessoa');
      }
    }
  };

  if (erro) {
    return (
      <div className="p-4 bg-red-50 text-red-700 rounded-lg">
        Erro: {erro}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Pessoas</h1>
        <Dialog open={aberto} onOpenChange={setAberto}>
          <DialogTrigger asChild>
            <Button onClick={() => limparFormulario()}>
              <Plus className="w-4 h-4 mr-2" />
              Nova Pessoa
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editando ? 'Editar Pessoa' : 'Criar Nova Pessoa'}
              </DialogTitle>
              <DialogDescription>
                Preencha os dados da pessoa abaixo.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="nome">Nome (máximo 200 caracteres)</Label>
                <Input
                  id="nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Digite o nome"
                  maxLength={200}
                />
              </div>
              <div>
                <Label htmlFor="idade">Idade</Label>
                <Input
                  id="idade"
                  type="number"
                  value={idade}
                  onChange={(e) => setIdade(e.target.value)}
                  placeholder="Digite a idade"
                  min="0"
                />
              </div>
              <Button onClick={salvarPessoa} disabled={carregando} className="w-full">
                {carregando ? 'Salvando...' : 'Salvar'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {carregando && <div className="text-center py-8">Carregando...</div>}

      {pessoas.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          Nenhuma pessoa cadastrada. Crie uma para começar!
        </div>
      ) : (
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Idade</TableHead>
                <TableHead>Data de Criação</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pessoas.map((pessoa) => (
                <TableRow key={pessoa.id}>
                  <TableCell className="font-medium">{pessoa.nome}</TableCell>
                  <TableCell>{pessoa.idade} anos</TableCell>
                  <TableCell>
                    {new Date(pessoa.dataCriacao).toLocaleDateString('pt-BR')}
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => abrirEdicao(pessoa)}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDeletar(pessoa)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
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
