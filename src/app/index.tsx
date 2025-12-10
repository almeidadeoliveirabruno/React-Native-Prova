import { View, FlatList } from 'react-native';
import { GroupCard } from '@/components/GroupCard';
import { Header } from '@/components/Header';
import { Highlight } from '@/components/Highlight';
import { Button } from '@/components/Button';
import { ListEmpty } from '@/components/ListEmpty';
import { router, useFocusEffect } from 'expo-router'
import { styles } from './styles';

// import { Loading } from '@/components/Loading';

const groups = [
  { id: '1', turma: 'Turma A' },
  { id: '2', turma: 'Turma B' },
  { id: '3', turma: 'Turma C' },
  { id: '4', turma: 'Turma D' }
]
export default function Index() {

  return (
    <View style={styles.container}>
      <Header />
      <Highlight
        title="Turmas"
        subtitle="jogue com sua turma"
      />
      <FlatList
        data={groups}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <GroupCard
            title={item.turma}
          />
        )}
        contentContainerStyle={groups.length === 0 && { flex: 1 }}
        ListEmptyComponent={() => (
          <ListEmpty message="Que tal cadastrar a primeira turma?" />
        )}
      />
      <Button
        title='Criar nova turma'
        onPress={() => router.navigate('/NewGroup')}
      />
    </View>
  )
}
