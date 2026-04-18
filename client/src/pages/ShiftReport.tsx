import { useState } from 'react';
import { mockShiftReports, BedShiftReport } from '@/lib/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  FileText, Clock, User, AlertTriangle, ChevronDown, ChevronUp,
  Download, Send, CheckCircle2, Stethoscope
} from 'lucide-react';
import { toast } from 'sonner';

const shiftTypeLabels = {
  morning: '早班（06:00-14:00）',
  afternoon: '中班（14:00-22:00）',
  night: '夜班（22:00-06:00）',
};

function BedReportRow({ report }: { report: BedShiftReport }) {
  const [expanded, setExpanded] = useState(false);
  const isHighRisk = report.avgExposureMinutes > 25 || report.maxExposureMinutes > 30;

  return (
    <div className={`border rounded-xl overflow-hidden transition-all ${
      isHighRisk ? 'border-orange-200' : 'border-border/60'
    }`}>
      <button
        className={`w-full p-4 text-left flex items-center gap-4 hover:bg-muted/30 transition-colors ${
          isHighRisk ? 'bg-orange-50/50' : 'bg-card'
        }`}
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex-shrink-0 w-16">
          <div className="font-bold text-foreground">{report.bedNo}</div>
          <div className="text-xs text-muted-foreground truncate">{report.patientName}</div>
        </div>

        <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
          <div>
            <div className="text-muted-foreground text-xs">事件次数</div>
            <div className="font-semibold text-foreground">{report.totalEvents} 次</div>
          </div>
          <div>
            <div className="text-muted-foreground text-xs">平均暴露</div>
            <div className={`font-semibold ${report.avgExposureMinutes > 25 ? 'text-orange-600' : 'text-foreground'}`}>
              {report.avgExposureMinutes} 分钟
            </div>
          </div>
          <div>
            <div className="text-muted-foreground text-xs">最长暴露</div>
            <div className={`font-semibold ${report.maxExposureMinutes > 30 ? 'text-red-600' : 'text-foreground'}`}>
              {report.maxExposureMinutes} 分钟
              {report.maxExposureTime && <span className="text-xs font-normal text-muted-foreground ml-1">@{report.maxExposureTime}</span>}
            </div>
          </div>
          <div>
            <div className="text-muted-foreground text-xs">责任护理</div>
            <div className="font-medium text-foreground text-xs">
              {report.nurses.length > 0 ? report.nurses.join('、') : '—'}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {isHighRisk && (
            <span className="text-xs bg-orange-100 text-orange-700 px-1.5 py-0.5 rounded font-medium">
              需关注
            </span>
          )}
          {expanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 pt-0 border-t border-border/60 bg-muted/20">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
            <div>
              <div className="text-xs font-medium text-muted-foreground mb-1 flex items-center gap-1">
                <Stethoscope className="w-3 h-3" /> 皮肤状态
              </div>
              <p className="text-sm text-foreground bg-white rounded-lg p-2.5 border border-border/60">
                {report.skinStatus}
              </p>
            </div>
            {report.notes && (
              <div>
                <div className="text-xs font-medium text-muted-foreground mb-1 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> 交班注意事项
                </div>
                <p className="text-sm text-foreground bg-amber-50 rounded-lg p-2.5 border border-amber-200">
                  {report.notes}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ShiftReport() {
  const report = mockShiftReports[0];
  const [pushed, setPushed] = useState(false);

  const handlePush = () => {
    setPushed(true);
    toast.success('交班报告已推送至接班护理人员', {
      description: '接班人员将在小程序端收到通知',
    });
  };

  const handleDownload = () => {
    toast.info('报告导出功能', { description: '实际部署后支持PDF导出' });
  };

  const highRiskBeds = report.bedReports.filter(r => r.avgExposureMinutes > 25 || r.maxExposureMinutes > 30);

  return (
    <div className="p-4 lg:p-6 space-y-5">
      {/* 页头 */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-foreground" style={{ fontFamily: 'Noto Serif SC, serif' }}>
            自动交班报告
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {report.shiftDate} · {shiftTypeLabels[report.shiftType]} · {report.ward}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleDownload} className="gap-1.5">
            <Download className="w-4 h-4" /> 导出报告
          </Button>
          <Button size="sm" onClick={handlePush} disabled={pushed}
            className="gap-1.5" style={{ background: pushed ? undefined : 'oklch(0.42 0.1 168)' }}>
            {pushed ? <CheckCircle2 className="w-4 h-4" /> : <Send className="w-4 h-4" />}
            {pushed ? '已推送' : '推送至接班'}
          </Button>
        </div>
      </div>

      {/* 班次摘要 */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {
            label: '本班事件总数',
            value: report.bedReports.reduce((s, r) => s + r.totalEvents, 0),
            unit: '次',
            color: 'text-blue-600',
            bg: 'bg-blue-50',
          },
          {
            label: '平均暴露时长',
            value: Math.round(
              report.bedReports.filter(r => r.totalEvents > 0).reduce((s, r) => s + r.avgExposureMinutes, 0) /
              Math.max(report.bedReports.filter(r => r.totalEvents > 0).length, 1)
            ),
            unit: '分钟',
            color: 'text-teal-600',
            bg: 'bg-teal-50',
          },
          {
            label: '需重点关注',
            value: highRiskBeds.length,
            unit: '个床位',
            color: 'text-orange-600',
            bg: 'bg-orange-50',
          },
          {
            label: '报告生成时间',
            value: report.generatedAt.split(' ')[1].slice(0, 5),
            unit: '',
            color: 'text-muted-foreground',
            bg: 'bg-muted',
          },
        ].map(({ label, value, unit, color, bg }) => (
          <Card key={label} className="border-border/60">
            <CardContent className="p-3">
              <div className={`text-xl font-bold tabular-nums ${color}`}>
                {value}<span className="text-sm font-normal text-muted-foreground ml-1">{unit}</span>
              </div>
              <div className="text-xs text-muted-foreground mt-0.5">{label}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 高风险提示 */}
      {highRiskBeds.length > 0 && (
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-4">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="font-semibold text-orange-800 text-sm">接班重点关注床位</div>
              <div className="text-orange-700 text-sm mt-1">
                以下床位本班次暴露时间偏长，建议接班护理人员优先巡视：
                <span className="font-semibold ml-1">
                  {highRiskBeds.map(r => r.bedNo).join('、')}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 床位详细报告 */}
      <div>
        <h2 className="text-base font-semibold text-foreground mb-3 flex items-center gap-2">
          <FileText className="w-4 h-4 text-primary" />
          各床位护理摘要
          <span className="text-xs font-normal text-muted-foreground">点击展开详情</span>
        </h2>
        <div className="space-y-2">
          {report.bedReports.map(bedReport => (
            <BedReportRow key={bedReport.bedNo} report={bedReport} />
          ))}
        </div>
      </div>
    </div>
  );
}
