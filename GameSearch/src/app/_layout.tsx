import { Stack } from "expo-router";

// screen and navigation layout
export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Game Search" }} />
      <Stack.Screen name="searchResults" options={{ title: "Search Results" }} />
      <Stack.Screen name="gameDetails" options={{ title: "Game Details" }} />
    </Stack>
  );
}