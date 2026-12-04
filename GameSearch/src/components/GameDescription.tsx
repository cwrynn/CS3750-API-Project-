import {StyleSheet, Text, View } from 'react-native';

type GameDescriptionProps = {
    description: string;
};

export default function GameDescription({
    description,
}: GameDescriptionProps) {
    return (
        <View style={styles.container}>
            <Text style={styles.heading}>About this game</Text>
            <Text> style = {styles.description}>
                {description?.trim() || 'No description available.'}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
      gap: 8,
    },
    heading: {
      fontSize: 20,
      fontWeight: '600',
      color: '#111',
    },
    description: {
      fontSize: 16,
      lineHeight: 24,
      color: '#222',
    },
  });