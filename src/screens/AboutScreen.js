import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Link, TouchableOpacity, Image } from 'react-native';
import { Colors } from '../theme/colors';
import { Card } from '../components/Card';
import { Github, Globe, Mail, Youtube, Instagram, MessageSquare } from 'lucide-react-native';

const AboutScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.header}>
          <Text style={styles.title}>About GenMentor</Text>
          <Text style={styles.version}>Version 1.0.0 (Pro)</Text>
        </View>

        <Card style={styles.aboutCard} padding={24}>
           <Text style={styles.cardTitle}>Our Mission</Text>
           <Text style={styles.cardDesc}>
             YouTuberPro GenMentor is your creative partner in conquering YouTube. We combine expert guidance with the power of Generative AI to help you scale your channel and reach your first 1M subscribers.
           </Text>
        </Card>

        <Text style={styles.sectionTitle}>Connect with Us</Text>
        <View style={styles.socialGrid}>
          {[
            { icon: <Youtube color={Colors.durantaYellow} size={22} />, label: 'YouTube' },
            { icon: <Instagram color={Colors.lightViolet} size={22} />, label: 'Instagram' },
            { icon: <MessageSquare color="#5865F2" size={22} />, label: 'Discord' },
            { icon: <Mail color="#F87171" size={22} />, label: 'Support' }
          ].map((item, index) => (
            <TouchableOpacity key={index} style={styles.socialItem}>
              <View style={styles.socialIconBg}>
                {item.icon}
              </View>
              <Text style={styles.socialLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Card style={styles.devCard} padding={20}>
           <View style={styles.devHeader}>
             <Text style={styles.devLabel}>Developed By</Text>
             <Text style={styles.devName}>Your Dual Expert AI</Text>
           </View>
           <Text style={styles.devText}>
             Building the future of content creator tools, one byte at a time.
           </Text>
        </Card>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 30,
    marginTop: 10,
    alignItems: 'center',
    textAlign: 'center',
  },
  title: {
    color: Colors.text,
    fontSize: 28,
    fontWeight: '800',
  },
  version: {
    color: Colors.durantaYellow,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 4,
    textTransform: 'uppercase',
  },
  aboutCard: {
    marginBottom: 30,
  },
  cardTitle: {
    color: Colors.durantaYellow,
    fontSize: 18,
    fontWeight: '800',
    marginBottom: 12,
  },
  cardDesc: {
    color: Colors.text,
    fontSize: 15,
    lineHeight: 24,
    opacity: 0.8,
  },
  sectionTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 20,
  },
  socialGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  socialItem: {
    alignItems: 'center',
    gap: 8,
  },
  socialIconBg: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  socialLabel: {
    color: Colors.textMuted,
    fontSize: 11,
    fontWeight: '600',
  },
  devCard: {
    backgroundColor: 'rgba(211, 221, 231, 0.05)',
  },
  devHeader: {
    marginBottom: 8,
  },
  devLabel: {
    color: Colors.textMuted,
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  devName: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '800',
  },
  devText: {
    color: Colors.textMuted,
    fontSize: 13,
    lineHeight: 18,
  }
});

export default AboutScreen;
