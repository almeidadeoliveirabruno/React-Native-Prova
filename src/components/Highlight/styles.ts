import { colors, fontFamily } from "@/theme";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginTop: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 24,
    fontFamily: fontFamily.BOLD,
    color: colors.WHITE
  },
  subTitle: {
    marginTop: 20,
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 20,
    fontFamily: fontFamily.REGULAR,
    color: colors.GRAY_300,
    marginBottom: 40,
  }
})
