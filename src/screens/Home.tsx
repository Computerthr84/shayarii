import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useFonts, DancingScript_700Bold } from '@expo-google-fonts/dancing-script';
import { LinearGradient } from 'expo-linear-gradient';
import { Settings } from 'lucide-react-native';
import { EntryCard } from '../components/EntryCard';
import { CategoryTabs } from '../components/CategoryTabs';
import { getUserEntries, DiaryEntry } from '../services/firestore';
import { getCurrentUser, logOut } from '../services/auth';

interface HomeProps {
  navigation: any;
}

const categories = ['All', 'Romantic', 'Dosti', 'Motivation'];

export const Home: React.FC<HomeProps> = ({ navigation }) => {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [filteredEntries, setFilteredEntries] = useState<DiaryEntry[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  const [fontsLoaded] = useFonts({
    DancingScript_700Bold,
  });

  useEffect(() => {
    loadEntries();
  }, [selectedCategory]);

  useEffect(() => {
    filterEntries();
  }, [entries, searchQuery]);

  const loadEntries = async () => {
    const user = getCurrentUser();
    if (!user) return;

    setLoading(true);
    const { entries: userEntries, error } = await getUserEntries(user.uid, selectedCategory);
    setLoading(false);

    if (error) {
      Alert.alert('Error', error);
    } else {
      setEntries(userEntries);
    }
  };

  const filterEntries = () => {
    let filtered = entries;
    
    if (searchQuery) {
      filtered = entries.filter(entry =>
        entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        entry.content.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    setFilteredEntries(filtered);
  };

  const handleSettings = () => {
    Alert.alert(
      'Settings',
      'What would you like to do?',
      [
        { text: 'Logout', onPress: handleLogout, style: 'destructive' },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleLogout = async () => {
    const { error } = await logOut();
    if (error) {
      Alert.alert('Error', error);
    } else {
      navigation.replace('Login');
    }
  };

  const renderEntry = ({ item }: { item: DiaryEntry }) => (
    <EntryCard
      entry={item}
      onPress={() => navigation.navigate('ViewEntry', { entry: item })}
    />
  );

  if (!fontsLoaded) {
    return null;
  }

  return (
    <LinearGradient colors={['#0D0D0D', '#1A1A1A']} style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.title, { fontFamily: 'DancingScript_700Bold' }]}>
          Ranu
        </Text>
        <TouchableOpacity onPress={handleSettings} style={styles.settingsButton}>
          <Settings size={24} color="#8B5CF6" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Search your diary..."
          placeholderTextColor="#666666"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      <CategoryTabs
        categories={categories}
        selectedCategory={selectedCategory}
        onCategorySelect={setSelectedCategory}
      />

      <FlatList
        data={filteredEntries}
        renderItem={renderEntry}
        keyExtractor={(item) => item.id!}
        style={styles.list}
        showsVerticalScrollIndicator={false}
        refreshing={loading}
        onRefresh={loadEntries}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No entries found</Text>
            <Text style={styles.emptySubtext}>
              {selectedCategory === 'All' 
                ? "Start writing your first diary entry!" 
                : `No entries in ${selectedCategory} category`}
            </Text>
          </View>
        }
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddEntry')}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={['#8B5CF6', '#A855F7']}
          style={styles.fabGradient}
        >
          <Text style={styles.fabText}>+</Text>
        </LinearGradient>
      </TouchableOpacity>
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
  title: {
    fontSize: 32,
    color: '#8B5CF6',
  },
  settingsButton: {
    padding: 8,
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 8,
  },
  searchInput: {
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#333333',
  },
  list: {
    flex: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#CCCCCC',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#888888',
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    elevation: 8,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
  },
  fabGradient: {
    width: '100%',
    height: '100%',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fabText: {
    fontSize: 28,
    fontWeight: '300',
    color: '#FFFFFF',
  },
});