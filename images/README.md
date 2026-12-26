# images 图片目录说明

本目录存放网站所有图表图片。骨架页面已经按下面的文件名预留了图片位置，
**把你本人用 matplotlib 导出的图片按对应文件名放入本目录即可，无需改 HTML**。

## 命名约定

文件名格式：`ch{章号}-{图序号}.png`（章号、图序号均为阿拉伯数字）。

| 文件名 | 对应页面 | 建议内容（以你实际完成的图表为准） |
| --- | --- | --- |
| `ch2-1.png` | chapter2.html 图 2-1 | 柱形图 / 条形图（分类比较） |
| `ch2-2.png` | chapter2.html 图 2-2 | 折线图（变化趋势） |
| `ch2-3.png` | chapter2.html 图 2-3 | 散点图 / 气泡图（相关关系） |
| `ch3-1.png` | chapter3.html 图 3-1 | 网格、参考线与参考区域 |
| `ch3-2.png` | chapter3.html 图 3-2 | 注释文本与数据表格 |
| `ch3-3.png` | chapter3.html 图 3-3 | 图例定制 |
| `ch4-1.png` | chapter4.html 图 4-1 | 线型、标记与颜色映射 |
| `ch4-2.png` | chapter4.html 图 4-2 | 填充与主题样式 |
| `ch4-3.png` | chapter4.html 图 4-3 | 美化前后对比（可选） |
| `ch5-1.png` | chapter5.html 图 5-1 | subplot 规则多子图布局 |
| `ch5-2.png` | chapter5.html 图 5-2 | GridSpec 不规则布局 |
| `ch5-3.png` | chapter5.html 图 5-3 | 共享坐标轴与双坐标轴 |
| `ch6-1.png` | chapter6.html 图 6-1 | 刻度定位与格式定制 |
| `ch6-2.png` | chapter6.html 图 6-2 | 轴脊隐藏与移动 |
| `ch6-3.png` | chapter6.html 图 6-3 | 嵌入子图（局部放大） |
| `ch7-1.png` | chapter7.html 图 7-1 | 三维曲面 / 三维散点 |
| `ch7-2.png` | chapter7.html 图 7-2 | 动画关键帧截图（GIF/视频另放） |
| `ch7-3.png` | chapter7.html 图 7-3 | 统计地图（可选，未做可省略） |
| `ch8-1.png` | chapter8.html 图 8-1 | 等高线图 / 流线图 |
| `ch8-2.png` | chapter8.html 图 8-2 | 甘特图 / 哑铃图 / 棉棒图 |
| `ch8-3.png` | chapter8.html 图 8-3 | 漏斗 / 桑基 / 树状 / 华夫饼 / 人口金字塔（任选） |

> 说明：以上“建议内容”来自课程任务书的章节范围，**不是必须全部完成**；
> 任务书明确“未做的图表类型不必虚构”。你实际做了哪些图，就放哪些文件，
> 并把对应章节页里多余的图表卡片删除或改成你真实的图题与说明。

## 图片要求

1. **格式**：优先 PNG（图表文字清晰）；照片类可用 JPG。若使用 `.jpg` 后缀，
   需要同步修改 HTML 中 `src="images/chX-Y.png"` 的后缀，或直接统一用 PNG。
2. **尺寸**：宽度约 1200 px、分辨率 150 dpi 左右即可；单张建议控制在 1 MB 以内，
   避免网站加载过慢。
3. **导出方式**：matplotlib 中用 `plt.savefig("images/ch2-1.png", dpi=150, bbox_inches="tight")`
   导出，注意先设置好中文字体，避免图片里中文乱码。
4. **不要用中文文件名、空格或特殊符号**，避免部署到线上后路径出错。
5. **图片必须是你本人网站 / 作业的真实图表**；本目录在未放入图片前，页面显示的是
   “替换为你的图片”中性占位块，占位块不是真实图表，不能写进报告。
6. 若某张图暂时没有，保持文件名缺失即可：页面会自动显示占位块，不会出现裂图图标。

## 目录结构提醒

部署上传时请保持 `images/` 与 `chapter*.html`、`assets/` 的相对位置不变，
不要把 `images` 文件夹单独拖到网站根目录之外，也不要多套一层文件夹
（例如不要变成 `course-website/course-website/images/...`）。
