import React from 'react';
import { View } from 'react-native';

import { Position } from '../../game/types';
import { playerStyles } from './playerStyles';

type Props = {
  position: Position;
};

export default function Player({ position }: Props) {
  return (
    <View style={[playerStyles.player, {left: position.x, top: position.y, },]}/>
  );
}