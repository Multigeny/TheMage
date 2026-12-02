import React, { useState, useRef, useEffect } from 'react';
import {View, Text, StyleSheet, useWindowDimensions} from 'react-native';


import { GAME_CONFIG } from '../game/config';
import { Position, Direction } from '../game/types';

import StarterLocation from '../world/locations/starterLocation/StarterLocation';
import ControlPad from '../controls/ControlPad';
import {WORLD_MAP} from '../game/world';

export default function GameScreen() {
  const { width, height } = useWindowDimensions();

  const mapWidth =
    Math.floor((width - 32) / GAME_CONFIG.tileSize) *
    GAME_CONFIG.tileSize;

  const mapHeight =
    Math.floor((height * 0.55) / GAME_CONFIG.tileSize) *
    GAME_CONFIG.tileSize;

  const [playerPosition, setPlayerPosition] =
    useState<Position>({
      x: mapWidth / 2 - GAME_CONFIG.playerSize / 2,
      y: mapHeight / 2 - GAME_CONFIG.playerSize / 2,
    });

  const movementInterval =
    useRef<ReturnType<typeof setInterval> | null>(null);

  function movePlayer(direction: Direction) {
    let dx = 0;
    let dy = 0;

    switch (direction) {
      case 'up':
        dy = -GAME_CONFIG.playerSpeed;
        break;

      case 'down':
        dy = GAME_CONFIG.playerSpeed;
        break;

      case 'left':
        dx = -GAME_CONFIG.playerSpeed;
        break;

      case 'right':
        dx = GAME_CONFIG.playerSpeed;
        break;
    }

    setPlayerPosition(current => {
        const nextX = Math.max(0, Math.min(mapWidth - GAME_CONFIG.playerSize, current.x + dx));
        const nextY = Math.max(0, Math.min(mapHeight - GAME_CONFIG.playerSize, current.y + dy));

        const playerLeft = nextX;
        const playerRight = nextX + GAME_CONFIG.playerSize;
        const playerTop = nextY;
        const playerBottom = nextY + GAME_CONFIG.playerSize;

        const firstColumn = Math.floor(playerLeft / GAME_CONFIG.tileSize);
        const lastColumn = Math.floor((playerRight - 1) / GAME_CONFIG.tileSize);
        const firstRow = Math.floor(playerTop / GAME_CONFIG.tileSize);
        const lastRow = Math.floor((playerBottom - 1) / GAME_CONFIG.tileSize);

        let collision = false;

        for (let row = firstRow; row <= lastRow; row++) {
          for (let column = firstColumn; column <= lastColumn; column++) {
            const tile = WORLD_MAP[row]?.[column];

            if (tile === 'wall' || tile === 'water') {
              collision = true;
            }
          }
        }

        if (collision) {
          return current;
        }
        return {
          x: nextX,
          y: nextY,
        };
        });
  }

  function startMoving(direction: Direction) {
    stopMoving();

    movePlayer(direction);

    movementInterval.current = setInterval(() => {
      movePlayer(direction);
    }, 16);
  }

  function stopMoving() {
    if (movementInterval.current !== null) {
      clearInterval(movementInterval.current);
      movementInterval.current = null;
    }
  }

  useEffect(() => {
    return () => {
      stopMoving();
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        My RPG
      </Text>

      <StarterLocation
        playerPosition={playerPosition}
        width={mapWidth}
        height={mapHeight}
      />

      <ControlPad
        onMoveStart={startMoving}
        onMoveEnd={stopMoving}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor: '#18221b',

    alignItems: 'center',
    justifyContent: 'space-around',
  },

  title: {
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
});