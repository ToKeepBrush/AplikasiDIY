import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Colors } from '@/constants/theme';
import { tutorialAPI } from '@/services/api';
import TutorialCard from '@/components/TutorialCard';

const CATEGORIES = ['All', 'Kayu', 'Listrik', 'Cat', 'Pipa', 'Semen'];

export default function HomeScreen() {
  const [tutorials, setTutorials] = useState<any[]>([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetch = async () => {
      try {
        const params = filter !== 'All' ? { category: filter } : {};
        const { data } = await tutorialAPI.getAll(params);
        setTutorials(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [filter]);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.hero}>
        <Text style={styles.heroTitle}>Bangun Keahlian,{'\n'}Bangun Masa Depan</Text>
        <Text style={styles.heroSubtitle}>
          Platform belajar tukang & kerajinan tangan khusus untuk anggota Karang Taruna.
        </Text>
        <Pressable style={styles.heroBtn}>
          <Text style={styles.heroBtnText}>Mulai Belajar</Text>
        </Pressable>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tutorial Terbaru</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.chips}>
          {CATEGORIES.map((cat) => (
            <Pressable
              key={cat}
              style={[styles.chip, filter === cat && styles.chipActive]}
              onPress={() => setFilter(cat)}
            >
              <Text style={[styles.chipText, filter === cat && styles.chipTextActive]}>{cat}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {loading ? (
          <Text style={styles.loadingText}>Memuat tutorial...</Text>
        ) : (
          <View style={styles.grid}>
            {tutorials.map((t) => (
              <TutorialCard key={t._id} tutorial={t} />
            ))}
          </View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  hero: {
    backgroundColor: Colors.heroBackground,
    padding: 32,
    paddingTop: 48,
    alignItems: 'center',
  },
  heroTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textMain,
    textAlign: 'center',
    marginBottom: 12,
  },
  heroSubtitle: {
    fontSize: 14,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 20,
  },
  heroBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  heroBtnText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  section: { padding: 16, paddingTop: 24 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: Colors.textMain, marginBottom: 12 },
  chips: { marginBottom: 16 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    marginRight: 8,
    backgroundColor: Colors.surface,
  },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText: { fontSize: 13, color: Colors.textMuted, fontWeight: '500' },
  chipTextActive: { color: '#fff' },
  grid: { gap: 0 },
  loadingText: { textAlign: 'center', color: Colors.textMuted, marginTop: 24 },
});
