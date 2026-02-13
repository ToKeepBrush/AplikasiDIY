import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, TextInput } from 'react-native';
import { Colors } from '@/constants/theme';
import { tutorialAPI } from '@/services/api';
import TutorialCard from '@/components/TutorialCard';

const CATEGORIES = ['Semua', 'Kayu', 'Pipa', 'Listrik', 'Cat', 'Semen'];
const DIFFICULTIES = ['Semua', 'Easy', 'Medium', 'Hard'];
const DIFF_LABELS: Record<string, string> = { Semua: 'Semua', Easy: 'Mudah', Medium: 'Sedang', Hard: 'Sulit' };

export default function ExploreScreen() {
  const [tutorials, setTutorials] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua');
  const [difficulty, setDifficulty] = useState('Semua');

  useEffect(() => {
    (async () => {
      try {
        const { data } = await tutorialAPI.getAll();
        setTutorials(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    let result = tutorials;
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(t => t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
    }
    if (category !== 'Semua') result = result.filter(t => t.category === category);
    if (difficulty !== 'Semua') result = result.filter(t => t.difficulty === difficulty);
    return result;
  }, [tutorials, search, category, difficulty]);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Jelajahi Tutorial</Text>
        <Text style={styles.subtitle}>Temukan tutorial DIY sesuai kebutuhan Anda.</Text>
      </View>

      <View style={styles.searchBar}>
        <TextInput
          style={styles.searchInput}
          placeholder="Cari tutorial..."
          placeholderTextColor={Colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <View style={styles.filterSection}>
        <Text style={styles.filterLabel}>Kategori</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CATEGORIES.map(c => (
            <Pressable key={c} style={[styles.chip, category === c && styles.chipActive]} onPress={() => setCategory(c)}>
              <Text style={[styles.chipText, category === c && styles.chipTextActive]}>{c}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={styles.filterSection}>
        <Text style={styles.filterLabel}>Kesulitan</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {DIFFICULTIES.map(d => (
            <Pressable key={d} style={[styles.chip, difficulty === d && styles.chipActive]} onPress={() => setDifficulty(d)}>
              <Text style={[styles.chipText, difficulty === d && styles.chipTextActive]}>{DIFF_LABELS[d]}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={styles.results}>
        <Text style={styles.resultCount}>{filtered.length} tutorial ditemukan</Text>
        {loading ? (
          <Text style={styles.loadingText}>Memuat...</Text>
        ) : filtered.length > 0 ? (
          filtered.map(t => <TutorialCard key={t._id} tutorial={t} />)
        ) : (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>Tutorial tidak ditemukan</Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { padding: 16, paddingTop: 16 },
  title: { fontSize: 24, fontWeight: '800', color: Colors.textMain },
  subtitle: { fontSize: 14, color: Colors.textMuted, marginTop: 4 },
  searchBar: { paddingHorizontal: 16, marginBottom: 12 },
  searchInput: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    color: Colors.textMain,
  },
  filterSection: { paddingHorizontal: 16, marginBottom: 12 },
  filterLabel: { fontSize: 13, fontWeight: '600', color: Colors.textSecondary, marginBottom: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 8,
    backgroundColor: Colors.surface,
  },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText: { fontSize: 13, color: Colors.textMuted, fontWeight: '500' },
  chipTextActive: { color: '#fff' },
  results: { padding: 16, paddingTop: 8 },
  resultCount: { fontSize: 13, color: Colors.textMuted, marginBottom: 12 },
  loadingText: { textAlign: 'center', color: Colors.textMuted, marginTop: 24 },
  empty: { alignItems: 'center', marginTop: 40 },
  emptyText: { fontSize: 16, color: Colors.textMuted },
});
