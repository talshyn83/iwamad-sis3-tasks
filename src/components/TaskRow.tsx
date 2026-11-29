import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import ReanimatedSwipeable from 'react-native-gesture-handler/ReanimatedSwipeable';
import Animated, { FadeInDown, FadeOutLeft, LinearTransition } from 'react-native-reanimated';
import { Task } from '../types/task';

interface TaskRowProps {
  task: Task;
  onPress: () => void;
  onDelete: () => void;
}

export function TaskRow({ task, onPress, onDelete }: TaskRowProps) {
  const renderRightActions = () => (
    <Pressable
      onPress={onDelete}
      style={({ pressed }) => [styles.deleteAction, pressed && styles.deleteActionPressed]}
    >
      <Text style={styles.deleteActionText}>Delete</Text>
    </Pressable>
  );

  const badgeColor =
    task.priority === 'High' ? '#FEE2E2' : task.priority === 'Medium' ? '#FEF3C7' : '#DCFCE7';
  const badgeTextColor =
    task.priority === 'High' ? '#B91C1C' : task.priority === 'Medium' ? '#B45309' : '#15803D';

  return (
    <Animated.View
      entering={FadeInDown.duration(250)}
      exiting={FadeOutLeft.duration(200)}
      layout={LinearTransition.springify()}
      style={styles.wrapper}
    >
      <ReanimatedSwipeable
        friction={2}
        rightThreshold={40}
        renderRightActions={renderRightActions}
        onSwipeableOpen={(direction) => {
          if (direction === 'left') onDelete();
        }}
      >
        <Pressable
          onPress={onPress}
          onLongPress={onDelete}
          style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
        >
          <View style={styles.rowContent}>
            <Text style={styles.title} numberOfLines={1}>{task.title}</Text>
            {task.notes ? <Text style={styles.notes} numberOfLines={1}>{task.notes}</Text> : null}
          </View>
          <View style={[styles.badge, { backgroundColor: badgeColor }]}>
            <Text style={[styles.badgeText, { color: badgeTextColor }]}>{task.priority}</Text>
          </View>
        </Pressable>
      </ReanimatedSwipeable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 10, borderRadius: 12, overflow: 'hidden' },
  row: {
    minHeight: 64, backgroundColor: '#FFFFFF', paddingHorizontal: 16, paddingVertical: 12,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 12,
  },
  rowPressed: { backgroundColor: '#F3F4F6', opacity: 0.9 },
  rowContent: { flex: 1, marginRight: 12 },
  title: { fontSize: 16, fontWeight: '600', color: '#111827' },
  notes: { fontSize: 13, color: '#6B7280', marginTop: 4 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  badgeText: { fontSize: 12, fontWeight: '600' },
  deleteAction: {
    backgroundColor: '#DC2626', justifyContent: 'center', alignItems: 'center',
    width: 88, minHeight: 64, borderRadius: 12, marginLeft: 8,
  },
  deleteActionPressed: { backgroundColor: '#B91C1C' },
  deleteActionText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
});
