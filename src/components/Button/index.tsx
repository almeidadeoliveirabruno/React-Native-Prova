import { TouchableOpacity, TouchableOpacityProps, Text } from "react-native";

import { ButtonTypeStyleProps } from "./styles";

import { styles } from "./styles";

type Props = TouchableOpacityProps & {
  title: string;
  type?: ButtonTypeStyleProps;
}

export function Button({ title, type = 'PRIMARY', ...rest }: Props) {
  return (
    <TouchableOpacity style={styles.container} {...rest}>
      <Text>
        {title}
      </Text>
    </TouchableOpacity>
  )
}