import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, StatusBar, Image } from 'react-native';
import { Colors } from '../theme/colors';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { LayoutDashboard, TrendingUp, Sparkles, Youtube } from 'lucide-react-native';

const HomeScreen = () => {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcomeText}>Hello Creator,</Text>
            <Text style={styles.brandTitle}>GenMentor Pro</Text>
          </View>
          <View style={styles.avatarPlaceholder}>
             <Sparkles color={Colors.durantaYellow} size={24} />
          </View>
        </View>

        {/* Daily Tip Card */}
        <Card style={styles.heroCard} padding={24}>
           <View style={styles.badge}>
             <Text style={styles.badgeText}>Daily Growth Tip</Text>
           </View>
           <Text style={styles.heroTitle}>The 5-Second Rule for Hooking Viewers</Text>
           <Text style={styles.heroDesc}>
             Did you know that 40% of viewers drop off in the first 5 seconds? Use a "Micro-Hook" to keep them watching...
           </Text>
           <PrimaryButton 
             title="Read Strategy" 
             onPress={() => {}} 
             style={styles.heroBtn}
           />
        </Card>

        {/* Stats Grid */}
        <Text style={styles.sectionTitle}>Channel Performance</Text>
        <View style={styles.statsGrid}>
          <Card style={styles.statCard} padding={16}>
             <Youtube color={Colors.durantaYellow} size={20} />
             <Text style={styles.statValue}>12.4K</Text>
             <Text style={styles.statLabel}>Subscribers</Text>
          </Card>
          <Card style={styles.statCard} padding={16}>
             <TrendingUp color={Colors.lightViolet} size={20} />
             <Text style={styles.statValue}>+24%</Text>
             <Text style={styles.statLabel}>Watch Time</Text>
          </Card>
        </View>

        {/* Quick Tools */}
        <Text style={styles.sectionTitle}>Quick Tools</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.toolsRow}>
           {['Hashtag Gen', 'Script Writer', 'Title Optimizer', 'Thumbnails'].map((tool, index) => (
             <Card key={index} style={styles.toolCard} padding={16}>
               <Text style={styles.toolName}>{tool}</Text>
             </Card>
           ))}
        </ScrollView>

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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
    marginTop: 10,
  },
  welcomeText: {
    color: Colors.textMuted,
    fontSize: 16,
    fontWeight: '500',
  },
  brandTitle: {
    color: Colors.durantaYellow,
    fontSize: 28,
    fontWeight: '800',
    fontFamily: 'System', // Use Outfit if font is loaded
  },
  avatarPlaceholder: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  heroCard: {
    marginBottom: 30,
    backgroundColor: 'rgba(214, 180, 252, 0.1)',
    borderColor: 'rgba(214, 180, 252, 0.3)',
  },
  badge: {
    backgroundColor: Colors.durantaYellow,
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 6,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  badgeText: {
    color: Colors.deepBlue,
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: Colors.text,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },
  heroDesc: {
    color: Colors.textMuted,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  heroBtn: {
    paddingVertical: 12,
  },
  sectionTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    alignItems: 'flex-start',
  },
  statValue: {
    color: Colors.text,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 12,
  },
  statLabel: {
    color: Colors.textMuted,
    fontSize: 12,
    marginTop: 2,
  },
  toolsRow: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  toolCard: {
    width: 130,
    height: 80,
    marginRight: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  toolName: {
    color: Colors.lightViolet,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  }
});

export default HomeScreen;
