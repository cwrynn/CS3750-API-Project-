import { StyleSheet, Text, View} from 'react-native';
import type { GameDetails } from '../types/Game';

type GameDetailsInfoProps = {
    game: GameDetails;
};

export default function GameDetailsInfo({
    game,
}: GameDetailsInfoProps) {
    const information = [
        {
            label: 'Release date',
            value: game.released || 'Not available',
        },
        {
            label: 'Rating',
            value: `${game.rating} / 5`,
        },
        {
            label: 'Metacritic',
            value: game.metacritic ?? 'Not available',
        },
        {
            label: 'Average playtime',
            value:
                game.playtime > 0
                    ? `${game.playtime} hours`
                    : 'Not available',
        },
        {
            label: 'Genres',
            value:
                game.genres?.map((genre) => genre.name).join(', ') ||
                'Not available',
        },
        {
            label: 'Platforms',
            value:
                game.platforms
                ?.map((item) => item.platform.name)
                .join(', ') || 'Not available',
        },
        {
            label: 'Developers',
            value:
                game.developers
                ?.map((developer) => developer.name)
                .join(', ') || 'Not available',
        },
        {
            label: 'Publishers',
            value:
                game.publishers
                ?.map((publisher) => publisher.name)
                .join(', ') || 'Not available',
        },
        {
            label: 'Website',
            value: game.website || 'Not available',
        },
        {
            label: 'Genres',
            value:
            game.genres?.map((genre) => genre.name).join(', ') ||
            'Not available',
        },
        {
            label: 'Platforms',
            value:
            game.platforms
                ?.map((item) => item.platform.name)
                .join(', ') || 'Not available',
        },
        {
            label: 'Developers',
            value:
            game.developers
                ?.map((developer) => developer.name)
                .join(', ') || 'Not available',
        },
        {
            label: 'Publishers',
            value:
            game.publishers
                ?.map((publisher) => publisher.name)
                .join(', ') || 'Not available',
        },
        {
            label: 'Website',
            value: game.website || 'Not available',
        },  
    ];

    return (
        <View style={styles.container}>
        {information.map((item) => (
          <View key={item.label} style={styles.row}>
            <Text style={styles.label}>{item.label}</Text>
            <Text style={styles.value} selectable>
              {item.value}
            </Text>
          </View>
        ))}
      </View>

    );
}

const styles = StyleSheet.create({
    container: {
      gap: 16,
    },
    row: {
      gap: 4,
    },
    label: {
      fontSize: 14,
      fontWeight: '600',
      color: '#555',
    },
    value: {
      fontSize: 16,
      lineHeight: 24,
      color: '#222',
    },
  });