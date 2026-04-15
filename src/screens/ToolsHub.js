import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, SafeAreaView, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import { Colors } from '../theme/colors';
import { Card } from '../components/Card';
import { PrimaryButton } from '../components/PrimaryButton';
import { Hash, FileText, Sparkles, Wand2, Copy } from 'lucide-react-native';

const TOOLS = [
  { 
    id: 'hashtag-gen', 
    name: 'Hashtag Generator', 
    icon: <Hash color={Colors.durantaYellow} size={20} />, 
    promptPrefix: "Generate high-ranking hashtags for: ",
    inputs: [{ id: 'title', label: 'Video Topic', placeholder: 'e.g. iPhone 15 Review' }]
  },
  { 
    id: 'script-writer', 
    name: 'Shorts Hook Writer', 
    icon: <FileText color={Colors.lightViolet} size={20} />, 
    promptPrefix: "Write a high-retention hook for: ",
    inputs: [{ id: 'idea', label: 'Video Idea', placeholder: 'e.g. Financial Freedom' }]
  }
];

const ToolsHub = () => {
  const [selectedTool, setSelectedTool] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    // Simulation of AI work
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (selectedTool.id === 'hashtag-gen') {
      setResult(`#${formData.title?.replace(/\s/g, '')} #YouTubeGrowth #ViralSecrets #GenMentor`);
    } else {
      setResult(`"Stop scrolling! If you want to achieve ${formData.idea}, this is the only video you need to watch today."`);
    }
    setLoading(false);
  };

  const handleCopy = () => {
    // In a real app, use Clipboard.setString
    Alert.alert('Copied!', 'Result copied to clipboard.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        <View style={styles.header}>
          <Text style={styles.title}>AI Tool Hub</Text>
          <Text style={styles.desc}>Powerful AI solutions for YouTube growth.</Text>
        </View>

        {!selectedTool ? (
          <View style={styles.toolsGrid}>
            {TOOLS.map((tool) => (
              <TouchableOpacity key={tool.id} onPress={() => setSelectedTool(tool)} activeOpacity={0.8}>
                <Card style={styles.toolItem} padding={20}>
                  {tool.icon}
                  <Text style={styles.toolName}>{tool.name}</Text>
                </Card>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View>
            <TouchableOpacity onPress={() => {setSelectedTool(null); setResult('');}} style={styles.backBtn}>
              <Text style={styles.backBtnText}>← All Tools</Text>
            </TouchableOpacity>

            <Card style={styles.formCard} padding={24}>
              <View style={styles.toolHeader}>
                {selectedTool.icon}
                <Text style={styles.toolTitle}>{selectedTool.name}</Text>
              </View>

              {selectedTool.inputs.map(input => (
                <View key={input.id} style={styles.inputGroup}>
                  <Text style={styles.label}>{input.label}</Text>
                  <TextInput 
                    style={styles.input}
                    placeholder={input.placeholder}
                    placeholderTextColor="rgba(240, 238, 233, 0.3)"
                    onChangeText={(text) => setFormData({...formData, [input.id]: text})}
                  />
                </View>
              ))}

              <PrimaryButton 
                title="Generate with GenMentor AI" 
                onPress={handleGenerate} 
                loading={loading}
              />
            </Card>

            {result ? (
              <Card style={styles.resultCard} padding={24}>
                <View style={styles.resultHeader}>
                   <Text style={styles.resultTitle}>GenMentor Result</Text>
                   <TouchableOpacity onPress={handleCopy}>
                      <Copy color={Colors.durantaYellow} size={18} />
                   </TouchableOpacity>
                </View>
                <Text style={styles.resultText}>{result}</Text>
              </Card>
            ) : null}
          </View>
        )}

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
  toolsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  toolItem: {
    width: 155, // Fixed width for 2-column grid-ish feel
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  toolName: {
    color: Colors.text,
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
  backBtn: {
    marginBottom: 20,
  },
  backBtnText: {
    color: Colors.lightViolet,
    fontSize: 14,
    fontWeight: '600',
  },
  formCard: {
    marginBottom: 20,
  },
  toolHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 24,
  },
  toolTitle: {
    color: Colors.text,
    fontSize: 20,
    fontWeight: '700',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    color: Colors.textMuted,
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: Colors.border,
    padding: 16,
    borderRadius: 12,
    color: Colors.text,
    fontSize: 16,
  },
  resultCard: {
    backgroundColor: 'rgba(214, 180, 252, 0.05)',
    borderColor: 'rgba(214, 180, 252, 0.2)',
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  resultTitle: {
    color: Colors.lightViolet,
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  resultText: {
    color: Colors.text,
    fontSize: 16,
    lineHeight: 24,
  }
});

export default ToolsHub;
