import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import type { Game } from "../api/Game";
import { Props } from 'expo-router/build/react-navigation/stack/views/Header/HeaderContainer.js';

// information passed into the component
type CardProps = {
    game: Game;
    onPress: () => void;
};

// displays a card with basic details about a game
export default function GameCard({ game, onPress }: CardProps) {
    return (
        <TouchableOpacity style={styles.card} onPress={onPress}>
            {game.background_image && (
                <Image source={{ uri: game.background_image }} style={styles.image} />
            )}
            <View style={styles.info}>
                <Text style={styles.title}>{game.name}</Text>
                <Text>
                    Released: {game.released || 'N/A'}
                </Text>
                <Text>
                    Rating: {game.rating || 'N/A'}
                </Text>
                <Text>
                    Genres: {game.genres.map(genre => genre.name).join(', ') || 'N/A'}
                </Text>
                <Text style={styles.details}>View Details</Text>
            </View>
        </TouchableOpacity>
    );
}
// appearance of game card
const styles = StyleSheet.create({
    card: {
        backgroundColor: '#eeeeee',
        borderRadius: 10,
        marginBottom: 10,
        overflow: 'hidden',
    },
    image: {
        width: '100%',
        height: 180,
    },
    info: {
        padding: 12,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    details: {
        color: "#2563eb",
        marginTop: 10,
    }
});