import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 20 }}>
      <Pressable onPress={() => router.push('/blocks')}>
        <Text style={{ fontSize: 20 }}>Block Coding</Text>
      </Pressable>

      <Pressable onPress={() => router.push('/game')}>
        <Text style={{ fontSize: 20 }}>Game</Text>
      </Pressable>
    </View>
  );
}
