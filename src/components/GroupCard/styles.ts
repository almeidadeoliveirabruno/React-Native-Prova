import { colors, fontFamily } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: 90,
    backgroundColor: colors.GRAY_500,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 24,
    marginBottom: 12
  },
  title: {
    fontSize: 14,
    color: colors.GRAY_200,
    fontFamily: fontFamily.REGULAR
  }
})
