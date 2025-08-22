import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  Picker,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowLeft } from 'lucide-react-native';
import { InputBox } from '../components/InputBox';
import { NeonButton } from '../components/NeonButton';
import { addEntry, updateEntry } from '../services/firestore';
import { getCurrentUser } from '../services/auth';

interface AddEntryProps {
  navigation: any;
  route: any;
}

const categories = ['Romantic', 'Dosti', 'Motivation'];

export const AddEntry: React.FC<AddEntryProps> = ({ navigation, route }) => {
  const existingEntry = route.params?.entry;
  const isEditing = !!existingEntry;

  const [title, setTitle] = useState(existingEntry?.title || '');
  const [content, setContent] = useState(existingEntry?.content || '');
  const [category, setCategory] = useState(existingEntry?.category || 'Romantic');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a title for your entry');
      return;
    }

    if (!content.trim()) {
      Alert.alert('Error', 'Please write some content for your entry');
      return;
    }

    const user = getCurrentUser();
    if (!user) {
      Alert.alert('Error', 'Please log in to save entries');
      return;
    }

    setLoading(true);

    try {
      if (isEditing) {
        const { error } = await updateEntry(existingEntry.id!, {
          title: title.trim(),
          content: content.trim(),
          category,
        });

        if (error) {
          Alert.alert('Error', error);
        } else {
          Alert.alert('Success', 'Entry updated successfully!', [
            { text: 'OK', onPress: () => navigation.goBack() }
          ]);
        }
      } else {
        const { error } = await addEntry({
          title: title.trim(),
          content: content.trim(),
          category,
          userId: user.uid,
        });

        if (error) {
          Alert.alert('Error', error);
        } else {
          Alert.alert('Success', 'Entry saved successfully!', [
            { text: 'OK', onPress: () => navigation.goBack() }
          ]);
        }
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#0D0D0D', '#1A1A1A']} style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <ArrowLeft size={24} color="#8B5CF6" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {isEditing ? 'Edit Entry' : 'New Entry'}
        </Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <InputBox
          label="Title"
          value={title}
          onChangeText={setTitle}
          placeholder="What's on your mind?"
          style={styles.titleInput}
        />

        <View style={styles.categoryContainer}>
          <Text style={styles.categoryLabel}>Category</Text>
          <View style={styles.categoryButtons}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoryButton,
                  category === cat && styles.selectedCategoryButton
                ]}
                onPress={() => setCategory(cat)}
              >
                <Text
                  style={[
                    styles.categoryButtonText,
                    category === cat && styles.selectedCategoryButtonText
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <InputBox
          label="Content"
          value={content}
          onChangeText={setContent}
          placeholder="Write your thoughts here..."
          multiline
          numberOfLines={8}
          style={styles.contentInput}
          textAlignVertical="top"
        />

        <NeonButton
          title={loading ? 'Saving...' : (isEditing ? 'Update Entry' : 'Save Entry')}
          onPress={handleSave}
          disabled={loading}
          style={styles.saveButton}
        />
      </ScrollView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  titleInput: {
    fontSize: 18,
    fontWeight: '600',
  },
  categoryContainer: {
    marginBottom: 16,
  },
  categoryLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#CCCCCC',
    marginBottom: 8,
  },
  categoryButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: '#1A1A1A',
    borderWidth: 1,
    borderColor: '#333333',
  },
  selectedCategoryButton: {
    backgroundColor: '#8B5CF6',
    borderColor: '#8B5CF6',
  },
  categoryButtonText: {
    fontSize: 14,
    color: '#CCCCCC',
  },
  selectedCategoryButtonText: {
    color: '#FFFFFF',
  },
  contentInput: {
    minHeight: 200,
    textAlignVertical: 'top',
  },
  saveButton: {
    marginTop: 24,
    marginBottom: 40,
  },
});