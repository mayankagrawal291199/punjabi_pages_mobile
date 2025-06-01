import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Animated,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme } from '../contexts/ThemeContext';
import { Business } from '../constants/businessData';
import { ListingAnalyticsScreenProps } from '../types/navigation';

interface AnalyticsData {
  views: {
    total: number;
    thisWeek: number;
    lastWeek: number;
    trend: 'up' | 'down' | 'stable';
  };
  calls: {
    total: number;
    thisWeek: number;
    lastWeek: number;
    trend: 'up' | 'down' | 'stable';
  };
  directions: {
    total: number;
    thisWeek: number;
    lastWeek: number;
    trend: 'up' | 'down' | 'stable';
  };
  websiteClicks: {
    total: number;
    thisWeek: number;
    lastWeek: number;
    trend: 'up' | 'down' | 'stable';
  };
  weeklyViews: number[];
  topSearchTerms: { term: string; count: number }[];
  deviceBreakdown: { device: string; percentage: number }[];
  timeOfDayData: { hour: number; views: number }[];
}

const { width } = Dimensions.get('window');

const ListingAnalyticsScreen: React.FC<ListingAnalyticsScreenProps> = ({ navigation, route }) => {
  const { theme } = useTheme();
  const { listing } = route.params;
  
  const [selectedPeriod, setSelectedPeriod] = useState<'7d' | '30d' | '90d'>('30d');
  const [analyticsData] = useState<AnalyticsData>({
    views: { total: 1247, thisWeek: 89, lastWeek: 76, trend: 'up' },
    calls: { total: 156, thisWeek: 12, lastWeek: 8, trend: 'up' },
    directions: { total: 234, thisWeek: 18, lastWeek: 15, trend: 'up' },
    websiteClicks: { total: 89, thisWeek: 7, lastWeek: 5, trend: 'up' },
    weeklyViews: [45, 52, 38, 67, 89, 76, 94],
    topSearchTerms: [
      { term: 'punjabi restaurant', count: 45 },
      { term: 'indian food', count: 32 },
      { term: 'curry', count: 28 },
      { term: 'takeaway', count: 21 },
      { term: 'delivery', count: 18 },
    ],
    deviceBreakdown: [
      { device: 'Mobile', percentage: 68 },
      { device: 'Desktop', percentage: 24 },
      { device: 'Tablet', percentage: 8 },
    ],
    timeOfDayData: [
      { hour: 0, views: 2 }, { hour: 1, views: 1 }, { hour: 2, views: 1 },
      { hour: 3, views: 0 }, { hour: 4, views: 1 }, { hour: 5, views: 3 },
      { hour: 6, views: 8 }, { hour: 7, views: 15 }, { hour: 8, views: 22 },
      { hour: 9, views: 28 }, { hour: 10, views: 35 }, { hour: 11, views: 42 },
      { hour: 12, views: 48 }, { hour: 13, views: 45 }, { hour: 14, views: 38 },
      { hour: 15, views: 32 }, { hour: 16, views: 28 }, { hour: 17, views: 35 },
      { hour: 18, views: 42 }, { hour: 19, views: 38 }, { hour: 20, views: 25 },
      { hour: 21, views: 18 }, { hour: 22, views: 12 }, { hour: 23, views: 6 },
    ],
  });

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return 'trending-up';
      case 'down':
        return 'trending-down';
      default:
        return 'trending-flat';
    }
  };

  const getTrendColor = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return '#4CAF50';
      case 'down':
        return '#F44336';
      default:
        return theme.colors.textSecondary;
    }
  };

  const calculatePercentageChange = (current: number, previous: number) => {
    if (previous === 0) return 0;
    return Math.round(((current - previous) / previous) * 100);
  };

  const renderHeader = () => (
    <Animated.View
      style={[
        styles.header,
        { backgroundColor: theme.colors.surface, opacity: fadeAnim },
      ]}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}>
        <Icon name="arrow-back" size={24} color={theme.colors.text} />
      </TouchableOpacity>
      <View style={styles.headerContent}>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>
          Analytics
        </Text>
        <Text style={[styles.headerSubtitle, { color: theme.colors.textSecondary }]}>
          {listing.name}
        </Text>
      </View>
      <TouchableOpacity style={styles.shareButton}>
        <Icon name="share" size={24} color={theme.colors.text} />
      </TouchableOpacity>
    </Animated.View>
  );

  const renderPeriodSelector = () => (
    <Animated.View
      style={[
        styles.periodSelector,
        { backgroundColor: theme.colors.surface, opacity: fadeAnim },
      ]}>
      {(['7d', '30d', '90d'] as const).map((period) => (
        <TouchableOpacity
          key={period}
          style={[
            styles.periodButton,
            selectedPeriod === period && {
              backgroundColor: theme.colors.primary,
            },
          ]}
          onPress={() => setSelectedPeriod(period)}>
          <Text
            style={[
              styles.periodButtonText,
              {
                color: selectedPeriod === period
                  ? theme.colors.textInverse
                  : theme.colors.text,
              },
            ]}>
            {period === '7d' ? '7 Days' : period === '30d' ? '30 Days' : '90 Days'}
          </Text>
        </TouchableOpacity>
      ))}
    </Animated.View>
  );

  const renderMetricCard = (
    title: string,
    data: { total: number; thisWeek: number; lastWeek: number; trend: 'up' | 'down' | 'stable' },
    icon: string,
    color: string
  ) => {
    const percentageChange = calculatePercentageChange(data.thisWeek, data.lastWeek);
    
    return (
      <Animated.View
        style={[
          styles.metricCard,
          { backgroundColor: theme.colors.surface, opacity: fadeAnim },
        ]}>
        <View style={styles.metricHeader}>
          <View style={[styles.metricIcon, { backgroundColor: color + '20' }]}>
            <Icon name={icon} size={20} color={color} />
          </View>
          <Icon
            name={getTrendIcon(data.trend)}
            size={16}
            color={getTrendColor(data.trend)}
          />
        </View>
        
        <Text style={[styles.metricValue, { color: theme.colors.text }]}>
          {data.total.toLocaleString()}
        </Text>
        
        <Text style={[styles.metricTitle, { color: theme.colors.textSecondary }]}>
          {title}
        </Text>
        
        <View style={styles.metricChange}>
          <Text
            style={[
              styles.metricChangeText,
              { color: getTrendColor(data.trend) },
            ]}>
            {percentageChange > 0 ? '+' : ''}{percentageChange}%
          </Text>
          <Text style={[styles.metricPeriod, { color: theme.colors.textSecondary }]}>
            vs last week
          </Text>
        </View>
      </Animated.View>
    );
  };

  const renderChart = () => {
    const maxValue = Math.max(...analyticsData.weeklyViews);
    const chartHeight = 120;
    
    return (
      <Animated.View
        style={[
          styles.chartContainer,
          { backgroundColor: theme.colors.surface, opacity: fadeAnim },
        ]}>
        <Text style={[styles.chartTitle, { color: theme.colors.text }]}>
          Weekly Views Trend
        </Text>
        
        <View style={styles.chart}>
          {analyticsData.weeklyViews.map((value, index) => {
            const barHeight = (value / maxValue) * chartHeight;
            const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            
            return (
              <View key={index} style={styles.chartBar}>
                <View style={styles.barContainer}>
                  <View
                    style={[
                      styles.bar,
                      {
                        height: barHeight,
                        backgroundColor: theme.colors.primary,
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.barLabel, { color: theme.colors.textSecondary }]}>
                  {days[index]}
                </Text>
                <Text style={[styles.barValue, { color: theme.colors.text }]}>
                  {value}
                </Text>
              </View>
            );
          })}
        </View>
      </Animated.View>
    );
  };

  const renderTopSearchTerms = () => (
    <Animated.View
      style={[
        styles.section,
        { backgroundColor: theme.colors.surface, opacity: fadeAnim },
      ]}>
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Top Search Terms
      </Text>
      
      {analyticsData.topSearchTerms.map((item, index) => (
        <View key={index} style={styles.searchTermRow}>
          <View style={styles.searchTermInfo}>
            <Text style={[styles.searchTerm, { color: theme.colors.text }]}>
              {item.term}
            </Text>
            <Text style={[styles.searchCount, { color: theme.colors.textSecondary }]}>
              {item.count} searches
            </Text>
          </View>
          <View style={styles.searchTermBar}>
            <View
              style={[
                styles.searchTermProgress,
                {
                  width: `${(item.count / analyticsData.topSearchTerms[0].count) * 100}%`,
                  backgroundColor: theme.colors.primary,
                },
              ]}
            />
          </View>
        </View>
      ))}
    </Animated.View>
  );

  const renderDeviceBreakdown = () => (
    <Animated.View
      style={[
        styles.section,
        { backgroundColor: theme.colors.surface, opacity: fadeAnim },
      ]}>
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Device Breakdown
      </Text>
      
      {analyticsData.deviceBreakdown.map((item, index) => {
        const colors = [theme.colors.primary, '#FF9800', '#4CAF50'];
        
        return (
          <View key={index} style={styles.deviceRow}>
            <View style={styles.deviceInfo}>
              <View
                style={[
                  styles.deviceDot,
                  { backgroundColor: colors[index] },
                ]}
              />
              <Text style={[styles.deviceName, { color: theme.colors.text }]}>
                {item.device}
              </Text>
            </View>
            <Text style={[styles.devicePercentage, { color: theme.colors.text }]}>
              {item.percentage}%
            </Text>
          </View>
        );
      })}
    </Animated.View>
  );

  const renderTimeOfDayChart = () => {
    const maxViews = Math.max(...analyticsData.timeOfDayData.map(d => d.views));
    
    return (
      <Animated.View
        style={[
          styles.section,
          { backgroundColor: theme.colors.surface, opacity: fadeAnim },
        ]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Views by Time of Day
        </Text>
        
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.timeChart}>
            {analyticsData.timeOfDayData.map((item, index) => {
              const barHeight = (item.views / maxViews) * 80;
              
              return (
                <View key={index} style={styles.timeBar}>
                  <View
                    style={[
                      styles.timeBarFill,
                      {
                        height: barHeight,
                        backgroundColor: theme.colors.primary,
                      },
                    ]}
                  />
                  {index % 4 === 0 && (
                    <Text style={[styles.timeLabel, { color: theme.colors.textSecondary }]}>
                      {item.hour}:00
                    </Text>
                  )}
                </View>
              );
            })}
          </View>
        </ScrollView>
      </Animated.View>
    );
  };

  const renderInsights = () => (
    <Animated.View
      style={[
        styles.section,
        { backgroundColor: theme.colors.surface, opacity: fadeAnim },
      ]}>
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Insights & Recommendations
      </Text>
      
      <View style={styles.insightCard}>
        <Icon name="lightbulb-outline" size={24} color="#FF9800" />
        <View style={styles.insightContent}>
          <Text style={[styles.insightTitle, { color: theme.colors.text }]}>
            Peak Hours
          </Text>
          <Text style={[styles.insightText, { color: theme.colors.textSecondary }]}>
            Your listing gets the most views between 12 PM - 2 PM. Consider posting updates during this time.
          </Text>
        </View>
      </View>
      
      <View style={styles.insightCard}>
        <Icon name="trending-up" size={24} color="#4CAF50" />
        <View style={styles.insightContent}>
          <Text style={[styles.insightTitle, { color: theme.colors.text }]}>
            Growing Interest
          </Text>
          <Text style={[styles.insightText, { color: theme.colors.textSecondary }]}>
            Your views increased by 17% this week. Keep up the great work!
          </Text>
        </View>
      </View>
      
      <View style={styles.insightCard}>
        <Icon name="phone" size={24} color="#2196F3" />
        <View style={styles.insightContent}>
          <Text style={[styles.insightTitle, { color: theme.colors.text }]}>
            Call Conversion
          </Text>
          <Text style={[styles.insightText, { color: theme.colors.textSecondary }]}>
            12.5% of viewers called your business. Consider adding more contact options.
          </Text>
        </View>
      </View>
    </Animated.View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar
        barStyle={theme.colors.background === '#121212' ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.primary}
      />

      {renderHeader()}

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}>
        
        {renderPeriodSelector()}
        
        <View style={styles.metricsGrid}>
          {renderMetricCard('Total Views', analyticsData.views, 'visibility', '#2196F3')}
          {renderMetricCard('Phone Calls', analyticsData.calls, 'phone', '#4CAF50')}
          {renderMetricCard('Directions', analyticsData.directions, 'directions', '#FF9800')}
          {renderMetricCard('Website Clicks', analyticsData.websiteClicks, 'language', '#9C27B0')}
        </View>
        
        {renderChart()}
        {renderTopSearchTerms()}
        {renderDeviceBreakdown()}
        {renderTimeOfDayChart()}
        {renderInsights()}
        
        <View style={styles.bottomPadding} />
      </ScrollView>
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
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    padding: 8,
  },
  headerContent: {
    flex: 1,
    marginLeft: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  shareButton: {
    padding: 8,
  },
  content: {
    flex: 1,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  periodSelector: {
    flexDirection: 'row',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  periodButtonText: {
    fontSize: 14,
    fontWeight: '600',
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 20,
  },
  metricCard: {
    width: (width - 52) / 2,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  metricIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  metricTitle: {
    fontSize: 12,
    marginBottom: 8,
  },
  metricChange: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  metricChangeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  metricPeriod: {
    fontSize: 10,
  },
  chartContainer: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 160,
  },
  chartBar: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
  },
  barContainer: {
    height: 120,
    justifyContent: 'flex-end',
    width: 20,
  },
  bar: {
    width: 20,
    borderRadius: 10,
  },
  barLabel: {
    fontSize: 10,
  },
  barValue: {
    fontSize: 10,
    fontWeight: '600',
  },
  section: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  searchTermRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  searchTermInfo: {
    flex: 1,
  },
  searchTerm: {
    fontSize: 14,
    fontWeight: '500',
  },
  searchCount: {
    fontSize: 12,
    marginTop: 2,
  },
  searchTermBar: {
    width: 60,
    height: 4,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 2,
    marginLeft: 12,
  },
  searchTermProgress: {
    height: '100%',
    borderRadius: 2,
  },
  deviceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  deviceInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  deviceDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  deviceName: {
    fontSize: 14,
  },
  devicePercentage: {
    fontSize: 14,
    fontWeight: '600',
  },
  timeChart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    height: 100,
    paddingHorizontal: 10,
  },
  timeBar: {
    width: 12,
    height: 80,
    marginHorizontal: 2,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  timeBarFill: {
    width: 8,
    borderRadius: 4,
  },
  timeLabel: {
    fontSize: 10,
    marginTop: 4,
    transform: [{ rotate: '-45deg' }],
  },
  insightCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    gap: 12,
  },
  insightContent: {
    flex: 1,
  },
  insightTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  insightText: {
    fontSize: 12,
    lineHeight: 16,
  },
  bottomPadding: {
    height: 40,
  },
});

export default ListingAnalyticsScreen; 