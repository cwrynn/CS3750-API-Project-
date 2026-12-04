import { useState } from 'react';
import { Button, StyleSheet, TextInput, View } from 'react-native';


//value passed in by parent
//takes in a title that is a string
type SearchBarProps = {
  onSearch: (title: string) => void;
};

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [title, setTitle] = useState('');

  //trims beginning and end for spaces
  function handleSubmit() {
    const trimmedTitle = title.trim();
    if (trimmedTitle) {
      onSearch(trimmedTitle);
    }
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={title}
        onChangeText={setTitle}
        placeholder="Enter a game title"
        placeholderTextColor="#666"
        accessibilityLabel="Game title"
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="search"
        onSubmitEditing={handleSubmit}
      />
      <Button
        title="Search"
        onPress={handleSubmit}
        disabled={!title.trim()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    maxWidth: 480,
    gap: 12,
  },
  input: {
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#777',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111',
    backgroundColor: '#fff',
  },
});
