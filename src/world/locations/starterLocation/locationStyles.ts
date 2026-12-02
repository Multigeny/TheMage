import { StyleSheet } from 'react-native';

export const locationStyles = StyleSheet.create({
  map: {position: 'relative', overflow: 'hidden', backgroundColor: '#507b45'},
  tile: {position: 'absolute', borderWidth: 1, borderColor: '#456b3b',},
  wallTile: {position: 'absolute', backgroundColor: '#555b61', borderWidth: 2, borderColor: '#383d42',},
  grass: {backgroundColor: '#507b45',},
  dirt: {backgroundColor: '#98734b'},
  water: {backgroundColor: '#397da8'},
  stone: {backgroundColor: '#777d84'},
  wall: { backgroundColor: '#555b61', borderWidth: 2, borderColor: '#383d42'},
});

