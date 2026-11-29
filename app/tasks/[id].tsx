import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useTasks } from '../../src/context/TasksContext';

export default function TaskDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, deleteTask } = useTasks();
  const router = useRouter();

  const numericId = Number(id);
  const task = tasks.find((t) => t.id === numericId);

  if (!task) {
    return (
      <View style={styles.centerContainer}>
        <Stack.Screen options={{ title: 'Task Not Found' }} />
        <Text style={styles.notFoundTitle}>Task not found</Text>
        <Text style={styles.notFoundSubtitle}>No task exists with ID #{id}.</Text>
        <Pressable
          onPress={() => router.replace('/')}
          style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        >
          <Text style={styles.backButtonText}>Back to Task List</Text>
        </Pressable>
      </View>
    );
  }

  const handleDelete = () => {
    deleteTask(task.id);
    if (router.canGoBack()) router.back();
    else router.replace('/');
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: task.title }} />
      <View style={styles.card}>
        <View style={styles.metaRow}>
          <Text style={styles.metaLabel}>Priority: {task.priority}</Text>
          <Text style={styles.metaLabel}>Created: {task.createdAt}</Text>
        </View>
        <Text style={styles.title}>{task.title}</Text>
        <Text style={styles.notes}>{task.notes ? task.notes : 'No additional notes provided.'}</Text>
      </View>
      <Pressable onPress={handleDelete} style={({ pressed }) => [styles.deleteButton, pressed && styles.pressed]}>
        <Text style={styles.deleteButtonText}>Delete Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'space-between' },
  centerContainer: { flex: 1, padding: 24, justifyContent: 'center', alignItems: 'center' },
  card: {
    backgroundColor: '#FFFFFF', borderRadius: 14, padding: 20, borderWidth: 1, borderColor: '#E5E7EB', gap: 12,
  },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between' },
  metaLabel: { fontSize: 13, fontWeight: '600', color: '#6B7280' },
  title: { fontSize: 22, fontWeight: '700', color: '#111827' },
  notes: { fontSize: 16, lineHeight: 24, color: '#374151' },
  deleteButton: {
    minHeight: 48, backgroundColor: '#DC2626', borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 16,
  },
  deleteButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  notFoundTitle: { fontSize: 20, fontWeight: '700', color: '#111827', marginBottom: 8 },
  notFoundSubtitle: { fontSize: 15, color: '#6B7280', marginBottom: 20 },
  backButton: {
    minHeight: 48, paddingHorizontal: 20, backgroundColor: '#2563EB', borderRadius: 12, justifyContent: 'center', alignItems: 'center',
  },
  backButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.85 },
});
