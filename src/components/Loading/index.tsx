import { colors } from '@/theme/colors'
import { ActivityIndicator } from 'react-native'
import { styles } from './styles'

export function Loading() {
  return <ActivityIndicator color={colors.GRAY_500} style={styles.container} />
}
