import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTasks } from '../src/context/TasksContext';
import { Task } from '../src/types/task';

const PRIORITIES: Task['priority'][] = ['Low', 'Medium', 'High'];

export default function NewTaskScreen() {
  const { addTask } = useTasks();
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [priority, setPriority] = useState<Task['priority']>('Medium');
  const [error, setError] = useState('');
  const notesInputRef = useRef<React.ComponentRef<typeof TextInput>>(null);

  const handleSave = () => {
    if (!title.trim()) {
      setError('Task title is required.');
      return;
    }
    setError('');
    addTask(title, notes, priority);
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Title *</Text>
        <TextInput
          value={title}
          onChangeText={(text) => { setTitle(text); if (error) setError(''); }}
          placeholder="Enter task title"
          placeholderTextColor="#9CA3AF"
          style={[styles.input, error ? styles.inputError : null]}
          returnKeyType="next"
          onSubmitEditing={() => notesInputRef.current?.focus()}
          autoFocus
        />
        {error ? <Text style={styles.errorText}>{error}</Text> : null}

        <Text style={styles.label}>Notes</Text>
        <TextInput
          ref={notesInputRef}
          value={notes}
          onChangeText={setNotes}
          placeholder="Optional details..."
          placeholderTextColor="#9CA3AF"
          style={[styles.input, styles.textArea]}
          multiline
          returnKeyType="done"
          onSubmitEditing={handleSave}
        />

        <Text style={styles.label}>Priority</Text>
        <View style={styles.priorityRow}>
          {PRIORITIES.map((item) => {
            const active = priority === item;
            return (
              <Pressable
                key={item}
                onPress={() => setPriority(item)}
                style={({ pressed }) => [
                  styles.priorityButton, active && styles.priorityButtonActive, pressed && styles.pressed,
                ]}
              >
                <Text style={[styles.priorityText, active && styles.priorityTextActive]}>{item}</Text>
              </Pressable>
            );
          })}
        </View>

        <View style={styles.actions}>
          <Pressable onPress={handleSave} style={({ pressed }) => [styles.saveButton, pressed && styles.pressed]}>
            <Text style={styles.saveButtonText}>Save Task</Text>
          </Pressable>
          <Pressable onPress={() => router.back()} style={({ pressed }) => [styles.cancelButton, pressed && styles.pressed]}>
            <Text style={styles.cancelButtonText}>Cancel</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  container: { padding: 16, gap: 10 },
  label: { fontSize: 14, fontWeight: '600', color: '#374151', marginTop: 6 },
  input: {
    minHeight: 48, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#D1D5DB',
    borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 16, color: '#111827',
  },
  inputError: { borderColor: '#DC2626' },
  errorText: { color: '#DC2626', fontSize: 13, fontWeight: '600' },
  textArea: { minHeight: 96, textAlignVertical: 'top' },
  priorityRow: { flexDirection: 'row', gap: 10 },
  priorityButton: {
    flex: 1, minHeight: 44, borderRadius: 10, borderWidth: 1, borderColor: '#D1D5DB',
    backgroundColor: '#FFFFFF', justifyContent: 'center', alignItems: 'center',
  },
  priorityButtonActive: { backgroundColor: '#EFF6FF', borderColor: '#2563EB' },
  priorityText: { fontSize: 14, fontWeight: '600', color: '#4B5563' },
  priorityTextActive: { color: '#2563EB' },
  actions: { marginTop: 20, gap: 10 },
  saveButton: {
    minHeight: 48, backgroundColor: '#2563EB', borderRadius: 12, justifyContent: 'center', alignItems: 'center',
  },
  saveButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  cancelButton: {
    minHeight: 48, backgroundColor: '#E5E7EB', borderRadius: 12, justifyContent: 'center', alignItems: 'center',
  },
  cancelButtonText: { color: '#374151', fontSize: 16, fontWeight: '600' },
  pressed: { opacity: 0.85 },
});
