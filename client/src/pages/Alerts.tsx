import { useState } from 'react';
import { mockAlerts, Alert } from '@/lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Bell, BellOff, AlertTriangle, Clock, TrendingUp, CheckCircle2,
  ChevronDown, ChevronUp, Info
} from 'lucide-react';
import { toast } from 'sonner';

const levelConfig = {
  1: {
    label: '一级预警',
    sublabel: '单次长时间暴露',
    color: 'border-amber-300 bg-amber-50',
    badge: 'bg-amber-100 text-amber-800',
    headerBg: 'bg-amber-100',
    icon: Clock,
    iconColor: 'text-amber-600',
    dot: 'bg-amber-500',
    desc: '当单次失禁事件的湿热暴露时长超过30分钟时触发',
  },
  2: {
    label: '二级预警',
    sublabel: '连续响应时间偏长',
    color: 'border-orange-300 bg-orange-50',
    badge: 'bg-orange-100 text-orange-800',
    headerBg: 'bg-orange-100',
    icon: AlertTriangle,
    iconColor: 'text-orange-600',
    dot: 'bg-orange-500',
    desc: '当某一床位连续3次及以上失禁事件的平均响应时间超过阈值时触发',
  },
  3: {
    label: '三级预警',
    sublabel: '失禁频率异常增加',
    color: 'border-red-300 bg-red-50',
    badge: 'bg-red-100 text-red-800',
    headerBg: 'bg-red-100',
    icon: TrendingUp,
    iconColor: 'text-red-600',
    dot: 'bg-red-500',
    desc: '当患者失禁频率较近7日均值增加50%以上时触发',
  },
};

function AlertCard({ alert, onRead }: { alert: Alert; onRead: (id: string) => void }) {
  const [expanded, setExpanded] = useState(!alert.isRead);
  const cfg = levelConfig[alert.level];
  const Icon = cfg.icon;

  return (
    <Card className={`border-2 transition-all duration-200 ${alert.isRead ? 'border-border/60 opacity-70' : cfg.color}`}>
      <CardContent className="p-0">
        <button
          className="w-full p-4 text-left"
          onClick={() => setExpanded(!expanded)}
        >
          <div className="flex items-start gap-3">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${cfg.headerBg}`}>
              <Icon className={`w-5 h-5 ${cfg.iconColor}`} />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${cfg.badge}`}>
                  {cfg.label}
                </span>
                <span className="text-sm font-semibold text-foreground">{alert.bedNo}</span>
                <span className="text-sm text-muted-foreground">{alert.patientName}</span>
                {!alert.isRead && (
                  <span className="w-2 h-2 rounded-full bg-red-500 inline-block" />
                )}
              </div>
              <p className="text-sm font-medium text-foreground mt-1">{alert.message}</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                触发时间：{alert.triggeredAt.split(' ')[1]}
              </p>
            </div>

            <div className="flex-shrink-0">
              {expanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
            </div>
          </div>
        </button>

        {expanded && (
          <div className="px-4 pb-4 border-t border-border/40">
            <div className="mt-3 p-3 bg-white/70 rounded-xl">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                <p className="text-sm text-foreground leading-relaxed">{alert.details}</p>
              </div>
            </div>
            {!alert.isRead && (
              <div className="mt-3 flex justify-end">
                <Button
                  size="sm"
                  variant="outline"
                  className="gap-1.5 text-xs"
                  onClick={(e) => { e.stopPropagation(); onRead(alert.id); }}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  标记已读
                </Button>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export default function Alerts() {
  const [alerts, setAlerts] = useState(mockAlerts);
  const [levelFilter, setLevelFilter] = useState<number | null>(null);

  const handleRead = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, isRead: true } : a));
    toast.success('已标记为已读');
  };

  const handleReadAll = () => {
    setAlerts(prev => prev.map(a => ({ ...a, isRead: true })));
    toast.success('已全部标记为已读');
  };

  const filtered = levelFilter ? alerts.filter(a => a.level === levelFilter) : alerts;
  const unreadCount = alerts.filter(a => !a.isRead).length;

  return (
    <div className="p-4 lg:p-6 space-y-5">
      {/* 页头 */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: 'Noto Serif SC, serif' }}>
            压疮风险预警
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {unreadCount > 0 ? `${unreadCount} 条未读预警需要处理` : '所有预警已处理'}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={handleReadAll} className="gap-1.5">
            <BellOff className="w-4 h-4" />
            全部标记已读
          </Button>
        )}
      </div>

      {/* 预警等级说明 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {([1, 2, 3] as const).map(level => {
          const cfg = levelConfig[level];
          const count = alerts.filter(a => a.level === level).length;
          const unread = alerts.filter(a => a.level === level && !a.isRead).length;
          return (
            <button
              key={level}
              onClick={() => setLevelFilter(levelFilter === level ? null : level)}
              className={`p-3 rounded-xl border-2 text-left transition-all ${
                levelFilter === level ? 'border-primary shadow-md' : 'border-border/60 hover:border-primary/40'
              } bg-card`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${cfg.badge}`}>
                  {cfg.label}
                </span>
                <div className="flex items-center gap-1">
                  <span className="text-lg font-bold text-foreground tabular-nums">{count}</span>
                  {unread > 0 && (
                    <span className="text-xs bg-red-100 text-red-700 px-1 rounded-full">{unread}未读</span>
                  )}
                </div>
              </div>
              <p className="text-xs text-muted-foreground">{cfg.sublabel}</p>
              <p className="text-xs text-muted-foreground/70 mt-0.5 leading-relaxed">{cfg.desc}</p>
            </button>
          );
        })}
      </div>

      {/* 预警列表 */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <Card className="border-border/60">
            <CardContent className="py-12 text-center">
              <CheckCircle2 className="w-12 h-12 text-green-400 mx-auto mb-3" />
              <p className="text-muted-foreground">暂无预警记录</p>
            </CardContent>
          </Card>
        ) : (
          filtered.map(alert => (
            <AlertCard key={alert.id} alert={alert} onRead={handleRead} />
          ))
        )}
      </div>
    </div>
  );
}
