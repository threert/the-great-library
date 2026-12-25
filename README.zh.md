# The Great Library

[English](README.md)

一座五层铸铁图书馆，架上有 78,572 册书，对应古登堡计划目录里的每一部文本。每条书脊都有自己的书名、作者、索书号、装帧和磨损，而且全部同时放在内存里：242 张 4096 × 4096 的贴图，共 10.08 GiB。

![白天的大厅，左下角是内存占用](docs/hall.jpg)

这是一个 three.js 场景，运行在 [ThreeRT](https://github.com/meshy-dev/ThreeRT) 上。ThreeRT 不需要浏览器，用原生 WebGPU 渲染，并带有光线追踪光照。整个程序占 13 – 15 GiB，而 32 位进程的上限是 4 GiB。左下角的数字是操作系统统计的本进程内存，不是估算值。

| | |
|---|---|
| ![刘易斯·卡罗尔的一格书架](docs/shelf.jpg) | ![夜里的阅览桌](docs/night.jpg) |

## 运行

需要 [Node](https://nodejs.org) 24、[Rust](https://rustup.rs)，以及支持硬件光追、内存足够的电脑。目前只在一台机器上测过：Apple M5、32 GB、macOS。

```sh
git clone https://github.com/threert/the-great-library && cd the-great-library
tools/setup.sh                 # 在旁边克隆并构建 ThreeRT，要几分钟，也可以传入已有的 ThreeRT 目录
tools/play.sh                  # 完整的图书馆，13 – 15 GiB
tools/play.sh '{ppm:1536}'     # 书脊精度低一些，约 9 GiB
tools/play.sh '{ppm:1024}'     # 约 6 GiB
```

ThreeRT 要在 `1847502f`（2026 年 12 月 25 日）或之后，这个版本开始有 `ThreeRT.memory`，也能容纳这么多盏灯。

没人操作时，镜头会自己在馆里走。碰一下键盘或鼠标就交给你。

| 按键 | 作用 |
|---|---|
| 拖动、滚轮 | 环顾、变焦 |
| W A S D、Q E、Shift | 行走、降和升、加快 |
| 点击书脊 | 飞到书前，点别处或按 Esc 退回 |
| / | 检索书名或作者，回车飞过去 |
| 空格 | 随便抽一本 |
| C | 和 4 GiB 预算对照，分界线可以拖动 |
| 1 – 4 | 晨、午、昏、夜 |
| T | 让一天过去：太阳越过屋顶，天黑后 110 盏灯笼绕中庭飞行，再各自回到灯座 |
| H | 隐藏文字 |

界面是英文，中文系统上显示中文。

## 内存用在哪里

| | |
|---|---|
| 书脊的颜色和烫金（BC7，含 mipmap） | 5.04 GiB |
| 书脊的凹凸（BC5，含 mipmap） | 5.04 GiB |
| 几何、光追结构、画面缓冲、程序 | 2.7 – 5.0 GiB，随位置变化 |

磁盘上的资源只有 24 MB。书脊在启动时由 GPU 一张贴图接一张地印出来并压缩，每米 2,048 像素。窗口里大约要十秒，期间已经可以四处看。

全部常驻的好处是，看到哪本，哪本就是清楚的，镜头飞多快都一样。流式加载用少得多的内存也能让近处的书同样清楚，但得边飞边加载。

**对照（C 键）是模拟的**，画面上也这样标注。左半边只允许用第二级 mipmap，也就是每米 1,024 像素，这时书脊要占 2.5 GiB。这个标准是从宽的：场景的其余部分至少要 2.7 GiB，所以 4 GiB 的进程实际只放得下每米约 730 像素。

## 速度

Apple M5，输出 1080p，光追打开：一帧 25 – 33 毫秒（每秒 30 – 40 帧），内部按 0.58 倍尺寸渲染再放大。最慢的帧 34 – 64 毫秒，印书脊期间约 80 毫秒。

## 光

![灯笼把回廊染成金、红、蓝三色](docs/lanterns.jpg)

没有任何烘焙。太阳、天空、灯，以及书、铁件和地面反弹的光，每一帧都重新计算，所以光可以动：太阳几秒内越过屋顶落下（T 键），整座大厅可以只靠一盏小灯照亮，110 盏彩色灯笼从书架前飞过，每一盏都是独立光源。

镜头直接看到的画面里，最强的四盏灯有光追阴影，其余的没有；反弹光则计入了所有灯的阴影。光变化之后，反弹光大约在一秒内跟上。

灯笼在空中时，按窗口模式的画质一帧 30 – 37 毫秒（用较粗的书脊 `ppm:1024` 测得）。

## 影片

```sh
tools/film.sh music.flac       # 30 秒，1080p，每秒 60 帧，需要 ffmpeg
```

全馆一镜到底，最后是 ThreeRT 的标志。路线、打字和引路的灯写在 `src/take.ts` 里，一天的变化和灯笼在 `src/show.ts` 里，标志在 `tools/outro.ts` 里。影片是逐帧渲染的，耗时比片长更久，所以它展示的是画质，不是速度。

## 代码

| | |
|---|---|
| `src/plan.ts` | 建筑尺寸 |
| `src/shelve.ts` | 每本书放在哪里、怎样装帧 |
| `src/spines.ts`、`spines.wgsl.ts`、`glyphs.ts` | 在 GPU 上印书脊 |
| `src/books.ts` | 书的几何，分近处和远处 |
| `src/hall.ts`、`kit.ts`、`furnish.ts`、`materials.ts` | 铁、木、石和家具 |
| `src/sky.ts`、`air.ts` | 时辰、光里的灰尘、曝光 |
| `src/show.ts` | 飞逝的一天、灯笼 |
| `src/main.ts` | 灯、输入和每一帧的流程 |

```sh
node --test tests/hall.test.ts                     # 上架、点选、检索、镜头和灯笼的路线
node_modules/.bin/tsc -p .
tools/still.sh court '{view:"court"}' 1920x1080    # 出一张图，out/court.png
tools/wall.sh '{view:"court"}'                     # 帧时间
```

## 许可和来源

代码采用 [MIT](LICENSE) 许可。`assets/` 里的文件来自他人：

| | |
|---|---|
| `catalog.json` | 由 `bake/catalog.py` 根据[古登堡计划](https://www.gutenberg.org/ebooks/offline_catalogs.html)的元数据生成，元数据为 CC0。不含任何书的正文。 |
| `models/`、`tex/` | [Poly Haven](https://polyhaven.com) 的扫描素材，CC0，部分缩小过：*Gallinera Chair*、*Marble Bust 01*、*European Walnut Veneer 04*、*Walnut Veneer 02*、*Herringbone Parquet*、*Leather Red 03*、*Marble 01* |
| `fonts/` | Cinzel、EB Garamond、IM Fell English SC、Josefin Sans、Libre Baskerville、Limelight、Noto Serif SC（只含用到的字）、Old Standard、Playfair Display、UnifrakturMaguntia，均为 SIL Open Font License，各自的声明在 `fonts/licenses/` |

Project Gutenberg 是 Project Gutenberg Literary Archive Foundation 的注册商标，该基金会与本项目无关。
