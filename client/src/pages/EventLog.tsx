import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { mockEvents, mockPatients, IncontinenceEvent } from '@/lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  ClipboardList, Clock, CheckCircle2, AlertCircle, Loader2,
  User, MapPin, StickyNote, ChevronDown, ChevronUp, Filter
} from 'lucide-react';
import { toast } from 'sonner';

const statusConfig = {
  pending: { label: '待响应', color: 'bg-red-100 text-red-700', dot: 'bg-red-500', icon: AlertCircle },
  responded: { label: '已响应', color: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500', icon: Loader2 },
  completed: { label: '已完成', color: 'bg-green-100 text-green-700', dot: 'bg-green-500', icon: CheckCircle2 },
};

function EventCard({ event, isNurse }: { event: IncontinenceEvent; isNurse: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const [responded, setResponded] = useState(false);
  const status = responded ? 'responded' : event.status;
  const cfg = statusConfig[status];
  const Icon = cfg.icon;

  const handleRespond = () => {
    setResponded(true);
    toast.success(`已确认响应 ${event.bedNo} 床位事件`, {
      description: `响应时间：${new Date().toLocaleTimeString('zh-CN')}`,
    });
  };

  const isLongExposure = (event.exposureDuration ?? 0) > 30;

  return (
    <Card className={`border-2 transition-all duration-200 ${
      status === 'pending' ? 'border-red-200 shadow-md' :
      status === 'responded' ? 'border-amber-200' :
      'border-border/60'
    }`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-0">
            {/* 状态指示 */}
            <div className={`mt-0.5 w-2.5 h-2.5 rounded-full flex-shrink-0 ${cfg.dot} ${status === 'pending' ? 'pulse-ring' : ''}`} />

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-foreground">{event.bedNo}</span>
                <span className="text-muted-foreground text-sm">{event.patientName}</span>
                <span className="text-xs text-muted-foreground">{event.ward}</span>
                {isLongExposure && (
                  <span className="text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded font-medium">
                    ⚠ 长时间暴露
                  </span>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-1 mt-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>失禁：{event.incontinenceTime.split(' ')[1]}</span>
                </div>
                <div className="flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" />
                  <span>报警：{event.alarmTime.split(' ')[1]}</span>
                </div>
                {event.responseTime && (
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>响应：{event.responseTime.split(' ')[1]}</span>
                  </div>
                )}
                {event.exposureDuration !== undefined && (
                  <div className={`flex items-center gap-1 font-medium ${isLongExposure ? 'text-red-600' : 'text-foreground'}`}>
                    <Clock className="w-3 h-3" />
                    <span>暴露：{event.exposureDuration} 分钟</span>
                  </div>
                )}
                {event.nurseName && (
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    <span>{event.nurseName}</span>
                  </div>
                )}
              </div>

              {expanded && event.notes && (
                <div className="mt-2 p-2 bg-muted/50 rounded-lg flex items-start gap-1.5">
                  <StickyNote className="w-3 h-3 text-muted-foreground mt-0.5 flex-shrink-0" />
                  <span className="text-xs text-muted-foreground">{event.notes}</span>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col items-end gap-2 flex-shrink-0">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${cfg.color}`}>
              {cfg.label}
            </span>
            <div className="flex items-center gap-1">
              {status === 'pending' && isNurse && (
                <Button size="sm" className="h-7 text-xs" onClick={handleRespond}
                  style={{ background: 'oklch(0.42 0.1 168)' }}>
                  确认响应
                </Button>
              )}
              {event.notes && (
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="p-1 rounded hover:bg-muted text-muted-foreground"
                >
                  {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function EventLog() {
  const { currentUser } = useAuth();
  const [filter, setFilter] = useState<'all' | 'pending' | 'responded' | 'completed'>('all');
  const isNurse = currentUser?.role === 'nurse';

  const filteredEvents = filter === 'all'
    ? mockEvents
    : mockEvents.filter(e => e.status === filter);

  const counts = {
    all: mockEvents.length,
    pending: mockEvents.filter(e => e.status === 'pending').length,
    responded: mockEvents.filter(e => e.status === 'responded').length,
    completed: mockEvents.filter(e => e.status === 'completed').length,
  };

  return (
    <div className="p-4 lg:p-6 space-y-5">
      {/* 页头 */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: 'Noto Serif SC, serif' }}>
            实时事件日志
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">今日 2026-04-19 · 共 {mockEvents.length} 条记录</p>
        </div>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { key: 'all', label: '全部', color: 'text-foreground' },
          { key: 'pending', label: '待响应', color: 'text-red-600' },
          { key: 'responded', label: '处理中', color: 'text-amber-600' },
          { key: 'completed', label: '已完成', color: 'text-green-600' },
        ].map(({ key, label, color }) => (
          <button
            key={key}
            onClick={() => setFilter(key as typeof filter)}
            className={`p-3 rounded-xl border-2 text-center transition-all ${
              filter === key ? 'border-primary bg-primary/5' : 'border-border/60 bg-card hover:border-primary/40'
            }`}
          >
            <div className={`text-xl font-bold tabular-nums ${color}`}>
              {counts[key as keyof typeof counts]}
            </div>
            <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
          </button>
        ))}
      </div>

      {/* 事件列表 */}
      <div className="space-y-3">
        {filteredEvents.length === 0 ? (
          <Card className="border-border/60">
            <CardContent className="py-12 text-center">
              <ClipboardList className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">暂无{filter !== 'all' ? '符合条件的' : ''}事件记录</p>
            </CardContent>
          </Card>
        ) : (
          filteredEvents.map(event => (
            <EventCard key={event.id} event={event} isNurse={isNurse} />
          ))
        )}
      </div>
    </div>
  );
}
