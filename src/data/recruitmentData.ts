export type Language = 'en' | 'ar';

export type StrengthIconKey =
  | 'shield'
  | 'heartHandshake'
  | 'messageSquare'
  | 'clipboardCheck'
  | 'users'
  | 'scale'
  | 'eye'
  | 'award';

export interface StrengthItem {
  number: string;
  title: string;
  description: string;
  icon: StrengthIconKey;
}

export interface RecruitmentLocaleContent {
  entryGate: {
    department: string;
    applicant: string;
    clickToView: string;
  };
  brand: {
    organization: string;
    department: string;
    sealCaption: string;
  };
  nav: {
    fileLabel: string;
    classification: string;
    english: string;
    arabic: string;
    myStrengths: string;
    personnel: string;
    close: string;
  };
  hero: {
    kicker: string;
    firstName: string;
    lastName: string;
    subtitleOrg: string;
    subtitleRole: string;
    ageLabel: string;
    ageValue: string;
    nationLabel: string;
    nationValue: string;
    tribeLabel: string;
    tribeValue: string;
    summary: string;
    openCvButton: string;
    clickCharacterPrompt: string;
    characterAlt: string;
    officerBadgeCaption: string;
  };
  cv: {
    title: string;
    subtitle: string;
    organization: string;
    section01Title: string;
    section02Title: string;
    section03Title: string;
    section04Title: string;
    section05Title: string;
    section06Title: string;
    personalDetails: {
      fullNameLabel: string;
      fullNameValue: string;
      ageLabel: string;
      ageValue: string;
      nationLabel: string;
      nationValue: string;
      tribeLabel: string;
      tribeValue: string;
      organizationLabel: string;
      organizationValue: string;
      positionLabel: string;
      positionValue: string;
    };
    profileParagraphs: string[];
    experience: {
      statusLabel: string;
      statusValue: string;
      description: string;
    };
    statementParagraphs: string[];
    statementMeta: {
      applicantLabel: string;
      applicantValue: string;
      applyingForLabel: string;
      applyingForValue: string;
    };
    declaration: {
      statement: string;
      signatureName: string;
      signatureLabel: string;
      sealLabel: string;
    };
  };
  strengths: {
    modalTitle: string;
    modalSubtitle: string;
    items: StrengthItem[];
  };
  personnel: {
    modalTitle: string;
    modalSubtitle: string;
    fields: {
      nameLabel: string;
      nameValue: string;
      organizationLabel: string;
      organizationValue: string;
      departmentLabel: string;
      departmentValue: string;
      applicationLabel: string;
      applicationValue: string;
      statusLabel: string;
      statusValue: string;
    };
    disclaimer: string;
  };
  footer: {
    organization: string;
    department: string;
    portal: string;
  };
}

export const RECRUITMENT_CONTENT: Record<Language, RecruitmentLocaleContent> = {
  en: {
    entryGate: {
      department: 'LOS SANTOS POLICE DEPARTMENT',
      applicant: 'LUKA LAMAR — RECRUITMENT FILE',
      clickToView: 'CLICK TO VIEW',
    },
    brand: {
      organization: 'LOS SANTOS',
      department: 'POLICE DEPARTMENT',
      sealCaption: 'LOS SANTOS POLICE SEAL',
    },
    nav: {
      fileLabel: 'PERSONNEL RECRUITMENT FILE',
      classification: 'CLASSIFIED APPLICATION',
      english: 'ENGLISH',
      arabic: 'العربية',
      myStrengths: 'MY STRENGTHS',
      personnel: 'PERSONNEL',
      close: 'CLOSE',
    },
    hero: {
      kicker: 'POLICE APPLICANT',
      firstName: 'LUKA',
      lastName: 'LAMAR',
      subtitleOrg: 'LOS SANTOS POLICE DEPARTMENT',
      subtitleRole: 'POLICE OFFICER APPLICATION',
      ageLabel: 'AGE',
      ageValue: '24 YEARS',
      nationLabel: 'NATION',
      nationValue: 'AMERICAN SAMOA',
      tribeLabel: 'TRIBE',
      tribeValue: "ANOA'LFA",
      summary:
        'Applying for appointment as a Police Officer within the Los Santos Police Department, committed to public service, professionalism, discipline and the responsibility of protecting the community.',
      openCvButton: 'OPEN CURRICULUM VITAE',
      clickCharacterPrompt: 'CLICK TO VIEW OFFICER APPLICATION',
      characterAlt: 'Luka Lamar in Los Santos Police Department Detective attire',
      officerBadgeCaption: 'LUKA LAMAR — POLICE OFFICER APPLICANT',
    },
    cv: {
      title: 'CURRICULUM VITAE',
      subtitle: 'POLICE OFFICER RECRUITMENT APPLICATION',
      organization: 'LOS SANTOS POLICE DEPARTMENT',
      section01Title: 'PERSONAL DETAILS',
      section02Title: 'PROFESSIONAL PROFILE',
      section03Title: 'PROFESSIONAL EXPERIENCE',
      section04Title: 'CORE STRENGTHS',
      section05Title: 'APPLICATION STATEMENT',
      section06Title: 'APPLICANT DECLARATION',
      personalDetails: {
        fullNameLabel: 'FULL NAME',
        fullNameValue: 'Luka Lamar',
        ageLabel: 'AGE',
        ageValue: '24 Years',
        nationLabel: 'NATION',
        nationValue: 'American Samoa',
        tribeLabel: 'TRIBE',
        tribeValue: "Anoa'Lfa",
        organizationLabel: 'ORGANIZATION',
        organizationValue: 'Los Santos Police Department',
        positionLabel: 'POSITION APPLIED FOR',
        positionValue: 'Los Santos Police Department Officer',
      },
      profileParagraphs: [
        'A disciplined and dedicated applicant seeking an opportunity to serve within the Los Santos Police Department. Committed to maintaining public safety, respecting the law, protecting the community and upholding professional standards.',
        'Dedicated to teamwork, responsibility, integrity, communication and maintaining a professional attitude in challenging situations.',
      ],
      experience: {
        statusLabel: 'APPLICANT STATUS',
        statusValue: 'Police Department Applicant',
        description:
          'Currently applying for a position within the Los Santos Police Department. Previous law-enforcement service has not been provided.',
      },
      statementParagraphs: [
        'I am seeking the opportunity to join the Los Santos Police Department as a Police Officer.',
        'I am committed to demonstrating discipline, integrity, professionalism and dedication to public service.',
        'I understand the importance of teamwork, responsibility, communication and respecting the law. I aim to contribute positively to the department and the community it serves.',
      ],
      statementMeta: {
        applicantLabel: 'APPLICANT',
        applicantValue: 'LUKA LAMAR',
        applyingForLabel: 'APPLYING FOR',
        applyingForValue: 'LOS SANTOS POLICE DEPARTMENT OFFICER',
      },
      declaration: {
        statement:
          'I confirm that the information presented in this recruitment application reflects the personal details and information provided by the applicant.',
        signatureName: 'Luka Lamar',
        signatureLabel: 'APPLICANT SIGNATURE',
        sealLabel: 'LOS SANTOS POLICE BADGE',
      },
    },
    strengths: {
      modalTitle: 'MY STRENGTHS',
      modalSubtitle: 'CORE COMPETENCIES & POLICING QUALITIES',
      items: [
        {
          number: '01',
          title: 'LAW ENFORCEMENT',
          description:
            'Understanding the responsibilities and professional standards associated with police service.',
          icon: 'shield',
        },
        {
          number: '02',
          title: 'PUBLIC SAFETY',
          description:
            'Commitment to protecting the public and maintaining a safe community.',
          icon: 'heartHandshake',
        },
        {
          number: '03',
          title: 'COMMUNICATION',
          description:
            'Maintaining clear and professional communication with colleagues and civilians.',
          icon: 'messageSquare',
        },
        {
          number: '04',
          title: 'DISCIPLINE',
          description:
            'Following department procedures, maintaining professionalism and respecting authority.',
          icon: 'clipboardCheck',
        },
        {
          number: '05',
          title: 'TEAMWORK',
          description:
            'Working effectively with fellow officers to achieve shared objectives.',
          icon: 'users',
        },
        {
          number: '06',
          title: 'DECISION-MAKING',
          description:
            'Using sound judgment and maintaining composure in challenging situations.',
          icon: 'scale',
        },
        {
          number: '07',
          title: 'OBSERVATION',
          description:
            'Paying attention to details and maintaining awareness of surroundings.',
          icon: 'eye',
        },
        {
          number: '08',
          title: 'INTEGRITY',
          description:
            'Demonstrating honesty, accountability and respect for professional responsibilities.',
          icon: 'award',
        },
      ],
    },
    personnel: {
      modalTitle: 'PERSONNEL',
      modalSubtitle: 'APPLICANT RECORD SUMMARY',
      fields: {
        nameLabel: 'NAME',
        nameValue: 'Luka Lamar',
        organizationLabel: 'ORGANIZATION',
        organizationValue: 'Los Santos Police Department',
        departmentLabel: 'DEPARTMENT',
        departmentValue: 'Police Department',
        applicationLabel: 'APPLICATION',
        applicationValue: 'Los Santos Police Department Officer',
        statusLabel: 'STATUS',
        statusValue: 'Recruitment Applicant — Application Submitted',
      },
      disclaimer:
        'This file represents an active recruitment application under review. It does not constitute official appointment or employment.',
    },
    footer: {
      organization: 'LOS SANTOS',
      department: 'POLICE DEPARTMENT',
      portal: 'PERSONNEL RECRUITMENT PORTAL',
    },
  },
  ar: {
    entryGate: {
      department: 'شرطة لوس سانتوس',
      applicant: 'لوكا لامار — ملف التوظيف',
      clickToView: 'اضغط للعرض',
    },
    brand: {
      organization: 'لوس سانتوس',
      department: 'شرطة لوس سانتوس',
      sealCaption: 'ختم شرطة لوس سانتوس',
    },
    nav: {
      fileLabel: 'ملف التوظيف',
      classification: 'طلب توظيف سري',
      english: 'ENGLISH',
      arabic: 'العربية',
      myStrengths: 'نقاط قوتي',
      personnel: 'الأفراد',
      close: 'إغلاق',
    },
    hero: {
      kicker: 'مقدم طلب الالتحاق بالشرطة',
      firstName: 'لوكا',
      lastName: 'لامار',
      subtitleOrg: 'شرطة لوس سانتوس',
      subtitleRole: 'طلب التعيين كضابط شرطة لوس سانتوس',
      ageLabel: 'العمر',
      ageValue: '24 عاماً',
      nationLabel: 'الدولة',
      nationValue: 'ساموا الأمريكية',
      tribeLabel: 'القبيلة',
      tribeValue: "أنوا لفا (Anoa'Lfa)",
      summary:
        'أتقدم بطلب التعيين بصفة ضابط شرطة في شرطة لوس سانتوس، ملتزماً بخدمة المجتمع والاحترافية والانضباط وتحمل مسؤولية حماية الأمن العام.',
      openCvButton: 'عرض السيرة الذاتية',
      clickCharacterPrompt: 'اضغط لعرض ملف مقدم الطلب',
      characterAlt: 'لوكا لامار بزي محقق شرطة لوس سانتوس',
      officerBadgeCaption: 'لوكا لامار — مقدم طلب ضابط شرطة',
    },
    cv: {
      title: 'السيرة الذاتية',
      subtitle: 'طلب الالتحاق بالشرطة',
      organization: 'شرطة لوس سانتوس',
      section01Title: 'البيانات الشخصية',
      section02Title: 'الملف المهني',
      section03Title: 'الخبرات المهنية',
      section04Title: 'نقاط القوة الأساسية',
      section05Title: 'بيان التقديم',
      section06Title: 'إقرار مقدم الطلب',
      personalDetails: {
        fullNameLabel: 'الاسم الكامل',
        fullNameValue: 'لوكا لامار',
        ageLabel: 'العمر',
        ageValue: '24 عاماً',
        nationLabel: 'الدولة',
        nationValue: 'ساموا الأمريكية',
        tribeLabel: 'القبيلة',
        tribeValue: "أنوا لفا (Anoa'Lfa)",
        organizationLabel: 'الجهة',
        organizationValue: 'شرطة لوس سانتوس',
        positionLabel: 'الوظيفة المطلوبة',
        positionValue: 'ضابط شرطة — لوس سانتوس',
      },
      profileParagraphs: [
        'متقدم منضبط وملتزم يسعى للحصول على فرصة للخدمة ضمن صفوف شرطة لوس سانتوس. ملتزم بالحفاظ على السلامة العامة، واحترام القانون، وحماية المجتمع، والالتزام بالمعايير المهنية.',
        'متفانٍ في العمل الجماعي، وتحمل المسؤولية، والنزاهة، والتواصل الفعال، والحفاظ على السلوك المهني في المواقف الصعبة.',
      ],
      experience: {
        statusLabel: 'حالة المتقدم',
        statusValue: 'متقدم للالتحاق بشرطة لوس سانتوس',
        description:
          'يتقدم حالياً لشغل منصب ضابط شرطة في شرطة لوس سانتوس. لم يتم تقديم سجل خدمة شرطية أو أمنية سابق.',
      },
      statementParagraphs: [
        'أسعى للحصول على فرصة الانضمام إلى شرطة لوس سانتوس بصفة ضابط شرطة.',
        'ألتزم بإظهار الانضباط والنزاهة والاحترافية والتفاني التام في خدمة المجتمع والعمل الشرطي.',
        'أدرك تماماً أهمية العمل الجماعي وتحمل المسؤولية والتواصل الفعال واحترام القانون، وأهدف إلى الإسهام بشكل إيجابي في خدمة القسم والمجتمع.',
      ],
      statementMeta: {
        applicantLabel: 'مقدم الطلب',
        applicantValue: 'لوكا لامار',
        applyingForLabel: 'الوظيفة المطلوبة',
        applyingForValue: 'ضابط شرطة — لوس سانتوس',
      },
      declaration: {
        statement:
          'أقرّ بموجب هذا أن المعلومات الواردة في طلب الالتحاق هذا تعكس البيانات والتفاصيل الشخصية المقدمة من مقدم الطلب.',
        signatureName: 'لوكا لامار',
        signatureLabel: 'توقيع مقدم الطلب',
        sealLabel: 'شارة شرطة لوس سانتوس',
      },
    },
    strengths: {
      modalTitle: 'نقاط قوتي',
      modalSubtitle: 'الكفاءات الأساسية والقدرات المهنية',
      items: [
        {
          number: '01',
          title: 'إنفاذ القانون',
          description:
            'فهم المسؤوليات والمعايير المهنية المرتبطة بالخدمة الشرطية وتطبيق القانون.',
          icon: 'shield',
        },
        {
          number: '02',
          title: 'السلامة العامة',
          description:
            'الالتزام بحماية الجمهور والحفاظ على أمن وسلامة المجتمع.',
          icon: 'heartHandshake',
        },
        {
          number: '03',
          title: 'التواصل الفعال',
          description:
            'الحفاظ على التواصل الواضح والمهني مع الزملاء وأفراد المجتمع.',
          icon: 'messageSquare',
        },
        {
          number: '04',
          title: 'الانضباط',
          description:
            'اتباع إجراءات القسم والحفاظ على الاحترافية واحترام التسلسل القيادي.',
          icon: 'clipboardCheck',
        },
        {
          number: '05',
          title: 'العمل الجماعي',
          description:
            'العمل بفاعلية وتعاون مع الضباط لتحقيق الأهداف المشتركة.',
          icon: 'users',
        },
        {
          number: '06',
          title: 'اتخاذ القرار',
          description:
            'استخدام التقدير السليم والحفاظ على الهدوء والثبات في المواقف الصعبة.',
          icon: 'scale',
        },
        {
          number: '07',
          title: 'قوة الملاحظة',
          description:
            'الانتباه الدقيق للتفاصيل والوعي الكامل بالظروف والمواقف المحيطة.',
          icon: 'eye',
        },
        {
          number: '08',
          title: 'النزاهة',
          description:
            'إظهار الصدق والمساءلة واحترام المسؤوليات المهنية في جميع الأوقات.',
          icon: 'award',
        },
      ],
    },
    personnel: {
      modalTitle: 'الأفراد',
      modalSubtitle: 'ملخص سجل مقدم الطلب',
      fields: {
        nameLabel: 'الاسم',
        nameValue: 'لوكا لامار',
        organizationLabel: 'الجهة',
        organizationValue: 'شرطة لوس سانتوس',
        departmentLabel: 'القسم',
        departmentValue: 'إدارة الشرطة',
        applicationLabel: 'الطلب',
        applicationValue: 'ضابط شرطة لوس سانتوس',
        statusLabel: 'الحالة',
        statusValue: 'متقدم للتوظيف — تم تقديم الطلب',
      },
      disclaimer:
        'يمثل هذا الملف طلب توظيف نشط قيد المراجعة، ولا يُعد تعييناً رسمياً أو توظيفاً فعلياً.',
    },
    footer: {
      organization: 'لوس سانتوس',
      department: 'شرطة لوس سانتوس',
      portal: 'بوابة توظيف الأفراد',
    },
  },
};
