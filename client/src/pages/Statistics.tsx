import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockStats, mockEvents, mockPatients } from '@/lib/mockData';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, LineChart, Line, AreaChart, Area
} from 'recharts';
import { BarChart3, TrendingDown, Award, Users } from 'lucide-react';

const COLORS = [
  'oklch(0.42 0.1 168)',
  'oklch(0.58 0.15 168)',
  'oklch(0.72 0.18 65)',
  'oklch(0.65 0.18 27)',
  'oklch(0.55 0.2 290)',
];

const riskDistribution = [
  { name: '低风险', value: mockPatients.filter(p => p.riskLevel === 'low').length },
  { name: '中风险', value: mockPatients.filter(p => p.riskLevel === 'medium').length },
  { name: '高风险', value: mockPatients.filter(p => p.riskLevel === 'high').length },
  { name: '极高风险', value: mockPatients.filter(p => p.riskLevel === 'critical').length },
];

const nursePerformance = [
  { name: '李晓燕', events: 3, avgResponse: 16, completionRate: 100 },
  { name: '王芳', events: 3, avgResponse: 21, completionRate: 100 },
];

const monthlyTrend = [
  { month: '1月', events: 142, avgResponse: 24, pressureUlcers: 2 },
  { month: '2月', events: 128, avgResponse: 22, pressureUlcers: 1 },
  { month: '3月', events: 156, avgResponse: 20, pressureUlcers: 1 },
  { month: '4月', events: 134, avgResponse: 18, pressureUlcers: 0 },
];

export default function Statistics() {
  return (
    <div className="p-4 lg:p-6 space-y-5">
      {/* 页头 */}
      <div>
        <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: 'Noto Serif SC, serif' }}>
          数据统计分析
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">机构全部床位 · 历史数据概览</p>
      </div>

      {/* 核心KPI */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label: '本月事件总数', value: 134, unit: '次', trend: '-6%', positive: true, icon: BarChart3 },
          { label: '平均响应时间', value: 18, unit: '分钟', trend: '-10%', positive: true, icon: TrendingDown },
          { label: '本月压疮发生', value: 0, unit: '例', trend: '-100%', positive: true, icon: Award },
          { label: '护理完成率', value: 97, unit: '%', trend: '+3%', positive: true, icon: Users },
        ].map(({ label, value, unit, trend, positive, icon: Icon }) => (
          <Card key={label} className="border-border/60">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <span className={`text-xs font-medium px-1.5 py-0.5 rounded ${positive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {trend}
                </span>
              </div>
              <div className="text-2xl font-bold text-foreground tabular-nums">
                {value}<span className="text-sm font-normal text-muted-foreground ml-1">{unit}</span>
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* 月度趋势 */}
        <Card className="lg:col-span-2 border-border/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-foreground">月度护理趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={monthlyTrend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMonthlyEvents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.42 0.1 168)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.42 0.1 168)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.9 0.008 168)" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'oklch(0.55 0.02 200)' }} />
                <YAxis tick={{ fontSize: 12, fill: 'oklch(0.55 0.02 200)' }} />
                <Tooltip contentStyle={{ background: 'white', border: '1px solid oklch(0.9 0.008 168)', borderRadius: '8px', fontSize: '12px' }}
                  formatter={(value, name) => [value, name === 'events' ? '事件次数' : name === 'avgResponse' ? '平均响应(分)' : '压疮发生']} />
                <Area type="monotone" dataKey="events" stroke="oklch(0.42 0.1 168)" strokeWidth={2} fill="url(#colorMonthlyEvents)" name="events" />
                <Line type="monotone" dataKey="avgResponse" stroke="oklch(0.72 0.18 65)" strokeWidth={2} dot={{ r: 4 }} name="avgResponse" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* 风险分布 */}
        <Card className="border-border/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-foreground">床位风险分布</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={riskDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {riskDistribution.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'white', border: '1px solid oklch(0.9 0.008 168)', borderRadius: '8px', fontSize: '12px' }} />
                <Legend iconType="circle" iconSize={8} formatter={(value) => <span style={{ fontSize: '12px', color: 'oklch(0.55 0.02 200)' }}>{value}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* 护理人员绩效 */}
      <Card className="border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-foreground">护理人员绩效概览</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border/60">
                  <th className="text-left py-2 px-3 text-muted-foreground font-medium text-xs">护理人员</th>
                  <th className="text-center py-2 px-3 text-muted-foreground font-medium text-xs">处理事件数</th>
                  <th className="text-center py-2 px-3 text-muted-foreground font-medium text-xs">平均响应时间</th>
                  <th className="text-center py-2 px-3 text-muted-foreground font-medium text-xs">完成率</th>
                  <th className="text-center py-2 px-3 text-muted-foreground font-medium text-xs">绩效评级</th>
                </tr>
              </thead>
              <tbody>
                {nursePerformance.map((nurse, i) => (
                  <tr key={nurse.name} className="border-b border-border/40 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-medium"
                          style={{ background: COLORS[i] }}>
                          {nurse.name[0]}
                        </div>
                        <span className="font-medium text-foreground">{nurse.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-center font-semibold text-foreground tabular-nums">{nurse.events}</td>
                    <td className="py-3 px-3 text-center">
                      <span className={`font-semibold tabular-nums ${nurse.avgResponse <= 20 ? 'text-green-600' : 'text-amber-600'}`}>
                        {nurse.avgResponse} 分钟
                      </span>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-green-500 rounded-full" style={{ width: `${nurse.completionRate}%` }} />
                        </div>
                        <span className="text-xs font-medium text-green-600">{nurse.completionRate}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">优秀</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
