import React from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { Colors } from '../theme/colors';
import { Card } from '../components/Card';
import { Play, Eye, ThumbsUp, Calendar, ExternalLink } from 'lucide-react-native';

const MOCK_VIDEOS = [
  {
    id: '1',
    title: 'How I Gained 100k Subscribers in 30 Days',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
    views: '124K',
    likes: '8.2K',
    date: '2 Oct 2023'
  },
  {
    id: '2',
    title: 'The Secret YouTube Algorithm Hack (2024)',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80',
    views: '89K',
    likes: '6.1K',
    date: '28 Sep 2023'
  },
  {
    id: '3',
    title: 'Why Your Shorts Aren\'t Going Viral',
    thumbnail: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
    views: '256K',
    likes: '15K',
    date: '20 Sep 2023'
  }
];

const VideoFeed = () => {
  const renderItem = ({ item }) => (
    <Card style={styles.videoCard} padding={0}>
      <View style={styles.thumbnailContainer}>
        <Image source={{ uri: item.thumbnail }} style={styles.thumbnail} />
        <View style={styles.playButtonOverlay}>
          <Play fill={Colors.durantaYellow} color={Colors.durantaYellow} size={24} />
        </View>
      </View>
      
      <View style={styles.videoDetails}>
        <Text style={styles.videoTitle} numberOfLines={2}>{item.title}</Text>
        
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Eye color={Colors.textMuted} size={14} />
            <Text style={styles.statText}>{item.views}</Text>
          </View>
          <View style={styles.stat}>
            <ThumbsUp color={Colors.textMuted} size={14} />
            <Text style={styles.statText}>{item.likes}</Text>
          </View>
          <View style={styles.stat}>
            <Calendar color={Colors.textMuted} size={14} />
            <Text style={styles.statText}>{item.date}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.watchBtn}>
          <Text style={styles.watchBtnText}>Watch on YouTube</Text>
          <ExternalLink color={Colors.durantaYellow} size={14} />
        </TouchableOpacity>
      </View>
    </Card>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Latest Videos</Text>
        <Text style={styles.desc}>Expert strategies from the GenMentor channel.</Text>
      </View>
      
      <FlatList
        data={MOCK_VIDEOS}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    padding: 20,
    marginTop: 10,
    marginBottom: 10,
  },
  title: {
    color: Colors.text,
    fontSize: 28,
    fontWeight: '800',
  },
  desc: {
    color: Colors.textMuted,
    fontSize: 14,
    marginTop: 4,
  },
  listContent: {
    padding: 20,
    paddingBottom: 100,
  },
  videoCard: {
    marginBottom: 24,
    overflow: 'hidden',
  },
  thumbnailContainer: {
    position: 'relative',
    height: 180,
    width: '100%',
  },
  thumbnail: {
    width: '100%',
    height: '100%',
  },
  playButtonOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(23, 24, 75, 0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoDetails: {
    padding: 16,
  },
  videoTitle: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 16,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    color: Colors.textMuted,
    fontSize: 12,
    fontWeight: '500',
  },
  watchBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: 16,
  },
  watchBtnText: {
    color: Colors.durantaYellow,
    fontSize: 14,
    fontWeight: '600',
  }
});

export default VideoFeed;
