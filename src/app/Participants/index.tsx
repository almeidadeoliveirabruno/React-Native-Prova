import { View, Text } from "react-native";

import { styles } from "./styles";

import { Header } from "@/components/Header";
import { Button } from "@/components/Button";
import { Highlight } from "@/components/Highlight";

export default function Participants() {

  return (
    <View style={styles.container}>
      <Header showBackButton />

      <View style={styles.content}>

        <Text>Icone centralizado de uma turma</Text>

        <Highlight
          title="Participantes"
          subtitle="Lista de participantes do Jogo"
        />

        <Button
          title="Remover turma"
        />
      </View>

    </View>
  )
}