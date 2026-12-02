import { StyleSheet } from 'react-native';

import { GAME_CONFIG } from '../../game/config';

export const playerStyles = StyleSheet.create({
  player: {
    position: 'absolute',

    width: GAME_CONFIG.playerSize,
    height: GAME_CONFIG.playerSize,

    backgroundColor: '#d9e8ff',

    borderWidth: 2,
    borderColor: '#4b78b8',

    borderRadius: 6,
  },
});