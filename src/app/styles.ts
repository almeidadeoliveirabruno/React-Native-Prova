import { StyleSheet } from "react-native";

import { colors } from "@/theme";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.GRAY_400
  }
})
// export const Container = styled(SafeAreaView)`
//   flex: 1;
//   background-color: ${({ theme }) => theme.COLORS.GRAY_600};
//   padding: 24px;
// `;