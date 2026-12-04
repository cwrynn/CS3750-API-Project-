import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { getGameDetails } from '../api/rawg';
import GameDetailsHeader from '../components/GameDetailsHeader';
import GameDetailsInfo from '../components/GameDetailsInfo';
import GameDescription from '../components/GameDescription';
import type {GameDetails} from '../api/Game';

type GameResponse = {
    id: number;
    game: GameDetails | null;
    error: string | null;
};

export default function GameDetailsScreen() {
    const { id } = useLocalSearchParams<{
        id?: string | string[];
    }>();

    const gameId = typeof id === 'string' ? Number(id) : 0;
    const validId = Number.isSafeInteger(gameId) && gameId > 0;

    const [response, setResponse] = useState<GameResponse | null>(null);

    useEffect(() => {
        if (!validId) return;

        let active = true;

        async function loadGame(){
            try {
                const game = await getGameDetails(gameId);

                if (active) {
                    setResponse({
                        id: gameId,
                        game,
                        error: null,
                    });
                }
            } catch {
                if (active) {
                    setResponse({
                        id: gameId,
                        game: null,
                        error: 'Unable to load game details.',
                    });
                }
            }
        }

        loadGame();

        return () => {
            active = false;
        };
    }, [gameId, validId]);

    if (!validId) {
        return (
            <View style = {styles.message}>
                <Text>Select a game to view its details.</Text>
            </View>
        );
    }

    //A response for a previous game shouldnt appear here.

    if (!response || response.id !== gameId) {
        return (
            <View style={styles.message}>
              <ActivityIndicator
                size="large"
                accessibilityLabel="Loading game details"
              />
              <Text>Loading game details…</Text>
            </View>
        );
    }

    if (response.error || !response.game) {
        return (
            <View style={styles.message}>
                <Text accessibilityRole="alert">
                    {response.error || 'Game details are unavailable.'}
                </Text>
            </View>
        );
    }

    const game = response.game;

    return (
        <ScrollView
        style={styles.screen}
        contentContainerStyle={styles.content}
      >
        <Stack.Screen options={{ title: game.name }} />
  
        <GameDetailsHeader
          name={game.name}
          imageUrl={game.background_image}
        />
  
        <GameDetailsInfo game={game} />
  
        <GameDescription description={game.description_raw} />
      </ScrollView>
    );
}

const styles = StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: '#fff',
    },
    content: {
      padding: 24,
      paddingBottom: 48,
      gap: 24,
      width: '100%',
      maxWidth: 720,
      alignSelf: 'center',
    },
    message: {
      flex: 1,
      padding: 24,
      gap: 12,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#fff',
    },
  });