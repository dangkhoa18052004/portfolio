/* ==========================================================================
   PORTFOLIO SCRIPT — ĐẶNG VĂN KHOA
   i18n (VI/EN), theme, mobile menu, dialogs (CV + project details),
   copy-to-clipboard and the contact form. No decorative effects.
   ========================================================================== */

// --- Translation Dictionary (VI & EN) ---
const translations = {
  "vi": {
    "meta_title": "Đặng Văn Khoa — Fresher Software Engineer (Backend / Full-stack)",
    "meta_desc": "Portfolio của Đặng Văn Khoa — sinh viên năm 4 Kỹ thuật Phần mềm, định hướng Backend / Full-stack. Dự án: quản lý spa đa cơ sở, BinSpa AI phân tích da và tư vấn laptop bằng AHP.",
    "skip": "Bỏ qua đến nội dung chính",
    "home_label": "Đặng Văn Khoa — về đầu trang",
    "nav_label": "Điều hướng chính",
    "nav_projects": "Dự án",
    "nav_about": "Giới thiệu",
    "nav_experience": "Kinh nghiệm",
    "nav_contact": "Liên hệ",
    "lang_label": "Ngôn ngữ",
    "theme_to_dark": "Chuyển sang giao diện tối",
    "theme_to_light": "Chuyển sang giao diện sáng",
    "menu_open": "Mở menu",
    "menu_close": "Đóng menu",
    "close": "Đóng",
    "hero_eyebrow": "Lập trình viên Fresher · Backend / Full-stack",
    "hero_lede": "Sinh viên năm 4 ngành Kỹ thuật Phần mềm. Tôi xây dựng ứng dụng web với Python Flask, PostgreSQL và React — từ thiết kế cơ sở dữ liệu, REST API và phân quyền đến giao diện người dùng. Các dự án tiêu biểu: quản lý spa đa cơ sở, tích hợp AI phân tích da và tư vấn laptop bằng AHP.",
    "hero_cta_projects": "Xem dự án",
    "hero_cta_cv": "Xem / tải CV",
    "facts_label": "Thông tin nhanh",
    "fact_looking_k": "Đang tìm",
    "fact_looking_v": "Vị trí Fresher Backend hoặc Full-stack",
    "fact_edu_k": "Học vấn",
    "fact_edu_v": "Kỹ thuật Phần mềm, ĐH Tài nguyên và Môi trường TP.HCM",
    "fact_edu_years": "2022 – 04/2027 (dự kiến tốt nghiệp)",
    "fact_intern_k": "Thực tập",
    "fact_loc_k": "Khu vực",
    "fact_loc_v": "TP. Hồ Chí Minh",
    "projects_title": "Dự án nổi bật",
    "projects_intro": "Ba dự án: quản lý spa đa cơ sở, phân tích da với BinSpa AI và tư vấn laptop bằng AHP. Khám phá giao diện, luồng xử lý và bản demo của từng dự án.",
    "status_live": "Có demo trực tuyến",
    "label_features": "Chức năng chính",
    "label_stack": "Công nghệ",
    "btn_demo": "Xem demo",
    "btn_source": "Mã nguồn",
    "btn_details": "Chi tiết dự án",
    "sr_new_tab": "(mở tab mới)",
    "p2_summary": "Hệ thống vận hành spa đa cơ sở: khách hàng đặt lịch, mua gói và theo dõi liệu trình; lễ tân, nhân viên, quản lý và admin làm việc theo quyền tại từng cơ sở.",
    "p2_f1": "Đặt, đổi và hủy lịch; chọn cơ sở, dịch vụ, khung giờ và nhân viên còn trống.",
    "p2_f2": "Phân quyền theo vai trò và cơ sở; xác thực JWT, OTP qua email và quản lý phiên.",
    "p2_f3": "Quản lý gói và lượt liệu trình; thanh toán tiền mặt, VietQR/SePay theo cấu hình.",
    "p2_f4": "Chấm công GPS, ca làm, công lương, chăm sóc khách hàng và báo cáo kinh doanh.",
    "p2_img_main": "Bin Spa: chọn ngày giờ đặt lịch và nguồn thanh toán hoặc lượt liệu trình",
    "p2_img_sub": "Bin Spa: trang tổng quan vận hành và lịch phục vụ của nhân viên",
    "p1_summary": "Gợi ý laptop cho sinh viên theo ngành học và nhu cầu: lọc cứng theo điều kiện, AI chấm điểm sơ bộ để rút gọn danh sách, rồi dùng AHP so sánh cặp 8 tiêu chí để xếp hạng.",
    "p1_img": "Giao diện hiện tại của hệ thống tư vấn laptop bằng AHP và AI",
    "pd_context": "Bối cảnh",
    "pd_features": "Chức năng chính",
    "pd_decisions": "Kiến trúc & quyết định kỹ thuật",
    "pd_evidence": "Kết quả & bằng chứng",
    "pd_flow": "Luồng chính",
    "pd_role": "Vai trò",
    "pd_year": "Năm",
    "pd_status": "Trạng thái",
    "pd_stack": "Công nghệ",
    "pd_screens": "Ảnh chụp màn hình",
    "pd_show_shot": "Xem ảnh",
    "pd_demo": "Mở bản demo",
    "pd_source": "Mã nguồn trên GitHub",
    "about_title": "Giới thiệu",
    "about_p1": "Tôi là sinh viên năm 4 ngành Kỹ thuật Phần mềm tại Đại học Tài nguyên và Môi trường TP. Hồ Chí Minh, dự kiến tốt nghiệp tháng 04/2027. Phần lớn dự án của tôi là ứng dụng web dùng Flask và PostgreSQL, trong đó tôi làm từ thiết kế cơ sở dữ liệu, API đến giao diện.",
    "about_p2": "Tôi đang tìm vị trí Fresher Backend hoặc Full-stack dành cho ứng viên mới ra trường để áp dụng kinh nghiệm thiết kế cơ sở dữ liệu, xây dựng REST API với JWT, phát triển giao diện React và tích hợp AI vào sản phẩm thực tế.",
    "skills_title": "Kỹ năng theo nhóm",
    "used_in": "Dùng trong",
    "sk_db": "Cơ sở dữ liệu",
    "sk_db_v": "PostgreSQL (thiết kế lược đồ, truy vấn SQL)",
    "sk_tools": "Công cụ & kiểm thử",
    "sk_tools_v": "Git, GitHub, Postman, VS Code; kiểm thử chức năng, hồi quy và API",
    "sk_tools_proof": "Thực tập tại Automation Land",
    "sk_other": "Khác",
    "exp_title": "Kinh nghiệm & học vấn",
    "exp_type_work": "Thực tập",
    "work_role_1": "Thực Tập Sinh Phần Mềm",
    "work_bullet_1": "Thực hiện kiểm thử chức năng, giao diện, hồi quy và API cơ bản theo yêu cầu dự án.",
    "work_bullet_2": "Thiết kế test case, ghi nhận lỗi (bugs), xác minh bản sửa lỗi và phối hợp chặt chẽ với đội ngũ phát triển.",
    "exp_type_edu": "Học vấn",
    "edu_degree": "Sinh viên năm 4 - Ngành Kỹ thuật Phần mềm",
    "edu_school": "Đại học Tài nguyên và Môi trường TP. Hồ Chí Minh",
    "edu_years": "2022 — 04/2027 (dự kiến tốt nghiệp)",
    "edu_desc": "Đào tạo bài bản về tư duy thuật toán, thiết kế hệ thống phần mềm, cơ sở dữ liệu và quy trình phát triển Agile/Scrum.",
    "exp_cv_link": "Xem CV đầy đủ",
    "contact_title": "Liên hệ",
    "contact_lede": "Tôi đang tìm vị trí Fresher Software Engineer hướng Backend hoặc Full-stack dành cho ứng viên mới ra trường. Bạn có thể liên hệ trực tiếp qua email hoặc gửi tin nhắn bằng biểu mẫu.",
    "c_phone": "Điện thoại",
    "c_location": "Khu vực",
    "c_cv_link": "Xem / tải CV (Tiếng Việt · English)",
    "copy_email": "Sao chép email",
    "copy_phone": "Sao chép số điện thoại",
    "copied": "Đã sao chép",
    "copy_failed": "Không sao chép được — hãy chọn và sao chép thủ công.",
    "form_title": "Gửi tin nhắn",
    "form_note": "Tất cả các trường đều bắt buộc.",
    "form_name": "Họ và tên",
    "form_email": "Email của bạn",
    "form_subject": "Tiêu đề",
    "form_message": "Nội dung",
    "btn_send": "Gửi tin nhắn",
    "sending": "Đang gửi…",
    "err_name": "Vui lòng nhập họ và tên.",
    "err_email": "Vui lòng nhập email.",
    "err_email_invalid": "Email chưa đúng định dạng, ví dụ: ten@congty.com.",
    "err_subject": "Vui lòng nhập tiêu đề.",
    "err_message": "Vui lòng nhập nội dung.",
    "err_message_short": "Nội dung cần ít nhất 10 ký tự.",
    "form_fix": "Vui lòng kiểm tra lại các trường được đánh dấu.",
    "form_success": "Đã gửi tin nhắn. Cảm ơn bạn — tôi sẽ phản hồi qua email.",
    "form_error": "Chưa gửi được tin nhắn. Vui lòng thử lại hoặc email trực tiếp tới",
    "form_local": "Trang đang mở dưới dạng file cục bộ nên không gửi được qua dịch vụ biểu mẫu.",
    "form_local_link": "Mở ứng dụng email với nội dung này",
    "footer_note": "Viết bằng HTML, CSS và JavaScript · Triển khai trên Vercel",
    "back_top": "Lên đầu trang ↑",
    "cv_desc": "Chọn phiên bản để xem trực tuyến hoặc tải về (PDF).",
    "cv_vi": "Tiếng Việt",
    "cv_en": "Tiếng Anh",
    "cv_view": "Xem",
    "cv_download": "Tải về",
    "ai_summary": "Dự án thị giác máy tính phân tích ảnh da: phát hiện vùng tổn thương, phân loại và hiển thị kết quả trong Bin Spa. Có luồng chọn ảnh, đồng ý phân tích, xem kết quả và gợi ý dịch vụ.",
    "ai_img": "BinSpa AI: chọn hoặc chụp ảnh, đồng ý phân tích và xem lịch sử soi da",
    "ai_role": "AI & Backend Developer",
    "ai_status": "Demo cần đăng nhập",
    "sk_ai": "AI / Thị giác máy tính"
  },
  "en": {
    "meta_title": "Đặng Văn Khoa — Fresher Software Engineer (Backend / Full-stack)",
    "meta_desc": "Portfolio of Đặng Văn Khoa — fourth-year Software Engineering student focused on backend and full-stack work. Projects: multi-branch spa management, BinSpa AI skin analysis and an AHP laptop recommender.",
    "skip": "Skip to main content",
    "home_label": "Đặng Văn Khoa — back to top",
    "nav_label": "Main navigation",
    "nav_projects": "Projects",
    "nav_about": "About",
    "nav_experience": "Experience",
    "nav_contact": "Contact",
    "lang_label": "Language",
    "theme_to_dark": "Switch to dark theme",
    "theme_to_light": "Switch to light theme",
    "menu_open": "Open menu",
    "menu_close": "Close menu",
    "close": "Close",
    "hero_eyebrow": "Fresher Software Engineer · Backend / Full-stack",
    "hero_lede": "Fourth-year Software Engineering student. I build web applications with Python Flask, PostgreSQL and React — from database design, REST APIs and access control to the user interface. Selected work: multi-branch spa management, AI skin analysis integration and an AHP laptop recommender.",
    "hero_cta_projects": "View projects",
    "hero_cta_cv": "View / download CV",
    "facts_label": "At a glance",
    "fact_looking_k": "Looking for",
    "fact_looking_v": "An entry-level backend or full-stack role",
    "fact_edu_k": "Education",
    "fact_edu_v": "Software Engineering, HCMC University of Natural Resources and Environment",
    "fact_edu_years": "2022 – 04/2027 (expected graduation)",
    "fact_intern_k": "Internship",
    "fact_loc_k": "Based in",
    "fact_loc_v": "Ho Chi Minh City, Vietnam",
    "projects_title": "Selected projects",
    "projects_intro": "Three projects: multi-branch spa management, skin analysis with BinSpa AI and an AHP laptop recommender. Explore each interface, workflow and demo.",
    "status_live": "Live demo",
    "label_features": "Key features",
    "label_stack": "Stack",
    "btn_demo": "Live demo",
    "btn_source": "Source code",
    "btn_details": "Project details",
    "sr_new_tab": "(opens in a new tab)",
    "p2_summary": "A multi-branch spa operations system: customers book appointments, buy packages and track sessions; receptionists, staff, managers and admins work within role and branch permissions.",
    "p2_f1": "Book, reschedule and cancel; choose a branch, service, time slot and available staff.",
    "p2_f2": "Role and branch access control; JWT authentication, email OTP and session management.",
    "p2_f3": "Packages and treatment sessions; cash and VietQR/SePay payments when configured.",
    "p2_f4": "GPS attendance, shifts, payroll, customer care and business reports.",
    "p2_img_main": "Bin Spa: booking date and time with payment or package session selection",
    "p2_img_sub": "Bin Spa: operations dashboard and staff appointment schedule",
    "p1_summary": "Recommends laptops for students by field of study and needs: hard filters first, an AI pre-score to shortlist, then AHP pairwise comparison across 8 criteria to rank.",
    "p1_img": "Current interface of the AHP and AI laptop recommender",
    "pd_context": "Context",
    "pd_features": "Key features",
    "pd_decisions": "Architecture & technical decisions",
    "pd_evidence": "Outcome & evidence",
    "pd_flow": "Main flow",
    "pd_role": "Role",
    "pd_year": "Year",
    "pd_status": "Status",
    "pd_stack": "Stack",
    "pd_screens": "Screenshots",
    "pd_show_shot": "Show screenshot",
    "pd_demo": "Open live demo",
    "pd_source": "Source code on GitHub",
    "about_title": "About",
    "about_p1": "I am a fourth-year Software Engineering student at Ho Chi Minh City University of Natural Resources and Environment, expected to graduate in 04/2027. Most of my projects are Flask and PostgreSQL web applications where I work from database design and APIs through to the interface.",
    "about_p2": "I am looking for an entry-level backend or full-stack role for new graduates where I can apply database design, REST API development with JWT, React interfaces and AI integration to real products.",
    "skills_title": "Skills by area",
    "used_in": "Used in",
    "sk_db": "Database",
    "sk_db_v": "PostgreSQL (schema design, SQL queries)",
    "sk_tools": "Tools & testing",
    "sk_tools_v": "Git, GitHub, Postman, VS Code; functional, regression and API testing",
    "sk_tools_proof": "Internship at Automation Land",
    "sk_other": "Also used",
    "exp_title": "Experience & education",
    "exp_type_work": "Internship",
    "work_role_1": "Software Engineering Intern",
    "work_bullet_1": "Executed functional, UI, regression, and API testing per project requirements.",
    "work_bullet_2": "Designed test cases, logged bugs, verified fixes, and collaborated closely with the software engineering team.",
    "exp_type_edu": "Education",
    "edu_degree": "4th-Year Software Engineering Student",
    "edu_school": "Ho Chi Minh City University of Natural Resources and Environment",
    "edu_years": "2022 — 04/2027 (expected graduation)",
    "edu_desc": "Rigorous coursework in software architecture, database design, algorithms, web development, and Agile/Scrum practices.",
    "exp_cv_link": "View full résumé",
    "contact_title": "Contact",
    "contact_lede": "I am looking for an entry-level backend or full-stack software engineering role for new graduates. Reach me directly by email or send a message with the form.",
    "c_phone": "Phone",
    "c_location": "Location",
    "c_cv_link": "View / download CV (Vietnamese · English)",
    "copy_email": "Copy email address",
    "copy_phone": "Copy phone number",
    "copied": "Copied",
    "copy_failed": "Couldn’t copy — please select and copy it manually.",
    "form_title": "Send a message",
    "form_note": "All fields are required.",
    "form_name": "Full name",
    "form_email": "Your email",
    "form_subject": "Subject",
    "form_message": "Message",
    "btn_send": "Send message",
    "sending": "Sending…",
    "err_name": "Please enter your name.",
    "err_email": "Please enter your email.",
    "err_email_invalid": "Please enter a valid email, e.g. name@company.com.",
    "err_subject": "Please enter a subject.",
    "err_message": "Please enter a message.",
    "err_message_short": "The message needs at least 10 characters.",
    "form_fix": "Please check the highlighted fields.",
    "form_success": "Message sent. Thank you — I will reply by email.",
    "form_error": "The message could not be sent. Please try again or email me directly at",
    "form_local": "This page is opened as a local file, so the form service cannot be reached.",
    "form_local_link": "Open your email app with this message",
    "footer_note": "Built with HTML, CSS and JavaScript · Deployed on Vercel",
    "back_top": "Back to top ↑",
    "cv_desc": "Choose a version to view online or download (PDF).",
    "cv_vi": "Vietnamese",
    "cv_en": "English",
    "cv_view": "View",
    "cv_download": "Download",
    "ai_summary": "A computer vision project for skin images: detect and classify lesion regions, then display results in Bin Spa. The interface covers image selection, consent, results and service suggestions.",
    "ai_img": "BinSpa AI: capture or upload images, consent to analysis and view analysis history",
    "ai_role": "AI & Backend Developer",
    "ai_status": "Demo requires login",
    "sk_ai": "AI / Computer vision"
  }
};

// --- Project details (dialog content) ---
const projectData = {
  "p2": {
    "title": "Bin Spa — SPA Management System",
    "year": "2026",
    "role": "Full-stack Developer",
    "live": true,
    "demoUrl": "https://binspa.id.vn",
    "githubUrl": "https://github.com/dangkhoa18052004/SPA",
    "stack": [
      "Python",
      "Flask",
      "PostgreSQL",
      "SQLAlchemy",
      "React",
      "TypeScript",
      "Vite",
      "Ant Design",
      "Tailwind CSS",
      "Jinja",
      "JWT",
      "VietQR / SePay"
    ],
    "gallery": [
      {
        "file": "spa-booking-current",
        "large": 1440,
        "w": 1440,
        "h": 1000,
        "vi": "Chọn ngày giờ, khung giờ trống và thanh toán hoặc dùng lượt liệu trình.",
        "en": "Choose a date, available time slot, payment or package session."
      },
      {
        "file": "spa-dashboard-current",
        "large": 1440,
        "w": 1440,
        "h": 1000,
        "vi": "Tổng quan công việc và lịch phục vụ của nhân viên.",
        "en": "Staff operations overview and appointment schedule."
      },
      {
        "file": "spa-catalog",
        "large": 1440,
        "w": 1440,
        "h": 1000,
        "vi": "Danh mục dịch vụ, thời lượng, giá và bộ lọc.",
        "en": "Service catalogue, duration, pricing and filters."
      },
      {
        "file": "spa-branches",
        "large": 1440,
        "w": 1440,
        "h": 1000,
        "vi": "Quản lý nhân viên, cơ sở và vai trò quản lý.",
        "en": "Staff, branches and manager roles."
      },
      {
        "file": "spa-packages",
        "large": 1440,
        "w": 1440,
        "h": 1000,
        "vi": "Gói chăm sóc: số buổi, hạn dùng và khu vực thanh toán VietQR.",
        "en": "Treatment package sessions, validity and VietQR payment area."
      },
      {
        "file": "spa-reports",
        "large": 1440,
        "w": 1440,
        "h": 1000,
        "vi": "Báo cáo kinh doanh theo ngày và cơ sở.",
        "en": "Business reporting by date and branch."
      },
      {
        "file": "spa-home",
        "large": 1440,
        "w": 1440,
        "h": 1000,
        "vi": "Trang chủ Bin Spa với giao diện hiện tại.",
        "en": "Current Bin Spa home page."
      }
    ],
    "vi": {
      "summary": "Hệ thống vận hành spa đa cơ sở: khách hàng đặt lịch, mua gói và theo dõi liệu trình; lễ tân, nhân viên, quản lý và admin làm việc theo quyền tại từng cơ sở.",
      "context": "Kết nối website khách hàng, cổng nhân viên và trang quản trị trong cùng hệ thống. Mỗi cơ sở có lịch hẹn và đội ngũ riêng; quyền truy cập được kiểm tra tại API theo vai trò và phạm vi cơ sở.",
      "features": [
        "Đặt, đổi và hủy lịch; chọn cơ sở, dịch vụ, khung giờ và nhân viên còn trống.",
        "Phân quyền theo vai trò và cơ sở; xác thực JWT, OTP qua email và quản lý phiên.",
        "Quản lý gói và lượt liệu trình; thanh toán tiền mặt, VietQR/SePay theo cấu hình.",
        "Chấm công GPS, ca làm, công lương, chăm sóc khách hàng và báo cáo kinh doanh.",
        "Chat, email, đánh giá và ưu đãi; trợ lý AI và phân tích da được tích hợp theo cấu hình."
      ],
      "decisions": [
        "Flask xử lý API, nghiệp vụ và phân quyền; React/TypeScript cùng Jinja cung cấp giao diện.",
        "PostgreSQL qua SQLAlchemy; Alembic/Flask-Migrate quản lý thay đổi lược đồ.",
        "Kiểm tra phạm vi cơ sở tại API cho lịch hẹn, nhân viên và báo cáo.",
        "Giá dịch vụ và thông tin gói được chốt theo giao dịch; tách báo cáo thu dịch vụ và bán gói."
      ],
      "flow": [
        [
          "Chọn cơ sở",
          "Dịch vụ, ngày giờ và nhân viên"
        ],
        [
          "Đặt lịch",
          "Kiểm tra giờ trống và quyền truy cập"
        ],
        [
          "Thanh toán",
          "Tiền mặt, VietQR hoặc lượt liệu trình"
        ],
        [
          "Vận hành",
          "Ca làm, chấm công và công lương"
        ],
        [
          "Báo cáo",
          "Theo ngày và theo cơ sở"
        ]
      ],
      "evidence": [
        "Demo: binspa.id.vn; mã nguồn công khai tại GitHub/SPA.",
        "Bộ ảnh giao diện mới ngày 04/12/2026 từ fixture của dự án, dùng dữ liệu demo.",
        "Ảnh minh họa các luồng đặt lịch, quản lý cơ sở, gói và báo cáo."
      ],
      "status": "Có demo trực tuyến"
    },
    "en": {
      "summary": "A multi-branch spa operations system: customers book appointments, buy packages and track sessions; receptionists, staff, managers and admins work within role and branch permissions.",
      "context": "Connects the customer website, staff portal and admin interface. Each branch has its own appointments and team; APIs enforce role and branch permissions.",
      "features": [
        "Book, reschedule and cancel; choose a branch, service, time slot and available staff.",
        "Role and branch access control; JWT authentication, email OTP and session management.",
        "Packages and treatment sessions; cash and VietQR/SePay payments when configured.",
        "GPS attendance, shifts, payroll, customer care and business reports.",
        "Chat, email, reviews and promotions; optional AI assistant and skin analysis integration."
      ],
      "decisions": [
        "Flask handles APIs, business rules and access control; React/TypeScript and Jinja provide the interfaces.",
        "PostgreSQL through SQLAlchemy, with Alembic/Flask-Migrate for schema changes.",
        "APIs enforce branch scope for appointments, staff and reports.",
        "Service prices and package details are stored per transaction; reports distinguish service receipts from package sales."
      ],
      "flow": [
        [
          "Choose branch",
          "Service, time and staff"
        ],
        [
          "Book",
          "Check availability and access"
        ],
        [
          "Pay",
          "Cash, VietQR or a package session"
        ],
        [
          "Operate",
          "Shifts, attendance and payroll"
        ],
        [
          "Report",
          "By date and branch"
        ]
      ],
      "evidence": [
        "Demo at binspa.id.vn; public source at GitHub/SPA.",
        "Updated interface gallery dated 4 December 2026, using the project’s demo fixture.",
        "Screens cover booking, branches, packages and reporting."
      ],
      "status": "Live demo"
    }
  },
  "ai": {
    "title": "BinSpa AI — Skin Analysis",
    "year": "2026",
    "role": "AI & Backend Developer",
    "live": true,
    "demoUrl": "https://binspa.id.vn/skin-analysis",
    "githubUrl": "https://github.com/dangkhoa18052004/BinSpa_AI",
    "stack": [
      "Python",
      "PyTorch",
      "Ultralytics",
      "RT-DETR",
      "EfficientNet-B0",
      "RF-DETR",
      "Flask API"
    ],
    "gallery": [
      {
        "file": "binspa-ai-home",
        "large": 1440,
        "w": 1440,
        "h": 1000,
        "vi": "Giao diện soi da: chọn hoặc chụp ảnh, đồng ý phân tích và xem lịch sử.",
        "en": "Skin analysis interface: capture or upload images, consent and history."
      },
      {
        "file": "binspa-ai-upload",
        "large": 1200,
        "w": 1200,
        "h": 532,
        "vi": "Khung chọn camera hoặc tải tối đa ba ảnh, kèm sự đồng ý trước khi phân tích.",
        "en": "Capture or upload up to three images, with consent before analysis."
      }
    ],
    "vi": {
      "summary": "Dự án thị giác máy tính phân tích ảnh da: phát hiện vùng tổn thương, phân loại và hiển thị kết quả trong Bin Spa. Có luồng chọn ảnh, đồng ý phân tích, xem kết quả và gợi ý dịch vụ.",
      "context": "Tách bài toán thị giác máy tính thành dịch vụ AI và tích hợp kết quả vào website Bin Spa. Dự án có pipeline phát hiện–phân loại mụn và nhánh nghiên cứu C3 mở rộng nhóm tổn thương.",
      "features": [
        "Phát hiện vùng nghi tổn thương và phân loại trên ảnh da.",
        "Pipeline hai giai đoạn RT-DETR-L và EfficientNet-B0; nhánh C3 nghiên cứu RF-DETR kết hợp B0.",
        "UI hỗ trợ ảnh chụp/tải lên, sự đồng ý, lịch sử và xem vùng được đánh dấu.",
        "Gợi ý dịch vụ theo kết quả qua tích hợp với Bin Spa."
      ],
      "decisions": [
        "Tách dịch vụ suy luận AI khỏi backend quản lý spa; chuẩn hóa kết quả qua API.",
        "Hiển thị kết quả theo mức tin cậy; hỗ trợ kết quả từ nhiều phiên bản engine.",
        "Đánh giá detector, classifier và pipeline riêng để tránh dùng accuracy của crop thay cho toàn hệ thống."
      ],
      "flow": [
        [
          "Chọn ảnh",
          "Camera hoặc tải ảnh"
        ],
        [
          "Đồng ý",
          "Xác nhận trước khi phân tích"
        ],
        [
          "AI",
          "Phát hiện và phân loại"
        ],
        [
          "Kết quả",
          "Vùng tổn thương và mức tin cậy"
        ],
        [
          "Tích hợp",
          "Lịch sử và gợi ý dịch vụ"
        ]
      ],
      "evidence": [
        "Demo tích hợp tại binspa.id.vn/skin-analysis, yêu cầu đăng nhập.",
        "Ảnh giao diện chụp ngày 13/12/2026 từ fixture local của dự án SPA.",
        "Nguyên mẫu nghiên cứu kỹ thuật; chưa được kiểm định lâm sàng."
      ],
      "status": "Demo cần đăng nhập"
    },
    "en": {
      "summary": "A computer vision project for skin images: detect and classify lesion regions, then display results in Bin Spa. The interface covers image selection, consent, results and service suggestions.",
      "context": "Separates computer vision inference into an AI service and integrates its output into Bin Spa. Includes a two-stage acne detection/classification pipeline and a C3 research branch for additional lesion groups.",
      "features": [
        "Detect and classify suspected lesion regions in skin images.",
        "RT-DETR-L and EfficientNet-B0 two-stage pipeline; a C3 research branch combines RF-DETR with B0.",
        "Image capture/upload, consent, history and marked regions in the UI.",
        "Service suggestions through the Bin Spa integration."
      ],
      "decisions": [
        "Separate AI inference from spa operations and normalize results through an API.",
        "Confidence-aware display and support for saved results from multiple engine versions.",
        "Evaluate detectors, classifiers and the full pipeline separately; crop accuracy does not describe full-image performance."
      ],
      "flow": [
        [
          "Select image",
          "Camera or image upload"
        ],
        [
          "Consent",
          "Confirm before analysis"
        ],
        [
          "AI",
          "Detection and classification"
        ],
        [
          "Results",
          "Lesion regions and confidence"
        ],
        [
          "Integration",
          "History and service suggestions"
        ]
      ],
      "evidence": [
        "Integrated demo at binspa.id.vn/skin-analysis; login required.",
        "Interface captured on 13 December 2026 from the SPA project’s local fixture.",
        "Technical research prototype without clinical validation."
      ],
      "status": "Demo requires login"
    }
  },
  "p1": {
    "title": "AI Laptop Recommendation System",
    "year": "2025",
    "role": "Full-stack Developer",
    "live": true,
    "demoUrl": "https://analytic-hierarchy-process-one.vercel.app",
    "githubUrl": "https://github.com/dangkhoa18052004/LAPTOP_1",
    "backendUrl": "https://laptop-db.onrender.com",
    "stack": [
      "Python 3",
      "Flask",
      "SQLAlchemy",
      "PostgreSQL (Neon)",
      "Numpy / Pandas / Scikit-learn",
      "React (Vite)",
      "Tailwind CSS",
      "Axios",
      "Vercel",
      "Render"
    ],
    "gallery": [
      {
        "file": "laptop-home-current",
        "large": 1440,
        "w": 1440,
        "h": 1000,
        "vi": "Giao diện tư vấn laptop hiện tại. API tải lựa chọn đang trả lỗi 500 tại thời điểm kiểm tra.",
        "en": "Current laptop recommender UI. The options API returned HTTP 500 during verification."
      },
      {
        "file": "laptop-criteria-current",
        "large": 1440,
        "w": 1440,
        "h": 1000,
        "vi": "Các điều kiện ngân sách, thương hiệu, số phương án AHP và cấu hình kỹ thuật.",
        "en": "Budget, brand, AHP shortlist size and technical constraints."
      }
    ],
    "vi": {
      "summary": "Hệ thống hỗ trợ ra quyết định chọn laptop, kết hợp lọc điều kiện, AI chấm điểm sơ bộ và AHP.",
      "context": "Sinh viên chọn laptop phải so sánh nhiều thông số (CPU, RAM, GPU, màn hình, pin, trọng lượng, độ bền, khả năng nâng cấp) trong khi nhu cầu mỗi ngành khác nhau. Hệ thống chuyển ngành học và thói quen sử dụng thành trọng số tiêu chí, rồi xếp hạng các máy phù hợp.",
      "features": [
        "Bộ câu hỏi theo nhóm ngành, nhu cầu di chuyển, chơi game, ngân sách, hãng và điều kiện kỹ thuật (RAM, SSD, pin, màn hình, cân nặng).",
        "Lọc cứng loại máy không đạt điều kiện; AI chấm điểm sơ bộ để rút gọn danh sách đưa vào AHP.",
        "AHP: ma trận so sánh cặp 8 tiêu chí, kiểm tra tỉ số nhất quán CR < 0.1, tính trọng số và xếp hạng phương án.",
        "API quản trị cho laptop, thương hiệu, tính năng; nhập dữ liệu hàng loạt từ file Excel."
      ],
      "decisions": [
        "Tách frontend React (Vite) + Tailwind CSS triển khai trên Vercel và API Flask triển khai trên Render; PostgreSQL đặt trên Neon.",
        "Rút gọn số phương án trước bước AHP (lọc cứng + AI chấm sơ bộ) để ma trận so sánh cặp chỉ gồm nhóm máy tiêu biểu.",
        "Tính điểm bằng Numpy / Pandas / Scikit-learn; truy cập dữ liệu qua SQLAlchemy ORM; frontend gọi API bằng Axios."
      ],
      "flow": [
        [
          "Nhập nhu cầu",
          "Ngành học, ngân sách, điều kiện kỹ thuật"
        ],
        [
          "Lọc cứng",
          "Loại máy không đạt điều kiện"
        ],
        [
          "AI chấm sơ bộ",
          "Rút gọn danh sách tiêu biểu"
        ],
        [
          "AHP",
          "So sánh cặp, CR < 0.1, trọng số"
        ],
        [
          "Xếp hạng",
          "Điểm phù hợp và lý do"
        ]
      ],
      "evidence": [
        "Frontend trực tuyến trên Vercel; mã nguồn công khai tại GitHub/LAPTOP_1.",
        "Ảnh giao diện được chụp lại ngày 13/12/2026.",
        "Tại thời điểm kiểm tra, API /api/form-options trả lỗi 500; chưa xác minh được luồng xếp hạng trực tuyến."
      ],
      "status": "Có demo trực tuyến"
    },
    "en": {
      "summary": "A decision-support system for choosing a laptop, combining constraint filters, an AI pre-score and AHP.",
      "context": "Students choosing a laptop have to weigh many specs (CPU, RAM, GPU, display, battery, weight, durability, upgradability) while needs differ by field of study. The system turns a student’s field and usage habits into criteria weights and ranks matching laptops.",
      "features": [
        "A questionnaire covering field of study, portability, gaming, budget, brand and technical constraints (RAM, SSD, battery, display, weight).",
        "Hard filters drop laptops that miss the constraints; an AI pre-score shortlists the candidates passed to AHP.",
        "AHP: pairwise comparison of 8 criteria, consistency ratio check (CR < 0.1), weight calculation and ranking.",
        "Admin API for laptops, brands and features, with bulk import from Excel."
      ],
      "decisions": [
        "React (Vite) + Tailwind CSS frontend on Vercel, separate Flask API on Render, PostgreSQL hosted on Neon.",
        "Shrink the candidate set before AHP (hard filters + AI pre-score) so the pairwise matrix only holds a representative shortlist.",
        "Scoring with Numpy / Pandas / Scikit-learn; data access via SQLAlchemy ORM; the frontend calls the API with Axios."
      ],
      "flow": [
        [
          "Input",
          "Field of study, budget, constraints"
        ],
        [
          "Hard filter",
          "Drop laptops that miss constraints"
        ],
        [
          "AI pre-score",
          "Shortlist representative options"
        ],
        [
          "AHP",
          "Pairwise matrix, CR < 0.1, weights"
        ],
        [
          "Ranking",
          "Fit score with reasons"
        ]
      ],
      "evidence": [
        "Frontend on Vercel; public source at GitHub/LAPTOP_1.",
        "Interface screenshots refreshed on 13 December 2026.",
        "The /api/form-options endpoint returned HTTP 500 during verification; the online ranking flow could not be verified."
      ],
      "status": "Live demo"
    }
  }
};

const CONTACT_EMAIL = 'dangkhoa18052004qni@gmail.com';
const FORM_ENDPOINT = `https://formsubmit.co/ajax/${CONTACT_EMAIL}`;
const CV_FILES = { vi: './CV_DANGVANKHOA_VI.pdf', en: './CV_DANG_VAN_KHOA_EN.pdf' };

// --- State ---
const root = document.documentElement;
let currentLang = root.lang === 'en' ? 'en' : 'vi';
const supportsDialog = typeof HTMLDialogElement === 'function';

function t(key) {
  const value = translations[currentLang][key];
  return value !== undefined ? value : translations.vi[key];
}

function store(key, value) {
  try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
}

function read(key) {
  try { return localStorage.getItem(key); } catch (e) { return null; }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

// --- Language Switcher ---
function setLanguage(lang, persist) {
  if (!translations[lang]) return;
  currentLang = lang;
  root.lang = lang;
  if (persist) store('portfolio_lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(elem => {
    const value = translations[lang][elem.getAttribute('data-i18n')];
    if (value !== undefined) elem.textContent = value;
  });

  document.querySelectorAll('[data-i18n-attr]').forEach(elem => {
    elem.getAttribute('data-i18n-attr').split(';').forEach(pair => {
      const [attr, key] = pair.split(':').map(s => s.trim());
      const value = translations[lang][key];
      if (attr && value !== undefined) elem.setAttribute(attr, value);
    });
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang));
  });

  document.querySelectorAll('[data-cv-link]').forEach(link => {
    link.setAttribute('href', CV_FILES[lang]);
  });

  document.title = t('meta_title');
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute('content', t('meta_desc'));

  updateThemeLabel();
  updateMenuLabel();
  renderFormStatus();

  const projectDialog = document.getElementById('projectDialog');
  if (projectDialog && projectDialog.open && projectDialog.dataset.project) {
    renderProject(projectDialog.dataset.project);
  }

  root.classList.remove('i18n-pending');
}

function initLanguage() {
  setLanguage(currentLang, false);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.dataset.lang !== currentLang) setLanguage(btn.dataset.lang, true);
    });
  });
}

// --- Theme Switcher (Light / Dark) ---
function currentTheme() {
  return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function updateThemeLabel() {
  const toggle = document.getElementById('themeToggle');
  if (toggle) toggle.setAttribute('aria-label', currentTheme() === 'dark' ? t('theme_to_light') : t('theme_to_dark'));
}

function initTheme() {
  const toggle = document.getElementById('themeToggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      const next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      store('portfolio_theme', next);
      updateThemeLabel();
    });
  }

  // Follow the OS setting until the visitor picks a theme explicitly
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    if (read('portfolio_theme')) return;
    root.setAttribute('data-theme', e.matches ? 'dark' : 'light');
    updateThemeLabel();
  });
}

// --- Header: scrolled state + current section ---
function initHeader() {
  const header = document.querySelector('.site-header');
  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (!('IntersectionObserver' in window)) return;
  const links = new Map();
  document.querySelectorAll('.nav-list a[href^="#"]').forEach(link => {
    links.set(link.getAttribute('href').slice(1), link);
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => link.removeAttribute('aria-current'));
      const active = links.get(entry.target.id);
      if (active) active.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  links.forEach((_, id) => {
    const section = document.getElementById(id);
    if (section) observer.observe(section);
  });
}

// --- Mobile Navigation ---
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');

function isMenuOpen() {
  return menuToggle && menuToggle.getAttribute('aria-expanded') === 'true';
}

function updateMenuLabel() {
  if (menuToggle) menuToggle.setAttribute('aria-label', isMenuOpen() ? t('menu_close') : t('menu_open'));
}

function setMenu(open, returnFocus) {
  if (!menuToggle || !siteNav) return;
  menuToggle.setAttribute('aria-expanded', String(open));
  siteNav.classList.toggle('is-open', open);
  updateMenuLabel();
  if (!open && returnFocus) menuToggle.focus();
}

function initMobileMenu() {
  if (!menuToggle || !siteNav) return;

  menuToggle.addEventListener('click', () => setMenu(!isMenuOpen(), false));

  siteNav.querySelectorAll('.nav-list a').forEach(link => {
    link.addEventListener('click', () => setMenu(false, false));
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && isMenuOpen()) setMenu(false, true);
  });

  document.addEventListener('click', e => {
    if (isMenuOpen() && !e.target.closest('.site-header')) setMenu(false, false);
  });

  window.matchMedia('(min-width: 900px)').addEventListener('change', e => {
    if (e.matches) setMenu(false, false);
  });
}

// --- Dialogs (CV + project details) ---
let dialogOpener = null;

function openDialog(dialog, opener) {
  if (!dialog || dialog.open) return;
  if (isMenuOpen()) setMenu(false, false);
  dialogOpener = opener || document.activeElement;
  dialog.showModal();
}

function initDialogs() {
  if (!supportsDialog) return;

  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.addEventListener('click', e => {
      if (e.target === dialog) dialog.close();
    });
    dialog.querySelectorAll('[data-close-dialog]').forEach(btn => {
      btn.addEventListener('click', () => dialog.close());
    });
    dialog.addEventListener('close', () => {
      if (dialogOpener && document.contains(dialogOpener)) dialogOpener.focus();
      dialogOpener = null;
    });
  });

  const cvDialog = document.getElementById('cvDialog');
  document.querySelectorAll('[data-open-cv]').forEach(link => {
    link.addEventListener('click', e => {
      // Let modified clicks (new tab, download) behave like a normal link
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      openDialog(cvDialog, link);
    });
  });

  const projectDialog = document.getElementById('projectDialog');
  document.querySelectorAll('[data-project]').forEach(btn => {
    btn.addEventListener('click', () => {
      renderProject(btn.dataset.project);
      openDialog(projectDialog, btn);
      projectDialog.querySelector('.dialog-scroll').scrollTop = 0;
    });
  });
}

function imageSources(item) {
  const small = `./assets/img/${item.file}-800.webp`;
  const srcset = item.large ? `${small} 800w, ./assets/img/${item.file}-1600.webp ${item.large}w` : `${small} 800w`;
  return { small, srcset };
}

function renderProject(id) {
  const data = projectData[id];
  if (!data) return;
  const content = data[currentLang];
  const dialog = document.getElementById('projectDialog');
  dialog.dataset.project = id;

  document.getElementById('pd-head').innerHTML = `
    <p class="project-meta">
      <span>${data.year}</span><span aria-hidden="true">·</span><span>${escapeHtml(data.role)}</span>
    </p>
    <h2 class="dialog-title" id="pd-title">${escapeHtml(data.title)}</h2>
    <p class="dialog-sub">${escapeHtml(content.summary)}</p>`;

  let galleryHtml = '';
  if (data.gallery.length) {
    const first = data.gallery[0];
    const firstSrc = imageSources(first);
    const thumbs = data.gallery.length > 1 ? `
      <div class="pd-thumbs" role="group" aria-label="${escapeHtml(t('pd_screens'))}">
        ${data.gallery.map((item, idx) => `
          <button type="button" class="pd-thumb" data-shot="${idx}" ${idx === 0 ? 'aria-current="true"' : ''}
            aria-label="${escapeHtml(`${t('pd_show_shot')} ${idx + 1}: ${item[currentLang]}`)}">
            <img src="./assets/img/${item.file}-800.webp" alt="" width="96" height="60" loading="lazy">
          </button>`).join('')}
      </div>` : '';

    galleryHtml = `
      <div class="pd-gallery">
        <figure>
          <img id="pd-main-img" src="${firstSrc.small}" srcset="${firstSrc.srcset}" sizes="(min-width: 900px) 840px, 100vw"
            width="${first.w}" height="${first.h}" alt="${escapeHtml(first[currentLang])}">
          <figcaption id="pd-caption">${escapeHtml(first[currentLang])}</figcaption>
        </figure>
        ${thumbs}
      </div>`;
  }

  const list = items => `<ul class="dash-list">${items.map(item => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`;
  const links = [];
  if (data.demoUrl) {
    links.push(`<a class="btn btn-primary btn-sm" href="${data.demoUrl}" target="_blank" rel="noopener">${escapeHtml(t('pd_demo'))}
      <svg class="icon" aria-hidden="true"><use href="#i-external"></use></svg><span class="visually-hidden">${escapeHtml(t('sr_new_tab'))}</span></a>`);
  }
  if (data.githubUrl) {
    links.push(`<a class="btn btn-outline btn-sm" href="${data.githubUrl}" target="_blank" rel="noopener">
      <svg class="icon" aria-hidden="true"><use href="#i-github"></use></svg>${escapeHtml(t('pd_source'))}<span class="visually-hidden">${escapeHtml(t('sr_new_tab'))}</span></a>`);
  }
  if (data.backendUrl) {
    links.push(`<a class="text-link" href="${data.backendUrl}" target="_blank" rel="noopener">API · ${escapeHtml(data.backendUrl.replace('https://', ''))}
      <svg class="icon" aria-hidden="true"><use href="#i-external"></use></svg></a>`);
  }

  document.getElementById('pd-body').innerHTML = `
    ${galleryHtml}
    <div class="pd-grid">
      <div>
        <section class="pd-section"><h3>${escapeHtml(t('pd_context'))}</h3><p>${escapeHtml(content.context)}</p></section>
        <section class="pd-section"><h3>${escapeHtml(t('pd_features'))}</h3>${list(content.features)}</section>
        <section class="pd-section"><h3>${escapeHtml(t('pd_decisions'))}</h3>${list(content.decisions)}</section>
        <section class="pd-section"><h3>${escapeHtml(t('pd_evidence'))}</h3>${list(content.evidence)}</section>
      </div>
      <div>
        <dl class="pd-facts">
          <div><dt>${escapeHtml(t('pd_role'))}</dt><dd>${escapeHtml(data.role)}</dd></div>
          <div><dt>${escapeHtml(t('pd_year'))}</dt><dd>${data.year}</dd></div>
          <div><dt>${escapeHtml(t('pd_status'))}</dt><dd><span class="status ${data.live ? 'status-live' : ''}">${escapeHtml(content.status)}</span></dd></div>
          <div><dt>${escapeHtml(t('pd_stack'))}</dt><dd>${data.stack.map(escapeHtml).join(' · ')}</dd></div>
        </dl>
        <section class="pd-section">
          <h3>${escapeHtml(t('pd_flow'))}</h3>
          <ol class="pd-flow">${content.flow.map(([title, desc]) => `<li><div><strong>${escapeHtml(title)}</strong><span>${escapeHtml(desc)}</span></div></li>`).join('')}</ol>
        </section>
      </div>
    </div>
    ${links.length ? `<div class="pd-links">${links.join('')}</div>` : ''}`;

  dialog.querySelectorAll('.pd-thumb').forEach(thumb => {
    thumb.addEventListener('click', () => showShot(data, Number(thumb.dataset.shot)));
  });
}

function showShot(data, idx) {
  const item = data.gallery[idx];
  const img = document.getElementById('pd-main-img');
  if (!item || !img) return;
  const src = imageSources(item);
  img.src = src.small;
  img.srcset = src.srcset;
  img.width = item.w;
  img.height = item.h;
  img.alt = item[currentLang];
  document.getElementById('pd-caption').textContent = item[currentLang];
  document.querySelectorAll('.pd-thumb').forEach(thumb => {
    if (Number(thumb.dataset.shot) === idx) thumb.setAttribute('aria-current', 'true');
    else thumb.removeAttribute('aria-current');
  });
}

// --- Copy to Clipboard + Toast ---
let toastTimer = null;

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${t('copied')}: ${text}`);
  } catch (err) {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    area.remove();
    showToast(ok ? `${t('copied')}: ${text}` : t('copy_failed'));
  }
}

function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => copyToClipboard(btn.dataset.copy));
  });
}

// --- Contact Form (FormSubmit AJAX) ---
const contactForm = document.getElementById('contactForm');
let formState = null; // { state: 'success' | 'error' | 'info', key, mailto? }

const fieldRules = {
  name: input => (input.value.trim() ? '' : 'err_name'),
  email: input => {
    if (!input.value.trim()) return 'err_email';
    return input.validity.typeMismatch ? 'err_email_invalid' : '';
  },
  _subject: input => (input.value.trim() ? '' : 'err_subject'),
  message: input => {
    const length = input.value.trim().length;
    if (!length) return 'err_message';
    return length < 10 ? 'err_message_short' : '';
  }
};

function setFieldError(input, key) {
  const error = document.getElementById(`${input.id}-error`);
  input.dataset.errorKey = key || '';
  if (key) {
    input.setAttribute('aria-invalid', 'true');
    error.textContent = t(key);
    error.hidden = false;
  } else {
    input.removeAttribute('aria-invalid');
    error.textContent = '';
    error.hidden = true;
  }
}

function validateField(input) {
  const rule = fieldRules[input.name];
  const key = rule ? rule(input) : '';
  setFieldError(input, key);
  return !key;
}

function setFormState(state, key, extra) {
  formState = state ? Object.assign({ state, key }, extra || {}) : null;
  renderFormStatus();
}

function renderFormStatus() {
  if (!contactForm) return;
  const status = document.getElementById('formStatus');

  // Keep visible field errors in the current language
  contactForm.querySelectorAll('[data-error-key]').forEach(input => {
    if (input.dataset.errorKey) setFieldError(input, input.dataset.errorKey);
  });

  if (!formState) {
    status.hidden = true;
    status.textContent = '';
    status.removeAttribute('data-state');
    return;
  }

  status.hidden = false;
  status.dataset.state = formState.state;
  const emailLink = `<a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>`;
  if (formState.key === 'form_error') {
    status.innerHTML = `${escapeHtml(t('form_error'))} ${emailLink}.`;
  } else if (formState.key === 'form_local') {
    status.innerHTML = `${escapeHtml(t('form_local'))} <a href="${escapeHtml(formState.mailto)}">${escapeHtml(t('form_local_link'))}</a>.`;
  } else {
    status.textContent = t(formState.key);
  }
}

function setBusy(busy) {
  const btn = document.getElementById('formSubmit');
  const label = btn.querySelector('.btn-label');
  btn.disabled = busy;
  btn.setAttribute('aria-busy', String(busy));
  label.setAttribute('data-i18n', busy ? 'sending' : 'btn_send');
  label.textContent = t(busy ? 'sending' : 'btn_send');
}

function initContactForm() {
  if (!contactForm) return;
  const inputs = Array.from(contactForm.querySelectorAll('input[name]:not([type="hidden"]):not([name="_honey"]), textarea'));

  inputs.forEach(input => {
    input.addEventListener('blur', () => {
      if (input.value.trim() || input.dataset.errorKey) validateField(input);
    });
    input.addEventListener('input', () => {
      if (input.dataset.errorKey) validateField(input);
    });
  });

  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    if (contactForm.querySelector('[name="_honey"]').value) return;

    const invalid = inputs.filter(input => !validateField(input));
    if (invalid.length) {
      setFormState('error', 'form_fix');
      invalid[0].focus();
      return;
    }

    const payload = Object.fromEntries(new FormData(contactForm));

    if (window.location.protocol === 'file:') {
      const body = `${payload.name} <${payload.email}>\n\n${payload.message}`;
      const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(payload._subject)}&body=${encodeURIComponent(body)}`;
      setFormState('info', 'form_local', { mailto });
      return;
    }

    setFormState(null);
    setBusy(true);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      const data = await response.json().catch(() => ({}));
      // FormSubmit answers { success: "true" } only when the message was accepted
      if (!response.ok || String(data.success) !== 'true') throw new Error(data.message || `HTTP ${response.status}`);
      contactForm.reset();
      inputs.forEach(input => setFieldError(input, ''));
      setFormState('success', 'form_success');
    } catch (err) {
      console.warn('Contact form failed:', err.message);
      setFormState('error', 'form_error');
    } finally {
      clearTimeout(timeout);
      setBusy(false);
    }
  });
}

// --- Initialize ---
initLanguage();
initTheme();
initHeader();
initMobileMenu();
initDialogs();
initCopyButtons();
initContactForm();
