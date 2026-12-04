import { useEffect, useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, Linking } from 'react-native';
import { searchForGames } from '../api/rawg';
import GameCard from '../components/GameCard';
import type { Game } from '../api/Game';

// displays the games from a user search
export default function SearchResultsScreen() {
    // navigation between screens (expo router)
    const router = useRouter();
    // retrieve search term
    const { query } = useLocalSearchParams<{ query: string }>();
    // stores the game results
    const [games, setGames] = useState<Game[]>([]);
    // loading/errors
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    // retrieves all games matching the user search term
    async function fetchGames() {
        setLoading(true);
        setError(null);
        setGames([]);

        try {
            if (!query?.trim()) {
                setError('Please enter a search term');
                setLoading(false);
                return;
            }
            const results = await searchForGames(query);
            setGames(results);
        } catch {
            setError('Failed to fetch games');
        } finally {
                setLoading(false);
            }
        }

        // calls api when screen opens or term changes
        useEffect(() => { fetchGames(); }, [query]);

        return (
            <View style={styles.container}>
                <Text style={styles.title}>Search Results for "{query}"</Text>
                {loading && <ActivityIndicator size="large" color="#0000ff" />}
                {error && <Text style={styles.error}>{error}</Text>}
                {!loading && !error && games.length === 0 && (
                    <Text>No games found.</Text>
                )}
                <FlatList
                    data={games}
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => (
                        <GameCard
                            game={item}
                            onPress={() => router.push({ pathname: `/game-details`, params: { id: item.id.toString() } })}
                        />
                    )}
                />
                <Text style={styles.credit} onPress={() => Linking.openURL('https://rawg.io')}>Data provided by RAWG</Text>
            </View>
        );
    }

// appearance of search results
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#f5f5f5',
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    error: {
        color: 'red',
    },
    credit: {
        textAlign: 'center',
        color: "#2563eb",
        padding: 10,
    },
});