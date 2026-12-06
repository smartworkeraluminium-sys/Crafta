/* =========================================================
   Crafta (v1) — Canva-Style Graphic Design Web App
   Fabric.js 5.3.1 + jsPDF 2.5.1 | EN / বাংলা / हिन्दी
   ========================================================= */

(function () {
  'use strict';

  /* ---------- 1. 3-Language Dictionary (EN / BN / HI) ---------- */
  const I18N = {
    en: {
      undo: 'Undo',
      redo: 'Redo',
      myDesigns: 'My Designs',
      export: 'Export',
      templates: 'Templates',
      text: 'Text',
      photos: 'Photos',
      elements: 'Elements',
      background: 'Background',
      layers: 'Layers',
      templatesHint: 'Tap any starter template to load fully editable layers.',
      addHeading: 'Add Heading',
      addSubheading: 'Add Subheading',
      addBody: 'Add Body Text',
      textStyling: 'Text Styling',
      fontFamily: 'Font Family',
      fontSize: 'Size',
      color: 'Color',
      stroke: 'Stroke',
      letterSpacing: 'Letter Spacing',
      lineSpacing: 'Line Spacing',
      outlineColor: 'Outline',
      outlineWidth: 'Outline Width',
      dropShadow: 'Drop Shadow',
      shadowColor: 'Shadow',
      shadowBlur: 'Blur',
      uploadPhoto: 'Upload Photo',
      photoAdjustments: 'Photo Adjustments',
      brightness: 'Brightness',
      contrast: 'Contrast',
      saturation: 'Saturation',
      opacity: 'Opacity',
      grayscale: 'Grayscale',
      sepia: 'Sepia',
      flipH: 'Flip H',
      flipV: 'Flip V',
      roundedMask: 'Rounded Corners',
      borderColor: 'Border',
      borderWidth: 'Border Width',
      resetFilters: 'Reset Photo',
      fillColor: 'Fill Color',
      strokeColor: 'Stroke Color',
      shapes: 'Shapes',
      stickersIcons: 'SVG Icons',
      solidColor: 'Solid Color',
      gradients: 'Curated Gradients',
      bgImage: 'Background Image',
      uploadBgImage: 'Upload Background Image',
      removeBgImage: 'Remove Background Image',
      layersHint: 'Manage order, lock, visibility, or remove objects.',
      bringForward: 'Bring Forward',
      sendBackward: 'Send Backward',
      bringToFront: 'Bring to Front',
      sendToBack: 'Send to Back',
      duplicate: 'Duplicate',
      lock: 'Lock / Unlock',
      delete: 'Delete',
      addPage: '+ Add Page',
      pageLabel: 'Page',
      fit: 'Fit',
      canvasSize: 'Canvas Size',
      customSize: 'Custom Size (px)',
      width: 'Width',
      height: 'Height',
      apply: 'Apply',
      projectNamePlaceholder: 'Enter project name...',
      saveProject: 'Save Project',
      open: 'Open',
      noSavedProjects: 'No saved projects yet. Save your current design above.',
      exportDesign: 'Export Design',
      exportHint: 'Download your current page in crisp HD or export all pages as a single PDF.',
      downloadPng: 'HD PNG (2×)',
      downloadPngSub: 'Active page • Crisp high resolution',
      downloadJpg: 'HD JPG (2×)',
      downloadJpgSub: 'Active page • Lightweight for sharing',
      downloadPdf: 'Multi-Page PDF',
      downloadPdfSub: 'All pages combined • Print ready',
      noLayers: 'No layers on this page yet.',
      pagesWord: 'pages',
      // Presets
      presetInsta: 'Instagram / Facebook Post',
      presetYoutube: 'YouTube Thumbnail',
      presetStatus: 'WhatsApp Status / Reels',
      presetCard: 'Visiting / Business Card',
      presetPoster: 'Poster / Flyer / CV (A4)',
      presetLogo: 'Business Logo',
      presetSlide: 'Presentation Slide',
      // Templates
      tplOfferPoster: 'Shop Offer Poster',
      tplYtThumb: 'YouTube Thumbnail',
      tplVisitCard: 'Business Visiting Card',
      tplMinLogo: 'Minimal Business Logo',
      tplWedding: 'Wedding Invitation',
      tplInstaSale: 'Instagram Sale Post',
      tplSlide: 'Presentation Title Slide',
      tplResume: 'Simple CV / Resume',
      // Shapes & Icons
      shRect: 'Rectangle',
      shRound: 'Rounded',
      shCircle: 'Circle',
      shTriangle: 'Triangle',
      shStar: 'Star',
      shArrow: 'Arrow',
      shLine: 'Line',
      shBadge: 'Offer Badge',
      icPhone: 'Phone',
      icWhatsapp: 'WhatsApp',
      icLocation: 'Location',
      icCrown: 'Crown',
      icHeart: 'Heart',
      icCheck: 'Checkmark',
      icSparkle: 'Sparkle',
      // Toasts
      toastSaved: 'Project saved to My Designs',
      toastLoaded: 'Project loaded',
      toastDeleted: 'Deleted',
      toastLastPage: 'Cannot delete the only page',
      toastExportingPdf: 'Generating Multi-Page PDF...',
      toastExportDone: 'Export complete!',
      toastStorageFull: 'Storage limit reached. Delete old projects to save.',
      toastInvalidSize: 'Enter width and height between 200 and 4000 px',
      toastSelectPhoto: 'Select a photo on canvas first'
    },
    bn: {
      undo: 'আনডু',
      redo: 'রিডু',
      myDesigns: 'আমার ডিজাইন',
      export: 'এক্সপোর্ট',
      templates: 'টেমপ্লেট',
      text: 'টেক্সট',
      photos: 'ছবি',
      elements: 'এলিমেন্ট',
      background: 'ব্যাকগ্রাউন্ড',
      layers: 'লেয়ার',
      templatesHint: 'সম্পূর্ণ এডিটেবল টেমপ্লেট লোড করতে যেকোনো কার্ডে ট্যাপ করুন।',
      addHeading: 'হেডিং যোগ করুন',
      addSubheading: 'সাব-হেডিং যোগ করুন',
      addBody: 'সাধারণ টেক্সট যোগ করুন',
      textStyling: 'টেক্সট স্টাইলিং',
      fontFamily: 'ফন্ট',
      fontSize: 'সাইজ',
      color: 'রঙ',
      stroke: 'স্ট্রোক',
      letterSpacing: 'অক্ষরের ফাঁক',
      lineSpacing: 'লাইনের ফাঁক',
      outlineColor: 'আউটলাইন',
      outlineWidth: 'আউটলাইন প্রস্থ',
      dropShadow: 'ড্রপ শ্যাডো',
      shadowColor: 'ছায়ার রঙ',
      shadowBlur: 'ব্লার',
      uploadPhoto: 'ছবি আপলোড করুন',
      photoAdjustments: 'ছবি এডিটিং',
      brightness: 'উজ্জ্বলতা',
      contrast: 'কনট্রাস্ট',
      saturation: 'স্যাচুরেশন',
      opacity: 'অস্বচ্ছতা',
      grayscale: 'সাদাকালো',
      sepia: 'সেপিয়া',
      flipH: 'ডানে-বামে ফ্লিপ',
      flipV: 'উপরে-নিচে ফ্লিপ',
      roundedMask: 'গোল কোণা',
      borderColor: 'বর্ডার রঙ',
      borderWidth: 'বর্ডার প্রস্থ',
      resetFilters: 'রিসেট করুন',
      fillColor: 'ফিল রঙ',
      strokeColor: 'স্ট্রোক রঙ',
      shapes: 'শেপসমূহ',
      stickersIcons: 'SVG আইকন',
      solidColor: 'একক রঙ',
      gradients: 'গ্রেডিয়েন্ট',
      bgImage: 'ব্যাকগ্রাউন্ড ছবি',
      uploadBgImage: 'ব্যাকগ্রাউন্ড ছবি আপলোড',
      removeBgImage: 'ব্যাকগ্রাউন্ড ছবি সরান',
      layersHint: 'লেয়ারের ক্রম, লক, হাইড বা ডিলিট পরিচালনা করুন।',
      bringForward: 'এক ধাপ উপরে',
      sendBackward: 'এক ধাপ নিচে',
      bringToFront: 'সবার উপরে',
      sendToBack: 'সবার নিচে',
      duplicate: 'কপি করুন',
      lock: 'লক / আনলক',
      delete: 'মুছুন',
      addPage: '+ নতুন পেজ',
      pageLabel: 'পেজ',
      fit: 'ফিট',
      canvasSize: 'ক্যানভাস সাইজ',
      customSize: 'কাস্টম সাইজ (px)',
      width: 'প্রস্থ',
      height: 'উচ্চতা',
      apply: 'প্রয়োগ করুন',
      projectNamePlaceholder: 'প্রজেক্টের নাম লিখুন...',
      saveProject: 'সেভ করুন',
      open: 'খুলুন',
      noSavedProjects: 'এখনো কোনো ডিজাইন সেভ করা হয়নি। উপরে সেভ করুন।',
      exportDesign: 'ডিজাইন এক্সপোর্ট',
      exportHint: 'বর্তমান পেজটি HD কোয়ালিটিতে বা সব পেজ একসাথে PDF হিসেবে ডাউনলোড করুন।',
      downloadPng: 'HD PNG (2×)',
      downloadPngSub: 'বর্তমান পেজ • উচ্চ রেজোলিউশন',
      downloadJpg: 'HD JPG (2×)',
      downloadJpgSub: 'বর্তমান পেজ • শেয়ারের জন্য উপযোগী',
      downloadPdf: 'মাল্টি-পেজ PDF',
      downloadPdfSub: 'সব পেজ একসাথে • প্রিন্টের জন্য প্রস্তুত',
      noLayers: 'এই পেজে কোনো লেয়ার নেই।',
      pagesWord: 'পেজ',
      presetInsta: 'ইনস্টাগ্রাম / ফেসবুক পোস্ট',
      presetYoutube: 'ইউটিউব থাম্বনেইল',
      presetStatus: 'হোয়াটসঅ্যাপ স্ট্যাটাস / রিলস',
      presetCard: 'ভিজিটিং / বিজনেস কার্ড',
      presetPoster: 'পোস্টার / ফ্লায়ার / সিভি (A4)',
      presetLogo: 'বিজনেস লোগো',
      presetSlide: 'প্রেজেন্টেশন স্লাইড',
      tplOfferPoster: 'দোকানের অফার পোস্টার',
      tplYtThumb: 'ইউটিউব থাম্বনেইল',
      tplVisitCard: 'মডার্ন ভিজিটিং কার্ড',
      tplMinLogo: 'মিনিমাল বিজনেস লোগো',
      tplWedding: 'বিয়ে / অনুষ্ঠানের আমন্ত্রণপত্র',
      tplInstaSale: 'ইনস্টাগ্রাম সেল পোস্ট',
      tplSlide: 'প্রেজেন্টেশন টাইটেল স্লাইড',
      tplResume: 'সিম্পল সিভি / রেজুমে',
      shRect: 'আয়তক্ষেত্র',
      shRound: 'গোল বাক্স',
      shCircle: 'বৃত্ত',
      shTriangle: 'ত্রিভুজ',
      shStar: 'তারা',
      shArrow: 'তীর',
      shLine: 'রেখা',
      shBadge: 'অফার ব্যাজ',
      icPhone: 'ফোন',
      icWhatsapp: 'হোয়াটসঅ্যাপ',
      icLocation: 'লোকেশন',
      icCrown: 'মুকুট',
      icHeart: 'হৃদয়',
      icCheck: 'টিক চিহ্ন',
      icSparkle: 'ঝলক',
      toastSaved: 'ডিজাইনটি সেভ করা হয়েছে',
      toastLoaded: 'ডিজাইন লোড হয়েছে',
      toastDeleted: 'মুছে ফেলা হয়েছে',
      toastLastPage: 'একমাত্র পেজটি মুছে ফেলা যাবে না',
      toastExportingPdf: 'মাল্টি-পেজ PDF তৈরি হচ্ছে...',
      toastExportDone: 'ডাউনলোড সম্পন্ন হয়েছে!',
      toastStorageFull: 'স্টোরেজ পূর্ণ। পুরনো ডিজাইন মুছে আবার চেষ্টা করুন।',
      toastInvalidSize: '২০০ থেকে ৪০০০ পিক্সেলের মধ্যে সাইজ দিন',
      toastSelectPhoto: 'প্রথমে ক্যানভাস থেকে একটি ছবি সিলেক্ট করুন'
    },
    hi: {
      undo: 'अनडू',
      redo: 'रीडू',
      myDesigns: 'मेरे डिज़ाइन',
      export: 'एक्सपोर्ट',
      templates: 'टेम्पलेट्स',
      text: 'टेक्स्ट',
      photos: 'फ़ोटो',
      elements: 'एलिमेंट्स',
      background: 'बैकग्राउंड',
      layers: 'लेयर्स',
      templatesHint: 'पूरी तरह एडिटेबल लेयर्स लोड करने के लिए किसी भी टेम्पलेट पर टैप करें।',
      addHeading: 'हेडिंग जोड़ें',
      addSubheading: 'सब-हेडिंग जोड़ें',
      addBody: 'बॉडी टेक्स्ट जोड़ें',
      textStyling: 'टेक्स्ट स्टाइलिंग',
      fontFamily: 'फ़ॉन्ट',
      fontSize: 'साइज़',
      color: 'रंग',
      stroke: 'स्ट्रोक',
      letterSpacing: 'अक्षर दूरी',
      lineSpacing: 'लाइन दूरी',
      outlineColor: 'आउटलाइन',
      outlineWidth: 'आउटलाइन मोटाई',
      dropShadow: 'ड्रॉप शैडो',
      shadowColor: 'छाया रंग',
      shadowBlur: 'ब्लर',
      uploadPhoto: 'फ़ोटो अपलोड करें',
      photoAdjustments: 'फ़ोटो एडिटिंग',
      brightness: 'चमक',
      contrast: 'कंट्रास्ट',
      saturation: 'सैचुरेशन',
      opacity: 'अपारदर्शिता',
      grayscale: 'ग्रेस्केल',
      sepia: 'सेपिया',
      flipH: 'हॉरिज़ॉन्टल फ़्लिप',
      flipV: 'वर्टिकल फ़्लिप',
      roundedMask: 'गोल कोने',
      borderColor: 'बॉर्डर रंग',
      borderWidth: 'बॉर्डर मोटाई',
      resetFilters: 'फ़ोटो रीसेट करें',
      fillColor: 'भराव रंग',
      strokeColor: 'स्ट्रोक रंग',
      shapes: 'आकार',
      stickersIcons: 'SVG आइकन',
      solidColor: 'सॉलिड रंग',
      gradients: 'ग्रेडिएंट्स',
      bgImage: 'बैकग्राउंड इमेज',
      uploadBgImage: 'बैकग्राउंड इमेज अपलोड करें',
      removeBgImage: 'बैकग्राउंड इमेज हटाएं',
      layersHint: 'ऑब्जेक्ट्स का क्रम, लॉक, दृश्यता या डिलीट प्रबंधित करें।',
      bringForward: 'आगे लाएं',
      sendBackward: 'पीछे भेजें',
      bringToFront: 'सबसे आगे',
      sendToBack: 'सबसे पीछे',
      duplicate: 'डुप्लिकेट',
      lock: 'लॉक / अनलॉक',
      delete: 'हटाएं',
      addPage: '+ नया पेज',
      pageLabel: 'पेज',
      fit: 'फ़िट',
      canvasSize: 'कैनवास साइज़',
      customSize: 'कस्टम साइज़ (px)',
      width: 'चौड़ाई',
      height: 'ऊँचाई',
      apply: 'लागू करें',
      projectNamePlaceholder: 'प्रोजेक्ट का नाम लिखें...',
      saveProject: 'सेव करें',
      open: 'खोलें',
      noSavedProjects: 'अभी कोई सेव प्रोजेक्ट नहीं है। ऊपर से सेव करें।',
      exportDesign: 'डिज़ाइन एक्सपोर्ट करें',
      exportHint: 'वर्तमान पेज को HD में या सभी पेजों को एक PDF के रूप में डाउनलोड करें।',
      downloadPng: 'HD PNG (2×)',
      downloadPngSub: 'वर्तमान पेज • उच्च रिज़ॉल्यूशन',
      downloadJpg: 'HD JPG (2×)',
      downloadJpgSub: 'वर्तमान पेज • शेयर करने के लिए हल्का',
      downloadPdf: 'मल्टी-पेज PDF',
      downloadPdfSub: 'सभी पेज एक साथ • प्रिंट के लिए तैयार',
      noLayers: 'इस पेज पर अभी कोई लेयर नहीं है।',
      pagesWord: 'पेज',
      presetInsta: 'इंस्टाग्राम / फ़ेसबुक पोस्ट',
      presetYoutube: 'यूट्यूब थंबनेल',
      presetStatus: 'व्हाट्सएप स्टेटस / रील्स',
      presetCard: 'विज़िटिंग / बिज़नेस कार्ड',
      presetPoster: 'पोस्टर / फ़्लायर / सीवी (A4)',
      presetLogo: 'बिज़नेस लोगो',
      presetSlide: 'प्रेज़ेंटेशन स्लाइड',
      tplOfferPoster: 'शॉप ऑफ़र पोस्टर',
      tplYtThumb: 'यूट्यूब थंबनेल',
      tplVisitCard: 'मॉडर्न विज़िटिंग कार्ड',
      tplMinLogo: 'मिनिमल बिज़नेस लोगो',
      tplWedding: 'शादी / इवेंट निमंत्रण',
      tplInstaSale: 'इंस्टाग्राम सेल पोस्ट',
      tplSlide: 'प्रेज़ेंटेशन टाइटल स्लाइड',
      tplResume: 'सिंपल सीवी / रेज़्यूमे',
      shRect: 'आयत',
      shRound: 'राउंडेड बॉक्स',
      shCircle: 'वृत्त',
      shTriangle: 'त्रिभुज',
      shStar: 'तारा',
      shArrow: 'तीर',
      shLine: 'रेखा',
      shBadge: 'ऑफ़र बैज',
      icPhone: 'फ़ोन',
      icWhatsapp: 'व्हाट्सएप',
      icLocation: 'लोकेशन',
      icCrown: 'ताज',
      icHeart: 'दिल',
      icCheck: 'चेकमार्क',
      icSparkle: 'चमक',
      toastSaved: 'प्रोजेक्ट सेव हो गया',
      toastLoaded: 'प्रोजेक्ट लोड हो गया',
      toastDeleted: 'हटा दिया गया',
      toastLastPage: 'एकमात्र पेज को हटाया नहीं जा सकता',
      toastExportingPdf: 'मल्टी-पेज PDF तैयार हो रही है...',
      toastExportDone: 'एक्सपोर्ट पूरा हुआ!',
      toastStorageFull: 'स्टोरेज भर गया है। पुराने प्रोजेक्ट हटाएं।',
      toastInvalidSize: '200 से 4000 px के बीच आकार दर्ज करें',
      toastSelectPhoto: 'पहले कैनवास पर एक फ़ोटो चुनें'
    }
  };

  /* ---------- 2. Static Presets, Swatches, Gradients, SVG Icons ---------- */
  const SIZE_PRESETS = [
    { key: 'presetInsta', width: 1080, height: 1080 },
    { key: 'presetYoutube', width: 1280, height: 720 },
    { key: 'presetStatus', width: 1080, height: 1920 },
    { key: 'presetCard', width: 1050, height: 600 },
    { key: 'presetPoster', width: 1240, height: 1754 },
    { key: 'presetLogo', width: 800, height: 800 },
    { key: 'presetSlide', width: 1920, height: 1080 }
  ];

  const SOLID_SWATCHES = [
    '#ffffff', '#f8fafc', '#0f172a', '#2563eb',
    '#fef3c7', '#fee2e2', '#dcfce7', '#ede9fe'
  ];

  const GRADIENTS = [
    { name: 'Sky Blue', c1: '#2563eb', c2: '#38bdf8', angle: 135 },
    { name: 'Indigo Night', c1: '#0f172a', c2: '#1e3a8a', angle: 135 },
    { name: 'Sunset', c1: '#f97316', c2: '#ec4899', angle: 135 },
    { name: 'Mint Fresh', c1: '#10b981', c2: '#06b6d4', angle: 135 },
    { name: 'Warm Cream', c1: '#fffbeb', c2: '#fde68a', angle: 135 },
    { name: 'Royal Purple', c1: '#6366f1', c2: '#a855f7', angle: 135 },
    { name: 'Rose Blush', c1: '#fff1f2', c2: '#fecdd3', angle: 135 },
    { name: 'Slate Clean', c1: '#f8fafc', c2: '#cbd5e1', angle: 135 },
    { name: 'Coral Glow', c1: '#fb7185', c2: '#fbbf24', angle: 135 },
    { name: 'Deep Forest', c1: '#064e3b', c2: '#059669', angle: 135 },
    { name: 'Ocean Breeze', c1: '#e0f2fe', c2: '#bae6fd', angle: 135 },
    { name: 'Charcoal Gold', c1: '#18181b', c2: '#3f3f46', angle: 135 }
  ];

  const SVG_ICONS = [
    {
      id: 'phone',
      labelKey: 'icPhone',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>'
    },
    {
      id: 'whatsapp',
      labelKey: 'icWhatsapp',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.8 14.12c-.25.7-1.44 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .58.01.19.01.44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.69-.15.28.1 1.77.84 2.08.99.3.15.51.23.58.35.08.13.08.73-.17 1.43z"/></svg>'
    },
    {
      id: 'location',
      labelKey: 'icLocation',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>'
    },
    {
      id: 'crown',
      labelKey: 'icCrown',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-1h14v1z"/></svg>'
    },
    {
      id: 'heart',
      labelKey: 'icHeart',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>'
    },
    {
      id: 'check',
      labelKey: 'icCheck',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-1.2 14.4L6.6 12.2l1.4-1.4 2.8 2.8 5.8-5.8 1.4 1.4z"/></svg>'
    },
    {
      id: 'sparkle',
      labelKey: 'icSparkle',
      svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>'
    }
  ];

  const SHAPES = [
    { id: 'rect', labelKey: 'shRect', icon: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" fill="currentColor"/></svg>' },
    { id: 'roundRect', labelKey: 'shRound', icon: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="4" fill="currentColor"/></svg>' },
    { id: 'circle', labelKey: 'shCircle', icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="currentColor"/></svg>' },
    { id: 'triangle', labelKey: 'shTriangle', icon: '<svg viewBox="0 0 24 24"><polygon points="12,3 22,20 2,20" fill="currentColor"/></svg>' },
    { id: 'star', labelKey: 'shStar', icon: '<svg viewBox="0 0 24 24"><polygon points="12,2 15,9 22,9.5 16.5,14 18.2,21 12,17.2 5.8,21 7.5,14 2,9.5 9,9" fill="currentColor"/></svg>' },
    { id: 'arrow', labelKey: 'shArrow', icon: '<svg viewBox="0 0 24 24"><polygon points="2,9 14,9 14,5 22,12 14,19 14,15 2,15" fill="currentColor"/></svg>' },
    { id: 'line', labelKey: 'shLine', icon: '<svg viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>' },
    { id: 'badge', labelKey: 'shBadge', icon: '<svg viewBox="0 0 24 24"><polygon points="12,1 14.9,4.2 19,3.5 19.6,7.7 23,10.2 21.1,14 22.3,18 18.2,19 16.3,22.8 12,21 7.7,22.8 5.8,19 1.7,18 2.9,14 1,10.2 4.4,7.7 5,3.5 9.1,4.2" fill="currentColor"/></svg>' }
  ];

  /* ---------- 3. App State ---------- */
  const MAX_HISTORY = 20;
  const PROJECTS_STORAGE_KEY = 'crafta_projects_v1';
  const LANG_STORAGE_KEY = 'crafta_lang';
  const SERIALIZE_PROPS = ['name', 'craftaId', 'craftaRadius', 'selectable', 'evented', 'lockMovementX', 'lockMovementY', 'lockScalingX', 'lockScalingY', 'lockRotation'];

  const state = {
    lang: localStorage.getItem(LANG_STORAGE_KEY) || 'en',
    width: 1080,
    height: 1080,
    zoom: 0.5,
    pages: [],
    currentPageIndex: 0,
    history: [],
    historyIndex: -1,
    isRestoring: false,
    activePanel: 'templates',
    snapLines: { v: false, h: false }
  };

  let canvas = null;
  let toastTimer = null;

  /* ---------- 4. DOM Helper & i18n ---------- */
  const $ = (id) => document.getElementById(id);

  function t(key) {
    const dict = I18N[state.lang] || I18N.en;
    return dict[key] || I18N.en[key] || key;
  }

  function applyLanguage(lang) {
    if (!I18N[lang]) lang = 'en';
    state.lang = lang;
    localStorage.setItem(LANG_STORAGE_KEY, lang);
    document.documentElement.lang = lang;

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      el.setAttribute('title', t(key));
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key));
    });

    $('drawerTitle').textContent = t(state.activePanel);
    renderTemplatesGrid();
    renderElementsGrids();
    renderSizePresets();
    renderPageTabs();
    renderLayersList();
    renderSavedProjects();
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  /* ---------- 5. Fabric.js Canvas Initialization ---------- */
  function initCanvas() {
    const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

    fabric.Object.prototype.set({
      cornerSize: isTouch ? 22 : 12,
      touchCornerSize: 30,
      cornerColor: '#ffffff',
      cornerStrokeColor: '#2563eb',
      borderColor: '#2563eb',
      borderScaleFactor: 1.5,
      cornerStyle: 'circle',
      transparentCorners: false,
      padding: 6
    });

    canvas = new fabric.Canvas('craftaCanvas', {
      width: state.width,
      height: state.height,
      backgroundColor: '#ffffff',
      preserveObjectStacking: true,
      selection: true
    });

    // Snap-to-center alignment guidelines
    const SNAP_THRESHOLD = 10;
    canvas.on('object:moving', (e) => {
      const obj = e.target;
      if (!obj) return;
      const center = obj.getCenterPoint();
      const midX = state.width / 2;
      const midY = state.height / 2;
      let snapV = false;
      let snapH = false;

      if (Math.abs(center.x - midX) < SNAP_THRESHOLD) {
        obj.setPositionByOrigin(new fabric.Point(midX, center.y), 'center', 'center');
        snapV = true;
      }
      const updatedCenter = obj.getCenterPoint();
      if (Math.abs(updatedCenter.y - midY) < SNAP_THRESHOLD) {
        obj.setPositionByOrigin(new fabric.Point(updatedCenter.x, midY), 'center', 'center');
        snapH = true;
      }
      state.snapLines.v = snapV;
      state.snapLines.h = snapH;
    });

    canvas.on('mouse:up', () => {
      if (state.snapLines.v || state.snapLines.h) {
        state.snapLines.v = false;
        state.snapLines.h = false;
        canvas.requestRenderAll();
      }
    });

    canvas.on('after:render', () => {
      if (!state.snapLines.v && !state.snapLines.h) return;
      const ctx = canvas.getContext();
      const z = canvas.getZoom();
      ctx.save();
      ctx.strokeStyle = '#2563eb';
      ctx.lineWidth = 1.25;
      ctx.setLineDash([5, 5]);
      if (state.snapLines.v) {
        const x = (state.width / 2) * z;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, state.height * z);
        ctx.stroke();
      }
      if (state.snapLines.h) {
        const y = (state.height / 2) * z;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(state.width * z, y);
        ctx.stroke();
      }
      ctx.restore();
    });

    // Selection & History Events
    canvas.on('selection:created', handleSelectionChange);
    canvas.on('selection:updated', handleSelectionChange);
    canvas.on('selection:cleared', handleSelectionCleared);

    canvas.on('object:added', () => {
      if (!state.isRestoring) {
        saveHistorySnapshot();
        renderLayersList();
      }
    });
    canvas.on('object:modified', () => {
      if (!state.isRestoring) {
        saveHistorySnapshot();
        renderLayersList();
        syncControlsFromActiveObject();
      }
    });
    canvas.on('object:removed', () => {
      if (!state.isRestoring) {
        saveHistorySnapshot();
        renderLayersList();
      }
    });

    // Initialize Page 1
    state.pages = [{ id: Date.now(), json: serializeCanvas() }];
    state.currentPageIndex = 0;
    resetHistory();
    fitCanvasToViewport();
    renderPageTabs();
    renderLayersList();
  }

  /* ---------- 6. Zoom & Responsive Fit ---------- */
  function setCanvasZoom(newZoom) {
    state.zoom = Math.max(0.15, Math.min(2.5, newZoom));
    canvas.setZoom(state.zoom);
    canvas.setDimensions({
      width: Math.round(state.width * state.zoom),
      height: Math.round(state.height * state.zoom)
    });
    $('zoomLabel').textContent = Math.round(state.zoom * 100) + '%';
    canvas.requestRenderAll();
  }

  function fitCanvasToViewport() {
    const vp = $('canvasViewport');
    if (!vp) return;
    const pad = window.innerWidth <= 900 ? 28 : 56;
    const availW = Math.max(200, vp.clientWidth - pad);
    const availH = Math.max(200, vp.clientHeight - pad);
    const scale = Math.min(availW / state.width, availH / state.height, 1);
    setCanvasZoom(Number(scale.toFixed(3)));
  }

  function updateCanvasDimensions(w, h) {
    state.width = w;
    state.height = h;
    $('currentSizeLabel').textContent = `${w} × ${h}`;
    $('customWidth').value = w;
    $('customHeight').value = h;
    fitCanvasToViewport();
    saveCurrentPageData();
  }

  /* ---------- 7. 20-Step Undo / Redo Stack ---------- */
  function serializeCanvas() {
    return JSON.stringify(canvas.toJSON(SERIALIZE_PROPS));
  }

  function resetHistory() {
    const snap = serializeCanvas();
    state.history = [snap];
    state.historyIndex = 0;
    updateHistoryButtons();
  }

  function saveHistorySnapshot() {
    if (state.isRestoring) return;
    const snap = serializeCanvas();
    if (state.history[state.historyIndex] === snap) {
      saveCurrentPageData();
      return;
    }
    state.history = state.history.slice(0, state.historyIndex + 1);
    state.history.push(snap);
    if (state.history.length > MAX_HISTORY) {
      state.history.shift();
    }
    state.historyIndex = state.history.length - 1;
    updateHistoryButtons();
    saveCurrentPageData();
  }

  function updateHistoryButtons() {
    $('btnUndo').disabled = state.historyIndex <= 0;
    $('btnRedo').disabled = state.historyIndex >= state.history.length - 1;
  }

  function restoreFromJSON(jsonStr, callback) {
    state.isRestoring = true;
    canvas.loadFromJSON(jsonStr, () => {
      canvas.renderAll();
      state.isRestoring = false;
      handleSelectionCleared();
      renderLayersList();
      if (callback) callback();
    });
  }

  function undo() {
    if (state.historyIndex <= 0) return;
    state.historyIndex -= 1;
    restoreFromJSON(state.history[state.historyIndex], () => {
      updateHistoryButtons();
      saveCurrentPageData();
    });
  }

  function redo() {
    if (state.historyIndex >= state.history.length - 1) return;
    state.historyIndex += 1;
    restoreFromJSON(state.history[state.historyIndex], () => {
      updateHistoryButtons();
      saveCurrentPageData();
    });
  }

  /* ---------- 8. Multi-Page Engine ---------- */
  function saveCurrentPageData() {
    if (state.pages[state.currentPageIndex]) {
      state.pages[state.currentPageIndex].json = serializeCanvas();
    }
  }

  function switchPage(index) {
    if (index < 0 || index >= state.pages.length || index === state.currentPageIndex) return;
    saveCurrentPageData();
    state.currentPageIndex = index;
    restoreFromJSON(state.pages[index].json, () => {
      resetHistory();
      renderPageTabs();
    });
  }

  function addPage() {
    saveCurrentPageData();
    const blankJson = JSON.stringify({ version: fabric.version, objects: [], background: '#ffffff' });
    state.pages.push({ id: Date.now(), json: blankJson });
    state.currentPageIndex = state.pages.length - 1;
    restoreFromJSON(blankJson, () => {
      resetHistory();
      renderPageTabs();
    });
  }

  function duplicatePage() {
    saveCurrentPageData();
    const copyJson = state.pages[state.currentPageIndex].json;
    state.pages.splice(state.currentPageIndex + 1, 0, { id: Date.now(), json: copyJson });
    state.currentPageIndex += 1;
    restoreFromJSON(copyJson, () => {
      resetHistory();
      renderPageTabs();
    });
  }

  function deletePage() {
    if (state.pages.length <= 1) {
      showToast(t('toastLastPage'));
      return;
    }
    state.pages.splice(state.currentPageIndex, 1);
    if (state.currentPageIndex >= state.pages.length) {
      state.currentPageIndex = state.pages.length - 1;
    }
    restoreFromJSON(state.pages[state.currentPageIndex].json, () => {
      resetHistory();
      renderPageTabs();
      showToast(t('toastDeleted'));
    });
  }

  function renderPageTabs() {
    const container = $('pageTabs');
    container.innerHTML = '';
    state.pages.forEach((p, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'page-tab' + (idx === state.currentPageIndex ? ' active' : '');
      btn.textContent = `${t('pageLabel')} ${idx + 1}`;
      btn.addEventListener('click', () => switchPage(idx));
      container.appendChild(btn);
    });
  }

  /* ---------- 9. Object Color Helpers (Handles Text, Shapes, SVG Groups) ---------- */
  function getObjectPrimaryColor(obj) {
    if (!obj) return '#2563eb';
    if (obj.type === 'group' && obj._objects && obj._objects.length) {
      const first = obj._objects.find((c) => typeof c.fill === 'string' && c.fill && c.fill !== 'none');
      return normalizeHex(first ? first.fill : '#2563eb');
    }
    if (obj.type === 'line') return normalizeHex(obj.stroke || '#2563eb');
    return normalizeHex(typeof obj.fill === 'string' ? obj.fill : '#2563eb');
  }

  function setObjectPrimaryColor(obj, color) {
    if (!obj) return;
    if (obj.type === 'group' && obj._objects) {
      obj._objects.forEach((child) => {
        if (child.fill && child.fill !== 'none') child.set('fill', color);
      });
    } else if (obj.type === 'line') {
      obj.set('stroke', color);
    } else {
      obj.set('fill', color);
    }
    canvas.requestRenderAll();
  }

  function setObjectStrokeColor(obj, color) {
    if (!obj) return;
    if (obj.type === 'group' && obj._objects) {
      obj._objects.forEach((child) => {
        child.set({ stroke: color, strokeWidth: child.strokeWidth || 1 });
      });
    } else {
      obj.set({ stroke: color, strokeWidth: obj.strokeWidth || 2 });
    }
    canvas.requestRenderAll();
  }

  function normalizeHex(col) {
    if (!col || typeof col !== 'string') return '#2563eb';
    if (/^#[0-9a-fA-F]{6}$/.test(col)) return col;
    if (/^#[0-9a-fA-F]{3}$/.test(col)) {
      return '#' + col[1] + col[1] + col[2] + col[2] + col[3] + col[3];
    }
    return '#2563eb';
  }

  function isTextObject(obj) {
    return obj && (obj.type === 'textbox' || obj.type === 'i-text' || obj.type === 'text');
  }

  /* ---------- 10. Selection & Context Properties Bar ---------- */
  function handleSelectionChange() {
    const obj = canvas.getActiveObject();
    if (!obj) {
      handleSelectionCleared();
      return;
    }
    $('contextBar').classList.remove('hidden');
    syncControlsFromActiveObject();
    renderLayersList();
  }

  function handleSelectionCleared() {
    $('contextBar').classList.add('hidden');
    renderLayersList();
  }

  function syncControlsFromActiveObject() {
    const obj = canvas.getActiveObject();
    if (!obj) return;

    const isText = isTextObject(obj);
    const isImage = obj.type === 'image';

    // Context Bar
    $('ctxTextOnly').classList.toggle('hidden', !isText);
    $('ctxStrokeWrap').classList.toggle('hidden', isImage);
    $('ctxColor').value = getObjectPrimaryColor(obj);
    $('ctxStrokeColor').value = normalizeHex(obj.stroke || '#0f172a');
    $('ctxOpacity').value = obj.opacity != null ? obj.opacity : 1;

    const isLocked = !!obj.lockMovementX;
    $('ctxLock').classList.toggle('active', isLocked);

    if (isText) {
      $('ctxFont').value = obj.fontFamily || 'Plus Jakarta Sans';
      $('ctxSize').value = Math.round(obj.fontSize || 48);

      // Sync Text Panel
      $('textFontSelect').value = obj.fontFamily || 'Plus Jakarta Sans';
      $('textSizeInput').value = Math.round(obj.fontSize || 48);
      $('textColorInput').value = normalizeHex(obj.fill || '#0f172a');
      $('btnTextBold').classList.toggle('active', obj.fontWeight === 'bold' || obj.fontWeight >= 700);
      $('btnTextItalic').classList.toggle('active', obj.fontStyle === 'italic');
      $('btnTextUnderline').classList.toggle('active', !!obj.underline);
      $('btnAlignLeft').classList.toggle('active', obj.textAlign === 'left');
      $('btnAlignCenter').classList.toggle('active', obj.textAlign === 'center');
      $('btnAlignRight').classList.toggle('active', obj.textAlign === 'right');

      const cs = obj.charSpacing || 0;
      $('textCharSpacing').value = cs;
      $('textCharSpacingVal').textContent = cs;

      const lh = obj.lineHeight || 1.2;
      $('textLineHeight').value = lh;
      $('textLineHeightVal').textContent = Number(lh).toFixed(2);

      const sw = obj.strokeWidth || 0;
      $('textStrokeWidth').value = sw;
      $('textStrokeWidthVal').textContent = sw;
      $('textStrokeColor').value = normalizeHex(obj.stroke || '#ffffff');

      const hasShadow = !!obj.shadow;
      $('textShadowToggle').checked = hasShadow;
      if (hasShadow) {
        $('textShadowColor').value = normalizeHex(obj.shadow.color || '#0f172a');
        $('textShadowBlur').value = obj.shadow.blur || 8;
        $('textShadowBlurVal').textContent = obj.shadow.blur || 8;
      }
    }

    if (isImage) {
      syncPhotoPanelFromImage(obj);
    }
  }

  /* ---------- 11. Text Tool ---------- */
  function addTextObject(preset) {
    const configs = {
      heading: { text: 'Add a Heading', fontSize: 72, fontWeight: '700', width: Math.min(720, state.width * 0.8) },
      subheading: { text: 'Add a Subheading', fontSize: 44, fontWeight: '600', width: Math.min(640, state.width * 0.75) },
      body: { text: 'Write your clean body copy here.', fontSize: 28, fontWeight: '400', width: Math.min(600, state.width * 0.7) }
    };
    const cfg = configs[preset] || configs.heading;
    const defaultFont = state.lang === 'bn' ? 'Hind Siliguri' : state.lang === 'hi' ? 'Noto Sans Devanagari' : 'Plus Jakarta Sans';

    const tb = new fabric.Textbox(cfg.text, {
      left: state.width / 2,
      top: state.height / 2,
      originX: 'center',
      originY: 'center',
      width: cfg.width,
      fontSize: cfg.fontSize,
      fontWeight: cfg.fontWeight,
      fontFamily: $('textFontSelect').value || defaultFont,
      fill: $('textColorInput').value || '#0f172a',
      textAlign: 'center',
      lineHeight: 1.2,
      name: cfg.text.slice(0, 18)
    });

    canvas.add(tb);
    canvas.setActiveObject(tb);
    canvas.requestRenderAll();
    closeDrawerOnMobile();
  }

  function updateActiveText(prop, value) {
    const obj = canvas.getActiveObject();
    if (!isTextObject(obj)) return;
    obj.set(prop, value);
    canvas.requestRenderAll();
    saveHistorySnapshot();
    syncControlsFromActiveObject();
  }

  function updateActiveTextShadow() {
    const obj = canvas.getActiveObject();
    if (!isTextObject(obj)) return;
    if ($('textShadowToggle').checked) {
      obj.set('shadow', new fabric.Shadow({
        color: $('textShadowColor').value,
        blur: Number($('textShadowBlur').value),
        offsetX: 3,
        offsetY: 4
      }));
    } else {
      obj.set('shadow', null);
    }
    canvas.requestRenderAll();
    saveHistorySnapshot();
  }

  /* ---------- 12. Photos & Basic Photo Editor ---------- */
  function handlePhotoUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      fabric.Image.fromURL(ev.target.result, (img) => {
        if (!img) return;
        const maxW = state.width * 0.65;
        const maxH = state.height * 0.65;
        const scale = Math.min(maxW / img.width, maxH / img.height, 1);
        img.set({
          left: state.width / 2,
          top: state.height / 2,
          originX: 'center',
          originY: 'center',
          scaleX: scale,
          scaleY: scale,
          name: file.name.slice(0, 18),
          strokeUniform: true,
          craftaRadius: 0
        });
        canvas.add(img);
        canvas.setActiveObject(img);
        canvas.requestRenderAll();
        closeDrawerOnMobile();
      });
    };
    reader.readAsDataURL(file);
  }

  function getActiveImage() {
    const obj = canvas.getActiveObject();
    if (obj && obj.type === 'image') return obj;
    return null;
  }

  function syncPhotoPanelFromImage(img) {
    const filters = img.filters || [];
    const findF = (type) => filters.find((f) => f && f.type === type);

    const b = findF('Brightness') ? findF('Brightness').brightness : 0;
    const c = findF('Contrast') ? findF('Contrast').contrast : 0;
    const s = findF('Saturation') ? findF('Saturation').saturation : 0;
    const g = !!findF('Grayscale');
    const sep = !!findF('Sepia');

    $('photoBrightness').value = b;
    $('photoBrightnessVal').textContent = Math.round(b * 100);
    $('photoContrast').value = c;
    $('photoContrastVal').textContent = Math.round(c * 100);
    $('photoSaturation').value = s;
    $('photoSaturationVal').textContent = Math.round(s * 100);
    $('photoOpacity').value = img.opacity != null ? img.opacity : 1;
    $('photoOpacityVal').textContent = Math.round((img.opacity != null ? img.opacity : 1) * 100) + '%';
    $('btnPhotoGrayscale').classList.toggle('active-toggle', g);
    $('btnPhotoSepia').classList.toggle('active-toggle', sep);

    const rad = img.craftaRadius || 0;
    $('photoRadius').value = rad;
    $('photoRadiusVal').textContent = rad;

    const bw = img.strokeWidth || 0;
    $('photoBorderWidth').value = bw;
    $('photoBorderWidthVal').textContent = bw;
    $('photoBorderColor').value = normalizeHex(img.stroke || '#2563eb');
  }

  function applyPhotoFiltersFromUI() {
    const img = getActiveImage();
    if (!img) {
      showToast(t('toastSelectPhoto'));
      return;
    }
    const b = parseFloat($('photoBrightness').value);
    const c = parseFloat($('photoContrast').value);
    const s = parseFloat($('photoSaturation').value);
    const useGray = $('btnPhotoGrayscale').classList.contains('active-toggle');
    const useSepia = $('btnPhotoSepia').classList.contains('active-toggle');

    $('photoBrightnessVal').textContent = Math.round(b * 100);
    $('photoContrastVal').textContent = Math.round(c * 100);
    $('photoSaturationVal').textContent = Math.round(s * 100);

    const nextFilters = [];
    if (b !== 0) nextFilters.push(new fabric.Image.filters.Brightness({ brightness: b }));
    if (c !== 0) nextFilters.push(new fabric.Image.filters.Contrast({ contrast: c }));
    if (s !== 0) nextFilters.push(new fabric.Image.filters.Saturation({ saturation: s }));
    if (useGray) nextFilters.push(new fabric.Image.filters.Grayscale());
    if (useSepia) nextFilters.push(new fabric.Image.filters.Sepia());

    img.filters = nextFilters;
    img.applyFilters();
    canvas.requestRenderAll();
    saveHistorySnapshot();
  }

  function applyPhotoRoundedMask(radius) {
    const img = getActiveImage();
    if (!img) return;
    img.craftaRadius = radius;
    if (radius > 0) {
      img.set('clipPath', new fabric.Rect({
        width: img.width,
        height: img.height,
        rx: radius,
        ry: radius,
        originX: 'center',
        originY: 'center'
      }));
    } else {
      img.set('clipPath', null);
    }
    canvas.requestRenderAll();
    saveHistorySnapshot();
  }

  /* ---------- 13. Elements (Shapes & Crisp SVG Icons) ---------- */
  function createStarPoints(spikes, outerR, innerR) {
    const pts = [];
    const step = Math.PI / spikes;
    let rot = (Math.PI / 2) * 3;
    for (let i = 0; i < spikes; i++) {
      pts.push({ x: Math.cos(rot) * outerR, y: Math.sin(rot) * outerR });
      rot += step;
      pts.push({ x: Math.cos(rot) * innerR, y: Math.sin(rot) * innerR });
      rot += step;
    }
    return pts;
  }

  function addShape(shapeId) {
    const fill = $('elFillColor').value || '#2563eb';
    const stroke = $('elStrokeColor').value || '#0f172a';
    const cx = state.width / 2;
    const cy = state.height / 2;
    const base = Math.round(Math.min(state.width, state.height) * 0.24);
    let obj = null;

    switch (shapeId) {
      case 'rect':
        obj = new fabric.Rect({ left: cx, top: cy, originX: 'center', originY: 'center', width: base * 1.3, height: base, fill, stroke, strokeWidth: 0, name: 'Rectangle' });
        break;
      case 'roundRect':
        obj = new fabric.Rect({ left: cx, top: cy, originX: 'center', originY: 'center', width: base * 1.3, height: base, rx: 24, ry: 24, fill, stroke, strokeWidth: 0, name: 'Rounded Box' });
        break;
      case 'circle':
        obj = new fabric.Circle({ left: cx, top: cy, originX: 'center', originY: 'center', radius: base / 2, fill, stroke, strokeWidth: 0, name: 'Circle' });
        break;
      case 'triangle':
        obj = new fabric.Triangle({ left: cx, top: cy, originX: 'center', originY: 'center', width: base, height: base, fill, stroke, strokeWidth: 0, name: 'Triangle' });
        break;
      case 'star':
        obj = new fabric.Polygon(createStarPoints(5, base * 0.55, base * 0.25), { left: cx, top: cy, originX: 'center', originY: 'center', fill, stroke, strokeWidth: 0, name: 'Star' });
        break;
      case 'arrow':
        obj = new fabric.Polygon([
          { x: 0, y: 35 }, { x: 140, y: 35 }, { x: 140, y: 0 },
          { x: 220, y: 65 }, { x: 140, y: 130 }, { x: 140, y: 95 }, { x: 0, y: 95 }
        ], { left: cx, top: cy, originX: 'center', originY: 'center', fill, stroke, strokeWidth: 0, name: 'Arrow' });
        break;
      case 'line':
        obj = new fabric.Line([cx - base, cy, cx + base, cy], { stroke: fill, strokeWidth: 8, strokeLineCap: 'round', originX: 'center', originY: 'center', name: 'Line' });
        break;
      case 'badge':
        obj = new fabric.Polygon(createStarPoints(12, base * 0.58, base * 0.44), { left: cx, top: cy, originX: 'center', originY: 'center', fill, stroke, strokeWidth: 0, name: 'Offer Badge' });
        break;
      default:
        return;
    }

    canvas.add(obj);
    canvas.setActiveObject(obj);
    canvas.requestRenderAll();
    closeDrawerOnMobile();
  }

  function addSvgIcon(iconDef) {
    const fill = $('elFillColor').value || '#2563eb';
    const coloredSvg = iconDef.svg.replace(/currentColor/g, fill);
    fabric.loadSVGFromString(coloredSvg, (objects, options) => {
      const grp = fabric.util.groupSVGElements(objects, options);
      const targetSize = Math.round(Math.min(state.width, state.height) * 0.16);
      const scale = targetSize / Math.max(grp.width || 24, grp.height || 24);
      grp.set({
        left: state.width / 2,
        top: state.height / 2,
        originX: 'center',
        originY: 'center',
        scaleX: scale,
        scaleY: scale,
        name: t(iconDef.labelKey)
      });
      canvas.add(grp);
      canvas.setActiveObject(grp);
      canvas.requestRenderAll();
      closeDrawerOnMobile();
    });
  }

  function renderElementsGrids() {
    const sGrid = $('shapesGrid');
    sGrid.innerHTML = '';
    SHAPES.forEach((sh) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'element-btn';
      btn.innerHTML = `${sh.icon}<span>${t(sh.labelKey)}</span>`;
      btn.addEventListener('click', () => addShape(sh.id));
      sGrid.appendChild(btn);
    });

    const iGrid = $('iconsGrid');
    iGrid.innerHTML = '';
    SVG_ICONS.forEach((ic) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'element-btn';
      btn.innerHTML = `${ic.svg}<span>${t(ic.labelKey)}</span>`;
      btn.addEventListener('click', () => addSvgIcon(ic));
      iGrid.appendChild(btn);
    });
  }

  /* ---------- 14. Background Controls ---------- */
  function setSolidBackground(color) {
    canvas.setBackgroundColor(color, () => {
      canvas.requestRenderAll();
      saveHistorySnapshot();
    });
  }

  function setGradientBackground(g) {
    const grad = new fabric.Gradient({
      type: 'linear',
      gradientUnits: 'percentage',
      coords: { x1: 0, y1: 0, x2: 1, y2: 1 },
      colorStops: [
        { offset: 0, color: g.c1 },
        { offset: 1, color: g.c2 }
      ]
    });
    canvas.setBackgroundImage(null, () => {
      canvas.setBackgroundColor(grad, () => {
        canvas.requestRenderAll();
        saveHistorySnapshot();
      });
    });
  }

  function handleBgImageUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      fabric.Image.fromURL(ev.target.result, (img) => {
        if (!img) return;
        const scale = Math.max(state.width / img.width, state.height / img.height);
        img.set({
          originX: 'center',
          originY: 'center',
          left: state.width / 2,
          top: state.height / 2,
          scaleX: scale,
          scaleY: scale
        });
        canvas.setBackgroundImage(img, () => {
          canvas.requestRenderAll();
          saveHistorySnapshot();
        });
      });
    };
    reader.readAsDataURL(file);
  }

  function initBackgroundPanel() {
    const swRow = $('bgSwatches');
    swRow.innerHTML = '';
    SOLID_SWATCHES.forEach((col) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch-btn';
      b.style.background = col;
      b.title = col;
      b.addEventListener('click', () => {
        $('bgSolidColor').value = col;
        setSolidBackground(col);
      });
      swRow.appendChild(b);
    });

    const gGrid = $('bgGradientsGrid');
    gGrid.innerHTML = '';
    GRADIENTS.forEach((g) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'gradient-btn';
      b.style.background = `linear-gradient(${g.angle}deg, ${g.c1}, ${g.c2})`;
      b.title = g.name;
      b.addEventListener('click', () => setGradientBackground(g));
      gGrid.appendChild(b);
    });
  }

  /* ---------- 15. Layers Panel ---------- */
  function getLayerDisplayName(obj, idx) {
    if (isTextObject(obj) && obj.text) {
      return obj.text.replace(/\s+/g, ' ').trim().slice(0, 22) || 'Text';
    }
    if (obj.name) return obj.name;
    return `${obj.type.charAt(0).toUpperCase() + obj.type.slice(1)} ${idx + 1}`;
  }

  function toggleObjectLock(obj) {
    if (!obj) return;
    const locked = !obj.lockMovementX;
    obj.set({
      lockMovementX: locked,
      lockMovementY: locked,
      lockScalingX: locked,
      lockScalingY: locked,
      lockRotation: locked,
      hasControls: !locked
    });
    canvas.requestRenderAll();
    saveHistorySnapshot();
    syncControlsFromActiveObject();
    renderLayersList();
  }

  function renderLayersList() {
    const list = $('layersList');
    if (!list || !canvas) return;
    const objs = canvas.getObjects();
    list.innerHTML = '';

    if (!objs.length) {
      const empty = document.createElement('p');
      empty.className = 'panel-hint';
      empty.textContent = t('noLayers');
      list.appendChild(empty);
      return;
    }

    const activeObj = canvas.getActiveObject();
    // Display top-most layer first
    for (let i = objs.length - 1; i >= 0; i--) {
      const obj = objs[i];
      const item = document.createElement('div');
      item.className = 'layer-item' + (obj === activeObj ? ' selected' : '');

      const info = document.createElement('div');
      info.className = 'layer-info';
      info.innerHTML = `<div class="layer-name">${escapeHtml(getLayerDisplayName(obj, i))}</div><div class="layer-type">${obj.type}</div>`;
      info.addEventListener('click', () => {
        if (!obj.visible) obj.set('visible', true);
        canvas.setActiveObject(obj);
        canvas.requestRenderAll();
        renderLayersList();
      });

      const acts = document.createElement('div');
      acts.className = 'layer-actions';

      const mkBtn = (label, titleKey, cls, onClick) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'layer-act-btn ' + (cls || '');
        b.title = t(titleKey);
        b.textContent = label;
        b.addEventListener('click', (e) => {
          e.stopPropagation();
          onClick();
        });
        return b;
      };

      acts.appendChild(mkBtn('⤒', 'bringToFront', '', () => { canvas.bringToFront(obj); canvas.requestRenderAll(); saveHistorySnapshot(); renderLayersList(); }));
      acts.appendChild(mkBtn('↑', 'bringForward', '', () => { canvas.bringForward(obj); canvas.requestRenderAll(); saveHistorySnapshot(); renderLayersList(); }));
      acts.appendChild(mkBtn('↓', 'sendBackward', '', () => { canvas.sendBackwards(obj); canvas.requestRenderAll(); saveHistorySnapshot(); renderLayersList(); }));
      acts.appendChild(mkBtn('⤓', 'sendToBack', '', () => { canvas.sendToBack(obj); canvas.requestRenderAll(); saveHistorySnapshot(); renderLayersList(); }));
      acts.appendChild(mkBtn(obj.lockMovementX ? '🔒' : '🔓', 'lock', obj.lockMovementX ? 'active' : '', () => toggleObjectLock(obj)));
      acts.appendChild(mkBtn(obj.visible === false ? '🙈' : '👁', 'layers', obj.visible === false ? 'active' : '', () => {
        obj.set('visible', obj.visible === false);
        canvas.requestRenderAll();
        saveHistorySnapshot();
        renderLayersList();
      }));
      acts.appendChild(mkBtn('✕', 'delete', 'del', () => {
        canvas.remove(obj);
        canvas.discardActiveObject();
        canvas.requestRenderAll();
      }));

      item.appendChild(info);
      item.appendChild(acts);
      list.appendChild(item);
    }
  }

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  /* ---------- 16. 8 Built-in Editable Starter Templates ---------- */
  const TEMPLATES = [
    {
      id: 'offer-poster',
      nameKey: 'tplOfferPoster',
      width: 1240,
      height: 1754,
      thumbBg: 'linear-gradient(135deg, #eff6ff, #dbeafe)',
      thumbText: '#1e3a8a',
      badge: 'SALE',
      build(c, w, h) {
        c.setBackgroundColor('#f8fafc', () => {});
        c.add(new fabric.Rect({ left: 0, top: 0, width: w, height: 320, fill: '#2563eb', name: 'Top Banner' }));
        c.add(new fabric.Textbox('FESTIVE GRAND SALE', { left: w / 2, top: 105, originX: 'center', width: 1000, fontSize: 64, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Banner Title' }));
        c.add(new fabric.Textbox('LIMITED TIME STOREWIDE OFFER', { left: w / 2, top: 205, originX: 'center', width: 900, fontSize: 30, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#dbeafe', textAlign: 'center', name: 'Banner Sub' }));

        c.add(new fabric.Polygon(createStarPoints(12, 230, 190), { left: w / 2, top: 610, originX: 'center', originY: 'center', fill: '#0f172a', name: 'Offer Badge' }));
        c.add(new fabric.Textbox('UP TO\n50% OFF', { left: w / 2, top: 610, originX: 'center', originY: 'center', width: 320, fontSize: 64, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', lineHeight: 1.1, name: 'Discount Text' }));

        c.add(new fabric.Rect({ left: 100, top: 930, width: 490, height: 340, rx: 24, ry: 24, fill: '#ffffff', stroke: '#e2e8f0', strokeWidth: 3, name: 'Card Left' }));
        c.add(new fabric.Textbox('FRESH ARRIVALS\nFashion & Accessories', { left: 345, top: 1055, originX: 'center', originY: 'center', width: 420, fontSize: 36, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#0f172a', textAlign: 'center', name: 'Card Left Text' }));

        c.add(new fabric.Rect({ left: 650, top: 930, width: 490, height: 340, rx: 24, ry: 24, fill: '#ffffff', stroke: '#e2e8f0', strokeWidth: 3, name: 'Card Right' }));
        c.add(new fabric.Textbox('FLAT 30% OFF\nElectronics & Home', { left: 895, top: 1055, originX: 'center', originY: 'center', width: 420, fontSize: 36, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#2563eb', textAlign: 'center', name: 'Card Right Text' }));

        c.add(new fabric.Rect({ left: 0, top: h - 240, width: w, height: 240, fill: '#0f172a', name: 'Footer Bar' }));
        c.add(new fabric.Textbox('VISIT US: MAIN MARKET ROAD • CALL: +91 98765 43210', { left: w / 2, top: h - 135, originX: 'center', originY: 'center', width: 1100, fontSize: 32, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#ffffff', textAlign: 'center', name: 'Contact Info' }));
      }
    },
    {
      id: 'youtube-thumb',
      nameKey: 'tplYtThumb',
      width: 1280,
      height: 720,
      thumbBg: 'linear-gradient(135deg, #0f172a, #1d4ed8)',
      thumbText: '#ffffff',
      badge: 'HD 16:9',
      build(c, w, h) {
        c.setBackgroundColor(new fabric.Gradient({
          type: 'linear', gradientUnits: 'percentage', coords: { x1: 0, y1: 0, x2: 1, y2: 1 },
          colorStops: [{ offset: 0, color: '#0f172a' }, { offset: 1, color: '#1e3a8a' }]
        }), () => {});
        c.add(new fabric.Circle({ left: 1020, top: 360, originX: 'center', originY: 'center', radius: 260, fill: '#2563eb', opacity: 0.4, name: 'Glow Circle' }));
        c.add(new fabric.Rect({ left: 70, top: 75, width: 220, height: 56, rx: 28, ry: 28, fill: '#2563eb', name: 'Year Pill' }));
        c.add(new fabric.Textbox('2026 GUIDE', { left: 180, top: 103, originX: 'center', originY: 'center', width: 200, fontSize: 26, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Badge Label' }));
        c.add(new fabric.Textbox('DESIGN LIKE\nA PRO FAST!', { left: 70, top: 170, width: 720, fontSize: 106, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', lineHeight: 1.08, name: 'Main Headline' }));
        c.add(new fabric.Rect({ left: 70, top: 470, width: 520, height: 84, rx: 14, ry: 14, fill: '#ffffff', name: 'Sub Highlight' }));
        c.add(new fabric.Textbox('5 EASY SECRETS INSIDE →', { left: 330, top: 512, originX: 'center', originY: 'center', width: 490, fontSize: 34, fontWeight: '800', fontFamily: 'Plus Jakarta Sans', fill: '#0f172a', textAlign: 'center', name: 'Sub Headline' }));
        c.add(new fabric.Rect({ left: 820, top: 130, width: 380, height: 460, rx: 28, ry: 28, fill: '#f8fafc', stroke: '#93c5fd', strokeWidth: 6, name: 'Photo Frame' }));
        c.add(new fabric.Textbox('ADD YOUR\nPHOTO HERE', { left: 1010, top: 360, originX: 'center', originY: 'center', width: 320, fontSize: 34, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#64748b', textAlign: 'center', name: 'Photo Placeholder' }));
      }
    },
    {
      id: 'visiting-card',
      nameKey: 'tplVisitCard',
      width: 1050,
      height: 600,
      thumbBg: 'linear-gradient(135deg, #ffffff, #e2e8f0)',
      thumbText: '#0f172a',
      badge: 'CARD',
      build(c, w, h) {
        c.setBackgroundColor('#ffffff', () => {});
        c.add(new fabric.Rect({ left: 0, top: 0, width: 340, height: h, fill: '#0f172a', name: 'Left Panel' }));
        c.add(new fabric.Rect({ left: 340, top: 0, width: 16, height: h, fill: '#2563eb', name: 'Accent Bar' }));
        c.add(new fabric.Circle({ left: 170, top: 220, originX: 'center', originY: 'center', radius: 66, fill: '#2563eb', name: 'Monogram Circle' }));
        c.add(new fabric.Textbox('AS', { left: 170, top: 220, originX: 'center', originY: 'center', width: 120, fontSize: 56, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Monogram' }));
        c.add(new fabric.Textbox('APEX STUDIO', { left: 170, top: 340, originX: 'center', width: 280, fontSize: 30, fontWeight: '700', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Company Name' }));

        c.add(new fabric.Textbox('ARJUN SEN', { left: 420, top: 120, width: 560, fontSize: 54, fontWeight: '800', fontFamily: 'Plus Jakarta Sans', fill: '#0f172a', name: 'Full Name' }));
        c.add(new fabric.Textbox('Creative Director & Founder', { left: 420, top: 192, width: 560, fontSize: 28, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#2563eb', name: 'Job Title' }));
        c.add(new fabric.Line([420, 260, 960, 260], { stroke: '#e2e8f0', strokeWidth: 3, name: 'Divider' }));
        c.add(new fabric.Textbox('Phone:  +91 98765 43210\nEmail:  hello@apexstudio.in\nWeb:    www.apexstudio.in\nOffice: Salt Lake Sector V, Kolkata', { left: 420, top: 295, width: 560, fontSize: 26, fontWeight: '500', fontFamily: 'Plus Jakarta Sans', fill: '#334155', lineHeight: 1.6, name: 'Contact Details' }));
      }
    },
    {
      id: 'minimal-logo',
      nameKey: 'tplMinLogo',
      width: 800,
      height: 800,
      thumbBg: 'linear-gradient(135deg, #f8fafc, #dbeafe)',
      thumbText: '#2563eb',
      badge: 'LOGO',
      build(c, w, h) {
        c.setBackgroundColor('#ffffff', () => {});
        c.add(new fabric.Rect({ left: w / 2, top: 300, originX: 'center', originY: 'center', width: 240, height: 240, rx: 56, ry: 56, fill: '#2563eb', name: 'Logo Base' }));
        c.add(new fabric.Circle({ left: w / 2, top: 300, originX: 'center', originY: 'center', radius: 74, fill: 'transparent', stroke: '#ffffff', strokeWidth: 18, name: 'Logo Ring' }));
        c.add(new fabric.Circle({ left: w / 2 + 54, top: 300, originX: 'center', originY: 'center', radius: 22, fill: '#93c5fd', name: 'Logo Dot' }));
        c.add(new fabric.Textbox('CRAFTA', { left: w / 2, top: 515, originX: 'center', width: 640, fontSize: 82, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f172a', textAlign: 'center', charSpacing: 160, name: 'Brand Wordmark' }));
        c.add(new fabric.Textbox('MODERN DESIGN STUDIO', { left: w / 2, top: 615, originX: 'center', width: 640, fontSize: 26, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#64748b', textAlign: 'center', charSpacing: 220, name: 'Tagline' }));
      }
    },
    {
      id: 'wedding-invite',
      nameKey: 'tplWedding',
      width: 1240,
      height: 1754,
      thumbBg: 'linear-gradient(135deg, #fffbeb, #fde68a)',
      thumbText: '#78350f',
      badge: 'INVITE',
      build(c, w, h) {
        c.setBackgroundColor('#fffbeb', () => {});
        c.add(new fabric.Rect({ left: 60, top: 60, width: w - 120, height: h - 120, fill: 'transparent', stroke: '#b45309', strokeWidth: 5, name: 'Outer Border' }));
        c.add(new fabric.Rect({ left: 86, top: 86, width: w - 172, height: h - 172, fill: 'transparent', stroke: '#d97706', strokeWidth: 2, name: 'Inner Border' }));

        c.add(new fabric.Textbox('TOGETHER WITH THEIR FAMILIES', { left: w / 2, top: 240, originX: 'center', width: 900, fontSize: 28, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#92400e', textAlign: 'center', charSpacing: 180, name: 'Top Line' }));
        c.add(new fabric.Textbox('Aarav\n&\nAnanya', { left: w / 2, top: 430, originX: 'center', width: 900, fontSize: 124, fontWeight: '700', fontFamily: 'Playfair Display', fill: '#78350f', textAlign: 'center', lineHeight: 1.12, name: 'Couple Names' }));
        c.add(new fabric.Line([380, 930, 860, 930], { stroke: '#d97706', strokeWidth: 3, name: 'Gold Divider' }));
        c.add(new fabric.Textbox('Cordially invite you to celebrate\ntheir Wedding Ceremony & Reception', { left: w / 2, top: 1000, originX: 'center', width: 900, fontSize: 38, fontStyle: 'italic', fontFamily: 'Playfair Display', fill: '#451a03', textAlign: 'center', lineHeight: 1.4, name: 'Invite Message' }));
        c.add(new fabric.Textbox('SUNDAY, 20 DECEMBER 2026\nAT 7:00 PM ONWARDS', { left: w / 2, top: 1230, originX: 'center', width: 900, fontSize: 36, fontWeight: '700', fontFamily: 'Montserrat', fill: '#92400e', textAlign: 'center', lineHeight: 1.5, name: 'Date & Time' }));
        c.add(new fabric.Textbox('Royal Heritage Banquet Hall, Park Street, Kolkata', { left: w / 2, top: 1430, originX: 'center', width: 900, fontSize: 30, fontWeight: '500', fontFamily: 'Plus Jakarta Sans', fill: '#78350f', textAlign: 'center', name: 'Venue' }));
      }
    },
    {
      id: 'insta-sale',
      nameKey: 'tplInstaSale',
      width: 1080,
      height: 1080,
      thumbBg: 'linear-gradient(135deg, #2563eb, #38bdf8)',
      thumbText: '#ffffff',
      badge: '1:1',
      build(c, w, h) {
        c.setBackgroundColor(new fabric.Gradient({
          type: 'linear', gradientUnits: 'percentage', coords: { x1: 0, y1: 0, x2: 1, y2: 1 },
          colorStops: [{ offset: 0, color: '#2563eb' }, { offset: 1, color: '#0ea5e9' }]
        }), () => {});
        c.add(new fabric.Rect({ left: w / 2, top: h / 2, originX: 'center', originY: 'center', width: 880, height: 880, rx: 40, ry: 40, fill: '#ffffff', name: 'White Card' }));
        c.add(new fabric.Rect({ left: w / 2, top: 225, originX: 'center', originY: 'center', width: 320, height: 58, rx: 29, ry: 29, fill: '#eff6ff', name: 'Tag Pill' }));
        c.add(new fabric.Textbox('WEEKEND SPECIAL', { left: w / 2, top: 225, originX: 'center', originY: 'center', width: 300, fontSize: 24, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#2563eb', textAlign: 'center', name: 'Tag Text' }));
        c.add(new fabric.Textbox('FLASH\nSALE', { left: w / 2, top: 445, originX: 'center', originY: 'center', width: 720, fontSize: 132, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f172a', textAlign: 'center', lineHeight: 0.98, name: 'Sale Title' }));
        c.add(new fabric.Textbox('Flat 40% Off on New Collection', { left: w / 2, top: 655, originX: 'center', originY: 'center', width: 720, fontSize: 36, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#475569', textAlign: 'center', name: 'Sale Sub' }));
        c.add(new fabric.Rect({ left: w / 2, top: 805, originX: 'center', originY: 'center', width: 360, height: 86, rx: 43, ry: 43, fill: '#2563eb', name: 'CTA Button' }));
        c.add(new fabric.Textbox('SHOP NOW', { left: w / 2, top: 805, originX: 'center', originY: 'center', width: 320, fontSize: 32, fontWeight: '700', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'CTA Text' }));
      }
    },
    {
      id: 'presentation-slide',
      nameKey: 'tplSlide',
      width: 1920,
      height: 1080,
      thumbBg: 'linear-gradient(135deg, #f8fafc, #e0f2fe)',
      thumbText: '#0f172a',
      badge: 'DECK',
      build(c, w, h) {
        c.setBackgroundColor('#f8fafc', () => {});
        c.add(new fabric.Rect({ left: w - 420, top: 0, width: 420, height: h, fill: '#2563eb', name: 'Right Accent' }));
        c.add(new fabric.Circle({ left: w - 420, top: h / 2, originX: 'center', originY: 'center', radius: 220, fill: '#1d4ed8', name: 'Decor Circle' }));
        c.add(new fabric.Rect({ left: 130, top: 200, width: 120, height: 12, rx: 6, ry: 6, fill: '#2563eb', name: 'Top Rule' }));
        c.add(new fabric.Textbox('QUARTERLY GROWTH\nSTRATEGY 2026', { left: 130, top: 260, width: 1240, fontSize: 96, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f172a', lineHeight: 1.15, name: 'Slide Title' }));
        c.add(new fabric.Textbox('Product Roadmap, Revenue Milestones & Market Expansion', { left: 130, top: 560, width: 1180, fontSize: 38, fontWeight: '500', fontFamily: 'Plus Jakarta Sans', fill: '#475569', name: 'Slide Subtitle' }));
        c.add(new fabric.Textbox('Presented by: Riya Sharma • December 2026', { left: 130, top: 860, width: 1000, fontSize: 30, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#64748b', name: 'Presenter' }));
      }
    },
    {
      id: 'simple-resume',
      nameKey: 'tplResume',
      width: 1240,
      height: 1754,
      thumbBg: 'linear-gradient(135deg, #ffffff, #f1f5f9)',
      thumbText: '#334155',
      badge: 'CV A4',
      build(c, w, h) {
        c.setBackgroundColor('#ffffff', () => {});
        c.add(new fabric.Rect({ left: 0, top: 0, width: 410, height: h, fill: '#0f172a', name: 'Sidebar' }));
        c.add(new fabric.Circle({ left: 205, top: 200, originX: 'center', originY: 'center', radius: 105, fill: '#334155', stroke: '#2563eb', strokeWidth: 8, name: 'Profile Photo' }));
        c.add(new fabric.Textbox('PHOTO', { left: 205, top: 200, originX: 'center', originY: 'center', width: 160, fontSize: 28, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#cbd5e1', textAlign: 'center', name: 'Photo Label' }));

        c.add(new fabric.Textbox('CONTACT\n\n+91 98765 43210\nname@email.com\nKolkata, India', { left: 45, top: 380, width: 320, fontSize: 26, fontFamily: 'Plus Jakarta Sans', fill: '#e2e8f0', lineHeight: 1.5, name: 'Contact Block' }));
        c.add(new fabric.Textbox('SKILLS\n\n• UI/UX Design\n• Frontend Dev\n• Brand Identity\n• Communication\n• Project Planning', { left: 45, top: 760, width: 320, fontSize: 26, fontFamily: 'Plus Jakarta Sans', fill: '#e2e8f0', lineHeight: 1.55, name: 'Skills Block' }));

        c.add(new fabric.Textbox('SOURAV DAS', { left: 470, top: 110, width: 700, fontSize: 68, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f172a', name: 'Candidate Name' }));
        c.add(new fabric.Textbox('PRODUCT DESIGNER & FRONTEND DEVELOPER', { left: 470, top: 198, width: 700, fontSize: 26, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#2563eb', name: 'Role Title' }));
        c.add(new fabric.Line([470, 260, 1170, 260], { stroke: '#e2e8f0', strokeWidth: 3, name: 'Header Line' }));

        c.add(new fabric.Textbox('PROFILE SUMMARY', { left: 470, top: 300, width: 700, fontSize: 28, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f172a', name: 'Summary Heading' }));
        c.add(new fabric.Textbox('Detail-oriented designer with 4+ years of experience crafting clean web apps, brand systems, and mobile-first user interfaces.', { left: 470, top: 350, width: 700, fontSize: 26, fontFamily: 'Plus Jakarta Sans', fill: '#334155', lineHeight: 1.5, name: 'Summary Text' }));

        c.add(new fabric.Textbox('WORK EXPERIENCE', { left: 470, top: 560, width: 700, fontSize: 28, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f172a', name: 'Exp Heading' }));
        c.add(new fabric.Textbox('Senior UI Designer — Crafta Labs (2023 – Present)\n• Led responsive web design for 12+ client products.\n• Improved user engagement by 35% through clean UX.\n\nJunior Designer — PixelWorks (2021 – 2023)\n• Created marketing banners, logos, and pitch decks.', { left: 470, top: 615, width: 700, fontSize: 26, fontFamily: 'Plus Jakarta Sans', fill: '#334155', lineHeight: 1.55, name: 'Exp Details' }));

        c.add(new fabric.Textbox('EDUCATION', { left: 470, top: 1120, width: 700, fontSize: 28, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f172a', name: 'Edu Heading' }));
        c.add(new fabric.Textbox('B.Sc. in Computer Science — University of Calcutta (2018 – 2021)', { left: 470, top: 1175, width: 700, fontSize: 26, fontFamily: 'Plus Jakarta Sans', fill: '#334155', lineHeight: 1.5, name: 'Edu Details' }));
      }
    }
  ];

  function loadTemplate(tpl) {
    state.isRestoring = true;
    canvas.clear();
    canvas.setBackgroundImage(null, () => {});
    updateCanvasDimensions(tpl.width, tpl.height);
    tpl.build(canvas, tpl.width, tpl.height);
    canvas.renderAll();
    state.isRestoring = false;
    handleSelectionCleared();
    saveHistorySnapshot();
    renderLayersList();
    closeDrawerOnMobile();
  }

  function renderTemplatesGrid() {
    const grid = $('templatesGrid');
    grid.innerHTML = '';
    TEMPLATES.forEach((tpl) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'template-card';
      card.innerHTML = `
        <div class="template-thumb" style="background:${tpl.thumbBg};color:${tpl.thumbText};">
          <span class="template-thumb-badge">${tpl.badge}</span>
          <span class="template-thumb-title">${escapeHtml(t(tpl.nameKey))}</span>
        </div>
        <div class="template-meta">
          <div class="template-name">${escapeHtml(t(tpl.nameKey))}</div>
          <div class="template-dim">${tpl.width} × ${tpl.height} px</div>
        </div>
      `;
      card.addEventListener('click', () => loadTemplate(tpl));
      grid.appendChild(card);
    });
  }

  /* ---------- 17. Canvas Size Modal ---------- */
  function renderSizePresets() {
    const list = $('sizePresetsList');
    list.innerHTML = '';
    SIZE_PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-btn';
      btn.innerHTML = `<div class="preset-title">${escapeHtml(t(p.key))}</div><div class="preset-size">${p.width} × ${p.height} px</div>`;
      btn.addEventListener('click', () => {
        updateCanvasDimensions(p.width, p.height);
        closeModal('sizeModal');
      });
      list.appendChild(btn);
    });
  }

  /* ---------- 18. Local Project Save (My Designs) ---------- */
  function getSavedProjects() {
    try {
      const raw = localStorage.getItem(PROJECTS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function setSavedProjects(list) {
    localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(list));
  }

  function generateThumbnailDataUrl() {
    const prevZoom = canvas.getZoom();
    const active = canvas.getActiveObject();
    canvas.discardActiveObject();
    const thumbScale = Math.min(320 / state.width, 240 / state.height, 0.4);
    canvas.setZoom(thumbScale);
    canvas.setDimensions({ width: Math.round(state.width * thumbScale), height: Math.round(state.height * thumbScale) });
    canvas.renderAll();
    const url = canvas.toDataURL({ format: 'jpeg', quality: 0.72, multiplier: 1 });
    setCanvasZoom(prevZoom);
    if (active) canvas.setActiveObject(active);
    canvas.requestRenderAll();
    return url;
  }

  function saveCurrentProject() {
    saveCurrentPageData();
    const name = ($('projectNameInput').value || '').trim() || `Crafta Design ${new Date().toLocaleDateString()}`;
    const thumb = generateThumbnailDataUrl();
    const projects = getSavedProjects();
    projects.unshift({
      id: Date.now(),
      name,
      updatedAt: new Date().toLocaleString(),
      width: state.width,
      height: state.height,
      pages: state.pages,
      thumb
    });

    try {
      setSavedProjects(projects);
      $('projectNameInput').value = '';
      renderSavedProjects();
      showToast(t('toastSaved'));
    } catch {
      showToast(t('toastStorageFull'));
    }
  }

  function openSavedProject(proj) {
    state.pages = proj.pages && proj.pages.length ? proj.pages : [{ id: Date.now(), json: serializeCanvas() }];
    state.currentPageIndex = 0;
    updateCanvasDimensions(proj.width || 1080, proj.height || 1080);
    restoreFromJSON(state.pages[0].json, () => {
      resetHistory();
      renderPageTabs();
      closeModal('designsModal');
      showToast(t('toastLoaded'));
    });
  }

  function deleteSavedProject(id) {
    const filtered = getSavedProjects().filter((p) => p.id !== id);
    setSavedProjects(filtered);
    renderSavedProjects();
    showToast(t('toastDeleted'));
  }

  function renderSavedProjects() {
    const grid = $('savedProjectsList');
    const projects = getSavedProjects();
    grid.innerHTML = '';

    if (!projects.length) {
      grid.innerHTML = `<p class="panel-hint" style="grid-column:1/-1;">${escapeHtml(t('noSavedProjects'))}</p>`;
      return;
    }

    projects.forEach((p) => {
      const card = document.createElement('div');
      card.className = 'project-card';
      card.innerHTML = `
        <div class="project-thumb"><img src="${p.thumb}" alt="${escapeHtml(p.name)}" /></div>
        <div class="project-info">
          <div class="project-name">${escapeHtml(p.name)}</div>
          <div class="project-meta">${p.width}×${p.height} • ${(p.pages || []).length} ${t('pagesWord')}</div>
        </div>
        <div class="project-actions">
          <button type="button" class="btn btn-primary btn-xs flex-1" data-act="open">${escapeHtml(t('open'))}</button>
          <button type="button" class="btn btn-danger btn-xs" data-act="del">${escapeHtml(t('delete'))}</button>
        </div>
      `;
      card.querySelector('[data-act="open"]').addEventListener('click', () => openSavedProject(p));
      card.querySelector('[data-act="del"]').addEventListener('click', () => deleteSavedProject(p.id));
      grid.appendChild(card);
    });
  }

  /* ---------- 19. HD Export (PNG 2×, JPG 2×, Multi-Page PDF) ---------- */
  function triggerDownload(dataUrl, filename) {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function exportActivePageImage(format) {
    const prevZoom = canvas.getZoom();
    const prevBg = canvas.backgroundColor;
    canvas.discardActiveObject();
    canvas.setZoom(1);
    canvas.setDimensions({ width: state.width, height: state.height });
    if (format === 'jpeg' && !canvas.backgroundColor) {
      canvas.setBackgroundColor('#ffffff', () => {});
    }
    canvas.renderAll();

    const dataUrl = canvas.toDataURL({
      format,
      quality: 0.94,
      multiplier: 2
    });

    if (format === 'jpeg' && !prevBg) {
      canvas.setBackgroundColor(prevBg, () => {});
    }
    setCanvasZoom(prevZoom);

    const ext = format === 'jpeg' ? 'jpg' : 'png';
    triggerDownload(dataUrl, `crafta-page-${state.currentPageIndex + 1}.${ext}`);
    $('exportStatus').textContent = t('toastExportDone');
    showToast(t('toastExportDone'));
  }

  function renderPageJsonToJpeg(pageJson, width, height) {
    return new Promise((resolve) => {
      const tempEl = document.createElement('canvas');
      tempEl.width = width;
      tempEl.height = height;
      const staticCanvas = new fabric.StaticCanvas(tempEl, {
        width,
        height,
        backgroundColor: '#ffffff'
      });
      staticCanvas.loadFromJSON(pageJson, () => {
        if (!staticCanvas.backgroundColor) {
          staticCanvas.setBackgroundColor('#ffffff', () => {});
        }
        staticCanvas.renderAll();
        const url = staticCanvas.toDataURL({ format: 'jpeg', quality: 0.92, multiplier: 2 });
        staticCanvas.dispose();
        resolve(url);
      });
    });
  }

  async function exportMultiPagePdf() {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      showToast('jsPDF library failed to load.');
      return;
    }
    saveCurrentPageData();
    $('exportStatus').textContent = t('toastExportingPdf');

    const { jsPDF } = window.jspdf;
    const orientation = state.width >= state.height ? 'l' : 'p';
    const pdf = new jsPDF({
      orientation,
      unit: 'px',
      format: [state.width, state.height],
      hotfixes: ['px_scaling']
    });

    for (let i = 0; i < state.pages.length; i++) {
      const imgData = await renderPageJsonToJpeg(state.pages[i].json, state.width, state.height);
      if (i > 0) pdf.addPage([state.width, state.height], orientation);
      pdf.addImage(imgData, 'JPEG', 0, 0, state.width, state.height, undefined, 'FAST');
    }

    pdf.save(`crafta-design-${state.pages.length}pages.pdf`);
    $('exportStatus').textContent = t('toastExportDone');
    showToast(t('toastExportDone'));
  }

  /* ---------- 20. Drawer, Modals & Navigation Helpers ---------- */
  function openPanel(panelName) {
    const drawer = $('toolDrawer');
    const wasSame = state.activePanel === panelName && drawer.classList.contains('open');

    if (wasSame && window.innerWidth <= 900) {
      drawer.classList.remove('open');
      return;
    }

    state.activePanel = panelName;
    drawer.classList.add('open');
    $('drawerTitle').textContent = t(panelName);

    document.querySelectorAll('.nav-tool-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.panel === panelName);
    });
    document.querySelectorAll('.tool-panel').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `panel-${panelName}`);
    });

    if (panelName === 'layers') renderLayersList();
    setTimeout(fitCanvasToViewport, 220);
  }

  function closeDrawerOnMobile() {
    if (window.innerWidth <= 900) {
      $('toolDrawer').classList.remove('open');
    }
  }

  function openModal(id) {
    $(id).classList.remove('hidden');
    if (id === 'designsModal') renderSavedProjects();
    if (id === 'exportModal') $('exportStatus').textContent = '';
  }

  function closeModal(id) {
    $(id).classList.add('hidden');
  }

  /* ---------- 21. Duplicate & Delete Active Object ---------- */
  function duplicateActiveObject() {
    const obj = canvas.getActiveObject();
    if (!obj) return;
    obj.clone((cloned) => {
      canvas.discardActiveObject();
      cloned.set({
        left: (obj.left || 0) + 28,
        top: (obj.top || 0) + 28,
        evented: true
      });
      if (cloned.type === 'activeSelection') {
        cloned.canvas = canvas;
        cloned.forEachObject((o) => canvas.add(o));
        cloned.setCoords();
      } else {
        canvas.add(cloned);
      }
      canvas.setActiveObject(cloned);
      canvas.requestRenderAll();
    }, SERIALIZE_PROPS);
  }

  function deleteActiveObject() {
    const activeObjects = canvas.getActiveObjects();
    if (!activeObjects.length) return;
    canvas.discardActiveObject();
    activeObjects.forEach((o) => canvas.remove(o));
    canvas.requestRenderAll();
  }

  /* ---------- 22. Event Bindings ---------- */
  function bindEvents() {
    // Topbar
    $('btnUndo').addEventListener('click', undo);
    $('btnRedo').addEventListener('click', redo);
    $('btnCanvasSize').addEventListener('click', () => openModal('sizeModal'));
    $('btnMyDesigns').addEventListener('click', () => openModal('designsModal'));
    $('btnExport').addEventListener('click', () => openModal('exportModal'));

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
    });

    // Sidebar / Bottom Nav
    document.querySelectorAll('.nav-tool-btn').forEach((btn) => {
      btn.addEventListener('click', () => openPanel(btn.dataset.panel));
    });

    $('btnCloseDrawer').addEventListener('click', () => {
      $('toolDrawer').classList.remove('open');
      setTimeout(fitCanvasToViewport, 220);
    });

    // Text Panel
    $('btnAddHeading').addEventListener('click', () => addTextObject('heading'));
    $('btnAddSubheading').addEventListener('click', () => addTextObject('subheading'));
    $('btnAddBody').addEventListener('click', () => addTextObject('body'));

    $('textFontSelect').addEventListener('change', (e) => updateActiveText('fontFamily', e.target.value));
    $('textSizeInput').addEventListener('input', (e) => updateActiveText('fontSize', Math.max(8, Number(e.target.value) || 24)));
    $('textColorInput').addEventListener('input', (e) => updateActiveText('fill', e.target.value));

    $('btnTextBold').addEventListener('click', () => {
      const obj = canvas.getActiveObject();
      if (!isTextObject(obj)) return;
      const isBold = obj.fontWeight === 'bold' || obj.fontWeight >= 700;
      updateActiveText('fontWeight', isBold ? 'normal' : 'bold');
    });
    $('btnTextItalic').addEventListener('click', () => {
      const obj = canvas.getActiveObject();
      if (!isTextObject(obj)) return;
      updateActiveText('fontStyle', obj.fontStyle === 'italic' ? 'normal' : 'italic');
    });
    $('btnTextUnderline').addEventListener('click', () => {
      const obj = canvas.getActiveObject();
      if (!isTextObject(obj)) return;
      updateActiveText('underline', !obj.underline);
    });

    $('btnAlignLeft').addEventListener('click', () => updateActiveText('textAlign', 'left'));
    $('btnAlignCenter').addEventListener('click', () => updateActiveText('textAlign', 'center'));
    $('btnAlignRight').addEventListener('click', () => updateActiveText('textAlign', 'right'));

    $('textCharSpacing').addEventListener('input', (e) => {
      $('textCharSpacingVal').textContent = e.target.value;
      updateActiveText('charSpacing', Number(e.target.value));
    });
    $('textLineHeight').addEventListener('input', (e) => {
      $('textLineHeightVal').textContent = Number(e.target.value).toFixed(2);
      updateActiveText('lineHeight', Number(e.target.value));
    });
    $('textStrokeColor').addEventListener('input', (e) => updateActiveText('stroke', e.target.value));
    $('textStrokeWidth').addEventListener('input', (e) => {
      $('textStrokeWidthVal').textContent = e.target.value;
      updateActiveText('strokeWidth', Number(e.target.value));
    });

    $('textShadowToggle').addEventListener('change', updateActiveTextShadow);
    $('textShadowColor').addEventListener('input', updateActiveTextShadow);
    $('textShadowBlur').addEventListener('input', (e) => {
      $('textShadowBlurVal').textContent = e.target.value;
      updateActiveTextShadow();
    });

    // Photos Panel
    $('btnUploadPhoto').addEventListener('click', () => $('photoFileInput').click());
    $('photoFileInput').addEventListener('change', (e) => {
      handlePhotoUpload(e.target.files[0]);
      e.target.value = '';
    });

    $('photoBrightness').addEventListener('input', applyPhotoFiltersFromUI);
    $('photoContrast').addEventListener('input', applyPhotoFiltersFromUI);
    $('photoSaturation').addEventListener('input', applyPhotoFiltersFromUI);

    $('photoOpacity').addEventListener('input', (e) => {
      const img = getActiveImage();
      const val = parseFloat(e.target.value);
      $('photoOpacityVal').textContent = Math.round(val * 100) + '%';
      if (!img) return;
      img.set('opacity', val);
      canvas.requestRenderAll();
      saveHistorySnapshot();
    });

    $('btnPhotoGrayscale').addEventListener('click', () => {
      $('btnPhotoGrayscale').classList.toggle('active-toggle');
      applyPhotoFiltersFromUI();
    });
    $('btnPhotoSepia').addEventListener('click', () => {
      $('btnPhotoSepia').classList.toggle('active-toggle');
      applyPhotoFiltersFromUI();
    });
    $('btnPhotoFlipH').addEventListener('click', () => {
      const img = getActiveImage();
      if (!img) return showToast(t('toastSelectPhoto'));
      img.set('flipX', !img.flipX);
      canvas.requestRenderAll();
      saveHistorySnapshot();
    });
    $('btnPhotoFlipV').addEventListener('click', () => {
      const img = getActiveImage();
      if (!img) return showToast(t('toastSelectPhoto'));
      img.set('flipY', !img.flipY);
      canvas.requestRenderAll();
      saveHistorySnapshot();
    });

    $('photoRadius').addEventListener('input', (e) => {
      const r = Number(e.target.value);
      $('photoRadiusVal').textContent = r;
      applyPhotoRoundedMask(r);
    });

    $('photoBorderColor').addEventListener('input', (e) => {
      const img = getActiveImage();
      if (!img) return;
      img.set({ stroke: e.target.value, strokeUniform: true });
      canvas.requestRenderAll();
      saveHistorySnapshot();
    });
    $('photoBorderWidth').addEventListener('input', (e) => {
      const w = Number(e.target.value);
      $('photoBorderWidthVal').textContent = w;
      const img = getActiveImage();
      if (!img) return;
      img.set({ stroke: $('photoBorderColor').value, strokeWidth: w, strokeUniform: true });
      canvas.requestRenderAll();
      saveHistorySnapshot();
    });

    $('btnPhotoReset').addEventListener('click', () => {
      const img = getActiveImage();
      if (!img) return showToast(t('toastSelectPhoto'));
      img.filters = [];
      img.applyFilters();
      img.set({ opacity: 1, flipX: false, flipY: false, strokeWidth: 0, clipPath: null, craftaRadius: 0 });
      canvas.requestRenderAll();
      syncPhotoPanelFromImage(img);
      saveHistorySnapshot();
    });

    // Background Panel
    $('bgSolidColor').addEventListener('input', (e) => setSolidBackground(e.target.value));
    $('btnUploadBg').addEventListener('click', () => $('bgFileInput').click());
    $('bgFileInput').addEventListener('change', (e) => {
      handleBgImageUpload(e.target.files[0]);
      e.target.value = '';
    });
    $('btnClearBgImage').addEventListener('click', () => {
      canvas.setBackgroundImage(null, () => {
        canvas.requestRenderAll();
        saveHistorySnapshot();
      });
    });

    // Context Properties Bar
    $('ctxColor').addEventListener('input', (e) => {
      const obj = canvas.getActiveObject();
      if (!obj) return;
      setObjectPrimaryColor(obj, e.target.value);
      saveHistorySnapshot();
    });
    $('ctxStrokeColor').addEventListener('input', (e) => {
      const obj = canvas.getActiveObject();
      if (!obj) return;
      setObjectStrokeColor(obj, e.target.value);
      saveHistorySnapshot();
    });
    $('ctxFont').addEventListener('change', (e) => updateActiveText('fontFamily', e.target.value));
    $('ctxSize').addEventListener('input', (e) => updateActiveText('fontSize', Math.max(8, Number(e.target.value) || 24)));
    $('ctxOpacity').addEventListener('input', (e) => {
      const obj = canvas.getActiveObject();
      if (!obj) return;
      obj.set('opacity', parseFloat(e.target.value));
      canvas.requestRenderAll();
      saveHistorySnapshot();
    });
    $('ctxForward').addEventListener('click', () => {
      const obj = canvas.getActiveObject();
      if (!obj) return;
      canvas.bringForward(obj);
      canvas.requestRenderAll();
      saveHistorySnapshot();
      renderLayersList();
    });
    $('ctxBackward').addEventListener('click', () => {
      const obj = canvas.getActiveObject();
      if (!obj) return;
      canvas.sendBackwards(obj);
      canvas.requestRenderAll();
      saveHistorySnapshot();
      renderLayersList();
    });
    $('ctxDuplicate').addEventListener('click', duplicateActiveObject);
    $('ctxLock').addEventListener('click', () => toggleObjectLock(canvas.getActiveObject()));
    $('ctxDelete').addEventListener('click', deleteActiveObject);

    // Multi-Page & Zoom Footer
    $('btnAddPage').addEventListener('click', addPage);
    $('btnDuplicatePage').addEventListener('click', duplicatePage);
    $('btnDeletePage').addEventListener('click', deletePage);

    $('btnZoomIn').addEventListener('click', () => setCanvasZoom(state.zoom + 0.1));
    $('btnZoomOut').addEventListener('click', () => setCanvasZoom(state.zoom - 0.1));
    $('btnZoomFit').addEventListener('click', fitCanvasToViewport);

    // Modals
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.classList.add('hidden');
      });
    });

    $('btnApplyCustomSize').addEventListener('click', () => {
      const w = parseInt($('customWidth').value, 10);
      const h = parseInt($('customHeight').value, 10);
      if (isNaN(w) || isNaN(h) || w < 200 || h < 200 || w > 4000 || h > 4000) {
        showToast(t('toastInvalidSize'));
        return;
      }
      updateCanvasDimensions(w, h);
      closeModal('sizeModal');
    });

    $('btnSaveProject').addEventListener('click', saveCurrentProject);
    $('btnExportPng').addEventListener('click', () => exportActivePageImage('png'));
    $('btnExportJpg').addEventListener('click', () => exportActivePageImage('jpeg'));
    $('btnExportPdf').addEventListener('click', exportMultiPagePdf);

    // Keyboard Shortcuts
    window.addEventListener('keydown', (e) => {
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      const active = canvas && canvas.getActiveObject();
      if (active && active.isEditing) return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo(); else undo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        redo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        duplicateActiveObject();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (active) {
          e.preventDefault();
          deleteActiveObject();
        }
      }
    });

    // Responsive Resize
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(fitCanvasToViewport, 120);
    });
  }

  /* ---------- 23. Bootstrap App ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    initCanvas();
    initBackgroundPanel();
    bindEvents();
    applyLanguage(state.lang);

    // On mobile, start with drawer closed so canvas is immediately visible
    if (window.innerWidth <= 900) {
      $('toolDrawer').classList.remove('open');
      setTimeout(fitCanvasToViewport, 80);
    }
  });
})();
