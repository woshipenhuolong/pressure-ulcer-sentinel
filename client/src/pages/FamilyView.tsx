import { mockFamilyData } from '@/lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Heart, Clock, TrendingUp, Stethoscope, Bell, CheckCircle2,
  AlertCircle, Info, Shield
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, Legend
} from 'recharts';

const skinStatusConfig = {
  good: { label: '状态良好', color: 'text-green-700', bg: 'bg-green-50', border: 'border-green-200', icon: CheckCircle2 },
  attention: { label: '需要关注', color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200', icon: AlertCircle },
  concern: { label: '重点关注', color: 'text-red-700', bg: 'bg-red-50', border: 'border-red-200', icon: AlertCircle },
};

const eventStatusConfig = {
  pending: { label: '处理中', color: 'text-amber-600', dot: 'bg-amber-500' },
  completed: { label: '已完成', color: 'text-green-600', dot: 'bg-green-500' },
};

export default function FamilyView() {
  const { patient, weeklyStats, recentEvents, skinWeeklyReport, institutionNotice } = mockFamilyData;
  const skinCfg = skinStatusConfig[skinWeeklyReport.status];
  const SkinIcon = skinCfg.icon;

  const avgResponse = Math.round(
    weeklyStats.reduce((s, d) => s + d.avgResponse, 0) / weeklyStats.length
  );

  return (
    <div className="p-4 lg:p-6 space-y-5">
      {/* 页头 */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'oklch(0.42 0.1 168)' }}>
          <Heart className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: 'Noto Serif SC, serif' }}>
            护理动态
          </h1>
          <p className="text-sm text-muted-foreground">
            {patient.ward} · {patient.bedNo} · {patient.name}
          </p>
        </div>
      </div>

      {/* 机构通知 */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex items-start gap-3">
        <Bell className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
        <div>
          <div className="text-sm font-semibold text-primary mb-1">机构护理提示</div>
          <p className="text-sm text-foreground/80 leading-relaxed">{institutionNotice}</p>
        </div>
      </div>

      {/* 本周摘要 */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[
          {
            label: '本周护理次数',
            value: weeklyStats.reduce((s, d) => s + d.events, 0),
            unit: '次',
            icon: Stethoscope,
            color: 'text-blue-600',
            bg: 'bg-blue-50',
          },
          {
            label: '平均响应时间',
            value: avgResponse,
            unit: '分钟',
            icon: Clock,
            color: 'text-teal-600',
            bg: 'bg-teal-50',
          },
          {
            label: '皮肤状态',
            value: skinCfg.label,
            unit: '',
            icon: Shield,
            color: skinCfg.color,
            bg: skinCfg.bg,
          },
        ].map(({ label, value, unit, icon: Icon, color, bg }) => (
          <Card key={label} className="border-border/60">
            <CardContent className="p-3">
              <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center mb-2`}>
                <Icon className={`w-4 h-4 ${color}`} />
              </div>
              <div className={`text-lg font-bold tabular-nums ${color}`}>
                {value}{unit && <span className="text-sm font-normal text-muted-foreground ml-1">{unit}</span>}
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        {/* 本周趋势图 */}
        <Card className="border-border/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              本周护理响应趋势
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={weeklyStats} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.9 0.008 168)" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: 'oklch(0.55 0.02 200)' }} />
                <YAxis tick={{ fontSize: 11, fill: 'oklch(0.55 0.02 200)' }} />
                <Tooltip
                  contentStyle={{ background: 'white', border: '1px solid oklch(0.9 0.008 168)', borderRadius: '8px', fontSize: '12px' }}
                  formatter={(value, name) => [value, name === 'events' ? '护理次数' : '响应时间(分钟)']}
                />
                <Bar dataKey="events" fill="oklch(0.42 0.1 168)" radius={[4, 4, 0, 0]} name="events" />
                <Bar dataKey="avgResponse" fill="oklch(0.72 0.18 65)" radius={[4, 4, 0, 0]} name="avgResponse" />
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-4 mt-2 justify-center">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className="w-3 h-2 rounded" style={{ background: 'oklch(0.42 0.1 168)' }} />护理次数
              </div>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <div className="w-3 h-2 rounded" style={{ background: 'oklch(0.72 0.18 65)' }} />响应时间(分钟)
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 近期护理记录 */}
        <Card className="border-border/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              近期护理记录
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentEvents.map((event, i) => {
                const cfg = eventStatusConfig[event.status];
                return (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30">
                    <div className={`w-2 h-2 rounded-full flex-shrink-0 ${cfg.dot}`} />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-foreground">{event.time} 护理事件</div>
                      <div className={`text-xs mt-0.5 ${cfg.color}`}>
                        {event.status === 'completed'
                          ? `已完成 · 响应时间 ${event.responseMinutes} 分钟`
                          : '护理人员正在处理中'}
                      </div>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      event.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {cfg.label}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 p-2.5 bg-muted/30 rounded-lg flex items-start gap-2">
              <Info className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground">
                护理记录已脱敏处理，不显示护理人员个人信息，所有数据均来源于系统自动记录。
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 皮肤状态周报 */}
      <Card className={`border-2 ${skinCfg.border}`}>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
            <SkinIcon className={`w-4 h-4 ${skinCfg.color}`} />
            皮肤状态周报
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className={`p-4 rounded-xl ${skinCfg.bg}`}>
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-sm font-semibold ${skinCfg.color}`}>{skinCfg.label}</span>
              <span className="text-xs text-muted-foreground">· 更新于 {skinWeeklyReport.date}</span>
            </div>
            <p className="text-sm text-foreground leading-relaxed">{skinWeeklyReport.description}</p>
            <p className="text-xs text-muted-foreground mt-2">— {skinWeeklyReport.updatedBy}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
