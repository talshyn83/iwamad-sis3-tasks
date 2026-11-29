import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTasks } from '../src/context/TasksContext';
import { TaskRow } from '../src/components/TaskRow';

export default function TaskListScreen() {
  const { tasks, deleteTask } = useTasks();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Text style={styles.hintText}>Swipe left or long-press a task to delete</Text>
        <Pressable
          onPress={() => router.push('/new')}
          style={({ pressed }) => [styles.addButton, pressed && styles.addButtonPressed]}
        >
          <Text style={styles.addButtonText}>+ New Task</Text>
        </Pressable>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TaskRow
            task={item}
            onPress={() => router.push(`/tasks/${item.id}`)}
            onDelete={() => deleteTask(item.id)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.emptyBox}>
            <Text style={styles.emptyTitle}>No tasks yet</Text>
            <Text style={styles.emptySubtitle}>Tap "+ New Task" above to add your first task.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 16, paddingTop: 12 },
  topBar: { marginBottom: 14, gap: 10 },
  hintText: { fontSize: 13, color: '#6B7280', textAlign: 'center' },
  addButton: {
    minHeight: 48, backgroundColor: '#2563EB', borderRadius: 12,
    justifyContent: 'center', alignItems: 'center', paddingHorizontal: 16,
  },
  addButtonPressed: { backgroundColor: '#1D4ED8', opacity: 0.9 },
  addButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  listContent: { paddingBottom: 32, flexGrow: 1 },
  emptyBox: { flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 60 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: '#374151', marginBottom: 6 },
  emptySubtitle: { fontSize: 14, color: '#6B7280', textAlign: 'center' },
});
