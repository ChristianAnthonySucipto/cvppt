import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Dimensions, Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('screen');

const PowerMeter = ({ label, level }: { label: string, level: number }) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withTiming(level, { duration: 2000, easing: Easing.out(Easing.exp) });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    width: `${progress.value}%`,
  }));

  return (
    <View style={styles.meterContainer}>
      <View style={styles.labelRow}>
        <Text style={styles.skillLabel}>{label}</Text>
        <Text style={styles.skillPercent}>{level}%</Text>
      </View>
      <View style={styles.track}>
        <Animated.View style={[styles.bar, animatedStyle]}>
          <LinearGradient
            colors={['#1e293b', '#475569']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{ flex: 1 }}
          />
        </Animated.View>
      </View>
    </View>
  );
};

export default function ProfileScreen() {
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);
  const textOpacity = useSharedValue(0);
  const textScale = useSharedValue(0.9);

  useEffect(() => {

    textOpacity.value = withDelay(300, withTiming(1, { duration: 1200 }));
    textScale.value = withDelay(300, withTiming(1, { duration: 1200, easing: Easing.out(Easing.quad) }));
  }, []);


  const animatedHero = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ scale: textScale.value }],
  }));

  return (
    <View style={styles.container}>
      <View style={styles.videoWrapper}>
        <Image
          source={require('../../assets/images/sky_background.png')}
          style={{ width: width, height: height, position: 'absolute' }}
          resizeMode="cover"
        />
        <LinearGradient 
          colors={['rgba(255,255,255,0.4)', 'rgba(255,255,255,0.1)', 'rgba(255,255,255,0.4)']}
          style={{ width: width, height: height, position: 'absolute' }}
        />
      </View>

      <View style={styles.navbar}>
        <View style={styles.navLinks}>
          <TouchableOpacity onPress={() => router.push('/')}>
            <Text style={[styles.navLink, { fontWeight: '900', color: '#1e293b', marginLeft: 0 }]}>PROFIL</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/explore')}>
            <Text style={styles.navLink}>PENDIDIKAN</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => router.push('/projects')}>
            <Text style={styles.navLink}>PROJEK</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView 
        ref={scrollRef}
        contentContainerStyle={styles.scrollContent} 
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={[styles.heroContent, animatedHero]}>
          <View style={styles.photoContainer}>
            <Image source={require('../../assets/images/foto-sendiri.jpeg')} style={styles.profileImg} />
          </View>
          <Text style={styles.heroTitle}>Christian Anthony Sucipto</Text>
          <Text style={styles.heroSub}>
            Binus Malang B2028 | AI & Backend. Access the freedom to shape and create the brand of your dreams, turning your most ambitious visions into a vibrant reality.
          </Text>
        </Animated.View>


        <View style={styles.skillSection}>
          <Text style={styles.skillSectionTitle}>Skill Mastery</Text>
          <View style={styles.skillsCard}>
            <PowerMeter label="C Programming" level={82} />
            <PowerMeter label="Golang" level={85} />
            <PowerMeter label="Python" level={92} />
            <PowerMeter label="Laravel" level={88} />
            <PowerMeter label="PHP" level={85} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  videoWrapper: { position: 'absolute', width: width, height: height, zIndex: -1 },
  navbar: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingTop: 40, paddingBottom: 10, zIndex: 10 },
  navLinks: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: 'rgba(255,255,255,0.9)', 
    paddingVertical: 12, 
    paddingHorizontal: 20, 
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4
  },
  navLink: { marginLeft: 20, fontSize: 11, fontWeight: '700', color: '#64748b', letterSpacing: 1 },
  
  scrollContent: { paddingBottom: 100 },
  heroContent: { alignItems: 'center', paddingHorizontal: 40, marginTop: height * 0.08 },
  photoContainer: { width: 120, height: 120, borderRadius: 60, overflow: 'hidden', marginBottom: 10, borderWidth: 2, borderColor: '#fff', elevation: 10 },
  profileImg: { width: '100%', height: '100%' },
  heroTitle: { fontSize: 36, fontWeight: '300', color: '#1e293b', textAlign: 'center', letterSpacing: -0.5, lineHeight: 45, fontFamily: 'serif' },
  heroSub: { 
    fontSize: 14, 
    color: '#1e293b', 
    textAlign: 'center', 
    marginTop: 20, 
    lineHeight: 22, 
    maxWidth: 300, 
    fontWeight: '500',
    textShadowColor: 'rgba(255, 255, 255, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2
  },
  
  skillSection: { marginTop: 80, paddingHorizontal: 30 },
  skillSectionTitle: { fontSize: 24, fontWeight: '300', color: '#1e293b', textAlign: 'center', marginBottom: 30, fontFamily: 'serif' },
  skillsCard: { backgroundColor: 'rgba(255,255,255,0.85)', borderRadius: 20, padding: 30, borderWidth: 1, borderColor: 'rgba(255,255,255,0.5)', elevation: 5 },


  meterContainer: { marginBottom: 25 },
  labelRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  skillLabel: { fontWeight: '600', color: '#334155', fontSize: 13 },
  skillPercent: { color: '#1e293b', fontWeight: '800', fontSize: 13 },
  track: { height: 4, backgroundColor: 'rgba(0,0,0,0.05)', borderRadius: 2, overflow: 'hidden' },
  bar: { height: '100%', borderRadius: 2 }
});