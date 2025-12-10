 import { View, Text, Alert } from "react-native";

import { styles } from "./styles";
import { useState } from 'react';
import { useLocalSearchParams, router } from 'expo-router';
import { useTurmaDatabase } from "@/database/useTurmaDatabase";
import { Header } from "@/components/Header";
import { Button } from "@/components/Button";
import { Highlight } from "@/components/Highlight";
import { Input } from "@/components/Input";

export default function NewGroup() {
  const [nome, setName] = useState('')
  const params = useLocalSearchParams<{ id?: string }>()
  const turmaDatabase = useTurmaDatabase()

  async function handleSave() {
    if (nome.trim() === '') {
      return Alert.alert('Atenção', 'Preencha o nome da turma')
    }

    if (params.id) {
      // update
    } else {
      await create()
    }
  }

  async function create() {
    try {
      await turmaDatabase.create({ nome })
      Alert.alert('Nova Grupo', 'Grupo criado com sucesso!', [
        {
          text: 'OK',
          onPress: () => router.back(),
        }
      ])
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível criar o grupo')
      console.log(error)
    }
  }

  return (
    <View style={styles.container}>
      <Header showBackButton />

      <View style={styles.content}>

        <Text>Icone centralizado de uma turma</Text>

        <Highlight
          title="Nova turma"
          subtitle="crie a turma para adicionar as pessoas"
        />

        <Input
          placeholder="Nome da turma"
          onChangeText={setName}
          value={nome}
        />

        <Button
          title="Criar"
          onPress={handleSave}        />
      </View>

    </View>
  )
}