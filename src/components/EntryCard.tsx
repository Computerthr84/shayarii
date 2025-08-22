import React from 'react';
import { 
  TouchableOpacity, 
  Text, 
  View, 
  StyleSheet 
} from 'react-native';
import { DiaryEntry } from '../services/firestore';

interface EntryCardProps {
  entry: DiaryEntry;
  onPress: () => void;
}

export const EntryCard: React.FC<EntryCardProps> = ({ entry, onPress }) => {
  const formatDate = (timestamp: any) => {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const getPreview = (content: string) => {
    return content.length > 100 ? content.substring(0, 100) + '...' : content;
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Romantic': return '#FF6B9D';
      case 'Dosti': return '#4ECDC4';
      case 'Motivation': return '#FFD93D';
      default: return '#8B5CF6';
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.header}>
        <Text style={styles.title} numberOfLines={1}>
          {entry.title || 'Untitled'}
        </Text>
        <View style={[styles.categoryBadge, { backgroundColor: getCategoryColor(entry.category) }]}>
          <Text style={styles.categoryText}>{entry.category}</Text>
        </View>
      </View>
      <Text style={styles.preview} numberOfLines={3}>
        {getPreview(entry.content)}
      </Text>
      <Text style={styles.date}>
        {formatDate(entry.createdAt)}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1A1A1A',
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    elevation: 4,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    flex: 1,
    marginRight: 12,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#000000',
  },
  preview: {
    fontSize: 14,
    color: '#CCCCCC',
    lineHeight: 20,
    marginBottom: 12,
  },
  date: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'right',
  },
});