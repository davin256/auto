import { ProviderAnalytics, AnalyticsRequest } from '@/src/types/enhancedModels';
import { ApiResponse } from '@/src/types/models';

export interface IAnalyticsService {
  // Provider analytics
  getProviderAnalytics(request: AnalyticsRequest): Promise<ApiResponse<ProviderAnalytics>>;
  
  // Real-time metrics
  getRealtimeMetrics(providerId: string): Promise<ApiResponse<{
    activeViewers: number;
    todayViews: number;
    todayContacts: number;
    weeklyTrend: number;
  }>>;
  
  // Performance insights
  getPerformanceInsights(providerId: string): Promise<ApiResponse<{
    topPerformingListings: Array<{
      listingId: string;
      title: string;
      viewsToContactRatio: number;
      revenue: number;
      trend: 'up' | 'down' | 'stable';
    }>;
    underperformingListings: Array<{
      listingId: string;
      title: string;
      suggestions: string[];
    }>;
    marketOpportunities: Array<{
      category: string;
      demand: number;
      competition: number;
      opportunity: 'high' | 'medium' | 'low';
    }>;
  }>>;
  
  // Competitor analysis
  getMarketInsights(providerId: string, categoryId?: string): Promise<ApiResponse<{
    averagePricing: {
      category: string;
      averagePrice: number;
      priceRange: { min: number; max: number };
      yourPosition: 'above' | 'at' | 'below';
    };
    competitorActivity: {
      newListings: number;
      activeCompetitors: number;
      marketSaturation: number;
    };
    recommendations: string[];
  }>>;
  
  // Customer behavior analytics
  getCustomerInsights(providerId: string): Promise<ApiResponse<{
    customerSegments: Array<{
      segment: string;
      percentage: number;
      averageSpend: number;
      preferences: string[];
    }>;
    searchPatterns: Array<{
      keyword: string;
      frequency: number;
      conversionRate: number;
    }>;
    seasonalTrends: Array<{
      month: string;
      demand: number;
      revenue: number;
    }>;
  }>>;
  
  // ROI and financial analytics
  getFinancialAnalytics(providerId: string): Promise<ApiResponse<{
    roi: {
      subscriptionCost: number;
      revenueGenerated: number;
      roi: number;
      breakEvenDays: number;
    };
    revenueBreakdown: Array<{
      source: string; // 'direct_contact', 'platform_booking', etc.
      amount: number;
      percentage: number;
    }>;
    profitability: {
      grossProfit: number;
      netProfit: number;
      profitMargin: number;
    };
  }>>;
  
  // Geographic analytics
  getLocationAnalytics(providerId: string): Promise<ApiResponse<{
    serviceAreaPerformance: Array<{
      area: string;
      demand: number;
      competition: number;
      averagePrice: number;
      opportunity: number;
    }>;
    customerLocations: Array<{
      location: string;
      count: number;
      averageDistance: number;
    }>;
  }>>;
  
  // Time-based analytics
  getTimeAnalytics(providerId: string): Promise<ApiResponse<{
    peakHours: Array<{
      hour: number;
      activity: number;
      conversionRate: number;
    }>;
    peakDays: Array<{
      day: string;
      activity: number;
      revenue: number;
    }>;
    responseTimeImpact: {
      averageResponseTime: number;
      fastResponses: { time: number; conversionRate: number };
      slowResponses: { time: number; conversionRate: number };
    };
  }>>;
  
  // Export and reporting
  exportAnalytics(providerId: string, format: 'pdf' | 'csv' | 'xlsx', dateRange: {
    start: string;
    end: string;
  }): Promise<ApiResponse<{
    downloadUrl: string;
    expiresAt: string;
  }>>;
  
  // Benchmarking
  getBenchmarks(providerId: string): Promise<ApiResponse<{
    industryAverages: {
      viewsPerListing: number;
      contactRate: number;
      responseTime: number;
      customerSatisfaction: number;
    };
    yourPerformance: {
      viewsPerListing: number;
      contactRate: number;
      responseTime: number;
      customerSatisfaction: number;
    };
    rankInCategory: {
      rank: number;
      totalProviders: number;
      percentile: number;
    };
  }>>;
}