import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { Cpu, Briefcase, TrendingUp, ShieldCheck, Play, Pause } from 'lucide-react-native';

export default function App() {
  const [isAgentActive, setIsAgentActive] = useState(false);

  const mockJobs = [
    { id: 1, title: 'Python Backend Engineer', company: 'TechCorp', location: 'Remoto (BR)', compatibility: '92%' },
    { id: 2, title: 'Desenvolvedor Full Stack React', company: 'Fintech Brasil', location: 'São Paulo, SP', compatibility: '88%' },
    { id: 3, title: 'Senior Software Architect', company: 'GlobalDevs', location: 'Remoto (EUA)', compatibility: '95%' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.brand}>
          <Cpu color="#8b5cf6" size={28} />
          <Text style={styles.logoText}>AutoApply</Text>
        </View>
        
        {/* Toggle Button */}
        <TouchableOpacity 
          style={[styles.toggleBtn, isAgentActive && styles.toggleBtnActive]}
          onPress={() => setIsAgentActive(!isAgentActive)}
        >
          {isAgentActive ? (
            <Pause color="#ffffff" size={16} />
          ) : (
            <Play color="#ffffff" size={16} />
          )}
          <Text style={styles.toggleBtnText}>
            {isAgentActive ? 'Ativo' : 'Pausado'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Welcome Section */}
        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>Assistente de Carreira</Text>
          <Text style={styles.welcomeSubtitle}>Seu agente de candidaturas inteligente em execução.</Text>
        </View>

        {/* Stats Grid */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statVal}>12</Text>
            <Text style={styles.statLabel}>Enviadas</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statVal}>94%</Text>
            <Text style={styles.statLabel}>Sucesso</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statVal}>3</Text>
            <Text style={styles.statLabel}>Revisão</Text>
          </View>
        </View>

        {/* Job Hunter Section */}
        <View style={styles.sectionHeader}>
          <Briefcase color="#06b6d4" size={20} />
          <Text style={styles.sectionTitle}>Últimas Vagas Detectadas</Text>
        </View>

        {mockJobs.map(job => (
          <View key={job.id} style={styles.jobCard}>
            <View style={styles.jobInfo}>
              <Text style={styles.jobTitle}>{job.title}</Text>
              <Text style={styles.jobMeta}>{job.company} • {job.location}</Text>
            </View>
            <View style={styles.compatibilityBadge}>
              <Text style={styles.compatibilityText}>{job.compatibility}</Text>
            </View>
          </View>
        ))}

        {/* Action Call */}
        <TouchableOpacity style={styles.primaryActionBtn}>
          <ShieldCheck color="#ffffff" size={20} />
          <Text style={styles.primaryActionText}>Sincronizar LinkedIn</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#090d16',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  brand: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoText: {
    fontSize: 20,
    fontWeight: '800',
    color: '#ffffff',
  },
  toggleBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  toggleBtnActive: {
    borderColor: '#8b5cf6',
    backgroundColor: 'rgba(139, 92, 246, 0.15)',
  },
  toggleBtnText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  scrollContent: {
    padding: 20,
    gap: 24,
  },
  welcomeSection: {
    gap: 4,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#ffffff',
  },
  welcomeSubtitle: {
    fontSize: 14,
    color: '#9ca3af',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'rgba(17, 24, 39, 0.6)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 16,
    alignItems: 'center',
    gap: 4,
  },
  statVal: {
    fontSize: 22,
    fontWeight: '800',
    color: '#ffffff',
  },
  statLabel: {
    fontSize: 11,
    color: '#9ca3af',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
  },
  jobCard: {
    backgroundColor: 'rgba(17, 24, 39, 0.4)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    padding: 16,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  jobInfo: {
    gap: 4,
    flex: 1,
  },
  jobTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffff',
  },
  jobMeta: {
    fontSize: 12,
    color: '#9ca3af',
  },
  compatibilityBadge: {
    backgroundColor: 'rgba(16, 185, 129, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  compatibilityText: {
    color: '#10b981',
    fontSize: 12,
    fontWeight: '600',
  },
  primaryActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#8b5cf6',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 10,
    shadowColor: '#8b5cf6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  primaryActionText: {
    color: '#ffffff',
    fontSize: 15,
    fontWeight: '600',
  },
});
