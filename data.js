// Structured data for "Do We Really Need NPUs Now?" (13-Slide IC Technical English Speech)
// Exact cleaned English script matching notes/total.md (zero external video references)

const SPEECH_SLIDES = [
  {
    id: 1,
    code: "01",
    part: "Part 1 · Opening & On-Device Shift",
    title: "Do We Really Need NPUs Now?",
    image: "slides/01.jpg",
    targetSec: 26,
    bridge: "开场用芯片中新增的 AI 模块引发好奇，点出“从 2024 热潮到 2026 现实”的 8 分钟主线 → 切入第 2 页给出总判断并展开四步路线图。",
    cues: [
      "问候：Good morning, professor and classmates",
      "点题：Today my topic is: Do we really need NPUs now?",
      "引出好奇：新电脑和手机都在 CPU/GPU 旁宣传专用 AI 模块，大家仍好奇它到底干什么",
      "定调主线：8 分钟内拆解芯片内部，从 2024 hype 追踪到 2026 reality"
    ],
    sentences: [
      {
        en: "Good morning, professor and classmates.",
        zh: "老师、同学们早上好。",
        blanks: ["professor", "classmates"]
      },
      {
        en: "Today my topic is: Do we really need NPUs now?",
        zh: "今天我的演讲主题是：我们现在真的需要 NPU 吗？",
        blanks: ["topic", "NPUs"]
      },
      {
        en: "Every new laptop and phone now advertises a dedicated AI block next to the CPU and GPU, yet many people still wonder what it truly does.",
        zh: "如今每台新笔记本和手机都在 CPU 与 GPU 旁大肆宣传一块专用 AI 模块，但很多人依然好奇它究竟起什么作用。",
        blanks: ["advertises", "dedicated AI block", "CPU and GPU", "truly does"]
      },
      {
        en: "In the next eight minutes, let's look inside the chip and trace NPUs from the 2024 hype to the 2026 reality.",
        zh: "接下来的 8 分钟里，让我们走进芯片内部，从 2024 年的热潮一路追踪到 2026 年的真实格局。",
        blanks: ["eight minutes", "inside the chip", "2024 hype", "2026 reality"]
      }
    ],
    terms: [
      { term: "NPU", ipa: "/ˌen.piːˈjuː/", zh: "神经网络处理单元" },
      { term: "dedicated AI block", ipa: "/ˈdedɪkeɪtɪd eɪˈaɪ blɑːk/", zh: "专用 AI 硬件模块" },
      { term: "hype", ipa: "/haɪp/", zh: "热潮 / 过度炒作" }
    ]
  },
  {
    id: 2,
    code: "02",
    part: "Part 1 · Opening & On-Device Shift",
    title: "On-Device AI: Real Deal or Hype?",
    image: "slides/02.jpg",
    targetSec: 32,
    bridge: "给出总回答“两者兼有（a bit of both）”并报出 4 步路线图 → 进入第 3 页先回答：为什么要把 AI 从云端搬到本地设备？",
    cues: [
      "三大案例：Apple Intelligence、Microsoft Recall、Google Pixel → 推广 on-device AI",
      "核心提问：truly useful or marketing hype?",
      "金句回答：Honestly, it is a bit of both.",
      "四段路线：To see why, walk through 4 parts — why on-device AI needs special silicon → neural math & MAC → GPU speed vs NPU power → 2026 updates & bilingual glossary"
    ],
    sentences: [
      {
        en: "Apple Intelligence, Microsoft Recall, and Google Pixel all promote on-device AI powered by an NPU, or Neural Processing Unit.",
        zh: "Apple Intelligence、微软 Recall 和谷歌 Pixel 都在大力宣传由 NPU（神经网络处理单元）驱动的端侧 AI。",
        blanks: ["Apple Intelligence", "Microsoft Recall", "on-device AI", "Neural Processing Unit"]
      },
      {
        en: "So are NPUs truly useful, or just marketing hype?",
        zh: "那么 NPU 究竟是真正有用，还是纯粹的营销噱头？",
        blanks: ["truly useful", "marketing hype"]
      },
      {
        en: "Honestly, it is a bit of both.",
        zh: "老实说，两者兼而有之。",
        blanks: ["a bit of both"]
      },
      {
        en: "To see why, we will walk through four parts: why on-device AI needs special silicon, neural math and MAC hardware, GPU speed versus NPU power, and 2026 updates plus our bilingual glossary.",
        zh: "为了看清原因，我们将分四部分展开：为什么端侧 AI 需要专用芯片、神经网络数学与 MAC 硬件、GPU 速度与 NPU 功耗，以及 2026 年最新进展和双语词汇表。",
        blanks: ["four parts", "special silicon", "MAC hardware", "GPU speed", "NPU power", "bilingual glossary"]
      }
    ],
    terms: [
      { term: "on-device AI", ipa: "/ɒn dɪˈvaɪs eɪˈaɪ/", zh: "端侧人工智能" },
      { term: "marketing hype", ipa: "/ˈmɑːrkɪtɪŋ haɪp/", zh: "营销炒作 / 噱头" },
      { term: "Neural Processing Unit", ipa: "/ˈnjʊrəl ˈprɑːsesɪŋ ˈjuːnɪt/", zh: "神经网络处理单元" },
      { term: "bilingual glossary", ipa: "/baɪˈlɪŋɡwəl ˈɡlɑːsəri/", zh: "双语词汇表" }
    ]
  },
  {
    id: 3,
    code: "03",
    part: "Part 1 · Opening & On-Device Shift",
    title: "Why Move AI From Cloud to Device?",
    image: "slides/03.jpg",
    targetSec: 46,
    bridge: "承接第 2 页端侧 AI 热潮，讲清“隐私 / 离线零延迟 / 省云端算力成本”三大动因 → 收尾直抛核心芯片问题：搬到 SoC 芯片后，该由哪个模块来算？无缝衔接第 4 页 CPU/GPU/NPU。",
    cues: [
      "过渡发问：在看芯片模块前，为什么非要把 AI 从云端搬到本地设备？",
      "01 Privacy：照片、语音、屏幕数据留在本地，不上传远程服务器",
      "02 Instant & Offline：实时字幕与背景虚化零网络延迟，坐飞机离线也能用",
      "03 Lower Cloud Cost：每天数十亿次请求跑在用户芯片上，大幅节省云端能耗与账单",
      "衔接第 4 页：一旦 AI 搬进片上系统（SoC），到底该由哪一块硅片来做这些数学计算？"
    ],
    sentences: [
      {
        en: "Before looking at chip blocks, why move AI from the cloud onto your own device at all? Three practical reasons drive this shift.",
        zh: "在观察芯片内部模块之前，为什么非要把 AI 从云端搬到自己的设备上呢？有三个非常现实的原因推动着这一转变。",
        blanks: ["chip blocks", "from the cloud", "Three practical reasons"]
      },
      {
        en: "First, privacy: your personal photos, voice, and screen data stay inside your device instead of being uploaded to remote servers.",
        zh: "第一是隐私：你的个人照片、语音和屏幕数据都留在设备内部，而不是上传到远程服务器。",
        blanks: ["privacy", "stay inside", "remote servers"]
      },
      {
        en: "Second, instant response and offline use: live captions and camera blur work with zero network latency, even on a flight.",
        zh: "第二是即时响应与离线可用：实时字幕和摄像头虚化做到零网络延迟，甚至在飞机上也能正常运行。",
        blanks: ["instant response", "offline use", "zero network latency", "on a flight"]
      },
      {
        en: "Third, lower cloud cost: running billions of daily tasks on user chips saves tech companies massive server energy and bills.",
        zh: "第三是降低云端成本：把每天数十亿次任务放到用户芯片上运行，为科技公司省下巨额服务器能耗与开支。",
        blanks: ["lower cloud cost", "user chips", "server energy"]
      },
      {
        en: "That leads directly to our IC design question: once AI moves onto your System on a Chip, or SoC, which silicon block should actually do the math?",
        zh: "这就直接引出了我们的集成电路设计问题：一旦 AI 搬上了你的片上系统（SoC），究竟应该由哪一块芯片模块来做这些数学计算呢？",
        blanks: ["IC design question", "System on a Chip", "SoC", "silicon block"]
      }
    ],
    terms: [
      { term: "on-device AI", ipa: "/ɒn dɪˈvaɪs eɪˈaɪ/", zh: "端侧人工智能" },
      { term: "network latency", ipa: "/ˈnetwɜːrk ˈleɪtənsi/", zh: "网络延迟" },
      { term: "SoC", ipa: "/ˌes.oʊˈsiː/", zh: "片上系统 (System on a Chip)" },
      { term: "silicon block", ipa: "/ˈsɪlɪkən blɑːk/", zh: "芯片功能模块" }
    ]
  },
  {
    id: 4,
    code: "04",
    part: "Part 2 · Hardware Principles",
    title: "Different Math Needs Different Silicon",
    image: "slides/04.jpg",
    targetSec: 46,
    bridge: "明确 CPU / GPU / NPU 各司其职的硬件加速逻辑 → 进入第 5 页拆解神经网络到底在算什么数学。",
    cues: [
      "本质：Computers are math machines（专用电路干重复计算更高效）",
      "CPU：flexible & exact，few large cores 处理复杂逻辑",
      "GPU：massive parallel math — 4K 60Hz = 5 亿像素/秒 → >10,000 tiny units",
      "NPU：像 video codecs 与 camera ISPs 一样，专攻重复神经网络数学",
      "日常例子：大模型之前，iPhone 就已运行 ~200 个小型 ML 模型（自动补全、人像虚化、语音、车祸检测）"
    ],
    sentences: [
      {
        en: "Once AI moves onto your chip, which block should run it? Computers are math machines.",
        zh: "一旦 AI 搬到你的芯片上，该由哪个模块来运行它？因为计算机本质上就是数学机器。",
        blanks: ["onto your chip", "math machines"]
      },
      {
        en: "A CPU is flexible and exact, using a few large cores for complex logic.",
        zh: "CPU 灵活且精确，依靠少量大型核心处理复杂逻辑。",
        blanks: ["flexible and exact", "few large cores", "complex logic"]
      },
      {
        en: "A GPU excels at massive parallel math.",
        zh: "GPU 则擅长大规模并行数学运算。",
        blanks: ["massive parallel math"]
      },
      {
        en: "Refreshing a 4K display sixty times a second requires five hundred million pixel updates per second, so top GPUs pack over ten thousand tiny units.",
        zh: "每秒刷新 60 次 4K 屏幕需要每秒更新 5 亿个像素，因此顶级 GPU 集成了超过一万个微型计算单元。",
        blanks: ["4K display", "five hundred million", "ten thousand"]
      },
      {
        en: "Like video codecs and camera ISPs, an NPU is dedicated silicon for repeated neural math.",
        zh: "就像视频编解码器和相机图像信号处理器（ISP）一样，NPU 是专为重复性神经网络计算打造的专用硅片。",
        blanks: ["video codecs", "camera ISPs", "dedicated silicon"]
      },
      {
        en: "Before chatbots, around two hundred small ML models already ran on an iPhone for autocomplete, portrait blur, voice, and crash detection.",
        zh: "早在聊天机器人流行之前，一部 iPhone 上就已经运行着大约 200 个小型机器学习模型，负责输入自动补全、人像虚化、语音和车祸检测。",
        blanks: ["two hundred", "autocomplete", "portrait blur", "crash detection"]
      }
    ],
    terms: [
      { term: "parallel", ipa: "/ˈpærəlel/", zh: "并行的" },
      { term: "video codecs", ipa: "/ˈvɪdioʊ ˈkoʊdeks/", zh: "视频编解码器" },
      { term: "ISP", ipa: "/ˌaɪ.esˈpiː/", zh: "图像信号处理器" },
      { term: "dedicated silicon", ipa: "/ˈdedɪkeɪtɪd ˈsɪlɪkən/", zh: "专用硬件电路/硅片" }
    ]
  },
  {
    id: 5,
    code: "05",
    part: "Part 2 · Hardware Principles",
    title: "Inside a Neural Network: Simple Math",
    image: "slides/05.jpg",
    targetSec: 46,
    bridge: "用 4 像素玩具网络讲清“神经元 × 权重再相加”以及训练/推理之分 → 第 6 页直接把这套运算提炼成 MAC 公式与 4 条硬件刚需。",
    cues: [
      "破除神秘：Neural networks are not magic — just simple math",
      "MIM 4 像素检测器：4 pixels (1=白, 0=黑) → 4 input neurons",
      "三概念：Neurons (存数字) · Weights (连接权重) · Parameters (>1 trillion)",
      "核心动作：multiplies each input by its weight and adds them up 检测斜线",
      "两阶段：Cloud Training (学权重) vs On-device Inference (本地运行 → NPU 战场)"
    ],
    sentences: [
      {
        en: "Neural networks are not magic—just simple math.",
        zh: "神经网络并非魔法——本质只是简单的数学运算。",
        blanks: ["not magic", "simple math"]
      },
      {
        en: "In this four-pixel detector called MIM, four pixels—one for white, zero for black—enter four input neurons.",
        zh: "在这个名为 MIM 的 4 像素检测器里，4 个像素（1 代表白色，0 代表黑色）输入到 4 个输入神经元中。",
        blanks: ["four-pixel", "MIM", "input neurons"]
      },
      {
        en: "Neurons are memory cells holding numbers, linked across layers by weights.",
        zh: "神经元本质上是存放数字的存储单元，不同层之间通过权重相连。",
        blanks: ["memory cells", "layers", "weights"]
      },
      {
        en: "The network multiplies each input by its weight and adds them up to detect a diagonal line.",
        zh: "网络将每个输入乘以对应权重再相加，从而判断是否出现一条对角斜线。",
        blanks: ["multiplies", "adds them up", "diagonal line"]
      },
      {
        en: "Real models scale this to hidden layers and over one trillion weights, called parameters.",
        zh: "真实的大模型把这套机制扩展到多层隐藏层以及超过一万亿个权重，也就是我们常说的“参数”。",
        blanks: ["hidden layers", "one trillion", "parameters"]
      },
      {
        en: "Learning weights on cloud servers is training; running the finished model locally on your device is inference, where NPUs work.",
        zh: "在云端服务器上学习权重的过程叫“训练”；在本地设备上运行成品模型叫“推理”，而推理正是 NPU 发挥作用的阶段。",
        blanks: ["cloud servers", "training", "locally", "inference"]
      }
    ],
    terms: [
      { term: "neuron", ipa: "/ˈnjʊrɑːn/", zh: "神经元" },
      { term: "diagonal", ipa: "/daɪˈæɡənəl/", zh: "对角线 / 斜线" },
      { term: "parameters", ipa: "/pəˈræmɪtərz/", zh: "模型参数" },
      { term: "inference", ipa: "/ˈɪnfərəns/", zh: "推理（本地运行模型）" }
    ]
  },
  {
    id: 6,
    code: "06",
    part: "Part 2 · Hardware Principles",
    title: "MAC Math & Four NPU Needs",
    image: "slides/06.jpg",
    targetSec: 52,
    bridge: "总结出 NPU 的四大硬件特征（并行、大内存、高速 SRAM、低精度）→ 第 7 页反转：这四条听起来不就是 GPU 吗？",
    cues: [
      "MAC（Multiply-Accumulate）：y = Σ wᵢxᵢ + b",
      "需求 1 并行：Intel NPU 5 集成 12,000 MACs",
      "需求 2 大内存：Copilot+ PC 与 Apple 基础款 Mac 均 16 GB 起步",
      "需求 3 片上 SRAM 缓存：避免频繁访问慢速主内存",
      "需求 4 低精度（2026）：INT8 → FP8（省 35% 能耗）、Block FP16、FP4（显存减半以上）"
    ],
    sentences: [
      {
        en: "Multiplying an input by a weight and adding it to a total is a Multiply-Accumulate operation, or MAC, written as y equals the sum of w i times x i plus bias b.",
        zh: "把输入乘以权重并累加到总和中，就是“乘加运算（MAC）”，公式写作 y = Σ wᵢxᵢ + b。",
        blanks: ["Multiply-Accumulate", "MAC", "bias b"]
      },
      {
        en: "This matrix math sets four hardware needs.",
        zh: "这种矩阵数学直接决定了芯片的四大硬件需求。",
        blanks: ["matrix math", "four hardware needs"]
      },
      {
        en: "First, massive parallelism: Intel's NPU 5 packs twelve thousand MACs.",
        zh: "第一，大规模并行计算：英特尔 NPU 5 集成了多达 12,000 个 MAC 单元。",
        blanks: ["massive parallelism", "twelve thousand MACs"]
      },
      {
        en: "Second, large RAM capacity so weights load together: Copilot+ PCs and Apple's base Macs now start at sixteen gigabytes.",
        zh: "第二，大容量内存以便整体载入权重：Copilot+ PC 和苹果基础款 Mac 如今全部 16 GB 起步。",
        blanks: ["large RAM capacity", "sixteen gigabytes"]
      },
      {
        en: "Third, ultra-fast on-chip SRAM cache to avoid slow RAM trips.",
        zh: "第三，超高速片上 SRAM 缓存，避免反复读写较慢的主内存。",
        blanks: ["on-chip SRAM cache", "slow RAM trips"]
      },
      {
        en: "Fourth, low precision: by 2026, chips moved beyond INT8 to FP8, saving thirty-five percent energy, Block FP16, and FP4, cutting video memory over half.",
        zh: "第四，低数值精度：到 2026 年，芯片已超越 INT8，引入省电 35% 的原生 FP8、Block FP16 以及显存减半以上的 FP4。",
        blanks: ["low precision", "FP8", "thirty-five percent", "Block FP16", "FP4"]
      }
    ],
    terms: [
      { term: "Multiply-Accumulate (MAC)", ipa: "/ˈmʌltɪplaɪ əˈkjuːmjəleɪt/", zh: "乘加运算" },
      { term: "parallelism", ipa: "/ˈpærəlelɪzəm/", zh: "并行度 / 并行性" },
      { term: "SRAM cache", ipa: "/ˈes.ræm kæʃ/", zh: "静态随机存取高速缓存" },
      { term: "low precision", ipa: "/loʊ prɪˈsɪʒən/", zh: "低精度 / 量化表示" }
    ]
  },
  {
    id: 7,
    code: "07",
    part: "Part 3 · GPU vs. NPU & 2026 Shift",
    title: "GPU vs. NPU: Speed vs. Power",
    image: "slides/07.jpg",
    targetSec: 54,
    bridge: "揭示最大反转（GPU 赢峰值速度，NPU 赢 <5 W 极低功耗）→ 第 8 页展示 2024→2026 四大芯片厂商的最新数据与“内存墙”真相。",
    cues: [
      "反转引入：Those four needs sound just like a GPU (2017 起已有 Tensor Cores)",
      "旗舰独显：RTX 5090 — 680 Tensor Cores · 3,352 FP4 TOPS · 575 W",
      "核显对比：Intel Lunar Lake 核显 67 TOPS > NPU 48 TOPS",
      "核心答案：Power efficiency! Snapdragon X Elite NPU 满载 <5 W，不唤醒 CPU/GPU",
      "压轴比例：独显算力高 40–67×，但功耗高约 100×"
    ],
    sentences: [
      {
        en: "Those four needs sound just like a GPU.",
        zh: "这四项需求听起来简直就是 GPU 的写照。",
        blanks: ["sound just like a GPU"]
      },
      {
        en: "Since 2017, GPUs have included AI Tensor Cores.",
        zh: "早在 2017 年起，GPU 就已经内置了专门的 AI 张量核心（Tensor Cores）。",
        blanks: ["2017", "Tensor Cores"]
      },
      {
        en: "Today, NVIDIA's RTX 5090 has six hundred eighty Tensor Cores and three thousand three hundred fifty-two FP4 TOPS, but draws five hundred seventy-five watts.",
        zh: "如今，英伟达 RTX 5090 拥有 680 个张量核心和 3,352 FP4 TOPS 的惊人算力，但功耗高达 575 瓦。",
        blanks: ["RTX 5090", "six hundred eighty", "three thousand three hundred fifty-two", "five hundred seventy-five watts"]
      },
      {
        en: "Even Intel's Lunar Lake integrated GPU hits sixty-seven TOPS, beating its forty-eight TOPS NPU.",
        zh: "就连英特尔 Lunar Lake 的集成显卡都能达到 67 TOPS，超过其自身 48 TOPS 的 NPU。",
        blanks: ["Lunar Lake", "integrated GPU", "sixty-seven TOPS", "forty-eight TOPS"]
      },
      {
        en: "So why keep an NPU? Power efficiency.",
        zh: "那为什么还要保留 NPU 呢？答案是：能效（Power efficiency）。",
        blanks: ["Power efficiency"]
      },
      {
        en: "Microsoft reports the Snapdragon X Elite NPU uses under five watts at full load, running quietly in the background without waking the CPU or GPU.",
        zh: "微软数据显示，骁龙 X Elite 的 NPU 即使满载也低于 5 瓦，能在后台安静运行而无需唤醒主 CPU 或 GPU。",
        blanks: ["Snapdragon X Elite", "under five watts", "without waking"]
      },
      {
        en: "A desktop GPU gives forty to sixty-seven times more speed, yet burns about one hundred times more power.",
        zh: "桌面级旗舰 GPU 能提供 40 到 67 倍的算力速度，却要消耗大约 100 倍的电力。",
        blanks: ["forty to sixty-seven times", "one hundred times"]
      }
    ],
    terms: [
      { term: "Tensor Cores", ipa: "/ˈtensər kɔːrz/", zh: "张量核心" },
      { term: "integrated GPU", ipa: "/ˈɪntɪɡreɪtɪd/", zh: "集成显卡 / 核显" },
      { term: "power efficiency", ipa: "/ˈpaʊər ɪˈfɪʃənsi/", zh: "能效 / 功耗效率" },
      { term: "at full load", ipa: "/æt fʊl loʊd/", zh: "在满载状态下" }
    ]
  },
  {
    id: 8,
    code: "08",
    part: "Part 3 · GPU vs. NPU & 2026 Shift",
    title: "2024 vs. 2026: Latest AI Silicon",
    image: "slides/08.jpg",
    targetSec: 56,
    bridge: "报完四家 2026 升级账并点出“内存墙（Memory Wall）”瓶颈 → 第 9 页顺势讲芯片架构如何走向 CPU + GPU 矩阵单元 + NPU 的异构协同。",
    cues: [
      "Apple：M3 Max → M4 (38T) → M5 / A19 Pro (>4× GPU AI, 614 GB/s on M5 Max)",
      "Intel：Lunar Lake → 18A Panther Lake (50 NPU / 180 Platform TOPS)",
      "AMD：Ryzen AI 400 (60 TOPS) · AI Max (128 GB unified RAM)",
      "Qualcomm：Snapdragon X Elite (45T) → X2 Elite (85 TOPS)",
      "Memory Wall（Apple M5 实测）：Prefill 涨 3–4×，Decode 仅涨 19–27%（受限于内存带宽）"
    ],
    sentences: [
      {
        en: "Between 2024 and 2026, every major chipmaker upgraded.",
        zh: "在 2024 到 2026 年间，各大主流芯片厂商都完成了换代升级。",
        blanks: ["2024 and 2026", "chipmaker upgraded"]
      },
      {
        en: "Apple moved from M3 Max to M4 at thirty-eight TOPS, then M5 and A19 Pro with over four times higher GPU AI and six hundred fourteen gigabytes per second on M5 Max.",
        zh: "苹果从 M3 Max 升级到 38 TOPS 的 M4，再进化到 GPU AI 算力翻超 4 倍的 M5 与 A19 Pro，M5 Max 带宽更是高达 614 GB/s。",
        blanks: ["thirty-eight TOPS", "four times higher", "six hundred fourteen"]
      },
      {
        en: "Intel moved from Lunar Lake to eighteen-angstrom Panther Lake with fifty NPU TOPS and one hundred eighty platform TOPS.",
        zh: "英特尔从 Lunar Lake 迈向 18A 工艺的 Panther Lake，实现 50 NPU TOPS 与 180 平台总算力。",
        blanks: ["eighteen-angstrom", "Panther Lake", "fifty NPU TOPS", "one hundred eighty"]
      },
      {
        en: "AMD reached sixty TOPS on Ryzen AI 400 and one hundred twenty-eight gigabytes on AI Max.",
        zh: "AMD 在 Ryzen AI 400 上达到 60 TOPS，并在 AI Max 上支持高达 128 GB 统一内存。",
        blanks: ["sixty TOPS", "Ryzen AI 400", "one hundred twenty-eight"]
      },
      {
        en: "Qualcomm jumped from forty-five to eighty-five TOPS on Snapdragon X2 Elite.",
        zh: "高通在骁龙 X2 Elite 上将 NPU 算力从 45 TOPS 跃升至 85 TOPS。",
        blanks: ["forty-five to eighty-five", "Snapdragon X2 Elite"]
      },
      {
        en: "Yet Apple's M5 tests exposed the memory wall: prompt prefill jumped three to four times, while token decode rose only nineteen to twenty-seven percent because memory bandwidth limits local LLMs.",
        zh: "然而苹果 M5 的实测暴露了“内存墙”瓶颈：提示词预填充速度飙升 3 到 4 倍，而逐词解码生成仅提升 19%–27%，因为内存带宽卡住了本地大模型的脖子。",
        blanks: ["memory wall", "prompt prefill", "three to four times", "token decode", "nineteen to twenty-seven", "memory bandwidth"]
      }
    ],
    terms: [
      { term: "angstrom (18A)", ipa: "/ˈæŋstrəm/", zh: "埃（18A 先进制程节点）" },
      { term: "memory wall", ipa: "/ˈmeməri wɔːl/", zh: "内存墙瓶颈" },
      { term: "prompt prefill", ipa: "/prɑːmpt ˈpriːfɪl/", zh: "提示词预填充（算力受限）" },
      { term: "token decode", ipa: "/ˈtoʊkən diːˈkoʊd/", zh: "逐词解码生成（带宽受限）" }
    ]
  },
  {
    id: 9,
    code: "09",
    part: "Part 3 · GPU vs. NPU & 2026 Shift",
    title: "2026 Shift: Hybrid AI Teamwork",
    image: "slides/09.jpg",
    targetSec: 44,
    bridge: "讲完 2026 芯片内部的“CPU + GPU 矩阵 + NPU”异构分工 → 第 10 页落地到真实生活：NPU 到底用在哪些具体场景？",
    cues: [
      "架构转向：stopped fighting GPU vs NPU → hybrid heterogeneous teamwork",
      "CPU ML：极低延迟瞬间 OS 任务（如 A18 Pro，无需唤醒 NPU）",
      "GPU 内嵌矩阵单元：Tensor Cores / Intel XMX / Apple M5 GPU Neural Accelerators → 重型突发 LLM",
      "NPU (<5 W)：常驻后台音视频与本地索引",
      "内存破局：128 GB 统一内存 + Apple 2026 NAND Flash MoE 动态换入"
    ],
    sentences: [
      {
        en: "So 2026 chips stopped fighting GPU versus NPU and moved to hybrid heterogeneous teamwork.",
        zh: "因此，2026 年的芯片不再执着于 GPU 与 NPU 的对立，而是走向了混合异构协同。",
        blanks: ["hybrid heterogeneous teamwork"]
      },
      {
        en: "CPU ML units handle tiny instant OS tasks with lowest latency, as on A18 Pro.",
        zh: "CPU 内置机器学习单元以最低延迟处理微小瞬时系统任务，就像 A18 Pro 那样。",
        blanks: ["tiny instant OS tasks", "lowest latency", "A18 Pro"]
      },
      {
        en: "GPUs now embed matrix units inside every core—Tensor Cores, Intel XMX, and Apple M5 GPU Neural Accelerators—for heavy burst LLMs.",
        zh: "GPU 如今在每个核心内都嵌入了矩阵单元——如 Tensor Cores、Intel XMX 和苹果 M5 GPU 神经加速器——专攻高负载突发大模型。",
        blanks: ["embed matrix units", "Intel XMX", "Neural Accelerators", "heavy burst LLMs"]
      },
      {
        en: "Meanwhile, the under-five-watt NPU handles always-on audio, video, and indexing.",
        zh: "与此同时，低于 5 瓦的 NPU 专注负责常驻后台的音频、视频和本地索引任务。",
        blanks: ["under-five-watt NPU", "always-on", "indexing"]
      },
      {
        en: "Wide unified memory up to one hundred twenty-eight gigabytes, plus Apple's 2026 flash-backed MoE swapping from NAND flash, eases memory limits.",
        zh: "高达 128 GB 的高带宽统一内存，再加上苹果 2026 年从 NAND 闪存动态调取参数的 MoE 方案，共同缓解了内存瓶颈。",
        blanks: ["unified memory", "flash-backed MoE", "NAND flash"]
      }
    ],
    terms: [
      { term: "heterogeneous", ipa: "/ˌhetərəˈdʒiːniəs/", zh: "异构的（多类型核心协同）" },
      { term: "latency", ipa: "/ˈleɪtənsi/", zh: "延迟" },
      { term: "unified memory", ipa: "/ˈjuːnɪfaɪd ˈmeməri/", zh: "统一内存" },
      { term: "NAND flash", ipa: "/nænd flæʃ/", zh: "NAND 闪存" }
    ]
  },
  {
    id: 10,
    code: "10",
    part: "Part 4 · Real-World Apps & Verdict",
    title: "Where NPUs Actually Shine Today",
    image: "slides/10.jpg",
    targetSec: 52,
    bridge: "精炼展现 NPU 三大真实落地场景与 GPU/Windows ML 的清晰边界 → 进入第 11 页给出市场数据与最终结论。",
    cues: [
      "01 通话与音频：Live Captions 实时翻译 + Studio Effects 背景虚化/人声聚焦（插电池静音跑）",
      "02 端侧小模型与本地搜索：Phi Silica (20 tok/s) · Apple ~3B 离线 API · 本地 OCR 检索（含 opt-in 加密 Recall / VBS Enclave）",
      "03 创意媒体与本地安全：Adobe Premiere / Filmora 场景与音频标记 · McAfee 深度伪造检测 · BUFFERZONE 防钓鱼",
      "工程边界：重型 LLM（Ollama / LM Studio）仍在 GPU；Windows ML 统一路由三者"
    ],
    sentences: [
      {
        en: "So where do NPUs actually shine in daily life today? Three practical areas stand out.",
        zh: "那么如今 NPU 在日常生活中究竟在哪些地方大放异彩？有三个非常务实的领域脱颖而出。",
        blanks: ["actually shine", "Three practical areas"]
      },
      {
        en: "First, always-on calls and audio: Live Captions, real-time translation, and Studio Effects like background blur and voice focus run quietly on battery.",
        zh: "第一，常驻通话与音频：实时字幕、实时翻译，以及背景虚化、人声聚焦等工作室特效，都能在电池供电下安静流畅运行。",
        blanks: ["Live Captions", "real-time translation", "Studio Effects", "background blur", "voice focus"]
      },
      {
        en: "Second, offline small models and local search: Microsoft's Phi Silica at twenty tokens per second, Apple's three-billion offline API, and private local OCR search, including opt-in encrypted Recall in a VBS Enclave.",
        zh: "第二，离线轻量模型与本地搜索：每秒 20 词的微软 Phi Silica、苹果 30 亿参数离线 API，以及隐私本地 OCR 搜索（包括运行在 VBS 安全隔离区内的可选加密 Recall）。",
        blanks: ["Phi Silica", "twenty tokens per second", "three-billion offline API", "OCR search", "VBS Enclave"]
      },
      {
        en: "Third, creative and security tools: Adobe Premiere and Filmora use Windows ML for scene and audio tagging, while McAfee checks deepfakes and BUFFERZONE blocks phishing locally.",
        zh: "第三，创意媒体与本地安全工具：Adobe Premiere 和 Filmora 通过 Windows ML 做场景与音频标记，而 McAfee 本地检测深度伪造、BUFFERZONE 拦截钓鱼攻击。",
        blanks: ["Adobe Premiere", "Filmora", "Windows ML", "McAfee", "BUFFERZONE"]
      },
      {
        en: "Still, heavy local LLMs like Ollama and LM Studio stay on GPUs, while Windows ML routes tasks across CPU, GPU, and NPU.",
        zh: "不过，像 Ollama 和 LM Studio 这类重型本地大模型依然留在 GPU 上，Windows ML 则统一将不同任务路由至 CPU、GPU 和 NPU。",
        blanks: ["Ollama", "LM Studio", "Windows ML", "routes tasks"]
      }
    ],
    terms: [
      { term: "Live Captions", ipa: "/laɪv ˈkæpʃənz/", zh: "实时字幕" },
      { term: "Phi Silica", ipa: "/faɪ ˈsɪlɪkə/", zh: "微软端侧 4-bit NPU 小语言模型" },
      { term: "OCR", ipa: "/ˌoʊ.siːˈɑːr/", zh: "光学字符识别" },
      { term: "VBS Enclave", ipa: "/ˌviː.biːˈes ˈenkleɪv/", zh: "基于虚拟化的安全隔离区" }
    ]
  },
  {
    id: 11,
    code: "11",
    part: "Part 4 · Real-World Apps & Verdict",
    title: "2026 Verdict: Do We Need NPUs?",
    image: "slides/11.jpg",
    targetSec: 46,
    bridge: "用市场渗透率与三点终极结论回答开篇标题问题 → 第 12–13 页快速带过双语词汇表并进入 Q&A。",
    cues: [
      "市场曲线（Gartner）：15.6% (2024) → 31.0% (2025) → 54.7% (2026)",
      "交叉年（Counterpoint）：2026 crossover year — ~59% PCs · 45% smartphones",
      "结论 1：In silicon, the debate is over — 像 codecs / ISPs 一样成为芯片标配",
      "结论 2：Clear split — 突发重任务归 GPU，安静 <5 W 后台归 NPU",
      "结论 3：Hardware leads software — 今天买 NPU 买的是续航与长期战未来（future-proofing）"
    ],
    sentences: [
      {
        en: "So, do we really need NPUs now?",
        zh: "那么回到最初的问题：我们现在真的需要 NPU 吗？",
        blanks: ["really need NPUs"]
      },
      {
        en: "Gartner's chart shows global AI PC share rising from fifteen point six percent in 2024 to thirty-one percent in 2025 and fifty-four point seven percent in 2026, with Counterpoint calling 2026 the crossover year near fifty-nine percent for PCs and forty-five percent for smartphones.",
        zh: "Gartner 数据显示，全球 AI PC 占比正从 2024 年的 15.6% 攀升至 2025 年的 31.0% 和 2026 年的 54.7%；Counterpoint 更是将 2026 年称为“拐点之年”，PC 接近 59%、智能手机达到 45%。",
        blanks: ["fifteen point six", "thirty-one", "fifty-four point seven", "crossover year", "fifty-nine", "forty-five"]
      },
      {
        en: "Our verdict has three points: in silicon, the debate is over—NPUs are standard like codecs and ISPs; jobs are split between bursty GPUs and quiet under-five-watt NPUs; and hardware still leads software, so an NPU mainly buys battery life and future-proofing.",
        zh: "我们的结论有三点：在芯片硬件层，争论已经结束，NPU 如同编解码器和 ISP 一样成为标配；任务明确分工给高突发 GPU 与低功耗 NPU；硬件仍超前于软件，因此今天拥有 NPU 主要赢得的是电池续航与面向未来的长期可用性。",
        blanks: ["debate is over", "codecs and ISPs", "bursty GPUs", "hardware still leads software", "battery life", "future-proofing"]
      }
    ],
    terms: [
      { term: "verdict", ipa: "/ˈvɜːrdɪkt/", zh: "最终结论 / 裁断" },
      { term: "crossover year", ipa: "/ˈkrɔːsoʊvər jɪr/", zh: "拐点年 / 跨越过半年" },
      { term: "future-proofing", ipa: "/ˈfjuːtʃər ˈpruːfɪŋ/", zh: "面向未来 / 战未来" }
    ]
  },
  {
    id: 12,
    code: "12",
    part: "Part 5 · Bilingual Glossary",
    title: "Vocabulary (1/2): Chip Hardware",
    image: "slides/12.jpg",
    targetSec: 15,
    bridge: "展示芯片硬件 10 个核心术语 → 翻至最后一页展示神经网络与演讲高频术语并致谢。",
    cues: [
      "一句话带过 Part 1：10 个核心芯片硬件术语",
      "点读关键词：SoC, NPU, on-device AI, TOPS, MAC, SRAM cache, quantization, memory bandwidth"
    ],
    sentences: [
      {
        en: "Here is Part One of our bilingual glossary with ten core chip hardware terms—including SoC, NPU, on-device AI, TOPS, MAC, SRAM cache, quantization, and memory bandwidth.",
        zh: "这是双语词汇表的第一部分，汇总了 10 个核心芯片硬件术语——包括片上系统、NPU、端侧 AI、TOPS、乘加运算、SRAM 缓存、量化与内存带宽。",
        blanks: ["Part One", "bilingual glossary", "on-device AI", "quantization", "memory bandwidth"]
      }
    ],
    terms: [
      { term: "quantization", ipa: "/ˌkwɑːntəˈzeɪʃən/", zh: "量化" },
      { term: "memory bandwidth", ipa: "/ˈmeməri ˈbændwɪdθ/", zh: "内存带宽" }
    ]
  },
  {
    id: 13,
    code: "13",
    part: "Part 5 · Bilingual Glossary",
    title: "Vocabulary (2/2): AI & Key Terms",
    image: "slides/13.jpg",
    targetSec: 18,
    bridge: "微笑停顿，收尾致谢并邀请老师与同学提问！",
    cues: [
      "一句话带过 Part 2：10 个神经网络与演讲关键术语",
      "点读关键词：heterogeneous computing, unified memory, training vs inference, prefill vs decode, VBS enclave",
      "礼貌结束：Thank you for listening! Any questions?"
    ],
    sentences: [
      {
        en: "And here is Part Two with ten neural network and key speech terms, including heterogeneous computing, unified memory, training versus inference, prefill versus decode, and VBS enclave.",
        zh: "这里是第二部分，包含 10 个神经网络与演讲核心术语，如异构计算、统一内存、训练与推理、预填充与解码，以及 VBS 安全隔离区。",
        blanks: ["Part Two", "heterogeneous computing", "unified memory", "training versus inference", "prefill versus decode", "VBS enclave"]
      },
      {
        en: "Thank you for listening! Any questions?",
        zh: "感谢各位聆听！请问有什么问题吗？",
        blanks: ["Thank you for listening", "Any questions"]
      }
    ],
    terms: [
      { term: "heterogeneous computing", ipa: "/ˌhetərəˈdʒiːniəs kəmˈpjuːtɪŋ/", zh: "异构计算" },
      { term: "prefill vs. decode", ipa: "/ˈpriːfɪl vs diːˈkoʊd/", zh: "预填充 与 解码生成" }
    ]
  }
];

const GLOSSARY_TERMS = [
  // Part 1: Chip Hardware & Architecture (Slide 12)
  { group: "Hardware", term: "SoC (System on a Chip)", speak: "System on a Chip", ipa: "/ˌes.oʊˈsiː/", en: "All main processors on one silicon chip", zh: "片上系统" },
  { group: "Hardware", term: "NPU (Neural Processing Unit)", speak: "Neural Processing Unit", ipa: "/ˌen.piːˈjuː/", en: "Low-power block built for AI math", zh: "神经网络处理单元" },
  { group: "Hardware", term: "On-Device AI (Edge AI)", speak: "On-Device AI", ipa: "/ɒn dɪˈvaɪs eɪˈaɪ/", en: "Running AI models locally on your chip", zh: "端侧 AI / 本地人工智能" },
  { group: "Hardware", term: "Hardware Accelerator", speak: "Hardware Accelerator", ipa: "/ˈhɑːrdwer əkˈseləreɪtər/", en: "Dedicated circuit for one repeated job", zh: "硬件加速器" },
  { group: "Hardware", term: "TOPS (Tera Ops / Sec)", speak: "Tera Operations Per Second", ipa: "/tɑːps/", en: "Trillion ops/sec (AI speed unit)", zh: "每秒万亿次运算（算力）" },
  { group: "Hardware", term: "MAC (Multiply-Accumulate)", speak: "Multiply Accumulate", ipa: "/mæk/", en: "Multiply two numbers and add to total", zh: "乘加运算" },
  { group: "Hardware", term: "Tensor Core / Matrix Unit", speak: "Tensor Core", ipa: "/ˈtensər kɔːr/", en: "Matrix-math engine inside a GPU core", zh: "张量核心 / 矩阵单元" },
  { group: "Hardware", term: "SRAM Cache", speak: "S-RAM Cache", ipa: "/ˈes.ræm kæʃ/", en: "Ultra-fast tiny memory next to cores", zh: "静态高速缓存" },
  { group: "Hardware", term: "Quantization / Precision", speak: "Quantization and Precision", ipa: "/ˌkwɑːntəˈzeɪʃən/", en: "Fewer bits (FP8/FP4) for faster AI math", zh: "量化 / 数值精度" },
  { group: "Hardware", term: "Memory Bandwidth", speak: "Memory Bandwidth", ipa: "/ˈmeməri ˈbændwɪdθ/", en: "Data speed between RAM and the chip", zh: "内存带宽" },
  // Part 2: Neural Networks & Key Terms (Slide 13)
  { group: "AI & Speech", term: "Heterogeneous Computing", speak: "Heterogeneous Computing", ipa: "/ˌhetərəˈdʒiːniəs/", en: "CPU, GPU & NPU working on one chip", zh: "异构计算" },
  { group: "AI & Speech", term: "Unified Memory", speak: "Unified Memory", ipa: "/ˈjuːnɪfaɪd ˈmeməri/", en: "Shared RAM pool for CPU, GPU & NPU", zh: "统一内存" },
  { group: "AI & Speech", term: "Neuron & Weight", speak: "Neuron and Weight", ipa: "/ˈnjʊrɑːn ænd weɪt/", en: "Number cell & link strength in a net", zh: "神经元 与 权重" },
  { group: "AI & Speech", term: "Parameter", speak: "Parameter", ipa: "/pəˈræmɪtər/", en: "Learned weight stored inside a model", zh: "模型参数" },
  { group: "AI & Speech", term: "Training vs. Inference", speak: "Training versus Inference", ipa: "/ˈtreɪnɪŋ vs ˈɪnfərəns/", en: "Cloud learning vs. local on-device run", zh: "训练 与 推理" },
  { group: "AI & Speech", term: "Prefill vs. Decode", speak: "Prefill versus Decode", ipa: "/ˈpriːfɪl vs diːˈkoʊd/", en: "Reading prompt vs. generating words", zh: "预填充 与 解码生成" },
  { group: "AI & Speech", term: "Power Efficiency", speak: "Power Efficiency", ipa: "/ˈpaʊər ɪˈfɪʃənsi/", en: "More useful work with fewer watts", zh: "能效 / 功耗效率" },
  { group: "AI & Speech", term: "Always-On Workload", speak: "Always-On Workload", ipa: "/ˈɔːlweɪz ɒn ˈwɜːrkloʊd/", en: "Background job running nonstop", zh: "常驻后台负载" },
  { group: "AI & Speech", term: "OCR (Optical Character Recognition)", speak: "Optical Character Recognition", ipa: "/ˌoʊ.siːˈɑːr/", en: "Reading text directly from images", zh: "光学字符识别" },
  { group: "AI & Speech", term: "Opt-In & VBS Enclave", speak: "Opt-In and VBS Enclave", ipa: "/ɒpt ɪn · ˈenkleɪv/", en: "User choice inside an encrypted vault", zh: "主动开启 与 安全隔离区" }
];
