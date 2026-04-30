import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('screen');

const EduCard = ({ school, year, level, isLast }: { school: string, year: string, level: string, isLast?: boolean }) => (
  <View style={styles.timelineRow}>
    <View style={styles.timelineLeft}>
      <View style={styles.dot}>
        <Text style={{ fontSize: 12 }}>🎓</Text>
      </View>
      {!isLast && <View style={styles.line} />}
    </View>
    
    <View style={styles.floatingCard}>
      <LinearGradient colors={['rgba(255,255,255,0.95)', 'rgba(240,249,255,0.9)']} style={styles.cardGradient}>
        <View style={styles.info}>
          <Text style={styles.schoolName}>{school}</Text>
          <Text style={styles.levelName}>{level}</Text>
          <View style={styles.yearBadge}>
            <Text style={styles.yearText}>{year}</Text>
          </View>
        </View>
      </LinearGradient>
    </View>
  </View>
);

export default function EducationScreen() {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <View style={styles.backgroundWrapper}>
        <Image
          source={require('../../assets/images/sky_background.png')}
          style={{ width: width, height: height, position: 'absolute' }}
          resizeMode="cover"
        />
        <LinearGradient 
          colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)', 'rgba(255,255,255,0.3)']}
          style={{ width: width, height: height, position: 'absolute' }}
        />
      </View>

      <LinearGradient colors={['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.7)']} style={styles.topHeader}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => router.push('/')}
        >
          <Ionicons name="arrow-back" size={24} color="#1e293b" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>PENDIDIKAN</Text>
      </LinearGradient>

      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 100 }}>
        <EduCard school="Binus University Malang" level="S1 Teknik Informatika" year="2024 - Sekarang" />
        <EduCard school="SMAK Santo Albertus Malang" level="Sekolah Menengah Atas" year="2021 - 2024" />
        <EduCard school="SMPK Santa Maria 2 Malang" level="Sekolah Menengah Pertama" year="2018 - 2021" />
        <EduCard school="SDK Santa Maria 2 Malang" level="Sekolah Dasar" year="2012 - 2018" />
        <EduCard school="Wonderbridge Malang" level="Taman Kanak-Kanak" year="2010 - 2012" isLast />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  backgroundWrapper: { position: 'absolute', width: width, height: height, zIndex: -1 },
  topHeader: { 
    paddingTop: 60, 
    paddingBottom: 30, 
    alignItems: 'center', 
    borderBottomLeftRadius: 30, 
    borderBottomRightRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    flexDirection: 'row',
    justifyContent: 'center'
  },
  backButton: {
    position: 'absolute',
    left: 20,
    top: 60,
    padding: 10,
    zIndex: 20,
  },
  headerTitle: { color: '#1e293b', fontSize: 22, fontWeight: '900', letterSpacing: 2 },
  timelineRow: { flexDirection: 'row' },
  timelineLeft: { alignItems: 'center', width: 40, marginRight: 10 },
  dot: { width: 30, height: 30, borderRadius: 15, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center', elevation: 5, zIndex: 1, shadowColor: '#0284c7', shadowOpacity: 0.3, shadowRadius: 5 },
  line: { position: 'absolute', top: 30, bottom: -20, width: 3, backgroundColor: '#fff', borderRadius: 2, opacity: 0.8 },
  floatingCard: { flex: 1, marginBottom: 20, elevation: 8, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10, borderRadius: 25 },
  cardGradient: { flexDirection: 'row', padding: 20, borderRadius: 25, alignItems: 'center' },
  info: { flex: 1 },
  schoolName: { fontSize: 16, fontWeight: '800', color: '#1e293b' },
  levelName: { fontSize: 14, color: '#475569', marginTop: 2 },
  yearBadge: { alignSelf: 'flex-start', backgroundColor: '#1e293b', paddingHorizontal: 10, paddingVertical: 3, borderRadius: 12, marginTop: 8 },
  yearText: { color: '#fff', fontSize: 11, fontWeight: 'bold' }
});
