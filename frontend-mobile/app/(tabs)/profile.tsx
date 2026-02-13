import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, ScrollView, Alert } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { authAPI, saveToken, saveUser, getUser, removeToken, removeUser } from '@/services/api';

export default function ProfileScreen() {
    const [user, setUser] = useState<any>(null);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        (async () => {
            const u = await getUser();
            if (u) setUser(u);
        })();
    }, []);

    const handleLogin = async () => {
        if (!email || !password) return;
        setError('');
        setLoading(true);
        try {
            const { data } = await authAPI.login({ email, password });
            await saveToken(data.token);
            await saveUser(data.user);
            setUser(data.user);
            setEmail('');
            setPassword('');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Login gagal');
        } finally {
            setLoading(false);
        }
    };

    const handleLogout = async () => {
        await removeToken();
        await removeUser();
        setUser(null);
    };

    if (user) {
        return (
            <View style={styles.container}>
                <View style={styles.profileCard}>
                    <View style={styles.avatar}>
                        <Text style={styles.avatarText}>{user.name?.charAt(0).toUpperCase()}</Text>
                    </View>
                    <Text style={styles.userName}>Halo, {user.name}</Text>
                    <Text style={styles.userEmail}>{user.email}</Text>
                    <Pressable style={styles.logoutBtn} onPress={handleLogout}>
                        <Text style={styles.logoutBtnText}>Keluar</Text>
                    </Pressable>
                </View>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.center}>
            <View style={styles.profileCard}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>👤</Text>
                </View>
                <Text style={styles.loginTitle}>Masuk ke GoDIY</Text>
                <Text style={styles.loginSubtitle}>Masuk untuk melihat tutorial lengkap.</Text>

                {error ? <Text style={styles.errorText}>{error}</Text> : null}

                <TextInput
                    style={styles.input}
                    placeholder="Email"
                    placeholderTextColor={Colors.textMuted}
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />
                <TextInput
                    style={styles.input}
                    placeholder="Kata Sandi"
                    placeholderTextColor={Colors.textMuted}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />
                <Pressable style={styles.loginBtn} onPress={handleLogin} disabled={loading}>
                    <Text style={styles.loginBtnText}>{loading ? 'Memproses...' : 'Masuk'}</Text>
                </Pressable>

                <Pressable onPress={() => router.push('/register')}>
                    <Text style={styles.registerLink}>Belum punya akun? <Text style={styles.registerLinkBold}>Daftar sekarang</Text></Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    center: { flexGrow: 1, justifyContent: 'center', padding: 24 },
    profileCard: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        padding: 28,
        alignItems: 'center',
        margin: 24,
        borderWidth: 1,
        borderColor: Colors.border,
    },
    avatar: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: Colors.heroBackground,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
    },
    avatarText: { fontSize: 28, fontWeight: '700', color: Colors.primary },
    userName: { fontSize: 20, fontWeight: '700', color: Colors.textMain, marginBottom: 4 },
    userEmail: { fontSize: 14, color: Colors.textMuted, marginBottom: 20 },
    logoutBtn: {
        borderWidth: 1,
        borderColor: Colors.border,
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 8,
    },
    logoutBtnText: { fontSize: 14, fontWeight: '600', color: Colors.textMain },
    loginTitle: { fontSize: 22, fontWeight: '800', color: Colors.textMain, marginBottom: 4 },
    loginSubtitle: { fontSize: 14, color: Colors.textMuted, marginBottom: 20, textAlign: 'center' },
    errorText: {
        backgroundColor: '#ffebee',
        color: Colors.error,
        padding: 10,
        borderRadius: 8,
        fontSize: 13,
        width: '100%',
        textAlign: 'center',
        marginBottom: 12,
    },
    input: {
        width: '100%',
        backgroundColor: Colors.background,
        borderWidth: 1,
        borderColor: Colors.border,
        borderRadius: 10,
        padding: 12,
        fontSize: 14,
        color: Colors.textMain,
        marginBottom: 12,
    },
    loginBtn: {
        width: '100%',
        backgroundColor: Colors.primary,
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 16,
    },
    loginBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
    registerLink: { fontSize: 13, color: Colors.textMuted },
    registerLinkBold: { color: Colors.primary, fontWeight: '600' },
});
