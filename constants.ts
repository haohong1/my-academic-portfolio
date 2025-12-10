import { ProfileData } from './types';

const EN_DATA: ProfileData = {
  nav: {
    about: "About",
    education: "Education",
    publications: "Publications",
    experience: "Experience",
    awards: "Honors",
    skills: "Skills",
    contact: "Contact",
  },
  hero: {
    name: "Haohong Lai",
    title: "Ph.D. Candidate in Translation and Intercultural Studies",
    tagline: "Researching Digital Literacy in Translation, Machine Translation Quality, and Philosophy of Translation.",
    location: "Barcelona, Spain",
    email: "haohong.lai@autonoma.cat", 
    scholar: "ORCID: 0009-0009-6157-6242",
    avatarUrl: "https://picsum.photos/400/400?grayscale", // Default placeholder
  },
  about: {
    title: "Personal Statement",
    content: "My primary research interests focus on the theory and practice of digital literacy in translation and on machine translation quality evaluation, and I am also keenly interested in the interfaces between philosophy and translation studies. I have published in international peer-reviewed journals and currently have several manuscripts under review for (C)SSCI-indexed journals and international conferences. I am proficient in Spanish and fluent in English, and have worked as a Spanish language instructor and translator for several well-known language training institutions and translation companies. Outgoing and confident by nature, I served on my university’s debate team for four consecutive years during my undergraduate studies, which has equipped me with strong oral communication skills and rigorous logical reasoning abilities.",
  },
  education: {
    title: "Education",
    items: [
      {
        id: "edu1",
        degree: "Ph.D. in Translation and Intercultural Studies",
        institution: "Autonomous University of Barcelona",
        period: "2023.10 - Present",
        details: "Doctoral Thesis: Translation, Technology, and Digital Literacy: Digital Competence and Multilingual Communication. Advisors: Dr. Pilar Sánchez Gijón, Prof.; Dr. Sara Rovira Esteva, Prof.",
      },
      {
        id: "edu2",
        degree: "M.A. in Translation and Intercultural Studies",
        institution: "Autonomous University of Barcelona",
        period: "2022.09 - 2023.07",
        details: "Master’s Dissertation: Analysis of the characteristics of neural machine translation errors and their post-editing : A study of the translations (from Spanish to Chinese) of a news article. GPA: 8.72/10.0 (Graduated with Matrícula de Honor).",
      },
      {
        id: "edu3",
        degree: "B.A. in Hispanic Philology",
        institution: "Southwest University of Science and Technology",
        period: "2018.09 - 2022.06",
        details: "Major Courses: Basic Spanish, Advanced Spanish, Spanish Listening and Speaking, Spanish Writing, Spanish Translation (Written), Spanish Interpretation, Selected Readings in Spanish Literature. GPA: 3.7/5.0.",
      },
    ],
  },
  publications: {
    title: "Publications",
    items: [
      {
        id: "p1",
        title: "Using Critical Posthumanist Methods to Navigate Human Translators’ Roles in the AI Era",
        authors: "Lai, H.",
        journal: "INContext: Studies in Translation and Interculturalism, 5(1), 65–86",
        year: "2025",
        tags: ["Translation Studies", "AI", "Posthumanism"],
        link: "https://doi.org/10.54754/incontext.v5i1.113",
      },
    ],
  },
  experience: {
    title: "Professional Experience",
    items: [
      {
        id: "ex1",
        role: "Spanish Translator (Remote Position)",
        company: "Sichuan Lan-bridge Information Technology Co.,Ltd",
        period: "2025.11 - Present",
        description: "Responsible for bidirectional Chinese–Spanish translation and revision of patent and technical texts.",
      },
      {
        id: "ex2",
        role: "Spanish Teacher (Remote Position)",
        company: "Beijing Xindongfang Vision Overseas Consulting Co., Ltd",
        period: "2025.11 - Present",
        description: "Responsible for live online Spanish teaching in small-group and one-to-one classes at levels A1–B2.",
      },
      {
        id: "ex3",
        role: "Research Project Collaboration Translator (Remote Position)",
        company: "Institutes of Science and Development, Chinese Academy of Sciences",
        period: "2022.12 - 2025.07",
        description: "Responsible for translating and compiling data on texts related to science and technology awards established by non-official institutions and organizations in English and Spanish.",
      },
      {
        id: "ex4",
        role: "Spanish Teacher (Remote Position)",
        company: "JJL Overseas Education Consulting & Service Co., Ltd.",
        period: "2024.02 - 2024.12",
        description: "Responsible for live online Spanish teaching in small-group and one-to-one classes at levels A1–B2.",
      },
      {
        id: "ex5",
        role: "Intern Translator",
        company: "Huadian New Energy Group Co., Ltd. Shanghai Branch",
        period: "2020.01 - 2020.03",
        description: "Responsible for organizing documents and translating the company’s daily correspondence emails.",
      },
    ],
  },
  awards: {
    title: "Honors & Awards",
    items: [
      "Matrícula de Honor in Master’s Degree Dissertation - Autonomous University of Barcelona (2023)",
      "Matrícula de Honor in Research Areas in Translation Studies and Intercultural Studies - Autonomous University of Barcelona (2023)",
      "Outstanding Undergraduate Thesis Award - Southwest University of Science and Technology (2022)",
      "Outstanding Student Leader Award - Southwest University of Science and Technology (2021)",
    ],
  },
  skills: {
    title: "Skills",
    categories: [
      { name: "Programming Language", items: ["Python (Beginner)"] },
      { name: "Software Skills", items: ["Visual Studio Code (Beginner)", "Cursor (Beginner)", "CAT Tools (Proficient)", "Microsoft Office (Proficient)", "Zotero (Expert)", "Endnote (Expert)"] },
      { name: "Language Skills", items: ["Chinese (Native)", "Spanish (C1)", "English (B2)", "Catalan (A1)"] },
    ],
  },
  ai: {
    initialMessage: "Hello! I am an AI assistant. How can I help you learn more about Haohong's background and research?",
    title: "Portfolio Assistant",
    placeholder: "Ask about research, translation...",
    disclaimer: "AI-generated responses. Please verify important information.",
  },
};

const CN_DATA: ProfileData = {
  nav: {
    about: "关于我",
    education: "教育经历",
    publications: "发表论文",
    experience: "工作经历",
    awards: "荣誉奖项",
    skills: "技能专长",
    contact: "联系方式",
  },
  hero: {
    name: "赖豪鸿",
    title: "翻译与跨文化研究 博士研究生",
    tagline: "专注于翻译数字素养、机器翻译质量评估及翻译哲学研究。",
    location: "西班牙·巴塞罗那；中国·福建·永安",
    email: "haohong.lai@autonoma.cat",
    scholar: "ORCID: 0009-0009-6157-6242",
    avatarUrl: "https://picsum.photos/400/400?grayscale",
  },
  about: {
    title: "个人陈述",
    content: "我的主要研究方向集中在翻译领域数字素养的理论与实践（即翻译数字素养），以及机器翻译质量评估方面。与此同时，我对哲学与翻译学的交叉领域怀有浓厚兴趣。我已在国际同行评审期刊上发表过论文，目前有多篇稿件正在（C）SSCI 收录期刊及国际会议的审稿流程中。我精通西班牙语，英语水平流利。曾在多家知名语言培训机构及翻译公司任职，担任西班牙语讲师与翻译，积累了三年以上的语言教学与翻译经验。我性格外向且自信，本科期间连续四年成为校辩论队成员，由此培养出出色的口头表达能力与严谨的逻辑推理能力。",
  },
  education: {
    title: "教育经历",
    items: [
      {
        id: "edu1",
        degree: "翻译与跨文化研究博士",
        institution: "巴塞罗那自治大学",
        period: "2023.10 - 至今",
        details: "博士论文：专业翻译与语言教学视域下的数字素养框架构建。 导师：Pilar Sánchez Gijón 博士，教授；Sara Rovira Esteva 博士，教授。",
      },
      {
        id: "edu2",
        degree: "翻译与跨文化研究硕士",
        institution: "巴塞罗那自治大学",
        period: "2022.09 - 2023.07",
        details: "硕士论文：神经机器翻译错误特征及其后编辑分析：以一篇新闻报道（西译中）为例。 绩点：8.72/10.0 (以 Matrícula de Honor 荣誉毕业)。",
      },
      {
        id: "edu3",
        degree: "西班牙语语言文学学士",
        institution: "西南科技大学",
        period: "2018.09 - 2022.06",
        details: "主修课程：基础西班牙语、高级西班牙语、西班牙语听说、西班牙语写作、西班牙语笔译、西班牙语口译、西班牙语文学选读。 绩点：3.7/5.0。",
      },
    ],
  },
  publications: {
    title: "发表论文",
    items: [
      {
        id: "p1",
        title: "Using Critical Posthumanist Methods to Navigate Human Translators’ Roles in the AI Era",
        authors: "Lai, H.",
        journal: "INContext: Studies in Translation and Interculturalism, 5(1), 65–86",
        year: "2025",
        tags: ["翻译研究", "AI", "后人类主义"],
        link: "https://doi.org/10.54754/incontext.v5i1.113",
      },
    ],
  },
  experience: {
    title: "专业经历",
    items: [
      {
        id: "ex1",
        role: "西班牙语译员（远程工作）",
        company: "四川语言桥信息技术有限公司",
        period: "2025.11 - 至今",
        description: "负责专利及技术文本的中西双向翻译与审校工作。",
      },
      {
        id: "ex2",
        role: "西班牙语教师（远程工作）",
        company: "北京新东方前途出国咨询有限公司",
        period: "2025.11 - 至今",
        description: "负责 A1 至 B2 级别西班牙语直播教学，涵盖小班授课及一对一课程。",
      },
      {
        id: "ex3",
        role: "科研项目合作译员（远程工作）",
        company: "中国科学院战略咨询研究院",
        period: "2022.12 - 2025.07",
        description: "负责翻译和汇编非官方机构及组织设立的科技奖项相关文本资料，涵盖英语和西班牙语版本。",
      },
      {
        id: "ex4",
        role: "西班牙语教师（远程工作）",
        company: "金吉列出国留学咨询服务有限公司",
        period: "2024.02 - 2024.12",
        description: "负责 A1 至 B2 级别西班牙语直播教学，涵盖小班授课及一对一课程。",
      },
      {
        id: "ex5",
        role: "实习译员",
        company: "华电新能源集团有限公司上海分公司",
        period: "2020.01 - 2020.03",
        description: "负责整理文件及翻译公司日常往来邮件。",
      },
    ],
  },
  awards: {
    title: "荣誉 & 奖项",
    items: [
      "硕士学位论文 Matrícula de Honor 荣誉成绩 - 巴塞罗那自治大学 (2023)",
      "翻译学与跨文化研究领域课程 Matrícula de Honor 荣誉成绩 - 巴塞罗那自治大学 (2023)",
      "本科生优秀毕业论文 - 西南科技大学 (2022)",
      "优秀学生干部 - 西南科技大学 (2021)",
    ],
  },
  skills: {
    title: "技能",
    categories: [
      { name: "编程语言", items: ["Python (入门)"] },
      { name: "主要软件技能", items: ["Visual Studio Code (入门)", "Cursor (入门)", "CAT 工具 (掌握)", "Microsoft Office (掌握)", "Zotero (精通)", "Endnote (精通)"] },
      { name: "外语技能", items: ["中文 (母语)", "西班牙语 (DELE C1)", "英语 (欧标 B2)", "加泰罗尼亚语 (欧标 A1)"] },
    ],
  },
  ai: {
    initialMessage: "你好！我是 AI 助手。你可以问我关于赖豪鸿研究、经历或发表论文的任何问题。",
    title: "AI 助手",
    placeholder: "询问关于研究、背景...",
    disclaimer: "AI 生成的内容可能存在误差，请核实重要信息。",
  },
};

export const DATA = {
  en: EN_DATA,
  cn: CN_DATA,
};