# The Great Library

[English](README.md) · **[在浏览器里打开](https://library.threert.app)** · **[下载 ThreeRT](https://threert.dev/download/)**

一座五层铸铁图书馆，架上有 78,572 册书，对应古登堡计划目录里的每一部文本。每条书脊都有自己的书名、作者、索书号、装帧和磨损，而且全部同时放在内存里：242 张 4096 × 4096 的贴图，共 10.08 GiB。

![白天的大厅，左下角是内存占用](docs/hall.jpg)

这是一个 three.js 场景，运行在 [ThreeRT](https://github.com/meshy-dev/ThreeRT) 上。ThreeRT 不需要浏览器，用原生 WebGPU 渲染，并带有光线追踪光照。整个程序占 13 – 17 GiB，而 32 位进程的上限是 4 GiB。左下角是程序占了多少、这台电脑还剩多少，都来自操作系统和显卡驱动的统计，不是估算值。

| | |
|---|---|
| ![刘易斯·卡罗尔的一格书架](docs/shelf.jpg) | ![夜里的阅览桌](docs/night.jpg) |

## 现在就能试

[![Chrome 里的一条回廊，右上角写着网页为这台电脑选了多细的书脊](docs/browser.jpg)](https://library.threert.app)

**[library.threert.app](https://library.threert.app)** 在浏览器里运行这个场景，电脑和手机都可以。它按机器的内存决定书脊印多细，照明不用光线追踪（[具体做法](#在浏览器里)）。页面上的 “Open in ThreeRT” 会在 [ThreeRT 客户端](https://threert.dev/download/)里打开同一个场景（需要 0.6.10 或更新的版本，以及支持硬件光追的电脑）。同一份代码在那里有光线追踪，书脊按剩余内存能印多细就印多细，空出约 15 GiB 时全部是最高精度。

## 从源码运行

需要 [Node](https://nodejs.org) 24、[Rust](https://rustup.rs)，以及支持硬件光追、内存足够的电脑。目前只在一台机器上测过：Apple M5、32 GB、macOS。

```sh
git clone https://github.com/threert/the-great-library && cd the-great-library
tools/setup.sh                 # 在旁边克隆并构建 ThreeRT，要几分钟，也可以传入已有的 ThreeRT 目录
tools/play.sh                  # 剩余内存能放多细就印多细，空出约 15 GiB 时是完整的图书馆
tools/play.sh '{budget:6}'     # 最多用 6 GiB，书脊精度自动调到放得下为止
tools/play.sh '{ppm:1024}'     # 也可以自己指定：每米书脊 1,024 像素，约 6 GiB；512 像素约 4.4 GiB
```

ThreeRT 要在 `a45c6e62`（2026 年 12 月 26 日）或之后，这个版本开始能告诉程序还剩多少内存。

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
| 几何、光追结构、画面缓冲、程序 | 2.7 – 7 GiB，走动时增加，脚本清理内存后回落 |

磁盘上的资源只有 24 MB。书脊在启动时由 GPU 一张贴图接一张地印出来并压缩，每米 2,048 像素。窗口里大约要十秒，期间已经可以四处看。

全部常驻的好处是，看到哪本，哪本就是清楚的，镜头飞多快都一样。流式加载用少得多的内存也能让近处的书同样清楚，但得边飞边加载。

**对照（C 键）是模拟的**，画面上也这样标注。左半边只允许用第二级 mipmap，也就是每米 1,024 像素，这时书脊要占 2.5 GiB。这个标准是从宽的：场景的其余部分至少要 2.7 GiB，所以 4 GiB 的进程实际只放得下每米约 730 像素。

## 4 GB 这条线

Chrome 给一个标签页的脚本约 4 GiB 的堆，网页自己改不了。`tools/heap.js` 会用活着的数字把它填满。在 Apple M5 上，Chrome 159 的标签页在 3.5 到 4 GiB 之间崩溃，ThreeRT 把同一个文件跑到了结尾的 7 GiB，数据都还在。

贴图不算在这个堆里。同一个 Chrome 在这台 32 GB 的 Mac 上也能显示带着全部 10 GiB 书脊的大厅（`?ppm=2048`）。网页缺的是信息：自己一共占了多少、还剩多少，它都问不到，只能猜多少才安全。

在 ThreeRT 上两样都能问：`ThreeRT.memory.footprint()` 是程序连同显存一共占了多少，`ThreeRT.memory.availableGpu()` 是 GPU 还能再放多少。图书馆印书脊之前先问一次，并留出 0.5 GiB。在 M5 上，剩 17.7 GiB 时它选了每米 2,048 像素；另一个程序占着 8 GiB 时，它选了 1,472 像素，在馆里走过一圈后一共占 11.6 GiB，电脑还剩 3 GiB。

## 在浏览器里

[library.threert.app](https://library.threert.app) 是同一份代码，只换了光照，因为浏览器没有光线追踪：太阳用阴影贴图，灯没有各自的阴影，反弹光在体素网格里计算（three.js 的 VXGI，改成能容纳几百盏灯）。这同样不是烘焙，所以 T 键在网页里也有效。

浏览器不会告诉网页能用多少内存，用多了就直接关掉：iPhone 17 Pro Max 的 Safari 上限是 2 GiB，脚本和显存合计。所以网页只列出自己有哪几档（`src/web.ts`），由 ThreeRT 的 [`start()`](https://github.com/meshy-dev/ThreeRT/blob/main/docs/HOSTS.md#a-page-that-fits-every-device) 选出安全的最高一档，运行时持续计数，在超出之前降一档：

| 占用 | 每米书脊的像素 | |
| --- | --- | --- |
| 5.6 GiB | 1,024 | |
| 4.4 GiB | 704 | |
| 3.6 GiB | 448 | |
| 2.7 GiB | 448 | 图片、阴影贴图和体素也更小 |
| 1 GiB | 256 | 同上，手机用这一档 |

无论哪一档，眼前的两百本书都会按 2,048 的最高精度重印，所以每个书名都能看清。`?ppm=2048` 可以要求全部最高精度。

键盘、鼠标、手柄和触屏操作也来自 ThreeRT（`@threert/three/controls`）：网页声明自己支持哪些玩法，代码里没有任何针对具体设备的判断。手机上左手拇指走动，右手拇指转头，点一下书就过去。

需要支持 BC 贴图的 WebGPU。没有的话改放影片。测过 M5 的 Chrome 159（1080p 一帧 17 – 25 毫秒，光在变化时偏慢）和 iPhone 17 Pro Max 的 Safari 27（25 – 40 毫秒）。手机第一次打开要编译着色器，约 25 秒。

```sh
node tools/web.ts --serve      # 构建到 out/web，并在 127.0.0.1:8321 提供访问
tools/web-film.sh              # 从 out/the-great-library.mp4 生成网页用的影片和链接配图
tools/publish.sh               # 发布到 library.threert.app，即一个 Cloudflare Worker（web/wrangler.jsonc）
```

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
| `src/fit.ts` | 给定内存时书脊能印多细 |
| `src/web.ts`、`browser.ts`、`web/` | 网页，以及没有光线追踪时的光照 |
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
