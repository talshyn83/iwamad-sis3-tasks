import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.code}>404</Text>
      <Text style={styles.title}>Page Not Found</Text>
      <Text style={styles.subtitle}>The screen you are looking for does not exist.</Text>
      <Pressable
        onPress={() => router.replace('/')}
        style={({ pressed }) => [styles.button, pressed && styles.pressed]}
      >
        <Text style={styles.buttonText}>Go to Tasks</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  code: { fontSize: 48, fontWeight: '800', color: '#2563EB' },
  title: { fontSize: 22, fontWeight: '700', color: '#111827', marginTop: 8 },
  subtitle: { fontSize: 15, color: '#6B7280', textAlign: 'center', marginTop: 6, marginBottom: 24 },
  button: {
    minHeight: 48, paddingHorizontal: 24, backgroundColor: '#2563EB', borderRadius: 12, justifyContent: 'center', alignItems: 'center',
  },
  buttonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.85 },
});
