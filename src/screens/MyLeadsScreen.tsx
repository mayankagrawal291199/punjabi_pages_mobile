import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Alert,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigation } from '@react-navigation/native';

interface Lead {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  business: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted' | 'lost';
  source: string;
  date: string;
  value: string;
}

const MyLeadsScreen = () => {
  const { theme, isDarkMode } = useTheme();
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [selectedFilter, setSelectedFilter] = useState('all');
  const [leads] = useState<Lead[]>([
    {
      id: '1',
      customerName: 'John Smith',
      email: 'john@email.com',
      phone: '+1 234 567 8900',
      business: 'Smith Restaurant',
      status: 'new',
      source: 'Website',
      date: '2024-01-15',
      value: '$2,500',
    },
    {
      id: '2',
      customerName: 'Sarah Johnson',
      email: 'sarah@email.com',
      phone: '+1 234 567 8901',
      business: 'Johnson Retail',
      status: 'contacted',
      source: 'Phone Call',
      date: '2024-01-14',
      value: '$1,800',
    },
    {
      id: '3',
      customerName: 'Mike Wilson',
      email: 'mike@email.com',
      phone: '+1 234 567 8902',
      business: 'Wilson Services',
      status: 'qualified',
      source: 'Referral',
      date: '2024-01-13',
      value: '$3,200',
    },
    {
      id: '4',
      customerName: 'Lisa Brown',
      email: 'lisa@email.com',
      phone: '+1 234 567 8903',
      business: 'Brown Consulting',
      status: 'converted',
      source: 'Social Media',
      date: '2024-01-12',
      value: '$4,500',
    },
  ]);

  const filters = [
    { key: 'all', label: 'All Leads', count: leads.length },
    { key: 'new', label: 'New', count: leads.filter(l => l.status === 'new').length },
    { key: 'contacted', label: 'Contacted', count: leads.filter(l => l.status === 'contacted').length },
    { key: 'qualified', label: 'Qualified', count: leads.filter(l => l.status === 'qualified').length },
    { key: 'converted', label: 'Converted', count: leads.filter(l => l.status === 'converted').length },
  ];

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'new':
        return '#3B82F6';
      case 'contacted':
        return '#F59E0B';
      case 'qualified':
        return '#8B5CF6';
      case 'converted':
        return '#10B981';
      case 'lost':
        return '#EF4444';
      default:
        return theme.colors.textSecondary;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'new':
        return 'fiber-new';
      case 'contacted':
        return 'phone';
      case 'qualified':
        return 'verified';
      case 'converted':
        return 'check-circle';
      case 'lost':
        return 'cancel';
      default:
        return 'help';
    }
  };

  const filteredLeads = selectedFilter === 'all' 
    ? leads 
    : leads.filter(lead => lead.status === selectedFilter);

  const handleLeadAction = (lead: Lead) => {
    Alert.alert(
      'Lead Actions',
      `What would you like to do with ${lead.customerName}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Call', onPress: () => Alert.alert('Call', `Calling ${lead.phone}`) },
        { text: 'Email', onPress: () => Alert.alert('Email', `Emailing ${lead.email}`) },
        { text: 'Update Status', onPress: () => Alert.alert('Update', 'Status updated!') },
      ]
    );
  };

  const totalValue = leads.reduce((sum, lead) => {
    const value = parseFloat(lead.value.replace('$', '').replace(',', ''));
    return sum + value;
  }, 0);

  const convertedValue = leads
    .filter(lead => lead.status === 'converted')
    .reduce((sum, lead) => {
      const value = parseFloat(lead.value.replace('$', '').replace(',', ''));
      return sum + value;
    }, 0);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar 
        backgroundColor={theme.colors.primary} 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
      />
      
      {/* Header */}
      <LinearGradient colors={theme.colors.gradientPrimary} style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={theme.colors.textInverse} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.colors.textInverse }]}>
          My Leads
        </Text>
      </LinearGradient>

      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Stats Cards */}
          <View style={styles.statsContainer}>
            <View style={[styles.statCard, { backgroundColor: theme.colors.surface }]}>
              <Icon name="trending-up" size={24} color={theme.colors.primary} />
              <Text style={[styles.statValue, { color: theme.colors.text }]}>
                ${totalValue.toLocaleString()}
              </Text>
              <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                Total Pipeline
              </Text>
            </View>
            
            <View style={[styles.statCard, { backgroundColor: theme.colors.surface }]}>
              <Icon name="monetization-on" size={24} color="#10B981" />
              <Text style={[styles.statValue, { color: theme.colors.text }]}>
                ${convertedValue.toLocaleString()}
              </Text>
              <Text style={[styles.statLabel, { color: theme.colors.textSecondary }]}>
                Converted
              </Text>
            </View>
          </View>

          {/* Filter Tabs */}
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            style={styles.filterContainer}
          >
            {filters.map((filter) => (
              <TouchableOpacity
                key={filter.key}
                onPress={() => setSelectedFilter(filter.key)}
                style={[
                  styles.filterTab,
                  selectedFilter === filter.key && { backgroundColor: theme.colors.primary },
                ]}
              >
                <Text style={[
                  styles.filterText,
                  { color: selectedFilter === filter.key ? theme.colors.textInverse : theme.colors.text }
                ]}>
                  {filter.label} ({filter.count})
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Leads List */}
          <View style={styles.leadsContainer}>
            {filteredLeads.map((lead) => (
              <TouchableOpacity
                key={lead.id}
                onPress={() => handleLeadAction(lead)}
                style={[styles.leadCard, { backgroundColor: theme.colors.surface }]}
              >
                <View style={styles.leadHeader}>
                  <View style={styles.leadInfo}>
                    <Text style={[styles.leadName, { color: theme.colors.text }]}>
                      {lead.customerName}
                    </Text>
                    <Text style={[styles.leadBusiness, { color: theme.colors.textSecondary }]}>
                      {lead.business}
                    </Text>
                  </View>
                  <View style={[styles.statusBadge, { backgroundColor: `${getStatusColor(lead.status)}20` }]}>
                    <Icon name={getStatusIcon(lead.status)} size={16} color={getStatusColor(lead.status)} />
                    <Text style={[styles.statusText, { color: getStatusColor(lead.status) }]}>
                      {lead.status.charAt(0).toUpperCase() + lead.status.slice(1)}
                    </Text>
                  </View>
                </View>

                <View style={styles.leadDetails}>
                  <View style={styles.leadDetailItem}>
                    <Icon name="email" size={16} color={theme.colors.textSecondary} />
                    <Text style={[styles.leadDetailText, { color: theme.colors.textSecondary }]}>
                      {lead.email}
                    </Text>
                  </View>
                  <View style={styles.leadDetailItem}>
                    <Icon name="phone" size={16} color={theme.colors.textSecondary} />
                    <Text style={[styles.leadDetailText, { color: theme.colors.textSecondary }]}>
                      {lead.phone}
                    </Text>
                  </View>
                </View>

                <View style={styles.leadFooter}>
                  <View style={styles.leadMeta}>
                    <Text style={[styles.leadSource, { color: theme.colors.textSecondary }]}>
                      Source: {lead.source}
                    </Text>
                    <Text style={[styles.leadDate, { color: theme.colors.textSecondary }]}>
                      {lead.date}
                    </Text>
                  </View>
                  <Text style={[styles.leadValue, { color: theme.colors.primary }]}>
                    {lead.value}
                  </Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          {filteredLeads.length === 0 && (
            <View style={styles.emptyState}>
              <Icon name="inbox" size={64} color={theme.colors.textSecondary} />
              <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>
                No leads found
              </Text>
              <Text style={[styles.emptyDescription, { color: theme.colors.textSecondary }]}>
                {selectedFilter === 'all' 
                  ? 'You don\'t have any leads yet.'
                  : `No ${selectedFilter} leads at the moment.`
                }
              </Text>
            </View>
          )}
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    paddingTop: 25,
  },
  backButton: {
    marginRight: 15,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    paddingTop: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 5,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  statLabel: {
    fontSize: 14,
    textAlign: 'center',
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    backgroundColor: '#F3F4F6',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
  },
  leadsContainer: {
    paddingHorizontal: 20,
  },
  leadCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 15,
  },
  leadHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  leadInfo: {
    flex: 1,
  },
  leadName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  leadBusiness: {
    fontSize: 14,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4,
  },
  leadDetails: {
    marginBottom: 15,
  },
  leadDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  leadDetailText: {
    fontSize: 14,
    marginLeft: 8,
  },
  leadFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leadMeta: {
    flex: 1,
  },
  leadSource: {
    fontSize: 12,
    marginBottom: 2,
  },
  leadDate: {
    fontSize: 12,
  },
  leadValue: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
  },
  emptyDescription: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
});

export default MyLeadsScreen; 