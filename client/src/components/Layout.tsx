import { useState } from 'react';
import { useLocation, Link } from 'wouter';
import { useAuth, roleLabels, roleColors } from '@/contexts/AuthContext';
import {
  LayoutDashboard,
  ClipboardList,
  FileText,
  Bell,
  Users,
  BarChart3,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { mockAlerts } from '@/lib/mockData';

interface NavItem {
  path: string;
  icon: React.ElementType;
  label: string;
  roles: string[];
  badge?: number;
}

const navItems: NavItem[] = [
  { path: '/dashboard', icon: LayoutDashboard, label: '总览', roles: ['nurse', 'supervisor', 'manager'] },
  { path: '/events', icon: ClipboardList, label: '事件日志', roles: ['nurse', 'supervisor', 'manager'] },
  { path: '/shift-report', icon: FileText, label: '交班报告', roles: ['supervisor', 'manager'] },
  { path: '/alerts', icon: Bell, label: '风险预警', roles: ['supervisor', 'manager'] },
  { path: '/family', icon: Users, label: '家属视图', roles: ['family'] },
  { path: '/statistics', icon: BarChart3, label: '数据统计', roles: ['manager'] },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const { currentUser, logout } = useAuth();
  const [location, setLocation] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const unreadAlerts = mockAlerts.filter(a => !a.isRead).length;

  const visibleNavItems = navItems.filter(item =>
    currentUser ? item.roles.includes(currentUser.role) : false
  );

  const handleLogout = () => {
    logout();
    setLocation('/');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-5 border-b border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-white font-semibold text-base leading-tight" style={{ fontFamily: 'Noto Serif SC, serif' }}>
              压疮前哨
            </div>
            <div className="text-sidebar-foreground/50 text-xs">护理数字化管理</div>
          </div>
        </div>
      </div>

      {/* 用户信息 */}
      {currentUser && (
        <div className="px-4 py-3 border-b border-sidebar-border">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-sidebar-primary/30 flex items-center justify-center text-white text-sm font-medium">
              {currentUser.name[0]}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm font-medium truncate">{currentUser.name}</div>
              <div className="text-sidebar-foreground/60 text-xs">{roleLabels[currentUser.role]}</div>
            </div>
          </div>
        </div>
      )}

      {/* 导航菜单 */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {visibleNavItems.map(item => {
          const isActive = location === item.path || location.startsWith(item.path + '/');
          const Icon = item.icon;
          const badge = item.path === '/alerts' ? unreadAlerts : item.badge;

          return (
            <Link key={item.path} href={item.path}>
              <button
                onClick={() => setSidebarOpen(false)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150 ${
                  isActive
                    ? 'bg-sidebar-accent text-white border-l-2 border-sidebar-primary pl-[10px]'
                    : 'text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="flex-1 text-left">{item.label}</span>
                {badge && badge > 0 && (
                  <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">
                    {badge}
                  </span>
                )}
                {isActive && <ChevronRight className="w-3 h-3 opacity-50" />}
              </button>
            </Link>
          );
        })}
      </nav>

      {/* 底部退出 */}
      <div className="p-3 border-t border-sidebar-border">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-white transition-all duration-150"
        >
          <LogOut className="w-4 h-4" />
          <span>退出登录</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* 桌面侧边栏 */}
      <aside
        className="hidden lg:flex w-56 flex-col flex-shrink-0"
        style={{ background: 'oklch(0.28 0.06 185)' }}
      >
        <SidebarContent />
      </aside>

      {/* 移动端侧边栏遮罩 */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-40 bg-black/50"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* 移动端侧边栏 */}
      <aside
        className={`lg:hidden fixed left-0 top-0 bottom-0 z-50 w-64 transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ background: 'oklch(0.28 0.06 185)' }}
      >
        <div className="absolute top-4 right-4">
          <button onClick={() => setSidebarOpen(false)} className="text-white/60 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>
        <SidebarContent />
      </aside>

      {/* 主内容区 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* 顶部栏 */}
        <header className="h-14 flex items-center justify-between px-4 lg:px-6 bg-card border-b border-border flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-1.5 rounded-lg hover:bg-muted text-muted-foreground"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-sm text-muted-foreground">
              {new Date().toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' })}
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* 预警提示 */}
            {unreadAlerts > 0 && (
              <Link href="/alerts">
                <button className="relative p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                </button>
              </Link>
            )}

            {currentUser && (
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-medium"
                  style={{ background: 'oklch(0.42 0.1 168)' }}>
                  {currentUser.name[0]}
                </div>
                <span className="hidden sm:block text-sm font-medium text-foreground">{currentUser.name}</span>
                <span className={`hidden sm:block text-xs px-2 py-0.5 rounded-full font-medium ${roleColors[currentUser.role]}`}>
                  {roleLabels[currentUser.role]}
                </span>
              </div>
            )}
          </div>
        </header>

        {/* 页面内容 */}
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
