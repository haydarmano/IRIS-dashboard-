// IRIS category taxonomy - bilingual EN/AR
export const CATEGORIES = {
  'Patient Safety': {
    ar: 'سلامة المريض',
    color: '#3b82f6',
    icon: '🏥',
    subcategories: {
      'Allergy to blood or blood components': { ar: 'حساسية للدم أو مكونات الدم' },
      'Exposure to radiation': { ar: 'التعرض للإشعاع' },
      'Patient or LTCU resident slip/fall': { ar: 'سقوط المريض أو مقيم الرعاية طويلة الأمد' },
      'Patient Identification error': { ar: 'خطأ في تعريف المريض' },
      'Patient or LTCU resident absconding': { ar: 'هروب المريض أو مقيم الرعاية طويلة الأمد' },
      'Patient transportation': { ar: 'نقل المريض' },
      'Patient or LTCU resident abuse': { ar: 'إساءة للمريض أو مقيم الرعاية طويلة الأمد' },
      'Patient education': { ar: 'تثقيف المريض' },
      'Patient admission/transfer/discharge cycle': { ar: 'دورة قبول/نقل/خروج المريض' },
      'Physical harm': { ar: 'الضرر الجسدي' },
      'Elderly Abuse': { ar: 'إساءة لكبار السن' },
      'Patient Abuse': { ar: 'إساءة للمريض' },
      'Suicide risk': { ar: 'خطر الانتحار' },
      'Pain Management': { ar: 'إدارة الألم' },
      'Pressure ulcer': { ar: 'قرحة الضغط' },
      'Infection risk': {
        ar: 'خطر العدوى',
        subcategories: {
          'Outbreak': { ar: 'تفشي وبائي' },
          'Pandemic': { ar: 'جائحة' },
          'Surgical site infection': { ar: 'عدوى موقع الجراحة' },
          'Phlebitis, CLABSI, IV line, umbilical line, Kimal, lymphangitis': { ar: 'التهاب الوريد، عدوى مجرى الدم المرتبطة بالقسطرة المركزية' },
          'Not applying infection control policies': { ar: 'عدم تطبيق سياسات مكافحة العدوى' },
          'Catheter associated urinary tract infections (CAUTI)': { ar: 'عدوى المسالك البولية المرتبطة بالقسطرة (CAUTI)' },
          'Ventilator Associated Pneumonia (VAP)': { ar: 'الالتهاب الرئوي المرتبط بالتهوية الميكانيكية (VAP)' },
        },
      },
    },
  },
  'Occupational and Employee Safety': {
    ar: 'السلامة المهنية وسلامة الموظفين',
    color: '#f59e0b',
    icon: '👷',
    subcategories: {
      'Employee slip/fall': { ar: 'انزلاق/سقوط الموظف' },
      'Needle Prick': { ar: 'وخز الإبرة' },
      'Noncompliance with personal protective equipment (PPE)': { ar: 'عدم الالتزام بمعدات الحماية الشخصية' },
      'Injury with sharp object': { ar: 'إصابة بجسم حاد' },
      'Exposure to blood/body fluids': { ar: 'التعرض للدم/سوائل الجسم' },
      'Exposure to radiation': { ar: 'التعرض للإشعاع' },
      'Exposure to poisonous gas': { ar: 'التعرض للغاز السام' },
      'Burn': { ar: 'حرق' },
      'Exposure to chemical substances': { ar: 'التعرض للمواد الكيميائية' },
      'Electrical shock': { ar: 'صدمة كهربائية' },
      'Physical harm/wound': { ar: 'أذى جسدي/جرح' },
      'Workplace aggression': {
        ar: 'العدوان في مكان العمل',
        subcategories: {
          'Bullying': { ar: 'التنمر' },
          'Physical aggression': { ar: 'العدوان الجسدي' },
          'Racist Harassment': { ar: 'التحرش العنصري' },
          'Sexual Harassment': { ar: 'التحرش الجنسي' },
          'Verbal Abuse': { ar: 'الإساءة اللفظية' },
          'Psychological Abuse': { ar: 'الإساءة النفسية' },
        },
      },
    },
  },
  'Quality of Provided Care': {
    ar: 'جودة الرعاية المقدمة',
    color: '#10b981',
    icon: '⚕️',
    subcategories: {
      'Communication issue': { ar: 'مشكلة في التواصل' },
      'Delay in patient care': { ar: 'تأخر في رعاية المريض' },
      'Wrong procedure': { ar: 'إجراء خاطئ' },
      'Medical Prescription': { ar: 'الوصفة الطبية' },
      'Wrong diagnosis': { ar: 'تشخيص خاطئ' },
      'Wrong site surgery': { ar: 'جراحة في موقع خاطئ' },
      'Blood transfusion error': { ar: 'خطأ في نقل الدم' },
      'Blood samples error': { ar: 'خطأ في عينات الدم' },
      'Handover problem': { ar: 'مشكلة في التسليم' },
      'Observation/Follow-up mistake': { ar: 'خطأ في الملاحظة/المتابعة' },
      'Readmission to OR, ER, ICU': { ar: 'إعادة القبول في غرفة العمليات، طوارئ، العناية المركزة' },
      'Pre-op preparation error': { ar: 'خطأ في الإعداد قبل العملية' },
      'Wrong preparation for medical imaging procedures': { ar: 'إعداد خاطئ لإجراءات التصوير الطبي' },
      'Pain Management': { ar: 'إدارة الألم' },
    },
  },
  'Medication Error': {
    ar: 'خطأ في الدواء',
    color: '#ef4444',
    icon: '💊',
    subcategories: {
      'Receiving medication': { ar: 'استلام الدواء' },
      'Medical Prescription': {
        ar: 'الوصفة الطبية',
        subcategories: {
          'Wrong dose/ wrong medication': { ar: 'جرعة خاطئة/دواء خاطئ' },
          'Order not clear': { ar: 'طلب غير واضح' },
          'Verbal order not clear': { ar: 'أمر شفهي غير واضح' },
          'Ordered but not approved': { ar: 'مطلوب لكن غير معتمد' },
          'Contraindicated drug order': { ar: 'طلب دواء بموانع استعمال' },
          'Duplicated order': { ar: 'طلب مكرر' },
          'Inappropriate prescription duration': { ar: 'مدة وصفة غير مناسبة' },
          'No indication apparent': { ar: 'لا يوجد مؤشر واضح' },
        },
      },
      'Dispensing and preparation': {
        ar: 'الصرف والتحضير',
        subcategories: {
          'Delay in sending medication from pharmacy': { ar: 'تأخر في إرسال الدواء من الصيدلية' },
          'Preparation of wrong dose': { ar: 'تحضير جرعة خاطئة' },
          'LASA medication': { ar: 'دواء LASA (متشابه في المظهر والاسم)' },
        },
      },
      'Administration': {
        ar: 'الإعطاء',
        subcategories: {
          'Not applying medication protocol': { ar: 'عدم تطبيق بروتوكول الدواء' },
          'Delay in administering medication/Medication not given': { ar: 'تأخر في إعطاء الدواء/عدم إعطاء الدواء' },
          'Wrong medication': { ar: 'دواء خاطئ' },
          'Wrong patient': { ar: 'مريض خاطئ' },
          'Wrong dose': { ar: 'جرعة خاطئة' },
        },
      },
      'Allergy': { ar: 'حساسية' },
      'Documentation': { ar: 'التوثيق' },
      'Labeling': { ar: 'الوسم/التسمية' },
      'Financial risk: Billing of medication and medical supplies': { ar: 'مخاطر مالية: فوترة الدواء والمستلزمات الطبية' },
      'Loss/Damage of medications': { ar: 'فقدان/تلف الأدوية' },
      'Problem in products and services provided: Shortage/Non availability of medication': { ar: 'مشكلة في المنتجات والخدمات: نقص/عدم توافر الدواء' },
      'Stock related issue': { ar: 'مشكلة متعلقة بالمخزون' },
      'Stock Return Issue': { ar: 'مشكلة إعادة المخزون' },
    },
  },
  'General Safety': {
    ar: 'السلامة العامة',
    color: '#8b5cf6',
    icon: '🛡️',
    subcategories: {
      'Risk of fire': { ar: 'خطر الحريق' },
      'Occurred fire': { ar: 'حريق وقع' },
      'Signs': { ar: 'اللافتات' },
      'Confidentiality issue': { ar: 'مشكلة السرية' },
      'Financial risk': { ar: 'مخاطر مالية' },
      'Hospital assets disrepair': { ar: 'تلف أصول المستشفى' },
      'Non-conformity of supplies': { ar: 'عدم مطابقة المستلزمات' },
      'Loss of personal belongings': { ar: 'فقدان الممتلكات الشخصية' },
      'Pest and rodent control issues': { ar: 'مشاكل مكافحة الآفات والقوارض' },
      'Problem in buildings and maintenance': { ar: 'مشكلة في المباني والصيانة' },
      'Problem related to equipment': {
        ar: 'مشكلة متعلقة بالمعدات',
        subcategories: {
          'Equipment failure': { ar: 'عطل المعدات' },
          'Equipment maintenance': { ar: 'صيانة المعدات' },
          'Poor/old equipment': { ar: 'معدات رديئة/قديمة' },
        },
      },
      'Problem in products and services provided': {
        ar: 'مشكلة في المنتجات والخدمات',
        subcategories: {
          'Shortage of supplies': { ar: 'نقص المستلزمات' },
          'Prosthesis': { ar: 'الأطراف الاصطناعية' },
        },
      },
      'Problem related to security': { ar: 'مشكلة متعلقة بالأمن' },
      'Hygiene of public places': { ar: 'نظافة الأماكن العامة' },
      'Food hygiene': { ar: 'نظافة الغذاء' },
      'Waste segregation': { ar: 'فرز النفايات' },
      'Visitor slip/fall': { ar: 'انزلاق/سقوط الزائر' },
      'Outsourcing companies': { ar: 'شركات الاستعانة بمصادر خارجية' },
    },
  },
  'Data and Record Management': {
    ar: 'إدارة البيانات والسجلات',
    color: '#06b6d4',
    icon: '📋',
    subcategories: {
      'Consent form signed by patient': { ar: 'نموذج الموافقة موقع من المريض' },
      'Consent form not signed by physician/anesthesiologist': { ar: 'نموذج الموافقة غير موقع من الطبيب/أخصائي التخدير' },
      'MIS problems': {
        ar: 'مشاكل نظام المعلومات الإدارية',
        subcategories: {
          'Malfunction of IT equipment/network': { ar: 'خلل في معدات تكنولوجيا المعلومات/الشبكة' },
          'Data Management': { ar: 'إدارة البيانات' },
          'Dysfunction in IT systems/programs': { ar: 'خلل في أنظمة/برامج تكنولوجيا المعلومات' },
          'Security breach of IT programs': { ar: 'اختراق أمني في برامج تكنولوجيا المعلومات' },
        },
      },
      'Documentation in patient\'s file': {
        ar: 'التوثيق في ملف المريض',
        subcategories: {
          'Lack of proper documentation': { ar: 'عدم وجود توثيق سليم' },
          'Loss of medical file/documents in file': { ar: 'فقدان الملف الطبي/المستندات في الملف' },
          'Different results': { ar: 'نتائج مختلفة' },
          'Uncompleted documents': { ar: 'مستندات غير مكتملة' },
        },
      },
      'Problem in documents and records': {
        ar: 'مشكلة في المستندات والسجلات',
        subcategories: {
          'Damage of documents': { ar: 'تلف المستندات' },
          'Use of non-conforming record': { ar: 'استخدام سجل غير مطابق' },
        },
      },
      'SINA system breakdown': { ar: 'انهيار نظام SINA' },
    },
  },
};

export const EVENT_TYPES = ['Adverse Event', 'Near Miss', 'Risk'];
export const RISK_GRADES = ['Low (1-3)', 'Moderate (4-6)', 'High (7-9)', 'Extreme (10-25)'];
export const RISK_GRADE_COLORS = {
  'Low (1-3)': '#22c55e',
  'Moderate (4-6)': '#f59e0b',
  'High (7-9)': '#f97316',
  'Extreme (10-25)': '#ef4444',
};

export function getRiskGradeLabel(score) {
  if (score <= 3) return 'Low (1-3)';
  if (score <= 6) return 'Moderate (4-6)';
  if (score <= 9) return 'High (7-9)';
  return 'Extreme (10-25)';
}

export function getCategoryColor(category) {
  return CATEGORIES[category]?.color || '#94a3b8';
}

export const QUARTER_MONTHS = {
  Q1: [1, 2, 3],
  Q2: [4, 5, 6],
  Q3: [7, 8, 9],
  Q4: [10, 11, 12],
};

export const MONTH_NAMES = [
  '', 'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];
