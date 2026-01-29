# AIFF Hackathon 2026 Website

第二届香港科技大学 AI 电影节黑客松官方网站

## 项目概述

- **名称**: AIFF Hackathon 2026 官方网站
- **目标**: 为 AIFF Hackathon 2026 活动提供官方信息发布、报名引导和品牌展示平台
- **受众**: 香港 K12 学生、教师、赞助商和合作伙伴

## 网站功能

### 已完成功能

1. **首页 Hero 区域**
   - 倒计时功能（距离 2026年3月28日主赛开始）
   - 渐变动画标题和粒子背景效果
   - 响应式设计，支持移动端

2. **关于活动**
   - 活动介绍和目标说明
   - 关键数据展示（36小时、300+参与者、3场工作坊、10支团队）
   - 活动特色亮点

3. **活动时间线**
   - 第一阶段：训练营（3场工作坊：3月1日、8日、15日）
   - 第二阶段：黑客松主赛（3月28-29日）
   - 第三阶段：成果展映（5月16-17日）
   - 特别联动：北影节推荐

4. **工作坊详情**
   - Workshop I: AI 技术基础
   - Workshop II: 进阶工作流
   - Workshop III: 创意叙事与选拔
   - 导师阵容展示

5. **主赛事信息**
   - 36小时创作挑战详情
   - 主题介绍：「AI 镜观香港」
   - 奖项设置说明

6. **合作伙伴**
   - 主办单位：HKUST、AMC
   - 合作伙伴：Google、Tapnow、可灵、腾讯、浙江卫视、北影节
   - 平台支持：Discord、WhatsApp、FilmFreeway

7. **报名入口**
   - 参赛资格说明
   - 报名流程指引
   - Luma 报名链接

8. **页脚**
   - 快速导航链接
   - 社交媒体链接
   - 联系方式

## 技术栈

- **框架**: Hono (Cloudflare Pages)
- **样式**: Tailwind CSS (CDN)
- **图标**: Font Awesome
- **字体**: Orbitron (科技感标题) + Noto Sans SC (中文正文)
- **部署**: Cloudflare Pages / Wrangler

## 项目结构

```
webapp/
├── src/
│   └── index.tsx        # 主应用入口
├── public/              # 静态资源
├── dist/                # 构建输出
├── ecosystem.config.cjs # PM2 配置
├── wrangler.jsonc       # Cloudflare 配置
├── package.json
└── README.md
```

## 本地开发

```bash
# 安装依赖
npm install

# 构建项目
npm run build

# 本地开发服务器
npm run preview
```

## 部署

```bash
# 构建并部署到 Cloudflare Pages
npm run deploy
```

## 设计特点

- **Cyberpunk 风格**: 深色背景、霓虹色彩、发光效果
- **动画效果**: 粒子背景、倒计时、滚动动画
- **响应式**: 完美支持桌面和移动端
- **中英双语**: 主要内容为中文，品牌元素为英文

## 关键日期

| 日期 | 活动 |
|------|------|
| 2026年3月1日 | Workshop I: AI 技术基础 |
| 2026年3月8日 | Workshop II: 进阶工作流 |
| 2026年3月15日 | Workshop III: 创意叙事与选拔 |
| 2026年3月28-29日 | 黑客松主赛（36小时） |
| 2026年5月16-17日 | AIFF 电影节展映 |

## 联系方式

- **邮箱**: hackathon@aiff.hkust.edu.hk
- **地址**: 香港科技大学
- **报名**: https://lu.ma/kvbofeuq

## 版权

© 2026 AIFF Hackathon. Powered by HKUST AMC.
