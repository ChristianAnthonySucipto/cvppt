import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width, height } = Dimensions.get('screen');

export default function ProjectScreen() {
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

            <LinearGradient colors={['rgba(255,255,255,0.9)', 'rgba(255,255,255,0.7)']} style={styles.header}>
                <TouchableOpacity 
                    style={styles.backButton} 
                    onPress={() => router.push('/')}
                >
                    <Ionicons name="arrow-back" size={24} color="#1e293b" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>PROJEK</Text>
            </LinearGradient>

            <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 100 }}>
                <View style={styles.mainProjectCard}>
                    <View style={styles.imageHeader}>
                        <Image
                            source={require('../../assets/images/project-pneumonia.png')}
                            style={styles.projectImage}
                        />
                        <View style={styles.aiBadge}><Text style={styles.aiText}>AI ACTIVE</Text></View>
                    </View>

                    <View style={styles.projectBody}>
                        <Text style={styles.projectTitle}>AI Pneumonia Detector</Text>
                        <Text style={styles.projectDescription}>
                            Solusi cerdas berbasis Machine Learning untuk mendeteksi tanda-tanda Pneumonia pada hasil foto X-Ray paru-paru secara instan.
                        </Text>

                        <View style={styles.techStack}>
                            {['Python', 'PHP'].map((tech) => (
                                <View key={tech} style={styles.chip}><Text style={styles.chipText}>{tech}</Text></View>
                            ))}
                        </View>
                    </View>
                </View>

                {/* Projek Kedua */}
                <View style={[styles.mainProjectCard, { marginTop: 30 }]}>
                    <View style={styles.imageHeader}>
                        <Image
                            source={require('../../assets/images/urban-farming.png')}
                            style={styles.projectImage}
                        />
                        <View style={styles.aiBadge}><Text style={styles.aiText}>AI ACTIVE</Text></View>
                    </View>

                    <View style={styles.projectBody}>
                        <Text style={styles.projectTitle}>AI Urban Farming</Text>
                        <Text style={styles.projectDescription}>
                            Sistem AI yang dapat merekomendasikan jenis tanaman yang cocok ditanam sesuai faktor lingkungan (suhu, cahaya, kelembaban) dan jadwal perawatan cerdas.
                        </Text>

                        <View style={styles.techStack}>
                            {['Python', 'Laravel', 'Golang'].map((tech) => (
                                <View key={tech} style={styles.chip}><Text style={styles.chipText}>{tech}</Text></View>
                            ))}
                        </View>
                    </View>
                </View>

                {/* Projek Ketiga */}
                <View style={[styles.mainProjectCard, { marginTop: 30 }]}>
                    <View style={styles.imageHeader}>
                        <Image
                            source={require('../../assets/images/car-vehicle.jpeg')}
                            style={styles.projectImage}
                        />
                    </View>

                    <View style={styles.projectBody}>
                        <Text style={styles.projectTitle}>Car and Vehicle</Text>
                        <Text style={styles.projectDescription}>
                            Sistem sederhana untuk mendata penjualan produk terkait mobil maupun kendaraan.
                        </Text>

                        <View style={styles.techStack}>
                            {['C Programming'].map((tech) => (
                                <View key={tech} style={styles.chip}><Text style={styles.chipText}>{tech}</Text></View>
                            ))}
                        </View>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    backgroundWrapper: { position: 'absolute', width: width, height: height, zIndex: -1 },
    header: { 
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
    mainProjectCard: { backgroundColor: 'rgba(255,255,255,0.95)', borderRadius: 35, overflow: 'hidden', elevation: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 15, width: '75%', alignSelf: 'center' },
    imageHeader: { height: 120, backgroundColor: '#fff', justifyContent: 'center', alignItems: 'center' },
    projectImage: { width: '100%', height: '100%', resizeMode: 'contain' },
    aiBadge: { position: 'absolute', top: 20, right: 20, backgroundColor: '#ef4444', paddingHorizontal: 12, paddingVertical: 4, borderRadius: 10 },
    aiText: { color: '#fff', fontSize: 10, fontWeight: 'bold' },
    projectBody: { padding: 25 },
    projectTitle: { fontSize: 22, fontWeight: '800', color: '#1e293b' },
    projectDescription: { fontSize: 14, color: '#475569', marginTop: 10, lineHeight: 22 },
    techStack: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 20 },
    chip: { backgroundColor: 'rgba(241,245,249,0.8)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 15, marginRight: 8, marginBottom: 8, borderWidth: 1, borderColor: '#e2e8f0' },
    chipText: { fontSize: 11, color: '#0284c7', fontWeight: 'bold' }
});