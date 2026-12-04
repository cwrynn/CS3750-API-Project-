import {Image, StyleSheet, Text, View} from 'react-native';

type GameDetailsHeaderProps = {
    name: string;
    imageUrl: string | null;
};

export default function GameDetailsHeader({
    name,
    imageUrl,
}: GameDetailsHeaderProps){
    return (
        <view style={styles.container}>
            <text style = {styles.title}>{name}</text>

            {imageUrl ? (
                <Image
                source={{ uri: imageUrl }}
                style = {styles.image}
                resizeMode="cover"
                accessibilityLabel={`${name} artwork`}
                />
            ) : (
                <Text>No image available.</Text>
            )}
        </view>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 12,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#111',
    },
    image: {
        width: '100%',
        aspectRatio: 16 / 9,
        borderRadius: 12,
      },
});