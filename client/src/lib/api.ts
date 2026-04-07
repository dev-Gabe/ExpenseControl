/**
 * Configuração centralizada para comunicação com a API.
 * 
 * Este arquivo contém:
 * - URL base da API
 * - Funções auxiliares para requisições HTTP
 * - Tratamento de erros
 * - Tipos de resposta da API
 */

// URL base da API
// Em desenvolvimento: acessa localhost:5001 diretamente
// A porta 5000 no macOS está ocupada pelo AirTunes, então usamos 5001
// O back-end .NET tem CORS habilitado para aceitar requisições do front-end
export function getApiBaseUrl(): string {
  return 'http://localhost:5001';
}

/**
 * Interface para resposta de erro da API.
 */
export interface ApiError {
  erro?: string;
  message?: string;
}

/**
 * Função auxiliar para fazer requisições GET.
 * 
 * @param endpoint - Caminho do endpoint (ex: '/api/pessoas')
 * @returns Promise com os dados retornados
 */
export async function apiGet<T>(endpoint: string): Promise<T> {
  const response = await fetch(`${getApiBaseUrl()}${endpoint}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const error: ApiError = await response.json().catch(() => ({}));
    throw new Error(error.erro || error.message || 'Erro ao buscar dados');
  }

  return response.json();
}

/**
 * Função auxiliar para fazer requisições POST.
 * 
 * @param endpoint - Caminho do endpoint (ex: '/api/pessoas')
 * @param data - Dados a enviar no corpo da requisição
 * @returns Promise com os dados retornados
 */
export async function apiPost<T>(endpoint: string, data: unknown): Promise<T> {
  const response = await fetch(`${getApiBaseUrl()}${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error: ApiError = await response.json().catch(() => ({}));
    throw new Error(error.erro || error.message || 'Erro ao criar dados');
  }

  return response.json();
}

/**
 * Função auxiliar para fazer requisições PUT.
 * 
 * @param endpoint - Caminho do endpoint (ex: '/api/pessoas/1')
 * @param data - Dados a enviar no corpo da requisição
 * @returns Promise com os dados retornados
 */
export async function apiPut<T>(endpoint: string, data: unknown): Promise<T> {
  const response = await fetch(`${getApiBaseUrl()}${endpoint}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const error: ApiError = await response.json().catch(() => ({}));
    throw new Error(error.erro || error.message || 'Erro ao atualizar dados');
  }

  return response.json();
}

/**
 * Função auxiliar para fazer requisições DELETE.
 * 
 * @param endpoint - Caminho do endpoint (ex: '/api/pessoas/1')
 * @returns Promise que resolve quando a requisição é concluída
 */
export async function apiDelete(endpoint: string): Promise<void> {
  const response = await fetch(`${getApiBaseUrl()}${endpoint}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    const error: ApiError = await response.json().catch(() => ({}));
    throw new Error(error.erro || error.message || 'Erro ao deletar dados');
  }
}
