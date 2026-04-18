import { useState } from 'react';
import { useLocation } from 'wouter';
import { useAuth, roleLabels } from '@/contexts/AuthContext';
import { mockUsers } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Activity, Bell, FileText, Users } from 'lucide-react';

const LOGIN_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663571982349/eHA46gpbxQmKAcPLftmmoj/login-bg-WNWMozvnbwMjggpQKjjUPk.webp';

export default function Login() {
  const { login } = useAuth();
  const [, setLocation] = useLocation();
  const [selected, setSelected] = useState<string | null>(null);

  const handleLogin = () => {
    if (selected) {
      login(selected);
      setLocation('/dashboard');
    }
  };

  const roleColorMap: Record<string, string> = {
    nurse: 'border-blue-200 bg-blue-50 hover:border-blue-400',
    supervisor: 'border-purple-200 bg-purple-50 hover:border-purple-400',
    manager: 'border-amber-200 bg-amber-50 hover:border-amber-400',
    family: 'border-green-200 bg-green-50 hover:border-green-400',
  };
  const roleBadgeMap: Record<string, string> = {
    nurse: 'bg-blue-100 text-blue-700',
    supervisor: 'bg-purple-100 text-purple-700',
    manager: 'bg-amber-100 text-amber-700',
    family: 'bg-green-100 text-green-700',
  };

  return (
    <div className="min-h-screen flex">
      {/* 左侧：品牌区 */}
      <div
        className="hidden lg:flex lg:w-5/12 flex-col justify-between p-12 relative overflow-hidden"
        style={{
          background: 'linear-gradient(160deg, oklch(0.28 0.06 185) 0%, oklch(0.38 0.09 168) 60%, oklch(0.45 0.1 155) 100%)',
        }}
      >
        {/* 背景装饰图 */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage: `url(${LOGIN_BG})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <span className="text-white/90 text-lg font-medium tracking-wide" style={{ fontFamily: 'Noto Serif SC, serif' }}>
              压疮前哨
            </span>
          </div>
          <p className="text-white/50 text-sm mt-1">护理数字化记录与交班系统</p>
        </div>

        <div className="relative z-10 space-y-6">
          <h1 className="text-4xl font-bold text-white leading-tight" style={{ fontFamily: 'Noto Serif SC, serif' }}>
            让每一次护理<br />都有迹可查
          </h1>
          <p className="text-white/70 text-base leading-relaxed">
            实时事件记录 · 自动交班报告<br />
            家属透明可视 · 压疮风险预警
          </p>

          <div className="grid grid-cols-2 gap-3 mt-8">
            {[
              { icon: Activity, label: '实时监测', desc: '自动记录每次护理事件' },
              { icon: FileText, label: '智能交班', desc: '一键生成结构化报告' },
              { icon: Bell, label: '风险预警', desc: '三级预警提前干预' },
              { icon: Users, label: '家属可视', desc: '透明护理建立信任' },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                <Icon className="w-5 h-5 text-white/80 mb-1.5" />
                <div className="text-white text-sm font-medium">{label}</div>
                <div className="text-white/50 text-xs mt-0.5">{desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 text-white/30 text-xs">
          © 2026 压疮前哨 · 护理数字化管理平台
        </div>
      </div>

      {/* 右侧：登录区 */}
      <div className="flex-1 flex flex-col items-center justify-center p-6 lg:p-12 bg-background">
        {/* 移动端Logo */}
        <div className="lg:hidden flex items-center gap-2 mb-8">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'oklch(0.42 0.1 168)' }}>
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-semibold text-foreground" style={{ fontFamily: 'Noto Serif SC, serif' }}>
            压疮前哨
          </span>
        </div>

        <div className="w-full max-w-md">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2" style={{ fontFamily: 'Noto Serif SC, serif' }}>
              选择登录身份
            </h2>
            <p className="text-muted-foreground text-sm">
              请选择您的角色以进入对应功能界面（演示模式）
            </p>
          </div>

          <div className="space-y-3 mb-6">
            {mockUsers.map(user => (
              <button
                key={user.id}
                onClick={() => setSelected(user.id)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                  selected === user.id
                    ? 'border-primary bg-primary/5 shadow-md'
                    : roleColorMap[user.role]
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-foreground">{user.name}</div>
                    <div className="text-muted-foreground text-sm mt-0.5">
                      {user.ward ? `${user.ward} · ` : ''}{roleLabels[user.role]}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${roleBadgeMap[user.role]}`}>
                      {roleLabels[user.role]}
                    </span>
                    {selected === user.id && (
                      <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <Button
            className="w-full h-12 text-base font-medium"
            onClick={handleLogin}
            disabled={!selected}
            style={{ background: selected ? 'oklch(0.42 0.1 168)' : undefined }}
          >
            进入系统
          </Button>

          <p className="text-center text-xs text-muted-foreground mt-4">
            本系统为演示版本，数据均为模拟数据
          </p>
        </div>
      </div>
    </div>
  );
}
