import { colors, fontFamily } from '@/theme';
//import styled, { css } from "styled-components/native";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  message: {
    textAlign: 'center',
    fontSize: 14,
    fontFamily: fontFamily.REGULAR,
    color: colors.GRAY_300
  }
})
