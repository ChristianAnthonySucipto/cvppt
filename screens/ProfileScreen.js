import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

const PowerMeter = ({ label, level }) => (
    <View style={styles.meterContainer}>
        <View style={styles.labelRow}>
            <Text style={styles.skillLabel}>{label}</Text>
            <Text style={styles.skillPercent}>{level}%</Text>
        </View>
        <View style={styles.track}>
            <View style={[styles.bar, { width: `${level}%` }]} />
        </View>
    </View>
);

export default function ProfileScreen() {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                {/* Nanti ganti 'foto.png' dengan nama file foto transparanmu di folder assets */}
                <View style={styles.photoContainer}>
                    <Image
                        source={require('../assets/adaptive-icon.png')}
                        style={styles.profileImg}
                    />
                </View>
                <Text style={styles.name}>Christian Anthony Sucipto</Text>
                <Text style={styles.sub}>Binus Malang B2028 | IT Student</Text>
            </View>

            <View style={styles.section}>
                <Text style={styles.sectionTitle}>Technical Power Meter</Text>
                <PowerMeter label="C & Golang" level={85} />
                <PowerMeter label="Python & AI" level={90} />
                <PowerMeter label="Laravel & PHP" level={88} />
                <PowerMeter label="Web (HTML/CSS/JS)" level={95} />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#ffffff' },
    header: { alignItems: 'center', paddingVertical: 40, backgroundColor: '#f8fafc' },
    photoContainer: { width: 140, height: 140, borderRadius: 70, backgroundColor: '#fff', elevation: 5, justifyContent: 'center', alignItems: 'center', marginBottom: 15 },
    profileImg: { width: 120, height: 120, borderRadius: 60 },
    name: { fontSize: 22, fontWeight: 'bold', color: '#1e293b' },
    sub: { fontSize: 14, color: '#64748b', marginTop: 4 },
    section: { padding: 20 },
    sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, color: '#0f172a' },
    meterContainer: { marginBottom: 18 },
    labelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
    skillLabel: { fontWeight: '600', color: '#334155' },
    track: { height: 12, backgroundColor: '#e2e8f0', borderRadius: 6 },
    bar: { height: '100%', backgroundColor: '#3b82f6', borderRadius: 6 }
});