import { View, Text, TouchableOpacity } from 'react-native'
import { styles } from './styles';

type Props = {
  showBackButton?: boolean;
}

export function Header({ showBackButton = false }: Props) {

  return (
    <View style={styles.container}>
      {
        showBackButton ?
          <TouchableOpacity style={styles.container}>
            <Text style={styles.icon}>Icone centralizado de votar</Text>
          </TouchableOpacity>
          :
          <Text>""</Text>
      }
    </View>
  )
}