<div align="center">

# TBTI · 交易人格十六型

**Trader Behavior Type Indicator**

24 道快问快答，3 分钟，用 RFDC 四维模型测出你的交易人格。

你是钻石手还是纸手？聪明钱还是接盘侠？

**[在线体验 → wolfyxbt.github.io/tbti](https://wolfyxbt.github.io/tbti/)**

[创作者 @wolfyxbt](https://x.com/wolfyxbt) · [GitHub 仓库](https://github.com/wolfyxbt/tbti)

</div>

---

## 这是什么

TBTI 是一个面向币圈和交易爱好者的趣味人格测试。它把交易者的行为偏好拆成四个互相独立的维度，每个维度两极相对，四个字母拼在一起，就是你的交易人格类型，一共 16 种。

它测的是「你天然舒服的做法」，不是「正确的做法」。两极没有好坏：进攻不等于鲁莽，防守不等于胆小；跟着人群走不等于盲从，和人群反着来也不等于聪明。看清自己的默认设置，才谈得上扬长避短。

## 玩法与特性

- **3 分钟出结果**：24 道快问快答，凭第一感觉选，自动跳题
- **重测不重样**：每次测试从 48 题池里随机抽卷，重新开始就是一份新卷
- **16 个拟人形象**：每种人格都有一个低多边形风格的专属角色
- **四维得分条**：结果页用横条展示你在每个维度上的具体倾向（如「进攻 63%」），平局会标注「边界型」
- **一键晒结果**：自动合成 2894×1612 的分享海报（角色卡 + 类型码 + 四维数据条），支持下载与复制到剪贴板
- **隐私友好**：纯前端应用，没有后端，你的所有作答只保存在本机浏览器里，不收集、不上传
- **双端适配**：手机与电脑都能完整流畅地测完、看结果、存海报

## RFDC 四维模型

| 维度 | 两极 | 测什么 |
|------|------|--------|
| **R** 风险偏好（Risk） | **A** 进攻 / **D** 防守 | 面对机会与风险，你先想赢多少，还是先想别输 |
| **F** 出手频率（Frequency） | **H** 高频 / **L** 低频 | 你是常常调仓换手的行动派，还是定了就不动的长线派 |
| **D** 决策驱动（Decision） | **R** 理性 / **I** 情绪 | 拍板那一下，你靠规则清单，还是靠直觉手感 |
| **C** 市场位置（Conviction） | **T** 顺势 / **C** 逆势 | 人潮涌来时，你是跟着走，还是掉头走 |

每道题只计入一个维度；每个维度独立计分，得分高的一极成为你的字母。两极打平时，按更保守的一端判定（防守 / 低频 / 理性 / 顺势），并在结果页标注「边界型」。

## 十六种交易人格

### 进攻 · 理性（紫）

| <img src="public/characters/AHRT.webp" width="140"> | <img src="public/characters/AHRC.webp" width="140"> | <img src="public/characters/ALRT.webp" width="140"> | <img src="public/characters/ALRC.webp" width="140"> |
|:---:|:---:|:---:|:---:|
| **AHRT** 科学家<br>让规则去追风口。 | **AHRC** 阿尔法<br>在无人处出手。 | **ALRT** 高手<br>不出手，则已。 | **ALRC** 聪明钱<br>在冷清处下注，在喧嚣处离场。 |

### 进攻 · 情绪（绿）

| <img src="public/characters/AHIT.webp" width="140"> | <img src="public/characters/AHIC.webp" width="140"> | <img src="public/characters/ALIT.webp" width="140"> | <img src="public/characters/ALIC.webp" width="140"> |
|:---:|:---:|:---:|:---:|
| **AHIT** 韭菜<br>热闹在哪，人就在哪。 | **AHIC** 赌狗<br>别人清仓，我梭哈。 | **ALIT** 山顶洞人<br>一入场，便是山高水长。 | **ALIC** 接盘侠<br>你们不要的，我都收下。 |

### 防守 · 理性（蓝）

| <img src="public/characters/DHRT.webp" width="140"> | <img src="public/characters/DHRC.webp" width="140"> | <img src="public/characters/DLRT.webp" width="140"> | <img src="public/characters/DLRC.webp" width="140"> |
|:---:|:---:|:---:|:---:|
| **DHRT** 量化哥<br>把交易交给系统。 | **DHRC** 牛马<br>一格一格，搬回利润。 | **DLRT** 钻石手<br>时间，是我的杠杆。 | **DLRC** 定投哥<br>跌，就是打折。 |

### 防守 · 情绪（金）

| <img src="public/characters/DHIT.webp" width="140"> | <img src="public/characters/DHIC.webp" width="140"> | <img src="public/characters/DLIT.webp" width="140"> | <img src="public/characters/DLIC.webp" width="140"> |
|:---:|:---:|:---:|:---:|
| **DHIT** 老韭菜<br>热闹还追，但只带零钱。 | **DHIC** 纸手<br>涨一点，就想跑。 | **DLIT** 老登<br>等大家都说好，我再慢慢来。 | **DLIC** 胆小鬼<br>贪婪也观望，恐惧也观望。 |

> 中文名只是外号，不参与人格定义；每一型的特质、优势与风险全部由四个字母推导。

## 本地运行

```bash
git clone https://github.com/wolfyxbt/tbti.git
cd tbti
npm install
npm run dev        # 本地开发，默认 http://localhost:5173
```

其他命令：

```bash
npm test           # 计分引擎与题库结构的单元测试
npm run build      # 产出纯静态 dist/，可直接部署到任意静态托管
npm run lint       # 代码检查
```

## 技术栈

- **前端**：Vite + React 19 + TypeScript + Tailwind CSS v4
- **路由**：react-router-dom（`/`、`/quiz`、`/result/:code`、`/types/:code`、`/about`）
- **测试**：vitest
- **无后端**：计分、组卷、分享图合成全部在浏览器内完成

## 项目结构

```text
src/data/dimensions.ts        # RFDC 四维定义（两极文案、平局默认极）
src/data/questions.ts         # 48 题池（每维 12 题，方向各 6，id 稳定）
src/data/types.ts             # 16 型档案（特质 / 优势 / 风险 / 适合节奏）
src/lib/paper.ts              # 组卷器（每次抽 24 题，维度交错）
src/lib/scoring.ts            # 计分引擎（按卷计分，平局规则）
src/lib/shareImage.ts         # 2894×1612 分享海报合成
public/characters/*.webp      # 16 型拟人形象
content/characters/sheets.md  # 16 型拟人设定卡
```

## 免责声明

- TBTI 是一个关于「交易行为偏好」的趣味自测，结果只描述你做决定时的风格倾向，不评价能力，也不预测收益
- 本测试不构成任何投资建议、荐股或收益承诺；任何一种风格都可能赚钱，也都可能亏钱，请勿依据测试结果做出真实交易决策
- 测试灵感来自常见的四维类型测试框架，与 MBTI® 及其商标持有方无任何关联
- 你的所有作答仅保存在本机浏览器中，我们不收集、不上传你的答案

## 创作者

由 [@wolfyxbt](https://x.com/wolfyxbt) 出品。欢迎在 X 上关注、反馈与讨论。
