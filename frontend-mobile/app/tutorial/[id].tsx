import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Image } from 'expo-image';
import { Colors } from '@/constants/theme';
import { tutorialAPI, getToken } from '@/services/api';

export default function TutorialDetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const [tutorial, setTutorial] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        (async () => {
            const token = await getToken();
            if (!token) {
                router.replace('/(tabs)/profile');
                return;
            }
            try {
                const { data } = await tutorialAPI.getById(id);
                setTutorial(data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        })();
    }, [id]);

    if (loading) return <View style={styles.center}><Text style={styles.muted}>Memuat tutorial...</Text></View>;
    if (!tutorial) return <View style={styles.center}><Text style={styles.muted}>Tutorial tidak ditemukan</Text></View>;

    return (
        <ScrollView style={styles.container}>
            <View style={styles.imageWrapper}>
                <Image source={{ uri: tutorial.thumbnail }} style={styles.image} contentFit="cover" />
                <View style={styles.playBtn}>
                    <View style={styles.playTriangle} />
                </View>
            </View>

            <View style={styles.body}>
                <View style={styles.badges}>
                    <Text style={styles.categoryBadge}>{tutorial.category}</Text>
                    <Text style={styles.metaText}>{tutorial.difficulty}</Text>
                    <Text style={styles.metaText}>⏱ {tutorial.duration}</Text>
                </View>

                <Text style={styles.title}>{tutorial.title}</Text>
                <Text style={styles.desc}>{tutorial.description}</Text>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>🔧 Alat & Bahan</Text>
                    {tutorial.materials.map((m: string, i: number) => (
                        <View key={i} style={styles.bulletRow}>
                            <View style={styles.bullet} />
                            <Text style={styles.bulletText}>{m}</Text>
                        </View>
                    ))}
                </View>

                <Text style={styles.stepsTitle}>Langkah Pengerjaan</Text>
                {tutorial.steps.map((s: any, i: number) => (
                    <View key={i} style={styles.stepItem}>
                        <View style={styles.stepNumber}>
                            <Text style={styles.stepNumberText}>{i + 1}</Text>
                        </View>
                        <View style={styles.stepContent}>
                            <Text style={styles.stepTitle}>{s.title}</Text>
                            <Text style={styles.stepDesc}>{s.description}</Text>
                        </View>
                    </View>
                ))}

                <View style={styles.safetyCard}>
                    <Text style={styles.cardTitle}>⚠️ Tips Keselamatan</Text>
                    {tutorial.safetyTips.map((t: string, i: number) => (
                        <View key={i} style={styles.bulletRow}>
                            <View style={styles.bullet} />
                            <Text style={styles.bulletText}>{t}</Text>
                        </View>
                    ))}
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
    muted: { color: Colors.textMuted },
    imageWrapper: { position: 'relative' },
    image: { width: '100%', height: 240 },
    playBtn: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: [{ translateX: -32 }, { translateY: -32 }],
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: 'rgba(0,0,0,0.6)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    playTriangle: {
        width: 0,
        height: 0,
        borderLeftWidth: 20,
        borderTopWidth: 12,
        borderBottomWidth: 12,
        borderLeftColor: '#fff',
        borderTopColor: 'transparent',
        borderBottomColor: 'transparent',
        marginLeft: 4,
    },
    body: { padding: 16 },
    badges: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 12 },
    categoryBadge: {
        backgroundColor: '#ffe8e8',
        color: Colors.primary,
        fontSize: 12,
        fontWeight: '700',
        paddingHorizontal: 10,
        paddingVertical: 3,
        borderRadius: 4,
        overflow: 'hidden',
    },
    metaText: { fontSize: 13, color: Colors.textMuted },
    title: { fontSize: 22, fontWeight: '800', color: Colors.textMain, marginBottom: 8 },
    desc: { fontSize: 14, color: Colors.textSecondary, lineHeight: 20, marginBottom: 20 },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 12,
        padding: 16,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    cardTitle: { fontSize: 16, fontWeight: '700', color: Colors.textMain, marginBottom: 12 },
    bulletRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 6 },
    bullet: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: Colors.primary,
        marginTop: 6,
        marginRight: 10,
    },
    bulletText: { fontSize: 14, color: Colors.textSecondary, flex: 1 },
    stepsTitle: { fontSize: 18, fontWeight: '700', color: Colors.textMain, marginBottom: 16 },
    stepItem: { flexDirection: 'row', marginBottom: 16 },
    stepNumber: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: Colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    stepNumberText: { color: '#fff', fontWeight: '700', fontSize: 14 },
    stepContent: { flex: 1 },
    stepTitle: { fontSize: 15, fontWeight: '700', color: Colors.textMain, marginBottom: 2 },
    stepDesc: { fontSize: 13, color: Colors.textSecondary, lineHeight: 19 },
    safetyCard: {
        backgroundColor: '#fff8e1',
        borderRadius: 12,
        padding: 16,
        marginTop: 8,
        marginBottom: 32,
        borderWidth: 1,
        borderColor: '#ffe082',
    },
});
