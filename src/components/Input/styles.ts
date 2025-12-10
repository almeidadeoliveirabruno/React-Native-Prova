import { colors, fontFamily } from "@/theme";

import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    gap: 10,
    marginBottom: 50,
  },
  input: {
    flex: 1,
    minHeight: 56,
    maxHeight: 56,
    color: colors.WHITE,
    backgroundColor: colors.GRAY_700,
    fontFamily: fontFamily.REGULAR,
    fontSize: 12,
    borderRadius: 6,
    padding: 16,
  },
  label: {
    color: colors.GRAY_600,
    fontFamily: fontFamily.REGULAR,
    fontSize: 12,
  },
})
