import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
  Animated,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import {useTheme} from '../contexts/ThemeContext';
import {SIZES} from '../constants/theme';

const {width} = Dimensions.get('window');

const MetricCard = ({title, value, change, icon, color, isLoading}) => {
  const {theme} = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, []);

  const getChangeColor = () => {
    if (change > 0) return theme.colors.success;
    if (change < 0) return theme.colors.error;
    return theme.colors.textSecondary;
  };

  const getChangeIcon = () => {
    if (change > 0) return 'trending-up';
    if (change < 0) return 'trending-down';
    return 'trending-flat';
  };

  return (
    <Animated.View
      style={[
        styles.metricCard,
        {backgroundColor: theme.colors.surface, opacity: fadeAnim},
      ]}>
      <View style={styles.metricHeader}>
        <View style={[styles.metricIcon, {backgroundColor: `${color}20`}]}>
          <Icon name={icon} size={20} color={color} />
        </View>
        <Text style={[styles.metricTitle, {color: theme.colors.textSecondary}]}>
          {title}
        </Text>
      </View>

      <Text style={[styles.metricValue, {color: theme.colors.text}]}>
        {isLoading ? '-' : value}
      </Text>

      <View style={styles.metricChange}>
        <Icon name={getChangeIcon()} size={16} color={getChangeColor()} />
        <Text style={[styles.changeText, {color: getChangeColor()}]}>
          {change > 0 ? '+' : ''}
          {change}%
        </Text>
        <Text style={[styles.changeLabel, {color: theme.colors.textSecondary}]}>
          vs last month
        </Text>
      </View>
    </Animated.View>
  );
};

const ChartCard = ({title, children}) => {
  const {theme} = useTheme();
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: 0,
      duration: 600,
      delay: 200,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <Animated.View
      style={[
        styles.chartCard,
        {
          backgroundColor: theme.colors.surface,
          transform: [{translateY: slideAnim}],
        },
      ]}>
      <Text style={[styles.chartTitle, {color: theme.colors.text}]}>
        {title}
      </Text>
      {children}
    </Animated.View>
  );
};

const TimeRangeSelector = ({selectedRange, onRangeChange}) => {
  const {theme} = useTheme();
  const ranges = ['7D', '30D', '90D', '1Y'];

  return (
    <View style={styles.timeRangeContainer}>
      {ranges.map(range => (
        <TouchableOpacity
          key={range}
          style={[
            styles.timeRangeButton,
            {
              backgroundColor:
                selectedRange === range
                  ? theme.colors.primary
                  : theme.colors.background,
            },
          ]}
          onPress={() => onRangeChange(range)}>
          <Text
            style={[
              styles.timeRangeText,
              {
                color:
                  selectedRange === range
                    ? theme.colors.textInverse
                    : theme.colors.text,
              },
            ]}>
            {range}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const ListingAnalyticsScreen = ({navigation, route}) => {
  const {theme} = useTheme();
  const {listing} = route.params;

  const [selectedTimeRange, setSelectedTimeRange] = useState('30D');
  const [isLoading, setIsLoading] = useState(true);
  const [analyticsData, setAnalyticsData] = useState({
    views: 1250,
    calls: 78,
    emails: 23,
    directions: 156,
    websiteClicks: 45,
    averageRating: 4.6,
    totalReviews: 34,
    bookmarks: 89,
  });

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const headerAnim = useRef(new Animated.Value(-50)).current;

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    // Animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(headerAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const metrics = [
    {
      title: 'Total Views',
      value: analyticsData.views.toLocaleString(),
      change: 12.5,
      icon: 'visibility',
      color: theme.colors.primary,
    },
    {
      title: 'Phone Calls',
      value: analyticsData.calls.toString(),
      change: 8.3,
      icon: 'phone',
      color: theme.colors.success,
    },
    {
      title: 'Email Inquiries',
      value: analyticsData.emails.toString(),
      change: -2.1,
      icon: 'email',
      color: theme.colors.warning,
    },
    {
      title: 'Direction Requests',
      value: analyticsData.directions.toString(),
      change: 15.7,
      icon: 'directions',
      color: theme.colors.info,
    },
    {
      title: 'Website Clicks',
      value: analyticsData.websiteClicks.toString(),
      change: 5.2,
      icon: 'language',
      color: theme.colors.secondary,
    },
    {
      title: 'Bookmarks',
      value: analyticsData.bookmarks.toString(),
      change: 22.1,
      icon: 'bookmark',
      color: theme.colors.error,
    },
  ];

  const renderHeader = () => (
    <Animated.View
      style={[
        styles.header,
        {
          backgroundColor: theme.colors.surface,
          transform: [{translateY: headerAnim}],
        },
      ]}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}>
        <Icon name="arrow-back" size={24} color={theme.colors.text} />
      </TouchableOpacity>

      <View style={styles.headerContent}>
        <Text style={[styles.headerTitle, {color: theme.colors.text}]}>
          Analytics
        </Text>
        <Text
          style={[styles.headerSubtitle, {color: theme.colors.textSecondary}]}>
          {listing.name}
        </Text>
      </View>

      <TouchableOpacity style={styles.moreButton}>
        <Icon name="more-vert" size={24} color={theme.colors.text} />
      </TouchableOpacity>
    </Animated.View>
  );

  const renderOverviewCard = () => (
    <Animated.View style={[styles.overviewCard, {opacity: fadeAnim}]}>
      <LinearGradient
        colors={theme.colors.gradientPrimary}
        style={styles.overviewGradient}>
        <View style={styles.overviewContent}>
          <Text style={styles.overviewTitle}>Performance Overview</Text>
          <Text style={styles.overviewSubtitle}>Last 30 days</Text>

          <View style={styles.overviewStats}>
            <View style={styles.overviewStat}>
              <Text style={styles.overviewStatValue}>
                {analyticsData.averageRating}★
              </Text>
              <Text style={styles.overviewStatLabel}>Avg Rating</Text>
            </View>

            <View style={styles.overviewStat}>
              <Text style={styles.overviewStatValue}>
                {analyticsData.totalReviews}
              </Text>
              <Text style={styles.overviewStatLabel}>Reviews</Text>
            </View>

            <View style={styles.overviewStat}>
              <Text style={styles.overviewStatValue}>
                {((analyticsData.calls / analyticsData.views) * 100).toFixed(1)}
                %
              </Text>
              <Text style={styles.overviewStatLabel}>Conversion</Text>
            </View>
          </View>
        </View>
      </LinearGradient>
    </Animated.View>
  );

  const renderMetricsGrid = () => (
    <View style={styles.metricsContainer}>
      {metrics.map((metric, index) => (
        <View key={metric.title} style={styles.metricWrapper}>
          <MetricCard {...metric} isLoading={isLoading} />
        </View>
      ))}
    </View>
  );

  const renderSimpleChart = () => {
    // Simple bar chart representation
    const chartData = [65, 80, 45, 90, 60, 85, 70];
    const maxValue = Math.max(...chartData);

    return (
      <View style={styles.chartContainer}>
        <View style={styles.chartArea}>
          {chartData.map((value, index) => (
            <View key={index} style={styles.chartBarContainer}>
              <View
                style={[
                  styles.chartBar,
                  {
                    height: (value / maxValue) * 100,
                    backgroundColor: theme.colors.primary,
                  },
                ]}
              />
              <Text
                style={[
                  styles.chartLabel,
                  {color: theme.colors.textSecondary},
                ]}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}
              </Text>
            </View>
          ))}
        </View>
      </View>
    );
  };

  const renderEngagementChart = () => {
    const engagementData = [
      {label: 'Views', value: 60, color: theme.colors.primary},
      {label: 'Calls', value: 20, color: theme.colors.success},
      {label: 'Emails', value: 10, color: theme.colors.warning},
      {label: 'Other', value: 10, color: theme.colors.info},
    ];

    return (
      <View style={styles.engagementContainer}>
        {engagementData.map((item, index) => (
          <View key={item.label} style={styles.engagementItem}>
            <View style={styles.engagementLegend}>
              <View
                style={[styles.engagementColor, {backgroundColor: item.color}]}
              />
              <Text
                style={[styles.engagementLabel, {color: theme.colors.text}]}>
                {item.label}
              </Text>
            </View>
            <Text style={[styles.engagementValue, {color: theme.colors.text}]}>
              {item.value}%
            </Text>
          </View>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <StatusBar
        barStyle={
          theme.colors.background === '#121212'
            ? 'light-content'
            : 'dark-content'
        }
        backgroundColor={theme.colors.surface}
      />

      {renderHeader()}

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}>
        <TimeRangeSelector
          selectedRange={selectedTimeRange}
          onRangeChange={setSelectedTimeRange}
        />

        {renderOverviewCard()}
        {renderMetricsGrid()}

        <ChartCard title="Daily Views">{renderSimpleChart()}</ChartCard>

        <ChartCard title="Engagement Breakdown">
          {renderEngagementChart()}
        </ChartCard>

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
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    padding: 8,
  },
  headerContent: {
    flex: 1,
    marginLeft: 10,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 14,
    marginTop: 2,
  },
  moreButton: {
    padding: 8,
  },
  content: {
    flex: 1,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  timeRangeContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
    borderRadius: 25,
    padding: 4,
    marginBottom: 20,
  },
  timeRangeButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
  },
  timeRangeText: {
    fontSize: 14,
    fontWeight: '600',
  },
  overviewCard: {
    marginBottom: 20,
    borderRadius: 16,
    overflow: 'hidden',
  },
  overviewGradient: {
    padding: 20,
  },
  overviewContent: {
    alignItems: 'center',
  },
  overviewTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  overviewSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 20,
  },
  overviewStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  overviewStat: {
    alignItems: 'center',
  },
  overviewStatValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  overviewStatLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  metricsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  metricWrapper: {
    width: (width - 50) / 2,
    marginBottom: 15,
  },
  metricCard: {
    padding: 16,
    borderRadius: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  metricHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  metricIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  metricTitle: {
    fontSize: 12,
    fontWeight: '500',
    flex: 1,
  },
  metricValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  metricChange: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  changeLabel: {
    fontSize: 12,
    marginLeft: 4,
  },
  chartCard: {
    padding: 20,
    borderRadius: 16,
    marginBottom: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  chartTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  chartContainer: {
    height: 150,
  },
  chartArea: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: 120,
    paddingBottom: 20,
  },
  chartBarContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginHorizontal: 2,
  },
  chartBar: {
    width: '80%',
    borderRadius: 4,
    marginBottom: 8,
  },
  chartLabel: {
    fontSize: 10,
    fontWeight: '500',
  },
  engagementContainer: {
    gap: 12,
  },
  engagementItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  engagementLegend: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  engagementColor: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  engagementLabel: {
    fontSize: 14,
    fontWeight: '500',
  },
  engagementValue: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  bottomPadding: {
    height: 40,
  },
});

export default ListingAnalyticsScreen;
