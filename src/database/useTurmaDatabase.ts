// Importa o hook de contexto do SQLite, fornecido pelo Expo
// Ele permite acessar o banco de dados SQLite configurado no app
import { useSQLiteContext } from "expo-sqlite"

// Define o tipo de dados necessários para criar um novo alvo (target)
export type TurmaCreate = {
  nome: string;   // Nome do objetivo
   // Valor total desejado para atingir a meta
}

// Define o tipo de dados retornado ao buscar um alvo (target)
// Esse tipo reflete as colunas esperadas no SELECT do banco
export type TurmaResponse = {
  id: number;         // ID único do objetivo
  nome: string;       // Nome do objetivo
  created_at: Date;   // Data de criação do registro
  updated_at: Date;   // Data da última atualização
}

// Hook personalizado que encapsula todas as operações do banco de dados
// relacionadas à tabela "targets"
export function useTurmaDatabase() {
  // Obtém a instância do banco de dados a partir do contexto do SQLite
  const database = useSQLiteContext()

  // ===============================
  // 🔹 Função para criar um novo "target" (meta)
  // ===============================
  async function create(data: TurmaCreate) {
    // Prepara o comando SQL para inserir dados na tabela turmas
    const statement = await database.prepareAsync(
      "INSERT INTO turmas (nome) VALUES ($nome);"
    )

    // Executa o comando substituindo as variáveis pelos valores reais
    await statement.executeAsync({
      $nome: data.nome,
    })
  }

  // ===============================
  // 🔹 Função para listar todos os "targets"
  // com seus valores já salvos e porcentagem de progresso
  // ===============================
  function listBySavedValue() {
    return database.getAllAsync<TurmaResponse>(`
        SELECT
          turmas.id,
          turmas.nome,
          turmas.created_at,
          turmas.updated_at 
        FROM turmas
      `)
  }

  // ===============================
  // 🔹 Função para exibir (buscar) um "target" específico pelo ID
  // ===============================
  function show(id: number) {
    return database.getFirstAsync<TurmaResponse>(`
        SELECT
          turmas.id,
          turmas.nome,
          turmas.created_at,
          turmas.updated_at 
        FROM turmas
      `)
  }

  // Retorna as funções disponíveis desse hook
  // Assim, quem usar o hook pode chamar: create(), show(), listBySavedValue()
  return {
    show,
    create,
    listBySavedValue
  }
}
