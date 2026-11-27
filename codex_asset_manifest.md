# 《搭伙 · 运动校园》v2.6（方案 C · 分频道青春色）全 10 屏视觉素材清单（交付 Codex）

> **设计方案**：方案 C · 分频道青春色（`01/02/07 跑步 · 酸橙活力绿` / `03/04/10 赛事与榜单 · 冰川蓝×电光紫` / `05/08/09 搭子社区 · 薄荷青` / `06 个人中心 · 珠光三色轻弥散`）
> **对应页面**：全 10 屏完整闭环（`01 校园跑首页`、`02 自由跑轨迹与结算`、`03 赛事校园广场`、`04 赛事详情`、`05 社区搭子圈`、`06 我的个人中心`、`07 跑步进行中 HUD`、`08 搭子组局详情`、`09 发起组局`、`10 校园排行榜`）
> **核心升级要求**：
> 1. **配图必须真实**：所有 Banner、活动海报、赛事卡片、用户头像全面采用**自然光真实校园运动纪实摄影**（拒绝廉价扁平卡通与塑料感动漫图）；
> 2. **Icon 必须极轻、淡雅、通透**：参考国外极简现代 App / VisionOS 磨砂玻璃风格——低饱和浅彩通透渐变（12%–26% 透明轻玻璃叠层 + 1px 白色高光边缘），拒绝高饱和糖果实心球；
> 3. **艺术标题字独立输出**：6 组高辨识度中文定制艺术标题字透明 PNG，直接替换设计稿顶部大标题占位。

---

## 一、全局美术规范（请 Codex 严格遵循）

### 1. 方案 C 分频道氛围色板

| 频道 / 场景 | 顶部弥散主色 | 辅助空气过渡色 | 画布轻底色 | 强反差压阵色 | 高能点缀色 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **01 / 02 校园跑 & 结算** | `#C6FA4B` 酸橙绿 | `#B2F5EA` 薄荷冰 | `#F4F8EE` 淡青白 | `#141619` 酷黑 | `#22C55E` 翡翠绿 |
| **03 / 04 赛事 & 详情** | `#CBE7FF` 冰川蓝 | `#DFD3FF` 薰衣草 | `#F4F5FB` 柔紫白 | `#1B1538` 深空紫黑 | `#6C3CE9` 电光紫 / `#B8F22C` 荧光绿 |
| **05 社区 · 搭子圈** | `#A7F3D0` 薄荷青 | `#D9F99D` 浅青柠 | `#F3FAF7` 轻薄荷白 | `#141619` 酷黑 | `#10B981` 活力绿 |
| **06 我的 · 个人中心** | `#DDF9EE` 浅薄荷 | `#E2EEFF` 冰川微蓝 | `#F6F8FA` 珠光浅灰 | `#141619` 磨砂黑卡 | `#B8F22C` 酸橙点缀 |

### 2. 四类素材统一品质与负面约束

- **真实摄影规范（`IMG-*`, `AVT-*`）**：35mm / 50mm f/1.8 自然光青春纪实感，真实东亚大学生面孔与运动服褶皱，清透胶片级调色（微微偏青绿/暖阳光高光），**无文字、无水印、无摆拍广告僵硬感**。
- **轻透渐变玻璃 Icon 规范（`ICO-*`）**：参考国外极简玻璃质感图标（Apple / Linear / Framer 轻量风）——底层为柔和半透明浅彩渐变玻璃片（极低饱和、高明度、通透空气感），前景为简洁圆润的双层磨砂白/浅彩几何图形，带 1px 细腻白色左上高光描边与极轻漫反射投影，**纯透明背景 PNG**。
- **艺术标题字规范（`TYP-*`）**：简洁现代黑体/圆黑变形 + 轻微 5°–8° 动感斜切 + 局部荧光笔刷或微笑弧线微装饰，笔画干净利落、高对比可读，**纯透明背景 PNG**。
- **通用 Negative Prompt（生成摄影与图标时务必附带）**：
  `cheap flat cartoon, clipart, anime illustration, oversaturated neon candy ball, heavy dark drop shadow, plastic glossy skin, stock photo stiffness, garbled text, random letters, watermark, logo overlay, extra limbs, distorted fingers`

---

## 二、A 类：页面艺术标题字清单（8 组 · P0）

> **格式**：3x 高清 **透明背景 PNG**，四周保留 `8%` 安全边距；中文笔画务必端正无错字，若模型生成中文笔画不稳定，建议使用矢量字体设计工具 / SVG 路径精修导出 PNG。

| 素材 ID | 所在界面 & 容器名 | 逻辑尺寸 → `@3x` 输出像素 | 文案内容 | 视觉设计风格 & 生成指引 |
| :--- | :--- | :--- | :--- | :--- |
| **`TYP-01`** | `01 校园跑 · 首页`<br>`[TYP-01] 标题·去开跑` | `160 × 50 pt`<br>→ **`480 × 150 px`** | **去开跑** | 粗黑体右倾 `7°`，笔画末端带极轻微速度切角；文字底部横向扫一条半透明酸橙绿 `#C6FA4B` 马克笔刷底纹，右上角点缀一枚极简酷黑四角星芒 `✦`。透明底 PNG。 |
| **`TYP-02`** | `02 自由跑 · 轨迹与结算`<br>`[TYP-02] 标题·运动结算` | `150 × 44 pt`<br>→ **`450 × 132 px`** | **运动结算** | 现代几何粗黑体，干脆利落，右侧附轻量极细斜体英文副标 `COMPLETE`（酸橙深绿 `#3F6212`），整体轻盈克制。透明底 PNG。 |
| **`TYP-03`** | `03 赛事 · 校园广场`<br>`[TYP-03] 标题·校园热赛` | `160 × 50 pt`<br>→ **`480 × 150 px`** | **校园热赛** | 力量感斜体黑体，字色深空紫黑 `#1B1538`，底边搭配一条细长渐变电光紫 `#6C3CE9`→冰蓝速度斜线，简洁大气。透明底 PNG。 |
| **`TYP-04`** | `05 社区 · 搭子圈`<br>`[TYP-04] 标题·搭子广场` | `160 × 50 pt`<br>→ **`480 × 150 px`** | **搭子广场** | 青春圆润粗黑体（字色 `#141619`），下方画一条轻快手绘薄荷绿 `#10B981` 微笑弧线托住中间两字，右上角一枚淡荧光绿星芒 `✦`。透明底 PNG。 |
| **`TYP-05`** | `05 社区 · 飞盘海报`<br>`[TYP-05] 海报字·飞盘社交局` | `140 × 46 pt`<br>→ **`420 × 138 px`** | **飞盘社交局** | 纯白粗圆综艺手写感大字，带极克制的浅深青柔和描边与轻微空气投影，适配叠加在蓝天实景摄影顶部。透明底 PNG。 |
| **`TYP-06`** | `05 社区 · 夜跑海报`<br>`[TYP-06] 海报字·操场荧光夜跑` | `150 × 46 pt`<br>→ **`450 × 138 px`** | **操场荧光夜跑** | 纯白略倾斜运动手写标题字，局部笔画带极细微酸橙荧光 `#C6FA4B` 霓虹光边，适配夜色田径场实景摄影顶部。透明底 PNG。 |
| **`TYP-07`** | `09 发起组局`<br>`[TYP-07] 标题·发起组局` | `140 × 44 pt`<br>→ **`420 × 132 px`** | **发起组局** | 清爽圆润几何粗黑体，微倾斜 `5°`，右上角带一颗极简薄荷绿星芒 `✦`，干净轻盈。透明底 PNG。 |
| **`TYP-08`** | `10 校园排行榜`<br>`[TYP-08] 标题·校园榜单` | `140 × 44 pt`<br>→ **`420 × 132 px`** | **校园榜单** | 力量感斜体黑体，深空紫黑 `#1B1538`，下方搭配一条极细香槟金→酸橙绿渐变微光底线。透明底 PNG。 |

---

## 三、B 类：真实校园运动摄影 Banner & 活动海报（11 张 · P0）

> **格式**：3x 高清 **无文字满出血 JPG/PNG**；严格遵守「避让文字安全区」构图，把画面主体放在标注的一侧，另一侧留出干净天空/草坪/暗部景深用于叠加 UI 标题。

| 素材 ID | 所在界面 & 容器名 | 逻辑尺寸 → `@3x` 输出像素 | 构图安全区 | 真实摄影画面说明 & Codex Prompt |
| :--- | :--- | :--- | :--- | :--- |
| **`IMG-01`** | `01 校园跑 · 首页`<br>`[IMG-01] 邀请搭子组队开跑 Banner` | `370 × 150 pt` (≈2.46:1)<br>→ **`1110 × 450 px`** | **左侧 48% 留亮淡景深虚化区**放标题与酷黑按钮；人物在右侧 | **画面**：清晨逆光大学校园林荫跑道，右侧 2–3 位真实中国大学生穿简约浅灰/白/薄荷绿运动服结伴慢跑大笑，阳光穿过树叶形成轻盈丁达尔光斑，左侧背景自然虚化成清透浅青白光线。<br>**Prompt**: `Authentic editorial lifestyle photography of two smiling East Asian college students in minimal athletic wear jogging together along a sunlit tree-lined university campus track during fresh morning golden hour, positioned cleanly on the right half of the frame, left half features airy bright softly blurred pastel mint-sunlit bokeh space for clean UI text overlay, shot on 50mm f/1.8, candid natural motion, crisp skin texture, Fuji Pro 400H fresh daylight film color grading, ultra realistic, no text, no watermark.` |
| **`IMG-02`** | `01 校园跑 · 首页`<br>`[IMG-02] 净月湖畔青春环线缩略图` | `200 × 120 pt` (5:3)<br>→ **`600 × 360 px`** | 主体居中，整体明亮通透 | **画面**：大学校园湖畔塑胶跑道清晨实景，微风水面泛金光，远处一名慢跑者背影与绿树倒影。<br>**Prompt**: `Clean authentic daylight architectural and landscape photography of a lakeside running track inside a modern green university campus at sunrise, calm sparkling water, lush willow trees, one distant runner silhouette in crisp morning mist, fresh pastel green and sky blue tones, editorial photography, 35mm lens, no text.` |
| **`IMG-03`** | `03 赛事广场` & `04 赛事详情`<br>`[IMG-03] 阳光组足球杯夜场主视觉` | `370 × 180 pt` (≈2:1)<br>→ **`1110 × 540 px`** | **左下角留深靛蓝暗部**叠加白字标题，球员在右侧三分线 | **画面**：黄昏蓝调时刻大学校园标准草坪足球场，球场泛光灯亮起，右侧一名穿简约紫白球衣的大学生前锋带球突破瞬间，草屑微起，背景看台灯光柔美虚化。<br>**Prompt**: `Cinematic editorial sports photography of a university campus soccer cup match at twilight blue hour under glowing stadium floodlights, dynamic East Asian college soccer player in white-and-violet jersey sprinting with ball positioned on the right third, lush emerald turf with subtle grass spray, deep indigo-violet evening sky and dark clean space on the bottom-left for white typography overlay, shot on 70-200mm f/2.8, sharp athletic action, authentic documentary sports look, no text.` |
| **`IMG-04`** | `03 赛事 · 校园广场`<br>`[IMG-04] 美院羽毛球公开赛卡片` | `220 × 126 pt`<br>→ **`660 × 380 px`** | 左侧稍暗压白字，人物与球拍偏右 | **画面**：大学室内木地板羽毛球馆，高窗斜射自然光束，右侧一名大学生轻盈跃起扣杀羽毛球的真实抓拍，干净现代场馆感。<br>**Prompt**: `Authentic documentary sports photography inside a bright modern university badminton gymnasium, natural sunlight streaming from high windows, East Asian college student leaping to smash a shuttlecock positioned on the right side, warm wooden court floor and clean dark-teal background wall on the left for text readability, crisp motion freeze, 85mm f/1.8, realistic editorial style, no text.` |
| **`IMG-05`** | `03 赛事 · 校园广场`<br>`[IMG-05] 两校联合联赛实景卡` | `220 × 126 pt`<br>→ **`660 × 380 px`** | 上半部留深紫黄昏天空，跑道人物居中偏下 | **画面**：大学田径场夕阳与蓝调交界时刻，起跑线上几名高校长跑队员蓄势起跑的真实低机位特写，极具青春热血感。<br>**Prompt**: `Editorial low-angle sports photography of university track runners taking off from starting lanes on a campus athletic stadium track at dusk twilight, dramatic indigo-violet sky and warm stadium lights, authentic youth collegiate competition energy, natural film grain, sharp focus on runners on right, no text.` |
| **`IMG-06`** | `05 社区 · 搭子圈`<br>`[IMG-06] 飞盘社交局竖版海报` | `180 × 220 pt` (≈4:5)<br>→ **`540 × 660 px`** | **顶部 35% 留干净清澈蓝天**叠加海报大字 | **画面**：阳光午后的大学校园大草坪，几位真实穿清爽运动 T 恤的大学生大笑着跃起接住飞盘，草地翠绿通透，上方是大片清澈晴空与薄云。<br>**Prompt**: `Vibrant authentic youth lifestyle photography (4:5 vertical) of joyful East Asian college students laughing and jumping to catch an ultimate frisbee on a sunlit lush green university lawn, clean clear bright blue sky with soft wispy clouds occupying the top 35% for poster title placement, warm natural golden afternoon sunlight, candid movement, 35mm f/2 editorial look, no text.` |
| **`IMG-07`** | `05 社区 · 搭子圈`<br>`[IMG-07] 操场荧光夜跑竖版海报` | `180 × 220 pt` (≈4:5)<br>→ **`540 × 660 px`** | **顶部 35% 留深蓝夜空**叠加荧光白字 | **画面**：夜幕下的大学校园田径场，几位手腕佩戴淡淡荧光绿手环的大学生微笑慢跑，远处教学楼灯火与球场暖灯柔美虚化，充满青春夜色氛围。<br>**Prompt**: `Authentic atmospheric night photography (4:5 vertical) of smiling East Asian college students jogging together on an illuminated university running track at night wearing subtle lime-green glowing wristbands, deep clean blue-violet night sky occupying the top 35% for poster title overlay, soft warm stadium bokeh lights in background, natural candid documentary vibe, shot on 50mm f/1.4, no text.` |
| **`IMG-08`** | `05 社区 · 搭子圈`<br>`[IMG-08] 夕阳校园篮球约球图` | `200 × 133 pt` (3:2)<br>→ **`600 × 400 px`** | 右侧人物扣篮/投篮，左侧逆光暖空留白 | **画面**：金色落日余晖下的高校室外篮球场，一名穿简约浅色运动背心的大学生优雅起跳投篮，真实逆光发丝光与篮网细节。<br>**Prompt**: `Authentic editorial sports photography of a college student shooting a jump shot on an outdoor university basketball court during golden sunset backlight, warm sun flare through chain net, clean atmospheric sky space on the left, realistic natural skin and sportswear folds, 50mm f/1.8, candid youth campus atmosphere, no text.` |
| **`IMG-09`** | `04 赛事详情`<br>`[IMG-09] 赛场实况图 1 · 边路突破` | `200 × 133 pt` (3:2)<br>→ **`600 × 400 px`** | 全出血纪实抓拍 | **画面**：足球杯现场近景纪实，两队大学生球员激烈拼抢传球的真实瞬间，草地清晰、浅景深虚化观众席。<br>**Prompt**: `Authentic photojournalistic college soccer action shot, two university players competing for the ball on green stadium grass under evening floodlights, shallow depth of field with blurred cheering campus bleachers, crisp shutter freeze, 200mm f/2.8, realistic editorial sports photo, no text.` |
| **`IMG-10`** | `04 赛事详情`<br>`[IMG-10] 赛场实况图 2 · 同学看台助威` | `200 × 133 pt` (3:2)<br>→ **`600 × 400 px`** | 全出血纪实抓拍 | **画面**：校园球场看台上，几名大学生身穿休闲卫衣挥手欢呼加油的真实自然抓拍，青春洋溢。<br>**Prompt**: `Candid documentary youth photography of happy East Asian university students cheering and clapping together from campus stadium bleachers during an evening soccer match, warm stadium glow, genuine joyful expressions, natural handheld 50mm f/1.8 look, no text.` |
| **`IMG-11`** | `09 发起组局`<br>`[IMG-11] 推荐校园塑胶跑道夜跑封面` | `200 × 140 pt`<br>→ **`600 × 420 px`** | 全出血氛围实拍 | **画面**：傍晚蓝调下的大学红色/蓝色塑胶跑道实景，微亮球场路灯与清爽晚霞天空，用作发起夜跑组局时的默认推荐实景封面。<br>**Prompt**: `Clean authentic architectural and lifestyle photography of a university campus athletic running track at twilight blue hour, subtle glowing stadium lamps along clean track lanes, fresh indigo-violet evening sky, minimal atmospheric campus mood, 35mm f/2, no text.` |

---

## 四、C 类：国外极简「轻透淡渐变玻璃」Icon 套件（19 枚 · P0）

> **核心美学要求（严格对齐国外高阶极简通透风）**：
> - **绝不做浓重实心糖果色球**！所有图标统一为 **Airy Frosted Translucent Pastel Glass（轻盈通透淡彩磨砂玻璃风）**；
> - **视觉配方**：外层容器/背板使用极轻、极淡的双色透明渐变（饱和度控制在 `18%–35%`，透明度层次清晰，像柔和的雾面彩色玻璃），前景主图形为干净圆润的极简磨砂纯白半透明玻璃片，边缘带纤细 `1px` 柔白高光反射，微弱同色系空气投影，**`256 × 256 px` 透明背景 PNG**（居中留 `14%` 安全边距）。
> - **通用风格前缀 Prompt（所有 14 枚统一套用）**：
>   `Minimalist modern Western UI app icon, ultra-light airy frosted translucent glassmorphism style, very soft pale pastel gradient tint, delicate translucent overlapping glass layers with thin crisp white specular rim highlight, clean Apple VisionOS / iOS modern aesthetic, light breathable ethereal feel, soft subtle ambient glow, isolated on pure transparent background, centered with generous padding, NO dark heavy shadows, NO oversaturated candy colors, NO thick outlines, NO text`

### C-1. 首页金刚区 5 枚（逻辑尺寸 `44 × 44 pt` → **`256 × 256 px`** 透明 PNG）

| 素材 ID | 所在界面 & 用途 | 极淡通透色系 | 图形主体描述（接通用前缀） |
| :--- | :--- | :--- | :--- |
| **`ICO-01`** | `01 首页` 找搭子 | 极淡薄荷青 → 浅酸橙 (`#D9FCE8` → `#EEFDA8`) | 两个柔和重叠的极简圆润人物剪影（前景纯白磨砂玻璃，后景极淡薄荷透光玻璃）。`Subject: two minimal rounded overlapping friendly people silhouettes, frosted white glass front layer over very pale translucent mint-lime glass back layer.` |
| **`ICO-02`** | `01 首页` 校园赛 | 极淡冰川蓝 → 淡薰衣草 (`#DCEEFF` → `#EAE2FF`) | 极简圆润奖杯轮廓，杯身透出极淡紫蓝渐变微光。`Subject: sleek minimal geometric trophy cup made of delicate pale translucent lavender-sky glass with a clean frosted white star accent.` |
| **`ICO-03`** | `01 首页` 热路线 | 极淡晴空蓝 → 浅水青 (`#DCF4FF` → `#D9FAEE`) | 轻盈圆润定位坐标水滴 + 内部细微白色环形高光。`Subject: airy minimal rounded map pin droplet in very pale translucent sky-blue frosted glass with a luminous white frosted inner ring.` |
| **`ICO-04`** | `01 首页` 排行榜 | 极淡暖奶油黄 → 浅杏色 (`#FFF7D6` → `#FFECD2`) | 极简三阶阶梯柱状或柔和五角星徽章，轻盈淡金透光。`Subject: minimal soft-cornered podium bars with a delicate pale translucent warm-champagne gold glass star hovering slightly above.` |
| **`ICO-05`** | `01 首页` 领福利 | 极淡樱花粉 → 浅蜜桃 (`#FFE8EE` → `#FFF0E3`) | 极简圆润礼盒造型，配柔和半透明浅珊瑚色玻璃丝带。`Subject: minimalist rounded gift box crafted from ultra-light frosted white glass wrapped in a very pale translucent peach-rose glass ribbon.` |

### C-2. 社区 Bento 彩色卡轻角标 5 枚（逻辑尺寸 `42 × 42 pt` → **`256 × 256 px`** 透明 PNG）

| 素材 ID | 所在界面 & 用途 | 极淡通透色系 | 图形主体描述（接通用前缀） |
| :--- | :--- | :--- | :--- |
| **`ICO-06`** | `05 社区` 极速找搭 | 极淡天蓝 → 浅青柠 | 极简抽象流线型闪电与轻量跑鞋轮廓叠加，极淡冰蓝磨砂玻璃质感。`Subject: sleek minimalist translucent pale sky-blue glass lightning bolt overlapping a clean subtle frosted white sneaker silhouette.` |
| **`ICO-07`** | `05 社区` 周末主题局 | 极淡薰衣草 → 浅暖紫 | 极简现代几何露营帐篷，轻盈淡紫磨砂玻璃与白色透光门帘。`Subject: minimalist modern geometric camping tent in very pale translucent lilac frosted glass with soft warm sunlit inner glow.` |
| **`ICO-08`** | `05 社区` 部落大厅 | 极淡薄荷绿 → 浅青白 | 极简圆润双对话气泡/星球圆环，淡薄荷清透玻璃质感。`Subject: minimal overlapping rounded chat bubbles crafted from ultra-light pale mint translucent frosted glass.` |
| **`ICO-09`** | `05 社区` 打卡挑战 | 极淡香槟金 → 浅柠檬黄 | 极简圆润火焰/日历对勾徽章，清透暖奶油磨砂玻璃。`Subject: minimal rounded athletic flame and check emblem in very pale translucent butter-gold frosted glass.` |
| **`ICO-10`** | `05 社区` 约球广场 | 极淡浅桃红 → 浅冰蓝 | 极简抽象篮球与羽毛球组合剪影，柔和淡彩透明玻璃叠层。`Subject: minimal sleek basketball and shuttlecock silhouettes overlapping in ultra-light translucent blush-coral and frosted white glass.` |

### C-3. 个人中心荣誉勋章 4 枚（逻辑尺寸 `48 × 48 pt` → **`256 × 256 px`** 透明 PNG）

| 素材 ID | 所在界面 & 用途 | 极淡通透色系 | 图形主体描述（接通用前缀） |
| :--- | :--- | :--- | :--- |
| **`ICO-11`** | `06 我的` 晨跑星人勋章 | 极淡酸橙绿 → 浅白金 | 通透磨砂玻璃圆盾内嵌微发光朝阳与跑道弧线。`Subject: minimalist circular frosted glass achievement medal with a very pale translucent lime-gold sunrise arc inside.` |
| **`ICO-12`** | `06 我的` 百公里达成勋章 | 极淡冰川蓝 → 浅银紫 | 通透六边形浅蓝玻璃徽章内嵌极简飞翼线条。`Subject: minimalist hexagonal frosted glass medal featuring sleek frosted white athletic wings over very pale ice-blue glass.` |
| **`ICO-13`** | `06 我的` 足球杯助威官 | 极淡薰衣草紫 → 浅珊瑚 | 通透圆润盾牌玻璃勋章内嵌极简声波/小喇叭图标。`Subject: minimalist rounded shield medal in ultra-light translucent violet-lavender frosted glass with subtle white soundwave lines.` |
| **`ICO-14`** | `06 我的` 人气好搭子 | 极淡薄荷青 → 浅暖粉 | 通透玻璃双心/击掌几何徽章，清新柔和。`Subject: minimalist circular translucent pale mint-rose frosted glass badge with a clean interlocking infinity heart motif.` |

### C-4. 发起组局运动分类 5 枚（`09 发起组局`，逻辑尺寸 `44 × 44 pt` → **`256 × 256 px`** 透明 PNG）

| 素材 ID | 所在界面 & 用途 | 极淡通透色系 | 图形主体描述（接通用前缀） |
| :--- | :--- | :--- | :--- |
| **`ICO-15`** | `09 发起组局` 跑步 | 极淡酸橙绿 → 浅薄荷 (`#D9FCA8` → `#A7F3D0`) | 极简流线型跑鞋/奔跑轮廓，极淡酸橙磨砂玻璃底 + 纯白透光线条。`Subject: sleek minimalist running shoe silhouette crafted from frosted white glass layered over very pale translucent lime-mint glass.` |
| **`ICO-16`** | `09 发起组局` 飞盘 | 极淡天蓝 → 浅薄荷 (`#CBE7FF` → `#D1FAE5`) | 轻盈倾斜飞盘圆环与微光轨迹弧线，清透冰蓝玻璃感。`Subject: airy tilted flying disc (frisbee) in very pale translucent sky-blue frosted glass with a delicate frosted white motion arc.` |
| **`ICO-17`** | `09 发起组局` 篮球 | 极淡浅杏橙 → 暖奶油 (`#FFEDD5` → `#FED7AA`) | 极简几何圆润篮球轮廓，淡杏色磨砂透光玻璃与柔白球纹。`Subject: minimalist basketball crafted from ultra-light translucent pale peach-apricot frosted glass with fine frosted white seam lines.` |
| **`ICO-18`** | `09 发起组局` 羽毛球 | 极淡薰衣草 → 浅冰蓝 (`#ECE5FF` → `#E0E7FF`) | 极简精致羽毛球造型，柔和淡紫透光羽毛玻璃片 + 纯白球头。`Subject: minimalist shuttlecock made of delicate pale translucent lavender frosted glass feathers and a smooth frosted white tip.` |
| **`ICO-19`** | `09 发起组局` 骑行 | 极淡浅玫瑰 → 浅蜜桃 (`#FFE4EC` → `#FFF0E3`) | 极简现代公路自行车几何轮廓，清透淡粉玻璃叠层。`Subject: sleek minimalist road bicycle geometry crafted from ultra-light frosted white and very pale translucent blush-peach glass.` |

---

## 五、D 类：高阶哑光 3D 吉祥物（松鼠「小明」· 2 枚 · P1）

> **质感升级说明**：彻底摒弃高反光塑料小卡通，采用 **Apple / 精品潮玩级哑光微磨砂质感 + 细腻运动夹克织物纹理 + 自然棚拍柔光**，体量克制精致，仅作为跑步首页与结算页的陪伴感点缀。

| 素材 ID | 所在界面 & 容器名 | 输出像素（`@3x`） | 中文构图 & Codex Prompt |
| :--- | :--- | :--- | :--- |
| **`ILL-01`** | `01 校园跑 · 首页`<br>`[ILL-01] 松鼠小明 破框晨跑` | **`512 × 512 px`** 透明 PNG | 哑光精品潮玩质感松鼠「小明」轻快慢跑侧前姿，穿极简浅雾黄拼接白运动风衣与哑光白跑鞋，柔和自然棚拍漫反射光，边缘干净无白边。<br>**Prompt**: `High-craft minimalist designer collectible 3D figurine of a cute stylized squirrel jogging gracefully, wearing a refined matte soft-amber and crisp white athletic windbreaker and clean minimalist white sneakers, subtle tactile woven fabric and matte vinyl clay texture, soft diffused Scandinavian studio lighting, clean silhouette isolated on pure transparent background, understated modern premium aesthetic, no glossy plastic shine, no text.` |
| **`ILL-02`** | `02 自由跑 · 轨迹与结算`<br>`[ILL-02] 松鼠小明 达标庆祝徽章` | **`384 × 384 px`** 透明 PNG | 松鼠「小明」微笑轻举一枚极简磨砂淡金小奖杯，周围 2–3 颗极简浅酸橙几何小星点，不杂乱。<br>**Prompt**: `High-craft minimalist matte designer 3D collectible figurine of a cute stylized squirrel in refined soft-amber sporty jacket smiling warmly while holding a small frosted champagne-gold trophy, 2 subtle floating minimal lime-green geometric sparkles, soft diffused studio lighting, isolated on pure transparent background, centered square composition, no clutter, no text.` |

---

## 六、E 类：现代极简学院与赛事盾徽（7 枚 · P1）

> **风格**：Modern Minimalist Flat / Soft-Glass Athletic Crest（缩小至 `36 × 36 pt` 依然极度锐利），**`256 × 256 px` 透明 PNG**，留 `12%` 圆形裁切安全边距。

| 素材 ID | 所在界面 & 容器名 | 主题配色 | Prompt 关键词 |
| :--- | :--- | :--- | :--- |
| **`EMB-01`** | `03 赛事广场` `[EMB-01] 阳光组足球杯` | 珊瑚红 `#F43F5E` + 极淡暖金 | `Minimalist geometric university Sunshine Soccer Cup shield crest, clean soccer geometry with subtle sunrise rays, coral red and soft gold, crisp flat vector emblem, transparent background, no text` |
| **`EMB-02`** | `03 赛事广场` `[EMB-02] 美院羽毛球赛` | 翡翠绿 `#10B981` + 柔白 | `Minimalist geometric Fine Arts College badminton crest, stylized shuttlecock blended with single clean brush arc, emerald green and white, transparent background, no text` |
| **`EMB-03`** | `03 赛事广场` `[EMB-03] 东师羽毛球赛` | 电光紫 `#6C3CE9` + 冰蓝 | `Minimalist circular university badminton tournament badge, crisp crossed geometric rackets and shuttlecock, electric violet and ice blue, transparent background, no text` |
| **`EMB-04`** | `03 赛事广场` `[EMB-04] NENU×JLU 联赛` | 琥珀金 `#FFAB1A` + 深空紫 | `Refined inter-university athletic league shield crest, twin minimal stars and sleek geometric laurel, champagne gold and deep indigo, transparent background, no text` |
| **`EMB-05`** | `04 赛事详情` `[EMB-05] 政法学院队徽` | 珊瑚红 `#F43F5E` + 纯白 | `Minimalist modern university Law College football team shield crest, clean geometric balance scale inside sleek shield, coral red and crisp white, bold legible icon, transparent background, no text` |
| **`EMB-06`** | `04 赛事详情` `[EMB-06] 音乐学院队徽` | 天空蓝 `#0EA5E9` + 纯白 | `Minimalist modern university Music College football team shield crest, stylized geometric treble wave inside sleek shield, sky blue and crisp white, bold legible icon, transparent background, no text` |
| **`EMB-07`** | `05 社区` `[EMB-07] 体育学院教研组` | 冰川蓝 + 电光紫 | `Official university Physical Education club circular crest, minimal running track ring and clean torch silhouette, sky blue and violet, transparent background, no text` |

---

## 七、F 类：真实青春校园用户头像（6 枚 · P2）

> **风格升级**：全部替换为 **真实自然光大学生户外生活肖像摄影**（`256 × 256 px` 1:1 PNG，面部居中、头顶留 `15%` 圆形裁切安全区），让社区与个人主页具备极强的「同校活人感」。

| 素材 ID | 所在界面 & 角色 | 画面设定 & Codex Prompt |
| :--- | :--- | :--- |
| **`AVT-ME`** | `01 首页` & `06 我的`<br>`[AVT-ME] 林屿（本人）` | 阳光清秀的中国男大学生户外半身肖像，穿简约灰白运动卫衣，背景为柔和虚化的大学操场绿树与清晨日光。`Natural candid outdoor portrait photograph of a friendly East Asian male college student in a minimalist off-white athletic hoodie, warm genuine smile, softly blurred sunlit green campus trees background, 85mm f/1.8 natural light, realistic editorial portrait, centered with headroom` |
| **`AVT-01`** | `05 社区` `[AVT-01] 柠檬汽水` | 清爽扎高马尾的中国女大学生晨跑后微笑肖像，浅薄荷运动上衣，温暖逆光。`Natural candid portrait of a cheerful East Asian female college student with ponytail in pastel mint sportswear after morning jog, soft golden sunlight rim light, blurred campus track background, 85mm f/1.8` |
| **`AVT-02`** | `05 社区` `[AVT-02] 智慧树` | 阳光运动风男大学生篮球场旁自然抓拍，简约运动背心/T恤，晴空虚化背景。`Natural candid outdoor portrait of an energetic East Asian male college student by a campus basketball court wearing minimalist sporty tee, relaxed smile, clear soft blue sky bokeh, 85mm f/1.8` |
| **`AVT-03`** | `05 社区` `[AVT-03] 小学生` | 戴简约无线运动耳机的美院女大学生自然肖像，校园草坪自然漫反射光线。`Candid natural light portrait of a stylish East Asian female art-college student wearing minimal wireless sport earphones on a sunny campus lawn, warm friendly smile, soft natural bokeh, 85mm f/1.8` |
| **`AVT-04`** | `05 社区` `[AVT-04] 阿飞` | 戴浅色鸭舌帽的户外飞盘男生自然肖像，阳光草坪氛围，自然笑脸。`Candid outdoor portrait of a smiling East Asian college guy wearing a clean light baseball cap on a sunny campus field, natural afternoon sunlight, soft green bokeh, 85mm f/1.8` |
| **`AVT-05`** | `05 社区` `[AVT-05] 星星眼` | 傍晚校园林荫道戴轻便跑步头带的女生肖像，柔和蓝调微光，氛围清透。`Candid dusk portrait of a friendly East Asian female university student wearing a minimal sport headband on a campus path, soft twilight ambient glow, natural realistic photography, 85mm f/1.8` |

---

## 八、交付目录结构 & 验收自检表（给 Codex）

建议 Codex 按以下目录结构批量产出，方便一键导入 Figma 或前端工程：

```text
assets/
├── typography/     # TYP-01 ~ TYP-08  (透明 PNG @3x)
├── photos/         # IMG-01 ~ IMG-11  (真实摄影无字 JPG/PNG @3x)
├── icons_glass/    # ICO-01 ~ ICO-19  (极轻淡雅通透轻玻璃 Icon 透明 PNG @3x)
├── mascot/         # ILL-01 ~ ILL-02  (高阶哑光 3D 潮玩松鼠小明 透明 PNG @3x)
├── emblems/        # EMB-01 ~ EMB-07  (极简现代学院盾徽 透明 PNG @3x)
└── avatars/        # AVT-ME, AVT-01 ~ AVT-05 (真实青春校园肖像 1:1 PNG)
```

**验收红线（生成后快速核对）**：
- [ ] 所有 `IMG-*` 与 `AVT-*` 均为**真实摄影质感**，无动漫/卡通/AI 塑料感，且画面内无乱码文字；
- [ ] 所有 `IMG-*` 的文字避让安全区干净通透，叠放白色/酷黑 UI 标题后对比度达标；
- [ ] 所有 `ICO-*` 统一保持**极轻、淡淡的、通透磨砂玻璃渐变**，无浓重高饱和糖果实心球；
- [ ] 所有透明素材（`TYP-*`、`ICO-*`、`ILL-*`、`EMB-*`）边缘干净无白边锯齿。
