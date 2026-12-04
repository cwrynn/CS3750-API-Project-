import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import SearchBar from '../components/SearchBar';

export default function App() {
  const [submittedTitle, setSubmittedTitle] = useState('');

  function handleSearch(title: string) {
    console.log('User searched for:', title);
    setSubmittedTitle(title);
  }

  return (
    <View style={styles.container}>
      <Text>Game Search App</Text>
      <Text>search by game title to find games you like!</Text>
      <SearchBar onSearch={handleSearch} />
      {submittedTitle ? <Text>Submitted title: {submittedTitle}</Text> : null}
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
