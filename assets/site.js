/* HopDisk 사이트 설정. kit.js보다 먼저 불러옴 */
window.SITE = {
  id: 'hopdisk',
  name: 'HopDisk',
  defaultLang: 'en',
  langs: [['en', 'English'], ['ko', '한국어'], ['fr', 'Français'], ['es', 'Español'], ['de', 'Deutsch'], ['ja', '日本語'], ['zh-Hans', '简体中文'], ['zh-Hant', '繁體中文']],
  logo: { light: 'assets/img/icon.webp' },
  nav: [
  {
    "k": "support",
    "href": "support.html",
    "label": {
      "en": "Support",
      "ko": "지원",
      "fr": "Assistance",
      "es": "Soporte",
      "de": "Support",
      "ja": "サポート",
      "zh-Hans": "支持",
      "zh-Hant": "支援"
    }
  },
  {
    "k": "privacy",
    "href": "privacy.html",
    "label": {
      "en": "Privacy",
      "ko": "개인정보 처리방침",
      "fr": "Confidentialité",
      "es": "Privacidad",
      "de": "Datenschutz",
      "ja": "プライバシー",
      "zh-Hans": "隐私",
      "zh-Hant": "隱私權"
    }
  }
],
  cta: {
  "href": "https://apps.apple.com/us/app/hopdisk/id6782226580",
  "label": {
    "en": "App Store",
    "ko": "App Store",
    "fr": "App Store",
    "es": "App Store",
    "de": "App Store",
    "ja": "App Store",
    "zh-Hans": "App Store",
    "zh-Hant": "App Store"
  }
},
  titles: {
  "home": {
    "en": "HopDisk",
    "ko": "HopDisk",
    "fr": "HopDisk",
    "es": "HopDisk",
    "de": "HopDisk",
    "ja": "HopDisk",
    "zh-Hans": "HopDisk",
    "zh-Hant": "HopDisk"
  },
  "support": {
    "en": "HopDisk Support",
    "ko": "HopDisk 지원",
    "ja": "HopDisk サポート",
    "zh-Hans": "HopDisk 支持",
    "zh-Hant": "HopDisk 支援",
    "es": "Soporte de HopDisk",
    "de": "HopDisk Support",
    "fr": "Assistance HopDisk"
  },
  "privacy": {
    "en": "HopDisk · Privacy Policy",
    "ko": "HopDisk · 개인정보 처리방침",
    "fr": "HopDisk · Politique de confidentialité",
    "es": "HopDisk · Política de privacidad",
    "de": "HopDisk · Datenschutzerklärung",
    "ja": "HopDisk · プライバシーポリシー",
    "zh-Hans": "HopDisk · 隐私政策",
    "zh-Hant": "HopDisk · 隱私權政策"
  },
  "notfound": {
    "en": "Page not found | HopDisk",
    "ko": "페이지를 찾을 수 없습니다 | HopDisk",
    "fr": "Page introuvable | HopDisk",
    "es": "Página no encontrada | HopDisk",
    "de": "Seite nicht gefunden | HopDisk",
    "ja": "ページが見つかりません | HopDisk",
    "zh-Hans": "找不到页面 | HopDisk",
    "zh-Hant": "找不到頁面 | HopDisk"
  }
},
  descriptions: {
  "home": {
    "ko": "Mac 저장공간의 실제 사용량을 분석하고 정리할 항목을 안전하게 검토합니다.",
    "en": "Analyze actual Mac storage usage and safely review items you can clean up.",
    "de": "Analysiert die tatsächliche Speichernutzung deines Mac und hilft, aufräumbare Elemente sicher zu prüfen.",
    "es": "Analiza el uso real del almacenamiento del Mac y revisa de forma segura qué elementos puedes limpiar.",
    "fr": "Analyse l’utilisation réelle du stockage de votre Mac et permet d’examiner en toute sécurité les éléments pouvant être nettoyés.",
    "ja": "Macストレージの実際の使用量を分析し、安全に整理できる項目を確認します。",
    "zh-Hans": "分析 Mac 存储空间的实际使用量，并安全检查可清理的项目。",
    "zh-Hant": "分析 Mac 儲存空間的實際使用量，並安全檢查可清理的項目。"
  },
  "support": {
    "en": "Help with storage reports, safe cleanup and folder access.",
    "ko": "저장 공간 표시, 안전한 정리, 폴더 접근에 관한 도움말입니다.",
    "ja": "ストレージ表示、安全なクリーンアップ、フォルダアクセスについてのヘルプです。",
    "zh-Hans": "关于存储显示、安全清理和文件夹访问的帮助。",
    "zh-Hant": "關於儲存空間顯示、安全清理與資料夾存取的說明。",
    "es": "Ayuda sobre el informe de almacenamiento, la limpieza segura y el acceso a carpetas.",
    "de": "Hilfe zu Speicheranzeige, sicherer Bereinigung und Ordnerzugriff.",
    "fr": "Aide sur l’affichage du stockage, le nettoyage sûr et l’accès aux dossiers."
  },
  "privacy": {
    "en": "HopDisk runs locally on your Mac and scans only the folders or volumes you choose.",
    "ko": "HopDisk는 Mac에서 로컬로 실행되며 사용자가 고른 폴더나 볼륨만 스캔합니다.",
    "fr": "HopDisk fonctionne localement sur votre Mac et n’analyse que les dossiers ou volumes que vous choisissez.",
    "es": "HopDisk funciona localmente en tu Mac y solo analiza las carpetas o volúmenes que eliges.",
    "de": "HopDisk läuft lokal auf deinem Mac und scannt nur die Ordner oder Datenträger, die du auswählst.",
    "ja": "HopDisk は Mac 上でローカルに動作し、選んだフォルダやボリュームだけをスキャンします。",
    "zh-Hans": "HopDisk 在你的 Mac 本机运行，只扫描你选择的文件夹或卷宗。",
    "zh-Hant": "HopDisk 在你的 Mac 本機執行，只掃描你選取的資料夾或卷宗。"
  }
},
  foot: {
  "links": [
    {
      "href": "index.html",
      "label": {
        "en": "Home",
        "ko": "홈",
        "fr": "Accueil",
        "es": "Inicio",
        "de": "Startseite",
        "ja": "ホーム",
        "zh-Hans": "首页",
        "zh-Hant": "首頁"
      }
    },
    {
      "href": "support.html",
      "label": {
        "en": "Support",
        "ko": "지원",
        "fr": "Assistance",
        "es": "Soporte",
        "de": "Support",
        "ja": "サポート",
        "zh-Hans": "支持",
        "zh-Hant": "支援"
      }
    },
    {
      "href": "privacy.html",
      "label": {
        "en": "Privacy Policy",
        "ko": "개인정보 처리방침",
        "fr": "Politique de confidentialité",
        "es": "Política de privacidad",
        "de": "Datenschutzerklärung",
        "ja": "プライバシーポリシー",
        "zh-Hans": "隐私政策",
        "zh-Hant": "隱私權政策"
      }
    },
    {
      "href": "https://github.com/Facta-Leopard/HopDisk/issues",
      "label": {
        "en": "Contact",
        "ko": "문의",
        "fr": "Contact",
        "es": "Contacto",
        "de": "Kontakt",
        "ja": "お問い合わせ",
        "zh-Hans": "联系",
        "zh-Hant": "聯絡"
      }
    },
    {
      "href": "https://github.com/Facta-Leopard/HopDisk",
      "label": {
        "en": "GitHub",
        "ko": "GitHub",
        "fr": "GitHub",
        "es": "GitHub",
        "de": "GitHub",
        "ja": "GitHub",
        "zh-Hans": "GitHub",
        "zh-Hant": "GitHub"
      }
    }
  ],
  "notes": [
    {
      "en": "Apple, the Apple logo, Mac, macOS and App Store are trademarks of Apple Inc., registered in the U.S. and other countries.",
      "ko": "Apple, Apple 로고, Mac, macOS, App Store는 미국 및 기타 국가에 등록된 Apple Inc.의 상표입니다.",
      "fr": "Apple, le logo Apple, Mac, macOS et App Store sont des marques d’Apple Inc., déposées aux États-Unis et dans d’autres pays.",
      "es": "Apple, el logotipo de Apple, Mac, macOS y App Store son marcas comerciales de Apple Inc., registradas en EE. UU. y en otros países.",
      "de": "Apple, das Apple Logo, Mac, macOS und App Store sind Marken der Apple Inc., die in den USA und weiteren Ländern eingetragen sind.",
      "ja": "Apple、Appleロゴ、Mac、macOS、App Storeは、米国その他の国で登録されたApple Inc.の商標です。",
      "zh-Hans": "Apple、Apple 标志、Mac、macOS 和 App Store 是 Apple Inc. 在美国和其他国家/地区注册的商标。",
      "zh-Hant": "Apple、Apple 標誌、Mac、macOS 與 App Store 是 Apple Inc. 在美國及其他國家/地區註冊的商標。"
    }
  ],
  "copy": "© 2026 Facta-Leopard"
}
};
