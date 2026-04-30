import { GraduationCap } from 'lucide-react-native';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

const EduCard = ({ school, level, year }) => (
    <View style={styles.card}>
        <GraduationCap color="#3b82f6" size={24} />
        <View style={{ marginLeft: 15 }}>
            <Text style={styles.school}>{school}</Text>
            <Text style={styles.level}>{level}</Text>
            <Text style={styles.year}>{year}</Text>
        </View>
    </View>
);

export default function EducationScreen() {
    return (
        <ScrollView style={{ flex: 1, backgroundColor: '#fff', padding: 20 }}>
            <Text style={styles.title}>Riwayat Pendidikan</Text>
            <EduCard school="Binus University Malang" level="S1 Teknik Informatika" year="2024 - Sekarang" />
            <EduCard school="SMAK Santo Albertus Malang" level="SMA" year="2021 - 2024" />
            <EduCard school="SMPK Santa Maria 2 Malang" level="SMP" year="2018 - 2021" />
            <EduCard school="SDK Santa Maria 2 Malang" level="SD" year="2012 - 2018" />
            <EduCard school="Wonderbridge Malang" level="TK" year="2010 - 2012" />
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
    card: { flexDirection: 'row', padding: 15, backgroundColor: '#f1f5f9', borderRadius: 12, marginBottom: 12, alignItems: 'center' },
    school: { fontSize: 16, fontWeight: 'bold' },
    level: { color: '#64748b' },
    year: { fontSize: 12, color: '#94a3b8' }
});