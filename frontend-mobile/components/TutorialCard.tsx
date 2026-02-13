import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';

type Tutorial = {
    _id: string;
    title: string;
    category: string;
    difficulty: string;
    duration: string;
    thumbnail: string;
};

const getDifficultyColor = (level: string) => {
    switch (level) {
        case 'Easy': return { bg: '#e8f5e9', text: Colors.success };
        case 'Medium': return { bg: '#fff3e0', text: Colors.warning };
        case 'Hard': return { bg: '#ffebee', text: Colors.error };
        default: return { bg: '#fff3e0', text: Colors.warning };
    }
};

export default function TutorialCard({ tutorial }: { tutorial: Tutorial }) {
    const diff = getDifficultyColor(tutorial.difficulty);

    return (
        <Pressable
            style={styles.card}
            onPress={() => router.push(`/tutorial/${tutorial._id}`)}
        >
            <Image source={{ uri: tutorial.thumbnail }} style={styles.image} contentFit="cover" />
            <View style={styles.content}>
                <View style={styles.meta}>
                    <Text style={styles.category}>{tutorial.category}</Text>
                    <Text style={[styles.badge, { backgroundColor: diff.bg, color: diff.text }]}>
                        {tutorial.difficulty}
                    </Text>
                </View>
                <Text style={styles.title} numberOfLines={2}>{tutorial.title}</Text>
                <Text style={styles.duration}>⏱ {tutorial.duration}</Text>
            </View>
        </Pressable>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 12,
        overflow: 'hidden',
        marginBottom: 16,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    image: {
        width: '100%',
        height: 160,
    },
    content: {
        padding: 12,
    },
    meta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    category: {
        fontSize: 12,
        color: Colors.textMuted,
        fontWeight: '600',
    },
    badge: {
        fontSize: 11,
        fontWeight: '700',
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 4,
        overflow: 'hidden',
        textTransform: 'uppercase',
    },
    title: {
        fontSize: 15,
        fontWeight: '700',
        color: Colors.textMain,
        marginBottom: 4,
    },
    duration: {
        fontSize: 12,
        color: Colors.textMuted,
    },
});
