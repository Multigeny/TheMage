import React from 'react';
import {
  View,
  Text,
  Pressable,
} from 'react-native';

import { Direction } from '../game/types';

import { controlStyles } from './controlStyles';

type Props = {
  onMoveStart: (direction: Direction) => void;
  onMoveEnd: () => void;
};

type ButtonProps = {
  direction: Direction;
  label: string;
  onMoveStart: (direction: Direction) => void;
  onMoveEnd: () => void;
};

function Button({
  direction,
  label,
  onMoveStart,
  onMoveEnd,
}: ButtonProps) {
  return (
    <Pressable
      style={controlStyles.button}
      onPressIn={() => onMoveStart(direction)}
      onPressOut={onMoveEnd}
    >
      <Text style={controlStyles.buttonText}>
        {label}
      </Text>
    </Pressable>
  );
}

export default function ControlPad({onMoveStart, onMoveEnd}: Props) {

  return (
    <View style={controlStyles.container}>
      <Button direction="up" label="▲" onMoveStart={onMoveStart} onMoveEnd={onMoveEnd} />

      <View style={controlStyles.row}>
        <Button direction="left" label="◀" onMoveStart={onMoveStart} onMoveEnd={onMoveEnd}/>
        <Button direction="down" label="▼" onMoveStart={onMoveStart} onMoveEnd={onMoveEnd}/>
        <Button direction="right" label="▶" onMoveStart={onMoveStart} onMoveEnd={onMoveEnd}/>
      </View>
    </View>
  );
}