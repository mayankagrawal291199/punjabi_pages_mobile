import React, {useState, useRef, useEffect} from 'react';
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
import {useTheme} from '../contexts/ThemeContext';

const MyLeadsScreen = ({navigation}) => {
  const {theme, isDarkMode} = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  const [selectedFilter, setSelectedFilter] = useState('all');
  const [leads] = useState([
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
    {key: 'all', label: 'All Leads', count: leads.length},
    {
      key: 'new',
      label: 'New',
      count: leads.filter(l => l.status === 'new').length,
    },
    {
      key: 'contacted',
      label: 'Contacted',
      count: leads.filter(l => l.status === 'contacted').length,
    },
    {
      key: 'qualified',
      label: 'Qualified',
      count: leads.filter(l => l.status === 'qualified').length,
    },
    {
      key: 'converted',
      label: 'Converted',
      count: leads.filter(l => l.status === 'converted').length,
    },
  ];

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const getStatusColor = status => {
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

  const getStatusIcon = status => {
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

  const filteredLeads =
    selectedFilter === 'all'
      ? leads
      : leads.filter(lead => lead.status === selectedFilter);

  const handleLeadAction = lead => {
    Alert.alert(
      'Lead Actions',
      `What would you like to do with ${lead.customerName}?`,
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Call',
          onPress: () => Alert.alert('Call', `Calling ${lead.phone}`),
        },
        {
          text: 'Email',
          onPress: () => Alert.alert('Email', `Emailing ${lead.email}`),
        },
        {
          text: 'Update Status',
          onPress: () => Alert.alert('Update', 'Status updated!'),
        },
      ],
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
    <SafeAreaView
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        backgroundColor={theme.colors.primary}
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
      />

      {/* Header */}
      <LinearGradient
        colors={theme.colors.gradientPrimary}
        style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={theme.colors.textInverse} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, {color: theme.colors.textInverse}]}>
          My Leads
        </Text>
      </LinearGradient>

      <Animated.View style={[styles.content, {opacity: fadeAnim}]}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Stats Cards */}
          <View style={styles.statsContainer}>
            <View
              style={[
                styles.statCard,
                {backgroundColor: theme.colors.surface},
              ]}>
              <Icon name="trending-up" size={24} color={theme.colors.primary} />
              <Text style={[styles.statValue, {color: theme.colors.text}]}>
                ${totalValue.toLocaleString()}
              </Text>
              <Text
                style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
                Total Pipeline
              </Text>
            </View>

            <View
              style={[
                styles.statCard,
                {backgroundColor: theme.colors.surface},
              ]}>
              <Icon name="monetization-on" size={24} color="#10B981" />
              <Text style={[styles.statValue, {color: theme.colors.text}]}>
                ${convertedValue.toLocaleString()}
              </Text>
              <Text
                style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
                Converted
              </Text>
            </View>

            <View
              style={[
                styles.statCard,
                {backgroundColor: theme.colors.surface},
              ]}>
              <Icon name="group" size={24} color="#F59E0B" />
              <Text style={[styles.statValue, {color: theme.colors.text}]}>
                {leads.length}
              </Text>
              <Text
                style={[styles.statLabel, {color: theme.colors.textSecondary}]}>
                Total Leads
              </Text>
            </View>
          </View>

          {/* Filter Tabs */}
          <View
            style={[
              styles.filtersContainer,
              {backgroundColor: theme.colors.surface},
            ]}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {filters.map(filter => (
                <TouchableOpacity
                  key={filter.key}
                  style={[
                    styles.filterTab,
                    {
                      backgroundColor:
                        selectedFilter === filter.key
                          ? theme.colors.primary
                          : theme.colors.background,
                    },
                  ]}
                  onPress={() => setSelectedFilter(filter.key)}>
                  <Text
                    style={[
                      styles.filterTabText,
                      {
                        color:
                          selectedFilter === filter.key
                            ? theme.colors.textInverse
                            : theme.colors.text,
                      },
                    ]}>
                    {filter.label}
                  </Text>
                  <View
                    style={[
                      styles.filterBadge,
                      {
                        backgroundColor:
                          selectedFilter === filter.key
                            ? theme.colors.textInverse
                            : theme.colors.primary,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.filterBadgeText,
                        {
                          color:
                            selectedFilter === filter.key
                              ? theme.colors.primary
                              : theme.colors.textInverse,
                        },
                      ]}>
                      {filter.count}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Leads List */}
          <View
            style={[
              styles.leadsContainer,
              {backgroundColor: theme.colors.surface},
            ]}>
            <Text style={[styles.sectionTitle, {color: theme.colors.text}]}>
              {selectedFilter === 'all'
                ? 'All Leads'
                : `${
                    selectedFilter.charAt(0).toUpperCase() +
                    selectedFilter.slice(1)
                  } Leads`}
            </Text>

            {filteredLeads.length === 0 ? (
              <View style={styles.emptyState}>
                <Icon
                  name="inbox"
                  size={48}
                  color={theme.colors.textSecondary}
                />
                <Text
                  style={[
                    styles.emptyStateText,
                    {color: theme.colors.textSecondary},
                  ]}>
                  No leads found
                </Text>
                <Text
                  style={[
                    styles.emptyStateSubtext,
                    {color: theme.colors.textSecondary},
                  ]}>
                  Leads will appear here when customers contact you
                </Text>
              </View>
            ) : (
              filteredLeads.map(lead => (
                <TouchableOpacity
                  key={lead.id}
                  style={[
                    styles.leadCard,
                    {backgroundColor: theme.colors.background},
                  ]}
                  onPress={() => handleLeadAction(lead)}>
                  <View style={styles.leadHeader}>
                    <View style={styles.leadInfo}>
                      <Text
                        style={[styles.leadName, {color: theme.colors.text}]}>
                        {lead.customerName}
                      </Text>
                      <Text
                        style={[
                          styles.leadBusiness,
                          {color: theme.colors.textSecondary},
                        ]}>
                        {lead.business}
                      </Text>
                    </View>
                    <View style={styles.leadValue}>
                      <Text
                        style={[
                          styles.leadValueText,
                          {color: theme.colors.primary},
                        ]}>
                        {lead.value}
                      </Text>
                      <View
                        style={[
                          styles.statusBadge,
                          {backgroundColor: getStatusColor(lead.status)},
                        ]}>
                        <Icon
                          name={getStatusIcon(lead.status)}
                          size={12}
                          color="#FFFFFF"
                        />
                        <Text style={styles.statusText}>
                          {lead.status.charAt(0).toUpperCase() +
                            lead.status.slice(1)}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <View style={styles.leadDetails}>
                    <View style={styles.leadDetailItem}>
                      <Icon
                        name="email"
                        size={16}
                        color={theme.colors.textSecondary}
                      />
                      <Text
                        style={[
                          styles.leadDetailText,
                          {color: theme.colors.textSecondary},
                        ]}>
                        {lead.email}
                      </Text>
                    </View>
                    <View style={styles.leadDetailItem}>
                      <Icon
                        name="phone"
                        size={16}
                        color={theme.colors.textSecondary}
                      />
                      <Text
                        style={[
                          styles.leadDetailText,
                          {color: theme.colors.textSecondary},
                        ]}>
                        {lead.phone}
                      </Text>
                    </View>
                    <View style={styles.leadDetailItem}>
                      <Icon
                        name="source"
                        size={16}
                        color={theme.colors.textSecondary}
                      />
                      <Text
                        style={[
                          styles.leadDetailText,
                          {color: theme.colors.textSecondary},
                        ]}>
                        {lead.source}
                      </Text>
                    </View>
                    <View style={styles.leadDetailItem}>
                      <Icon
                        name="calendar-today"
                        size={16}
                        color={theme.colors.textSecondary}
                      />
                      <Text
                        style={[
                          styles.leadDetailText,
                          {color: theme.colors.textSecondary},
                        ]}>
                        {lead.date}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              ))
            )}
          </View>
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
    paddingTop: 40,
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
    padding: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 4,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    marginTop: 4,
    textAlign: 'center',
  },
  filtersContainer: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  filterTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '600',
    marginRight: 8,
  },
  filterBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  filterBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  leadsContainer: {
    padding: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
  },
  emptyStateSubtext: {
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  leadCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  leadHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  leadInfo: {
    flex: 1,
  },
  leadName: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  leadBusiness: {
    fontSize: 14,
    marginTop: 2,
  },
  leadValue: {
    alignItems: 'flex-end',
  },
  leadValueText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
    marginLeft: 4,
  },
  leadDetails: {
    gap: 8,
  },
  leadDetailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  leadDetailText: {
    fontSize: 14,
    marginLeft: 8,
  },
});

export default MyLeadsScreen;
