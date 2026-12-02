import React from 'react';
import { View } from 'react-native';

import { GAME_CONFIG } from '../../../game/config';
import { Position } from '../../../game/types';

import Player from '../../../entities/player/Player';
import { locationStyles } from './locationStyles';
import {WORLD_MAP} from '../../../game/world'

type Props = {
  playerPosition: Position;
  width: number;
  height: number;
};

export default function StarterLocation({playerPosition, width, height}: Props) 
{
  const columns = Math.floor(width / GAME_CONFIG.tileSize);
  const rows = Math.floor(height / GAME_CONFIG.tileSize);

  return (
    <View style={[locationStyles.map, {width, height,},]}>
      {WORLD_MAP.map((row, rowIndex) =>
        row.map((tile, columnIndex) => (
          <View
            key={`${rowIndex}-${columnIndex}`}
            style={[
              locationStyles.tile,
              locationStyles[tile],
              {
                left: columnIndex * GAME_CONFIG.tileSize,
                top: rowIndex * GAME_CONFIG.tileSize,
                width: GAME_CONFIG.tileSize,
                height: GAME_CONFIG.tileSize,
              },
            ]}
          />
        )),
      )}
      <Player position={playerPosition} />
    </View>
  );
}