import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';

export default function NotesScreen() {
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState('');
  const [editingId, setEditingId] = useState(null);

  const addOrUpdateNote = () => {
    if (!currentNote.trim()) {
      Alert.alert('Error', 'Please enter a note');
      return;
    }

    if (editingId) {
      setNotes(notes.map(note => 
        note.id === editingId ? { ...note, text: currentNote } : note
      ));
      setEditingId(null);
    } else {
      setNotes([...notes, { id: Date.now().toString(), text: currentNote }]);
    }
    setCurrentNote('');
  };

  const deleteNote = (id) => {
    Alert.alert('Delete', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', onPress: () => setNotes(notes.filter(note => note.id !== id)) },
    ]);
  };

  const editNote = (note) => {
    setCurrentNote(note.text);
    setEditingId(note.id);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Quick Notes</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Write a note..."
          value={currentNote}
          onChangeText={setCurrentNote}
        />
        <TouchableOpacity style={styles.addButton} onPress={addOrUpdateNote}>
          <Icon name={editingId ? "create" : "add"} size={24} color="white" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.noteItem}>
            <Text style={styles.noteText}>{item.text}</Text>
            <View style={styles.noteActions}>
              <TouchableOpacity onPress={() => editNote(item)} style={styles.editButton}>
                <Icon name="pencil" size={20} color="#007AFF" />
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteNote(item.id)} style={styles.deleteButton}>
                <Icon name="trash" size={20} color="#FF3B30" />
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>No notes yet. Add one above!</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#333', textAlign: 'center' },
  inputContainer: { flexDirection: 'row', marginBottom: 20 },
  input: { flex: 1, backgroundColor: 'white', padding: 12, borderRadius: 8, borderWidth: 1, borderColor: '#ddd', fontSize: 16 },
  addButton: { backgroundColor: '#007AFF', padding: 12, borderRadius: 8, marginLeft: 10, justifyContent: 'center', alignItems: 'center', width: 50 },
  noteItem: { backgroundColor: 'white', padding: 15, borderRadius: 8, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderWidth: 1, borderColor: '#eee' },
  noteText: { flex: 1, fontSize: 16, color: '#333' },
  noteActions: { flexDirection: 'row' },
  editButton: { padding: 5, marginLeft: 10 },
  deleteButton: { padding: 5, marginLeft: 10 },
  emptyText: { textAlign: 'center', color: '#999', marginTop: 50, fontSize: 16 },
});