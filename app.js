/* =========================================================
   Crafta (v2) — Indian Graphic Design Studio
   Fabric.js 5.3.1 + jsPDF 2.5.1 + Iconify + Wikimedia + Firebase
   EN / বাংলা / हिन्दी | Zero-Payout Community + Solo Admin Panel
   ========================================================= */

(function () {
  'use strict';

  /* ---------- 1. 3-Language Dictionary (EN / BN / HI) ---------- */
  const I18N = {
    en: {
      undo: 'Undo', redo: 'Redo', myDesigns: 'My Designs', export: 'Export',
      shareDesign: 'Share Design', adminPanel: 'Admin Panel',
      templates: 'Templates', text: 'Text', photos: 'Photos',
      elements: 'Elements', background: 'Background', layers: 'Layers',
      addHeading: 'Add Heading', addSubheading: 'Add Subheading', addBody: 'Add Body Text',
      textStyling: 'Text Styling', fontFamily: 'Font Family', fontSize: 'Size',
      color: 'Color', stroke: 'Stroke', letterSpacing: 'Letter Spacing',
      lineSpacing: 'Line Spacing', outlineColor: 'Outline', outlineWidth: 'Outline Width',
      dropShadow: 'Drop Shadow', shadowColor: 'Shadow', shadowBlur: 'Blur',
      uploadAndEdit: 'Upload & Edit', freePhotos: 'Free Photos',
      uploadPhoto: 'Upload Photo', photoAdjustments: 'Photo Adjustments',
      brightness: 'Brightness', contrast: 'Contrast', saturation: 'Saturation',
      opacity: 'Opacity', grayscale: 'Grayscale', sepia: 'Sepia',
      flipH: 'Flip H', flipV: 'Flip V', roundedMask: 'Rounded Corners',
      borderColor: 'Border', borderWidth: 'Border Width', resetFilters: 'Reset Photo',
      stockSearchPlaceholder: 'Search flowers, food, wedding...',
      iconSearchPlaceholder: 'Search 200k+ SVG icons...',
      search: 'Search', searchVectorIcons: 'Search Free Vector Icons',
      fillColor: 'Fill Color', strokeColor: 'Stroke Color',
      shapes: 'Shapes', stickersIcons: 'Quick SVG Icons', communityStickers: 'Community Stickers',
      solidColor: 'Solid Color', gradients: 'Curated Gradients',
      bgImage: 'Background Image', uploadBgImage: 'Upload Background Image',
      removeBgImage: 'Remove Background Image',
      layersHint: 'Manage order, lock, visibility, or remove objects.',
      bringForward: 'Bring Forward', sendBackward: 'Send Backward',
      bringToFront: 'Bring to Front', sendToBack: 'Send to Back',
      duplicate: 'Duplicate', lock: 'Lock / Unlock', delete: 'Delete',
      addPage: '+ Add Page', pageLabel: 'Page', fit: 'Fit',
      canvasSize: 'Canvas Size', customSize: 'Custom Size (px)',
      width: 'Width', height: 'Height', apply: 'Apply',
      projectNamePlaceholder: 'Enter project name...', saveProject: 'Save Project',
      open: 'Open', noSavedProjects: 'No saved projects yet. Save your current design above.',
      exportDesign: 'Export Design',
      exportHint: 'Download your current page in crisp HD or export all pages as a single PDF.',
      downloadPng: 'HD PNG (2×)', downloadPngSub: 'Active page • Crisp high resolution',
      downloadJpg: 'HD JPG (2×)', downloadJpgSub: 'Active page • Lightweight for sharing',
      downloadPdf: 'Multi-Page PDF', downloadPdfSub: 'All pages combined • Print ready',
      noLayers: 'No layers on this page yet.', pagesWord: 'pages',
      allSub: 'All',
      // 4 Main Categories
      catFestivals: 'Festivals & Occasions',
      catBusiness: 'Business',
      catSocial: 'Social Media',
      catEducation: 'Education',
      // Sub-options
      subWedding: 'Wedding (বিয়ে)',
      subWeddingMenu: 'Wedding Menu Card',
      subAnnaprashan: 'Annaprashan',
      subDurgaPuja: 'Durga Puja',
      subKaliDiwali: 'Kali Puja / Diwali',
      subSaraswati: 'Saraswati Puja',
      subBirthday: 'Birthday',
      subGrihaPravesh: 'Griha Pravesh',
      subNewYear: 'Poila Boishakh / National',
      subVisitingCard: 'Visiting Card',
      subBusinessLogo: 'Business Logo',
      subShopOffer: 'Shop Offer Poster',
      subRestMenu: 'Shop / Food Menu',
      subPresentation: 'Presentation Slide',
      subYtThumb: 'YouTube Thumbnail',
      subFbFeed: 'Facebook Feed',
      subFbSquare: 'Facebook Square',
      subFbCover: 'Facebook Cover',
      subIgSquare: 'Instagram Square',
      subIgPortrait: 'Instagram 4:5',
      subIgStory: 'Instagram Story / Reels',
      subWaStatus: 'WhatsApp Status',
      subProjectFront: 'Project Front Page',
      subCertificate: 'Certificate / Award',
      subCoaching: 'Coaching Poster',
      subStudentId: 'Student ID Card',
      subTimetable: 'Class Timetable',
      // Community & Admin
      shareToCommunity: 'Share to Community',
      communityZeroPayoutNote: 'Contribute templates or stickers for free community credit & recognition ("Designed by Your Name"). No payouts or commissions.',
      shareCurrentCanvas: 'Current Canvas',
      shareUploadImage: 'Upload Card / Sticker',
      chooseImageFile: 'Choose PNG / JPG File',
      itemType: 'Item Type',
      typeTemplateCard: 'Card / Template Background',
      typeSticker: 'Sticker / Element',
      designTitle: 'Design Title',
      designTitlePlaceholder: 'e.g., Royal Bengali Wedding Card',
      category: 'Category', subCategory: 'Sub-Option',
      creatorName: 'Creator Name', creatorCity: 'City (Optional)',
      submitForReview: 'Submit for Community Review',
      designedBy: 'Designed by',
      adminPinHint: 'Enter Admin PIN to manage templates, moderation, and Firebase Cloud Sync (Default: 1234).',
      unlock: 'Unlock', wrongPin: 'Incorrect PIN. Default is 1234.',
      adminDirectUpload: 'Direct Upload', adminModeration: 'Moderation', adminCloudSync: 'Cloud Sync',
      attachTextPlaceholders: 'Editable Text Overlay',
      phNone: 'None (Image Only)', phWeddingBn: 'Bengali Wedding Text',
      phMenuBn: 'Wedding Menu Text', phSchoolFront: 'School Front Page Fields',
      phOffer: 'Shop Offer Headline', phCert: 'Certificate Fields',
      creatorCreditOptional: 'Credit (Optional)',
      publishLive: 'Publish Live Immediately',
      publishedLiveItems: 'Published Live Items',
      moderationHint: 'Approve community submissions to publish them live with creator credit, or reject/delete in 1 tap.',
      approve: 'Approve', reject: 'Reject', preview: 'Preview',
      noPendingMod: 'No pending community submissions.',
      noPublishedItems: 'No custom admin/community items published yet.',
      firebaseConfigLabel: 'Firebase Web Config JSON (Firestore Cloud Sync)',
      connectFirebase: 'Save & Connect Cloud', syncNow: 'Sync Now',
      disconnectCloud: 'Disconnect Cloud (Offline Mode)',
      optionalStockKeys: 'Optional Stock Photo API Keys',
      saveKeys: 'Save API Keys', changeAdminPin: 'Change Admin PIN', updatePin: 'Update PIN',
      localMode: 'Local Mode', cloudSynced: 'Cloud Synced',
      // Shapes & Icons
      shRect: 'Rectangle', shRound: 'Rounded', shCircle: 'Circle',
      shTriangle: 'Triangle', shStar: 'Star', shArrow: 'Arrow',
      shLine: 'Line', shBadge: 'Offer Badge',
      icPhone: 'Phone', icWhatsapp: 'WhatsApp', icLocation: 'Location',
      icCrown: 'Crown', icHeart: 'Heart', icCheck: 'Checkmark', icSparkle: 'Sparkle',
      // Toasts
      toastSaved: 'Project saved to My Designs',
      toastLoaded: 'Project loaded',
      toastDeleted: 'Deleted',
      toastLastPage: 'Cannot delete the only page',
      toastExportingPdf: 'Generating Multi-Page PDF...',
      toastExportDone: 'Export complete!',
      toastStorageFull: 'Storage limit reached. Delete old items or connect Firebase.',
      toastInvalidSize: 'Enter width and height between 200 and 4000 px',
      toastSelectPhoto: 'Select a photo on canvas first',
      toastSubmitted: 'Submitted! Waiting for Admin approval.',
      toastPublished: 'Published live!',
      toastApproved: 'Approved & published with creator credit!',
      toastCloudConnected: 'Firebase Cloud Sync connected!',
      toastCloudDisconnected: 'Switched to Local Offline Mode',
      toastInvalidJson: 'Invalid Firebase JSON config',
      toastPinUpdated: 'Admin PIN updated',
      toastKeysSaved: 'API keys saved',
      toastFillRequired: 'Please fill title and required fields',
      searching: 'Searching...',
      noResults: 'No results found. Try another keyword.'
    },
    bn: {
      undo: 'আনডু', redo: 'রিডু', myDesigns: 'আমার ডিজাইন', export: 'এক্সপোর্ট',
      shareDesign: 'ডিজাইন শেয়ার', adminPanel: 'অ্যাডমিন প্যানেল',
      templates: 'টেমপ্লেট', text: 'টেক্সট', photos: 'ছবি',
      elements: 'এলিমেন্ট', background: 'ব্যাকগ্রাউন্ড', layers: 'লেয়ার',
      addHeading: 'হেডিং যোগ করুন', addSubheading: 'সাব-হেডিং যোগ করুন', addBody: 'সাধারণ টেক্সট যোগ করুন',
      textStyling: 'টেক্সট স্টাইলিং', fontFamily: 'ফন্ট', fontSize: 'সাইজ',
      color: 'রঙ', stroke: 'স্ট্রোক', letterSpacing: 'অক্ষরের ফাঁক',
      lineSpacing: 'লাইনের ফাঁক', outlineColor: 'আউটলাইন', outlineWidth: 'আউটলাইন প্রস্থ',
      dropShadow: 'ড্রপ শ্যাডো', shadowColor: 'ছায়ার রঙ', shadowBlur: 'ব্লার',
      uploadAndEdit: 'আপলোড ও এডিট', freePhotos: 'ফ্রি ছবি',
      uploadPhoto: 'ছবি আপলোড করুন', photoAdjustments: 'ছবি এডিটিং',
      brightness: 'উজ্জ্বলতা', contrast: 'কনট্রাস্ট', saturation: 'স্যাচুরেশন',
      opacity: 'অস্বচ্ছতা', grayscale: 'সাদাকালো', sepia: 'সেপিয়া',
      flipH: 'ডানে-বামে ফ্লিপ', flipV: 'উপরে-নিচে ফ্লিপ', roundedMask: 'গোল কোণা',
      borderColor: 'বর্ডার রঙ', borderWidth: 'বর্ডার প্রস্থ', resetFilters: 'রিসেট করুন',
      stockSearchPlaceholder: 'ফুল, খাবার, বিয়ে খুঁজুন...',
      iconSearchPlaceholder: '২ লক্ষ+ SVG আইকন খুঁজুন...',
      search: 'খুঁজুন', searchVectorIcons: 'ফ্রি ভেক্টর আইকন খুঁজুন',
      fillColor: 'ফিল রঙ', strokeColor: 'স্ট্রোক রঙ',
      shapes: 'শেপসমূহ', stickersIcons: 'কুইক SVG আইকন', communityStickers: 'কমিউনিটি স্টিকার',
      solidColor: 'একক রঙ', gradients: 'গ্রেডিয়েন্ট',
      bgImage: 'ব্যাকগ্রাউন্ড ছবি', uploadBgImage: 'ব্যাকগ্রাউন্ড ছবি আপলোড',
      removeBgImage: 'ব্যাকগ্রাউন্ড ছবি সরান',
      layersHint: 'লেয়ারের ক্রম, লক, হাইড বা ডিলিট পরিচালনা করুন।',
      bringForward: 'এক ধাপ উপরে', sendBackward: 'এক ধাপ নিচে',
      bringToFront: 'সবার উপরে', sendToBack: 'সবার নিচে',
      duplicate: 'কপি করুন', lock: 'লক / আনলক', delete: 'মুছুন',
      addPage: '+ নতুন পেজ', pageLabel: 'পেজ', fit: 'ফিট',
      canvasSize: 'ক্যানভাস সাইজ', customSize: 'কাস্টম সাইজ (px)',
      width: 'প্রস্থ', height: 'উচ্চতা', apply: 'প্রয়োগ করুন',
      projectNamePlaceholder: 'প্রজেক্টের নাম লিখুন...', saveProject: 'সেভ করুন',
      open: 'খুলুন', noSavedProjects: 'এখনো কোনো ডিজাইন সেভ করা হয়নি।',
      exportDesign: 'ডিজাইন এক্সপোর্ট',
      exportHint: 'বর্তমান পেজটি HD কোয়ালিটিতে বা সব পেজ একসাথে PDF হিসেবে ডাউনলোড করুন।',
      downloadPng: 'HD PNG (2×)', downloadPngSub: 'বর্তমান পেজ • উচ্চ রেজোলিউশন',
      downloadJpg: 'HD JPG (2×)', downloadJpgSub: 'বর্তমান পেজ • শেয়ারের জন্য উপযোগী',
      downloadPdf: 'মাল্টি-পেজ PDF', downloadPdfSub: 'সব পেজ একসাথে • প্রিন্টের জন্য প্রস্তুত',
      noLayers: 'এই পেজে কোনো লেয়ার নেই।', pagesWord: 'পেজ',
      allSub: 'সবগুলো',
      catFestivals: 'উৎসব ও অনুষ্ঠান',
      catBusiness: 'ব্যবসা ও দোকান',
      catSocial: 'সোশ্যাল মিডিয়া',
      catEducation: 'শিক্ষা ও স্কুল',
      subWedding: 'বিয়ে (Wedding)',
      subWeddingMenu: 'বিয়ে ও প্রীতিভোজ মেনু',
      subAnnaprashan: 'অন্নপ্রাশন',
      subDurgaPuja: 'দুর্গাপূজা',
      subKaliDiwali: 'কালীপূজা / দীপাবলি',
      subSaraswati: 'সরস্বতী পূজা',
      subBirthday: 'জন্মদিন',
      subGrihaPravesh: 'গৃহপ্রবেশ',
      subNewYear: 'পহেলা বৈশাখ / জাতীয় দিবস',
      subVisitingCard: 'ভিজিটিং কার্ড',
      subBusinessLogo: 'বিজনেস লোগো',
      subShopOffer: 'দোকানের অফার পোস্টার',
      subRestMenu: 'রেস্টুরেন্ট / দামের তালিকা',
      subPresentation: 'প্রেজেন্টেশন স্লাইড',
      subYtThumb: 'ইউটিউব থাম্বনেইল',
      subFbFeed: 'ফেসবুক ফিড পোস্ট',
      subFbSquare: 'ফেসবুক স্কয়ার',
      subFbCover: 'ফেসবুক কভার',
      subIgSquare: 'ইনস্টাগ্রাম স্কয়ার',
      subIgPortrait: 'ইনস্টাগ্রাম ৪:৫',
      subIgStory: 'ইনস্টাগ্রাম স্টোরি / রিলস',
      subWaStatus: 'হোয়াটসঅ্যাপ স্ট্যাটাস',
      subProjectFront: 'প্রজেক্ট ফ্রন্ট পেজ',
      subCertificate: 'সার্টিফিকেট / পুরস্কার',
      subCoaching: 'কোচিং / টিউশন পোস্টার',
      subStudentId: 'স্টুডেন্ট আইডি কার্ড',
      subTimetable: 'ক্লাস রুটিন',
      shareToCommunity: 'কমিউনিটিতে শেয়ার করুন',
      communityZeroPayoutNote: 'বিনামূল্যে কমিউনিটিতে ডিজাইন শেয়ার করুন ও নিজের নামের ক্রেডিট ("Designed by ...") পান। কোনো টাকা বা কমিশন নেই।',
      shareCurrentCanvas: 'বর্তমান ক্যানভাস',
      shareUploadImage: 'কার্ড / স্টিকার আপলোড',
      chooseImageFile: 'PNG / JPG ফাইল বেছে নিন',
      itemType: 'ধরন',
      typeTemplateCard: 'কার্ড / টেমপ্লেট ব্যাকগ্রাউন্ড',
      typeSticker: 'স্টিকার / এলিমেন্ট',
      designTitle: 'ডিজাইনের নাম',
      designTitlePlaceholder: 'যেমন: বাঙালি বিয়ের কার্ড',
      category: 'ক্যাটাগরি', subCategory: 'সাব-অপশন',
      creatorName: 'আপনার নাম', creatorCity: 'শহর (ঐচ্ছিক)',
      submitForReview: 'রিভিউ-এর জন্য জমা দিন',
      designedBy: 'ডিজাইন করেছেন',
      adminPinHint: 'অ্যাডমিন প্যানেল খুলতে পিন দিন (ডিফল্ট: 1234)।',
      unlock: 'আনলক', wrongPin: 'ভুল পিন! ডিফল্ট পিন 1234।',
      adminDirectUpload: 'সরাসরি আপলোড', adminModeration: 'মডারেশন', adminCloudSync: 'ক্লাউড সিঙ্ক',
      attachTextPlaceholders: 'এডিটেবল টেক্সট ওভারলে',
      phNone: 'কিছুই না (শুধু ছবি)', phWeddingBn: 'বাংলা বিয়ের টেক্সট',
      phMenuBn: 'বিয়ের মেনু টেক্সট', phSchoolFront: 'স্কুল প্রজেক্ট ফ্রন্ট পেজ',
      phOffer: 'দোকানের অফার হেডিং', phCert: 'সার্টিফিকেট টেক্সট',
      creatorCreditOptional: 'ক্রেডিট (ঐচ্ছিক)',
      publishLive: 'এখনই লাইভ পাবলিশ করুন',
      publishedLiveItems: 'লাইভ পাবলিশ করা আইটেম',
      moderationHint: 'কমিউনিটি ডিজাইন ১ ট্যাপে অনুমোদন করুন বা বাতিল করুন।',
      approve: 'অনুমোদন', reject: 'বাতিল', preview: 'দেখুন',
      noPendingMod: 'কোনো পেন্ডিং ডিজাইন নেই।',
      noPublishedItems: 'এখনো কোনো কাস্টম আইটেম পাবলিশ হয়নি।',
      firebaseConfigLabel: 'Firebase Web Config JSON (ক্লাউড সিঙ্ক)',
      connectFirebase: 'সেভ ও কানেক্ট করুন', syncNow: 'এখনই সিঙ্ক করুন',
      disconnectCloud: 'ক্লাউড বিচ্ছিন্ন করুন (অফলাইন)',
      optionalStockKeys: 'ঐচ্ছিক স্টক ফটো API Key',
      saveKeys: 'কী সেভ করুন', changeAdminPin: 'অ্যাডমিন পিন পরিবর্তন', updatePin: 'পিন আপডেট',
      localMode: 'লোকাল মোড', cloudSynced: 'ক্লাউড সিঙ্কড',
      shRect: 'আয়তক্ষেত্র', shRound: 'গোল বাক্স', shCircle: 'বৃত্ত',
      shTriangle: 'ত্রিভুজ', shStar: 'তারা', shArrow: 'তীর',
      shLine: 'রেখা', shBadge: 'অফার ব্যাজ',
      icPhone: 'ফোন', icWhatsapp: 'হোয়াটসঅ্যাপ', icLocation: 'লোকেশন',
      icCrown: 'মুকুট', icHeart: 'হৃদয়', icCheck: 'টিক', icSparkle: 'ঝলক',
      toastSaved: 'ডিজাইনটি সেভ হয়েছে',
      toastLoaded: 'ডিজাইন লোড হয়েছে',
      toastDeleted: 'মুছে ফেলা হয়েছে',
      toastLastPage: 'একমাত্র পেজটি মুছে ফেলা যাবে না',
      toastExportingPdf: 'মাল্টি-পেজ PDF তৈরি হচ্ছে...',
      toastExportDone: 'ডাউনলোড সম্পন্ন হয়েছে!',
      toastStorageFull: 'স্টোরেজ পূর্ণ। পুরনো ডিজাইন মুছুন বা Firebase যুক্ত করুন।',
      toastInvalidSize: '২০০ থেকে ৪০০০ পিক্সেলের মধ্যে সাইজ দিন',
      toastSelectPhoto: 'প্রথমে ক্যানভাস থেকে একটি ছবি সিলেক্ট করুন',
      toastSubmitted: 'জমা হয়েছে! অ্যাডমিন অনুমোদনের পর লাইভ হবে।',
      toastPublished: 'লাইভ পাবলিশ হয়েছে!',
      toastApproved: 'অনুমোদিত ও লাইভ হয়েছে!',
      toastCloudConnected: 'Firebase ক্লাউড সিঙ্ক যুক্ত হয়েছে!',
      toastCloudDisconnected: 'অফলাইন লোকাল মোডে ফিরে গেছে',
      toastInvalidJson: 'সঠিক Firebase JSON কনফিগ দিন',
      toastPinUpdated: 'অ্যাডমিন পিন আপডেট হয়েছে',
      toastKeysSaved: 'API কী সেভ হয়েছে',
      toastFillRequired: 'অনুগ্রহ করে নাম ও প্রয়োজনীয় তথ্য দিন',
      searching: 'খোঁজা হচ্ছে...',
      noResults: 'কোনো ফলাফল পাওয়া যায়নি।'
    },
    hi: {
      undo: 'अनडू', redo: 'रीडू', myDesigns: 'मेरे डिज़ाइन', export: 'एक्सपोर्ट',
      shareDesign: 'डिज़ाइन शेयर', adminPanel: 'एडमिन पैनल',
      templates: 'टेम्पलेट्स', text: 'टेक्स्ट', photos: 'फ़ोटो',
      elements: 'एलिमेंट्स', background: 'बैकग्राउंड', layers: 'लेयर्स',
      addHeading: 'हेडिंग जोड़ें', addSubheading: 'सब-हेडिंग जोड़ें', addBody: 'बॉडी टेक्स्ट जोड़ें',
      textStyling: 'टेक्स्ट स्टाइलिंग', fontFamily: 'फ़ॉन्ट', fontSize: 'साइज़',
      color: 'रंग', stroke: 'स्ट्रोक', letterSpacing: 'अक्षर दूरी',
      lineSpacing: 'लाइन दूरी', outlineColor: 'आउटलाइन', outlineWidth: 'आउटलाइन मोटाई',
      dropShadow: 'ड्रॉप शैडो', shadowColor: 'छाया रंग', shadowBlur: 'ब्लर',
      uploadAndEdit: 'अपलोड व एडिट', freePhotos: 'फ्री फ़ोटो',
      uploadPhoto: 'फ़ोटो अपलोड करें', photoAdjustments: 'फ़ोटो एडिटिंग',
      brightness: 'चमक', contrast: 'कंट्रास्ट', saturation: 'सैचुरेशन',
      opacity: 'अपारदर्शिता', grayscale: 'ग्रेस्केल', sepia: 'सेपिया',
      flipH: 'हॉरिज़ॉन्टल फ़्लिप', flipV: 'वर्टिकल फ़्लिप', roundedMask: 'गोल कोने',
      borderColor: 'बॉर्डर रंग', borderWidth: 'बॉर्डर मोटाई', resetFilters: 'फ़ोटो रीसेट करें',
      stockSearchPlaceholder: 'फूल, खाना, शादी खोजें...',
      iconSearchPlaceholder: '2 लाख+ SVG आइकन खोजें...',
      search: 'खोजें', searchVectorIcons: 'फ्री वेक्टर आइकन खोजें',
      fillColor: 'भराव रंग', strokeColor: 'स्ट्रोक रंग',
      shapes: 'आकार', stickersIcons: 'क्विक SVG आइकन', communityStickers: 'कम्युनिटी स्टिकर',
      solidColor: 'सॉलिड रंग', gradients: 'ग्रेडिएंट्स',
      bgImage: 'बैकग्राउंड इमेज', uploadBgImage: 'बैकग्राउंड इमेज अपलोड करें',
      removeBgImage: 'बैकग्राउंड इमेज हटाएं',
      layersHint: 'ऑब्जेक्ट्स का क्रम, लॉक, दृश्यता या डिलीट प्रबंधित करें।',
      bringForward: 'आगे लाएं', sendBackward: 'पीछे भेजें',
      bringToFront: 'सबसे आगे', sendToBack: 'सबसे पीछे',
      duplicate: 'डुप्लिकेट', lock: 'लॉक / अनलॉक', delete: 'हटाएं',
      addPage: '+ नया पेज', pageLabel: 'पेज', fit: 'फ़िट',
      canvasSize: 'कैनवास साइज़', customSize: 'कस्टम साइज़ (px)',
      width: 'चौड़ाई', height: 'ऊँचाई', apply: 'लागू करें',
      projectNamePlaceholder: 'प्रोजेक्ट का नाम लिखें...', saveProject: 'सेव करें',
      open: 'खोलें', noSavedProjects: 'अभी कोई सेव प्रोजेक्ट नहीं है।',
      exportDesign: 'डिज़ाइन एक्सपोर्ट करें',
      exportHint: 'वर्तमान पेज को HD में या सभी पेजों को एक PDF में डाउनलोड करें।',
      downloadPng: 'HD PNG (2×)', downloadPngSub: 'वर्तमान पेज • उच्च रिज़ॉल्यूशन',
      downloadJpg: 'HD JPG (2×)', downloadJpgSub: 'वर्तमान पेज • शेयर के लिए हल्का',
      downloadPdf: 'मल्टी-पेज PDF', downloadPdfSub: 'सभी पेज एक साथ • प्रिंट रेडी',
      noLayers: 'इस पेज पर अभी कोई लेयर नहीं है।', pagesWord: 'पेज',
      allSub: 'सभी',
      catFestivals: 'त्योहार और अवसर',
      catBusiness: 'बिज़नेस और दुकान',
      catSocial: 'सोशल मीडिया',
      catEducation: 'शिक्षा और स्कूल',
      subWedding: 'शादी (Wedding)',
      subWeddingMenu: 'शादी मेनू कार्ड',
      subAnnaprashan: 'अन्नप्राशन',
      subDurgaPuja: 'दुर्गा पूजा',
      subKaliDiwali: 'काली पूजा / दिवाली',
      subSaraswati: 'सरस्वती पूजा',
      subBirthday: 'जन्मदिन',
      subGrihaPravesh: 'गृह प्रवेश',
      subNewYear: 'नव वर्ष / राष्ट्रीय दिवस',
      subVisitingCard: 'विज़िटिंग कार्ड',
      subBusinessLogo: 'बिज़नेस लोगो',
      subShopOffer: 'शॉप ऑफ़र पोस्टर',
      subRestMenu: 'रेस्टोरेंट / रेट लिस्ट',
      subPresentation: 'प्रेज़ेंटेशन स्लाइड',
      subYtThumb: 'यूट्यूब थंबनेल',
      subFbFeed: 'फ़ेसबुक फ़ीड पोस्ट',
      subFbSquare: 'फ़ेसबुक स्क्वायर',
      subFbCover: 'फ़ेसबुक कवर',
      subIgSquare: 'इंस्टाग्राम स्क्वायर',
      subIgPortrait: 'इंस्टाग्राम 4:5',
      subIgStory: 'इंस्टाग्राम स्टोरी / रील्स',
      subWaStatus: 'व्हाट्सएप स्टेटस',
      subProjectFront: 'प्रोजेक्ट फ्रंट पेज',
      subCertificate: 'सर्टिफिकेट / पुरस्कार',
      subCoaching: 'कोचिंग पोस्टर',
      subStudentId: 'स्टूडेंट आईडी कार्ड',
      subTimetable: 'क्लास टाइमटेबल',
      shareToCommunity: 'कम्युनिटी में शेयर करें',
      communityZeroPayoutNote: 'मुफ्त कम्युनिटी क्रेडिट और पहचान ("Designed by ...") के लिए अपने डिज़ाइन शेयर करें। कोई पैसा या कमीशन नहीं।',
      shareCurrentCanvas: 'वर्तमान कैनवास',
      shareUploadImage: 'कार्ड / स्टिकर अपलोड',
      chooseImageFile: 'PNG / JPG फ़ाइल चुनें',
      itemType: 'प्रकार',
      typeTemplateCard: 'कार्ड / टेम्पलेट बैकग्राउंड',
      typeSticker: 'स्टिकर / एलिमेंट',
      designTitle: 'डिज़ाइन का नाम',
      designTitlePlaceholder: 'जैसे: रॉयल शादी कार्ड',
      category: 'श्रेणी', subCategory: 'सब-ऑप्शन',
      creatorName: 'आपका नाम', creatorCity: 'शहर (वैकल्पिक)',
      submitForReview: 'रिव्यू के लिए भेजें',
      designedBy: 'डिज़ाइन किया',
      adminPinHint: 'एडमिन पैनल खोलने के लिए PIN दर्ज करें (डिफ़ॉल्ट: 1234)।',
      unlock: 'अनलॉक', wrongPin: 'गलत PIN! डिफ़ॉल्ट 1234 है।',
      adminDirectUpload: 'सीधा अपलोड', adminModeration: 'मॉडरेशन', adminCloudSync: 'क्लाउड सिंक',
      attachTextPlaceholders: 'एडिटेबल टेक्स्ट ओवरले',
      phNone: 'कोई नहीं (केवल इमेज)', phWeddingBn: 'शादी कार्ड टेक्स्ट',
      phMenuBn: 'शादी मेनू टेक्स्ट', phSchoolFront: 'स्कूल फ्रंट पेज फ़ील्ड्स',
      phOffer: 'शॉप ऑफ़र हेडलाइन', phCert: 'सर्टिफिकेट फ़ील्ड्स',
      creatorCreditOptional: 'क्रेडिट (वैकल्पिक)',
      publishLive: 'तुरंत लाइव पब्लिश करें',
      publishedLiveItems: 'लाइव पब्लिश आइटम',
      moderationHint: 'कम्युनिटी डिज़ाइन को 1 टैप में अप्रूव या रिजेक्ट करें।',
      approve: 'अप्रूव', reject: 'रिजेक्ट', preview: 'प्रीव्यू',
      noPendingMod: 'कोई पेंडिंग सबमिशन नहीं है।',
      noPublishedItems: 'अभी कोई कस्टम आइटम पब्लिश नहीं हुआ।',
      firebaseConfigLabel: 'Firebase Web Config JSON (क्लाउड सिंक)',
      connectFirebase: 'सेव और कनेक्ट करें', syncNow: 'अभी सिंक करें',
      disconnectCloud: 'क्लाउड डिस्कनेक्ट करें (ऑफ़लाइन)',
      optionalStockKeys: 'वैकल्पिक स्टॉक फ़ोटो API Key',
      saveKeys: 'की सेव करें', changeAdminPin: 'एडमिन PIN बदलें', updatePin: 'PIN अपडेट करें',
      localMode: 'लोकल मोड', cloudSynced: 'क्लाउड सिंक',
      shRect: 'आयत', shRound: 'राउंडेड बॉक्स', shCircle: 'वृत्त',
      shTriangle: 'त्रिभुज', shStar: 'तारा', shArrow: 'तीर',
      shLine: 'रेखा', shBadge: 'ऑफ़र बैज',
      icPhone: 'फ़ोन', icWhatsapp: 'व्हाट्सएप', icLocation: 'लोकेशन',
      icCrown: 'ताज', icHeart: 'दिल', icCheck: 'चेकमार्क', icSparkle: 'चमक',
      toastSaved: 'प्रोजेक्ट सेव हो गया',
      toastLoaded: 'प्रोजेक्ट लोड हो गया',
      toastDeleted: 'हटा दिया गया',
      toastLastPage: 'एकमात्र पेज हटाया नहीं जा सकता',
      toastExportingPdf: 'मल्टी-पेज PDF तैयार हो रही है...',
      toastExportDone: 'एक्सपोर्ट पूरा हुआ!',
      toastStorageFull: 'स्टोरेज भर गया। पुराने आइटम हटाएं या Firebase जोड़ें।',
      toastInvalidSize: '200 से 4000 px के बीच आकार दर्ज करें',
      toastSelectPhoto: 'पहले कैनवास पर एक फ़ोटो चुनें',
      toastSubmitted: 'सबमिट हो गया! एडमिन अप्रूवल के बाद लाइव होगा।',
      toastPublished: 'लाइव पब्लिश हो गया!',
      toastApproved: 'अप्रूव और लाइव पब्लिश हो गया!',
      toastCloudConnected: 'Firebase क्लाउड सिंक कनेक्ट हो गया!',
      toastCloudDisconnected: 'ऑफ़लाइन लोकल मोड पर स्विच हो गया',
      toastInvalidJson: 'सही Firebase JSON कॉन्फ़िग दर्ज करें',
      toastPinUpdated: 'एडमिन PIN अपडेट हो गया',
      toastKeysSaved: 'API की सेव हो गईं',
      toastFillRequired: 'कृपया नाम और आवश्यक जानकारी भरें',
      searching: 'खोजा जा रहा है...',
      noResults: 'कोई परिणाम नहीं मिला।'
    }
  };

  /* ---------- 2. 4 Main Categories & Sub-Options ---------- */
  const CATEGORIES = {
    festivals: {
      labelKey: 'catFestivals',
      subs: [
        { id: 'wedding', labelKey: 'subWedding' },
        { id: 'wedding_menu', labelKey: 'subWeddingMenu' },
        { id: 'annaprashan', labelKey: 'subAnnaprashan' },
        { id: 'durga_puja', labelKey: 'subDurgaPuja' },
        { id: 'kali_diwali', labelKey: 'subKaliDiwali' },
        { id: 'saraswati_puja', labelKey: 'subSaraswati' },
        { id: 'birthday', labelKey: 'subBirthday' },
        { id: 'griha_pravesh', labelKey: 'subGrihaPravesh' },
        { id: 'new_year', labelKey: 'subNewYear' }
      ]
    },
    business: {
      labelKey: 'catBusiness',
      subs: [
        { id: 'visiting_card', labelKey: 'subVisitingCard' },
        { id: 'business_logo', labelKey: 'subBusinessLogo' },
        { id: 'shop_offer', labelKey: 'subShopOffer' },
        { id: 'restaurant_menu', labelKey: 'subRestMenu' },
        { id: 'presentation', labelKey: 'subPresentation' }
      ]
    },
    social: {
      labelKey: 'catSocial',
      subs: [
        { id: 'yt_thumb', labelKey: 'subYtThumb' },
        { id: 'fb_feed', labelKey: 'subFbFeed' },
        { id: 'fb_square', labelKey: 'subFbSquare' },
        { id: 'fb_cover', labelKey: 'subFbCover' },
        { id: 'ig_square', labelKey: 'subIgSquare' },
        { id: 'ig_portrait', labelKey: 'subIgPortrait' },
        { id: 'ig_story', labelKey: 'subIgStory' },
        { id: 'wa_status', labelKey: 'subWaStatus' }
      ]
    },
    education: {
      labelKey: 'catEducation',
      subs: [
        { id: 'project_front', labelKey: 'subProjectFront' },
        { id: 'certificate', labelKey: 'subCertificate' },
        { id: 'coaching_poster', labelKey: 'subCoaching' },
        { id: 'student_id', labelKey: 'subStudentId' },
        { id: 'timetable', labelKey: 'subTimetable' }
      ]
    }
  };

  /* ---------- 3. Exact Size Presets ---------- */
  const SIZE_PRESETS = [
    { key: 'subIgSquare', width: 1080, height: 1080 },
    { key: 'subIgPortrait', width: 1080, height: 1350 },
    { key: 'subIgStory', width: 1080, height: 1920 },
    { key: 'subWaStatus', width: 1080, height: 1920 },
    { key: 'subYtThumb', width: 1280, height: 720 },
    { key: 'subFbFeed', width: 1200, height: 630 },
    { key: 'subFbCover', width: 1640, height: 624 },
    { key: 'subVisitingCard', width: 1050, height: 600 },
    { key: 'subBusinessLogo', width: 800, height: 800 },
    { key: 'subProjectFront', width: 1240, height: 1754 },
    { key: 'subCertificate', width: 1754, height: 1240 },
    { key: 'subPresentation', width: 1920, height: 1080 }
  ];

  const SOLID_SWATCHES = ['#ffffff', '#f8fafc', '#fffbeb', '#f0fdfa', '#0f766e', '#7f1d1d', '#0f172a', '#d97706'];

  const GRADIENTS = [
    { name: 'Emerald Teal', c1: '#0f766e', c2: '#14b8a6', angle: 135 },
    { name: 'Royal Saffron', c1: '#d97706', c2: '#f59e0b', angle: 135 },
    { name: 'Festive Maroon', c1: '#7f1d1d', c2: '#b91c1c', angle: 135 },
    { name: 'Warm Cream', c1: '#fffbeb', c2: '#fde68a', angle: 135 },
    { name: 'Mint Mist', c1: '#f0fdfa', c2: '#ccfbf1', angle: 135 },
    { name: 'Deep Slate', c1: '#0f172a', c2: '#1e293b', angle: 135 },
    { name: 'Sunset Gold', c1: '#ea580c', c2: '#eab308', angle: 135 },
    { name: 'Rose Silk', c1: '#fff1f2', c2: '#fecdd3', angle: 135 },
    { name: 'Peacock Night', c1: '#134e4a', c2: '#0369a1', angle: 135 },
    { name: 'Ivory Parchment', c1: '#fefce8', c2: '#fef3c7', angle: 135 },
    { name: 'Forest Glow', c1: '#064e3b', c2: '#0f766e', angle: 135 },
    { name: 'Clean Silver', c1: '#f8fafc', c2: '#cbd5e1', angle: 135 }
  ];

  const SVG_ICONS = [
    { id: 'phone', labelKey: 'icPhone', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>' },
    { id: 'whatsapp', labelKey: 'icWhatsapp', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm5.8 14.12c-.25.7-1.44 1.34-2 1.42-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38.2 0 .41 0 .58.01.19.01.44-.07.69.53.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.53-.15.15-.31.31-.13.61.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.41-.25.69-.15.28.1 1.77.84 2.08.99.3.15.51.23.58.35.08.13.08.73-.17 1.43z"/></svg>' },
    { id: 'location', labelKey: 'icLocation', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>' },
    { id: 'crown', labelKey: 'icCrown', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-1h14v1z"/></svg>' },
    { id: 'heart', labelKey: 'icHeart', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>' },
    { id: 'check', labelKey: 'icCheck', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-1.2 14.4L6.6 12.2l1.4-1.4 2.8 2.8 5.8-5.8 1.4 1.4z"/></svg>' },
    { id: 'sparkle', labelKey: 'icSparkle', svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8L12 2z"/></svg>' }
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

  /* ---------- 4. Storage Keys & State ---------- */
  const MAX_HISTORY = 20;
  const KEYS = {
    lang: 'crafta_lang',
    projects: 'crafta_projects_v2',
    published: 'crafta_published_v2',
    pending: 'crafta_pending_v2',
    adminPin: 'crafta_admin_pin',
    firebase: 'crafta_firebase_config',
    stockKeys: 'crafta_stock_keys'
  };
  const SERIALIZE_PROPS = ['name', 'craftaId', 'craftaRadius', 'selectable', 'evented', 'lockMovementX', 'lockMovementY', 'lockScalingX', 'lockScalingY', 'lockRotation'];

  const state = {
    lang: localStorage.getItem(KEYS.lang) || 'en',
    width: 1080,
    height: 1080,
    zoom: 0.5,
    pages: [],
    currentPageIndex: 0,
    history: [],
    historyIndex: -1,
    isRestoring: false,
    activePanel: 'templates',
    activeCategory: 'festivals',
    activeSubcat: 'all',
    shareMode: 'canvas',
    adminUnlocked: false,
    snapLines: { v: false, h: false },
    publishedItems: [],
    pendingItems: [],
    db: null,
    cloudConnected: false
  };

  let canvas = null;
  let toastTimer = null;
  const $ = (id) => document.getElementById(id);

  function t(key) {
    const dict = I18N[state.lang] || I18N.en;
    return dict[key] || I18N.en[key] || key;
  }

  function escapeHtml(str) {
    return String(str || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
  }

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

  /* ---------- 5. Built-in Starter Templates Across 4 Categories ---------- */
  function addDecorativeBorder(c, w, h, outerColor, innerColor) {
    c.add(new fabric.Rect({ left: 48, top: 48, width: w - 96, height: h - 96, fill: 'transparent', stroke: outerColor, strokeWidth: 6, name: 'Outer Border' }));
    c.add(new fabric.Rect({ left: 72, top: 72, width: w - 144, height: h - 144, fill: 'transparent', stroke: innerColor, strokeWidth: 2, name: 'Inner Border' }));
  }

  const BUILTIN_TEMPLATES = [
    // === 1. FESTIVALS & OCCASIONS (9 Sub-Options) ===
    {
      id: 'bn-wedding', cat: 'festivals', sub: 'wedding', title: 'শুভ বিবাহ কার্ড (Bengali Wedding)',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #7f1d1d, #b45309)', thumbText: '#fef3c7', badge: 'বিয়ে',
      build(c, w, h) {
        c.setBackgroundColor('#fffbeb', () => {});
        addDecorativeBorder(c, w, h, '#991b1b', '#d97706');
        c.add(new fabric.Textbox('॥ প্রজাপতয়ে নমঃ ॥', { left: w / 2, top: 130, originX: 'center', width: 900, fontSize: 34, fontWeight: '600', fontFamily: 'Noto Serif Bengali', fill: '#991b1b', textAlign: 'center', name: 'Mantra' }));
        c.add(new fabric.Textbox('শুভ বিবাহ', { left: w / 2, top: 215, originX: 'center', width: 960, fontSize: 108, fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#7f1d1d', textAlign: 'center', name: 'Title' }));
        c.add(new fabric.Textbox('মাননীয় / শ্রীযুক্ত ............................................ মহাশয়,', { left: w / 2, top: 390, originX: 'center', width: 980, fontSize: 32, fontFamily: 'Hind Siliguri', fill: '#451a03', textAlign: 'center', name: 'Salutation' }));
        c.add(new fabric.Textbox('সবিনয় নিবেদন, আগামী ২৫শে অগ্রহায়ণ ১৪৩৩ (১১ ডিসেম্বর ২০২৬) শুক্রবার আমাদের পরম স্নেহের', { left: w / 2, top: 470, originX: 'center', width: 940, fontSize: 30, fontFamily: 'Hind Siliguri', fill: '#334155', textAlign: 'center', lineHeight: 1.5, name: 'Intro' }));
        c.add(new fabric.Textbox('শ্রীমান অর্ণব সেন\nও\nকল্যাণীয়া অন্বেষা রায়', { left: w / 2, top: 650, originX: 'center', width: 980, fontSize: 70, fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#991b1b', textAlign: 'center', lineHeight: 1.35, name: 'Couple Names' }));
        c.add(new fabric.Line([320, 1020, 920, 1020], { stroke: '#d97706', strokeWidth: 3, name: 'Divider' }));
        c.add(new fabric.Textbox('এর শুভ বিবাহ বাসরে আপনার সপরিবার ও সবান্ধব উপস্থিতি একান্তভাবে কামনা করি।', { left: w / 2, top: 1070, originX: 'center', width: 920, fontSize: 32, fontFamily: 'Hind Siliguri', fill: '#451a03', textAlign: 'center', lineHeight: 1.5, name: 'Message' }));
        c.add(new fabric.Textbox('তারিখ: ১১ ডিসেম্বর ২০২৬, শুক্রবার • সন্ধ্যা ৭টা\nস্থান: উৎসব ভবন, গড়িয়াহাট রোড, কলকাতা', { left: w / 2, top: 1265, originX: 'center', width: 980, fontSize: 34, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#0f766e', textAlign: 'center', lineHeight: 1.6, name: 'Date Venue' }));
        c.add(new fabric.Textbox('বিনীত: শ্রী সুব্রত সেন ও পরিবার • ফোন: +91 98765 43210', { left: w / 2, top: 1510, originX: 'center', width: 980, fontSize: 28, fontWeight: '600', fontFamily: 'Hind Siliguri', fill: '#7f1d1d', textAlign: 'center', name: 'Host' }));
      }
    },
    {
      id: 'wedding-menu-bn', cat: 'festivals', sub: 'wedding_menu', title: 'বিয়ে ও প্রীতিভোজ মেনু কার্ড',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #0f766e, #d97706)', thumbText: '#ffffff', badge: 'মেনু কার্ড',
      build(c, w, h) {
        c.setBackgroundColor('#fefce8', () => {});
        addDecorativeBorder(c, w, h, '#0f766e', '#d97706');
        c.add(new fabric.Rect({ left: w / 2, top: 185, originX: 'center', originY: 'center', width: 780, height: 110, rx: 55, ry: 55, fill: '#0f766e', name: 'Header Pill' }));
        c.add(new fabric.Textbox('শুভ বিবাহ ও প্রীতিভোজ মেনু', { left: w / 2, top: 185, originX: 'center', originY: 'center', width: 740, fontSize: 48, fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#ffffff', textAlign: 'center', name: 'Menu Header' }));
        c.add(new fabric.Textbox('অর্ণব ও অন্বেষা • ১১ ডিসেম্বর ২০২৬', { left: w / 2, top: 280, originX: 'center', width: 880, fontSize: 32, fontWeight: '600', fontFamily: 'Hind Siliguri', fill: '#b45309', textAlign: 'center', name: 'Couple Sub' }));

        c.add(new fabric.Textbox('— স্টার্টার (STARTERS) —', { left: w / 2, top: 380, originX: 'center', width: 860, fontSize: 38, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#991b1b', textAlign: 'center', name: 'Starters Head' }));
        c.add(new fabric.Textbox('• কফি / কোল্ড ড্রিঙ্কস   • ফিশ বল / পনির পকোড়া\n• ক্রিস্পি বেবি কর্ন   • ফুচকা কাউন্টার', { left: w / 2, top: 445, originX: 'center', width: 920, fontSize: 32, fontFamily: 'Hind Siliguri', fill: '#1e293b', textAlign: 'center', lineHeight: 1.55, name: 'Starters List' }));

        c.add(new fabric.Textbox('— মেইন কোর্স (MAIN COURSE) —', { left: w / 2, top: 635, originX: 'center', width: 860, fontSize: 38, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#0f766e', textAlign: 'center', name: 'Main Head' }));
        c.add(new fabric.Textbox('• রাধাবল্লভী ও ছোলার ডাল   • ফিশ ফ্রাই ও কাসুন্দি\n• বাসন্তী পোলাও / সাদা ভাত   • চিংড়ি মালাইকারি\n• মটন কষা / চিকেন রেজালা   • পনির বাটার মশালা', { left: w / 2, top: 705, originX: 'center', width: 960, fontSize: 34, fontFamily: 'Hind Siliguri', fill: '#0f172a', textAlign: 'center', lineHeight: 1.65, name: 'Main List' }));

        c.add(new fabric.Textbox('— চাটনি, দই ও মিষ্টি (DESSERTS) —', { left: w / 2, top: 1090, originX: 'center', width: 860, fontSize: 38, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#b45309', textAlign: 'center', name: 'Dessert Head' }));
        c.add(new fabric.Textbox('• আমসত্ত্ব খেজুরের চাটনি ও পাঁপড়\n• গরম রসগোল্লা ও সন্দেশ   • মিষ্টি দই ও আইসক্রিম\n• বেনারসি মিষ্টি পান', { left: w / 2, top: 1160, originX: 'center', width: 920, fontSize: 33, fontFamily: 'Hind Siliguri', fill: '#1e293b', textAlign: 'center', lineHeight: 1.6, name: 'Dessert List' }));

        c.add(new fabric.Textbox('শুভ কামনায় আপনার উপস্থিতি আমাদের আনন্দ বাড়িয়ে দিল!', { left: w / 2, top: 1525, originX: 'center', width: 960, fontSize: 30, fontWeight: '600', fontFamily: 'Noto Serif Bengali', fill: '#0f766e', textAlign: 'center', name: 'Footer Note' }));
      }
    },
    {
      id: 'annaprashan-bn', cat: 'festivals', sub: 'annaprashan', title: 'শুভ অন্নপ্রাশন কার্ড',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #fffbeb, #f59e0b)', thumbText: '#78350f', badge: 'অন্নপ্রাশন',
      build(c, w, h) {
        c.setBackgroundColor('#fffbeb', () => {});
        addDecorativeBorder(c, w, h, '#d97706', '#0f766e');
        c.add(new fabric.Textbox('শুভ অন্নপ্রাশন', { left: w / 2, top: 200, originX: 'center', width: 960, fontSize: 104, fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#b45309', textAlign: 'center', name: 'Title' }));
        c.add(new fabric.Textbox('আমাদের আদরের ছোট্ট সোনামণি', { left: w / 2, top: 410, originX: 'center', width: 880, fontSize: 38, fontFamily: 'Hind Siliguri', fill: '#334155', textAlign: 'center', name: 'Sub' }));
        c.add(new fabric.Textbox('আয়ুষ্মান রুদ্রনীল', { left: w / 2, top: 530, originX: 'center', width: 920, fontSize: 88, fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#0f766e', textAlign: 'center', name: 'Baby Name' }));
        c.add(new fabric.Textbox('এর প্রথম অন্নগ্রহণ অনুষ্ঠানে আপনার সপরিবার উপস্থিতি ও আশীর্বাদ একান্ত কাম্য।', { left: w / 2, top: 730, originX: 'center', width: 920, fontSize: 36, fontFamily: 'Hind Siliguri', fill: '#1e293b', textAlign: 'center', lineHeight: 1.55, name: 'Body' }));
        c.add(new fabric.Textbox('তারিখ: ১৮ জানুয়ারি ২০২৭, সোমবার • দুপুর ১টা\nস্থান: আনন্দ লজ, বেহালা, কলকাতা', { left: w / 2, top: 1060, originX: 'center', width: 960, fontSize: 36, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#991b1b', textAlign: 'center', lineHeight: 1.65, name: 'Venue' }));
        c.add(new fabric.Textbox('নিবেদক: পিতা - সৌরভ দাস ও মাতা - তনুশ্রী দাস', { left: w / 2, top: 1420, originX: 'center', width: 960, fontSize: 32, fontWeight: '600', fontFamily: 'Hind Siliguri', fill: '#0f766e', textAlign: 'center', name: 'Parents' }));
      }
    },
    {
      id: 'durga-puja', cat: 'festivals', sub: 'durga_puja', title: 'শুভ শারদীয়া (Durga Puja)',
      width: 1080, height: 1080, thumbBg: 'linear-gradient(135deg, #b91c1c, #f59e0b)', thumbText: '#ffffff', badge: 'দুর্গাপূজা',
      build(c, w, h) {
        c.setBackgroundColor(new fabric.Gradient({ type: 'linear', gradientUnits: 'percentage', coords: { x1: 0, y1: 0, x2: 1, y2: 1 }, colorStops: [{ offset: 0, color: '#991b1b' }, { offset: 1, color: '#d97706' }] }), () => {});
        c.add(new fabric.Circle({ left: w / 2, top: 440, originX: 'center', originY: 'center', radius: 290, fill: '#fef3c7', opacity: 0.16, name: 'Halo' }));
        c.add(new fabric.Textbox('শুভ শারদীয়া', { left: w / 2, top: 250, originX: 'center', width: 900, fontSize: 120, fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#fef3c7', textAlign: 'center', name: 'Headline' }));
        c.add(new fabric.Textbox('মা দুর্গার আশীর্বাদে আপনার জীবন ভরে উঠুক\nসুখ, শান্তি ও সমৃদ্ধিতে।', { left: w / 2, top: 470, originX: 'center', width: 880, fontSize: 42, fontFamily: 'Hind Siliguri', fill: '#ffffff', textAlign: 'center', lineHeight: 1.5, name: 'Wish' }));
        c.add(new fabric.Rect({ left: w / 2, top: 820, originX: 'center', originY: 'center', width: 640, height: 84, rx: 42, ry: 42, fill: '#ffffff', name: 'Brand Pill' }));
        c.add(new fabric.Textbox('শুভেচ্ছান্তে: আপনার নাম / প্রতিষ্ঠানের নাম', { left: w / 2, top: 820, originX: 'center', originY: 'center', width: 600, fontSize: 30, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#991b1b', textAlign: 'center', name: 'Sender' }));
      }
    },
    {
      id: 'kali-diwali', cat: 'festivals', sub: 'kali_diwali', title: 'Diwali & Kali Puja Wishes',
      width: 1080, height: 1080, thumbBg: 'linear-gradient(135deg, #0f172a, #d97706)', thumbText: '#fef3c7', badge: 'DIWALI',
      build(c, w, h) {
        c.setBackgroundColor('#0f172a', () => {});
        addDecorativeBorder(c, w, h, '#d97706', '#f59e0b');
        c.add(new fabric.Textbox('HAPPY DIWALI\nশুভ দীপাবলি', { left: w / 2, top: 270, originX: 'center', width: 880, fontSize: 88, fontWeight: '800', fontFamily: 'Montserrat', fill: '#fbbf24', textAlign: 'center', lineHeight: 1.25, name: 'Title' }));
        c.add(new fabric.Textbox('May the festival of lights brighten your home with joy, health & prosperity.', { left: w / 2, top: 570, originX: 'center', width: 820, fontSize: 36, fontFamily: 'Plus Jakarta Sans', fill: '#f8fafc', textAlign: 'center', lineHeight: 1.45, name: 'Greeting' }));
        c.add(new fabric.Textbox('Warm Wishes from Your Family / Brand', { left: w / 2, top: 830, originX: 'center', width: 820, fontSize: 30, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#fcd34d', textAlign: 'center', name: 'Sender' }));
      }
    },
    {
      id: 'saraswati-puja', cat: 'festivals', sub: 'saraswati_puja', title: 'শুভ সরস্বতী পূজা',
      width: 1080, height: 1080, thumbBg: 'linear-gradient(135deg, #fef3c7, #f59e0b)', thumbText: '#78350f', badge: 'সরস্বতী',
      build(c, w, h) {
        c.setBackgroundColor('#fefce8', () => {});
        addDecorativeBorder(c, w, h, '#d97706', '#0f766e');
        c.add(new fabric.Textbox('শুভ বসন্ত পঞ্চমী ও\nসরস্বতী পূজা', { left: w / 2, top: 250, originX: 'center', width: 880, fontSize: 84, fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#b45309', textAlign: 'center', lineHeight: 1.3, name: 'Title' }));
        c.add(new fabric.Textbox('বিদ্যাদায়িনী মা সরস্বতীর কৃপায় সকলের জীবন জ্ঞানের আলোয় আলোকিত হোক।', { left: w / 2, top: 560, originX: 'center', width: 840, fontSize: 38, fontFamily: 'Hind Siliguri', fill: '#1e293b', textAlign: 'center', lineHeight: 1.5, name: 'Wish' }));
        c.add(new fabric.Textbox('শুভেচ্ছান্তে: আপনার বিদ্যালয় / কোচিং সেন্টার', { left: w / 2, top: 830, originX: 'center', width: 840, fontSize: 30, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#0f766e', textAlign: 'center', name: 'Footer' }));
      }
    },
    {
      id: 'birthday-card', cat: 'festivals', sub: 'birthday', title: 'Happy Birthday Invite',
      width: 1080, height: 1350, thumbBg: 'linear-gradient(135deg, #0f766e, #14b8a6)', thumbText: '#ffffff', badge: 'BIRTHDAY',
      build(c, w, h) {
        c.setBackgroundColor('#f0fdfa', () => {});
        addDecorativeBorder(c, w, h, '#0f766e', '#d97706');
        c.add(new fabric.Textbox('YOU ARE INVITED TO', { left: w / 2, top: 200, originX: 'center', width: 800, fontSize: 30, fontWeight: '700', fontFamily: 'Montserrat', fill: '#d97706', textAlign: 'center', charSpacing: 160, name: 'Top Tag' }));
        c.add(new fabric.Textbox('HAPPY\nBIRTHDAY!', { left: w / 2, top: 310, originX: 'center', width: 860, fontSize: 112, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f766e', textAlign: 'center', lineHeight: 1.05, name: 'Headline' }));
        c.add(new fabric.Textbox('Aarohi turns 5!', { left: w / 2, top: 640, originX: 'center', width: 800, fontSize: 54, fontWeight: '700', fontFamily: 'Playfair Display', fill: '#0f172a', textAlign: 'center', name: 'Name' }));
        c.add(new fabric.Textbox('Saturday, 15 August • 6:30 PM\nVenue: Green Park Residency, Salt Lake', { left: w / 2, top: 850, originX: 'center', width: 820, fontSize: 34, fontFamily: 'Plus Jakarta Sans', fill: '#334155', textAlign: 'center', lineHeight: 1.6, name: 'Details' }));
      }
    },
    {
      id: 'griha-pravesh', cat: 'festivals', sub: 'griha_pravesh', title: 'শুভ গৃহপ্রবেশ (Griha Pravesh)',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #fef3c7, #0f766e)', thumbText: '#0f172a', badge: 'গৃহপ্রবেশ',
      build(c, w, h) {
        c.setBackgroundColor('#fffbeb', () => {});
        addDecorativeBorder(c, w, h, '#0f766e', '#d97706');
        c.add(new fabric.Textbox('শুভ গৃহপ্রবেশ', { left: w / 2, top: 230, originX: 'center', width: 920, fontSize: 102, fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#0f766e', textAlign: 'center', name: 'Title' }));
        c.add(new fabric.Textbox('আমাদের নতুন গৃহে প্রবেশের শুভ অনুষ্ঠানে আপনার সপরিবার উপস্থিতি আমাদের আনন্দিত করবে।', { left: w / 2, top: 520, originX: 'center', width: 920, fontSize: 38, fontFamily: 'Hind Siliguri', fill: '#1e293b', textAlign: 'center', lineHeight: 1.6, name: 'Body' }));
        c.add(new fabric.Textbox('তারিখ: ২৪ জানুয়ারি ২০২৭, রবিবার • সকাল ১০টা\nঠিকানা: স্বপ্নের নীড়, নিউ টাউন, কলকাতা', { left: w / 2, top: 920, originX: 'center', width: 940, fontSize: 36, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#b45309', textAlign: 'center', lineHeight: 1.65, name: 'Venue' }));
        c.add(new fabric.Textbox('স্বাগতম: শ্রী অভিজিৎ বসু ও পরিবার', { left: w / 2, top: 1380, originX: 'center', width: 900, fontSize: 34, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#0f766e', textAlign: 'center', name: 'Host' }));
      }
    },
    {
      id: 'poila-boishakh', cat: 'festivals', sub: 'new_year', title: 'শুভ নববর্ষ / National Day',
      width: 1080, height: 1080, thumbBg: 'linear-gradient(135deg, #ea580c, #16a34a)', thumbText: '#ffffff', badge: 'নববর্ষ',
      build(c, w, h) {
        c.setBackgroundColor('#ffffff', () => {});
        c.add(new fabric.Rect({ left: 0, top: 0, width: w, height: 220, fill: '#f97316', name: 'Top Saffron' }));
        c.add(new fabric.Rect({ left: 0, top: h - 220, width: w, height: 220, fill: '#15803d', name: 'Bottom Green' }));
        c.add(new fabric.Textbox('শুভ নববর্ষ ১৪৩৪', { left: w / 2, top: 340, originX: 'center', width: 920, fontSize: 96, fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#0f766e', textAlign: 'center', name: 'Main Title' }));
        c.add(new fabric.Textbox('নতুন বছর বয়ে আনুক আনন্দ, সুস্বাস্থ্য ও অফুরন্ত সাফল্য।', { left: w / 2, top: 530, originX: 'center', width: 860, fontSize: 38, fontFamily: 'Hind Siliguri', fill: '#334155', textAlign: 'center', lineHeight: 1.5, name: 'Wish' }));
        c.add(new fabric.Textbox('Happy Bengali New Year / Independence Day', { left: w / 2, top: 925, originX: 'center', width: 880, fontSize: 32, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#ffffff', textAlign: 'center', name: 'Footer' }));
      }
    },

    // === 2. BUSINESS ===
    {
      id: 'biz-visiting-card', cat: 'business', sub: 'visiting_card', title: 'Modern Visiting Card',
      width: 1050, height: 600, thumbBg: 'linear-gradient(135deg, #0f172a, #0f766e)', thumbText: '#ffffff', badge: 'CARD',
      build(c, w, h) {
        c.setBackgroundColor('#ffffff', () => {});
        c.add(new fabric.Rect({ left: 0, top: 0, width: 340, height: h, fill: '#0f766e', name: 'Left Panel' }));
        c.add(new fabric.Rect({ left: 340, top: 0, width: 14, height: h, fill: '#d97706', name: 'Amber Stripe' }));
        c.add(new fabric.Textbox('CRAFTA\nENTERPRISE', { left: 170, top: 295, originX: 'center', originY: 'center', width: 280, fontSize: 36, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Company' }));
        c.add(new fabric.Textbox('ARJUN SEN', { left: 410, top: 115, width: 580, fontSize: 54, fontWeight: '800', fontFamily: 'Plus Jakarta Sans', fill: '#0f172a', name: 'Name' }));
        c.add(new fabric.Textbox('Founder & Managing Director', { left: 410, top: 188, width: 580, fontSize: 28, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#0f766e', name: 'Role' }));
        c.add(new fabric.Textbox('Phone:  +91 98765 43210\nEmail:  contact@business.in\nAddress: Park Street, Kolkata', { left: 410, top: 290, width: 580, fontSize: 26, fontFamily: 'Plus Jakarta Sans', fill: '#334155', lineHeight: 1.65, name: 'Contact' }));
      }
    },
    {
      id: 'biz-logo', cat: 'business', sub: 'business_logo', title: 'Minimal Business Logo',
      width: 800, height: 800, thumbBg: 'linear-gradient(135deg, #f0fdfa, #99f6e4)', thumbText: '#0f766e', badge: 'LOGO',
      build(c, w, h) {
        c.setBackgroundColor('#ffffff', () => {});
        c.add(new fabric.Rect({ left: w / 2, top: 290, originX: 'center', originY: 'center', width: 230, height: 230, rx: 52, ry: 52, fill: '#0f766e', name: 'Logo Box' }));
        c.add(new fabric.Circle({ left: w / 2, top: 290, originX: 'center', originY: 'center', radius: 70, fill: 'transparent', stroke: '#ffffff', strokeWidth: 16, name: 'Ring' }));
        c.add(new fabric.Circle({ left: w / 2 + 52, top: 290, originX: 'center', originY: 'center', radius: 22, fill: '#d97706', name: 'Dot' }));
        c.add(new fabric.Textbox('YOUR BRAND', { left: w / 2, top: 500, originX: 'center', width: 660, fontSize: 72, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f172a', textAlign: 'center', charSpacing: 120, name: 'Brand Name' }));
        c.add(new fabric.Textbox('QUALITY • TRUST • INNOVATION', { left: w / 2, top: 600, originX: 'center', width: 640, fontSize: 24, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#64748b', textAlign: 'center', charSpacing: 180, name: 'Tagline' }));
      }
    },
    {
      id: 'biz-offer', cat: 'business', sub: 'shop_offer', title: 'Shop Offer / Sale Poster',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #0f766e, #d97706)', thumbText: '#ffffff', badge: 'OFFER',
      build(c, w, h) {
        c.setBackgroundColor('#f8fafc', () => {});
        c.add(new fabric.Rect({ left: 0, top: 0, width: w, height: 320, fill: '#0f766e', name: 'Banner' }));
        c.add(new fabric.Textbox('MEGA FESTIVAL OFFER', { left: w / 2, top: 110, originX: 'center', width: 1020, fontSize: 68, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Title' }));
        c.add(new fabric.Polygon(createStarPoints(12, 230, 190), { left: w / 2, top: 620, originX: 'center', originY: 'center', fill: '#d97706', name: 'Badge' }));
        c.add(new fabric.Textbox('UP TO\n50% OFF', { left: w / 2, top: 620, originX: 'center', originY: 'center', width: 320, fontSize: 64, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Discount' }));
        c.add(new fabric.Textbox('All Sarees, Kurtis, Menswear & Home Decor\nOffer Valid Till Sunday Only!', { left: w / 2, top: 1020, originX: 'center', width: 1000, fontSize: 44, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#0f172a', textAlign: 'center', lineHeight: 1.5, name: 'Details' }));
        c.add(new fabric.Rect({ left: 0, top: h - 220, width: w, height: 220, fill: '#0f172a', name: 'Footer' }));
        c.add(new fabric.Textbox('VISIT: STATION ROAD MARKET • CALL: +91 98765 43210', { left: w / 2, top: h - 115, originX: 'center', originY: 'center', width: 1100, fontSize: 32, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#ffffff', textAlign: 'center', name: 'Contact' }));
      }
    },
    {
      id: 'biz-menu', cat: 'business', sub: 'restaurant_menu', title: 'Restaurant / Shop Rate List',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #1e293b, #d97706)', thumbText: '#fef3c7', badge: 'PRICE LIST',
      build(c, w, h) {
        c.setBackgroundColor('#0f172a', () => {});
        addDecorativeBorder(c, w, h, '#d97706', '#0f766e');
        c.add(new fabric.Textbox('CAFE & KITCHEN MENU', { left: w / 2, top: 170, originX: 'center', width: 980, fontSize: 70, fontWeight: '800', fontFamily: 'Montserrat', fill: '#fbbf24', textAlign: 'center', name: 'Header' }));
        c.add(new fabric.Textbox('SPECIALS & BESTSELLERS\n\n• Chicken Biryani ........................ ₹220\n• Mutton Biryani ......................... ₹310\n• Egg Chicken Roll ..................... ₹110\n• Paneer Butter Masala ............... ₹190\n• Cold Coffee / Masala Tea .......... ₹60', { left: 160, top: 380, width: 920, fontSize: 40, fontFamily: 'Plus Jakarta Sans', fill: '#f8fafc', lineHeight: 1.75, name: 'Price Items' }));
        c.add(new fabric.Textbox('HOME DELIVERY AVAILABLE • +91 98765 43210', { left: w / 2, top: 1520, originX: 'center', width: 980, fontSize: 32, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#14b8a6', textAlign: 'center', name: 'Footer' }));
      }
    },
    {
      id: 'biz-slide', cat: 'business', sub: 'presentation', title: 'Presentation Title Slide',
      width: 1920, height: 1080, thumbBg: 'linear-gradient(135deg, #f8fafc, #ccfbf1)', thumbText: '#0f766e', badge: '16:9',
      build(c, w, h) {
        c.setBackgroundColor('#f8fafc', () => {});
        c.add(new fabric.Rect({ left: w - 440, top: 0, width: 440, height: h, fill: '#0f766e', name: 'Accent Bar' }));
        c.add(new fabric.Rect({ left: 130, top: 210, width: 120, height: 12, rx: 6, ry: 6, fill: '#d97706', name: 'Rule' }));
        c.add(new fabric.Textbox('ANNUAL BUSINESS\nGROWTH DECK', { left: 130, top: 270, width: 1220, fontSize: 96, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f172a', lineHeight: 1.15, name: 'Slide Title' }));
        c.add(new fabric.Textbox('Key Milestones, Roadmap & Customer Strategy', { left: 130, top: 570, width: 1180, fontSize: 38, fontFamily: 'Plus Jakarta Sans', fill: '#475569', name: 'Subtitle' }));
        c.add(new fabric.Textbox('Presented by Crafta Team • 2026', { left: 130, top: 880, width: 900, fontSize: 30, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#64748b', name: 'Presenter' }));
      }
    },

    // === 3. SOCIAL MEDIA (Exact Presets) ===
    {
      id: 'soc-yt', cat: 'social', sub: 'yt_thumb', title: 'YouTube Thumbnail (1280×720)',
      width: 1280, height: 720, thumbBg: 'linear-gradient(135deg, #0f172a, #0f766e)', thumbText: '#ffffff', badge: 'YT 16:9',
      build(c, w, h) {
        c.setBackgroundColor('#0f172a', () => {});
        c.add(new fabric.Rect({ left: 70, top: 75, width: 230, height: 56, rx: 28, ry: 28, fill: '#d97706', name: 'Pill' }));
        c.add(new fabric.Textbox('NEW VIDEO', { left: 185, top: 103, originX: 'center', originY: 'center', width: 210, fontSize: 26, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Pill Text' }));
        c.add(new fabric.Textbox('CREATE PRO\nDESIGNS FAST', { left: 70, top: 170, width: 720, fontSize: 100, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', lineHeight: 1.08, name: 'Headline' }));
        c.add(new fabric.Rect({ left: 820, top: 120, width: 380, height: 480, rx: 26, ry: 26, fill: '#134e4a', stroke: '#14b8a6', strokeWidth: 5, name: 'Photo Slot' }));
        c.add(new fabric.Textbox('DROP PHOTO', { left: 1010, top: 360, originX: 'center', originY: 'center', width: 320, fontSize: 34, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#99f6e4', textAlign: 'center', name: 'Photo Hint' }));
      }
    },
    {
      id: 'soc-fb-feed', cat: 'social', sub: 'fb_feed', title: 'Facebook Feed Post (1200×630)',
      width: 1200, height: 630, thumbBg: 'linear-gradient(135deg, #0f766e, #14b8a6)', thumbText: '#ffffff', badge: 'FB FEED',
      build(c, w, h) {
        c.setBackgroundColor('#f0fdfa', () => {});
        c.add(new fabric.Rect({ left: 0, top: 0, width: w, height: 110, fill: '#0f766e', name: 'Top Bar' }));
        c.add(new fabric.Textbox('SPECIAL ANNOUNCEMENT', { left: w / 2, top: 55, originX: 'center', originY: 'center', width: 900, fontSize: 40, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Top Title' }));
        c.add(new fabric.Textbox('Share Your Update With Style!', { left: w / 2, top: 260, originX: 'center', width: 1000, fontSize: 66, fontWeight: '800', fontFamily: 'Plus Jakarta Sans', fill: '#0f172a', textAlign: 'center', name: 'Main Text' }));
        c.add(new fabric.Textbox('Clean 1200 × 630 Facebook Link & Feed Layout', { left: w / 2, top: 410, originX: 'center', width: 900, fontSize: 32, fontFamily: 'Plus Jakarta Sans', fill: '#475569', textAlign: 'center', name: 'Sub Text' }));
      }
    },
    {
      id: 'soc-fb-sq', cat: 'social', sub: 'fb_square', title: 'Facebook Square (1080×1080)',
      width: 1080, height: 1080, thumbBg: 'linear-gradient(135deg, #0f766e, #0d9488)', thumbText: '#ffffff', badge: '1:1',
      build(c, w, h) {
        c.setBackgroundColor('#0f766e', () => {});
        c.add(new fabric.Rect({ left: w / 2, top: h / 2, originX: 'center', originY: 'center', width: 880, height: 880, rx: 36, ry: 36, fill: '#ffffff', name: 'Card' }));
        c.add(new fabric.Textbox('DAILY QUOTE\n& PROMO', { left: w / 2, top: 420, originX: 'center', originY: 'center', width: 720, fontSize: 88, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f172a', textAlign: 'center', name: 'Title' }));
        c.add(new fabric.Textbox('Tap to edit this square post in English, বাংলা or हिन्दी', { left: w / 2, top: 650, originX: 'center', width: 700, fontSize: 34, fontFamily: 'Plus Jakarta Sans', fill: '#475569', textAlign: 'center', name: 'Sub' }));
      }
    },
    {
      id: 'soc-fb-cover', cat: 'social', sub: 'fb_cover', title: 'Facebook Cover (1640×624)',
      width: 1640, height: 624, thumbBg: 'linear-gradient(135deg, #134e4a, #d97706)', thumbText: '#ffffff', badge: 'COVER',
      build(c, w, h) {
        c.setBackgroundColor('#134e4a', () => {});
        c.add(new fabric.Textbox('WELCOME TO OUR OFFICIAL PAGE', { left: w / 2, top: 190, originX: 'center', width: 1300, fontSize: 64, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Title' }));
        c.add(new fabric.Textbox('Quality Products • Fast Service • Call +91 98765 43210', { left: w / 2, top: 340, originX: 'center', width: 1200, fontSize: 36, fontFamily: 'Plus Jakarta Sans', fill: '#fde68a', textAlign: 'center', name: 'Sub' }));
      }
    },
    {
      id: 'soc-ig-sq', cat: 'social', sub: 'ig_square', title: 'Instagram Square (1080×1080)',
      width: 1080, height: 1080, thumbBg: 'linear-gradient(135deg, #d97706, #0f766e)', thumbText: '#ffffff', badge: 'IG 1:1',
      build(c, w, h) {
        c.setBackgroundColor('#fffbeb', () => {});
        addDecorativeBorder(c, w, h, '#d97706', '#0f766e');
        c.add(new fabric.Textbox('FLASH SALE', { left: w / 2, top: 300, originX: 'center', width: 820, fontSize: 112, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f766e', textAlign: 'center', name: 'Headline' }));
        c.add(new fabric.Textbox('Flat 40% Off • Weekend Only', { left: w / 2, top: 500, originX: 'center', width: 780, fontSize: 42, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#0f172a', textAlign: 'center', name: 'Sub' }));
        c.add(new fabric.Rect({ left: w / 2, top: 730, originX: 'center', originY: 'center', width: 380, height: 86, rx: 43, ry: 43, fill: '#d97706', name: 'CTA' }));
        c.add(new fabric.Textbox('SHOP NOW', { left: w / 2, top: 730, originX: 'center', originY: 'center', width: 340, fontSize: 34, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'CTA Label' }));
      }
    },
    {
      id: 'soc-ig-port', cat: 'social', sub: 'ig_portrait', title: 'Instagram Portrait 4:5 (1080×1350)',
      width: 1080, height: 1350, thumbBg: 'linear-gradient(135deg, #0f766e, #1e293b)', thumbText: '#ffffff', badge: 'IG 4:5',
      build(c, w, h) {
        c.setBackgroundColor('#0f172a', () => {});
        c.add(new fabric.Rect({ left: 90, top: 100, width: 900, height: 740, rx: 28, ry: 28, fill: '#1e293b', stroke: '#14b8a6', strokeWidth: 4, name: 'Image Area' }));
        c.add(new fabric.Textbox('UPLOAD FEATURE PHOTO', { left: w / 2, top: 470, originX: 'center', originY: 'center', width: 760, fontSize: 38, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#94a3b8', textAlign: 'center', name: 'Slot Hint' }));
        c.add(new fabric.Textbox('NEW COLLECTION OUT NOW', { left: w / 2, top: 960, originX: 'center', width: 880, fontSize: 54, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Caption' }));
        c.add(new fabric.Textbox('@yourbrand • Link in Bio', { left: w / 2, top: 1100, originX: 'center', width: 780, fontSize: 34, fontFamily: 'Plus Jakarta Sans', fill: '#fbbf24', textAlign: 'center', name: 'Handle' }));
      }
    },
    {
      id: 'soc-ig-story', cat: 'social', sub: 'ig_story', title: 'Instagram Story / Reels (1080×1920)',
      width: 1080, height: 1920, thumbBg: 'linear-gradient(135deg, #0f766e, #d97706)', thumbText: '#ffffff', badge: '9:16',
      build(c, w, h) {
        c.setBackgroundColor(new fabric.Gradient({ type: 'linear', gradientUnits: 'percentage', coords: { x1: 0, y1: 0, x2: 0, y2: 1 }, colorStops: [{ offset: 0, color: '#0f766e' }, { offset: 1, color: '#134e4a' }] }), () => {});
        c.add(new fabric.Textbox('NEW STORY\nHIGHLIGHT', { left: w / 2, top: 380, originX: 'center', width: 880, fontSize: 108, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', lineHeight: 1.1, name: 'Title' }));
        c.add(new fabric.Rect({ left: 120, top: 760, width: 840, height: 680, rx: 32, ry: 32, fill: '#ffffff', name: 'Content Box' }));
        c.add(new fabric.Textbox('Add your photo, offer or announcement here', { left: w / 2, top: 1100, originX: 'center', originY: 'center', width: 720, fontSize: 42, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#334155', textAlign: 'center', name: 'Box Text' }));
        c.add(new fabric.Textbox('SWIPE UP / DM NOW', { left: w / 2, top: 1620, originX: 'center', width: 700, fontSize: 40, fontWeight: '800', fontFamily: 'Montserrat', fill: '#fde68a', textAlign: 'center', name: 'CTA' }));
      }
    },
    {
      id: 'soc-wa-status', cat: 'social', sub: 'wa_status', title: 'WhatsApp Status (1080×1920)',
      width: 1080, height: 1920, thumbBg: 'linear-gradient(135deg, #15803d, #0f766e)', thumbText: '#ffffff', badge: 'STATUS',
      build(c, w, h) {
        c.setBackgroundColor('#f0fdf4', () => {});
        addDecorativeBorder(c, w, h, '#15803d', '#d97706');
        c.add(new fabric.Textbox('সুপ্রভাত / GOOD MORNING', { left: w / 2, top: 480, originX: 'center', width: 880, fontSize: 72, fontWeight: '800', fontFamily: 'Hind Siliguri', fill: '#15803d', textAlign: 'center', name: 'Title' }));
        c.add(new fabric.Textbox('Wishing you a peaceful, productive & joyful day ahead!', { left: w / 2, top: 760, originX: 'center', width: 820, fontSize: 46, fontFamily: 'Plus Jakarta Sans', fill: '#1e293b', textAlign: 'center', lineHeight: 1.5, name: 'Message' }));
        c.add(new fabric.Textbox('— Shared via Crafta Studio', { left: w / 2, top: 1420, originX: 'center', width: 760, fontSize: 34, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#0f766e', textAlign: 'center', name: 'Footer' }));
      }
    },

    // === 4. EDUCATION ===
    {
      id: 'edu-front-page', cat: 'education', sub: 'project_front', title: 'School / College Project Front Page (A4)',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #ffffff, #ccfbf1)', thumbText: '#0f766e', badge: 'A4 PROJECT',
      build(c, w, h) {
        c.setBackgroundColor('#ffffff', () => {});
        addDecorativeBorder(c, w, h, '#0f766e', '#d97706');
        c.add(new fabric.Textbox('ST. XAVIER’S HIGH SCHOOL / COLLEGE', { left: w / 2, top: 165, originX: 'center', width: 980, fontSize: 46, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f766e', textAlign: 'center', name: 'School Name' }));
        c.add(new fabric.Textbox('ACADEMIC SESSION: 2026 – 2027', { left: w / 2, top: 245, originX: 'center', width: 840, fontSize: 28, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#64748b', textAlign: 'center', name: 'Session' }));
        c.add(new fabric.Rect({ left: w / 2, top: 430, originX: 'center', originY: 'center', width: 760, height: 120, rx: 16, ry: 16, fill: '#f0fdfa', stroke: '#0f766e', strokeWidth: 4, name: 'Title Box' }));
        c.add(new fabric.Textbox('PROJECT REPORT', { left: w / 2, top: 430, originX: 'center', originY: 'center', width: 700, fontSize: 58, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f172a', textAlign: 'center', name: 'Project Header' }));
        c.add(new fabric.Textbox('SUBJECT: ENVIRONMENTAL SCIENCE\nTOPIC: RENEWABLE ENERGY IN INDIA', { left: w / 2, top: 580, originX: 'center', width: 960, fontSize: 38, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#b45309', textAlign: 'center', lineHeight: 1.5, name: 'Subject Topic' }));

        c.add(new fabric.Rect({ left: 160, top: 820, width: 920, height: 520, rx: 20, ry: 20, fill: '#f8fafc', stroke: '#cbd5e1', strokeWidth: 3, name: 'Student Info Box' }));
        c.add(new fabric.Textbox('Student Name :  Rohan Chatterjee\nClass / Sem   :  Class XII (Science)\nRoll Number   :  24\nRegistration No.:  WB-2026-004819\nSubmitted To  :  Prof. A. Banerjee', { left: 220, top: 880, width: 820, fontSize: 36, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#0f172a', lineHeight: 1.85, name: 'Student Details' }));
        c.add(new fabric.Textbox('Teacher’s Signature                                  Date of Submission', { left: w / 2, top: 1520, originX: 'center', width: 960, fontSize: 28, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#475569', textAlign: 'center', name: 'Signature Line' }));
      }
    },
    {
      id: 'edu-certificate', cat: 'education', sub: 'certificate', title: 'Certificate of Merit (1754×1240)',
      width: 1754, height: 1240, thumbBg: 'linear-gradient(135deg, #fffbeb, #fde68a)', thumbText: '#78350f', badge: 'AWARD',
      build(c, w, h) {
        c.setBackgroundColor('#fffbeb', () => {});
        addDecorativeBorder(c, w, h, '#0f766e', '#d97706');
        c.add(new fabric.Textbox('CERTIFICATE OF ACHIEVEMENT', { left: w / 2, top: 175, originX: 'center', width: 1400, fontSize: 72, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f766e', textAlign: 'center', name: 'Cert Title' }));
        c.add(new fabric.Textbox('THIS CERTIFICATE IS PROUDLY PRESENTED TO', { left: w / 2, top: 310, originX: 'center', width: 1200, fontSize: 30, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#64748b', textAlign: 'center', charSpacing: 140, name: 'Sub' }));
        c.add(new fabric.Textbox('Ananya Mukherjee', { left: w / 2, top: 420, originX: 'center', width: 1300, fontSize: 102, fontWeight: '700', fontFamily: 'Playfair Display', fill: '#b45309', textAlign: 'center', name: 'Recipient' }));
        c.add(new fabric.Line([420, 565, 1334, 565], { stroke: '#d97706', strokeWidth: 3, name: 'Name Line' }));
        c.add(new fabric.Textbox('For outstanding performance and securing First Position in the Annual Science Exhibition 2026.', { left: w / 2, top: 625, originX: 'center', width: 1260, fontSize: 36, fontFamily: 'Plus Jakarta Sans', fill: '#1e293b', textAlign: 'center', lineHeight: 1.5, name: 'Description' }));
        c.add(new fabric.Textbox('Date: 06 Dec 2026                                          Principal / Director Signature', { left: w / 2, top: 980, originX: 'center', width: 1360, fontSize: 30, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#0f766e', textAlign: 'center', name: 'Signatures' }));
      }
    },
    {
      id: 'edu-coaching', cat: 'education', sub: 'coaching_poster', title: 'Coaching / Tuition Poster',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #0f766e, #0f172a)', thumbText: '#ffffff', badge: 'ADMISSION',
      build(c, w, h) {
        c.setBackgroundColor('#f8fafc', () => {});
        c.add(new fabric.Rect({ left: 0, top: 0, width: w, height: 340, fill: '#0f766e', name: 'Header' }));
        c.add(new fabric.Textbox('ADMISSION OPEN 2026–27', { left: w / 2, top: 110, originX: 'center', width: 1060, fontSize: 66, fontWeight: '800', fontFamily: 'Montserrat', fill: '#fef3c7', textAlign: 'center', name: 'Title' }));
        c.add(new fabric.Textbox('EXCELLENCE COACHING ACADEMY', { left: w / 2, top: 215, originX: 'center', width: 1020, fontSize: 40, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#ffffff', textAlign: 'center', name: 'Institute' }));
        c.add(new fabric.Textbox('CLASSES IX – XII • WBCHSE / CBSE / ICSE\n\n• Physics, Chemistry, Mathematics & Biology\n• Weekly Mock Tests & Printed Notes\n• Small Batch Size with Personal Care', { left: 130, top: 460, width: 980, fontSize: 40, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#0f172a', lineHeight: 1.7, name: 'Features' }));
        c.add(new fabric.Rect({ left: 0, top: h - 240, width: w, height: 240, fill: '#d97706', name: 'Footer' }));
        c.add(new fabric.Textbox('CALL FOR FREE DEMO CLASS: +91 98765 43210', { left: w / 2, top: h - 120, originX: 'center', originY: 'center', width: 1080, fontSize: 38, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'CTA' }));
      }
    },
    {
      id: 'edu-id-card', cat: 'education', sub: 'student_id', title: 'Student ID Card (640×1020)',
      width: 640, height: 1020, thumbBg: 'linear-gradient(135deg, #0f766e, #f0fdfa)', thumbText: '#0f172a', badge: 'ID CARD',
      build(c, w, h) {
        c.setBackgroundColor('#ffffff', () => {});
        c.add(new fabric.Rect({ left: 0, top: 0, width: w, height: 210, fill: '#0f766e', name: 'Header' }));
        c.add(new fabric.Textbox('NATIONAL PUBLIC\nSCHOOL', { left: w / 2, top: 105, originX: 'center', originY: 'center', width: 540, fontSize: 40, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'School' }));
        c.add(new fabric.Circle({ left: w / 2, top: 345, originX: 'center', originY: 'center', radius: 105, fill: '#e2e8f0', stroke: '#d97706', strokeWidth: 8, name: 'Photo Frame' }));
        c.add(new fabric.Textbox('STUDENT\nPHOTO', { left: w / 2, top: 345, originX: 'center', originY: 'center', width: 160, fontSize: 24, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#64748b', textAlign: 'center', name: 'Photo Text' }));
        c.add(new fabric.Textbox('PRIYA ROY', { left: w / 2, top: 500, originX: 'center', width: 540, fontSize: 44, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f172a', textAlign: 'center', name: 'Student Name' }));
        c.add(new fabric.Textbox('Class: X - A   |   Roll No: 12\nID No: NPS-2026-104\nBlood Group: O+\nPhone: +91 98765 43210', { left: 80, top: 600, width: 480, fontSize: 28, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#334155', lineHeight: 1.7, name: 'Details' }));
        c.add(new fabric.Rect({ left: 0, top: h - 70, width: w, height: 70, fill: '#d97706', name: 'Bottom Strip' }));
      }
    },
    {
      id: 'edu-timetable', cat: 'education', sub: 'timetable', title: 'Class Timetable (1754×1240)',
      width: 1754, height: 1240, thumbBg: 'linear-gradient(135deg, #f0fdfa, #fde68a)', thumbText: '#0f172a', badge: 'ROUTINE',
      build(c, w, h) {
        c.setBackgroundColor('#ffffff', () => {});
        c.add(new fabric.Rect({ left: 0, top: 0, width: w, height: 170, fill: '#0f766e', name: 'Header' }));
        c.add(new fabric.Textbox('WEEKLY CLASS TIMETABLE — CLASS X', { left: w / 2, top: 85, originX: 'center', originY: 'center', width: 1400, fontSize: 56, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Title' }));
        c.add(new fabric.Textbox('MON :  Math  |  English  |  Physics  |  History  |  Computer\nTUE :  Bengali  |  Math  |  Chemistry  |  Geography  |  Sports\nWED :  English  |  Biology  |  Math  |  Physics  |  Art\nTHU :  History  |  Math  |  Bengali  |  Chemistry  |  Lab\nFRI :  Computer  |  English  |  Biology  |  Math  |  Library', { left: 130, top: 290, width: 1500, fontSize: 40, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#0f172a', lineHeight: 2.1, name: 'Schedule' }));
      }
    }
  ];

  /* ---------- 6. i18n Application ---------- */
  function applyLanguage(lang) {
    if (!I18N[lang]) lang = 'en';
    state.lang = lang;
    localStorage.setItem(KEYS.lang, lang);
    document.documentElement.lang = lang;

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    $('drawerTitle').textContent = t(state.activePanel);
    updateCloudStatusUI();
    renderTemplateCategories();
    renderTemplatesGrid();
    renderElementsGrids();
    renderSizePresets();
    renderPageTabs();
    renderLayersList();
    renderSavedProjects();
    populateCategorySelects();
    renderAdminLists();
  }

  /* ---------- 7. Fabric.js Canvas Engine ---------- */
  function initCanvas() {
    const isTouch = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    fabric.Object.prototype.set({
      cornerSize: isTouch ? 22 : 12,
      touchCornerSize: 30,
      cornerColor: '#ffffff',
      cornerStrokeColor: '#0f766e',
      borderColor: '#0f766e',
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
      const updated = obj.getCenterPoint();
      if (Math.abs(updated.y - midY) < SNAP_THRESHOLD) {
        obj.setPositionByOrigin(new fabric.Point(updated.x, midY), 'center', 'center');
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
      ctx.strokeStyle = '#0f766e';
      ctx.lineWidth = 1.25;
      ctx.setLineDash([5, 5]);
      if (state.snapLines.v) {
        const x = (state.width / 2) * z;
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, state.height * z); ctx.stroke();
      }
      if (state.snapLines.h) {
        const y = (state.height / 2) * z;
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(state.width * z, y); ctx.stroke();
      }
      ctx.restore();
    });

    canvas.on('selection:created', handleSelectionChange);
    canvas.on('selection:updated', handleSelectionChange);
    canvas.on('selection:cleared', handleSelectionCleared);
    canvas.on('object:added', () => { if (!state.isRestoring) { saveHistorySnapshot(); renderLayersList(); } });
    canvas.on('object:modified', () => { if (!state.isRestoring) { saveHistorySnapshot(); renderLayersList(); syncControlsFromActiveObject(); } });
    canvas.on('object:removed', () => { if (!state.isRestoring) { saveHistorySnapshot(); renderLayersList(); } });

    state.pages = [{ id: Date.now(), json: serializeCanvas() }];
    state.currentPageIndex = 0;
    resetHistory();
    fitCanvasToViewport();
    renderPageTabs();
    renderLayersList();
  }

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

  /* ---------- 8. 20-Step Undo / Redo & Multi-Page ---------- */
  function serializeCanvas() {
    return JSON.stringify(canvas.toJSON(SERIALIZE_PROPS));
  }

  function resetHistory() {
    state.history = [serializeCanvas()];
    state.historyIndex = 0;
    updateHistoryButtons();
  }

  function saveHistorySnapshot() {
    if (state.isRestoring) return;
    const snap = serializeCanvas();
    if (state.history[state.historyIndex] === snap) { saveCurrentPageData(); return; }
    state.history = state.history.slice(0, state.historyIndex + 1);
    state.history.push(snap);
    if (state.history.length > MAX_HISTORY) state.history.shift();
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
    restoreFromJSON(state.history[state.historyIndex], () => { updateHistoryButtons(); saveCurrentPageData(); });
  }

  function redo() {
    if (state.historyIndex >= state.history.length - 1) return;
    state.historyIndex += 1;
    restoreFromJSON(state.history[state.historyIndex], () => { updateHistoryButtons(); saveCurrentPageData(); });
  }

  function saveCurrentPageData() {
    if (state.pages[state.currentPageIndex]) {
      state.pages[state.currentPageIndex].json = serializeCanvas();
    }
  }

  function switchPage(idx) {
    if (idx < 0 || idx >= state.pages.length || idx === state.currentPageIndex) return;
    saveCurrentPageData();
    state.currentPageIndex = idx;
    restoreFromJSON(state.pages[idx].json, () => { resetHistory(); renderPageTabs(); });
  }

  function addPage() {
    saveCurrentPageData();
    const blank = JSON.stringify({ version: fabric.version, objects: [], background: '#ffffff' });
    state.pages.push({ id: Date.now(), json: blank });
    state.currentPageIndex = state.pages.length - 1;
    restoreFromJSON(blank, () => { resetHistory(); renderPageTabs(); });
  }

  function duplicatePage() {
    saveCurrentPageData();
    const copy = state.pages[state.currentPageIndex].json;
    state.pages.splice(state.currentPageIndex + 1, 0, { id: Date.now(), json: copy });
    state.currentPageIndex += 1;
    restoreFromJSON(copy, () => { resetHistory(); renderPageTabs(); });
  }

  function deletePage() {
    if (state.pages.length <= 1) { showToast(t('toastLastPage')); return; }
    state.pages.splice(state.currentPageIndex, 1);
    if (state.currentPageIndex >= state.pages.length) state.currentPageIndex = state.pages.length - 1;
    restoreFromJSON(state.pages[state.currentPageIndex].json, () => {
      resetHistory();
      renderPageTabs();
      showToast(t('toastDeleted'));
    });
  }

  function renderPageTabs() {
    const container = $('pageTabs');
    container.innerHTML = '';
    state.pages.forEach((_, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'page-tab' + (idx === state.currentPageIndex ? ' active' : '');
      btn.textContent = `${t('pageLabel')} ${idx + 1}`;
      btn.addEventListener('click', () => switchPage(idx));
      container.appendChild(btn);
    });
  }

  /* ---------- 9. Object Color & Context Bar ---------- */
  function normalizeHex(col) {
    if (!col || typeof col !== 'string') return '#0f766e';
    if (/^#[0-9a-fA-F]{6}$/.test(col)) return col;
    if (/^#[0-9a-fA-F]{3}$/.test(col)) return '#' + col[1] + col[1] + col[2] + col[2] + col[3] + col[3];
    return '#0f766e';
  }

  function isTextObject(obj) {
    return obj && (obj.type === 'textbox' || obj.type === 'i-text' || obj.type === 'text');
  }

  function getObjectPrimaryColor(obj) {
    if (!obj) return '#0f766e';
    if (obj.type === 'group' && obj._objects && obj._objects.length) {
      const first = obj._objects.find((c) => typeof c.fill === 'string' && c.fill && c.fill !== 'none');
      return normalizeHex(first ? first.fill : '#0f766e');
    }
    if (obj.type === 'line') return normalizeHex(obj.stroke || '#0f766e');
    return normalizeHex(typeof obj.fill === 'string' ? obj.fill : '#0f766e');
  }

  function setObjectPrimaryColor(obj, color) {
    if (!obj) return;
    if (obj.type === 'group' && obj._objects) {
      obj._objects.forEach((child) => {
        if (child.fill && child.fill !== 'none') child.set('fill', color);
        if (child.stroke && child.stroke !== 'none' && (!child.fill || child.fill === 'none')) child.set('stroke', color);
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
      obj._objects.forEach((child) => child.set({ stroke: color, strokeWidth: child.strokeWidth || 1 }));
    } else {
      obj.set({ stroke: color, strokeWidth: obj.strokeWidth || 2 });
    }
    canvas.requestRenderAll();
  }

  function handleSelectionChange() {
    const obj = canvas.getActiveObject();
    if (!obj) { handleSelectionCleared(); return; }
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

    $('ctxTextOnly').classList.toggle('hidden', !isText);
    $('ctxStrokeWrap').classList.toggle('hidden', isImage);
    $('ctxColor').value = getObjectPrimaryColor(obj);
    $('ctxStrokeColor').value = normalizeHex(obj.stroke || '#0f172a');
    $('ctxOpacity').value = obj.opacity != null ? obj.opacity : 1;
    $('ctxLock').classList.toggle('active', !!obj.lockMovementX);

    if (isText) {
      $('ctxFont').value = obj.fontFamily || 'Plus Jakarta Sans';
      $('ctxSize').value = Math.round(obj.fontSize || 48);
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
    if (isImage) syncPhotoPanelFromImage(obj);
  }

  /* ---------- 10. Text Tool ---------- */
  function addTextObject(preset) {
    const configs = {
      heading: { text: state.lang === 'bn' ? 'নতুন হেডিং লিখুন' : state.lang === 'hi' ? 'नई हेडिंग लिखें' : 'Add a Heading', fontSize: 72, fontWeight: '700', width: Math.min(720, state.width * 0.8) },
      subheading: { text: state.lang === 'bn' ? 'সাব-হেডিং লিখুন' : state.lang === 'hi' ? 'सब-हेडिंग लिखें' : 'Add a Subheading', fontSize: 44, fontWeight: '600', width: Math.min(640, state.width * 0.75) },
      body: { text: state.lang === 'bn' ? 'আপনার বিবরণ এখানে লিখুন।' : state.lang === 'hi' ? 'अपना विवरण यहाँ लिखें।' : 'Write your clean body copy here.', fontSize: 28, fontWeight: '400', width: Math.min(600, state.width * 0.7) }
    };
    const cfg = configs[preset] || configs.heading;
    const defaultFont = state.lang === 'bn' ? 'Hind Siliguri' : state.lang === 'hi' ? 'Noto Sans Devanagari' : 'Plus Jakarta Sans';
    const tb = new fabric.Textbox(cfg.text, {
      left: state.width / 2, top: state.height / 2, originX: 'center', originY: 'center',
      width: cfg.width, fontSize: cfg.fontSize, fontWeight: cfg.fontWeight,
      fontFamily: $('textFontSelect').value || defaultFont,
      fill: $('textColorInput').value || '#0f172a', textAlign: 'center', lineHeight: 1.25,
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
      obj.set('shadow', new fabric.Shadow({ color: $('textShadowColor').value, blur: Number($('textShadowBlur').value), offsetX: 3, offsetY: 4 }));
    } else {
      obj.set('shadow', null);
    }
    canvas.requestRenderAll();
    saveHistorySnapshot();
  }

  /* ---------- 11. Photos, Photo Filters & Free Stock Photo Search ---------- */
  function addImageUrlToCanvas(url, label) {
    fabric.Image.fromURL(url, (img) => {
      if (!img) { showToast('Could not load image'); return; }
      const maxW = state.width * 0.65;
      const maxH = state.height * 0.65;
      const scale = Math.min(maxW / img.width, maxH / img.height, 1);
      img.set({
        left: state.width / 2, top: state.height / 2, originX: 'center', originY: 'center',
        scaleX: scale, scaleY: scale, name: (label || 'Photo').slice(0, 18),
        strokeUniform: true, craftaRadius: 0
      });
      canvas.add(img);
      canvas.setActiveObject(img);
      canvas.requestRenderAll();
      closeDrawerOnMobile();
    }, { crossOrigin: 'anonymous' });
  }

  function handlePhotoUpload(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => addImageUrlToCanvas(ev.target.result, file.name);
    reader.readAsDataURL(file);
  }

  function getActiveImage() {
    const obj = canvas.getActiveObject();
    return obj && obj.type === 'image' ? obj : null;
  }

  function syncPhotoPanelFromImage(img) {
    const filters = img.filters || [];
    const findF = (type) => filters.find((f) => f && f.type === type);
    const b = findF('Brightness') ? findF('Brightness').brightness : 0;
    const c = findF('Contrast') ? findF('Contrast').contrast : 0;
    const s = findF('Saturation') ? findF('Saturation').saturation : 0;
    $('photoBrightness').value = b; $('photoBrightnessVal').textContent = Math.round(b * 100);
    $('photoContrast').value = c; $('photoContrastVal').textContent = Math.round(c * 100);
    $('photoSaturation').value = s; $('photoSaturationVal').textContent = Math.round(s * 100);
    $('photoOpacity').value = img.opacity != null ? img.opacity : 1;
    $('photoOpacityVal').textContent = Math.round((img.opacity != null ? img.opacity : 1) * 100) + '%';
    $('btnPhotoGrayscale').classList.toggle('active-toggle', !!findF('Grayscale'));
    $('btnPhotoSepia').classList.toggle('active-toggle', !!findF('Sepia'));
    const rad = img.craftaRadius || 0;
    $('photoRadius').value = rad; $('photoRadiusVal').textContent = rad;
    const bw = img.strokeWidth || 0;
    $('photoBorderWidth').value = bw; $('photoBorderWidthVal').textContent = bw;
    $('photoBorderColor').value = normalizeHex(img.stroke || '#0f766e');
  }

  function applyPhotoFiltersFromUI() {
    const img = getActiveImage();
    if (!img) { showToast(t('toastSelectPhoto')); return; }
    const b = parseFloat($('photoBrightness').value);
    const c = parseFloat($('photoContrast').value);
    const s = parseFloat($('photoSaturation').value);
    const useGray = $('btnPhotoGrayscale').classList.contains('active-toggle');
    const useSepia = $('btnPhotoSepia').classList.contains('active-toggle');
    $('photoBrightnessVal').textContent = Math.round(b * 100);
    $('photoContrastVal').textContent = Math.round(c * 100);
    $('photoSaturationVal').textContent = Math.round(s * 100);
    const next = [];
    if (b !== 0) next.push(new fabric.Image.filters.Brightness({ brightness: b }));
    if (c !== 0) next.push(new fabric.Image.filters.Contrast({ contrast: c }));
    if (s !== 0) next.push(new fabric.Image.filters.Saturation({ saturation: s }));
    if (useGray) next.push(new fabric.Image.filters.Grayscale());
    if (useSepia) next.push(new fabric.Image.filters.Sepia());
    img.filters = next;
    img.applyFilters();
    canvas.requestRenderAll();
    saveHistorySnapshot();
  }

  function applyPhotoRoundedMask(radius) {
    const img = getActiveImage();
    if (!img) return;
    img.craftaRadius = radius;
    img.set('clipPath', radius > 0 ? new fabric.Rect({ width: img.width, height: img.height, rx: radius, ry: radius, originX: 'center', originY: 'center' }) : null);
    canvas.requestRenderAll();
    saveHistorySnapshot();
  }

  function getStockApiKeys() {
    try { return JSON.parse(localStorage.getItem(KEYS.stockKeys) || '{}'); } catch { return {}; }
  }

  async function searchFreeStockPhotos(query) {
    const q = (query || $('stockSearchInput').value || '').trim();
    if (!q) return;
    $('stockSearchInput').value = q;
    const provider = $('stockProviderSelect').value;
    const status = $('stockStatus');
    const grid = $('stockResultsGrid');
    status.textContent = t('searching');
    grid.innerHTML = '';

    try {
      let items = [];
      if (provider === 'wikimedia') {
        const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(q + ' filetype:bitmap')}&gsrnamespace=6&gsrlimit=20&prop=imageinfo&iiprop=url|mime&iiurlwidth=600&format=json&origin=*`;
        const resp = await fetch(url);
        const data = await resp.json();
        const pages = (data.query && data.query.pages) ? Object.values(data.query.pages) : [];
        items = pages.map((p) => {
          const info = p.imageinfo && p.imageinfo[0];
          if (!info || !info.mime || !info.mime.startsWith('image/')) return null;
          return { thumb: info.thumburl || info.url, full: info.thumburl || info.url, title: p.title.replace('File:', '') };
        }).filter(Boolean);
      } else if (provider === 'pixabay') {
        const key = getStockApiKeys().pixabay;
        if (!key) { status.textContent = 'Add Pixabay API key in Admin -> Cloud Sync / Settings.'; return; }
        const resp = await fetch(`https://pixabay.com/api/?key=${encodeURIComponent(key)}&q=${encodeURIComponent(q)}&image_type=photo&per_page=20`);
        const data = await resp.json();
        items = (data.hits || []).map((h) => ({ thumb: h.previewURL, full: h.webformatURL, title: h.tags }));
      } else if (provider === 'pexels') {
        const key = getStockApiKeys().pexels;
        if (!key) { status.textContent = 'Add Pexels API key in Admin -> Cloud Sync / Settings.'; return; }
        const resp = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=20`, { headers: { Authorization: key } });
        const data = await resp.json();
        items = (data.photos || []).map((p) => ({ thumb: p.src.medium, full: p.src.large, title: p.alt || q }));
      }

      if (!items.length) { status.textContent = t('noResults'); return; }
      status.textContent = `${items.length} photos`;
      items.forEach((it) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'stock-item';
        btn.title = it.title;
        btn.innerHTML = `<img src="${it.thumb}" alt="${escapeHtml(it.title)}" loading="lazy" />`;
        btn.addEventListener('click', () => addImageUrlToCanvas(it.full, it.title));
        grid.appendChild(btn);
      });
    } catch {
      status.textContent = t('noResults');
    }
  }

  /* ---------- 12. Elements: Shapes, Built-in SVG, Live Iconify Search & Community Stickers ---------- */
  function addShape(shapeId) {
    const fill = $('elFillColor').value || '#0f766e';
    const stroke = $('elStrokeColor').value || '#0f172a';
    const cx = state.width / 2;
    const cy = state.height / 2;
    const base = Math.round(Math.min(state.width, state.height) * 0.24);
    let obj = null;

    switch (shapeId) {
      case 'rect': obj = new fabric.Rect({ left: cx, top: cy, originX: 'center', originY: 'center', width: base * 1.3, height: base, fill, stroke, strokeWidth: 0, name: 'Rectangle' }); break;
      case 'roundRect': obj = new fabric.Rect({ left: cx, top: cy, originX: 'center', originY: 'center', width: base * 1.3, height: base, rx: 24, ry: 24, fill, stroke, strokeWidth: 0, name: 'Rounded Box' }); break;
      case 'circle': obj = new fabric.Circle({ left: cx, top: cy, originX: 'center', originY: 'center', radius: base / 2, fill, stroke, strokeWidth: 0, name: 'Circle' }); break;
      case 'triangle': obj = new fabric.Triangle({ left: cx, top: cy, originX: 'center', originY: 'center', width: base, height: base, fill, stroke, strokeWidth: 0, name: 'Triangle' }); break;
      case 'star': obj = new fabric.Polygon(createStarPoints(5, base * 0.55, base * 0.25), { left: cx, top: cy, originX: 'center', originY: 'center', fill, stroke, strokeWidth: 0, name: 'Star' }); break;
      case 'arrow': obj = new fabric.Polygon([{ x: 0, y: 35 }, { x: 140, y: 35 }, { x: 140, y: 0 }, { x: 220, y: 65 }, { x: 140, y: 130 }, { x: 140, y: 95 }, { x: 0, y: 95 }], { left: cx, top: cy, originX: 'center', originY: 'center', fill, stroke, strokeWidth: 0, name: 'Arrow' }); break;
      case 'line': obj = new fabric.Line([cx - base, cy, cx + base, cy], { stroke: fill, strokeWidth: 8, strokeLineCap: 'round', originX: 'center', originY: 'center', name: 'Line' }); break;
      case 'badge': obj = new fabric.Polygon(createStarPoints(12, base * 0.58, base * 0.44), { left: cx, top: cy, originX: 'center', originY: 'center', fill, stroke, strokeWidth: 0, name: 'Offer Badge' }); break;
      default: return;
    }
    canvas.add(obj);
    canvas.setActiveObject(obj);
    canvas.requestRenderAll();
    closeDrawerOnMobile();
  }

  function addSvgStringToCanvas(svgString, name) {
    const fill = $('elFillColor').value || '#0f766e';
    const colored = svgString.replace(/currentColor/g, fill);
    fabric.loadSVGFromString(colored, (objects, options) => {
      if (!objects || !objects.length) return;
      const grp = fabric.util.groupSVGElements(objects, options);
      const targetSize = Math.round(Math.min(state.width, state.height) * 0.18);
      const scale = targetSize / Math.max(grp.width || 24, grp.height || 24);
      grp.set({ left: state.width / 2, top: state.height / 2, originX: 'center', originY: 'center', scaleX: scale, scaleY: scale, name: (name || 'Icon').slice(0, 20) });
      canvas.add(grp);
      canvas.setActiveObject(grp);
      canvas.requestRenderAll();
      closeDrawerOnMobile();
    });
  }

  async function searchIconifyIcons(query) {
    const q = (query || $('iconifySearchInput').value || '').trim();
    if (!q) return;
    $('iconifySearchInput').value = q;
    const status = $('iconifyStatus');
    const grid = $('iconifyResultsGrid');
    status.textContent = t('searching');
    grid.innerHTML = '';

    try {
      const resp = await fetch(`https://api.iconify.design/search?query=${encodeURIComponent(q)}&limit=36`);
      const data = await resp.json();
      const icons = data.icons || [];
      if (!icons.length) { status.textContent = t('noResults'); return; }
      status.textContent = `${icons.length} SVG icons`;
      icons.forEach((fullId) => {
        const parts = fullId.split(':');
        if (parts.length !== 2) return;
        const [prefix, name] = parts;
        const svgUrl = `https://api.iconify.design/${prefix}/${name}.svg`;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'iconify-btn';
        btn.title = fullId;
        btn.innerHTML = `<img src="${svgUrl}" alt="${escapeHtml(name)}" loading="lazy" />`;
        btn.addEventListener('click', async () => {
          try {
            const svgResp = await fetch(svgUrl);
            const svgText = await svgResp.text();
            addSvgStringToCanvas(svgText, name);
          } catch {
            showToast('Failed to load SVG');
          }
        });
        grid.appendChild(btn);
      });
    } catch {
      status.textContent = t('noResults');
    }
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
      btn.addEventListener('click', () => addSvgStringToCanvas(ic.svg, t(ic.labelKey)));
      iGrid.appendChild(btn);
    });

    // Community / Admin published stickers
    const stickers = state.publishedItems.filter((it) => it.itemType === 'sticker');
    const wrap = $('communityStickersWrap');
    const cGrid = $('communityStickersGrid');
    if (stickers.length) {
      wrap.classList.remove('hidden');
      cGrid.innerHTML = '';
      stickers.forEach((st) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'element-btn';
        btn.title = st.creatorName ? `${st.title} — ${t('designedBy')} ${st.creatorName}` : st.title;
        btn.innerHTML = `<img src="${st.imageData || st.thumb}" alt="${escapeHtml(st.title)}" /><span>${escapeHtml(st.title.slice(0, 12))}</span>`;
        btn.addEventListener('click', () => addImageUrlToCanvas(st.imageData || st.thumb, st.title));
        cGrid.appendChild(btn);
      });
    } else {
      wrap.classList.add('hidden');
    }
  }

  function initQuickSearchChips() {
    const iconChips = ['wedding', 'flower', 'lotus', 'food', 'school', 'crown', 'star', 'whatsapp'];
    const icWrap = $('iconQuickChips');
    icWrap.innerHTML = '';
    iconChips.forEach((word) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip-btn'; b.textContent = word;
      b.addEventListener('click', () => searchIconifyIcons(word));
      icWrap.appendChild(b);
    });

    const stockChips = ['marigold flower', 'indian wedding', 'bengali sweets', 'diwali diya', 'books', 'kolkata'];
    const stWrap = $('stockQuickChips');
    stWrap.innerHTML = '';
    stockChips.forEach((word) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip-btn'; b.textContent = word;
      b.addEventListener('click', () => searchFreeStockPhotos(word));
      stWrap.appendChild(b);
    });
  }

  /* ---------- 13. Background & Layers ---------- */
  function setSolidBackground(color) {
    canvas.setBackgroundColor(color, () => { canvas.requestRenderAll(); saveHistorySnapshot(); });
  }

  function setGradientBackground(g) {
    const grad = new fabric.Gradient({
      type: 'linear', gradientUnits: 'percentage', coords: { x1: 0, y1: 0, x2: 1, y2: 1 },
      colorStops: [{ offset: 0, color: g.c1 }, { offset: 1, color: g.c2 }]
    });
    canvas.setBackgroundImage(null, () => {
      canvas.setBackgroundColor(grad, () => { canvas.requestRenderAll(); saveHistorySnapshot(); });
    });
  }

  function setBackgroundImageFromUrl(url, callback) {
    fabric.Image.fromURL(url, (img) => {
      if (!img) { if (callback) callback(); return; }
      const scale = Math.max(state.width / img.width, state.height / img.height);
      img.set({ originX: 'center', originY: 'center', left: state.width / 2, top: state.height / 2, scaleX: scale, scaleY: scale });
      canvas.setBackgroundImage(img, () => {
        canvas.requestRenderAll();
        if (callback) callback();
      });
    }, { crossOrigin: 'anonymous' });
  }

  function initBackgroundPanel() {
    const swRow = $('bgSwatches');
    swRow.innerHTML = '';
    SOLID_SWATCHES.forEach((col) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'swatch-btn'; b.style.background = col; b.title = col;
      b.addEventListener('click', () => { $('bgSolidColor').value = col; setSolidBackground(col); });
      swRow.appendChild(b);
    });

    const gGrid = $('bgGradientsGrid');
    gGrid.innerHTML = '';
    GRADIENTS.forEach((g) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'gradient-btn';
      b.style.background = `linear-gradient(${g.angle}deg, ${g.c1}, ${g.c2})`;
      b.title = g.name;
      b.addEventListener('click', () => setGradientBackground(g));
      gGrid.appendChild(b);
    });
  }

  function getLayerDisplayName(obj, idx) {
    if (isTextObject(obj) && obj.text) return obj.text.replace(/\s+/g, ' ').trim().slice(0, 22) || 'Text';
    return obj.name || `${obj.type} ${idx + 1}`;
  }

  function toggleObjectLock(obj) {
    if (!obj) return;
    const locked = !obj.lockMovementX;
    obj.set({ lockMovementX: locked, lockMovementY: locked, lockScalingX: locked, lockScalingY: locked, lockRotation: locked, hasControls: !locked });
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
      list.innerHTML = `<p class="panel-hint">${escapeHtml(t('noLayers'))}</p>`;
      return;
    }
    const activeObj = canvas.getActiveObject();
    for (let i = objs.length - 1; i >= 0; i--) {
      const obj = objs[i];
      const item = document.createElement('div');
      item.className = 'layer-item' + (obj === activeObj ? ' selected' : '');
      const info = document.createElement('div');
      info.className = 'layer-info';
      info.innerHTML = `<div class="layer-name">${escapeHtml(getLayerDisplayName(obj, i))}</div><div class="layer-type">${obj.type}</div>`;
      info.addEventListener('click', () => {
        if (!obj.visible) obj.set('visible', true);
        canvas.setActiveObject(obj); canvas.requestRenderAll(); renderLayersList();
      });

      const acts = document.createElement('div');
      acts.className = 'layer-actions';
      const mkBtn = (label, titleKey, cls, fn) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'layer-act-btn ' + (cls || ''); b.title = t(titleKey); b.textContent = label;
        b.addEventListener('click', (e) => { e.stopPropagation(); fn(); });
        return b;
      };
      acts.appendChild(mkBtn('⤒', 'bringToFront', '', () => { canvas.bringToFront(obj); canvas.requestRenderAll(); saveHistorySnapshot(); renderLayersList(); }));
      acts.appendChild(mkBtn('↑', 'bringForward', '', () => { canvas.bringForward(obj); canvas.requestRenderAll(); saveHistorySnapshot(); renderLayersList(); }));
      acts.appendChild(mkBtn('↓', 'sendBackward', '', () => { canvas.sendBackwards(obj); canvas.requestRenderAll(); saveHistorySnapshot(); renderLayersList(); }));
      acts.appendChild(mkBtn('⤓', 'sendToBack', '', () => { canvas.sendToBack(obj); canvas.requestRenderAll(); saveHistorySnapshot(); renderLayersList(); }));
      acts.appendChild(mkBtn(obj.lockMovementX ? '🔒' : '🔓', 'lock', obj.lockMovementX ? 'active' : '', () => toggleObjectLock(obj)));
      acts.appendChild(mkBtn(obj.visible === false ? '🙈' : '👁', 'layers', obj.visible === false ? 'active' : '', () => { obj.set('visible', obj.visible === false); canvas.requestRenderAll(); saveHistorySnapshot(); renderLayersList(); }));
      acts.appendChild(mkBtn('✕', 'delete', 'del', () => { canvas.remove(obj); canvas.discardActiveObject(); canvas.requestRenderAll(); }));

      item.appendChild(info); item.appendChild(acts);
      list.appendChild(item);
    }
  }

  /* ---------- 14. 4-Category Template Browser & Loaders ---------- */
  function renderTemplateCategories() {
    const tabs = $('templateCatTabs');
    tabs.innerHTML = '';
    Object.keys(CATEGORIES).forEach((catKey) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cat-tab-btn' + (state.activeCategory === catKey ? ' active' : '');
      btn.textContent = t(CATEGORIES[catKey].labelKey);
      btn.addEventListener('click', () => {
        state.activeCategory = catKey;
        state.activeSubcat = 'all';
        renderTemplateCategories();
        renderTemplatesGrid();
      });
      tabs.appendChild(btn);
    });

    const subWrap = $('templateSubcatPills');
    subWrap.innerHTML = '';
    const allBtn = document.createElement('button');
    allBtn.type = 'button';
    allBtn.className = 'subcat-pill' + (state.activeSubcat === 'all' ? ' active' : '');
    allBtn.textContent = t('allSub');
    allBtn.addEventListener('click', () => { state.activeSubcat = 'all'; renderTemplateCategories(); renderTemplatesGrid(); });
    subWrap.appendChild(allBtn);

    CATEGORIES[state.activeCategory].subs.forEach((sub) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'subcat-pill' + (state.activeSubcat === sub.id ? ' active' : '');
      b.textContent = t(sub.labelKey);
      b.addEventListener('click', () => { state.activeSubcat = sub.id; renderTemplateCategories(); renderTemplatesGrid(); });
      subWrap.appendChild(b);
    });
  }

  function addPlaceholderOverlay(setKey, w, h) {
    if (!setKey || setKey === 'none') return;
    if (setKey === 'wedding_bn') {
      canvas.add(new fabric.Textbox('শুভ বিবাহ', { left: w / 2, top: h * 0.14, originX: 'center', width: w * 0.8, fontSize: Math.round(w * 0.08), fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#7f1d1d', textAlign: 'center', name: 'Title' }));
      canvas.add(new fabric.Textbox('পাত্রের নাম ও পাত্রীর নাম', { left: w / 2, top: h * 0.44, originX: 'center', width: w * 0.8, fontSize: Math.round(w * 0.055), fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#991b1b', textAlign: 'center', name: 'Names' }));
      canvas.add(new fabric.Textbox('তারিখ ও স্থান এখানে লিখুন', { left: w / 2, top: h * 0.72, originX: 'center', width: w * 0.8, fontSize: Math.round(w * 0.032), fontWeight: '600', fontFamily: 'Hind Siliguri', fill: '#0f172a', textAlign: 'center', name: 'Venue' }));
    } else if (setKey === 'menu_bn') {
      canvas.add(new fabric.Textbox('প্রীতিভোজ মেনু কার্ড', { left: w / 2, top: h * 0.12, originX: 'center', width: w * 0.8, fontSize: Math.round(w * 0.06), fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#0f766e', textAlign: 'center', name: 'Menu Title' }));
      canvas.add(new fabric.Textbox('• স্টার্টার:\n• মেইন কোর্স:\n• চাটনি, দই ও মিষ্টি:', { left: w / 2, top: h * 0.35, originX: 'center', width: w * 0.78, fontSize: Math.round(w * 0.035), fontFamily: 'Hind Siliguri', fill: '#0f172a', textAlign: 'center', lineHeight: 1.8, name: 'Menu Items' }));
    } else if (setKey === 'school_front') {
      canvas.add(new fabric.Textbox('SCHOOL / COLLEGE NAME', { left: w / 2, top: h * 0.12, originX: 'center', width: w * 0.82, fontSize: Math.round(w * 0.045), fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f766e', textAlign: 'center', name: 'School' }));
      canvas.add(new fabric.Textbox('Student Name:\nClass & Roll No:\nSubject:\nRegistration No:', { left: w * 0.16, top: h * 0.52, width: w * 0.7, fontSize: Math.round(w * 0.032), fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#0f172a', lineHeight: 1.8, name: 'Student Fields' }));
    } else if (setKey === 'offer_poster') {
      canvas.add(new fabric.Textbox('SPECIAL OFFER • 50% OFF', { left: w / 2, top: h * 0.18, originX: 'center', width: w * 0.85, fontSize: Math.round(w * 0.065), fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Offer Headline' }));
    } else if (setKey === 'certificate') {
      canvas.add(new fabric.Textbox('CERTIFICATE OF MERIT', { left: w / 2, top: h * 0.18, originX: 'center', width: w * 0.8, fontSize: Math.round(w * 0.045), fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f766e', textAlign: 'center', name: 'Cert Title' }));
      canvas.add(new fabric.Textbox('Recipient Name', { left: w / 2, top: h * 0.44, originX: 'center', width: w * 0.7, fontSize: Math.round(w * 0.055), fontWeight: '700', fontFamily: 'Playfair Display', fill: '#b45309', textAlign: 'center', name: 'Recipient' }));
    }
  }

  function loadBuiltinTemplate(tpl) {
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

  function loadPublishedTemplate(item) {
    const w = item.width || 1080;
    const h = item.height || 1080;
    updateCanvasDimensions(w, h);
    if (item.fabricJson) {
      restoreFromJSON(item.fabricJson, () => {
        saveHistorySnapshot();
        closeDrawerOnMobile();
      });
    } else if (item.imageData || item.thumb) {
      state.isRestoring = true;
      canvas.clear();
      setBackgroundImageFromUrl(item.imageData || item.thumb, () => {
        addPlaceholderOverlay(item.placeholderSet, w, h);
        canvas.renderAll();
        state.isRestoring = false;
        handleSelectionCleared();
        saveHistorySnapshot();
        renderLayersList();
        closeDrawerOnMobile();
      });
    }
  }

  function renderTemplatesGrid() {
    const grid = $('templatesGrid');
    grid.innerHTML = '';

    const matchFilter = (item) => item.cat === state.activeCategory && (state.activeSubcat === 'all' || item.sub === state.activeSubcat);
    const customCards = state.publishedItems.filter((it) => it.itemType !== 'sticker' && matchFilter(it));
    const builtIns = BUILTIN_TEMPLATES.filter(matchFilter);

    // Render approved community / admin cards first
    customCards.forEach((it) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'template-card';
      const creditText = it.creatorName ? `${t('designedBy')} ${it.creatorName}${it.creatorCity ? ', ' + it.creatorCity : ''}` : '';
      card.innerHTML = `
        <div class="template-thumb" style="background:#f1f5f9;">
          <img src="${it.thumb || it.imageData}" alt="${escapeHtml(it.title)}" loading="lazy" />
        </div>
        <div class="template-meta">
          <div class="template-name">${escapeHtml(it.title)}</div>
          <div class="template-dim">${it.width} × ${it.height} px</div>
          ${creditText ? `<span class="credit-badge">${escapeHtml(creditText)}</span>` : ''}
        </div>
      `;
      card.addEventListener('click', () => loadPublishedTemplate(it));
      grid.appendChild(card);
    });

    // Render built-in templates
    builtIns.forEach((tpl) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'template-card';
      card.innerHTML = `
        <div class="template-thumb" style="background:${tpl.thumbBg};color:${tpl.thumbText};">
          <span class="template-thumb-badge">${escapeHtml(tpl.badge)}</span>
          <span class="template-thumb-title">${escapeHtml(tpl.title)}</span>
        </div>
        <div class="template-meta">
          <div class="template-name">${escapeHtml(tpl.title)}</div>
          <div class="template-dim">${tpl.width} × ${tpl.height} px</div>
        </div>
      `;
      card.addEventListener('click', () => loadBuiltinTemplate(tpl));
      grid.appendChild(card);
    });
  }

  /* ---------- 15. Size Presets & Category Dropdown Helpers ---------- */
  function renderSizePresets() {
    const list = $('sizePresetsList');
    list.innerHTML = '';
    SIZE_PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'preset-btn';
      btn.innerHTML = `<div class="preset-title">${escapeHtml(t(p.key))}</div><div class="preset-size">${p.width} × ${p.height} px</div>`;
      btn.addEventListener('click', () => { updateCanvasDimensions(p.width, p.height); closeModal('sizeModal'); });
      list.appendChild(btn);
    });

    // Admin size dropdown
    const adminSel = $('adminSizePreset');
    if (adminSel) {
      adminSel.innerHTML = '';
      SIZE_PRESETS.forEach((p) => {
        const opt = document.createElement('option');
        opt.value = `${p.width}x${p.height}`;
        opt.textContent = `${t(p.key)} (${p.width}×${p.height})`;
        adminSel.appendChild(opt);
      });
    }
  }

  function populateSubcatDropdown(catSelectId, subSelectId) {
    const catKey = $(catSelectId).value || 'festivals';
    const subSel = $(subSelectId);
    subSel.innerHTML = '';
    (CATEGORIES[catKey] ? CATEGORIES[catKey].subs : []).forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = t(s.labelKey);
      subSel.appendChild(opt);
    });
  }

  function populateCategorySelects() {
    [['shareCategorySelect', 'shareSubcatSelect'], ['adminCategorySelect', 'adminSubcatSelect']].forEach(([cId, sId]) => {
      const cSel = $(cId);
      if (!cSel) return;
      const prev = cSel.value || 'festivals';
      cSel.innerHTML = '';
      Object.keys(CATEGORIES).forEach((k) => {
        const opt = document.createElement('option');
        opt.value = k;
        opt.textContent = t(CATEGORIES[k].labelKey);
        cSel.appendChild(opt);
      });
      cSel.value = prev;
      populateSubcatDropdown(cId, sId);
    });
  }

  /* ---------- 16. Compress Uploaded Image to Safe Data URL ---------- */
  function readAndCompressImage(file, maxSide) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min(maxSide / img.width, maxSide / img.height, 1);
          const w = Math.round(img.width * scale);
          const h = Math.round(img.height * scale);
          const c = document.createElement('canvas');
          c.width = w; c.height = h;
          const ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const isPng = file.type === 'image/png';
          resolve({
            dataUrl: c.toDataURL(isPng ? 'image/png' : 'image/jpeg', 0.82),
            width: img.width,
            height: img.height
          });
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  /* ---------- 17. Community & Admin Persistence + Firebase Cloud Sync ---------- */
  function loadLocalCommunityData() {
    try { state.publishedItems = JSON.parse(localStorage.getItem(KEYS.published) || '[]'); } catch { state.publishedItems = []; }
    try { state.pendingItems = JSON.parse(localStorage.getItem(KEYS.pending) || '[]'); } catch { state.pendingItems = []; }
    updatePendingBadges();
  }

  function saveLocalCommunityData() {
    try {
      localStorage.setItem(KEYS.published, JSON.stringify(state.publishedItems));
      localStorage.setItem(KEYS.pending, JSON.stringify(state.pendingItems));
      return true;
    } catch {
      showToast(t('toastStorageFull'));
      return false;
    }
  }

  function updatePendingBadges() {
    const count = state.pendingItems.length;
    $('modCountBadge').textContent = count;
    $('adminPendingDot').classList.toggle('hidden', count === 0);
  }

  function updateCloudStatusUI() {
    const pill = $('cloudSyncPill');
    if (!pill) return;
    pill.textContent = state.cloudConnected ? t('cloudSynced') : t('localMode');
    pill.classList.toggle('online', state.cloudConnected);
  }

  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) { resolve(); return; }
      const s = document.createElement('script');
      s.src = src; s.onload = resolve; s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  async function initFirebaseFromSavedConfig(showFeedback) {
    const raw = localStorage.getItem(KEYS.firebase);
    if (!raw) { state.cloudConnected = false; updateCloudStatusUI(); return; }
    let cfg;
    try { cfg = JSON.parse(raw); } catch {
      if (showFeedback) showToast(t('toastInvalidJson'));
      return;
    }
    try {
      await loadScriptOnce('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
      await loadScriptOnce('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js');
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(cfg);
      }
      state.db = window.firebase.firestore();
      state.cloudConnected = true;
      updateCloudStatusUI();
      await syncFromCloud();
      if (showFeedback) showToast(t('toastCloudConnected'));
    } catch {
      state.cloudConnected = false;
      updateCloudStatusUI();
      if (showFeedback) showToast(t('toastInvalidJson'));
    }
  }

  async function syncFromCloud() {
    if (!state.db) return;
    try {
      const pubSnap = await state.db.collection('crafta_templates').orderBy('createdAt', 'desc').limit(100).get();
      const cloudPub = [];
      pubSnap.forEach((doc) => cloudPub.push(Object.assign({ id: doc.id }, doc.data())));
      state.publishedItems = cloudPub;

      const penSnap = await state.db.collection('crafta_submissions').orderBy('createdAt', 'desc').limit(100).get();
      const cloudPen = [];
      penSnap.forEach((doc) => cloudPen.push(Object.assign({ id: doc.id }, doc.data())));
      state.pendingItems = cloudPen;

      saveLocalCommunityData();
      updatePendingBadges();
      renderTemplatesGrid();
      renderElementsGrids();
      renderAdminLists();
    } catch {
      // Fallback gracefully to localStorage data
    }
  }

  async function persistItem(collectionName, item) {
    if (state.db) {
      try {
        await state.db.collection(collectionName).doc(String(item.id)).set(item);
      } catch {
        // Ignore offline error; already saved locally
      }
    }
  }

  async function removeCloudItem(collectionName, id) {
    if (state.db) {
      try { await state.db.collection(collectionName).doc(String(id)).delete(); } catch {}
    }
  }

  /* ---------- 18. Zero-Payout Community Submission ---------- */
  async function handleCommunitySubmit() {
    const title = ($('shareTitleInput').value || '').trim();
    const creatorName = ($('shareCreatorName').value || '').trim();
    const creatorCity = ($('shareCreatorCity').value || '').trim();
    const cat = $('shareCategorySelect').value;
    const sub = $('shareSubcatSelect').value;

    if (!title || !creatorName) {
      showToast(t('toastFillRequired'));
      return;
    }

    let item = {
      id: 'sub_' + Date.now(),
      title, cat, sub,
      creatorName, creatorCity,
      createdAt: Date.now(),
      itemType: 'template',
      width: state.width,
      height: state.height
    };

    if (state.shareMode === 'canvas') {
      item.fabricJson = serializeCanvas();
      item.thumb = generateThumbnailDataUrl();
    } else {
      const file = $('shareImageFile').files[0];
      if (!file) { showToast(t('toastFillRequired')); return; }
      const compressed = await readAndCompressImage(file, 900);
      item.itemType = $('shareAssetType').value || 'template';
      item.imageData = compressed.dataUrl;
      item.thumb = compressed.dataUrl;
      item.width = compressed.width;
      item.height = compressed.height;
    }

    state.pendingItems.unshift(item);
    saveLocalCommunityData();
    await persistItem('crafta_submissions', item);
    updatePendingBadges();
    renderAdminLists();

    $('shareTitleInput').value = '';
    $('shareImageFile').value = '';
    closeModal('shareModal');
    showToast(t('toastSubmitted'));
  }

  /* ---------- 19. Solo Admin Panel (PIN 1234, Direct Upload, 1-Tap Moderation) ---------- */
  function unlockAdmin() {
    const savedPin = localStorage.getItem(KEYS.adminPin) || '1234';
    const entered = ($('adminPinInput').value || '').trim();
    if (entered === savedPin) {
      state.adminUnlocked = true;
      $('adminPinError').textContent = '';
      $('adminLockView').classList.add('hidden');
      $('adminDashboard').classList.remove('hidden');
      $('firebaseConfigInput').value = localStorage.getItem(KEYS.firebase) || '';
      const sk = getStockApiKeys();
      $('pixabayKeyInput').value = sk.pixabay || '';
      $('pexelsKeyInput').value = sk.pexels || '';
      renderAdminLists();
    } else {
      $('adminPinError').textContent = t('wrongPin');
    }
  }

  async function handleAdminDirectPublish() {
    const title = ($('adminItemTitle').value || '').trim();
    const file = $('adminUploadFile').files[0];
    if (!title || !file) { showToast(t('toastFillRequired')); return; }

    const itemType = $('adminItemType').value;
    const cat = $('adminCategorySelect').value;
    const sub = $('adminSubcatSelect').value;
    const [w, h] = ($('adminSizePreset').value || '1080x1080').split('x').map(Number);
    const placeholderSet = $('adminPlaceholderSet').value;
    const creatorName = ($('adminCreditInput').value || '').trim();

    const compressed = await readAndCompressImage(file, 1000);
    const item = {
      id: 'adm_' + Date.now(),
      title, itemType, cat, sub,
      width: w || 1080,
      height: h || 1080,
      placeholderSet,
      creatorName,
      creatorCity: '',
      imageData: compressed.dataUrl,
      thumb: compressed.dataUrl,
      createdAt: Date.now()
    };

    state.publishedItems.unshift(item);
    if (!saveLocalCommunityData()) return;
    await persistItem('crafta_templates', item);

    $('adminItemTitle').value = '';
    $('adminUploadFile').value = '';
    renderTemplatesGrid();
    renderElementsGrids();
    renderAdminLists();
    showToast(t('toastPublished'));
  }

  async function approveSubmission(id) {
    const idx = state.pendingItems.findIndex((x) => x.id === id);
    if (idx === -1) return;
    const [item] = state.pendingItems.splice(idx, 1);
    item.approvedAt = Date.now();
    state.publishedItems.unshift(item);
    saveLocalCommunityData();
    await persistItem('crafta_templates', item);
    await removeCloudItem('crafta_submissions', id);
    updatePendingBadges();
    renderTemplatesGrid();
    renderElementsGrids();
    renderAdminLists();
    showToast(t('toastApproved'));
  }

  async function rejectSubmission(id) {
    state.pendingItems = state.pendingItems.filter((x) => x.id !== id);
    saveLocalCommunityData();
    await removeCloudItem('crafta_submissions', id);
    updatePendingBadges();
    renderAdminLists();
    showToast(t('toastDeleted'));
  }

  async function deletePublishedItem(id) {
    state.publishedItems = state.publishedItems.filter((x) => x.id !== id);
    saveLocalCommunityData();
    await removeCloudItem('crafta_templates', id);
    renderTemplatesGrid();
    renderElementsGrids();
    renderAdminLists();
    showToast(t('toastDeleted'));
  }

  function renderAdminLists() {
    // Pending moderation list
    const modList = $('adminModerationList');
    if (modList) {
      modList.innerHTML = '';
      if (!state.pendingItems.length) {
        modList.innerHTML = `<p class="panel-hint">${escapeHtml(t('noPendingMod'))}</p>`;
      } else {
        state.pendingItems.forEach((it) => {
          const row = document.createElement('div');
          row.className = 'admin-item-row';
          row.innerHTML = `
            <img class="admin-item-thumb" src="${it.thumb || it.imageData}" alt="" />
            <div class="admin-item-info">
              <div class="admin-item-title">${escapeHtml(it.title)}</div>
              <div class="admin-item-meta">${escapeHtml(t('designedBy'))} ${escapeHtml(it.creatorName)}${it.creatorCity ? ' (' + escapeHtml(it.creatorCity) + ')' : ''} • ${it.cat}/${it.sub}</div>
            </div>
            <div class="admin-item-actions">
              <button type="button" class="btn btn-outline btn-xs" data-act="prev">${escapeHtml(t('preview'))}</button>
              <button type="button" class="btn btn-export btn-xs" data-act="approve">${escapeHtml(t('approve'))}</button>
              <button type="button" class="btn btn-danger btn-xs" data-act="reject">${escapeHtml(t('reject'))}</button>
            </div>
          `;
          row.querySelector('[data-act="prev"]').addEventListener('click', () => { loadPublishedTemplate(it); closeModal('adminModal'); });
          row.querySelector('[data-act="approve"]').addEventListener('click', () => approveSubmission(it.id));
          row.querySelector('[data-act="reject"]').addEventListener('click', () => rejectSubmission(it.id));
          modList.appendChild(row);
        });
      }
    }

    // Published items list
    const pubList = $('adminPublishedList');
    if (pubList) {
      pubList.innerHTML = '';
      if (!state.publishedItems.length) {
        pubList.innerHTML = `<p class="panel-hint">${escapeHtml(t('noPublishedItems'))}</p>`;
      } else {
        state.publishedItems.forEach((it) => {
          const row = document.createElement('div');
          row.className = 'admin-item-row';
          row.innerHTML = `
            <img class="admin-item-thumb" src="${it.thumb || it.imageData}" alt="" />
            <div class="admin-item-info">
              <div class="admin-item-title">${escapeHtml(it.title)}</div>
              <div class="admin-item-meta">${it.itemType || 'template'} • ${it.cat}/${it.sub}${it.creatorName ? ' • ' + escapeHtml(it.creatorName) : ''}</div>
            </div>
            <div class="admin-item-actions">
              <button type="button" class="btn btn-danger btn-xs" data-act="del">${escapeHtml(t('delete'))}</button>
            </div>
          `;
          row.querySelector('[data-act="del"]').addEventListener('click', () => deletePublishedItem(it.id));
          pubList.appendChild(row);
        });
      }
    }
  }

  /* ---------- 20. My Designs (Local Projects) ---------- */
  function getSavedProjects() {
    try { return JSON.parse(localStorage.getItem(KEYS.projects) || '[]'); } catch { return []; }
  }

  function generateThumbnailDataUrl() {
    const prevZoom = canvas.getZoom();
    const active = canvas.getActiveObject();
    canvas.discardActiveObject();
    const s = Math.min(320 / state.width, 240 / state.height, 0.4);
    canvas.setZoom(s);
    canvas.setDimensions({ width: Math.round(state.width * s), height: Math.round(state.height * s) });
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
    projects.unshift({ id: Date.now(), name, width: state.width, height: state.height, pages: state.pages, thumb });
    try {
      localStorage.setItem(KEYS.projects, JSON.stringify(projects));
      $('projectNameInput').value = '';
      renderSavedProjects();
      showToast(t('toastSaved'));
    } catch {
      showToast(t('toastStorageFull'));
    }
  }

  function renderSavedProjects() {
    const grid = $('savedProjectsList');
    if (!grid) return;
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
      card.querySelector('[data-act="open"]').addEventListener('click', () => {
        state.pages = p.pages && p.pages.length ? p.pages : [{ id: Date.now(), json: serializeCanvas() }];
        state.currentPageIndex = 0;
        updateCanvasDimensions(p.width || 1080, p.height || 1080);
        restoreFromJSON(state.pages[0].json, () => { resetHistory(); renderPageTabs(); closeModal('designsModal'); showToast(t('toastLoaded')); });
      });
      card.querySelector('[data-act="del"]').addEventListener('click', () => {
        localStorage.setItem(KEYS.projects, JSON.stringify(getSavedProjects().filter((x) => x.id !== p.id)));
        renderSavedProjects();
        showToast(t('toastDeleted'));
      });
      grid.appendChild(card);
    });
  }

  /* ---------- 21. HD Export (2× PNG/JPG & Multi-Page PDF) ---------- */
  function triggerDownload(dataUrl, filename) {
    const a = document.createElement('a');
    a.href = dataUrl; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  }

  function exportActivePageImage(format) {
    const prevZoom = canvas.getZoom();
    const prevBg = canvas.backgroundColor;
    canvas.discardActiveObject();
    canvas.setZoom(1);
    canvas.setDimensions({ width: state.width, height: state.height });
    if (format === 'jpeg' && !canvas.backgroundColor) canvas.setBackgroundColor('#ffffff', () => {});
    canvas.renderAll();
    const dataUrl = canvas.toDataURL({ format, quality: 0.94, multiplier: 2 });
    if (format === 'jpeg' && !prevBg) canvas.setBackgroundColor(prevBg, () => {});
    setCanvasZoom(prevZoom);
    triggerDownload(dataUrl, `crafta-page-${state.currentPageIndex + 1}.${format === 'jpeg' ? 'jpg' : 'png'}`);
    $('exportStatus').textContent = t('toastExportDone');
    showToast(t('toastExportDone'));
  }

  function renderPageJsonToJpeg(pageJson, width, height) {
    return new Promise((resolve) => {
      const el = document.createElement('canvas');
      el.width = width; el.height = height;
      const sc = new fabric.StaticCanvas(el, { width, height, backgroundColor: '#ffffff' });
      sc.loadFromJSON(pageJson, () => {
        if (!sc.backgroundColor) sc.setBackgroundColor('#ffffff', () => {});
        sc.renderAll();
        const url = sc.toDataURL({ format: 'jpeg', quality: 0.92, multiplier: 2 });
        sc.dispose();
        resolve(url);
      });
    });
  }

  async function exportMultiPagePdf() {
    if (!window.jspdf || !window.jspdf.jsPDF) { showToast('jsPDF failed to load.'); return; }
    saveCurrentPageData();
    $('exportStatus').textContent = t('toastExportingPdf');
    const { jsPDF } = window.jspdf;
    const orientation = state.width >= state.height ? 'l' : 'p';
    const pdf = new jsPDF({ orientation, unit: 'px', format: [state.width, state.height], hotfixes: ['px_scaling'] });
    for (let i = 0; i < state.pages.length; i++) {
      const imgData = await renderPageJsonToJpeg(state.pages[i].json, state.width, state.height);
      if (i > 0) pdf.addPage([state.width, state.height], orientation);
      pdf.addImage(imgData, 'JPEG', 0, 0, state.width, state.height, undefined, 'FAST');
    }
    pdf.save(`crafta-v2-${state.pages.length}pages.pdf`);
    $('exportStatus').textContent = t('toastExportDone');
    showToast(t('toastExportDone'));
  }

  /* ---------- 22. Drawer, Modals, Duplicate & Delete ---------- */
  function openPanel(panelName) {
    const drawer = $('toolDrawer');
    if (state.activePanel === panelName && drawer.classList.contains('open') && window.innerWidth <= 900) {
      drawer.classList.remove('open');
      return;
    }
    state.activePanel = panelName;
    drawer.classList.add('open');
    $('drawerTitle').textContent = t(panelName);
    document.querySelectorAll('.nav-tool-btn').forEach((b) => b.classList.toggle('active', b.dataset.panel === panelName));
    document.querySelectorAll('.tool-panel').forEach((s) => s.classList.toggle('active', s.id === `panel-${panelName}`));
    if (panelName === 'layers') renderLayersList();
    setTimeout(fitCanvasToViewport, 220);
  }

  function closeDrawerOnMobile() {
    if (window.innerWidth <= 900) $('toolDrawer').classList.remove('open');
  }

  function openModal(id) {
    $(id).classList.remove('hidden');
    if (id === 'designsModal') renderSavedProjects();
    if (id === 'exportModal') $('exportStatus').textContent = '';
    if (id === 'adminModal' && !state.adminUnlocked) {
      $('adminPinInput').value = '';
      $('adminPinError').textContent = '';
      setTimeout(() => $('adminPinInput').focus(), 60);
    }
  }

  function closeModal(id) {
    $(id).classList.add('hidden');
  }

  function duplicateActiveObject() {
    const obj = canvas.getActiveObject();
    if (!obj) return;
    obj.clone((cloned) => {
      canvas.discardActiveObject();
      cloned.set({ left: (obj.left || 0) + 28, top: (obj.top || 0) + 28, evented: true });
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

  /* ---------- 23. Event Bindings ---------- */
  function bindEvents() {
    // Topbar
    $('btnUndo').addEventListener('click', undo);
    $('btnRedo').addEventListener('click', redo);
    $('btnCanvasSize').addEventListener('click', () => openModal('sizeModal'));
    $('btnShareDesign').addEventListener('click', () => openModal('shareModal'));
    $('btnMyDesigns').addEventListener('click', () => openModal('designsModal'));
    $('btnAdminPanel').addEventListener('click', () => openModal('adminModal'));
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
      if (isTextObject(obj)) updateActiveText('fontWeight', (obj.fontWeight === 'bold' || obj.fontWeight >= 700) ? 'normal' : 'bold');
    });
    $('btnTextItalic').addEventListener('click', () => {
      const obj = canvas.getActiveObject();
      if (isTextObject(obj)) updateActiveText('fontStyle', obj.fontStyle === 'italic' ? 'normal' : 'italic');
    });
    $('btnTextUnderline').addEventListener('click', () => {
      const obj = canvas.getActiveObject();
      if (isTextObject(obj)) updateActiveText('underline', !obj.underline);
    });
    $('btnAlignLeft').addEventListener('click', () => updateActiveText('textAlign', 'left'));
    $('btnAlignCenter').addEventListener('click', () => updateActiveText('textAlign', 'center'));
    $('btnAlignRight').addEventListener('click', () => updateActiveText('textAlign', 'right'));
    $('textCharSpacing').addEventListener('input', (e) => { $('textCharSpacingVal').textContent = e.target.value; updateActiveText('charSpacing', Number(e.target.value)); });
    $('textLineHeight').addEventListener('input', (e) => { $('textLineHeightVal').textContent = Number(e.target.value).toFixed(2); updateActiveText('lineHeight', Number(e.target.value)); });
    $('textStrokeColor').addEventListener('input', (e) => updateActiveText('stroke', e.target.value));
    $('textStrokeWidth').addEventListener('input', (e) => { $('textStrokeWidthVal').textContent = e.target.value; updateActiveText('strokeWidth', Number(e.target.value)); });
    $('textShadowToggle').addEventListener('change', updateActiveTextShadow);
    $('textShadowColor').addEventListener('input', updateActiveTextShadow);
    $('textShadowBlur').addEventListener('input', (e) => { $('textShadowBlurVal').textContent = e.target.value; updateActiveTextShadow(); });

    // Photos Sub-Tabs & Controls
    document.querySelectorAll('[data-photo-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.photoTab;
        document.querySelectorAll('[data-photo-tab]').forEach((b) => b.classList.toggle('active', b === btn));
        $('photoPaneUpload').classList.toggle('active', tab === 'upload');
        $('photoPaneStock').classList.toggle('active', tab === 'stock');
      });
    });

    $('btnUploadPhoto').addEventListener('click', () => $('photoFileInput').click());
    $('photoFileInput').addEventListener('change', (e) => { handlePhotoUpload(e.target.files[0]); e.target.value = ''; });
    $('photoBrightness').addEventListener('input', applyPhotoFiltersFromUI);
    $('photoContrast').addEventListener('input', applyPhotoFiltersFromUI);
    $('photoSaturation').addEventListener('input', applyPhotoFiltersFromUI);
    $('photoOpacity').addEventListener('input', (e) => {
      const img = getActiveImage();
      const val = parseFloat(e.target.value);
      $('photoOpacityVal').textContent = Math.round(val * 100) + '%';
      if (!img) return;
      img.set('opacity', val); canvas.requestRenderAll(); saveHistorySnapshot();
    });
    $('btnPhotoGrayscale').addEventListener('click', () => { $('btnPhotoGrayscale').classList.toggle('active-toggle'); applyPhotoFiltersFromUI(); });
    $('btnPhotoSepia').addEventListener('click', () => { $('btnPhotoSepia').classList.toggle('active-toggle'); applyPhotoFiltersFromUI(); });
    $('btnPhotoFlipH').addEventListener('click', () => { const img = getActiveImage(); if (!img) return showToast(t('toastSelectPhoto')); img.set('flipX', !img.flipX); canvas.requestRenderAll(); saveHistorySnapshot(); });
    $('btnPhotoFlipV').addEventListener('click', () => { const img = getActiveImage(); if (!img) return showToast(t('toastSelectPhoto')); img.set('flipY', !img.flipY); canvas.requestRenderAll(); saveHistorySnapshot(); });
    $('photoRadius').addEventListener('input', (e) => { const r = Number(e.target.value); $('photoRadiusVal').textContent = r; applyPhotoRoundedMask(r); });
    $('photoBorderColor').addEventListener('input', (e) => { const img = getActiveImage(); if (!img) return; img.set({ stroke: e.target.value, strokeUniform: true }); canvas.requestRenderAll(); saveHistorySnapshot(); });
    $('photoBorderWidth').addEventListener('input', (e) => { const w = Number(e.target.value); $('photoBorderWidthVal').textContent = w; const img = getActiveImage(); if (!img) return; img.set({ stroke: $('photoBorderColor').value, strokeWidth: w, strokeUniform: true }); canvas.requestRenderAll(); saveHistorySnapshot(); });
    $('btnPhotoReset').addEventListener('click', () => {
      const img = getActiveImage(); if (!img) return showToast(t('toastSelectPhoto'));
      img.filters = []; img.applyFilters();
      img.set({ opacity: 1, flipX: false, flipY: false, strokeWidth: 0, clipPath: null, craftaRadius: 0 });
      canvas.requestRenderAll(); syncPhotoPanelFromImage(img); saveHistorySnapshot();
    });

    // Free Stock Photos & Iconify Vector Icons
    $('btnStockSearch').addEventListener('click', () => searchFreeStockPhotos());
    $('stockSearchInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') searchFreeStockPhotos(); });
    $('btnStockKeySettings').addEventListener('click', () => openModal('adminModal'));

    $('btnIconifySearch').addEventListener('click', () => searchIconifyIcons());
    $('iconifySearchInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') searchIconifyIcons(); });

    // Background
    $('bgSolidColor').addEventListener('input', (e) => setSolidBackground(e.target.value));
    $('btnUploadBg').addEventListener('click', () => $('bgFileInput').click());
    $('bgFileInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const r = new FileReader();
      r.onload = (ev) => setBackgroundImageFromUrl(ev.target.result, saveHistorySnapshot);
      r.readAsDataURL(file);
      e.target.value = '';
    });
    $('btnClearBgImage').addEventListener('click', () => { canvas.setBackgroundImage(null, () => { canvas.requestRenderAll(); saveHistorySnapshot(); }); });

    // Context Properties Bar
    $('ctxColor').addEventListener('input', (e) => { const obj = canvas.getActiveObject(); if (!obj) return; setObjectPrimaryColor(obj, e.target.value); saveHistorySnapshot(); });
    $('ctxStrokeColor').addEventListener('input', (e) => { const obj = canvas.getActiveObject(); if (!obj) return; setObjectStrokeColor(obj, e.target.value); saveHistorySnapshot(); });
    $('ctxFont').addEventListener('change', (e) => updateActiveText('fontFamily', e.target.value));
    $('ctxSize').addEventListener('input', (e) => updateActiveText('fontSize', Math.max(8, Number(e.target.value) || 24)));
    $('ctxOpacity').addEventListener('input', (e) => { const obj = canvas.getActiveObject(); if (!obj) return; obj.set('opacity', parseFloat(e.target.value)); canvas.requestRenderAll(); saveHistorySnapshot(); });
    $('ctxForward').addEventListener('click', () => { const obj = canvas.getActiveObject(); if (!obj) return; canvas.bringForward(obj); canvas.requestRenderAll(); saveHistorySnapshot(); renderLayersList(); });
    $('ctxBackward').addEventListener('click', () => { const obj = canvas.getActiveObject(); if (!obj) return; canvas.sendBackwards(obj); canvas.requestRenderAll(); saveHistorySnapshot(); renderLayersList(); });
    $('ctxDuplicate').addEventListener('click', duplicateActiveObject);
    $('ctxLock').addEventListener('click', () => toggleObjectLock(canvas.getActiveObject()));
    $('ctxDelete').addEventListener('click', deleteActiveObject);

    // Multi-Page & Zoom
    $('btnAddPage').addEventListener('click', addPage);
    $('btnDuplicatePage').addEventListener('click', duplicatePage);
    $('btnDeletePage').addEventListener('click', deletePage);
    $('btnZoomIn').addEventListener('click', () => setCanvasZoom(state.zoom + 0.1));
    $('btnZoomOut').addEventListener('click', () => setCanvasZoom(state.zoom - 0.1));
    $('btnZoomFit').addEventListener('click', fitCanvasToViewport);

    // Community Share Modal
    document.querySelectorAll('[data-share-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.shareMode = btn.dataset.shareMode;
        document.querySelectorAll('[data-share-mode]').forEach((b) => b.classList.toggle('active', b === btn));
        $('shareImageUploadBox').classList.toggle('hidden', state.shareMode !== 'image');
      });
    });
    $('shareCategorySelect').addEventListener('change', () => populateSubcatDropdown('shareCategorySelect', 'shareSubcatSelect'));
    $('btnSubmitCommunity').addEventListener('click', handleCommunitySubmit);

    // Admin Modal
    $('btnUnlockAdmin').addEventListener('click', unlockAdmin);
    $('adminPinInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') unlockAdmin(); });
    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.adminTab;
        document.querySelectorAll('[data-admin-tab]').forEach((b) => b.classList.toggle('active', b === btn));
        $('adminPaneUpload').classList.toggle('active', tab === 'upload');
        $('adminPaneModerate').classList.toggle('active', tab === 'moderate');
        $('adminPaneCloud').classList.toggle('active', tab === 'cloud');
      });
    });
    $('adminCategorySelect').addEventListener('change', () => populateSubcatDropdown('adminCategorySelect', 'adminSubcatSelect'));
    $('btnAdminPublish').addEventListener('click', handleAdminDirectPublish);

    $('btnSaveFirebase').addEventListener('click', () => {
      const raw = ($('firebaseConfigInput').value || '').trim();
      try {
        JSON.parse(raw);
        localStorage.setItem(KEYS.firebase, raw);
        initFirebaseFromSavedConfig(true);
      } catch {
        showToast(t('toastInvalidJson'));
      }
    });
    $('btnSyncNow').addEventListener('click', async () => {
      if (!state.cloudConnected) { await initFirebaseFromSavedConfig(true); return; }
      await syncFromCloud();
      showToast(t('toastCloudConnected'));
    });
    $('btnDisconnectFirebase').addEventListener('click', () => {
      localStorage.removeItem(KEYS.firebase);
      state.db = null;
      state.cloudConnected = false;
      $('firebaseConfigInput').value = '';
      updateCloudStatusUI();
      showToast(t('toastCloudDisconnected'));
    });
    $('btnSaveStockKeys').addEventListener('click', () => {
      localStorage.setItem(KEYS.stockKeys, JSON.stringify({
        pixabay: ($('pixabayKeyInput').value || '').trim(),
        pexels: ($('pexelsKeyInput').value || '').trim()
      }));
      showToast(t('toastKeysSaved'));
    });
    $('btnSaveNewPin').addEventListener('click', () => {
      const p = ($('newAdminPinInput').value || '').trim();
      if (p.length < 4) return showToast(t('toastFillRequired'));
      localStorage.setItem(KEYS.adminPin, p);
      $('newAdminPinInput').value = '';
      showToast(t('toastPinUpdated'));
    });

    // Modals & Custom Size & Export
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
    });
    document.querySelectorAll('.modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => { if (e.target === bd) bd.classList.add('hidden'); });
    });
    $('btnApplyCustomSize').addEventListener('click', () => {
      const w = parseInt($('customWidth').value, 10);
      const h = parseInt($('customHeight').value, 10);
      if (isNaN(w) || isNaN(h) || w < 200 || h < 200 || w > 4000 || h > 4000) { showToast(t('toastInvalidSize')); return; }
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
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') { e.preventDefault(); redo(); }
      else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') { e.preventDefault(); duplicateActiveObject(); }
      else if (e.key === 'Delete' || e.key === 'Backspace') { if (active) { e.preventDefault(); deleteActiveObject(); } }
    });

    let resizeTimer = null;
    window.addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(fitCanvasToViewport, 120); });
  }

  /* ---------- 24. Bootstrap ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    loadLocalCommunityData();
    initCanvas();
    initBackgroundPanel();
    initQuickSearchChips();
    bindEvents();
    applyLanguage(state.lang);
    initFirebaseFromSavedConfig(false);

    if (window.innerWidth <= 900) {
      $('toolDrawer').classList.remove('open');
      setTimeout(fitCanvasToViewport, 80);
    }
  });
})();
