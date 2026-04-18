import { Link } from 'wouter';
import { useAuth } from '@/contexts/AuthContext';
import {
  Activity, Bell, Clock, TrendingDown, TrendingUp,
  AlertTriangle, CheckCircle2, BedDouble, ChevronRight,
  Zap
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar
} from 'recharts';
import { mockStats, mockAlerts, mockPatients, mockEvents } from '@/lib/mockData';

const DASHBOARD_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663571982349/eHA46gpbxQmKAcPLftmmoj/dashboard-hero-2fZeiWuHgCHTpZ4aH49Eq7.webp';

const riskColors = {
  low: { bg: 'bg-green-100', text: 'text-green-700', dot: 'bg-green-500', label: '低风险' },
  medium: { bg: 'bg-amber-100', text: 'text-amber-700', dot: 'bg-amber-500', label: '中风险' },
  high: { bg: 'bg-orange-100', text: 'text-orange-700', dot: 'bg-orange-500', label: '高风险' },
  critical: { bg: 'bg-red-100', text: 'text-red-700', dot: 'bg-red-500', label: '极高风险' },
};

const alertLevelConfig = {
  1: { color: 'border-amber-300 bg-amber-50', badge: 'bg-amber-100 text-amber-700', label: '一级预警', icon: '⚠️' },
  2: { color: 'border-orange-300 bg-orange-50', badge: 'bg-orange-100 text-orange-700', label: '二级预警', icon: '🔶' },
  3: { color: 'border-red-300 bg-red-50', badge: 'bg-red-100 text-red-700', label: '三级预警', icon: '🔴' },
};

export default function Dashboard() {
  const { currentUser } = useAuth();
  const unreadAlerts = mockAlerts.filter(a => !a.isRead);
  const pendingEvents = mockEvents.filter(e => e.status === 'pending');

  return (
    <div className="p-4 lg:p-6 space-y-6">
      {/* 英雄横幅 */}
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{ minHeight: '140px' }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${DASHBOARD_BG})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center 40%',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.28_0.06_185/0.92)] via-[oklch(0.28_0.06_185/0.75)] to-transparent" />
        <div className="relative z-10 p-6 lg:p-8">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-white/70 text-sm mb-1">
                {new Date().toLocaleDateString('zh-CN', { month: 'long', day: 'numeric' })} · 早班
              </p>
              <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1" style={{ fontFamily: 'Noto Serif SC, serif' }}>
                护理总览
              </h1>
              <p className="text-white/60 text-sm">
                您好，{currentUser?.name} · 今日共 {mockStats.todayEvents} 次护理事件
              </p>
            </div>
            {unreadAlerts.length > 0 && (
              <div className="bg-red-500/90 text-white px-3 py-1.5 rounded-full text-sm font-medium flex items-center gap-1.5 backdrop-blur-sm">
                <Bell className="w-4 h-4" />
                {unreadAlerts.length} 条未读预警
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 核心指标卡片 */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
        {[
          {
            title: '今日事件',
            value: mockStats.todayEvents,
            unit: '次',
            icon: Activity,
            color: 'text-blue-600',
            bg: 'bg-blue-50',
            trend: null,
          },
          {
            title: '待处理',
            value: pendingEvents.length,
            unit: '件',
            icon: Zap,
            color: 'text-red-600',
            bg: 'bg-red-50',
            trend: null,
          },
          {
            title: '平均响应',
            value: mockStats.avgResponseTime,
            unit: '分钟',
            icon: Clock,
            color: 'text-teal-600',
            bg: 'bg-teal-50',
            trend: mockStats.avgResponseTrend,
          },
          {
            title: '高风险床位',
            value: mockStats.highRiskBeds,
            unit: '个',
            icon: AlertTriangle,
            color: 'text-amber-600',
            bg: 'bg-amber-50',
            trend: null,
          },
        ].map(({ title, value, unit, icon: Icon, color, bg, trend }) => (
          <Card key={title} className="card-hover border-border/60">
            <CardContent className="p-4">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                {trend !== null && (
                  <div className={`flex items-center gap-0.5 text-xs font-medium ${trend < 0 ? 'text-green-600' : 'text-red-500'}`}>
                    {trend < 0 ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                    {Math.abs(trend)}
                  </div>
                )}
              </div>
              <div className="text-2xl font-bold text-foreground tabular-nums">
                {value}
                <span className="text-sm font-normal text-muted-foreground ml-1">{unit}</span>
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">{title}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* 本周趋势图 */}
        <Card className="lg:col-span-2 border-border/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-foreground flex items-center justify-between">
              本周护理事件趋势
              <span className="text-xs font-normal text-muted-foreground">近7日</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={mockStats.weeklyTrend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorEvents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.42 0.1 168)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.42 0.1 168)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorResponse" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="oklch(0.72 0.18 65)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="oklch(0.72 0.18 65)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.9 0.008 168)" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'oklch(0.55 0.02 200)' }} />
                <YAxis tick={{ fontSize: 12, fill: 'oklch(0.55 0.02 200)' }} />
                <Tooltip
                  contentStyle={{
                    background: 'white',
                    border: '1px solid oklch(0.9 0.008 168)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                  formatter={(value, name) => [
                    value,
                    name === 'events' ? '事件次数' : '平均响应(分钟)',
                  ]}
                />
                <Area type="monotone" dataKey="events" stroke="oklch(0.42 0.1 168)" strokeWidth={2} fill="url(#colorEvents)" name="events" />
                <Area type="monotone" dataKey="avgResponse" stroke="oklch(0.72 0.18 65)" strokeWidth={2} fill="url(#colorResponse)" name="avgResponse" />
              </AreaChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-4 mt-2 justify-center">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className="w-3 h-0.5 rounded" style={{ background: 'oklch(0.42 0.1 168)' }} />
                事件次数
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className="w-3 h-0.5 rounded" style={{ background: 'oklch(0.72 0.18 65)' }} />
                平均响应(分钟)
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 未读预警 */}
        <Card className="border-border/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-foreground flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-red-500" />
                风险预警
              </span>
              <Link href="/alerts">
                <button className="text-xs text-primary hover:underline flex items-center gap-0.5">
                  全部 <ChevronRight className="w-3 h-3" />
                </button>
              </Link>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {unreadAlerts.length === 0 ? (
              <div className="text-center py-6">
                <CheckCircle2 className="w-10 h-10 text-green-400 mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">暂无未读预警</p>
              </div>
            ) : (
              unreadAlerts.slice(0, 3).map(alert => {
                const config = alertLevelConfig[alert.level];
                return (
                  <div key={alert.id} className={`p-3 rounded-xl border ${config.color}`}>
                    <div className="flex items-start gap-2">
                      <span className="text-sm">{config.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${config.badge}`}>
                            {config.label}
                          </span>
                          <span className="text-xs text-muted-foreground">{alert.bedNo}</span>
                        </div>
                        <p className="text-xs text-foreground font-medium">{alert.message}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{alert.patientName}</p>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
            {unreadAlerts.length > 3 && (
              <Link href="/alerts">
                <button className="w-full text-xs text-primary text-center py-1 hover:underline">
                  还有 {unreadAlerts.length - 3} 条预警 →
                </button>
              </Link>
            )}
          </CardContent>
        </Card>
      </div>

      {/* 床位状态总览 */}
      <Card className="border-border/60">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-foreground flex items-center justify-between">
            <span className="flex items-center gap-2">
              <BedDouble className="w-4 h-4 text-primary" />
              床位状态总览
            </span>
            <Link href="/events">
              <button className="text-xs text-primary hover:underline flex items-center gap-0.5">
                查看详情 <ChevronRight className="w-3 h-3" />
              </button>
            </Link>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
            {mockPatients.map(patient => {
              const risk = riskColors[patient.riskLevel];
              const hasPending = mockEvents.some(e => e.patientId === patient.id && e.status === 'pending');
              return (
                <div
                  key={patient.id}
                  className={`relative p-3 rounded-xl border-2 text-center transition-all duration-200 ${
                    hasPending
                      ? 'border-red-300 bg-red-50 shadow-md'
                      : `border-border/60 ${risk.bg}`
                  }`}
                >
                  {hasPending && (
                    <div className="absolute -top-1 -right-1">
                      <div className="w-3 h-3 bg-red-500 rounded-full">
                        <div className="w-3 h-3 bg-red-500 rounded-full pulse-ring absolute" />
                      </div>
                    </div>
                  )}
                  <div className="text-sm font-bold text-foreground">{patient.bedNo}</div>
                  <div className="text-xs text-muted-foreground mt-0.5 truncate">{patient.name}</div>
                  <div className={`mt-1.5 text-xs px-1.5 py-0.5 rounded-full font-medium inline-block ${risk.bg} ${risk.text}`}>
                    {risk.label}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1 truncate">{patient.lastEvent}</div>
                </div>
              );
            })}
          </div>
          <div className="flex items-center gap-4 mt-4 flex-wrap">
            {Object.entries(riskColors).map(([key, val]) => (
              <div key={key} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className={`w-2 h-2 rounded-full ${val.dot}`} />
                {val.label}
              </div>
            ))}
            <div className="flex items-center gap-1.5 text-xs text-red-600">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              待处理事件
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
