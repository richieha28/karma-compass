/**
 * Karma Compass — Mock Data Layer
 * Realistic hospitality intelligence data for Karma Group resorts.
 * Filter changes (resort, tier, date range) drive all dashboard updates.
 */

const KARMA_DATA = {
  // Resort filter options
  resorts: [
    { id: 'all', name: 'All Resorts' },
    { id: 'bali', name: 'Bali' },
    { id: 'goa', name: 'Goa' },
    { id: 'vietnam', name: 'Vietnam' },
    { id: 'phuket', name: 'Phuket' },
    { id: 'greece', name: 'Greece' },
  ],

  // Membership tier filter options
  tiers: [
    { id: 'all', name: 'All Tiers' },
    { id: 'platinum', name: 'Platinum' },
    { id: 'gold', name: 'Gold' },
    { id: 'silver', name: 'Silver' },
    { id: 'bronze', name: 'Bronze' },
  ],

  // Date range filter options
  dateRanges: [
    { id: '7d', name: 'Last 7 Days', multiplier: 0.25 },
    { id: '30d', name: 'Last 30 Days', multiplier: 1 },
    { id: '90d', name: 'Last 90 Days', multiplier: 2.8 },
    { id: '12m', name: 'Last 12 Months', multiplier: 11 },
    { id: 'ytd', name: 'Year to Date', multiplier: 8.5 },
  ],

  // Today's priorities — Linear-style action cards beneath executive briefing
  todaysPriorities: {
    all: [
      {
        id: 'goa-occupancy',
        title: 'Goa Occupancy',
        severity: 'high',
        severityLabel: 'High',
        action: 'Launch Gold Weekend Campaign',
      },
      {
        id: 'platinum-renewals',
        title: 'Platinum Renewals',
        severity: 'medium',
        severityLabel: 'Medium',
        action: null,
      },
      {
        id: 'spa-upsell',
        title: 'Spa Upsell',
        severity: 'low',
        severityLabel: 'Low',
        action: null,
      },
    ],
    goa: [
      {
        id: 'goa-occupancy',
        title: 'Goa Occupancy',
        severity: 'high',
        severityLabel: 'High',
        action: 'Launch Gold Weekend Campaign',
      },
      {
        id: 'weekend-gap',
        title: 'Weekend Availability',
        severity: 'high',
        severityLabel: 'High',
        action: 'Introduce weekend rate bundles',
      },
      {
        id: 'gold-engagement',
        title: 'Gold Tier Engagement',
        severity: 'medium',
        severityLabel: 'Medium',
        action: null,
      },
    ],
    bali: [
      {
        id: 'wellness-waitlist',
        title: 'Wellness Waitlist',
        severity: 'medium',
        severityLabel: 'Medium',
        action: 'Add August retreat dates',
      },
      {
        id: 'spa-upsell',
        title: 'Spa Upsell',
        severity: 'low',
        severityLabel: 'Low',
        action: null,
      },
      {
        id: 'platinum-renewals',
        title: 'Platinum Renewals',
        severity: 'low',
        severityLabel: 'Low',
        action: null,
      },
    ],
  },

  // Priority signals — "what matters now" (top 3 per view)
  priorities: {
    all: [
      { id: 'goa-target', severity: 'critical', title: 'Goa below occupancy target', detail: '64.8% vs 72% target (−7.2 pts)', owner: 'GM — Goa', deadline: 'This week', resort: 'goa' },
      { id: 'platinum-surge', severity: 'watch', title: 'Platinum redemptions surging', detail: '+14% portfolio-wide · high pre-season engagement', owner: 'Marketing', deadline: 'Review by Fri', resort: 'all' },
      { id: 'vietnam-inventory', severity: 'opportunity', title: 'Vietnam peak inventory 78% committed', detail: '22% capacity remaining · capture with Platinum perks', owner: 'GM — Vietnam', deadline: 'Next 14 days', resort: 'vietnam' },
    ],
    bali: [
      { id: 'bali-peak', severity: 'opportunity', title: 'Peak performance — 91.2% occupancy', detail: 'Highest in portfolio · benchmark for rollout', owner: 'GM — Bali', deadline: 'Document Q3', resort: 'bali' },
      { id: 'bali-wellness', severity: 'watch', title: 'Wellness waitlist forming', detail: 'August retreat dates 94% sold · add capacity', owner: 'Experiences', deadline: 'This week', resort: 'bali' },
    ],
    goa: [
      { id: 'goa-target', severity: 'critical', title: 'Occupancy 7.2 pts below target', detail: '64.8% vs 72% · weekend inventory underutilized', owner: 'GM — Goa', deadline: 'Immediate', resort: 'goa' },
      { id: 'goa-weekend', severity: 'watch', title: 'Weekend vs weekday gap', detail: 'Weekdays 78% · weekends 52% · pricing misalignment', owner: 'Revenue', deadline: 'This week', resort: 'goa' },
    ],
    vietnam: [
      { id: 'vietnam-sat', severity: 'opportunity', title: 'Highest satisfaction — 4.8/5', detail: 'Top-rated property · replicate model at Goa', owner: 'Member Experience', deadline: 'Q3 planning', resort: 'vietnam' },
      { id: 'vietnam-inventory', severity: 'watch', title: 'Peak season 78% committed', detail: 'Early-bird Platinum window recommended', owner: 'GM — Vietnam', deadline: 'Next 14 days', resort: 'vietnam' },
    ],
    phuket: [
      { id: 'phuket-family', severity: 'opportunity', title: 'Family segment +15%', detail: 'Kids club refresh driving 6.2-night avg stay', owner: 'GM — Phuket', deadline: 'Expand program', resort: 'phuket' },
      { id: 'phuket-marina', severity: 'watch', title: 'Marina add-ons +28%', detail: 'High-margin ancillary · bundle with Gold tier', owner: 'Revenue', deadline: 'This month', resort: 'phuket' },
    ],
    greece: [
      { id: 'greece-villa', severity: 'watch', title: 'Villa inventory 92% booked Jul–Aug', detail: 'Shoulder-season Platinum window needed', owner: 'GM — Greece', deadline: 'Before Jul 1', resort: 'greece' },
      { id: 'greece-eu', severity: 'opportunity', title: 'European acquisition +11%', detail: 'Strong Mediterranean positioning vs competitors', owner: 'Marketing', deadline: 'Q3 campaign', resort: 'greece' },
    ],
  },

  // Executive AI briefings — scannable structure
  executiveBriefings: {
    all: {
      headline: 'Portfolio exceeds Q2 occupancy target by 2.1 points',
      bullets: [
        'Occupancy at 78.4% across six destinations — above 76.3% Q2 target',
        'Goa trails target by 7.2 pts; Vietnam and Bali lead booking velocity',
        'Platinum redemptions up 14% — strongest pre-season engagement in 18 months',
      ],
      nextStep: 'Approve Gold Member Weekend Campaign for Goa recovery',
    },
    bali: {
      headline: 'Bali leads the portfolio at 91.2% occupancy',
      bullets: [
        'Wellness retreat bookings surged 22% post spa partnership launch',
        'Platinum members hold 38% of upcoming reservations',
        'Member satisfaction at 4.9/5 — highest in the network',
      ],
      nextStep: 'Extend sunset yoga series and add August wellness dates',
    },
    goa: {
      headline: 'Goa requires immediate occupancy recovery action',
      bullets: [
        'Occupancy at 64.8% — 7.2 points below the 72% target',
        'Gold tier booking frequency 34% below portfolio average',
        'Weekend inventory underutilized while weekday demand holds at 78%',
      ],
      nextStep: 'Launch Gold Member Weekend Campaign — est. +8% occupancy lift',
    },
    vietnam: {
      headline: 'Vietnam momentum continues with top satisfaction scores',
      bullets: [
        '86.5% occupancy with 4.8/5 member satisfaction — portfolio leader',
        'Silver-to-Gold upgrades up 18% after cultural packages launch',
        'Peak season inventory 78% committed with 22% remaining',
      ],
      nextStep: 'Deploy Platinum early-access window for remaining peak inventory',
    },
    phuket: {
      headline: 'Phuket steady at 82.1% with family segment growth',
      bullets: [
        'Family bookings up 15% following kids club refresh',
        'Average stay extended to 6.2 nights via marina add-ons',
        'Yacht charter uptake up 28% — high-margin ancillary opportunity',
      ],
      nextStep: 'Bundle marina experiences with Gold tier loyalty program',
    },
    greece: {
      headline: 'Greece ramping for Mediterranean peak season',
      bullets: [
        '79.3% occupancy with 7.1-night average stay — longest in portfolio',
        'European member acquisition grew 11% quarter-over-quarter',
        'Villa inventory 92% booked for July–August peak',
      ],
      nextStep: 'Open Platinum early-access for September shoulder season',
    },
  },

  // KPI comparison context — delta vs prior period, targets
  kpiContext: {
    all: {
      activeMembers: { delta: 2.4, deltaLabel: 'vs prior 30d', target: null, positive: true },
      upcomingBookings: { delta: 8.1, deltaLabel: 'vs prior 30d', target: null, positive: true },
      occupancy: { delta: 2.1, deltaLabel: 'vs Q2 target', target: 76.3, positive: true },
      rewardPointsRedeemed: { delta: 14.0, deltaLabel: 'vs prior 30d', target: null, positive: true },
      avgStayDuration: { delta: 0.3, deltaLabel: 'vs prior 30d', target: 5.5, positive: true },
      satisfactionScore: { delta: 0.2, deltaLabel: 'vs prior 30d', target: 4.5, positive: true },
    },
    bali: {
      activeMembers: { delta: 3.1, deltaLabel: 'vs prior 30d', target: null, positive: true },
      upcomingBookings: { delta: 22.0, deltaLabel: 'vs prior 30d', target: null, positive: true },
      occupancy: { delta: 4.8, deltaLabel: 'vs target', target: 85.0, positive: true },
      rewardPointsRedeemed: { delta: 18.2, deltaLabel: 'vs prior 30d', target: null, positive: true },
      avgStayDuration: { delta: 0.6, deltaLabel: 'vs prior 30d', target: 5.5, positive: true },
      satisfactionScore: { delta: 0.4, deltaLabel: 'vs prior 30d', target: 4.5, positive: true },
    },
    goa: {
      activeMembers: { delta: 0.8, deltaLabel: 'vs prior 30d', target: null, positive: true },
      upcomingBookings: { delta: -12.4, deltaLabel: 'vs prior 30d', target: null, positive: false },
      occupancy: { delta: -7.2, deltaLabel: 'vs target', target: 72.0, positive: false },
      rewardPointsRedeemed: { delta: -5.1, deltaLabel: 'vs prior 30d', target: null, positive: false },
      avgStayDuration: { delta: -0.4, deltaLabel: 'vs prior 30d', target: 5.5, positive: false },
      satisfactionScore: { delta: -0.3, deltaLabel: 'vs prior 30d', target: 4.5, positive: false },
    },
    vietnam: {
      activeMembers: { delta: 2.8, deltaLabel: 'vs prior 30d', target: null, positive: true },
      upcomingBookings: { delta: 15.6, deltaLabel: 'vs prior 30d', target: null, positive: true },
      occupancy: { delta: 3.4, deltaLabel: 'vs target', target: 82.0, positive: true },
      rewardPointsRedeemed: { delta: 11.3, deltaLabel: 'vs prior 30d', target: null, positive: true },
      avgStayDuration: { delta: 0.2, deltaLabel: 'vs prior 30d', target: 5.5, positive: true },
      satisfactionScore: { delta: 0.3, deltaLabel: 'vs prior 30d', target: 4.5, positive: true },
    },
    phuket: {
      activeMembers: { delta: 1.9, deltaLabel: 'vs prior 30d', target: null, positive: true },
      upcomingBookings: { delta: 9.4, deltaLabel: 'vs prior 30d', target: null, positive: true },
      occupancy: { delta: 1.8, deltaLabel: 'vs target', target: 80.0, positive: true },
      rewardPointsRedeemed: { delta: 7.2, deltaLabel: 'vs prior 30d', target: null, positive: true },
      avgStayDuration: { delta: 0.5, deltaLabel: 'vs prior 30d', target: 5.5, positive: true },
      satisfactionScore: { delta: 0.1, deltaLabel: 'vs prior 30d', target: 4.5, positive: true },
    },
    greece: {
      activeMembers: { delta: 2.2, deltaLabel: 'vs prior 30d', target: null, positive: true },
      upcomingBookings: { delta: 11.0, deltaLabel: 'vs prior 30d', target: null, positive: true },
      occupancy: { delta: 2.6, deltaLabel: 'vs target', target: 76.0, positive: true },
      rewardPointsRedeemed: { delta: 9.8, deltaLabel: 'vs prior 30d', target: null, positive: true },
      avgStayDuration: { delta: 0.8, deltaLabel: 'vs prior 30d', target: 5.5, positive: true },
      satisfactionScore: { delta: 0.1, deltaLabel: 'vs prior 30d', target: 4.5, positive: true },
    },
  },

  // Base KPI values per resort (multiplied by tier & date range modifiers)
  kpiBase: {
    all: {
      activeMembers: 12847,
      upcomingBookings: 3842,
      occupancy: 78.4,
      rewardPointsRedeemed: 2840000,
      avgStayDuration: 5.8,
      satisfactionScore: 4.6,
    },
    bali: {
      activeMembers: 2847,
      upcomingBookings: 892,
      occupancy: 91.2,
      rewardPointsRedeemed: 624000,
      avgStayDuration: 6.4,
      satisfactionScore: 4.9,
    },
    goa: {
      activeMembers: 1923,
      upcomingBookings: 412,
      occupancy: 64.8,
      rewardPointsRedeemed: 318000,
      avgStayDuration: 4.9,
      satisfactionScore: 4.2,
    },
    vietnam: {
      activeMembers: 2156,
      upcomingBookings: 678,
      occupancy: 86.5,
      rewardPointsRedeemed: 512000,
      avgStayDuration: 5.6,
      satisfactionScore: 4.8,
    },
    phuket: {
      activeMembers: 2634,
      upcomingBookings: 734,
      occupancy: 82.1,
      rewardPointsRedeemed: 478000,
      avgStayDuration: 6.2,
      satisfactionScore: 4.7,
    },
    greece: {
      activeMembers: 2287,
      upcomingBookings: 612,
      occupancy: 79.3,
      rewardPointsRedeemed: 445000,
      avgStayDuration: 7.1,
      satisfactionScore: 4.6,
    },
  },

  // Tier modifiers — adjust KPIs when a specific tier is selected
  tierModifiers: {
    all: { members: 1, bookings: 1, occupancy: 1, points: 1, duration: 1, satisfaction: 1 },
    platinum: { members: 0.12, bookings: 0.28, occupancy: 1.08, points: 0.42, duration: 1.15, satisfaction: 1.04 },
    gold: { members: 0.28, bookings: 0.35, occupancy: 1.02, points: 0.31, duration: 1.08, satisfaction: 1.02 },
    silver: { members: 0.35, bookings: 0.24, occupancy: 0.96, points: 0.18, duration: 0.95, satisfaction: 0.98 },
    bronze: { members: 0.25, bookings: 0.13, occupancy: 0.88, points: 0.09, duration: 0.88, satisfaction: 0.94 },
  },

  // Chart data — membership growth (monthly labels)
  membershipGrowth: {
    all: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      data: [10200, 10580, 10920, 11240, 11580, 11890, 12150, 12420, 12680, 12847, 12920, 13100],
    },
    bali: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      data: [2280, 2340, 2410, 2480, 2550, 2610, 2680, 2720, 2780, 2820, 2847, 2890],
    },
    goa: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      data: [1680, 1720, 1750, 1780, 1810, 1840, 1860, 1880, 1895, 1910, 1923, 1940],
    },
    vietnam: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      data: [1820, 1880, 1930, 1980, 2020, 2060, 2090, 2110, 2130, 2145, 2156, 2180],
    },
    phuket: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      data: [2180, 2240, 2300, 2360, 2420, 2480, 2540, 2580, 2610, 2625, 2634, 2660],
    },
    greece: {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      data: [1920, 1980, 2040, 2100, 2150, 2190, 2220, 2250, 2270, 2280, 2287, 2310],
    },
  },

  // Bookings by resort — doughnut chart (only meaningful for "all" view)
  bookingsByResort: {
    labels: ['Bali', 'Goa', 'Vietnam', 'Phuket', 'Greece'],
    data: [892, 412, 678, 734, 612],
    colors: ['#D4AF37', '#C9A227', '#B8960C', '#E8C547', '#A8891A'],
  },

  // Occupancy trend — weekly bars
  occupancyTrend: {
    all: {
      labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
      data: [74.2, 75.8, 76.4, 77.1, 77.8, 78.0, 78.2, 78.4],
    },
    bali: {
      labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
      data: [86.4, 87.8, 88.6, 89.2, 90.1, 90.6, 91.0, 91.2],
    },
    goa: {
      labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
      data: [58.2, 59.8, 61.2, 62.4, 63.1, 63.8, 64.2, 64.8],
    },
    vietnam: {
      labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
      data: [82.1, 83.4, 84.2, 85.0, 85.6, 86.0, 86.3, 86.5],
    },
    phuket: {
      labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
      data: [78.4, 79.2, 80.1, 80.8, 81.4, 81.8, 82.0, 82.1],
    },
    greece: {
      labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'],
      data: [72.8, 74.2, 75.6, 76.8, 77.6, 78.4, 79.0, 79.3],
    },
  },

  // Membership tier distribution
  tierDistribution: {
    all: { labels: ['Platinum', 'Gold', 'Silver', 'Bronze'], data: [1542, 3598, 4496, 3211] },
    bali: { labels: ['Platinum', 'Gold', 'Silver', 'Bronze'], data: [342, 798, 996, 711] },
    goa: { labels: ['Platinum', 'Gold', 'Silver', 'Bronze'], data: [231, 538, 673, 481] },
    vietnam: { labels: ['Platinum', 'Gold', 'Silver', 'Bronze'], data: [259, 604, 754, 539] },
    phuket: { labels: ['Platinum', 'Gold', 'Silver', 'Bronze'], data: [316, 737, 921, 660] },
    greece: { labels: ['Platinum', 'Gold', 'Silver', 'Bronze'], data: [274, 640, 800, 573] },
  },

  // AI insights — dynamic recommendations per resort
  aiInsights: {
    all: [
      {
        id: 'insight-goa-occupancy',
        type: 'alert',
        title: 'Goa Occupancy Below Target',
        body: 'Goa is tracking 7.2 points below the 72% occupancy target. Weekend inventory remains underutilized.',
        action: 'Recommend Gold Member Weekend Campaign',
        impact: 'Estimated occupancy improvement +8%',
        confidence: 91,
        revenueImpact: '$240K projected',
        primaryAction: 'Approve Campaign',
        secondaryAction: 'Assign to GM — Goa',
      },
      {
        id: 'insight-platinum-surge',
        type: 'opportunity',
        title: 'Platinum Engagement Surge',
        body: 'Platinum redemptions up 14% portfolio-wide. High engagement signals readiness for exclusive experiences.',
        action: 'Launch Platinum Preview Events',
        impact: 'Projected retention lift +5%',
        confidence: 87,
        revenueImpact: '$180K retention value',
        primaryAction: 'Approve Events',
        secondaryAction: 'View Members',
      },
      {
        id: 'insight-vietnam-upgrade',
        type: 'insight',
        title: 'Vietnam Upgrade Momentum',
        body: 'Silver-to-Gold tier upgrades rose 18% after cultural experience packages launched.',
        action: 'Extend package to Phuket & Greece',
        impact: 'Estimated tier upgrade revenue +$420K',
        confidence: 84,
        revenueImpact: '$420K upgrade revenue',
        primaryAction: 'Approve Rollout',
        secondaryAction: 'View Analysis',
      },
    ],
    bali: [
      {
        type: 'success',
        title: 'Peak Performance Achieved',
        body: 'Bali leads the portfolio at 91.2% occupancy with 4.9/5 satisfaction — highest in the network.',
        action: 'Document best practices for cross-property rollout',
        impact: 'Portfolio benchmark established',
      },
      {
        type: 'opportunity',
        title: 'Wellness Retreat Demand',
        body: 'Spa partnership drove 22% booking surge. Waitlist forming for August wellness weeks.',
        action: 'Add 2 additional wellness retreat dates',
        impact: 'Revenue uplift +$180K',
      },
    ],
    goa: [
      {
        id: 'insight-goa-target',
        type: 'alert',
        title: 'Goa Occupancy Below Target',
        body: 'Current occupancy at 64.8% vs. 72% target. Gold tier booking frequency 34% below average.',
        action: 'Recommend Gold Member Weekend Campaign',
        impact: 'Estimated occupancy improvement +8%',
        confidence: 93,
        revenueImpact: '$240K projected',
        primaryAction: 'Approve Campaign',
        secondaryAction: 'Assign to GM — Goa',
      },
      {
        id: 'insight-goa-weekend',
        type: 'insight',
        title: 'Weekday vs Weekend Gap',
        body: 'Weekday occupancy at 78% but weekends only 52%. Pricing and packaging misalignment detected.',
        action: 'Introduce weekend member rate bundles',
        impact: 'Weekend occupancy lift +12%',
        confidence: 86,
        revenueImpact: '$95K incremental',
        primaryAction: 'Approve Pricing',
        secondaryAction: 'Assign to Revenue',
      },
    ],
    vietnam: [
      {
        type: 'success',
        title: 'Highest Satisfaction Score',
        body: 'Vietnam at 4.8/5 — top-rated property. Cultural packages driving tier upgrades.',
        action: 'Replicate experience model at Goa',
        impact: 'Cross-property satisfaction +0.3 pts',
      },
      {
        type: 'opportunity',
        title: 'Peak Season Commitment',
        body: '78% of peak inventory committed. Early-bird Platinum perks could capture remaining 22%.',
        action: 'Deploy Platinum early-access window',
        impact: 'Additional bookings +145',
      },
    ],
    phuket: [
      {
        type: 'insight',
        title: 'Family Segment Growth',
        body: 'Kids club refresh drove 15% increase in family bookings. Average stay extended to 6.2 nights.',
        action: 'Launch family loyalty bonus program',
        impact: 'Member lifetime value +11%',
      },
      {
        type: 'opportunity',
        title: 'Marina Add-On Uptake',
        body: 'Yacht charter bookings up 28%. High-margin ancillary revenue opportunity.',
        action: 'Bundle marina experiences with Gold tier',
        impact: 'Ancillary revenue +$95K',
      },
    ],
    greece: [
      {
        type: 'opportunity',
        title: 'European Market Expansion',
        body: 'New member acquisition from European markets grew 11%. Villa inventory 92% booked Jul–Aug.',
        action: 'Platinum early-access for September',
        impact: 'Shoulder-season occupancy +6%',
      },
      {
        type: 'insight',
        title: 'Extended Stay Trend',
        body: 'Average stay duration at 7.1 nights — longest in portfolio. Mediterranean season positioning strong.',
        action: 'Create 10-night Mediterranean journey package',
        impact: 'Booking value +$240K',
      },
    ],
  },

  // Recent member activity timeline
  memberActivity: {
    all: [
      { name: 'Sarah Chen', initials: 'SC', avatar: '#D4AF37', activity: 'Redeemed 12,000 points for Bali villa upgrade', time: '2 min ago', tier: 'Platinum' },
      { name: 'James Morrison', initials: 'JM', avatar: '#C9A227', activity: 'Booked 5-night stay at Karma Halkidiki, Greece', time: '18 min ago', tier: 'Gold' },
      { name: 'Priya Sharma', initials: 'PS', avatar: '#B8960C', activity: 'Upgraded from Silver to Gold membership', time: '42 min ago', tier: 'Gold' },
      { name: 'Michael Torres', initials: 'MT', avatar: '#E8C547', activity: 'Completed member satisfaction survey — 5/5 rating', time: '1 hr ago', tier: 'Platinum' },
      { name: 'Emma Watson', initials: 'EW', avatar: '#A8891A', activity: 'Cancelled Phuket booking, rebooked Vietnam', time: '2 hrs ago', tier: 'Silver' },
      { name: 'David Kim', initials: 'DK', avatar: '#D4AF37', activity: 'Referral accepted — new Bronze member joined', time: '3 hrs ago', tier: 'Gold' },
    ],
    bali: [
      { name: 'Sarah Chen', initials: 'SC', avatar: '#D4AF37', activity: 'Redeemed 12,000 points for villa upgrade at Karma Beach', time: '2 min ago', tier: 'Platinum' },
      { name: 'Lisa Park', initials: 'LP', avatar: '#C9A227', activity: 'Booked wellness retreat package — 7 nights', time: '35 min ago', tier: 'Platinum' },
      { name: 'Robert Walsh', initials: 'RW', avatar: '#B8960C', activity: 'Extended stay by 2 nights via mobile app', time: '1 hr ago', tier: 'Gold' },
      { name: 'Anna Kowalski', initials: 'AK', avatar: '#E8C547', activity: 'Left 5-star review for sunset yoga experience', time: '2 hrs ago', tier: 'Gold' },
    ],
    goa: [
      { name: 'Raj Patel', initials: 'RP', avatar: '#D4AF37', activity: 'Inquired about weekend availability — Gold tier', time: '8 min ago', tier: 'Gold' },
      { name: 'Sophie Laurent', initials: 'SL', avatar: '#C9A227', activity: 'Viewed Goa property page 3 times this week', time: '45 min ago', tier: 'Silver' },
      { name: 'Tom Bradley', initials: 'TB', avatar: '#B8960C', activity: 'Abandoned booking at checkout — price sensitivity', time: '1.5 hrs ago', tier: 'Bronze' },
      { name: 'Nina Hoffmann', initials: 'NH', avatar: '#E8C547', activity: 'Requested callback for group booking (8 guests)', time: '3 hrs ago', tier: 'Gold' },
    ],
    vietnam: [
      { name: 'Priya Sharma', initials: 'PS', avatar: '#D4AF37', activity: 'Booked cultural experience package — 6 nights', time: '12 min ago', tier: 'Gold' },
      { name: 'Chris Nguyen', initials: 'CN', avatar: '#C9A227', activity: 'Upgraded from Silver to Gold at checkout', time: '28 min ago', tier: 'Gold' },
      { name: 'Helen Brooks', initials: 'HB', avatar: '#B8960C', activity: 'Redeemed 8,500 points for spa credit', time: '1 hr ago', tier: 'Platinum' },
      { name: 'Mark Stevens', initials: 'MS', avatar: '#E8C547', activity: 'Referred colleague — referral bonus pending', time: '2 hrs ago', tier: 'Silver' },
    ],
    phuket: [
      { name: 'Emma Watson', initials: 'EW', avatar: '#D4AF37', activity: 'Booked family suite with kids club add-on', time: '22 min ago', tier: 'Silver' },
      { name: 'David Kim', initials: 'DK', avatar: '#C9A227', activity: 'Added yacht charter to existing reservation', time: '55 min ago', tier: 'Gold' },
      { name: 'Jennifer Lee', initials: 'JL', avatar: '#B8960C', activity: 'Extended stay from 5 to 7 nights', time: '1.5 hrs ago', tier: 'Platinum' },
      { name: 'Alex Turner', initials: 'AT', avatar: '#E8C547', activity: 'Completed marina experience survey — 4.8/5', time: '3 hrs ago', tier: 'Gold' },
    ],
    greece: [
      { name: 'James Morrison', initials: 'JM', avatar: '#D4AF37', activity: 'Booked 5-night villa stay at Karma Halkidiki', time: '18 min ago', tier: 'Gold' },
      { name: 'Isabella Rossi', initials: 'IR', avatar: '#C9A227', activity: 'Reserved September shoulder-season dates', time: '40 min ago', tier: 'Platinum' },
      { name: 'Peter Hansen', initials: 'PH', avatar: '#B8960C', activity: 'Joined from European referral program', time: '2 hrs ago', tier: 'Bronze' },
      { name: 'Maria Santos', initials: 'MS', avatar: '#E8C547', activity: 'Redeemed points for Mediterranean dining package', time: '4 hrs ago', tier: 'Gold' },
    ],
  },

  // Property performance cards
  properties: [
    {
      id: 'bali',
      name: 'Bali',
      subtitle: 'Karma Beach',
      image: '🏝️',
      occupancy: 91.2,
      bookings: 892,
      growth: 12.4,
      trend: 'up',
    },
    {
      id: 'goa',
      name: 'Goa',
      subtitle: 'Karma Royal',
      image: '🌴',
      occupancy: 64.8,
      bookings: 412,
      growth: -3.2,
      trend: 'down',
    },
    {
      id: 'vietnam',
      name: 'Vietnam',
      subtitle: 'Karma Cay Tre',
      image: '🏯',
      occupancy: 86.5,
      bookings: 678,
      growth: 18.6,
      trend: 'up',
    },
    {
      id: 'phuket',
      name: 'Phuket',
      subtitle: 'Karma Royal Boat Lagoon',
      image: '⛵',
      occupancy: 82.1,
      bookings: 734,
      growth: 8.9,
      trend: 'up',
    },
    {
      id: 'greece',
      name: 'Greece',
      subtitle: 'Karma Halkidiki',
      image: '🏛️',
      occupancy: 79.3,
      bookings: 612,
      growth: 11.2,
      trend: 'up',
    },
  ],
};

/**
 * Computes filtered KPI values based on current filter state.
 * @param {string} resortId - Selected resort id
 * @param {string} tierId - Selected tier id
 * @param {string} dateRangeId - Selected date range id
 * @returns {Object} Computed KPI metrics
 */
function getFilteredKPIs(resortId, tierId, dateRangeId) {
  const base = KARMA_DATA.kpiBase[resortId] || KARMA_DATA.kpiBase.all;
  const tierMod = KARMA_DATA.tierModifiers[tierId] || KARMA_DATA.tierModifiers.all;
  const dateRange = KARMA_DATA.dateRanges.find((d) => d.id === dateRangeId);
  const dateMult = dateRange ? dateRange.multiplier : 1;

  return {
    activeMembers: Math.round(base.activeMembers * tierMod.members),
    upcomingBookings: Math.round(base.upcomingBookings * tierMod.bookings * Math.min(dateMult / 3, 1.5)),
    occupancy: Math.round(base.occupancy * tierMod.occupancy * 10) / 10,
    rewardPointsRedeemed: Math.round(base.rewardPointsRedeemed * tierMod.points * (dateMult / 3)),
    avgStayDuration: Math.round(base.avgStayDuration * tierMod.duration * 10) / 10,
    satisfactionScore: Math.round(base.satisfactionScore * tierMod.satisfaction * 10) / 10,
  };
}

/**
 * Returns membership growth chart data trimmed to date range.
 */
function getFilteredMembershipGrowth(resortId, dateRangeId) {
  const source = KARMA_DATA.membershipGrowth[resortId] || KARMA_DATA.membershipGrowth.all;
  const sliceMap = { '7d': 2, '30d': 4, '90d': 6, '12m': 12, 'ytd': 8 };
  const sliceCount = sliceMap[dateRangeId] || 12;
  return {
    labels: source.labels.slice(-sliceCount),
    data: source.data.slice(-sliceCount),
  };
}

/**
 * Returns occupancy trend data trimmed to date range.
 */
function getFilteredOccupancyTrend(resortId, dateRangeId) {
  const source = KARMA_DATA.occupancyTrend[resortId] || KARMA_DATA.occupancyTrend.all;
  const sliceMap = { '7d': 2, '30d': 4, '90d': 6, '12m': 8, 'ytd': 6 };
  const sliceCount = sliceMap[dateRangeId] || 8;
  return {
    labels: source.labels.slice(-sliceCount),
    data: source.data.slice(-sliceCount),
  };
}

/**
 * Returns tier distribution filtered by tier selection.
 */
function getFilteredTierDistribution(resortId, tierId) {
  const source = KARMA_DATA.tierDistribution[resortId] || KARMA_DATA.tierDistribution.all;
  if (tierId === 'all') return source;

  const tierIndex = { platinum: 0, gold: 1, silver: 2, bronze: 3 };
  const idx = tierIndex[tierId];
  if (idx === undefined) return source;

  // Highlight selected tier — show only that tier's slice prominently
  return {
    labels: [source.labels[idx]],
    data: [source.data[idx]],
  };
}

/**
 * Returns today's priority cards for the current resort view.
 */
function getTodaysPriorities(resortId) {
  return KARMA_DATA.todaysPriorities[resortId] || KARMA_DATA.todaysPriorities.all;
}

/**
 * Returns priority signals for the current resort view.
 */
function getPriorities(resortId) {
  return KARMA_DATA.priorities[resortId] || KARMA_DATA.priorities.all;
}

/**
 * Generates a resort-aware AI executive briefing from live KPI data.
 * @returns {{ scope: string, headline: string, bullets: string[], nextStep: string }}
 */
function generateExecutiveBriefing(resortId, tierId, dateRangeId) {
  const kpis = getFilteredKPIs(resortId, tierId, dateRangeId);
  const ctx = getKPIContext(resortId);
  const resort = KARMA_DATA.resorts.find((r) => r.id === resortId);
  const scope = resort?.name || 'All Resorts';
  const property = KARMA_DATA.properties.find((p) => p.id === resortId);
  const occ = kpis.occupancy.toFixed(1);
  const sat = kpis.satisfactionScore.toFixed(1);

  if (resortId === 'all') {
    const leader = [...KARMA_DATA.properties].sort((a, b) => b.occupancy - a.occupancy)[0];
    const laggard = [...KARMA_DATA.properties].sort((a, b) => a.occupancy - b.occupancy)[0];
    const occDelta = ctx.occupancy?.delta ?? 2.1;
    const sign = occDelta >= 0 ? '+' : '';

    return {
      scope,
      headline: `Portfolio at ${occ}% occupancy — ${sign}${occDelta} pts vs Q2 target`,
      bullets: [
        `${leader.name} leads the network at ${leader.occupancy}% occupancy.`,
        `${laggard.name} trails at ${laggard.occupancy}% — recovery action recommended.`,
        `Platinum redemptions up ${Math.abs(ctx.rewardPointsRedeemed?.delta ?? 14)}% — strongest engagement in 18 months.`,
      ],
      nextStep: 'Approve Gold Member Weekend Campaign for Goa recovery',
    };
  }

  const resortBriefings = {
    bali: {
      headline: `Bali occupancy at ${occ}% — exceptionally strong`,
      bullets: [
        `Occupancy remains exceptionally strong at ${occ}%.`,
        'Premium villas are nearing capacity.',
        'Recommend upselling spa experiences.',
      ],
      nextStep: 'Launch premium spa upsell packages for villa guests',
    },
    goa: {
      headline: `Goa occupancy at ${occ}% — below target`,
      bullets: [
        'Occupancy has declined this week.',
        'Weekend inventory remains available.',
        'Recommend Gold Member campaigns.',
      ],
      nextStep: 'Launch Gold Member Weekend Campaign — est. +8% occupancy lift',
    },
    vietnam: {
      headline: `Vietnam at ${occ}% with wellness momentum`,
      bullets: [
        'Wellness packages continue to outperform.',
        'Repeat visitors have increased.',
        `${sat}/5 satisfaction — highest-rated property in the portfolio.`,
      ],
      nextStep: 'Deploy Platinum early-access for remaining peak inventory',
    },
    phuket: {
      headline: `Phuket steady at ${occ}% with family segment growth`,
      bullets: [
        `Family bookings up ${Math.abs(property?.growth ?? 8.9)}% following kids club refresh.`,
        `Average stay extended to ${kpis.avgStayDuration.toFixed(1)} nights via marina add-ons.`,
        'Marina charter uptake rising — high-margin ancillary opportunity.',
      ],
      nextStep: 'Bundle marina experiences with Gold tier loyalty program',
    },
    greece: {
      headline: `Greece at ${occ}% ahead of Mediterranean peak`,
      bullets: [
        `Villa inventory ${property?.occupancy ?? 79}% committed for July–August.`,
        `European member acquisition grew ${Math.abs(property?.growth ?? 11)}% quarter-over-quarter.`,
        `${kpis.avgStayDuration.toFixed(1)}-night average stay — longest in the portfolio.`,
      ],
      nextStep: 'Open Platinum early-access for September shoulder season',
    },
  };

  const briefing = resortBriefings[resortId];
  if (briefing) return { scope, ...briefing };

  return {
    scope,
    headline: KARMA_DATA.executiveBriefings.all.headline,
    bullets: [...KARMA_DATA.executiveBriefings.all.bullets],
    nextStep: KARMA_DATA.executiveBriefings.all.nextStep,
  };
}

/**
 * Returns KPI comparison context (delta, target) for the resort.
 */
function getKPIContext(resortId) {
  return KARMA_DATA.kpiContext[resortId] || KARMA_DATA.kpiContext.all;
}

/**
 * Returns AI insights with defaults for workflow fields.
 */
function getAIInsights(resortId) {
  const raw = KARMA_DATA.aiInsights[resortId] || KARMA_DATA.aiInsights.all;
  return raw.map((item, i) => ({
    ...item,
    id: item.id || `${resortId}-${i}`,
    confidence: item.confidence ?? 85,
    revenueImpact: item.revenueImpact ?? item.impact,
    primaryAction: item.primaryAction ?? 'Approve',
    secondaryAction: item.secondaryAction ?? 'Assign to GM',
  }));
}

/**
 * Returns member activity filtered by tier.
 */
function getFilteredActivity(resortId, tierId) {
  const activities = KARMA_DATA.memberActivity[resortId] || KARMA_DATA.memberActivity.all;
  if (tierId === 'all') return activities;
  const tierName = KARMA_DATA.tiers.find((t) => t.id === tierId)?.name;
  return activities.filter((a) => a.tier === tierName);
}
