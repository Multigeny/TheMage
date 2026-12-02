import { StyleSheet } from 'react-native';

export const controlStyles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 8,
  },

  row: {flexDirection: 'row', gap: 8},

  button: {width: 64, height: 64, backgroundColor: '#34443a', borderRadius: 12,

    alignItems: 'center',
    justifyContent: 'center',
  },

  buttonText: {color: 'white', fontSize: 28},
});