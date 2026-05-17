import { createContext, useContext, useState, ReactNode } from "react";

type Language = "vi" | "en";

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations = {
  vi: {
    // Header
    "nav.about": "Giới thiệu",
    "nav.skills": "Kỹ năng",
    "nav.projects": "Dự án",
    "nav.education": "Học vấn",
    "nav.contact": "Liên hệ",
    
    // Hero
    "hero.greeting": "Xin chào, tôi là",
    "hero.description": "Sinh viên năm 3 chuyên ngành Khoa học Dữ liệu với nền tảng về Python, SQL, Machine Learning và xử lý dữ liệu. Mong muốn ứng tuyển vị trí thực tập trong lĩnh vực Data Engineering để phát triển kỹ năng xây dựng hệ thống dữ liệu, tự động hóa quy trình xử lý và triển khai các giải pháp dữ liệu tạo giá trị thực tiễn cho doanh nghiệp.",
    "hero.contact": "Liên hệ với tôi",
    "hero.role": "Sinh viên Khoa học Dữ liệu",
    "hero.location": "Tân Bình, TP. Hồ Chí Minh",
    "hero.status": "Sẵn sàng cho thực tập",
    "hero.avatarAlt": "Ảnh đại diện của Hồng Liên",
    "profile.open": "Mở thông tin cá nhân",
    "profile.title": "Thông tin cá nhân",
    "profile.subtitle": "Hồ sơ",
    "profile.about": "Sinh viên Khoa học Dữ liệu tập trung vào Data Engineering, yêu thích xây dựng hệ thống dữ liệu và tối ưu quy trình xử lý.",
    "profile.email": "Email",
    "profile.phone": "Điện thoại",
    "profile.close": "Đóng",
    
    // About
    "about.title": "Về tôi",
    "about.subtitle": "Sinh viên năm 3 chuyên ngành Khoa học Dữ liệu, định hướng trở thành Data Engineer chuyên nghiệp trong môi trường quốc tế",
    "about.card1.title": "Data Engineering",
    "about.card1.desc": "Phát triển kỹ năng xây dựng hệ thống dữ liệu, tự động hóa quy trình xử lý và triển khai các giải pháp dữ liệu tạo giá trị thực tiễn.",
    "about.card2.title": "Machine Learning",
    "about.card2.desc": "Nền tảng vững chắc về Python, SQL, Machine Learning và xử lý dữ liệu. Áp dụng các thuật toán AI để giải quyết vấn đề thực tế.",
    "about.card3.title": "Data Analysis",
    "about.card3.desc": "Thành thạo Data Analysis, Feature Engineering và các công cụ như Pandas, NumPy, Scikit-learn để phân tích và trích xuất giá trị từ dữ liệu.",
    
    // Skills
    "skills.title": "Kỹ năng",
    "skills.subtitle": "Các công nghệ và công cụ tôi sử dụng trong Data Science và Machine Learning",
    "skills.data": "Data & Machine Learning",
    "skills.programming": "Lập trình & Database",
    "skills.visualization": "Tools & IDE",
    
    // Projects
    "projects.title": "Dự án",
    "projects.subtitle": "Các dự án Data Science và AI tôi đã thực hiện",
    "projects.code": "Code",
    "projects.demo": "Demo",
    "projects.viewDetails": "Xem chi tiết",
    "projects.p1.title": "Hệ thống Phân cụm Khách hàng bằng KMeans",
    "projects.p1.desc": "Xây dựng ứng dụng web phân tích và phân cụm khách hàng dựa trên dữ liệu bán lẻ thực tế với thuật toán K-Means.",
    "projects.p1.period": "10/2025 – 12/2025",
    "projects.p1.role": "Thành viên",
    "projects.p1.fullDesc": "Xây dựng ứng dụng web phân tích và phân cụm khách hàng dựa trên dữ liệu bán lẻ thực tế. Thiết kế pipeline xử lý dữ liệu gồm làm sạch dữ liệu, chuẩn hóa và trích xuất đặc trưng theo mô hình RFM và nhân khẩu học. Ứng dụng thuật toán K-Means để phân nhóm khách hàng, đánh giá hiệu quả bằng Elbow Method và Silhouette Score. Phát triển dashboard trực quan hỗ trợ phân tích hành vi khách hàng và hỗ trợ ra quyết định kinh doanh.",
    "projects.p1.result": "Tạo được hệ thống tự động phân khúc khách hàng thành các nhóm phục vụ chiến lược marketing và cá nhân hóa dịch vụ.",
    "projects.p1.benefits": "Hỗ trợ doanh nghiệp hiểu rõ hành vi khách hàng; có thể mở rộng tích hợp vào hệ thống CRM hoặc nền tảng thương mại điện tử.",
    "projects.p2.title": "Hệ thống Nhận diện Khuôn mặt bằng ArcFace",
    "projects.p2.desc": "Xây dựng hệ thống nhận diện khuôn mặt sử dụng mô hình ArcFace với nhận diện thời gian thực qua webcam.",
    "projects.p2.period": "12/2025 – 3/2026",
    "projects.p2.role": "Trưởng nhóm",
    "projects.p2.team": "1 DA, 1 BE, 1 Tester",
    "projects.p2.fullDesc": "Xây dựng hệ thống nhận diện khuôn mặt sử dụng mô hình ArcFace để trích xuất vector đặc trưng (embedding). Thiết kế pipeline xử lý ảnh gồm tiền xử lý, chuẩn hóa dữ liệu và so khớp khuôn mặt bằng cosine similarity. Tích hợp nhận diện thời gian thực qua webcam và chức năng ghi nhận kết quả tự động.",
    "projects.p2.result": "Cải thiện độ chính xác nhận diện thông qua tinh chỉnh ngưỡng matching và tối ưu dữ liệu đầu vào.",
    "projects.p2.benefits": "Có thể ứng dụng vào hệ thống kiểm soát ra vào, chấm công tự động hoặc bảo mật thông minh cho doanh nghiệp.",
    "projects.p3.title": "Trò chơi Cờ Vua tích hợp Trí tuệ Nhân tạo",
    "projects.p3.desc": "Phát triển ứng dụng cờ vua tích hợp AI với thuật toán Minimax và Alpha-Beta pruning, 3 cấp độ khó.",
    "projects.p3.period": "6/2025 – 8/2025",
    "projects.p3.role": "Thành viên",
    "projects.p3.team": "2 FE, 2 BE, 1 Tester",
    "projects.p3.fullDesc": "Phát triển ứng dụng cờ vua tích hợp AI với đầy đủ luật chơi tiêu chuẩn. Xây dựng game engine và AI engine độc lập để tối ưu cấu trúc hệ thống. Áp dụng thuật toán Minimax kết hợp kỹ thuật cắt tỉa Alpha-Beta nhằm tối ưu hóa hiệu năng xử lý và rút ngắn thời gian tính toán nước đi. Xây dựng 3 cấp độ dễ, trung bình, khó để thử thách người chơi.",
    "projects.p3.result": "Xây dựng thành công AI có khả năng chơi cờ vua tự động; nâng cao hiểu biết về thuật toán tìm kiếm trong không gian trạng thái có độ phức tạp cao.",
    "projects.p3.benefits": "Có thể ứng dụng vào tự động hóa, huấn luyện AI hoặc xây dựng trò chơi giải trí; nền tảng để phát triển thêm các sản phẩm AI trong các lĩnh vực khác.",
    
    // Project Detail Modal
    "projectDetail.period": "Thời gian",
    "projectDetail.role": "Vai trò",
    "projectDetail.team": "Thành viên",
    "projectDetail.tech": "Công nghệ sử dụng",
    "projectDetail.description": "Mô tả dự án",
    "projectDetail.result": "Kết quả đạt được",
    "projectDetail.benefits": "Lợi ích & Ứng dụng",
    
    // Education
    "education.title": "Học vấn & Thành tích",
    "education.subtitle": "Quá trình học tập và các thành tích đạt được",
    "education.education": "Học vấn",
    "education.achievements": "Khác",
    "education.university": "Đại học Ngoại ngữ - Tin học TP.HCM (HUFLIT)",
    "education.major": "Ngành: Khoa học Dữ liệu (Data Science)",
    "education.gpa": "GPA: 3.33/4.0",
    "education.highschool": "Trường THPT Chuyên",
    "education.specialized": "Chuyên Tin học",
    "education.a2.title": "Machine Learning Foundation",
    "education.a2.desc": "Python, Pandas, NumPy, Scikit-learn",
    "education.a3.title": "Deep Learning & Computer Vision",
    "education.a3.desc": "PyTorch, OpenCV, TensorFlow",
    "education.a4.title": "Database Management",
    "education.a4.desc": "SQL Server, MySQL, MongoDB, PostgreSQL",
    
    // Contact
    "contact.title": "Liên hệ",
    "contact.subtitle": "Hãy liên hệ với tôi nếu bạn có bất kỳ câu hỏi hoặc cơ hội thực tập nào",
    "contact.info": "Thông tin liên hệ",
    "contact.email": "Email",
    "contact.phone": "Điện thoại",
    "contact.address": "Địa chỉ",
    "contact.location": "Tân Bình, TP. Hồ Chí Minh",
    "contact.ready": "Sẵn sàng cho cơ hội thực tập",
    "contact.readyDesc": "Tôi đang tìm kiếm cơ hội thực tập Data Engineering. Mong muốn phát triển kỹ năng xây dựng hệ thống dữ liệu, tự động hóa quy trình xử lý và triển khai các giải pháp dữ liệu tạo giá trị thực tiễn cho doanh nghiệp.",
    "contact.form": "Gửi tin nhắn",
    "contact.name": "Họ và tên",
    "contact.message": "Tin nhắn",
    "contact.send": "Gửi tin nhắn",
    "contact.success": "Cảm ơn bạn đã liên hệ! Tôi sẽ phản hồi sớm nhất có thể.",
    
    // Footer
    "footer.description": "Sinh viên Data Science tại HUFLIT, định hướng trở thành Data Engineer chuyên nghiệp.",
    "footer.quicklinks": "Liên kết nhanh",
    "footer.connect": "Kết nối",
    "footer.rights": "All rights reserved.",
  },
  en: {
    // Header
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.education": "Education",
    "nav.contact": "Contact",
    
    // Hero
    "hero.greeting": "Hi, I'm",
    "hero.description": "Third-year Data Science student with foundation in Python, SQL, Machine Learning, and data processing. Seeking internship opportunities in Data Engineering to develop skills in building data systems, automating processing workflows, and deploying data solutions that create practical value for businesses.",
    "hero.contact": "Contact Me",
    "hero.role": "Data Science Student",
    "hero.location": "Tan Binh, Ho Chi Minh City",
    "hero.status": "Open for internship",
    "hero.avatarAlt": "Portrait of Hong Lien",
    "profile.open": "Open profile details",
    "profile.title": "Profile details",
    "profile.subtitle": "Profile",
    "profile.about": "Data Science student focused on Data Engineering, passionate about building data systems and improving processing workflows.",
    "profile.email": "Email",
    "profile.phone": "Phone",
    "profile.close": "Close",
    
    // About
    "about.title": "About Me",
    "about.subtitle": "Third-year Data Science student, aiming to become a professional Data Engineer in an international environment",
    "about.card1.title": "Data Engineering",
    "about.card1.desc": "Developing skills in building data systems, automating processing workflows, and deploying data solutions that create practical value.",
    "about.card2.title": "Machine Learning",
    "about.card2.desc": "Strong foundation in Python, SQL, Machine Learning, and data processing. Applying AI algorithms to solve real-world problems.",
    "about.card3.title": "Data Analysis",
    "about.card3.desc": "Proficient in Data Analysis, Feature Engineering, and tools like Pandas, NumPy, Scikit-learn to analyze and extract value from data.",
    
    // Skills
    "skills.title": "Skills",
    "skills.subtitle": "Technologies and tools I use in Data Science and Machine Learning",
    "skills.data": "Data & Machine Learning",
    "skills.programming": "Programming & Database",
    "skills.visualization": "Tools & IDE",
    
    // Projects
    "projects.title": "Projects",
    "projects.subtitle": "Data Science and AI projects I've completed",
    "projects.code": "Code",
    "projects.demo": "Demo",
    "projects.viewDetails": "View Details",
    "projects.p1.title": "Customer Clustering System using KMeans",
    "projects.p1.desc": "Built web application for analyzing and clustering customers based on real retail data using K-Means algorithm.",
    "projects.p1.period": "10/2025 – 12/2025",
    "projects.p1.role": "Team Member",
    "projects.p1.fullDesc": "Built web application for analyzing and clustering customers based on real retail data. Designed data processing pipeline including data cleaning, normalization, and feature extraction using RFM model and demographics. Applied K-Means algorithm for customer segmentation, evaluated performance using Elbow Method and Silhouette Score. Developed interactive dashboard to support customer behavior analysis and business decision-making.",
    "projects.p1.result": "Created automated system for segmenting customers into groups for marketing strategies and service personalization.",
    "projects.p1.benefits": "Helps businesses understand customer behavior; can be expanded to integrate with CRM systems or e-commerce platforms.",
    "projects.p2.title": "Face Recognition System using ArcFace",
    "projects.p2.desc": "Built face recognition system using ArcFace model with real-time recognition via webcam.",
    "projects.p2.period": "12/2025 – 3/2026",
    "projects.p2.role": "Team Leader",
    "projects.p2.team": "1 DA, 1 BE, 1 Tester",
    "projects.p2.fullDesc": "Built face recognition system using ArcFace model to extract feature vectors (embeddings). Designed image processing pipeline including preprocessing, data normalization, and face matching using cosine similarity. Integrated real-time recognition via webcam and automatic result logging functionality.",
    "projects.p2.result": "Improved recognition accuracy through matching threshold tuning and input data optimization.",
    "projects.p2.benefits": "Can be applied to access control systems, automatic attendance, or intelligent security for businesses.",
    "projects.p3.title": "Chess Game with AI Integration",
    "projects.p3.desc": "Developed chess application integrated with AI using Minimax algorithm and Alpha-Beta pruning, 3 difficulty levels.",
    "projects.p3.period": "6/2025 – 8/2025",
    "projects.p3.role": "Team Member",
    "projects.p3.team": "2 FE, 2 BE, 1 Tester",
    "projects.p3.fullDesc": "Developed chess application integrated with AI following standard chess rules. Built independent game engine and AI engine to optimize system structure. Applied Minimax algorithm combined with Alpha-Beta pruning technique to optimize processing performance and reduce move calculation time. Built 3 difficulty levels: easy, medium, hard to challenge players.",
    "projects.p3.result": "Successfully built AI capable of playing chess automatically; enhanced understanding of search algorithms in complex state spaces.",
    "projects.p3.benefits": "Can be applied to automation, AI training, or building entertainment games; foundation for developing more AI products in other fields.",
    
    // Project Detail Modal
    "projectDetail.period": "Period",
    "projectDetail.role": "Role",
    "projectDetail.team": "Team Members",
    "projectDetail.tech": "Technologies Used",
    "projectDetail.description": "Project Description",
    "projectDetail.result": "Results Achieved",
    "projectDetail.benefits": "Benefits & Applications",
    
    // Education
    "education.title": "Education & Achievements",
    "education.subtitle": "My academic journey and accomplishments",
    "education.education": "Education",
    "education.achievements": "Other",
    "education.university": "HUFLIT University (Ho Chi Minh City)",
    "education.major": "Major: Data Science",
    "education.gpa": "GPA: 3.33/4.0",
    "education.highschool": "Specialized High School",
    "education.specialized": "Computer Science",
    "education.a2.title": "Machine Learning Foundation",
    "education.a2.desc": "Python, Pandas, NumPy, Scikit-learn",
    "education.a3.title": "Deep Learning & Computer Vision",
    "education.a3.desc": "PyTorch, OpenCV, TensorFlow",
    "education.a4.title": "Database Management",
    "education.a4.desc": "SQL Server, MySQL, MongoDB, PostgreSQL",
    
    // Contact
    "contact.title": "Contact",
    "contact.subtitle": "Feel free to reach out if you have any questions or internship opportunities",
    "contact.info": "Contact Information",
    "contact.email": "Email",
    "contact.phone": "Phone",
    "contact.address": "Address",
    "contact.location": "Tan Binh, Ho Chi Minh City",
    "contact.ready": "Ready for Internship",
    "contact.readyDesc": "I'm seeking Data Engineering internship opportunities. Looking to develop skills in building data systems, automating processing workflows, and deploying data solutions that create practical value for businesses.",
    "contact.form": "Send Message",
    "contact.name": "Full Name",
    "contact.message": "Message",
    "contact.send": "Send Message",
    "contact.success": "Thank you for contacting me! I'll respond as soon as possible.",
    
    // Footer
    "footer.description": "Data Science student at HUFLIT, aiming to become a professional Data Engineer.",
    "footer.quicklinks": "Quick Links",
    "footer.connect": "Connect",
    "footer.rights": "All rights reserved.",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem("language");
      return (saved as Language) || "vi";
    }
    return "vi";
  });

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const newLang = prev === "vi" ? "en" : "vi";
      if (typeof window !== 'undefined') {
        localStorage.setItem("language", newLang);
      }
      return newLang;
    });
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.vi] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}