import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import SearchBar from '../components/SearchBar';
import { router, useRouter } from 'expo-router';

export default function App() {
  const router = useRouter();
  // navigate to results screen
  function handleSearch(title: string) {
    router.push({ pathname: '/results', params: { query: title } });
  }

  return (
    <View style={styles.container}>
      <Text>Game Search App</Text>
      <Text>search by game title to find games you like!</Text>
      <SearchBar onSearch={handleSearch} />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 16,
  },
});
