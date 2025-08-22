import { firestore } from '../config/firebase';
import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDocs, 
  getDoc,
  query, 
  where, 
  orderBy,
  serverTimestamp,
  Timestamp 
} from 'firebase/firestore';

export interface DiaryEntry {
  id?: string;
  title: string;
  content: string;
  category: string;
  userId: string;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

const ENTRIES_COLLECTION = 'diary_entries';

export const addEntry = async (entry: Omit<DiaryEntry, 'id' | 'createdAt' | 'updatedAt'>) => {
  try {
    const docRef = await addDoc(collection(firestore, ENTRIES_COLLECTION), {
      ...entry,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { id: docRef.id, error: null };
  } catch (error: any) {
    return { id: null, error: error.message };
  }
};

export const updateEntry = async (id: string, updates: Partial<DiaryEntry>) => {
  try {
    const docRef = doc(firestore, ENTRIES_COLLECTION, id);
    await updateDoc(docRef, {
      ...updates,
      updatedAt: serverTimestamp(),
    });
    return { error: null };
  } catch (error: any) {
    return { error: error.message };
  }
};

export const deleteEntry = async (id: string) => {
  try {
    await deleteDoc(doc(firestore, ENTRIES_COLLECTION, id));
    return { error: null };
  } catch (error: any) {
    return { error: error.message };
  }
};

export const getUserEntries = async (userId: string, category?: string) => {
  try {
    let q = query(
      collection(firestore, ENTRIES_COLLECTION),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );

    if (category && category !== 'All') {
      q = query(
        collection(firestore, ENTRIES_COLLECTION),
        where('userId', '==', userId),
        where('category', '==', category),
        orderBy('createdAt', 'desc')
      );
    }

    const querySnapshot = await getDocs(q);
    const entries: DiaryEntry[] = [];
    
    querySnapshot.forEach((doc) => {
      entries.push({ id: doc.id, ...doc.data() } as DiaryEntry);
    });

    return { entries, error: null };
  } catch (error: any) {
    return { entries: [], error: error.message };
  }
};

export const getEntry = async (id: string) => {
  try {
    const docRef = doc(firestore, ENTRIES_COLLECTION, id);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { entry: { id: docSnap.id, ...docSnap.data() } as DiaryEntry, error: null };
    } else {
      return { entry: null, error: 'Entry not found' };
    }
  } catch (error: any) {
    return { entry: null, error: error.message };
  }
};