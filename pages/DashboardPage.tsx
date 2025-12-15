import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend, AreaChart, Area, ComposedChart 
} from 'recharts';
import { 
  Trophy, TrendingUp, Users, FileText, Box, Target, Download, Eye, 
  Star, ThumbsUp, Activity, Award, Crown, Zap, LayoutGrid, Briefcase, X, ArrowUpRight, Filter, ChevronRight, Scale, AlertTriangle, Percent, Heart, MessageSquare, DollarSign, Smile, Frown
} from 'lucide-react';

type DashboardTab = 'overview' | 'solutions' | 'apps' | 'cases' | 'reviews' | 'resources';

const COLORS = ['#3370ff', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#ff7875'];
const QUALITY_COLORS = ['#3b82f6', '#8b5cf6', '#10b981']; // Blue, Purple, Emerald

// --- Types for Drill Down ---
interface MetricHistory {
  date: string;
  value: number;
}

interface MetricBreakdown {
  id: string;
  name: string;
  value: string | number;
  subValue?: string;
  trend?: 'up' | 'down' | 'flat';
  tag?: string; // For Industry/Product tags
}

interface DrillDownData {
  title: string;
  description: string;
  total: string;
  trend: string;
  history: MetricHistory[];
  breakdown: MetricBreakdown[];
  breakdownLabel: string;
  extraInfo?: string;
}

const DashboardPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('overview');
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);

  // --- MOCK DATA FOR DRILL DOWN ---
  const DRILL_DOWN_DATABASE: Record<string, DrillDownData> = {
    // --- Overview & Solutions Engagement ---
    'solutions_engagement': {
      title: '方案互动热度 (Engagement)',
      description: '综合统计方案的浏览、点赞、收藏及评论数据，反映方案在组织内的流通与受欢迎程度。',
      total: '158.2K',
      trend: '+18%',
      history: [
        { date: '7月', value: 12000 }, { date: '8月', value: 13500 }, { date: '9月', value: 15800 },
        { date: '10月', value: 18000 }, { date: '11月', value: 22000 }, { date: '12月', value: 25000 }
      ],
      breakdownLabel: '各行业互动分布',
      breakdown: [
        { id: '1', name: '大制造', value: '45%', subValue: '7.1K 互动', tag: '行业' },
        { id: '2', name: '互联网', value: '25%', subValue: '3.9K 互动', tag: '行业' },
        { id: '3', name: '大消费', value: '18%', subValue: '2.8K 互动', tag: '行业' },
        { id: '4', name: '金融', value: '12%', subValue: '1.9K 互动', tag: '行业' }
      ]
    },
    'solutions_views': {
      title: '方案浏览量 (Views)',
      description: '方案详情页被访问的独立次数 (UV) 及总次数 (PV)。',
      total: '128.5K',
      trend: '+24%',
      history: [{ date: '7月', value: 80000 }, { date: '8月', value: 92000 }, { date: '9月', value: 98000 }, { date: '10月', value: 105000 }, { date: '11月', value: 118000 }, { date: '12月', value: 128500 }],
      breakdownLabel: '热门浏览方案 Top 5',
      breakdown: [
        { id: '1', name: '汽车IPD研发协同', value: '12.5k', subValue: '大制造', tag: 'Top 1' },
        { id: '2', name: '互联网敏捷办公', value: '9.8k', subValue: '互联网', tag: 'Top 2' },
        { id: '3', name: '新零售门店巡检', value: '8.2k', subValue: '大消费', tag: 'Top 3' },
        { id: '4', name: '金融合规营销', value: '6.5k', subValue: '金融', tag: 'Top 4' },
        { id: '5', name: '化工安全生产', value: '5.1k', subValue: '能源', tag: 'Top 5' }
      ]
    },
    'solutions_favorites': {
      title: '方案收藏量 (Favorites)',
      description: '被用户添加到收藏夹的次数，反映方案的复用价值与长期参考价值。',
      total: '3,420',
      trend: '+12%',
      history: [{ date: '7月', value: 2000 }, { date: '8月', value: 2200 }, { date: '9月', value: 2500 }, { date: '10月', value: 2800 }, { date: '11月', value: 3100 }, { date: '12月', value: 3420 }],
      breakdownLabel: '高收藏产品维度',
      breakdown: [
        { id: '1', name: '多维表格', value: '1,200', subValue: '工具类', tag: 'Product' },
        { id: '2', name: '飞书项目', value: '850', subValue: '研发类', tag: 'Product' },
        { id: '3', name: '飞书文档', value: '620', subValue: '知识库', tag: 'Product' }
      ]
    },

    // --- Solutions Quality ---
    'solutions_quality_score': {
      title: '方案综合质量分',
      description: '基于 AI 智能评分 (50%权重) 与 用户评分 (50%权重) 加权计算得出的综合指标。',
      total: '85.4',
      trend: '+2.1',
      history: [{ date: '7月', value: 78.5 }, { date: '8月', value: 80.2 }, { date: '9月', value: 81.5 }, { date: '10月', value: 83.0 }, { date: '11月', value: 84.2 }, { date: '12月', value: 85.4 }],
      breakdownLabel: '各行业平均质量分',
      breakdown: [
        { id: '1', name: '大制造', value: '88.5', subValue: 'AI: 90 | User: 87', trend: 'up' },
        { id: '2', name: '大消费', value: '86.2', subValue: 'AI: 85 | User: 87', trend: 'flat' },
        { id: '3', name: '互联网', value: '84.0', subValue: 'AI: 82 | User: 86', trend: 'flat' },
        { id: '4', name: '金融', value: '81.5', subValue: 'AI: 80 | User: 83', trend: 'down' }
      ]
    },
    'solutions_reviews_count': {
      title: '评论与反馈数量',
      description: '收到的有效文字评论总数，包含提问、建议与反馈。',
      total: '1,250条',
      trend: '+45条',
      history: [{ date: '7月', value: 800 }, { date: '8月', value: 900 }, { date: '9月', value: 1000 }, { date: '10月', value: 1100 }, { date: '11月', value: 1200 }, { date: '12月', value: 1250 }],
      breakdownLabel: '好评/差评分布',
      breakdown: [
        { id: '1', name: '好评 (4-5星)', value: '850', subValue: '占比 68%', tag: 'Positive' },
        { id: '2', name: '中评 (3星)', value: '280', subValue: '占比 22.4%', tag: 'Neutral' },
        { id: '3', name: '差评 (1-2星)', value: '120', subValue: '占比 9.6%', tag: 'Negative' }
      ]
    },

    // --- Market Performance (AMEI) ---
    'market_asset': {
      title: '业绩基本面 (Asset)',
      description: '统计方案关联的赢单商机总金额 (Estimated Contract Value)。',
      total: '¥2.4亿',
      trend: '+15%',
      history: [{ date: '7月', value: 120 }, { date: '8月', value: 145 }, { date: '9月', value: 180 }, { date: '10月', value: 200 }, { date: '11月', value: 220 }, { date: '12月', value: 240 }],
      breakdownLabel: '高产出场景 (Top Scenarios)',
      breakdown: [
        { id: '1', name: '研发管理', value: '¥8,500W', subValue: '大制造/互联网', tag: 'Scenario' },
        { id: '2', name: '渠道营销', value: '¥5,200W', subValue: '大消费/制造', tag: 'Scenario' },
        { id: '3', name: '安全生产', value: '¥3,800W', subValue: '能源/制造', tag: 'Scenario' }
      ]
    },
    'market_momentum': {
      title: '市场动能 (Momentum)',
      description: '基于方案的新增线索数与商机转化速度计算的动能指数。',
      total: '458',
      trend: '+12%',
      history: [{ date: '7月', value: 300 }, { date: '8月', value: 320 }, { date: '9月', value: 360 }, { date: '10月', value: 400 }, { date: '11月', value: 430 }, { date: '12月', value: 458 }],
      breakdownLabel: '高增长潜力方案',
      breakdown: [
        { id: '1', name: '消费电子DMS', value: 'High', subValue: '环比增长 30%', tag: 'Hot' },
        { id: '2', name: 'AI知识库', value: 'Med', subValue: '环比增长 15%', tag: 'Warm' }
      ]
    },
    'winning_cases_count': {
      title: '赢单案例数量',
      description: '基于该方案成功赢单并沉淀为标杆案例的数量。',
      total: '128个',
      trend: '+12个',
      history: [{ date: '7月', value: 80 }, { date: '8月', value: 90 }, { date: '9月', value: 98 }, { date: '10月', value: 108 }, { date: '11月', value: 116 }, { date: '12月', value: 128 }],
      breakdownLabel: '近期新增赢单',
      breakdown: [
        { id: '1', name: '未来汽车集团', value: '¥1200W', subValue: '汽车IPD方案', tag: 'Win' },
        { id: '2', name: '小米之家', value: '¥450W', subValue: 'DMS渠道方案', tag: 'Win' },
        { id: '3', name: '元气森林', value: '¥200W', subValue: '门店巡检方案', tag: 'Win' }
      ]
    },

    // --- Apps ---
    'apps_active_instances': {
      title: '活跃实例数',
      description: '当前正在运行且过去7天有数据交互的客户应用实例。',
      total: '842',
      trend: '+8%',
      history: [{ date: '7月', value: 500 }, { date: '8月', value: 580 }, { date: '9月', value: 650 }, { date: '10月', value: 720 }, { date: '11月', value: 780 }, { date: '12月', value: 842 }],
      breakdownLabel: '部署规模排行',
      breakdown: [
        { id: '1', name: '超级零售连锁', value: '320', subValue: '门店数' },
        { id: '2', name: '未来汽车集团', value: '150', subValue: '项目数' },
        { id: '3', name: '中石化某厂', value: '85', subValue: '车间数' }
      ]
    }
  };

  // Default fallback data
  const DEFAULT_DRILL_DOWN: DrillDownData = {
    title: '数据详情',
    description: '该指标的详细历史趋势与构成分析。',
    total: '-',
    trend: '-',
    history: Array.from({length: 6}, (_, i) => ({ date: `${i+7}月`, value: Math.floor(Math.random() * 100) })),
    breakdownLabel: '数据构成',
    breakdown: Array.from({length: 5}, (_, i) => ({ id: `${i}`, name: `Item ${i+1}`, value: Math.floor(Math.random() * 1000) }))
  };

  const getDrillDownData = (key: string | null) => {
    if (!key) return null;
    return DRILL_DOWN_DATABASE[key] || DEFAULT_DRILL_DOWN;
  };

  // --- DASHBOARD PAGE DATA ---

  // Overview Tab Data
  const overallMetrics = [
    { key: 'assets_total', title: '资产总数', value: '4,821', change: '+12%', icon: Box, color: 'text-blue-600', bg: 'bg-blue-50' },
    { key: 'solutions_engagement', title: '互动热度', value: '158.2K', change: '+18%', icon: Activity, color: 'text-purple-600', bg: 'bg-purple-50' },
    { key: 'market_asset', title: '市场业绩(Asset)', value: '¥2.4亿', change: '+15%', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
    { key: 'winning_cases_count', title: '赢单案例', value: '128', change: '+12', icon: Trophy, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  const overviewTrendData = [
    { name: '7月', asset: 120, engagement: 12000, cases: 8 },
    { name: '8月', asset: 145, engagement: 13500, cases: 12 },
    { name: '9月', asset: 180, engagement: 15800, cases: 15 },
    { name: '10月', asset: 200, engagement: 18000, cases: 22 },
    { name: '11月', asset: 220, engagement: 22000, cases: 28 },
    { name: '12月', asset: 240, engagement: 25000, cases: 35 },
  ];

  // Solutions Tab Data
  const solutionRankingData = [
    { rank: 1, name: '张三', role: '架构师', score: 98, marketValue: '¥5,200W', likes: 245 },
    { rank: 2, name: '李四', role: '售前经理', score: 95, marketValue: '¥3,800W', likes: 180 },
    { rank: 3, name: '王五', role: '行业专家', score: 92, marketValue: '¥2,100W', likes: 150 },
    { rank: 4, name: '赵六', role: '架构师', score: 88, marketValue: '¥1,500W', likes: 120 },
    { rank: 5, name: '陈静', role: '产品经理', score: 85, marketValue: '¥900W', likes: 95 },
  ];

  const qualityScoreDist = [
    { name: 'AI 评分', value: 82 },
    { name: '用户评分', value: 88 },
    { name: '综合评分', value: 85 }
  ];

  const reviewDistribution = [
    { name: '好评 (4-5)', value: 68, fill: '#22c55e' },
    { name: '中评 (3)', value: 22, fill: '#eab308' },
    { name: '差评 (1-2)', value: 10, fill: '#ef4444' }
  ];

  // Apps Data
  const appFunnelData = [
    { name: '访问量', value: 12000 },
    { name: '试用点击', value: 3500 },
    { name: '部署实例', value: 842 },
    { name: '转化为商机', value: 120 },
  ];

  // Reviews Data
  const reviewWinLossReason = [
    { name: '产品体验', won: 45, lost: 10 },
    { name: '价格因素', won: 20, lost: 55 },
    { name: '客情关系', won: 25, lost: 15 },
    { name: '交付能力', won: 30, lost: 20 },
    { name: '品牌影响', won: 40, lost: 5 },
  ];

  // Resources Data
  const resourceTypeDist = [
    { name: '行研报告', value: 3500 },
    { name: '售前胶片', value: 2800 },
    { name: '招投标书', value: 1500 },
    { name: 'SOP文档', value: 1200 },
    { name: '视频/音频', value: 800 },
  ];

  // --- RENDER HELPERS ---

  const renderRankingBadge = (rank: number) => {
    if (rank === 1) return <div className="w-6 h-6 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center"><Crown size={14} fill="currentColor" /></div>;
    if (rank === 2) return <div className="w-6 h-6 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center font-bold text-xs">2</div>;
    if (rank === 3) return <div className="w-6 h-6 rounded-full bg-orange-50 text-orange-600 flex items-center justify-center font-bold text-xs">3</div>;
    return <div className="text-gray-400 font-medium text-sm pl-2">{rank}</div>;
  };

  const renderTabButton = (id: DashboardTab, label: string, icon: React.ElementType) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-medium transition-all ${
        activeTab === id
          ? 'bg-white text-lark-600 shadow-sm ring-1 ring-black/5'
          : 'text-gray-500 hover:text-gray-700 hover:bg-white/50'
      }`}
    >
      {React.createElement(icon, { size: 16 })}
      {label}
    </button>
  );

  const renderMetricCard = (
    key: string,
    title: string, 
    value: string, 
    change: string, 
    Icon: React.ElementType, 
    colors: { text: string, bg: string },
    suffix?: string
  ) => (
    <div 
      onClick={() => setSelectedMetric(key)}
      className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-lark-200 hover:-translate-y-1 transition-all cursor-pointer group relative overflow-hidden flex flex-col justify-between h-full"
    >
      <div className={`absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity ${colors.text}`}>
         <ArrowUpRight size={16} />
      </div>
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-xl ${colors.bg} ${colors.text}`}>
          <Icon size={22} />
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-full ${change.startsWith('+') ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
          {change}
        </span>
      </div>
      <div>
        <div className="text-3xl font-extrabold text-gray-900 mb-1 flex items-baseline gap-1">
          {value} <span className="text-sm font-normal text-gray-400">{suffix}</span>
        </div>
        <div className="text-xs text-gray-500">{title}</div>
      </div>
    </div>
  );

  // --- DRILL DOWN MODAL ---
  const renderDrillDownModal = () => {
    if (!selectedMetric) return null;
    const data = getDrillDownData(selectedMetric);
    if (!data) return null;

    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fadeIn" onClick={() => setSelectedMetric(null)}>
        <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-gray-100 overflow-hidden flex flex-col max-h-[90vh] animate-scaleIn" onClick={e => e.stopPropagation()}>
           
           <div className="flex justify-between items-start p-6 border-b border-gray-100 bg-gray-50/50">
              <div>
                 <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    {data.title} 
                    <span className="text-sm font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">详细分析</span>
                 </h2>
                 <p className="text-sm text-gray-500 mt-1">{data.description}</p>
              </div>
              <button onClick={() => setSelectedMetric(null)} className="p-1 hover:bg-gray-200 rounded-full transition text-gray-500">
                 <X size={20} />
              </button>
           </div>

           <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                 <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                       <h3 className="font-bold text-gray-800 flex items-center gap-2"><TrendingUp size={18} className="text-lark-500"/> 趋势分析 (近6个月)</h3>
                       <div className="flex gap-2">
                          <button className="px-2 py-1 text-xs bg-white border border-gray-200 rounded hover:bg-gray-50 text-gray-600">近30天</button>
                          <button className="px-2 py-1 text-xs bg-lark-50 border border-lark-100 rounded text-lark-600 font-medium">近6个月</button>
                       </div>
                    </div>
                    <div className="h-64 bg-white border border-gray-100 rounded-xl p-4 shadow-sm">
                       <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={data.history}>
                             <defs>
                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                   <stop offset="5%" stopColor="#3370ff" stopOpacity={0.1}/>
                                   <stop offset="95%" stopColor="#3370ff" stopOpacity={0}/>
                                </linearGradient>
                             </defs>
                             <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                             <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#999'}} />
                             <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#999'}} />
                             <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                             <Area type="monotone" dataKey="value" stroke="#3370ff" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                          </AreaChart>
                       </ResponsiveContainer>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4">
                       <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center">
                          <div className="text-xs text-blue-600 mb-1 font-medium">当前数值</div>
                          <div className="text-2xl font-bold text-blue-700">{data.total}</div>
                       </div>
                       <div className="bg-green-50 p-4 rounded-xl border border-green-100 text-center">
                          <div className="text-xs text-green-600 mb-1 font-medium">环比增长</div>
                          <div className="text-2xl font-bold text-green-700">{data.trend}</div>
                       </div>
                       <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 text-center">
                          <div className="text-xs text-purple-600 mb-1 font-medium">预测下月</div>
                          <div className="text-2xl font-bold text-purple-700 flex items-center justify-center gap-1">
                             <TrendingUp size={16} /> +5%
                          </div>
                       </div>
                    </div>
                 </div>

                 <div className="lg:col-span-1 bg-gray-50 rounded-xl p-5 border border-gray-100 flex flex-col h-full">
                    <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><LayoutGrid size={18} className="text-orange-500"/> {data.breakdownLabel}</h3>
                    <div className="flex-1 overflow-y-auto pr-1 space-y-3 custom-scrollbar">
                       {data.breakdown.map((item, idx) => (
                          <div key={item.id} className="bg-white p-3 rounded-lg border border-gray-100 hover:shadow-sm hover:border-lark-200 transition flex items-center justify-between group">
                             <div className="flex items-center gap-3 overflow-hidden">
                                <div className="w-6 h-6 rounded bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500 shrink-0">
                                   {idx + 1}
                                </div>
                                <div className="flex-1 min-w-0">
                                   <div className="text-sm font-medium text-gray-800 truncate" title={item.name}>{item.name}</div>
                                   {item.subValue && <div className="text-[10px] text-gray-400">{item.subValue}</div>}
                                </div>
                             </div>
                             <div className="text-right">
                               <div className="font-bold text-lark-600 text-sm whitespace-nowrap">{item.value}</div>
                               {item.tag && <div className="text-[10px] text-gray-400 bg-gray-50 px-1 rounded inline-block mt-0.5">{item.tag}</div>}
                             </div>
                          </div>
                       ))}
                    </div>
                    <button className="mt-4 w-full py-2 text-xs font-medium text-gray-500 hover:text-lark-600 hover:bg-gray-200/50 rounded transition flex items-center justify-center gap-1">
                       查看完整报表 <ChevronRight size={14} />
                    </button>
                 </div>
              </div>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">GTM 运营看板</h2>
          <p className="text-gray-500 text-sm mt-1">全方位洞察组织资产沉淀、市场表现与业务价值</p>
        </div>
        <div className="text-xs text-gray-400 bg-white px-3 py-1.5 rounded-full border border-gray-100 shadow-sm flex items-center gap-2">
          <Activity size={14} className="text-green-500" />
          数据实时更新于: 2025-12-12 14:30
        </div>
      </div>

      <div className="bg-gray-100/50 p-1.5 rounded-xl flex gap-1 overflow-x-auto no-scrollbar">
        {renderTabButton('overview', '总览', LayoutGrid)}
        {renderTabButton('solutions', '解决方案', Briefcase)}
        {renderTabButton('apps', '应用中心', Box)}
        {renderTabButton('cases', '客户案例', Users)}
        {renderTabButton('reviews', '项目复盘', Target)}
        {renderTabButton('resources', '资料中心', FileText)}
      </div>

      {/* --- CONTENT: OVERVIEW --- */}
      {activeTab === 'overview' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {overallMetrics.map((m) => (
              renderMetricCard(m.key, m.title, m.value, m.change, m.icon, { text: m.color, bg: m.bg })
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-gray-800 flex items-center gap-2"><TrendingUp size={18} className="text-lark-500"/> 核心指标趋势</h3>
                <div className="flex gap-4">
                   <span className="flex items-center gap-1 text-xs text-gray-500"><div className="w-2 h-2 rounded-full bg-blue-500"></div>互动热度</span>
                   <span className="flex items-center gap-1 text-xs text-gray-500"><div className="w-2 h-2 rounded-full bg-green-500"></div>市场业绩</span>
                </div>
              </div>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={overviewTrendData} onClick={() => setSelectedMetric('solutions_engagement')}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="name" tick={{fontSize: 12, fill: '#999'}} axisLine={false} tickLine={false} />
                    <YAxis yAxisId="left" tick={{fontSize: 12, fill: '#999'}} axisLine={false} tickLine={false} />
                    <YAxis yAxisId="right" orientation="right" tick={{fontSize: 12, fill: '#999'}} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                    <Area yAxisId="left" type="monotone" dataKey="engagement" stroke="#3b82f6" fillOpacity={0.1} fill="#3b82f6" strokeWidth={2} name="互动热度" />
                    <Line yAxisId="right" type="monotone" dataKey="asset" stroke="#10b981" strokeWidth={3} dot={{r:4}} activeDot={{r:6}} name="市场业绩(百万)" />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
               <h3 className="font-bold text-gray-800 mb-2 flex items-center gap-2"><Award size={18} className="text-yellow-500"/> GTM 贡献排行榜</h3>
               <p className="text-xs text-gray-400 mb-6">基于上传量、质量分与市场转化价值综合评定</p>
               <div className="space-y-4 flex-1 overflow-y-auto pr-2">
                  {solutionRankingData.map((user) => (
                    <div key={user.rank} onClick={() => setSelectedMetric('market_asset')} className="flex items-center gap-4 group cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition relative">
                       {renderRankingBadge(user.rank)}
                       <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden">
                          <img src={`https://i.pravatar.cc/150?img=${user.rank + 15}`} alt="avatar" className="w-full h-full object-cover" />
                       </div>
                       <div className="flex-1">
                          <div className="text-sm font-bold text-gray-800">{user.name}</div>
                          <div className="text-[10px] text-gray-400">业绩: {user.marketValue} | 质量: {user.score}</div>
                       </div>
                       <ArrowUpRight size={14} className="absolute right-2 top-2 opacity-0 group-hover:opacity-100 text-gray-400 transition-opacity" />
                    </div>
                  ))}
               </div>
            </div>
          </div>
        </div>
      )}

      {/* --- CONTENT: SOLUTIONS --- */}
      {activeTab === 'solutions' && (
        <div className="space-y-6 animate-fadeIn">
           
           {/* Section 1: Engagement Metrics */}
           <div>
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">互动热度 (Engagement)</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  {renderMetricCard('solutions_views', '浏览量 (Views)', '128.5K', '+24%', Eye, {text: 'text-blue-600', bg: 'bg-blue-50'})}
                  {renderMetricCard('solutions_favorites', '收藏量 (Favorites)', '3,420', '+12%', Heart, {text: 'text-red-500', bg: 'bg-red-50'})}
                  {renderMetricCard('solutions_reviews_count', '评论反馈 (Comments)', '1,250', '+8%', MessageSquare, {text: 'text-purple-600', bg: 'bg-purple-50'})}
                  {renderMetricCard('solutions_engagement', '总互动热度', '158.2K', '+18%', Activity, {text: 'text-orange-500', bg: 'bg-orange-50'})}
              </div>
           </div>

           {/* Section 2: Quality & Reviews */}
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm" onClick={() => setSelectedMetric('solutions_quality_score')}>
                 <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-gray-800 flex items-center gap-2"><Star size={18} className="text-yellow-500"/> 方案质量评分体系</h3>
                    <div className="text-xs text-gray-400 cursor-pointer hover:text-lark-600 flex items-center gap-1">查看详情 <ChevronRight size={12}/></div>
                 </div>
                 <div className="flex items-center gap-8 justify-around">
                    {qualityScoreDist.map((item, idx) => (
                       <div key={idx} className="text-center">
                          <div className="relative w-24 h-24 flex items-center justify-center">
                             <svg className="w-full h-full transform -rotate-90">
                                <circle cx="48" cy="48" r="40" stroke="#f0f0f0" strokeWidth="8" fill="none" />
                                <circle cx="48" cy="48" r="40" stroke={QUALITY_COLORS[idx]} strokeWidth="8" fill="none" strokeDasharray={`${item.value * 2.51} 251`} strokeLinecap="round" />
                             </svg>
                             <div className="absolute inset-0 flex items-center justify-center text-xl font-bold text-gray-800">{item.value}</div>
                          </div>
                          <div className="text-sm font-medium text-gray-600 mt-2">{item.name}</div>
                       </div>
                    ))}
                 </div>
              </div>

              <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm" onClick={() => setSelectedMetric('solutions_reviews_count')}>
                 <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-gray-800 flex items-center gap-2"><Scale size={18} className="text-blue-500"/> 用户评价分布</h3>
                    <div className="text-xs text-gray-400 cursor-pointer hover:text-lark-600 flex items-center gap-1">查看详情 <ChevronRight size={12}/></div>
                 </div>
                 <div className="h-40 flex items-center justify-center gap-8">
                    <ResponsiveContainer width="50%" height="100%">
                       <PieChart>
                          <Pie data={reviewDistribution} innerRadius={40} outerRadius={60} paddingAngle={5} dataKey="value">
                             {reviewDistribution.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                             ))}
                          </Pie>
                          <Tooltip />
                       </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-2 text-sm">
                       {reviewDistribution.map((item, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                             <div className="w-3 h-3 rounded-full" style={{backgroundColor: item.fill}}></div>
                             <span className="text-gray-600">{item.name}:</span>
                             <span className="font-bold text-gray-800">{item.value}%</span>
                          </div>
                       ))}
                    </div>
                 </div>
              </div>
           </div>

           {/* Section 3: Market Performance (AMEI) */}
           <div>
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">市场表现 (AMEI Model)</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                 {renderMetricCard('market_asset', '业绩基本面 (Asset)', '¥2.4亿', '+15%', DollarSign, {text: 'text-emerald-600', bg: 'bg-emerald-50'}, '')}
                 {renderMetricCard('market_momentum', '市场动能 (Momentum)', '458', '+12%', TrendingUp, {text: 'text-blue-600', bg: 'bg-blue-50'}, '')}
                 {renderMetricCard('winning_cases_count', '赢单转化 (Efficiency)', '128单', '+12', Trophy, {text: 'text-yellow-600', bg: 'bg-yellow-50'}, '')}
                 {renderMetricCard('solutions_engagement', '创新增长 (Innovation)', 'Top 5%', '', Zap, {text: 'text-purple-600', bg: 'bg-purple-50'}, '')}
              </div>
           </div>
        </div>
      )}

      {/* --- CONTENT: APPS --- */}
      {activeTab === 'apps' && (
         <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {renderMetricCard('apps_active_instances', '活跃实例数', '842', '+8%', Box, {text: 'text-blue-600', bg: 'bg-white'})}
               {renderMetricCard('apps_conversion', '试用转化率', '12.5%', '+1.2%', Zap, {text: 'text-purple-600', bg: 'bg-white'})}
               {renderMetricCard('solutions_engagement', '应用体验次数', '8,920', '+15%',Users, {text: 'text-orange-500', bg: 'bg-white'})}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
               <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2"><Filter size={18} className="text-blue-500"/> 应用转化漏斗</h3>
                  <div className="h-80">
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart layout="vertical" data={appFunnelData} margin={{top: 5, right: 30, left: 40, bottom: 5}}>
                           <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                           <XAxis type="number" hide />
                           <YAxis dataKey="name" type="category" tick={{fontSize: 12}} width={80} />
                           <Tooltip cursor={{fill: '#f5f6f7'}} />
                           <Bar dataKey="value" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={30} label={{ position: 'right', fill: '#666', fontSize: 12 }} />
                        </BarChart>
                     </ResponsiveContainer>
                  </div>
               </div>
               <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2"><Zap size={18} className="text-yellow-500"/> 创新应用风云榜 (Heat Top 5)</h3>
                  <div className="space-y-4">
                     {[
                        { name: '化工安全生产管理', heat: 98, tag: 'S级' },
                        { name: '汽车IPD协同平台', heat: 92, tag: 'A级' },
                        { name: '新零售门店巡检', heat: 88, tag: 'A级' },
                        { name: 'DMS渠道管理', heat: 85, tag: 'B级' },
                        { name: '设备全生命周期', heat: 80, tag: 'B级' }
                     ].map((app, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-3 rounded-lg border border-gray-50 hover:border-gray-200 transition bg-gray-50/50 cursor-pointer" onClick={() => setSelectedMetric('apps_active_instances')}>
                           <div className={`w-8 h-8 rounded flex items-center justify-center font-bold text-sm ${idx < 3 ? 'bg-white text-gray-800 shadow-sm border border-gray-100' : 'text-gray-400'}`}>{idx + 1}</div>
                           <div className="flex-1 font-medium text-sm text-gray-700">{app.name}</div>
                           <div className="text-xs font-bold px-2 py-0.5 bg-white rounded border border-gray-200 text-gray-500">{app.tag}</div>
                           <div className="flex items-center gap-1 text-orange-500 text-xs font-bold"><Activity size={12}/> {app.heat}</div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </div>
      )}

      {/* --- CONTENT: CASES --- */}
      {activeTab === 'cases' && (
         <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {renderMetricCard('winning_cases_count', '赢单案例数', '128', '+12', Trophy, {text: 'text-yellow-600', bg: 'bg-yellow-50'})}
               {renderMetricCard('cases_cxo_visit', '高层参访接待', '45场', '+2场', Users, {text: 'text-purple-600', bg: 'bg-purple-50'})}
               {renderMetricCard('assets_total', '标杆案例总数', '850', '+32', Star, {text: 'text-orange-500', bg: 'bg-orange-50'})}
            </div>
            
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
               <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-gray-800">标杆案例影响力排行</h3>
                  <button className="text-xs text-lark-600">查看详情</button>
               </div>
               <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                     <thead className="bg-gray-50 text-gray-500">
                        <tr>
                           <th className="px-4 py-2">排名</th>
                           <th className="px-4 py-2">客户名称</th>
                           <th className="px-4 py-2">引用次数</th>
                           <th className="px-4 py-2">参访接待</th>
                           <th className="px-4 py-2">赢单贡献</th>
                        </tr>
                     </thead>
                     <tbody className="divide-y divide-gray-50">
                        {[
                           {rank: 1, name: '未来汽车集团', usage: 450, visit: 15, win: 'High'},
                           {rank: 2, name: '字节跳动', usage: 380, visit: 12, win: 'High'},
                           {rank: 3, name: '华润集团', usage: 320, visit: 10, win: 'Med'},
                           {rank: 4, name: '物美集团', usage: 290, visit: 8, win: 'Med'},
                           {rank: 5, name: '三一重工', usage: 210, visit: 5, win: 'Low'},
                        ].map(row => (
                           <tr key={row.rank} className="hover:bg-gray-50" onClick={() => setSelectedMetric('winning_cases_count')}>
                              <td className="px-4 py-3">{renderRankingBadge(row.rank)}</td>
                              <td className="px-4 py-3 font-medium text-gray-800">{row.name}</td>
                              <td className="px-4 py-3 text-lark-600">{row.usage}</td>
                              <td className="px-4 py-3">{row.visit}</td>
                              <td className="px-4 py-3"><span className="px-2 py-0.5 bg-green-50 text-green-700 text-xs rounded">{row.win}</span></td>
                           </tr>
                        ))}
                     </tbody>
                  </table>
               </div>
            </div>
         </div>
      )}

      {/* --- CONTENT: REVIEWS --- */}
      {activeTab === 'reviews' && (
         <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               {renderMetricCard('reviews_loss_rate', '整体输单率', '32%', '-2%', AlertTriangle, {text: 'text-red-500', bg: 'bg-red-50'})}
               {renderMetricCard('market_asset', '复盘商机总额', '¥8.5亿', '+12%', Target, {text: 'text-blue-500', bg: 'bg-blue-50'})}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
               <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2"><Scale size={18} className="text-lark-500"/> 赢单 vs 输单 归因分析</h3>
                  <div className="h-80">
                     <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={reviewWinLossReason} layout="vertical" margin={{top: 5, right: 30, left: 40, bottom: 5}}>
                           <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                           <XAxis type="number" hide />
                           <YAxis dataKey="name" type="category" tick={{fontSize: 12}} width={80} />
                           <Tooltip cursor={{fill: '#f5f6f7'}} />
                           <Legend />
                           <Bar dataKey="won" name="赢单因素" stackId="a" fill="#22c55e" barSize={20} />
                           <Bar dataKey="lost" name="输单因素" stackId="a" fill="#ef4444" radius={[0, 4, 4, 0]} barSize={20} />
                        </BarChart>
                     </ResponsiveContainer>
                  </div>
               </div>
               
               <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex flex-col">
                  <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2"><Trophy size={18} className="text-lark-500"/> 优质复盘榜</h3>
                  <div className="flex-1 space-y-4">
                     {[
                        { name: '王金', project: '某银行协同办公', score: 98, badge: '深度复盘' },
                        { name: '张三', project: '未来汽车研发协同', score: 95, badge: '标杆案例' },
                        { name: '李雷', project: '零售门店数字化', score: 92, badge: '最佳实践' }
                     ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-4 border-b border-gray-50 pb-4 last:border-0 hover:bg-gray-50 p-2 rounded transition cursor-pointer">
                           {renderRankingBadge(idx + 1)}
                           <div className="flex-1">
                              <div className="font-bold text-gray-800 text-sm">{item.name}</div>
                              <div className="text-xs text-gray-400 mt-0.5">项目: {item.project}</div>
                           </div>
                           <div className="text-right">
                              <div className="text-lark-600 font-bold text-lg">{item.score}</div>
                              <div className="text-[10px] px-1.5 py-0.5 bg-lark-50 text-lark-600 rounded inline-block mt-1">{item.badge}</div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
         </div>
      )}

      {/* --- CONTENT: RESOURCES --- */}
      {activeTab === 'resources' && (
         <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {renderMetricCard('solutions_engagement', '资料下载总量', '15.2K', '+18%', Download, {text: 'text-blue-600', bg: 'bg-blue-50'})}
                {renderMetricCard('resources_dead_stock', '零下载资产占比', '15%', '-1.5%', AlertTriangle, {text: 'text-orange-600', bg: 'bg-orange-50'})}
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
               <h3 className="font-bold text-gray-800 mb-6">热门资料类型分布</h3>
               <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                     <BarChart data={resourceTypeDist}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} />
                        <XAxis dataKey="name" tick={{fontSize: 12}} />
                        <YAxis />
                        <Tooltip cursor={{fill: '#f5f6f7'}} />
                        <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                     </BarChart>
                  </ResponsiveContainer>
               </div>
            </div>
         </div>
      )}

      {/* --- DRILL DOWN MODAL RENDER --- */}
      {renderDrillDownModal()}

    </div>
  );
};

export default DashboardPage;