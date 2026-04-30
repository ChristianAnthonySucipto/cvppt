import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ProjectScreen() {
    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff', padding: 20 }}>
            <Text style={styles.title}>Project Portfolio</Text>

            <View style={styles.card}>
                <View style={styles.imgPlaceholder}>
                    <Text style={{ color: '#94a3b8' }}>Preview Foto X-Ray</Text>
                </View>
                <View style={{ padding: 15 }}>
                    <Text style={styles.projTitle}>AI Pneumonia Detector</Text>
                    <Text style={styles.projDesc}>
                        Aplikasi pendeteksi penyakit pneumonia melalui pemindaian gambar X-Ray paru-paru menggunakan algoritma Deep Learning.
                    </Text>
                    <View style={styles.badge}><Text style={{ color: '#fff', fontSize: 12 }}>Machine Learning</Text></View>
                </View>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
    card: { backgroundColor: '#fff', borderRadius: 15, overflow: 'hidden', borderWidth: 1, borderColor: '#e2e8f0', marginBottom: 20 },
    imgPlaceholder: { height: 180, backgroundColor: '#f8fafc', justifyContent: 'center', alignItems: 'center' },
    projTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },
    projDesc: { color: '#64748b', marginTop: 5, lineHeight: 20 },
    badge: { backgroundColor: '#3b82f6', alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 20, marginTop: 10 }
});