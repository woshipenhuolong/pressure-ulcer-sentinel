# 压疮前哨 - 护理数字化记录与交班系统

> **Pressure Ulcer Sentinel** — A digital nursing record and shift handover system for elderly care institutions

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![React](https://img.shields.io/badge/React-19-blue.svg)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue.svg)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-teal.svg)](https://tailwindcss.com)

---

## 项目简介

**压疮前哨**是一款面向养老机构的护理数字化管理小程序，围绕"发现—保护—记录"护理闭环构建，将每一次失禁护理事件转化为可追溯、可管理、可分析的数字化记录。

系统核心价值在于将护理过程中原本分散、隐性、易丢失的信息，以结构化、自动化的方式沉淀为可供多方使用的护理数据资产，从根本上改变"护理做了但无迹可查"的现状。

---

## 功能模块

### 2.6.1 实时事件日志
- 自动生成结构化护理事件记录（床位编号、患者标识、失禁时间、响应时间、暴露时长等）
- 护理员可在线确认响应、填写事件备注
- 支持按状态（待响应/处理中/已完成）筛选

### 2.6.2 自动交班报告
- 按班次自动汇总各床位护理信息
- 展示平均暴露时长、最长暴露时长、责任护理人员等关键指标
- 一键推送至接班护理人员，支持PDF导出

### 2.6.3 家属可视化界面
- 向授权家属开放脱敏护理记录
- 展示本周护理事件趋势图、响应时间趋势
- 皮肤状态周报、机构护理提示
- 遵循"可读、可信、适度"三原则

### 2.6.4 压疮风险预警
- **一级预警**：单次湿热暴露时长超过30分钟
- **二级预警**：连续3次及以上平均响应时间超过阈值
- **三级预警**：失禁频率较近7日均值增加50%以上
- 支持按预警等级筛选，一键标记已读

---

## 用户角色与权限

| 角色 | 可使用功能 | 可查阅范围 |
|------|-----------|-----------|
| 护理员 | 报警接收、响应确认、备注填写 | 本人负责床位 |
| 班组长 | 以上全部 + 交班报告、二级预警 | 本班次全部床位 |
| 机构管理者 | 以上全部 + 历史数据、统计分析 | 机构全部床位 |
| 家属 | 护理事件查阅、皮肤状态周报 | 关联患者脱敏记录 |

---

## 技术栈

| 技术 | 版本 | 用途 |
|------|------|------|
| React | 19 | 前端框架 |
| TypeScript | 5.6 | 类型安全 |
| Tailwind CSS | 4.0 | 样式系统 |
| shadcn/ui | latest | UI组件库 |
| Recharts | 2.x | 数据可视化 |
| Wouter | 3.x | 客户端路由 |
| Vite | 7.x | 构建工具 |

---

## 快速开始

```bash
# 克隆仓库
git clone https://github.com/YOUR_USERNAME/pressure-ulcer-sentinel.git
cd pressure-ulcer-sentinel

# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build
```

访问 `http://localhost:3000` 查看应用。

---

## 演示账号

| 角色 | 姓名 | 说明 |
|------|------|------|
| 护理员 | 李晓燕 | A区护理员，可查看事件日志 |
| 护理员 | 王芳 | A区护理员 |
| 班组长 | 张主任 | A区班组长，可查看交班报告和预警 |
| 机构管理者 | 陈院长 | 可查看全部功能和数据统计 |
| 家属 | 刘家属 | 关联A-03床位患者，查看家属视图 |

---

## 设计理念

采用**温暖医疗关怀（Warm Clinical）**设计风格：

- **色彩体系**：米白底色 + 深蓝绿主色（#1A6B5A）+ 暖橙强调 + 预警红
- **字体系统**：Noto Serif SC（标题）+ Noto Sans SC（正文）
- **布局范式**：左侧固定导航 + 主内容区自适应布局
- **交互原则**：操作即时反馈，预警状态脉冲动画，卡片悬停提升

---

## 项目结构

```
client/
  src/
    pages/          # 页面组件
      Login.tsx     # 登录页（角色选择）
      Dashboard.tsx # 总览仪表盘
      EventLog.tsx  # 实时事件日志
      ShiftReport.tsx # 自动交班报告
      Alerts.tsx    # 压疮风险预警
      FamilyView.tsx # 家属可视化界面
      Statistics.tsx # 数据统计分析
    components/
      Layout.tsx    # 主布局（侧边栏+顶部栏）
    contexts/
      AuthContext.tsx # 认证上下文（角色权限）
    lib/
      mockData.ts   # 模拟数据
```

---

## License

MIT © 2026 压疮前哨团队
