import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { authAPI } from '@/services/api';

export default function RegisterScreen() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (password !== confirmPassword) {
            setError('Kata sandi tidak cocok!');
            setSuccess('');
            return;
        }
        setError('');
        setSuccess('');
        setLoading(true);
        try {
            await authAPI.register({ name, email, password });
            setSuccess('Registrasi berhasil! Silakan masuk melalui halaman Login.');
            setName('');
            setEmail('');
            setPassword('');
            setConfirmPassword('');
        } catch (err: any) {
            setError(err.response?.data?.message || 'Registrasi gagal');
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.center}>
            <View style={styles.card}>
                <Text style={styles.title}>Daftar di GoDIY</Text>
                <Text style={styles.subtitle}>Buat akun baru dan mulai belajar keahlian baru.</Text>

                {error ? <Text style={styles.errorText}>{error}</Text> : null}
                {success ? <Text style={styles.successText}>{success}</Text> : null}

                <TextInput
                    style={styles.input}
                    placeholder="Nama Lengkap"
                    placeholderTextColor={Colors.textMuted}
                    value={name}
                    onChangeText={setName}
                />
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
                    placeholder="Kata Sandi (min. 8 karakter)"
                    placeholderTextColor={Colors.textMuted}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />
                <TextInput
                    style={styles.input}
                    placeholder="Konfirmasi Kata Sandi"
                    placeholderTextColor={Colors.textMuted}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                />

                <Pressable style={styles.registerBtn} onPress={handleRegister} disabled={loading}>
                    <Text style={styles.registerBtnText}>{loading ? 'Mendaftar...' : 'Daftar'}</Text>
                </Pressable>

                <Pressable onPress={() => router.back()}>
                    <Text style={styles.loginLink}>Sudah punya akun? <Text style={styles.loginLinkBold}>Masuk di sini</Text></Text>
                </Pressable>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    center: { flexGrow: 1, justifyContent: 'center', padding: 24 },
    card: {
        backgroundColor: Colors.surface,
        borderRadius: 16,
        padding: 28,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: Colors.border,
    },
    title: { fontSize: 22, fontWeight: '800', color: Colors.textMain, marginBottom: 4 },
    subtitle: { fontSize: 14, color: Colors.textMuted, marginBottom: 20, textAlign: 'center' },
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
    successText: {
        backgroundColor: '#e8f5e9',
        color: Colors.success,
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
    registerBtn: {
        width: '100%',
        backgroundColor: Colors.primary,
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: 'center',
        marginBottom: 16,
    },
    registerBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
    loginLink: { fontSize: 13, color: Colors.textMuted },
    loginLinkBold: { color: Colors.primary, fontWeight: '600' },
});
