import { SITE_ASSETS } from '../../config/env';
import type {
  BlogPost,
  KnowledgeItem,
  LabEntry,
  MediaAsset,
  Project,
  SiteSettings,
} from '../../types/models';

export const DEMO_SITE_SETTINGS: SiteSettings = {
  id: 'default-settings',
  ownerName: '[Tên chủ sở hữu — Có thể chỉnh sửa]',
  ownerTitle: '[Vai trò / Lĩnh vực — Có thể chỉnh sửa]',
  locationPlaceholder: '[Địa điểm — Có thể chỉnh sửa]',
  bio: 'Phần giới thiệu có thể chỉnh sửa này đại diện cho hồ sơ chủ sở hữu của PG System. Hãy thay thế nội dung mẫu này trong phần Cài đặt trang hoặc qua Supabase bằng nền tảng kỹ thuật, lĩnh vực trọng tâm và triết lý nghiên cứu thực tế của bạn.',
  educationPlaceholder:
    '[Học vấn — Bổ sung trường, bằng cấp, chuyên ngành và mốc thời gian trong Cài đặt trang]',
  emailPlaceholder: '[lien-he@vi-du-mau.invalid]',
  githubUrl: '',
  linkedinUrl: '',
  xUrl: '',
  heroHeading: 'Một hệ sinh thái. Nhiều năng lực.',
  heroSubheading:
    'PG System là giao diện nền tảng cho một hệ sinh thái công nghệ cá nhân dài hạn — kết hợp nghiên cứu kỹ thuật, tài liệu hóa, quản trị tri thức và hạ tầng AI cục bộ trong tương lai.',
  technicalInterests: [
    'Robot tự hành & Hệ thống điều khiển',
    'Firmware nhúng & Thiết kế PCB tùy chỉnh',
    'Kiến trúc phần mềm full-stack mô-đun',
    'Hệ thống quản trị tri thức cá nhân',
    'Suy luận AI riêng tư & Hạ tầng máy chủ tại nhà',
    'Nghiên cứu kỹ thuật hệ thống ứng dụng',
  ],
  futureGoals: [
    'Tích hợp lưu trữ PostgreSQL bền vững và Row Level Security nghiêm ngặt qua Supabase.',
    'Kết nối chỉ mục tri thức cục bộ riêng tư với tìm kiếm ngữ nghĩa và tóm tắt tài liệu.',
    'Triển khai nút máy chủ tại nhà cho các dịch vụ tự lưu trữ và suy luận AI cục bộ.',
    'Truyền dữ liệu đo đạc phần cứng thực tế vào Bảng điều khiển hệ thống qua API xác thực.',
  ],
  skillGroups: [
    {
      group: 'Phần mềm & Kiến trúc',
      items: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Hệ thống mô-đun'],
    },
    {
      group: 'Phần cứng & Hệ thống nhúng',
      items: ['Vi điều khiển', 'Tạo mẫu PCB', 'Tích hợp cảm biến', 'Giao tiếp nối tiếp'],
    },
    {
      group: 'Robot học & Nghiên cứu',
      items: ['Điều hướng tự hành', 'Động học', 'Quy trình mô phỏng', 'Viết tài liệu kỹ thuật'],
    },
    {
      group: 'AI & Hạ tầng',
      items: ['Trừu tượng hóa dịch vụ', 'Mô hình hóa tri thức', 'Container hóa', 'Bảo mật cơ bản'],
    },
  ],
  timeline: [
    {
      id: 'tl-1',
      period: 'Giai đoạn nền tảng',
      title: 'Kiến trúc PG System v1.0',
      description:
        'Thiết lập frontend React/TypeScript mô-đun, design token, migration cơ sở dữ liệu Supabase và tách biệt rõ điều hướng công khai/riêng tư.',
      isPlaceholder: false,
    },
    {
      id: 'tl-2',
      period: '[Mốc thời gian mẫu]',
      title: 'Bổ sung nền tảng cá nhân & Các cột mốc chính',
      description:
        'Cập nhật mục dòng thời gian này bằng các cột mốc học thuật, nghiên cứu hoặc kỹ thuật thực tế của bạn.',
      isPlaceholder: true,
    },
    {
      id: 'tl-3',
      period: 'Giai đoạn tiếp theo',
      title: 'Lưu trữ bền vững & Lập chỉ mục tri thức',
      description:
        'Kết nối thông tin Supabase thực tế, bật xác thực chủ sở hữu và mở rộng không gian làm việc riêng tư bằng tài liệu có cấu trúc.',
      isPlaceholder: false,
    },
    {
      id: 'tl-4',
      period: 'Tầm nhìn dài hạn',
      title: 'Giao diện điều khiển AI riêng tư & Máy chủ tại nhà',
      description:
        'Nâng cấp từ dịch vụ nền tảng trên đám mây lên PostgreSQL tự lưu trữ, lưu trữ NAS và suy luận AI cục bộ khi cần.',
      isPlaceholder: false,
    },
  ],
  updatedAt: '2026-12-20T09:00:00.000Z',
};

export const DEMO_PROJECTS: Project[] = [
  {
    id: 'proj-01',
    title: 'Nền tảng Rover mô-đun thử nghiệm',
    slug: 'modular-rover-testbed',
    description:
      'Bản thiết kế minh họa cho khung xe robot tự hành di động với boong cảm biến có thể tháo lắp nhanh và giao diện điều khiển rõ ràng.',
    category: 'Robotics',
    technologies: ['C++', 'Python', 'LiDAR', 'Động cơ không chổi than'],
    status: 'Prototype',
    thumbnail: SITE_ASSETS.projectRobotics,
    gallery: [
      {
        id: 'pm-1',
        projectId: 'proj-01',
        url: SITE_ASSETS.projectRobotics,
        caption: 'Tổng quan khung nền tảng (hình ảnh minh họa)',
        alt: 'Khung xe robot sợi carbon đen mờ và nhôm phay nhỏ gọn',
        sortOrder: 1,
      },
      {
        id: 'pm-2',
        projectId: 'proj-01',
        url: SITE_ASSETS.projectElectronics,
        caption: 'Kiểm chứng tín hiệu và thiết lập đo kiểm tham chiếu',
        alt: 'Bàn thí nghiệm điện tử với máy hiện sóng số và bo mạch',
        sortOrder: 2,
      },
    ],
    content:
      'Đây là dự án minh họa được gắn nhãn rõ ràng nhằm cho thấy cách tài liệu hóa các nguyên mẫu phần cứng trong PG System.\n\nTổng quan\nĐược thiết kế như một bệ thử nghiệm rover mô-đun tách biệt phần điều khiển động cơ cấp thấp khỏi các mô-đun nhận thức và lập kế hoạch cấp cao. Mỗi lớp phần cứng giao tiếp qua một giao diện xác định để có thể lặp lại cảm biến độc lập.\n\nQuyết định kiến trúc chính\n- Boong lắp đặt bằng sợi carbon giúp thay đổi tải cảm biến nhanh chóng.\n- Tầng ổn áp nguồn cách ly bảo vệ đường nguồn logic khỏi xung quá độ từ cơ cấu chấp hành.\n- Cấu trúc ghi log sẵn sàng cho việc liên kết với các thí nghiệm trong Phòng Lab.\n\nThay thế bản ghi minh họa này tại Quản trị → Quản lý dự án hoặc trực tiếp trong Supabase.',
    repositoryUrl: 'https://github.com/example/pg-system-rover-demo',
    visibility: 'public',
    featured: true,
    createdAt: '2026-10-12T08:00:00.000Z',
    updatedAt: '2026-12-18T14:30:00.000Z',
  },
  {
    id: 'proj-02',
    title: 'Bo mạch mang cảm biến đo xa nhỏ gọn',
    slug: 'compact-telemetry-carrier-pcb',
    description:
      'Bản ghi minh họa cho bo mạch mang cảm biến PCB đen mờ và vỏ nhôm CNC chú trọng đường mạch tín hiệu sạch.',
    category: 'Embedded Systems',
    technologies: ['KiCad', 'STM32', 'SPI / I2C', 'USB-C'],
    status: 'Active',
    thumbnail: SITE_ASSETS.projectEmbedded,
    gallery: [
      {
        id: 'pm-3',
        projectId: 'proj-02',
        url: SITE_ASSETS.projectEmbedded,
        caption: 'Bo mạch PCB cạnh vỏ nhôm phay (hình ảnh minh họa)',
        alt: 'Bo mạch in đen mờ cạnh vỏ nhôm tối màu gia công CNC',
        sortOrder: 1,
      },
    ],
    content:
      'Bản ghi tài liệu hóa phần cứng minh họa cách theo dõi hệ thống nhúng.\n\nMục tiêu thiết kế\nKích thước nhỏ gọn hỗ trợ khởi động vi điều khiển, hai hàng header mở rộng, cổng USB-C có bảo vệ ESD và tản nhiệt thụ động qua vỏ nhôm phay.\n\nGhi chú kiểm chứng\nLưu giữ phiên bản sơ đồ mạch, ghi chú BOM và bảng tương thích firmware trong Kho tri thức riêng tư để tái tạo bản dựng chính xác.',
    repositoryUrl: 'https://github.com/example/pg-system-pcb-demo',
    visibility: 'public',
    featured: true,
    createdAt: '2026-09-05T10:15:00.000Z',
    updatedAt: '2026-12-10T11:20:00.000Z',
  },
  {
    id: 'proj-03',
    title: 'Nút suy luận AI tại nhà riêng tư',
    slug: 'private-home-inference-node',
    description:
      'Kế hoạch kiến trúc minh họa cho nút tính toán cục bộ yên tĩnh và giá lưu trữ mô-đun phục vụ quy trình AI tự lưu trữ.',
    category: 'Artificial Intelligence',
    technologies: ['Linux', 'Containers', 'PostgreSQL', 'Suy luận cục bộ'],
    status: 'Research',
    thumbnail: SITE_ASSETS.projectAiInfra,
    gallery: [
      {
        id: 'pm-4',
        projectId: 'proj-03',
        url: SITE_ASSETS.projectAiInfra,
        caption: 'Ý tưởng máy chủ mini yên tĩnh và rack lưu trữ (hình ảnh minh họa)',
        alt: 'Tháp máy chủ AI tại nhà bằng nhôm tối màu và giá mini mô-đun',
        sortOrder: 1,
      },
    ],
    content:
      'Bản thiết kế hạ tầng dài hạn (dữ liệu minh họa).\n\nMục tiêu\nPhác thảo cấu trúc tính toán tại nhà tiết kiệm điện, ít tiếng ồn, có khả năng chạy PostgreSQL, lưu trữ đối tượng riêng tư, dịch vụ tự động hóa và mô hình suy luận cục bộ trong mạng được cách ly nghiêm ngặt.\n\nCác cột mốc dự kiến\n1. Đo đạc công suất tiêu thụ và giới hạn nhiệt của phần cứng.\n2. Thiết lập chiến lược sao lưu tự động sang lưu trữ NAS mã hóa.\n3. Xây dựng lớp reverse-proxy xác thực kết nối gọn gàng với PG System.',
    repositoryUrl: 'https://github.com/example/pg-system-node-demo',
    visibility: 'public',
    featured: true,
    createdAt: '2026-11-01T12:00:00.000Z',
    updatedAt: '2026-12-21T09:45:00.000Z',
  },
  {
    id: 'proj-04',
    title: 'Giao diện lõi PG System',
    slug: 'pg-system-core-interface',
    description:
      'Nền tảng web mô-đun React/TypeScript phiên bản v1.0 kết hợp danh mục công khai với không gian làm việc riêng tư được bảo vệ.',
    category: 'Software Engineering',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
    status: 'Active',
    thumbnail: SITE_ASSETS.gallerySoftwareArch,
    gallery: [
      {
        id: 'pm-5',
        projectId: 'proj-04',
        url: SITE_ASSETS.gallerySoftwareArch,
        caption: 'Ý tưởng cấu trúc liên kết hệ sinh thái mô-đun',
        alt: 'Hình ảnh kiến trúc đẳng cự các khối tính toán màu xám đá nối với nhau',
        sortOrder: 1,
      },
    ],
    content:
      'Giao diện lõi PG System đóng vai trò là lớp tương tác chính của Hệ sinh thái AI cá nhân.\n\nĐiểm nổi bật về kiến trúc\n- Các thư mục mô-đun cô lập rõ ràng: Trang chủ, Giới thiệu, Dự án, Phòng Lab, Blog, Thư viện ảnh, Kho tri thức, Trợ lý AI, Bảng điều khiển hệ thống và Quản trị.\n- Lớp dịch vụ tập trung tách biệt UI khỏi Supabase hoặc PostgreSQL tự lưu trữ trong tương lai.\n- Hệ thống design token đảm bảo tính nhất quán thị giác lâu dài trên mọi màn hình.',
    repositoryUrl: 'https://github.com/example/pg-system-core',
    visibility: 'public',
    featured: false,
    createdAt: '2026-12-01T09:00:00.000Z',
    updatedAt: '2026-12-26T16:00:00.000Z',
  },
  {
    id: 'proj-05',
    title: 'Bàn đo đặc tính đường nguồn',
    slug: 'power-rail-characterization-bench',
    description:
      'Ghi chú phòng thí nghiệm điện tử minh họa theo dõi độ gợn sóng, đáp ứng quá độ tải và hiệu chuẩn đầu dò đo.',
    category: 'Electronics',
    technologies: ['Máy hiện sóng', 'Điện tử công suất', 'Phân tích tín hiệu'],
    status: 'Completed',
    thumbnail: SITE_ASSETS.projectElectronics,
    gallery: [
      {
        id: 'pm-6',
        projectId: 'proj-05',
        url: SITE_ASSETS.projectElectronics,
        caption: 'Thiết lập đo kiểm máy hiện sóng tại bàn (hình ảnh minh họa)',
        alt: 'Máy hiện sóng số hiển thị dạng sóng xanh lơ trên bàn thí nghiệm tối màu',
        sortOrder: 1,
      },
    ],
    content:
      'Dự án đo đạc điện tử minh họa.\n\nPhương pháp\nQuy trình chuẩn hóa để xác thực hiệu suất bộ chuyển đổi DC-DC, mức nhiễu đầu ra và độ tăng nhiệt qua các bậc tải trước khi lắp mạch vào vỏ kín.',
    repositoryUrl: 'https://github.com/example/pg-system-power-bench',
    visibility: 'public',
    featured: false,
    createdAt: '2026-08-19T14:20:00.000Z',
    updatedAt: '2026-11-12T10:10:00.000Z',
  },
  {
    id: 'proj-06',
    title: 'Đặc tả tự động hóa riêng tư',
    slug: 'private-automation-specification',
    description:
      'Bản nháp nội bộ chỉ hiển thị trong không gian làm việc đã xác thực, minh họa ranh giới truy cập dự án riêng tư.',
    category: 'Research',
    technologies: ['Kiến trúc', 'Quy trình', 'Bảo mật'],
    status: 'Research',
    thumbnail: SITE_ASSETS.heroEcosystem,
    gallery: [],
    content:
      'Bản ghi riêng tư này kiểm chứng việc thực thi phân quyền hiển thị trong PG System. Khách truy cập chưa xác thực không thể truy vấn hoặc xem mục này ở trang Dự án công khai hoặc đường dẫn chi tiết.',
    repositoryUrl: '',
    visibility: 'private',
    featured: false,
    createdAt: '2026-12-14T11:00:00.000Z',
    updatedAt: '2026-12-22T08:00:00.000Z',
  },
];

export const DEMO_LAB_ENTRIES: LabEntry[] = [
  {
    id: 'lab-01',
    title: 'Mẫu thử đáp ứng quá độ bậc tải cho mạch Buck DC-DC',
    slug: 'dcdc-buck-transient-step-response',
    section: 'Electronics Lab',
    entryType: 'Experiment',
    summary:
      'Mẫu ghi chép thí nghiệm có cấu trúc nhằm lưu lại độ vọt lố, thời gian xác lập và kỹ thuật nối mass đầu dò.',
    content:
      'Mục tiêu\nTài liệu hóa phép đo đáp ứng quá độ lặp lại được cho các bộ ổn áp nguồn nhúng.\n\nGhi chú thiết lập\nDùng lò xo nối mass trực tiếp trên tụ đầu ra để tránh méo dạng do điện cảm vòng dây. Ghi nhận điện áp đầu vào, nhiệt độ môi trường và tần số chuyển mạch.\n\nGhi chú quan sát (mẫu)\n[Điền độ gợn đo được, phần trăm vọt lố và ảnh nhiệt sau khi kiểm chứng thực tế.]',
    relatedProjectSlug: 'power-rail-characterization-bench',
    visibility: 'public',
    createdAt: '2026-12-04T09:00:00.000Z',
    updatedAt: '2026-12-18T12:00:00.000Z',
  },
  {
    id: 'lab-02',
    title: 'Quy trình xác định độ trôi odometry bánh xe',
    slug: 'wheel-odometry-drift-protocol',
    section: 'Robotics Lab',
    entryType: 'Experiment',
    summary:
      'Mẫu thí nghiệm lưới sàn lặp lại để định lượng sai số encoder trước khi tinh chỉnh hợp nhất cảm biến.',
    content:
      'Mục tiêu\nCô lập sai số trượt cơ khí và hiệu chuẩn đường kính bánh xe trên quỹ đạo thẳng và vòng kín.\n\nQuy trình\nĐánh dấu hình vuông chuẩn trên mặt phẳng trong nhà. Chạy mười vòng thuận chiều kim đồng hồ và mười vòng ngược chiều đồng thời ghi lại số xung encoder và sai số góc hướng.',
    relatedProjectSlug: 'modular-rover-testbed',
    visibility: 'public',
    createdAt: '2026-11-22T15:30:00.000Z',
    updatedAt: '2026-12-11T10:00:00.000Z',
  },
  {
    id: 'lab-03',
    title: 'Mẫu Repository giúp linh hoạt chuyển đổi backend',
    slug: 'repository-pattern-backend-portability',
    section: 'Software Lab',
    entryType: 'Technical Article',
    summary:
      'Cách PG System tách rời các mô-đun giao diện React khỏi Supabase để việc chuyển sang PostgreSQL tự lưu trữ luôn đơn giản.',
    content:
      'Vì sao ranh giới dịch vụ quan trọng\nTruy vấn cơ sở dữ liệu trực tiếp trong UI tạo ra sự phụ thuộc chặt vào nhà cung cấp và nhân bản logic phân quyền. Khi cô lập mọi thao tác đọc/ghi sau các adapter có kiểu dữ liệu rõ ràng, việc chuyển từ Chế độ minh họa sang Supabase hoặc API tự lưu trữ chỉ cần thay đổi lớp adapter.',
    relatedProjectSlug: 'pg-system-core-interface',
    visibility: 'public',
    createdAt: '2026-12-10T10:00:00.000Z',
    updatedAt: '2026-12-23T09:30:00.000Z',
  },
  {
    id: 'lab-04',
    title: 'Tiêu chí đánh giá lượng tử hóa mô hình AI cục bộ',
    slug: 'local-model-quantization-criteria',
    section: 'AI Lab',
    entryType: 'Research Note',
    summary:
      'Bản nháp thang đo phục vụ đánh giá dung lượng VRAM, tốc độ token/giây và độ ổn định đầu ra có cấu trúc trên phần cứng tại nhà.',
    content:
      'Phạm vi\nTài liệu nền tảng chuẩn bị bộ chỉ số đánh giá trước khi triển khai các dịch vụ suy luận cục bộ.\n\nCác khía cạnh dự kiến\n- Mức tiêu thụ bộ nhớ khi xử lý cửa sổ ngữ cảnh đồng thời.\n- Độ trễ đến token đầu tiên trên phần cứng mục tiêu.\n- Tính nhất quán khi tuân thủ lược đồ JSON trong các tác vụ trích xuất kỹ thuật.',
    relatedProjectSlug: 'private-home-inference-node',
    visibility: 'public',
    createdAt: '2026-12-15T13:00:00.000Z',
    updatedAt: '2026-12-24T11:00:00.000Z',
  },
  {
    id: 'lab-05',
    title: 'Ghi chú khe hở tản nhiệt cho vỏ nhôm CNC',
    slug: 'cnc-enclosure-thermal-clearance',
    section: 'Hardware Lab',
    entryType: 'Research Note',
    summary:
      'Các lưu ý về dung sai cơ khí và độ dày miếng dẫn nhiệt thụ động cho vỏ nhôm nhúng kín.',
    content:
      'Điểm kiểm tra chính\nXác minh chiều cao trụ đỡ so với cổng USB-C và tụ hóa cao. Tính toán thêm độ dày lớp anodized ở các ren khớp và rãnh lắp bo mạch có dung sai chặt.',
    relatedProjectSlug: 'compact-telemetry-carrier-pcb',
    visibility: 'public',
    createdAt: '2026-10-28T08:45:00.000Z',
    updatedAt: '2026-11-30T14:00:00.000Z',
  },
  {
    id: 'lab-06',
    title: 'Bản nháp phân loại cho kho tri thức cá nhân',
    slug: 'personal-knowledge-taxonomy-draft',
    section: 'Research Lab',
    entryType: 'Research Note',
    summary:
      'Lược đồ siêu dữ liệu nền tảng thiết kế để sẵn sàng cho lập chỉ mục vector và liên kết ghi chú hai chiều trong tương lai.',
    content:
      'Nguyên tắc thiết kế\nƯu tiên danh mục chuẩn ngắn gọn, thẻ viết thường phẳng, cờ công khai/riêng tư rõ ràng và mốc thời gian chuẩn ISO để các luồng RAG tương lai lọc an toàn trước khi tạo embedding.',
    visibility: 'public',
    createdAt: '2026-12-08T16:10:00.000Z',
    updatedAt: '2026-12-20T12:20:00.000Z',
  },
];

export const DEMO_BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-01',
    title: 'Thiết kế PG System như một hệ sinh thái cá nhân dài hạn',
    slug: 'designing-pg-system-foundation',
    excerpt:
      'Vì sao việc tách biệt phần trình bày kỹ thuật công khai khỏi quy trình quản trị tri thức riêng tư tạo ra nền tảng sạch sẽ hơn một trang portfolio thông thường.',
    content:
      'Phần lớn trang web cá nhân bắt đầu và kết thúc như những trang trưng bày tĩnh. PG System tiếp cận khác biệt: danh mục công khai chỉ là cánh cửa bên ngoài dẫn vào một môi trường công nghệ cá nhân đang phát triển.\n\nTách biệt kiến trúc\nBằng cách thiết lập ranh giới rõ ràng cho các mô-đun công khai (Trang chủ, Giới thiệu, Dự án, Phòng Lab, Blog, Thư viện ảnh, Liên hệ) và các mô-đun riêng tư được bảo vệ (Kho tri thức, Trợ lý AI, Bảng điều khiển hệ thống, Quản trị), từng năng lực có thể trưởng thành theo nhịp riêng.\n\nNền tảng trước độ phức tạp\nPhiên bản 1.0 chủ động tránh microservice quá sớm hay lớp AI giả lập. Thay vào đó, dự án đặt nền móng TypeScript sạch, migration SQL, luật Row Level Security và hệ thống thiết kế kỹ thuật tối giản.\n\nBước tiếp theo\nKhi kết nối thông tin Supabase thực tế, cùng một giao diện sẽ phục vụ dữ liệu sống, quản trị tri thức có xác thực và các quy trình tự động hóa qua API trong tương lai.',
    category: 'Kiến trúc',
    tags: ['architecture', 'systems', 'pg-system'],
    coverImage: SITE_ASSETS.heroEcosystem,
    status: 'Published',
    visibility: 'public',
    readTimeMinutes: 5,
    createdAt: '2026-12-19T10:00:00.000Z',
    updatedAt: '2026-12-24T08:00:00.000Z',
  },
  {
    id: 'post-02',
    title: 'Chuẩn bị kho tri thức cho quy trình truy xuất trong tương lai',
    slug: 'preparing-knowledge-base-for-rag',
    excerpt:
      'Các quy tắc cấu trúc thực tế — phân quyền hiển thị, siêu dữ liệu gọn gàng và văn bản rõ ràng — giúp ghi chú sẵn sàng cho tìm kiếm ngữ nghĩa.',
    content:
      'Trước khi đầu tư vào cơ sở dữ liệu vector hay pipeline embedding, bước mang lại giá trị lớn nhất là kỷ luật trong cấu trúc tài liệu.\n\nHiển thị tường minh ngay từ đầu\nMỗi mục tri thức đều mang thuộc tính công khai hoặc riêng tư được thực thi tại tầng cơ sở dữ liệu bằng Row Level Security. Các luồng truy xuất tương lai phải kế thừa chính xác ranh giới phân quyền đó để tài liệu riêng tư không bao giờ rò rỉ.\n\nSiêu dữ liệu nhất quán\nTiêu đề súc tích, danh mục chuẩn, thẻ gọn và dấu thời gian cập nhật giúp việc lọc xác định song hành hiệu quả cùng tìm kiếm tương đồng sau này.',
    category: 'Hệ thống tri thức',
    tags: ['knowledge-base', 'security', 'documentation'],
    coverImage: SITE_ASSETS.gallerySoftwareArch,
    status: 'Published',
    visibility: 'public',
    readTimeMinutes: 4,
    createdAt: '2026-12-12T09:30:00.000Z',
    updatedAt: '2026-12-19T11:15:00.000Z',
  },
  {
    id: 'post-03',
    title: 'Thói quen tài liệu hóa phần cứng bền vững qua nhiều phiên bản',
    slug: 'hardware-documentation-habits',
    excerpt:
      'Kinh nghiệm kết hợp ảnh máy hiện sóng, dung sai vỏ hộp và ghi chú tương thích firmware trong cùng một không gian kỹ thuật có thể tìm kiếm.',
    content:
      'Các dự án phần cứng trở nên khó bảo trì khi lý do thiết kế chỉ nằm rải rác trong tin nhắn và ảnh chụp không đặt tên.\n\nHồ sơ tối thiểu hiệu quả\nVới mỗi phiên bản nguyên mẫu, hãy liên kết bốn thành phần: ghi chú sơ đồ mạch, số đo nguồn tại bàn, phát hiện khe hở cơ khí và thẻ repository dùng để kiểm chứng.\n\nTrong PG System, mô-đun Phòng Lab đóng vai trò sổ tay có cấu trúc kết nối trực tiếp thí nghiệm với dự án gốc.',
    category: 'Kỹ thuật',
    tags: ['hardware', 'embedded', 'documentation'],
    coverImage: SITE_ASSETS.projectEmbedded,
    status: 'Published',
    visibility: 'public',
    readTimeMinutes: 4,
    createdAt: '2026-11-28T14:00:00.000Z',
    updatedAt: '2026-12-05T16:40:00.000Z',
  },
  {
    id: 'post-04',
    title: 'Bản nháp: Danh sách kiểm tra âm học & điện năng cho trung tâm dữ liệu tại nhà',
    slug: 'draft-home-data-center-checklist',
    excerpt:
      'Bản nháp chưa xuất bản phác thảo tính toán UPS, bố trí luồng khí tản nhiệt và kiểm chứng sao lưu cho hạ tầng tự lưu trữ tương lai.',
    content:
      'Bài viết nháp lưu giữ cho chủ sở hữu xem xét trong giao diện Quản trị → Quản lý bài viết.',
    category: 'Hạ tầng',
    tags: ['infrastructure', 'home-server'],
    coverImage: SITE_ASSETS.projectAiInfra,
    status: 'Draft',
    visibility: 'private',
    readTimeMinutes: 6,
    createdAt: '2026-12-21T07:30:00.000Z',
    updatedAt: '2026-12-21T07:30:00.000Z',
  },
];

export const DEMO_KNOWLEDGE_ITEMS: KnowledgeItem[] = [
  {
    id: 'kb-01',
    title: 'Danh sách kiểm tra bảo mật nền tảng PG System',
    itemType: 'Specification',
    category: 'Bảo mật',
    tags: ['rls', 'supabase', 'secrets'],
    content:
      '1. Không bao giờ đưa khóa service-role hoặc API token riêng tư vào bundle frontend.\n2. Giữ biến môi trường VITE_ giới hạn nghiêm ngặt cho URL công khai và anon key.\n3. Bật Row Level Security trên mọi bảng PostgreSQL trong schema public.\n4. Giới hạn quyền đọc riêng tư và mọi thao tác ghi cho phiên chủ sở hữu đã xác thực.',
    visibility: 'private',
    createdAt: '2026-12-16T08:00:00.000Z',
    updatedAt: '2026-12-23T15:00:00.000Z',
  },
  {
    id: 'kb-02',
    title: 'Quy trình migration & sao lưu Supabase',
    itemType: 'Document',
    category: 'Hạ tầng',
    tags: ['postgresql', 'migrations', 'backups'],
    content:
      'Áp dụng database/migrations/0001_initial_schema.sql trên dự án Supabase mới, xác minh RLS đang bật cho cả 11 bảng, và tùy chọn chạy database/seed/0001_seed.sql cho dữ liệu khởi tạo. Lên lịch chụp sao lưu lược đồ và dữ liệu trước mỗi bản phát hành lớn.',
    visibility: 'public',
    createdAt: '2026-12-10T10:30:00.000Z',
    updatedAt: '2026-12-20T09:15:00.000Z',
  },
  {
    id: 'kb-03',
    title: 'Hợp đồng giao diện dịch vụ AI tương lai',
    itemType: 'Reference',
    category: 'Kiến trúc AI',
    tags: ['ai-service', 'api', 'roadmap'],
    content:
      'Đặt mọi lệnh gọi SDK riêng của nhà cung cấp ở route máy chủ hoặc proxy endpoint. Các mô-đun frontend chỉ phụ thuộc vào aiService.sendMessage() trả về trạng thái chuẩn hóa và thông báo lỗi rõ ràng khi chưa cấu hình.',
    visibility: 'private',
    createdAt: '2026-12-18T11:45:00.000Z',
    updatedAt: '2026-12-25T10:00:00.000Z',
  },
  {
    id: 'kb-04',
    title: 'Tóm tắt tham chiếu Design Token',
    itemType: 'Reference',
    category: 'Hệ thống thiết kế',
    tags: ['tokens', 'typography', 'ui'],
    content:
      'Nền chính: #080D18. Nền phụ: #101A2B. Bề mặt nổi: #17243A. Xanh chính: #3989E8. Xanh lơ nhấn: #20D5E7. Tiêu đề: Space Grotesk. Văn bản: Inter. Dữ liệu kỹ thuật/bảng số: JetBrains Mono.',
    visibility: 'public',
    createdAt: '2026-12-03T12:00:00.000Z',
    updatedAt: '2026-12-14T13:20:00.000Z',
  },
  {
    id: 'kb-05',
    title: 'Ghi chú nhanh hiệu chuẩn đầu dò đo',
    itemType: 'Note',
    category: 'Điện tử',
    tags: ['oscilloscope', 'lab', 'calibration'],
    content:
      'Kiểm tra bù điện dung đầu dò thụ động 10x trên chân phát sóng vuông chuẩn trước khi đo đường xung clock tốc độ cao hoặc vọt lố bộ ổn áp.',
    visibility: 'private',
    createdAt: '2026-11-19T17:00:00.000Z',
    updatedAt: '2026-12-02T09:00:00.000Z',
  },
];

export const DEMO_MEDIA_ASSETS: MediaAsset[] = [
  {
    id: 'med-01',
    title: 'Trạm tính toán mô-đun',
    category: 'Hardware',
    url: SITE_ASSETS.heroEcosystem,
    alt: 'Trạm tính toán mô-đun bằng nhôm anodized tối màu trên bàn kỹ thuật',
    caption: 'Hình ảnh kiến trúc chính cho PG System Bản phát hành nền tảng v1.0.',
    relatedSlug: 'pg-system-core-interface',
    visibility: 'public',
    fileSizeKb: 842,
    createdAt: '2026-12-20T09:00:00.000Z',
  },
  {
    id: 'med-02',
    title: 'Bệ thử nghiệm Rover tự hành',
    category: 'Projects',
    url: SITE_ASSETS.projectRobotics,
    alt: 'Nguyên mẫu nền tảng robot di động tự hành trên nền đá tối màu',
    caption: 'Nền tảng robot minh họa với tháp cảm biến LiDAR và động cơ không chổi than.',
    relatedSlug: 'modular-rover-testbed',
    visibility: 'public',
    fileSizeKb: 794,
    createdAt: '2026-12-18T11:30:00.000Z',
  },
  {
    id: 'med-03',
    title: 'PCB mang cảm biến & Vỏ nhôm',
    category: 'Hardware',
    url: SITE_ASSETS.projectEmbedded,
    alt: 'Bo mạch in đen mờ tùy chỉnh đặt cạnh vỏ nhôm CNC',
    caption: 'Ý tưởng đi dây PCB hệ thống nhúng và vỏ bảo vệ gia công chính xác.',
    relatedSlug: 'compact-telemetry-carrier-pcb',
    visibility: 'public',
    fileSizeKb: 918,
    createdAt: '2026-12-15T14:20:00.000Z',
  },
  {
    id: 'med-04',
    title: 'Nút máy chủ AI yên tĩnh tại nhà',
    category: 'Research',
    url: SITE_ASSETS.projectAiInfra,
    alt: 'Tháp máy chủ AI bằng nhôm tối màu và rack mini mô-đun',
    caption: 'Hình ảnh ý tưởng cho phần cứng suy luận AI tự vận hành trong tương lai.',
    relatedSlug: 'private-home-inference-node',
    visibility: 'public',
    fileSizeKb: 760,
    createdAt: '2026-12-11T10:15:00.000Z',
  },
  {
    id: 'med-05',
    title: 'Bàn kiểm chứng máy hiện sóng',
    category: 'Research',
    url: SITE_ASSETS.projectElectronics,
    alt: 'Bàn nghiên cứu điện tử với máy hiện sóng số hiển thị dạng sóng xanh lơ',
    caption: 'Thiết lập tham chiếu đo độ gợn đường nguồn và xác thực tín hiệu.',
    relatedSlug: 'power-rail-characterization-bench',
    visibility: 'public',
    fileSizeKb: 688,
    createdAt: '2026-12-06T16:45:00.000Z',
  },
  {
    id: 'med-06',
    title: 'Cấu trúc hệ sinh thái mô-đun',
    category: 'Interface',
    url: SITE_ASSETS.gallerySoftwareArch,
    alt: 'Hình ảnh kiến trúc đẳng cự các khối tính toán màu xám đá nối với nhau',
    caption: 'Bản đồ kiến trúc khái niệm minh họa các ranh giới mô-đun của hệ thống.',
    relatedSlug: 'pg-system-core-interface',
    visibility: 'public',
    fileSizeKb: 612,
    createdAt: '2026-12-01T08:00:00.000Z',
  },
];
