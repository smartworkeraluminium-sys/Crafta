/* =========================================================
   Crafta (v3) — Indian Graphic Design Studio
   Fabric.js 5.3.1 + jsPDF 2.5.1 + Iconify + Wikimedia + Firebase (Firestore + Storage)
   100% 3-Language UI (EN / বাংলা / हिन्दी) with English Digits (0-9)
   Strict Sub-Folders | Calligraphy Fonts | Photo Frames | Cover Brush | Bulk Uploader
   ========================================================= */

(function () {
  'use strict';

  /* ---------- 1. Complete 3-Language Dictionary (EN / BN / HI, ASCII 0-9 Digits) ---------- */
  const I18N = {
    en: {
      undo: 'Undo', redo: 'Redo', myDesigns: 'My Designs', export: 'Export',
      shareDesign: 'Share Design', adminPanel: 'Admin Portal', closePanel: 'Close Panel',
      templates: 'Templates', text: 'Text', photos: 'Photos',
      elements: 'Elements', background: 'Background', layers: 'Layers',
      addHeading: 'Add Heading', addSubheading: 'Add Subheading', addBody: 'Add Body Text',
      textStyling: 'Text Styling', fontFamily: 'Font Family', writingColors: 'Writing Color Palette',
      fontSize: 'Size', color: 'Color', stroke: 'Stroke',
      bold: 'Bold', italic: 'Italic', underline: 'Underline',
      alignLeft: 'Align Left', alignCenter: 'Align Center', alignRight: 'Align Right',
      letterSpacing: 'Letter Spacing', lineSpacing: 'Line Spacing',
      outlineColor: 'Outline', outlineWidth: 'Outline Width',
      dropShadow: 'Drop Shadow', shadowColor: 'Shadow', shadowBlur: 'Blur',
      fontGroupBn: 'Bengali (Handwriting & Classic)',
      fontGroupHi: 'Hindi / Devanagari (Calligraphy & Classic)',
      fontGroupEn: 'English (Cursive, Script & Modern)',
      uploadAndEdit: 'Upload & Edit', freePhotos: 'Free Photos',
      uploadPhoto: 'Upload Photo', photoAdjustments: 'Photo Adjustments',
      brightness: 'Brightness', contrast: 'Contrast', saturation: 'Saturation',
      opacity: 'Opacity', grayscale: 'Grayscale', sepia: 'Sepia',
      flipH: 'Flip H', flipV: 'Flip V', roundedMask: 'Rounded Corners',
      borderColor: 'Border', borderWidth: 'Border Width', resetFilters: 'Reset Photo',
      stockSearchPlaceholder: 'Search flowers, food, wedding...',
      iconSearchPlaceholder: 'Search 200k+ SVG icons...',
      provWikimedia: 'Wikimedia Commons (Free, No Key)',
      provPixabay: 'Pixabay (Optional API Key)',
      provPexels: 'Pexels (Optional API Key)',
      search: 'Search', searchVectorIcons: 'Search Free Vector Icons',
      photoFramesTitle: 'Interactive Photo Frames',
      photoFramesHint: 'Add a clipped frame, then tap Insert / Replace Photo.',
      photoFrameControls: 'Photo Frame Controls',
      insertReplacePhoto: 'Insert / Replace Photo',
      photoZoom: 'Photo Zoom', panHorizontal: 'Pan Left / Right', panVertical: 'Pan Up / Down',
      frameCircle: 'Circle Frame', frameHeart: 'Heart Frame',
      frameArch: 'Royal Arch', frameRounded: 'Rounded Square',
      coverBrushTitle: 'Cover / Patch Brush',
      coverBrushHint: 'Paint over unwanted spots on a card, then add fresh text or a Photo Frame on top.',
      pickCardColor: 'Eyedropper', startBrush: 'Start Brush', stopBrush: 'Stop Brush',
      brushSize: 'Brush Size', done: 'Done',
      brushActiveMsg: 'Cover Brush Active — Draw on canvas to patch/hide spots.',
      eyedropperActiveMsg: 'Eyedropper Active — Tap anywhere on the card to pick exact color.',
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
      zoomIn: 'Zoom In', zoomOut: 'Zoom Out',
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
      loadMore: 'Load More', itemsWord: 'cards',
      noCardsInFolder: 'No cards in this sub-folder yet. Upload from Admin Portal.',
      // 4 Main Categories
      catFestivals: 'Festivals & Occasions',
      catBusiness: 'Business',
      catSocial: 'Social Media',
      catEducation: 'Education',
      // Strict Sub-Folders
      subWedding: 'Wedding',
      subWeddingMenu: 'Wedding Menu Card',
      subAnnaprashan: 'Annaprashan',
      subDurgaPuja: 'Durga Puja',
      subKaliDiwali: 'Diwali / Kali Puja',
      subSaraswati: 'Saraswati Puja',
      subBirthday: 'Birthday',
      subGrihaPravesh: 'Griha Pravesh',
      subNewYear: 'New Year / Poila Boishakh',
      subVisitingCard: 'Visiting Card',
      subBusinessLogo: 'Business Logo',
      subShopOffer: 'Shop Offer Poster',
      subRestMenu: 'Menu & Price List',
      subPresentation: 'Presentation Slide',
      subYtThumb: 'YouTube Thumbnail (1280×720)',
      subFbPostCover: 'Facebook Post & Cover',
      subIgPostStory: 'Instagram Post & Story',
      subWaStatus: 'WhatsApp Status (1080×1920)',
      subProjectFront: 'Project Front Page (A4)',
      subCertificate: 'Certificate (A4 Landscape)',
      subCoaching: 'Coaching Poster',
      subStudentId: 'Student ID Card',
      subTimetable: 'Class Timetable',
      // Preset Labels
      presetIgSq: 'Instagram Square (1080×1080)',
      presetIgPort: 'Instagram Portrait 4:5 (1080×1350)',
      presetIgStory: 'Instagram Story / Reels (1080×1920)',
      presetWaStatus: 'WhatsApp Status (1080×1920)',
      presetYtThumb: 'YouTube Thumbnail (1280×720)',
      presetFbFeed: 'Facebook Feed Post (1200×630)',
      presetFbCover: 'Facebook Cover (1640×624)',
      presetVisitCard: 'Visiting Card (1050×600)',
      presetLogo: 'Business Logo (800×800)',
      presetA4Port: 'A4 Portrait Card / Project (1240×1754)',
      presetA4Land: 'A4 Landscape Certificate (1754×1240)',
      presetSlide: 'Presentation Slide (1920×1080)',
      // Built-in Template Titles
      tplBnWedding: 'Bengali Wedding Card',
      tplWeddingMenu: 'Wedding & Reception Menu',
      tplAnnaprashan: 'Annaprashan Invitation',
      tplDurgaPuja: 'Durga Puja Wishes',
      tplKaliDiwali: 'Diwali & Kali Puja',
      tplSaraswati: 'Saraswati Puja Wishes',
      tplBirthday: 'Happy Birthday Invite',
      tplGrihaPravesh: 'Griha Pravesh Invite',
      tplNewYear: 'Poila Boishakh / National Day',
      tplVisitCard: 'Modern Visiting Card',
      tplBizLogo: 'Minimal Business Logo',
      tplShopOffer: 'Shop Offer Poster',
      tplRestMenu: 'Restaurant / Rate List',
      tplSlide: 'Presentation Title Slide',
      tplYtThumb: 'YouTube Thumbnail',
      tplFbFeed: 'Facebook Feed Post',
      tplFbCover: 'Facebook Cover Banner',
      tplIgSq: 'Instagram Square Post',
      tplIgPort: 'Instagram Portrait 4:5',
      tplIgStory: 'Instagram Story / Reels',
      tplWaStatus: 'WhatsApp Status Card',
      tplProjectFront: 'School / College Front Page',
      tplCertificate: 'Certificate of Merit',
      tplCoaching: 'Coaching Admission Poster',
      tplStudentId: 'Student ID Card',
      tplTimetable: 'Weekly Class Timetable',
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
      category: 'Category', subCategory: 'Sub-Folder',
      creatorName: 'Creator Name', creatorNamePlaceholder: 'Your Name',
      creatorCity: 'City (Optional)', creatorCityPlaceholder: 'City',
      submitForReview: 'Submit for Community Review',
      designedBy: 'Designed by',
      adminPinHint: 'Enter Admin PIN to manage templates, bulk uploads, moderation, and Firebase Cloud Sync (Default: 1234).',
      pinPlaceholder: 'PIN (1234)', newPinPlaceholder: 'New PIN',
      unlock: 'Unlock', wrongPin: 'Incorrect PIN. Default is 1234.',
      adminBulkUpload: 'Bulk Upload', adminDirectUpload: 'Single Upload',
      adminModeration: 'Moderation', adminCloudSync: 'Cloud Sync',
      bulkUploadHeading: 'Bulk Upload Cards (Multi-Select)',
      titlePrefix: 'Title Prefix (#1, #2...)',
      titlePrefixPlaceholder: 'e.g., Royal Wedding Card',
      autoAttachOverlay: 'Auto-Attach Editable Text / Frame',
      selectMultipleImages: 'Select Multiple PNG / JPG / WebP Files',
      startBulkUpload: 'Upload All Selected Cards',
      uploadingProgress: 'Uploading cards...',
      importingUrlsProgress: 'Importing URLs...',
      bulkUrlImportTitle: 'Bulk Import URLs / GitHub cards/ List',
      bulkUrlImportHint: 'Paste one public image URL per line (uses Category, Sub-Folder, Prefix & Overlay above).',
      importUrlList: 'Import URL List',
      attachTextPlaceholders: 'Editable Text Overlay',
      phNone: 'None (Image Only)',
      phWeddingBnFrame: 'Bengali Wedding + Photo Frame',
      phWeddingBn: 'Bengali Wedding Text',
      phMenuBn: 'Wedding Menu Text',
      phBirthdayFrame: 'Birthday + Photo Frame',
      phSchoolFront: 'School Front Page Fields',
      phOffer: 'Shop Offer Headline',
      phCert: 'Certificate Fields',
      creatorCreditOptional: 'Credit (Optional)',
      creditPlaceholder: 'Crafta Studio',
      publishLive: 'Publish Live Immediately',
      publishedLiveItems: 'Published Live Items',
      moderationHint: 'Approve community submissions to publish them live with creator credit, or reject/delete in 1 tap.',
      approve: 'Approve', reject: 'Reject', preview: 'Preview',
      noPendingMod: 'No pending community submissions.',
      noPublishedItems: 'No custom admin/community items published yet.',
      firebaseConfigLabel: 'Firebase Web Config JSON (Firestore + Storage Cloud Sync)',
      connectFirebase: 'Save & Connect Cloud', syncNow: 'Sync Now',
      disconnectCloud: 'Disconnect Cloud (Offline Mode)',
      optionalStockKeys: 'Optional Stock Photo API Keys',
      pixabayKeyLabel: 'Pixabay API Key', pexelsKeyLabel: 'Pexels API Key',
      optionalPlaceholder: 'Optional',
      saveKeys: 'Save API Keys', changeAdminPin: 'Change Admin PIN', updatePin: 'Update PIN',
      localMode: 'Local Mode', cloudSynced: 'Cloud Synced',
      // Shapes & Icons
      shRect: 'Rectangle', shRound: 'Rounded', shCircle: 'Circle',
      shTriangle: 'Triangle', shStar: 'Star', shArrow: 'Arrow',
      shLine: 'Line', shBadge: 'Offer Badge',
      icPhone: 'Phone', icWhatsapp: 'WhatsApp', icLocation: 'Location',
      icCrown: 'Crown', icHeart: 'Heart', icCheck: 'Checkmark', icSparkle: 'Sparkle',
      // Toasts & Status
      toastSaved: 'Project saved to My Designs',
      toastLoaded: 'Project loaded',
      toastDeleted: 'Deleted',
      toastLastPage: 'Cannot delete the only page',
      toastExportingPdf: 'Generating Multi-Page PDF...',
      toastExportDone: 'Export complete!',
      toastStorageFull: 'Local storage full. Delete old items or connect Firebase.',
      toastInvalidSize: 'Enter width and height between 200 and 4000 px',
      toastSelectPhoto: 'Select a photo on canvas first',
      toastSubmitted: 'Submitted! Waiting for Admin approval.',
      toastPublished: 'Published live!',
      toastBulkDone: 'Bulk upload complete!',
      toastApproved: 'Approved & published with creator credit!',
      toastCloudConnected: 'Firebase Cloud Sync connected!',
      toastCloudDisconnected: 'Switched to Local Offline Mode',
      toastInvalidJson: 'Invalid Firebase JSON config',
      toastPinUpdated: 'Admin PIN updated',
      toastKeysSaved: 'API keys saved',
      toastFillRequired: 'Please fill required fields and select file(s)',
      toastColorPicked: 'Color picked:',
      toastKeyMissingPixabay: 'Add Pixabay API key in Admin -> Cloud Sync.',
      toastKeyMissingPexels: 'Add Pexels API key in Admin -> Cloud Sync.',
      searching: 'Searching...',
      noResults: 'No results found. Try another keyword.',
      photosFound: 'photos',
      iconsFound: 'SVG icons'
    },
    bn: {
      undo: 'আনডু', redo: 'রিডু', myDesigns: 'আমার ডিজাইন', export: 'এক্সপোর্ট',
      shareDesign: 'ডিজাইন শেয়ার', adminPanel: 'অ্যাডমিন পোর্টাল', closePanel: 'প্যানেল বন্ধ করুন',
      templates: 'টেমপ্লেট', text: 'টেক্সট', photos: 'ছবি',
      elements: 'এলিমেন্ট', background: 'ব্যাকগ্রাউন্ড', layers: 'লেয়ার',
      addHeading: 'হেডিং যোগ করুন', addSubheading: 'সাব-হেডিং যোগ করুন', addBody: 'সাধারণ টেক্সট যোগ করুন',
      textStyling: 'টেক্সট স্টাইলিং', fontFamily: 'ফন্ট', writingColors: 'লেখার রঙের প্যালেট',
      fontSize: 'সাইজ', color: 'রঙ', stroke: 'স্ট্রোক',
      bold: 'বোল্ড', italic: 'ইটালিক', underline: 'আন্ডারলাইন',
      alignLeft: 'বামে সাজান', alignCenter: 'মাঝে সাজান', alignRight: 'ডানে সাজান',
      letterSpacing: 'অক্ষরের ফাঁক', lineSpacing: 'লাইনের ফাঁক',
      outlineColor: 'আউটলাইন', outlineWidth: 'আউটলাইন প্রস্থ',
      dropShadow: 'ড্রপ শ্যাডো', shadowColor: 'ছায়ার রঙ', shadowBlur: 'ব্লার',
      fontGroupBn: 'বাংলা (হাতের লেখা ও ক্লাসিক)',
      fontGroupHi: 'হিন্দি / দেবনাগরী (ক্যালিগ্রাফি ও ক্লাসিক)',
      fontGroupEn: 'ইংরেজি (কার্সিভ, স্ক্রিপ্ট ও মডার্ন)',
      uploadAndEdit: 'আপলোড ও এডিট', freePhotos: 'ফ্রি ছবি',
      uploadPhoto: 'ছবি আপলোড করুন', photoAdjustments: 'ছবি এডিটিং',
      brightness: 'উজ্জ্বলতা', contrast: 'কনট্রাস্ট', saturation: 'স্যাচুরেশন',
      opacity: 'অস্বচ্ছতা', grayscale: 'সাদাকালো', sepia: 'সেপিয়া',
      flipH: 'ডানে-বামে ফ্লিপ', flipV: 'উপরে-নিচে ফ্লিপ', roundedMask: 'গোল কোণা',
      borderColor: 'বর্ডার রঙ', borderWidth: 'বর্ডার প্রস্থ', resetFilters: 'রিসেট করুন',
      stockSearchPlaceholder: 'ফুল, খাবার, বিয়ে খুঁজুন...',
      iconSearchPlaceholder: '200k+ SVG আইকন খুঁজুন...',
      provWikimedia: 'উইকিমিডিয়া কমন্স (ফ্রি, কী ছাড়া)',
      provPixabay: 'পিক্সাবে (ঐচ্ছিক API Key)',
      provPexels: 'পেক্সেলস (ঐচ্ছিক API Key)',
      search: 'খুঁজুন', searchVectorIcons: 'ফ্রি ভেক্টর আইকন খুঁজুন',
      photoFramesTitle: 'ইন্টারঅ্যাক্টিভ ফটো ফ্রেম',
      photoFramesHint: 'ফ্রেম যোগ করুন, তারপর ছবি বসান বা বদলান।',
      photoFrameControls: 'ফটো ফ্রেম কন্ট্রোল',
      insertReplacePhoto: 'ছবি বসান / বদলান',
      photoZoom: 'ছবি জুম', panHorizontal: 'ডানে / বামে সরান', panVertical: 'উপরে / নিচে সরান',
      frameCircle: 'গোল ফ্রেম', frameHeart: 'হৃদয় ফ্রেম',
      frameArch: 'রয়্যাল আর্চ', frameRounded: 'গোল চৌকো',
      coverBrushTitle: 'কভার / প্যাচ ব্রাশ',
      coverBrushHint: 'কার্ডের অপ্রয়োজনীয় অংশ ঢেকে দিয়ে উপরে নতুন লেখা বা ফটো ফ্রেম বসান।',
      pickCardColor: 'রঙ তুলুন', startBrush: 'ব্রাশ চালু', stopBrush: 'ব্রাশ বন্ধ',
      brushSize: 'ব্রাশ সাইজ', done: 'সম্পন্ন',
      brushActiveMsg: 'কভার ব্রাশ চালু — অপ্রয়োজনীয় অংশ ঢাকতে ক্যানভাসে আঁকুন।',
      eyedropperActiveMsg: 'আইড্রপার চালু — রঙ তুলতে কার্ডের যেকোনো জায়গায় ট্যাপ করুন।',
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
      zoomIn: 'জুম ইন', zoomOut: 'জুম আউট',
      canvasSize: 'ক্যানভাস সাইজ', customSize: 'কাস্টম সাইজ (px)',
      width: 'প্রস্থ', height: 'উচ্চতা', apply: 'প্রয়োগ করুন',
      projectNamePlaceholder: 'প্রজেক্টের নাম লিখুন...', saveProject: 'সেভ করুন',
      open: 'খুলুন', noSavedProjects: 'এখনো কোনো ডিজাইন সেভ করা হয়নি। উপরে সেভ করুন।',
      exportDesign: 'ডিজাইন এক্সপোর্ট',
      exportHint: 'বর্তমান পেজটি HD কোয়ালিটিতে বা সব পেজ একসাথে PDF হিসেবে ডাউনলোড করুন।',
      downloadPng: 'HD PNG (2×)', downloadPngSub: 'বর্তমান পেজ • উচ্চ রেজোলিউশন',
      downloadJpg: 'HD JPG (2×)', downloadJpgSub: 'বর্তমান পেজ • শেয়ারের জন্য উপযোগী',
      downloadPdf: 'মাল্টি-পেজ PDF', downloadPdfSub: 'সব পেজ একসাথে • প্রিন্টের জন্য প্রস্তুত',
      noLayers: 'এই পেজে কোনো লেয়ার নেই।', pagesWord: 'পেজ',
      loadMore: 'আরও দেখুন', itemsWord: 'কার্ড',
      noCardsInFolder: 'এই সাব-ফোল্ডারে এখনো কোনো কার্ড নেই। অ্যাডমিন পোর্টাল থেকে আপলোড করুন।',
      catFestivals: 'উৎসব ও অনুষ্ঠান',
      catBusiness: 'ব্যবসা ও দোকান',
      catSocial: 'সোশ্যাল মিডিয়া',
      catEducation: 'শিক্ষা ও স্কুল',
      subWedding: 'বিয়ে',
      subWeddingMenu: 'বিয়ের মেনু কার্ড',
      subAnnaprashan: 'অন্নপ্রাশন',
      subDurgaPuja: 'দুর্গাপূজা',
      subKaliDiwali: 'দীপাবলি / কালীপূজা',
      subSaraswati: 'সরস্বতী পূজা',
      subBirthday: 'জন্মদিন',
      subGrihaPravesh: 'গৃহপ্রবেশ',
      subNewYear: 'পহেলা বৈশাখ / নববর্ষ',
      subVisitingCard: 'ভিজিটিং কার্ড',
      subBusinessLogo: 'বিজনেস লোগো',
      subShopOffer: 'দোকানের অফার পোস্টার',
      subRestMenu: 'মেনু ও দামের তালিকা',
      subPresentation: 'প্রেজেন্টেশন স্লাইড',
      subYtThumb: 'ইউটিউব থাম্বনেইল (1280×720)',
      subFbPostCover: 'ফেসবুক পোস্ট ও কভার',
      subIgPostStory: 'ইনস্টাগ্রাম পোস্ট ও স্টোরি',
      subWaStatus: 'হোয়াটসঅ্যাপ স্ট্যাটাস (1080×1920)',
      subProjectFront: 'প্রজেক্ট ফ্রন্ট পেজ (A4)',
      subCertificate: 'সার্টিফিকেট (A4 ল্যান্ডস্কেপ)',
      subCoaching: 'কোচিং পোস্টার',
      subStudentId: 'স্টুডেন্ট আইডি কার্ড',
      subTimetable: 'ক্লাস রুটিন',
      presetIgSq: 'ইনস্টাগ্রাম স্কয়ার (1080×1080)',
      presetIgPort: 'ইনস্টাগ্রাম পোর্ট্রেট 4:5 (1080×1350)',
      presetIgStory: 'ইনস্টাগ্রাম স্টোরি / রিলস (1080×1920)',
      presetWaStatus: 'হোয়াটসঅ্যাপ স্ট্যাটাস (1080×1920)',
      presetYtThumb: 'ইউটিউব থাম্বনেইল (1280×720)',
      presetFbFeed: 'ফেসবুক ফিড পোস্ট (1200×630)',
      presetFbCover: 'ফেসবুক কভার (1640×624)',
      presetVisitCard: 'ভিজিটিং কার্ড (1050×600)',
      presetLogo: 'বিজনেস লোগো (800×800)',
      presetA4Port: 'A4 পোর্ট্রেট কার্ড / প্রজেক্ট (1240×1754)',
      presetA4Land: 'A4 ল্যান্ডস্কেপ সার্টিফিকেট (1754×1240)',
      presetSlide: 'প্রেজেন্টেশন স্লাইড (1920×1080)',
      tplBnWedding: 'শুভ বিবাহ কার্ড',
      tplWeddingMenu: 'বিয়ে ও প্রীতিভোজ মেনু কার্ড',
      tplAnnaprashan: 'শুভ অন্নপ্রাশন কার্ড',
      tplDurgaPuja: 'শুভ শারদীয়া পোস্ট',
      tplKaliDiwali: 'শুভ দীপাবলি ও কালীপূজা',
      tplSaraswati: 'শুভ সরস্বতী পূজা',
      tplBirthday: 'জন্মদিনের আমন্ত্রণপত্র',
      tplGrihaPravesh: 'শুভ গৃহপ্রবেশ কার্ড',
      tplNewYear: 'শুভ নববর্ষ / জাতীয় দিবস',
      tplVisitCard: 'মডার্ন ভিজিটিং কার্ড',
      tplBizLogo: 'মিনিমাল বিজনেস লোগো',
      tplShopOffer: 'দোকানের অফার পোস্টার',
      tplRestMenu: 'রেস্টুরেন্ট / দামের তালিকা',
      tplSlide: 'প্রেজেন্টেশন টাইটেল স্লাইড',
      tplYtThumb: 'ইউটিউব থাম্বনেইল',
      tplFbFeed: 'ফেসবুক ফিড পোস্ট',
      tplFbCover: 'ফেসবুক কভার ব্যানার',
      tplIgSq: 'ইনস্টাগ্রাম স্কয়ার পোস্ট',
      tplIgPort: 'ইনস্টাগ্রাম পোর্ট্রেট 4:5',
      tplIgStory: 'ইনস্টাগ্রাম স্টোরি / রিলস',
      tplWaStatus: 'হোয়াটসঅ্যাপ স্ট্যাটাস কার্ড',
      tplProjectFront: 'স্কুল / কলেজ প্রজেক্ট ফ্রন্ট পেজ',
      tplCertificate: 'মেরিট সার্টিফিকেট',
      tplCoaching: 'কোচিং ভর্তি পোস্টার',
      tplStudentId: 'স্টুডেন্ট আইডি কার্ড',
      tplTimetable: 'সাপ্তাহিক ক্লাস রুটিন',
      shareToCommunity: 'কমিউনিটিতে শেয়ার করুন',
      communityZeroPayoutNote: 'বিনামূল্যে কমিউনিটিতে ডিজাইন শেয়ার করুন ও নিজের নামের ক্রেডিট ("ডিজাইন করেছেন ...") পান। কোনো টাকা বা কমিশন নেই।',
      shareCurrentCanvas: 'বর্তমান ক্যানভাস',
      shareUploadImage: 'কার্ড / স্টিকার আপলোড',
      chooseImageFile: 'PNG / JPG ফাইল বেছে নিন',
      itemType: 'ধরন',
      typeTemplateCard: 'কার্ড / টেমপ্লেট ব্যাকগ্রাউন্ড',
      typeSticker: 'স্টিকার / এলিমেন্ট',
      designTitle: 'ডিজাইনের নাম',
      designTitlePlaceholder: 'যেমন: রয়্যাল বিয়ের কার্ড',
      category: 'ক্যাটাগরি', subCategory: 'সাব-ফোল্ডার',
      creatorName: 'আপনার নাম', creatorNamePlaceholder: 'আপনার নাম লিখুন',
      creatorCity: 'শহর (ঐচ্ছিক)', creatorCityPlaceholder: 'শহরের নাম',
      submitForReview: 'রিভিউ-এর জন্য জমা দিন',
      designedBy: 'ডিজাইন করেছেন',
      adminPinHint: 'অ্যাডমিন পোর্টাল খুলতে পিন দিন (ডিফল্ট: 1234)।',
      pinPlaceholder: 'PIN (1234)', newPinPlaceholder: 'নতুন PIN',
      unlock: 'আনলক', wrongPin: 'ভুল পিন! ডিফল্ট পিন 1234।',
      adminBulkUpload: 'বাল্ক আপলোড', adminDirectUpload: 'সিঙ্গেল আপলোড',
      adminModeration: 'মডারেশন', adminCloudSync: 'ক্লাউড সিঙ্ক',
      bulkUploadHeading: 'একসাথে অনেক কার্ড আপলোড (মাল্টি-সিলেক্ট)',
      titlePrefix: 'নামের শুরু (#1, #2...)',
      titlePrefixPlaceholder: 'যেমন: রয়্যাল বিয়ের কার্ড',
      autoAttachOverlay: 'অটো এডিটেবল টেক্সট / ফ্রেম',
      selectMultipleImages: 'একাধিক PNG / JPG / WebP ফাইল বেছে নিন',
      startBulkUpload: 'সব নির্বাচিত কার্ড আপলোড করুন',
      uploadingProgress: 'কার্ড আপলোড হচ্ছে...',
      importingUrlsProgress: 'URL ইমপোর্ট হচ্ছে...',
      bulkUrlImportTitle: 'বাল্ক URL / GitHub cards/ ইমপোর্ট',
      bulkUrlImportHint: 'প্রতি লাইনে একটি ছবির URL পেস্ট করুন (উপরের ক্যাটাগরি ও সাব-ফোল্ডার ব্যবহৃত হবে)।',
      importUrlList: 'URL তালিকা ইমপোর্ট করুন',
      attachTextPlaceholders: 'এডিটেবল টেক্সট ওভারলে',
      phNone: 'কিছুই না (শুধু ছবি)',
      phWeddingBnFrame: 'বাংলা বিয়ে + ফটো ফ্রেম',
      phWeddingBn: 'বাংলা বিয়ের টেক্সট',
      phMenuBn: 'বিয়ের মেনু টেক্সট',
      phBirthdayFrame: 'জন্মদিন + ফটো ফ্রেম',
      phSchoolFront: 'স্কুল প্রজেক্ট ফ্রন্ট পেজ',
      phOffer: 'দোকানের অফার হেডিং',
      phCert: 'সার্টিফিকেট টেক্সট',
      creatorCreditOptional: 'ক্রেডিট (ঐচ্ছিক)',
      creditPlaceholder: 'Crafta Studio',
      publishLive: 'এখনই লাইভ পাবলিশ করুন',
      publishedLiveItems: 'লাইভ পাবলিশ করা আইটেম',
      moderationHint: 'কমিউনিটি ডিজাইন 1 ট্যাপে অনুমোদন করুন বা বাতিল করুন।',
      approve: 'অনুমোদন', reject: 'বাতিল', preview: 'দেখুন',
      noPendingMod: 'কোনো পেন্ডিং ডিজাইন নেই।',
      noPublishedItems: 'এখনো কোনো কাস্টম আইটেম পাবলিশ হয়নি।',
      firebaseConfigLabel: 'Firebase Web Config JSON (Firestore + Storage ক্লাউড সিঙ্ক)',
      connectFirebase: 'সেভ ও কানেক্ট করুন', syncNow: 'এখনই সিঙ্ক করুন',
      disconnectCloud: 'ক্লাউড বিচ্ছিন্ন করুন (অফলাইন)',
      optionalStockKeys: 'ঐচ্ছিক স্টক ফটো API Key',
      pixabayKeyLabel: 'Pixabay API Key', pexelsKeyLabel: 'Pexels API Key',
      optionalPlaceholder: 'ঐচ্ছিক',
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
      toastStorageFull: 'লোকাল স্টোরেজ পূর্ণ। পুরনো ডিজাইন মুছুন বা Firebase যুক্ত করুন।',
      toastInvalidSize: '200 থেকে 4000 px-এর মধ্যে সাইজ দিন',
      toastSelectPhoto: 'প্রথমে ক্যানভাস থেকে একটি ছবি সিলেক্ট করুন',
      toastSubmitted: 'জমা হয়েছে! অ্যাডমিন অনুমোদনের পর লাইভ হবে।',
      toastPublished: 'লাইভ পাবলিশ হয়েছে!',
      toastBulkDone: 'বাল্ক আপলোড সম্পন্ন হয়েছে!',
      toastApproved: 'অনুমোদিত ও লাইভ হয়েছে!',
      toastCloudConnected: 'Firebase ক্লাউড সিঙ্ক যুক্ত হয়েছে!',
      toastCloudDisconnected: 'অফলাইন লোকাল মোডে ফিরে গেছে',
      toastInvalidJson: 'সঠিক Firebase JSON কনফিগ দিন',
      toastPinUpdated: 'অ্যাডমিন পিন আপডেট হয়েছে',
      toastKeysSaved: 'API কী সেভ হয়েছে',
      toastFillRequired: 'প্রয়োজনীয় তথ্য দিন ও ফাইল বেছে নিন',
      toastColorPicked: 'রঙ বাছাই হয়েছে:',
      toastKeyMissingPixabay: 'অ্যাডমিন -> ক্লাউড সিঙ্ক থেকে Pixabay API Key দিন।',
      toastKeyMissingPexels: 'অ্যাডমিন -> ক্লাউড সিঙ্ক থেকে Pexels API Key দিন।',
      searching: 'খোঁজা হচ্ছে...',
      noResults: 'কোনো ফলাফল পাওয়া যায়নি।',
      photosFound: 'ছবি',
      iconsFound: 'SVG আইকন'
    },
    hi: {
      undo: 'अनडू', redo: 'रीडू', myDesigns: 'मेरे डिज़ाइन', export: 'एक्सपोर्ट',
      shareDesign: 'डिज़ाइन शेयर', adminPanel: 'एडमिन पोर्टल', closePanel: 'पैनल बंद करें',
      templates: 'टेम्पलेट्स', text: 'टेक्स्ट', photos: 'फ़ोटो',
      elements: 'एलिमेंट्स', background: 'बैकग्राउंड', layers: 'लेयर्स',
      addHeading: 'हेडिंग जोड़ें', addSubheading: 'सब-हेडिंग जोड़ें', addBody: 'बॉडी टेक्स्ट जोड़ें',
      textStyling: 'टेक्स्ट स्टाइलिंग', fontFamily: 'फ़ॉन्ट', writingColors: 'लिखावट रंग पैलेट',
      fontSize: 'साइज़', color: 'रंग', stroke: 'स्ट्रोक',
      bold: 'बोल्ड', italic: 'इटैलिक', underline: 'अंडरलाइन',
      alignLeft: 'बाएँ संरेखित', alignCenter: 'बीच में', alignRight: 'दाएँ संरेखित',
      letterSpacing: 'अक्षर दूरी', lineSpacing: 'लाइन दूरी',
      outlineColor: 'आउटलाइन', outlineWidth: 'आउटलाइन मोटाई',
      dropShadow: 'ड्रॉप शैडो', shadowColor: 'छाया रंग', shadowBlur: 'ब्लर',
      fontGroupBn: 'बांग्ला (हैंडराइटिंग और क्लासिक)',
      fontGroupHi: 'हिन्दी / देवनागरी (कैलीग्राफी और क्लासिक)',
      fontGroupEn: 'अंग्रेज़ी (कर्सिव, स्क्रिप्ट और मॉडर्न)',
      uploadAndEdit: 'अपलोड व एडिट', freePhotos: 'फ्री फ़ोटो',
      uploadPhoto: 'फ़ोटो अपलोड करें', photoAdjustments: 'फ़ोटो एडिटिंग',
      brightness: 'चमक', contrast: 'कंट्रास्ट', saturation: 'सैचुरेशन',
      opacity: 'अपारदर्शिता', grayscale: 'ग्रेस्केल', sepia: 'सेपिया',
      flipH: 'हॉरिज़ॉन्टल फ़्लिप', flipV: 'वर्टिकल फ़्लिप', roundedMask: 'गोल कोने',
      borderColor: 'बॉर्डर रंग', borderWidth: 'बॉर्डर मोटाई', resetFilters: 'फ़ोटो रीसेट करें',
      stockSearchPlaceholder: 'फूल, खाना, शादी खोजें...',
      iconSearchPlaceholder: '200k+ SVG आइकन खोजें...',
      provWikimedia: 'विकिमीडिया कॉमन्स (फ्री, बिना की)',
      provPixabay: 'पिक्साबे (वैकल्पिक API Key)',
      provPexels: 'पेक्सेल्स (वैकल्पिक API Key)',
      search: 'खोजें', searchVectorIcons: 'फ्री वेक्टर आइकन खोजें',
      photoFramesTitle: 'इंटरएक्टिव फ़ोटो फ्रेम्स',
      photoFramesHint: 'फ्रेम जोड़ें, फिर फ़ोटो डालें या बदलें।',
      photoFrameControls: 'फ़ोटो फ्रेम कंट्रोल',
      insertReplacePhoto: 'फ़ोटो डालें / बदलें',
      photoZoom: 'फ़ोटो ज़ूम', panHorizontal: 'बाएँ / दाएँ खिसकाएँ', panVertical: 'ऊपर / नीचे खिसकाएँ',
      frameCircle: 'गोल फ्रेम', frameHeart: 'दिल फ्रेम',
      frameArch: 'रॉयल आर्च', frameRounded: 'राउंडेड स्क्वायर',
      coverBrushTitle: 'कवर / पैच ब्रश',
      coverBrushHint: 'कार्ड के अनचाहे हिस्से को ढँकें, फिर ऊपर नया टेक्स्ट या फ़ोटो फ्रेम रखें।',
      pickCardColor: 'रंग चुनें', startBrush: 'ब्रश चालू', stopBrush: 'ब्रश बंद',
      brushSize: 'ब्रश साइज़', done: 'पूर्ण',
      brushActiveMsg: 'कवर ब्रश चालू — अनचाहा हिस्सा छिपाने के लिए कैनवास पर पेंट करें।',
      eyedropperActiveMsg: 'आईड्रॉपर चालू — सही रंग चुनने के लिए कार्ड पर कहीं भी टैप करें।',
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
      zoomIn: 'ज़ूम इन', zoomOut: 'ज़ूम आउट',
      canvasSize: 'कैनवास साइज़', customSize: 'कस्टम साइज़ (px)',
      width: 'चौड़ाई', height: 'ऊँचाई', apply: 'लागू करें',
      projectNamePlaceholder: 'प्रोजेक्ट का नाम लिखें...', saveProject: 'सेव करें',
      open: 'खोलें', noSavedProjects: 'अभी कोई सेव प्रोजेक्ट नहीं है। ऊपर से सेव करें।',
      exportDesign: 'डिज़ाइन एक्सपोर्ट करें',
      exportHint: 'वर्तमान पेज को HD में या सभी पेजों को एक PDF में डाउनलोड करें।',
      downloadPng: 'HD PNG (2×)', downloadPngSub: 'वर्तमान पेज • उच्च रिज़ॉल्यूशन',
      downloadJpg: 'HD JPG (2×)', downloadJpgSub: 'वर्तमान पेज • शेयर करने के लिए हल्का',
      downloadPdf: 'मल्टी-पेज PDF', downloadPdfSub: 'सभी पेज एक साथ • प्रिंट रेडी',
      noLayers: 'इस पेज पर अभी कोई लेयर नहीं है।', pagesWord: 'पेज',
      loadMore: 'और लोड करें', itemsWord: 'कार्ड',
      noCardsInFolder: 'इस सब-फ़ोल्डर में अभी कोई कार्ड नहीं है। एडमिन पोर्टल से अपलोड करें।',
      catFestivals: 'त्योहार और अवसर',
      catBusiness: 'बिज़नेस और दुकान',
      catSocial: 'सोशल मीडिया',
      catEducation: 'शिक्षा और स्कूल',
      subWedding: 'शादी',
      subWeddingMenu: 'शादी मेनू कार्ड',
      subAnnaprashan: 'अन्नप्राशन',
      subDurgaPuja: 'दुर्गा पूजा',
      subKaliDiwali: 'दिवाली / काली पूजा',
      subSaraswati: 'सरस्वती पूजा',
      subBirthday: 'जन्मदिन',
      subGrihaPravesh: 'गृह प्रवेश',
      subNewYear: 'नव वर्ष / पोइला बैसाख',
      subVisitingCard: 'विज़िटिंग कार्ड',
      subBusinessLogo: 'बिज़नेस लोगो',
      subShopOffer: 'शॉप ऑफ़र पोस्टर',
      subRestMenu: 'मेनू व रेट लिस्ट',
      subPresentation: 'प्रेज़ेंटेशन स्लाइड',
      subYtThumb: 'यूट्यूब थंबनेल (1280×720)',
      subFbPostCover: 'फ़ेसबुक पोस्ट व कवर',
      subIgPostStory: 'इंस्टाग्राम पोस्ट व स्टोरी',
      subWaStatus: 'व्हाट्सएप स्टेटस (1080×1920)',
      subProjectFront: 'प्रोजेक्ट फ्रंट पेज (A4)',
      subCertificate: 'सर्टिफिकेट (A4 लैंडस्केप)',
      subCoaching: 'कोचिंग पोस्टर',
      subStudentId: 'स्टूडेंट आईडी कार्ड',
      subTimetable: 'क्लास टाइमटेबल',
      presetIgSq: 'इंस्टाग्राम स्क्वायर (1080×1080)',
      presetIgPort: 'इंस्टाग्राम पोर्ट्रेट 4:5 (1080×1350)',
      presetIgStory: 'इंस्टाग्राम स्टोरी / रील्स (1080×1920)',
      presetWaStatus: 'व्हाट्सएप स्टेटस (1080×1920)',
      presetYtThumb: 'यूट्यूब थंबनेल (1280×720)',
      presetFbFeed: 'फ़ेसबुक फ़ीड पोस्ट (1200×630)',
      presetFbCover: 'फ़ेसबुक कवर (1640×624)',
      presetVisitCard: 'विज़िटिंग कार्ड (1050×600)',
      presetLogo: 'बिज़नेस लोगो (800×800)',
      presetA4Port: 'A4 पोर्ट्रेट कार्ड / प्रोजेक्ट (1240×1754)',
      presetA4Land: 'A4 लैंडस्केप सर्टिफिकेट (1754×1240)',
      presetSlide: 'प्रेज़ेंटेशन स्लाइड (1920×1080)',
      tplBnWedding: 'शुभ विवाह कार्ड',
      tplWeddingMenu: 'शादी व रिसेप्शन मेनू कार्ड',
      tplAnnaprashan: 'अन्नप्राशन निमंत्रण',
      tplDurgaPuja: 'दुर्गा पूजा शुभकामनाएँ',
      tplKaliDiwali: 'दिवाली व काली पूजा',
      tplSaraswati: 'सरस्वती पूजा शुभकामनाएँ',
      tplBirthday: 'जन्मदिन निमंत्रण',
      tplGrihaPravesh: 'गृह प्रवेश निमंत्रण',
      tplNewYear: 'नव वर्ष / राष्ट्रीय दिवस',
      tplVisitCard: 'मॉडर्न विज़िटिंग कार्ड',
      tplBizLogo: 'मिनिमल बिज़नेस लोगो',
      tplShopOffer: 'शॉप ऑफ़र पोस्टर',
      tplRestMenu: 'रेस्टोरेंट / रेट लिस्ट',
      tplSlide: 'प्रेज़ेंटेशन टाइटल स्लाइड',
      tplYtThumb: 'यूट्यूब थंबनेल',
      tplFbFeed: 'फ़ेसबुक फ़ीड पोस्ट',
      tplFbCover: 'फ़ेसबुक कवर बैनर',
      tplIgSq: 'इंस्टाग्राम स्क्वायर पोस्ट',
      tplIgPort: 'इंस्टाग्राम पोर्ट्रेट 4:5',
      tplIgStory: 'इंस्टाग्राम स्टोरी / रील्स',
      tplWaStatus: 'व्हाट्सएप स्टेटस कार्ड',
      tplProjectFront: 'स्कूल / कॉलेज फ्रंट पेज',
      tplCertificate: 'मेरिट सर्टिफिकेट',
      tplCoaching: 'कोचिंग एडमिशन पोस्टर',
      tplStudentId: 'स्टूडेंट आईडी कार्ड',
      tplTimetable: 'साप्ताहिक क्लास टाइमटेबल',
      shareToCommunity: 'कम्युनिटी में शेयर करें',
      communityZeroPayoutNote: 'मुफ्त कम्युनिटी क्रेडिट और पहचान ("डिज़ाइन किया ...") के लिए अपने डिज़ाइन शेयर करें। कोई पैसा या कमीशन नहीं।',
      shareCurrentCanvas: 'वर्तमान कैनवास',
      shareUploadImage: 'कार्ड / स्टिकर अपलोड',
      chooseImageFile: 'PNG / JPG फ़ाइल चुनें',
      itemType: 'प्रकार',
      typeTemplateCard: 'कार्ड / टेम्पलेट बैकग्राउंड',
      typeSticker: 'स्टिकर / एलिमेंट',
      designTitle: 'डिज़ाइन का नाम',
      designTitlePlaceholder: 'जैसे: रॉयल शादी कार्ड',
      category: 'श्रेणी', subCategory: 'सब-फ़ोल्डर',
      creatorName: 'आपका नाम', creatorNamePlaceholder: 'आपका नाम लिखें',
      creatorCity: 'शहर (वैकल्पिक)', creatorCityPlaceholder: 'शहर का नाम',
      submitForReview: 'रिव्यू के लिए भेजें',
      designedBy: 'डिज़ाइन किया',
      adminPinHint: 'एडमिन पोर्टल खोलने के लिए PIN दर्ज करें (डिफ़ॉल्ट: 1234)।',
      pinPlaceholder: 'PIN (1234)', newPinPlaceholder: 'नया PIN',
      unlock: 'अनलॉक', wrongPin: 'गलत PIN! डिफ़ॉल्ट 1234 है।',
      adminBulkUpload: 'बल्क अपलोड', adminDirectUpload: 'सिंगल अपलोड',
      adminModeration: 'मॉडरेशन', adminCloudSync: 'क्लाउड सिंक',
      bulkUploadHeading: 'एक साथ कई कार्ड अपलोड (मल्टी-सेलेक्ट)',
      titlePrefix: 'शीर्षक प्रीफ़िक्स (#1, #2...)',
      titlePrefixPlaceholder: 'जैसे: रॉयल शादी कार्ड',
      autoAttachOverlay: 'ऑटो एडिटेबल टेक्स्ट / फ्रेम',
      selectMultipleImages: 'कई PNG / JPG / WebP फ़ाइलें चुनें',
      startBulkUpload: 'सभी चुने हुए कार्ड अपलोड करें',
      uploadingProgress: 'कार्ड अपलोड हो रहे हैं...',
      importingUrlsProgress: 'URL इम्पोर्ट हो रहे हैं...',
      bulkUrlImportTitle: 'बल्क URL / GitHub cards/ सूची इम्पोर्ट',
      bulkUrlImportHint: 'प्रति लाइन एक इमेज URL पेस्ट करें (ऊपर की श्रेणी व सब-फ़ोल्डर लागू होंगे)।',
      importUrlList: 'URL सूची इम्पोर्ट करें',
      attachTextPlaceholders: 'एडिटेबल टेक्स्ट ओवरले',
      phNone: 'कोई नहीं (केवल इमेज)',
      phWeddingBnFrame: 'शादी टेक्स्ट + फ़ोटो फ्रेम',
      phWeddingBn: 'शादी कार्ड टेक्स्ट',
      phMenuBn: 'शादी मेनू टेक्स्ट',
      phBirthdayFrame: 'जन्मदिन + फ़ोटो फ्रेम',
      phSchoolFront: 'स्कूल फ्रंट पेज फ़ील्ड्स',
      phOffer: 'शॉप ऑफ़र हेडलाइन',
      phCert: 'सर्टिफिकेट फ़ील्ड्स',
      creatorCreditOptional: 'क्रेडिट (वैकल्पिक)',
      creditPlaceholder: 'Crafta Studio',
      publishLive: 'तुरंत लाइव पब्लिश करें',
      publishedLiveItems: 'लाइव पब्लिश आइटम',
      moderationHint: 'कम्युनिटी डिज़ाइन को 1 टैप में अप्रूव या रिजेक्ट करें।',
      approve: 'अप्रूव', reject: 'रिजेक्ट', preview: 'प्रीव्यू',
      noPendingMod: 'कोई पेंडिंग सबमिशन नहीं है।',
      noPublishedItems: 'अभी कोई कस्टम आइटम पब्लिश नहीं हुआ।',
      firebaseConfigLabel: 'Firebase Web Config JSON (Firestore + Storage क्लाउड सिंक)',
      connectFirebase: 'सेव और कनेक्ट करें', syncNow: 'अभी सिंक करें',
      disconnectCloud: 'क्लाउड डिस्कनेक्ट करें (ऑफ़लाइन)',
      optionalStockKeys: 'वैकल्पिक स्टॉक फ़ोटो API Key',
      pixabayKeyLabel: 'Pixabay API Key', pexelsKeyLabel: 'Pexels API Key',
      optionalPlaceholder: 'वैकल्पिक',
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
      toastStorageFull: 'लोकल स्टोरेज भर गया। पुराने आइटम हटाएं या Firebase जोड़ें।',
      toastInvalidSize: '200 से 4000 px के बीच आकार दर्ज करें',
      toastSelectPhoto: 'पहले कैनवास पर एक फ़ोटो चुनें',
      toastSubmitted: 'सबमिट हो गया! एडमिन अप्रूवल के बाद लाइव होगा।',
      toastPublished: 'लाइव पब्लिश हो गया!',
      toastBulkDone: 'बल्क अपलोड पूरा हुआ!',
      toastApproved: 'अप्रूव और लाइव पब्लिश हो गया!',
      toastCloudConnected: 'Firebase क्लाउड सिंक कनेक्ट हो गया!',
      toastCloudDisconnected: 'ऑफ़लाइन लोकल मोड पर स्विच हो गया',
      toastInvalidJson: 'सही Firebase JSON कॉन्फ़िग दर्ज करें',
      toastPinUpdated: 'एडमिन PIN अपडेट हो गया',
      toastKeysSaved: 'API की सेव हो गईं',
      toastFillRequired: 'कृपया आवश्यक जानकारी भरें और फ़ाइल चुनें',
      toastColorPicked: 'रंग चुना गया:',
      toastKeyMissingPixabay: 'एडमिन -> क्लाउड सिंक में Pixabay API Key जोड़ें।',
      toastKeyMissingPexels: 'एडमिन -> क्लाउड सिंक में Pexels API Key जोड़ें।',
      searching: 'खोजा जा रहा है...',
      noResults: 'कोई परिणाम नहीं मिला।',
      photosFound: 'फ़ोटो',
      iconsFound: 'SVG आइकन'
    }
  };

  /* ---------- 2. Strict 4 Main Categories & Sub-Folders ---------- */
  const CATEGORIES = {
    festivals: {
      labelKey: 'catFestivals',
      subs: [
        { id: 'wedding', labelKey: 'subWedding', icon: '💍' },
        { id: 'wedding_menu', labelKey: 'subWeddingMenu', icon: '🍽️' },
        { id: 'annaprashan', labelKey: 'subAnnaprashan', icon: '🍚' },
        { id: 'durga_puja', labelKey: 'subDurgaPuja', icon: '🔱' },
        { id: 'kali_diwali', labelKey: 'subKaliDiwali', icon: '🪔' },
        { id: 'saraswati_puja', labelKey: 'subSaraswati', icon: '🪷' },
        { id: 'birthday', labelKey: 'subBirthday', icon: '🎂' },
        { id: 'griha_pravesh', labelKey: 'subGrihaPravesh', icon: '🏡' },
        { id: 'new_year', labelKey: 'subNewYear', icon: '🎉' }
      ]
    },
    business: {
      labelKey: 'catBusiness',
      subs: [
        { id: 'visiting_card', labelKey: 'subVisitingCard', icon: '🪪' },
        { id: 'business_logo', labelKey: 'subBusinessLogo', icon: '✨' },
        { id: 'shop_offer', labelKey: 'subShopOffer', icon: '🏷️' },
        { id: 'restaurant_menu', labelKey: 'subRestMenu', icon: '📋' },
        { id: 'presentation', labelKey: 'subPresentation', icon: '📊' }
      ]
    },
    social: {
      labelKey: 'catSocial',
      subs: [
        { id: 'yt_thumb', labelKey: 'subYtThumb', icon: '▶️' },
        { id: 'fb_post_cover', labelKey: 'subFbPostCover', icon: '📘' },
        { id: 'ig_post_story', labelKey: 'subIgPostStory', icon: '📸' },
        { id: 'wa_status', labelKey: 'subWaStatus', icon: '💬' }
      ]
    },
    education: {
      labelKey: 'catEducation',
      subs: [
        { id: 'project_front', labelKey: 'subProjectFront', icon: '📄' },
        { id: 'certificate', labelKey: 'subCertificate', icon: '🏆' },
        { id: 'coaching_poster', labelKey: 'subCoaching', icon: '🎓' },
        { id: 'student_id', labelKey: 'subStudentId', icon: '🆔' },
        { id: 'timetable', labelKey: 'subTimetable', icon: '📅' }
      ]
    }
  };

  function normalizeSubCategory(sub) {
    if (sub === 'fb_feed' || sub === 'fb_square' || sub === 'fb_cover') return 'fb_post_cover';
    if (sub === 'ig_square' || sub === 'ig_portrait' || sub === 'ig_story') return 'ig_post_story';
    return sub;
  }

  /* ---------- 3. Font Groups & 1-Tap Writing Color Swatch Palette ---------- */
  const FONT_GROUPS = [
    {
      groupKey: 'fontGroupBn',
      fonts: [
        { name: 'Hind Siliguri', label: 'Hind Siliguri (বাংলা)' },
        { name: 'Tiro Bangla', label: 'Tiro Bangla (বাংলা)' },
        { name: 'Noto Serif Bengali', label: 'Noto Serif Bengali (বাংলা)' },
        { name: 'Galada', label: 'Galada (Brush / Handwriting)' },
        { name: 'Atma', label: 'Atma (Casual Script)' },
        { name: 'Mina', label: 'Mina (Clean)' }
      ]
    },
    {
      groupKey: 'fontGroupHi',
      fonts: [
        { name: 'Noto Sans Devanagari', label: 'Noto Sans Devanagari (हिन्दी)' },
        { name: 'Kalam', label: 'Kalam (Handwriting)' },
        { name: 'Yatra One', label: 'Yatra One (Festive)' },
        { name: 'Amita', label: 'Amita (Calligraphy)' },
        { name: 'Rozha One', label: 'Rozha One (Royal Display)' }
      ]
    },
    {
      groupKey: 'fontGroupEn',
      fonts: [
        { name: 'Plus Jakarta Sans', label: 'Plus Jakarta Sans' },
        { name: 'Poppins', label: 'Poppins' },
        { name: 'Montserrat', label: 'Montserrat' },
        { name: 'Playfair Display', label: 'Playfair Display (Serif)' },
        { name: 'Great Vibes', label: 'Great Vibes (Cursive)' },
        { name: 'Dancing Script', label: 'Dancing Script (Handwriting)' },
        { name: 'Pacifico', label: 'Pacifico (Brush)' },
        { name: 'Caveat', label: 'Caveat (Handwritten)' },
        { name: 'Cinzel', label: 'Cinzel (Royal)' }
      ]
    }
  ];

  const WRITING_COLORS = [
    { hex: '#ffffff', name: 'Pure White' },
    { hex: '#d4af37', name: 'Matte Gold' },
    { hex: '#e09f87', name: 'Rose Gold' },
    { hex: '#7f1d1d', name: 'Royal Maroon' },
    { hex: '#0f766e', name: 'Deep Teal' },
    { hex: '#1e3a8a', name: 'Midnight Navy' },
    { hex: '#ea580c', name: 'Saffron' },
    { hex: '#0f172a', name: 'Jet Black' }
  ];

  const PHOTO_FRAMES = [
    { id: 'circle', labelKey: 'frameCircle', svg: '<svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="19" fill="#ccfbf1" stroke="currentColor" stroke-width="3" stroke-dasharray="4 3"/></svg>' },
    { id: 'heart', labelKey: 'frameHeart', svg: '<svg viewBox="0 0 48 48"><path d="M24 41s-16-10.2-16-21.5C8 13.5 12.6 9 18 9c3.2 0 5.5 1.8 6 3.5.5-1.7 2.8-3.5 6-3.5 5.4 0 10 4.5 10 10.5C40 30.8 24 41 24 41z" fill="#ccfbf1" stroke="currentColor" stroke-width="3"/></svg>' },
    { id: 'arch', labelKey: 'frameArch', svg: '<svg viewBox="0 0 48 48"><path d="M9 42V22C9 12.5 16 6 24 6s15 6.5 15 16v20H9z" fill="#ccfbf1" stroke="currentColor" stroke-width="3"/></svg>' },
    { id: 'rounded', labelKey: 'frameRounded', svg: '<svg viewBox="0 0 48 48"><rect x="7" y="7" width="34" height="34" rx="9" fill="#ccfbf1" stroke="currentColor" stroke-width="3"/></svg>' }
  ];

  /* ---------- 4. Exact Size Presets, Swatches, Gradients, Shapes, Icons ---------- */
  const SIZE_PRESETS = [
    { key: 'presetIgSq', width: 1080, height: 1080 },
    { key: 'presetIgPort', width: 1080, height: 1350 },
    { key: 'presetIgStory', width: 1080, height: 1920 },
    { key: 'presetWaStatus', width: 1080, height: 1920 },
    { key: 'presetYtThumb', width: 1280, height: 720 },
    { key: 'presetFbFeed', width: 1200, height: 630 },
    { key: 'presetFbCover', width: 1640, height: 624 },
    { key: 'presetVisitCard', width: 1050, height: 600 },
    { key: 'presetLogo', width: 800, height: 800 },
    { key: 'presetA4Port', width: 1240, height: 1754 },
    { key: 'presetA4Land', width: 1754, height: 1240 },
    { key: 'presetSlide', width: 1920, height: 1080 }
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

  /* ---------- 5. Storage Keys & State ---------- */
  const MAX_HISTORY = 20;
  const GALLERY_PAGE_SIZE = 24;
  const KEYS = {
    lang: 'crafta_lang',
    projects: 'crafta_projects_v2',
    published: 'crafta_published_v2',
    pending: 'crafta_pending_v2',
    adminPin: 'crafta_admin_pin',
    firebase: 'crafta_firebase_config',
    stockKeys: 'crafta_stock_keys'
  };
  const SERIALIZE_PROPS = [
    'name', 'craftaId', 'craftaRadius', 'selectable', 'evented',
    'lockMovementX', 'lockMovementY', 'lockScalingX', 'lockScalingY', 'lockRotation',
    'craftaFrame', 'craftaFrameShape', 'craftaFrameSrc', 'craftaPhotoZoom',
    'craftaPhotoOffsetX', 'craftaPhotoOffsetY', 'craftaFrameBorderColor'
  ];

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
    activeSubcat: 'wedding',
    galleryLimit: GALLERY_PAGE_SIZE,
    shareMode: 'canvas',
    adminUnlocked: false,
    brushActive: false,
    eyedropperActive: false,
    snapLines: { v: false, h: false },
    publishedItems: [],
    pendingItems: [],
    db: null,
    storage: null,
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

  function addDecorativeBorder(c, w, h, outerColor, innerColor) {
    c.add(new fabric.Rect({ left: 48, top: 48, width: w - 96, height: h - 96, fill: 'transparent', stroke: outerColor, strokeWidth: 6, name: 'Outer Border' }));
    c.add(new fabric.Rect({ left: 72, top: 72, width: w - 144, height: h - 144, fill: 'transparent', stroke: innerColor, strokeWidth: 2, name: 'Inner Border' }));
  }

  /* ---------- 6. Built-in Starter Templates (Strict Sub-Folders Across All 4 Categories) ---------- */
  const BUILTIN_TEMPLATES = [
    // === 1. FESTIVALS & OCCASIONS ===
    {
      id: 'bn-wedding', cat: 'festivals', sub: 'wedding', titleKey: 'tplBnWedding',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #7f1d1d, #b45309)', thumbText: '#fef3c7', badge: '💍',
      build(c, w, h) {
        c.setBackgroundColor('#fffbeb', () => {});
        addDecorativeBorder(c, w, h, '#991b1b', '#d97706');
        c.add(new fabric.Textbox('॥ প্রজাপতয়ে নমঃ ॥', { left: w / 2, top: 130, originX: 'center', width: 900, fontSize: 34, fontWeight: '600', fontFamily: 'Noto Serif Bengali', fill: '#991b1b', textAlign: 'center', name: 'Mantra' }));
        c.add(new fabric.Textbox('শুভ বিবাহ', { left: w / 2, top: 215, originX: 'center', width: 960, fontSize: 112, fontWeight: '700', fontFamily: 'Galada', fill: '#7f1d1d', textAlign: 'center', name: 'Title' }));
        c.add(new fabric.Textbox('মাননীয় / শ্রীযুক্ত ............................................ মহাশয়,', { left: w / 2, top: 390, originX: 'center', width: 980, fontSize: 32, fontFamily: 'Hind Siliguri', fill: '#451a03', textAlign: 'center', name: 'Salutation' }));
        c.add(new fabric.Textbox('সবিনয় নিবেদন, আগামী 11 ডিসেম্বর 2026 শুক্রবার আমাদের পরম স্নেহের', { left: w / 2, top: 470, originX: 'center', width: 940, fontSize: 30, fontFamily: 'Hind Siliguri', fill: '#334155', textAlign: 'center', lineHeight: 1.5, name: 'Intro' }));
        c.add(new fabric.Textbox('শ্রীমান অর্ণব সেন\nও\nকল্যাণীয়া অন্বেষা রায়', { left: w / 2, top: 645, originX: 'center', width: 980, fontSize: 70, fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#991b1b', textAlign: 'center', lineHeight: 1.35, name: 'Couple Names' }));
        c.add(new fabric.Line([320, 1020, 920, 1020], { stroke: '#d97706', strokeWidth: 3, name: 'Divider' }));
        c.add(new fabric.Textbox('এর শুভ বিবাহ বাসরে আপনার সপরিবার ও সবান্ধব উপস্থিতি একান্তভাবে কামনা করি।', { left: w / 2, top: 1070, originX: 'center', width: 920, fontSize: 32, fontFamily: 'Hind Siliguri', fill: '#451a03', textAlign: 'center', lineHeight: 1.5, name: 'Message' }));
        c.add(new fabric.Textbox('তারিখ: 11 ডিসেম্বর 2026, শুক্রবার • সন্ধ্যা 7:00 টা\nস্থান: উৎসব ভবন, গড়িয়াহাট রোড, কলকাতা', { left: w / 2, top: 1265, originX: 'center', width: 980, fontSize: 34, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#0f766e', textAlign: 'center', lineHeight: 1.6, name: 'Date Venue' }));
        c.add(new fabric.Textbox('বিনীত: শ্রী সুব্রত সেন ও পরিবার • +91 98765 43210', { left: w / 2, top: 1510, originX: 'center', width: 980, fontSize: 28, fontWeight: '600', fontFamily: 'Hind Siliguri', fill: '#7f1d1d', textAlign: 'center', name: 'Host' }));
      }
    },
    {
      id: 'wedding-menu-bn', cat: 'festivals', sub: 'wedding_menu', titleKey: 'tplWeddingMenu',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #0f766e, #d97706)', thumbText: '#ffffff', badge: '🍽️',
      build(c, w, h) {
        c.setBackgroundColor('#fefce8', () => {});
        addDecorativeBorder(c, w, h, '#0f766e', '#d97706');
        c.add(new fabric.Rect({ left: w / 2, top: 185, originX: 'center', originY: 'center', width: 780, height: 110, rx: 55, ry: 55, fill: '#0f766e', name: 'Header Pill' }));
        c.add(new fabric.Textbox('শুভ বিবাহ ও প্রীতিভোজ মেনু', { left: w / 2, top: 185, originX: 'center', originY: 'center', width: 740, fontSize: 48, fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#ffffff', textAlign: 'center', name: 'Menu Header' }));
        c.add(new fabric.Textbox('অর্ণব ও অন্বেষা • 11 ডিসেম্বর 2026', { left: w / 2, top: 280, originX: 'center', width: 880, fontSize: 32, fontWeight: '600', fontFamily: 'Hind Siliguri', fill: '#b45309', textAlign: 'center', name: 'Couple Sub' }));
        c.add(new fabric.Textbox('— স্টার্টার (STARTERS) —', { left: w / 2, top: 380, originX: 'center', width: 860, fontSize: 38, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#991b1b', textAlign: 'center', name: 'Starters Head' }));
        c.add(new fabric.Textbox('• কফি / কোল্ড ড্রিঙ্কস   • ফিশ বল / পনির পকোড়া\n• ক্রিস্পি বেবি কর্ন   • ফুচকা কাউন্টার', { left: w / 2, top: 445, originX: 'center', width: 920, fontSize: 32, fontFamily: 'Hind Siliguri', fill: '#1e293b', textAlign: 'center', lineHeight: 1.55, name: 'Starters List' }));
        c.add(new fabric.Textbox('— মেইন কোর্স (MAIN COURSE) —', { left: w / 2, top: 635, originX: 'center', width: 860, fontSize: 38, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#0f766e', textAlign: 'center', name: 'Main Head' }));
        c.add(new fabric.Textbox('• রাধাবল্লভী ও ছোলার ডাল   • ফিশ ফ্রাই ও কাসুন্দি\n• বাসন্তী পোলাও / সাদা ভাত   • চিংড়ি মালাইকারি\n• মটন কষা / চিকেন রেজালা   • পনির বাটার মশালা', { left: w / 2, top: 705, originX: 'center', width: 960, fontSize: 34, fontFamily: 'Hind Siliguri', fill: '#0f172a', textAlign: 'center', lineHeight: 1.65, name: 'Main List' }));
        c.add(new fabric.Textbox('— চাটনি, দই ও মিষ্টি (DESSERTS) —', { left: w / 2, top: 1090, originX: 'center', width: 860, fontSize: 38, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#b45309', textAlign: 'center', name: 'Dessert Head' }));
        c.add(new fabric.Textbox('• আমসত্ত্ব খেজুরের চাটনি ও পাঁপড়\n• গরম রসগোল্লা ও সন্দেশ   • মিষ্টি দই ও আইসক্রিম\n• বেনারসি মিষ্টি পান', { left: w / 2, top: 1160, originX: 'center', width: 920, fontSize: 33, fontFamily: 'Hind Siliguri', fill: '#1e293b', textAlign: 'center', lineHeight: 1.6, name: 'Dessert List' }));
        c.add(new fabric.Textbox('আপনার উপস্থিতি আমাদের আনন্দ বাড়িয়ে দিল!', { left: w / 2, top: 1525, originX: 'center', width: 960, fontSize: 30, fontWeight: '600', fontFamily: 'Noto Serif Bengali', fill: '#0f766e', textAlign: 'center', name: 'Footer Note' }));
      }
    },
    {
      id: 'annaprashan-bn', cat: 'festivals', sub: 'annaprashan', titleKey: 'tplAnnaprashan',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #fffbeb, #f59e0b)', thumbText: '#78350f', badge: '🍚',
      build(c, w, h) {
        c.setBackgroundColor('#fffbeb', () => {});
        addDecorativeBorder(c, w, h, '#d97706', '#0f766e');
        c.add(new fabric.Textbox('শুভ অন্নপ্রাশন', { left: w / 2, top: 200, originX: 'center', width: 960, fontSize: 106, fontWeight: '700', fontFamily: 'Galada', fill: '#b45309', textAlign: 'center', name: 'Title' }));
        c.add(new fabric.Textbox('আমাদের আদরের ছোট্ট সোনামণি', { left: w / 2, top: 410, originX: 'center', width: 880, fontSize: 38, fontFamily: 'Hind Siliguri', fill: '#334155', textAlign: 'center', name: 'Sub' }));
        c.add(new fabric.Textbox('আয়ুষ্মান রুদ্রনীল', { left: w / 2, top: 530, originX: 'center', width: 920, fontSize: 88, fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#0f766e', textAlign: 'center', name: 'Baby Name' }));
        c.add(new fabric.Textbox('এর প্রথম অন্নগ্রহণ অনুষ্ঠানে আপনার সপরিবার উপস্থিতি ও আশীর্বাদ একান্ত কাম্য।', { left: w / 2, top: 730, originX: 'center', width: 920, fontSize: 36, fontFamily: 'Hind Siliguri', fill: '#1e293b', textAlign: 'center', lineHeight: 1.55, name: 'Body' }));
        c.add(new fabric.Textbox('তারিখ: 18 জানুয়ারি 2027, সোমবার • দুপুর 1:00 টা\nস্থান: আনন্দ লজ, বেহালা, কলকাতা', { left: w / 2, top: 1060, originX: 'center', width: 960, fontSize: 36, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#991b1b', textAlign: 'center', lineHeight: 1.65, name: 'Venue' }));
        c.add(new fabric.Textbox('নিবেদক: পিতা - সৌরভ দাস ও মাতা - তনুশ্রী দাস', { left: w / 2, top: 1420, originX: 'center', width: 960, fontSize: 32, fontWeight: '600', fontFamily: 'Hind Siliguri', fill: '#0f766e', textAlign: 'center', name: 'Parents' }));
      }
    },
    {
      id: 'durga-puja', cat: 'festivals', sub: 'durga_puja', titleKey: 'tplDurgaPuja',
      width: 1080, height: 1080, thumbBg: 'linear-gradient(135deg, #b91c1c, #f59e0b)', thumbText: '#ffffff', badge: '🔱',
      build(c, w, h) {
        c.setBackgroundColor(new fabric.Gradient({ type: 'linear', gradientUnits: 'percentage', coords: { x1: 0, y1: 0, x2: 1, y2: 1 }, colorStops: [{ offset: 0, color: '#991b1b' }, { offset: 1, color: '#d97706' }] }), () => {});
        c.add(new fabric.Circle({ left: w / 2, top: 440, originX: 'center', originY: 'center', radius: 290, fill: '#fef3c7', opacity: 0.16, name: 'Halo' }));
        c.add(new fabric.Textbox('শুভ শারদীয়া', { left: w / 2, top: 250, originX: 'center', width: 900, fontSize: 120, fontWeight: '700', fontFamily: 'Galada', fill: '#fef3c7', textAlign: 'center', name: 'Headline' }));
        c.add(new fabric.Textbox('মা দুর্গার আশীর্বাদে আপনার জীবন ভরে উঠুক\nসুখ, শান্তি ও সমৃদ্ধিতে।', { left: w / 2, top: 470, originX: 'center', width: 880, fontSize: 42, fontFamily: 'Hind Siliguri', fill: '#ffffff', textAlign: 'center', lineHeight: 1.5, name: 'Wish' }));
        c.add(new fabric.Rect({ left: w / 2, top: 820, originX: 'center', originY: 'center', width: 640, height: 84, rx: 42, ry: 42, fill: '#ffffff', name: 'Brand Pill' }));
        c.add(new fabric.Textbox('শুভেচ্ছান্তে: আপনার নাম / প্রতিষ্ঠানের নাম', { left: w / 2, top: 820, originX: 'center', originY: 'center', width: 600, fontSize: 30, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#991b1b', textAlign: 'center', name: 'Sender' }));
      }
    },
    {
      id: 'kali-diwali', cat: 'festivals', sub: 'kali_diwali', titleKey: 'tplKaliDiwali',
      width: 1080, height: 1080, thumbBg: 'linear-gradient(135deg, #0f172a, #d97706)', thumbText: '#fef3c7', badge: '🪔',
      build(c, w, h) {
        c.setBackgroundColor('#0f172a', () => {});
        addDecorativeBorder(c, w, h, '#d97706', '#f59e0b');
        c.add(new fabric.Textbox('HAPPY DIWALI\nशुभ दीपावली', { left: w / 2, top: 270, originX: 'center', width: 880, fontSize: 88, fontWeight: '800', fontFamily: 'Yatra One', fill: '#fbbf24', textAlign: 'center', lineHeight: 1.25, name: 'Title' }));
        c.add(new fabric.Textbox('May the festival of lights brighten your home with joy, health & prosperity.', { left: w / 2, top: 570, originX: 'center', width: 820, fontSize: 36, fontFamily: 'Plus Jakarta Sans', fill: '#f8fafc', textAlign: 'center', lineHeight: 1.45, name: 'Greeting' }));
        c.add(new fabric.Textbox('Warm Wishes from Your Family / Brand', { left: w / 2, top: 830, originX: 'center', width: 820, fontSize: 30, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#fcd34d', textAlign: 'center', name: 'Sender' }));
      }
    },
    {
      id: 'saraswati-puja', cat: 'festivals', sub: 'saraswati_puja', titleKey: 'tplSaraswati',
      width: 1080, height: 1080, thumbBg: 'linear-gradient(135deg, #fef3c7, #f59e0b)', thumbText: '#78350f', badge: '🪷',
      build(c, w, h) {
        c.setBackgroundColor('#fefce8', () => {});
        addDecorativeBorder(c, w, h, '#d97706', '#0f766e');
        c.add(new fabric.Textbox('শুভ বসন্ত পঞ্চমী ও\nসরস্বতী পূজা', { left: w / 2, top: 250, originX: 'center', width: 880, fontSize: 84, fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#b45309', textAlign: 'center', lineHeight: 1.3, name: 'Title' }));
        c.add(new fabric.Textbox('বিদ্যাদায়িনী মা সরস্বতীর কৃপায় সকলের জীবন জ্ঞানের আলোয় আলোকিত হোক।', { left: w / 2, top: 560, originX: 'center', width: 840, fontSize: 38, fontFamily: 'Hind Siliguri', fill: '#1e293b', textAlign: 'center', lineHeight: 1.5, name: 'Wish' }));
        c.add(new fabric.Textbox('শুভেচ্ছান্তে: আপনার বিদ্যালয় / কোচিং সেন্টার', { left: w / 2, top: 830, originX: 'center', width: 840, fontSize: 30, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#0f766e', textAlign: 'center', name: 'Footer' }));
      }
    },
    {
      id: 'birthday-card', cat: 'festivals', sub: 'birthday', titleKey: 'tplBirthday',
      width: 1080, height: 1350, thumbBg: 'linear-gradient(135deg, #0f766e, #14b8a6)', thumbText: '#ffffff', badge: '🎂',
      build(c, w, h) {
        c.setBackgroundColor('#f0fdfa', () => {});
        addDecorativeBorder(c, w, h, '#0f766e', '#d97706');
        c.add(new fabric.Textbox('YOU ARE INVITED TO', { left: w / 2, top: 185, originX: 'center', width: 800, fontSize: 30, fontWeight: '700', fontFamily: 'Cinzel', fill: '#d97706', textAlign: 'center', charSpacing: 140, name: 'Top Tag' }));
        c.add(new fabric.Textbox('Happy Birthday!', { left: w / 2, top: 280, originX: 'center', width: 880, fontSize: 112, fontWeight: '700', fontFamily: 'Great Vibes', fill: '#0f766e', textAlign: 'center', name: 'Headline' }));
        c.add(new fabric.Textbox('Aarohi turns 5!', { left: w / 2, top: 470, originX: 'center', width: 800, fontSize: 54, fontWeight: '700', fontFamily: 'Playfair Display', fill: '#0f172a', textAlign: 'center', name: 'Name' }));
        c.add(new fabric.Textbox('Saturday, 15 August • 6:30 PM\nVenue: Green Park Residency, Salt Lake', { left: w / 2, top: 980, originX: 'center', width: 820, fontSize: 34, fontFamily: 'Plus Jakarta Sans', fill: '#334155', textAlign: 'center', lineHeight: 1.6, name: 'Details' }));
      }
    },
    {
      id: 'griha-pravesh', cat: 'festivals', sub: 'griha_pravesh', titleKey: 'tplGrihaPravesh',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #fef3c7, #0f766e)', thumbText: '#0f172a', badge: '🏡',
      build(c, w, h) {
        c.setBackgroundColor('#fffbeb', () => {});
        addDecorativeBorder(c, w, h, '#0f766e', '#d97706');
        c.add(new fabric.Textbox('শুভ গৃহপ্রবেশ', { left: w / 2, top: 230, originX: 'center', width: 920, fontSize: 102, fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#0f766e', textAlign: 'center', name: 'Title' }));
        c.add(new fabric.Textbox('আমাদের নতুন গৃহে প্রবেশের শুভ অনুষ্ঠানে আপনার সপরিবার উপস্থিতি আমাদের আনন্দিত করবে।', { left: w / 2, top: 520, originX: 'center', width: 920, fontSize: 38, fontFamily: 'Hind Siliguri', fill: '#1e293b', textAlign: 'center', lineHeight: 1.6, name: 'Body' }));
        c.add(new fabric.Textbox('তারিখ: 24 জানুয়ারি 2027, রবিবার • সকাল 10:00 টা\nঠিকানা: স্বপ্নের নীড়, নিউ টাউন, কলকাতা', { left: w / 2, top: 920, originX: 'center', width: 940, fontSize: 36, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#b45309', textAlign: 'center', lineHeight: 1.65, name: 'Venue' }));
        c.add(new fabric.Textbox('স্বাগতম: শ্রী অভিজিৎ বসু ও পরিবার', { left: w / 2, top: 1380, originX: 'center', width: 900, fontSize: 34, fontWeight: '700', fontFamily: 'Hind Siliguri', fill: '#0f766e', textAlign: 'center', name: 'Host' }));
      }
    },
    {
      id: 'poila-boishakh', cat: 'festivals', sub: 'new_year', titleKey: 'tplNewYear',
      width: 1080, height: 1080, thumbBg: 'linear-gradient(135deg, #ea580c, #16a34a)', thumbText: '#ffffff', badge: '🎉',
      build(c, w, h) {
        c.setBackgroundColor('#ffffff', () => {});
        c.add(new fabric.Rect({ left: 0, top: 0, width: w, height: 220, fill: '#f97316', name: 'Top Saffron' }));
        c.add(new fabric.Rect({ left: 0, top: h - 220, width: w, height: 220, fill: '#15803d', name: 'Bottom Green' }));
        c.add(new fabric.Textbox('শুভ নববর্ষ 1434', { left: w / 2, top: 340, originX: 'center', width: 920, fontSize: 96, fontWeight: '700', fontFamily: 'Galada', fill: '#0f766e', textAlign: 'center', name: 'Main Title' }));
        c.add(new fabric.Textbox('নতুন বছর বয়ে আনুক আনন্দ, সুস্বাস্থ্য ও অফুরন্ত সাফল্য।', { left: w / 2, top: 530, originX: 'center', width: 860, fontSize: 38, fontFamily: 'Hind Siliguri', fill: '#334155', textAlign: 'center', lineHeight: 1.5, name: 'Wish' }));
        c.add(new fabric.Textbox('Happy Bengali New Year / National Day', { left: w / 2, top: 925, originX: 'center', width: 880, fontSize: 32, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#ffffff', textAlign: 'center', name: 'Footer' }));
      }
    },

    // === 2. BUSINESS ===
    {
      id: 'biz-visiting-card', cat: 'business', sub: 'visiting_card', titleKey: 'tplVisitCard',
      width: 1050, height: 600, thumbBg: 'linear-gradient(135deg, #0f172a, #0f766e)', thumbText: '#ffffff', badge: '🪪',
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
      id: 'biz-logo', cat: 'business', sub: 'business_logo', titleKey: 'tplBizLogo',
      width: 800, height: 800, thumbBg: 'linear-gradient(135deg, #f0fdfa, #99f6e4)', thumbText: '#0f766e', badge: '✨',
      build(c, w, h) {
        c.setBackgroundColor('#ffffff', () => {});
        c.add(new fabric.Rect({ left: w / 2, top: 290, originX: 'center', originY: 'center', width: 230, height: 230, rx: 52, ry: 52, fill: '#0f766e', name: 'Logo Box' }));
        c.add(new fabric.Circle({ left: w / 2, top: 290, originX: 'center', originY: 'center', radius: 70, fill: 'transparent', stroke: '#ffffff', strokeWidth: 16, name: 'Ring' }));
        c.add(new fabric.Circle({ left: w / 2 + 52, top: 290, originX: 'center', originY: 'center', radius: 22, fill: '#d97706', name: 'Dot' }));
        c.add(new fabric.Textbox('YOUR BRAND', { left: w / 2, top: 500, originX: 'center', width: 660, fontSize: 72, fontWeight: '800', fontFamily: 'Cinzel', fill: '#0f172a', textAlign: 'center', charSpacing: 120, name: 'Brand Name' }));
        c.add(new fabric.Textbox('QUALITY • TRUST • INNOVATION', { left: w / 2, top: 600, originX: 'center', width: 640, fontSize: 24, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#64748b', textAlign: 'center', charSpacing: 180, name: 'Tagline' }));
      }
    },
    {
      id: 'biz-offer', cat: 'business', sub: 'shop_offer', titleKey: 'tplShopOffer',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #0f766e, #d97706)', thumbText: '#ffffff', badge: '🏷️',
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
      id: 'biz-menu', cat: 'business', sub: 'restaurant_menu', titleKey: 'tplRestMenu',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #1e293b, #d97706)', thumbText: '#fef3c7', badge: '📋',
      build(c, w, h) {
        c.setBackgroundColor('#0f172a', () => {});
        addDecorativeBorder(c, w, h, '#d97706', '#0f766e');
        c.add(new fabric.Textbox('CAFE & KITCHEN MENU', { left: w / 2, top: 170, originX: 'center', width: 980, fontSize: 70, fontWeight: '800', fontFamily: 'Montserrat', fill: '#fbbf24', textAlign: 'center', name: 'Header' }));
        c.add(new fabric.Textbox('SPECIALS & BESTSELLERS\n\n• Chicken Biryani ........................ ₹220\n• Mutton Biryani ......................... ₹310\n• Egg Chicken Roll ..................... ₹110\n• Paneer Butter Masala ............... ₹190\n• Cold Coffee / Masala Tea .......... ₹60', { left: 160, top: 380, width: 920, fontSize: 40, fontFamily: 'Plus Jakarta Sans', fill: '#f8fafc', lineHeight: 1.75, name: 'Price Items' }));
        c.add(new fabric.Textbox('HOME DELIVERY AVAILABLE • +91 98765 43210', { left: w / 2, top: 1520, originX: 'center', width: 980, fontSize: 32, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#14b8a6', textAlign: 'center', name: 'Footer' }));
      }
    },
    {
      id: 'biz-slide', cat: 'business', sub: 'presentation', titleKey: 'tplSlide',
      width: 1920, height: 1080, thumbBg: 'linear-gradient(135deg, #f8fafc, #ccfbf1)', thumbText: '#0f766e', badge: '📊',
      build(c, w, h) {
        c.setBackgroundColor('#f8fafc', () => {});
        c.add(new fabric.Rect({ left: w - 440, top: 0, width: 440, height: h, fill: '#0f766e', name: 'Accent Bar' }));
        c.add(new fabric.Rect({ left: 130, top: 210, width: 120, height: 12, rx: 6, ry: 6, fill: '#d97706', name: 'Rule' }));
        c.add(new fabric.Textbox('ANNUAL BUSINESS\nGROWTH DECK', { left: 130, top: 270, width: 1220, fontSize: 96, fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f172a', lineHeight: 1.15, name: 'Slide Title' }));
        c.add(new fabric.Textbox('Key Milestones, Roadmap & Customer Strategy', { left: 130, top: 570, width: 1180, fontSize: 38, fontFamily: 'Plus Jakarta Sans', fill: '#475569', name: 'Subtitle' }));
        c.add(new fabric.Textbox('Presented by Crafta Team • 2026', { left: 130, top: 880, width: 900, fontSize: 30, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#64748b', name: 'Presenter' }));
      }
    },

    // === 3. SOCIAL MEDIA ===
    {
      id: 'soc-yt', cat: 'social', sub: 'yt_thumb', titleKey: 'tplYtThumb',
      width: 1280, height: 720, thumbBg: 'linear-gradient(135deg, #0f172a, #0f766e)', thumbText: '#ffffff', badge: '1280×720',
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
      id: 'soc-fb-feed', cat: 'social', sub: 'fb_post_cover', titleKey: 'tplFbFeed',
      width: 1200, height: 630, thumbBg: 'linear-gradient(135deg, #0f766e, #14b8a6)', thumbText: '#ffffff', badge: '1200×630',
      build(c, w, h) {
        c.setBackgroundColor('#f0fdfa', () => {});
        c.add(new fabric.Rect({ left: 0, top: 0, width: w, height: 110, fill: '#0f766e', name: 'Top Bar' }));
        c.add(new fabric.Textbox('SPECIAL ANNOUNCEMENT', { left: w / 2, top: 55, originX: 'center', originY: 'center', width: 900, fontSize: 40, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Top Title' }));
        c.add(new fabric.Textbox('Share Your Update With Style!', { left: w / 2, top: 260, originX: 'center', width: 1000, fontSize: 66, fontWeight: '800', fontFamily: 'Plus Jakarta Sans', fill: '#0f172a', textAlign: 'center', name: 'Main Text' }));
        c.add(new fabric.Textbox('Clean 1200 × 630 Facebook Post Layout', { left: w / 2, top: 410, originX: 'center', width: 900, fontSize: 32, fontFamily: 'Plus Jakarta Sans', fill: '#475569', textAlign: 'center', name: 'Sub Text' }));
      }
    },
    {
      id: 'soc-fb-cover', cat: 'social', sub: 'fb_post_cover', titleKey: 'tplFbCover',
      width: 1640, height: 624, thumbBg: 'linear-gradient(135deg, #134e4a, #d97706)', thumbText: '#ffffff', badge: '1640×624',
      build(c, w, h) {
        c.setBackgroundColor('#134e4a', () => {});
        c.add(new fabric.Textbox('WELCOME TO OUR OFFICIAL PAGE', { left: w / 2, top: 190, originX: 'center', width: 1300, fontSize: 64, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Title' }));
        c.add(new fabric.Textbox('Quality Products • Fast Service • Call +91 98765 43210', { left: w / 2, top: 340, originX: 'center', width: 1200, fontSize: 36, fontFamily: 'Plus Jakarta Sans', fill: '#fde68a', textAlign: 'center', name: 'Sub' }));
      }
    },
    {
      id: 'soc-ig-sq', cat: 'social', sub: 'ig_post_story', titleKey: 'tplIgSq',
      width: 1080, height: 1080, thumbBg: 'linear-gradient(135deg, #d97706, #0f766e)', thumbText: '#ffffff', badge: '1080×1080',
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
      id: 'soc-ig-port', cat: 'social', sub: 'ig_post_story', titleKey: 'tplIgPort',
      width: 1080, height: 1350, thumbBg: 'linear-gradient(135deg, #0f766e, #1e293b)', thumbText: '#ffffff', badge: '1080×1350',
      build(c, w, h) {
        c.setBackgroundColor('#0f172a', () => {});
        c.add(new fabric.Rect({ left: 90, top: 100, width: 900, height: 740, rx: 28, ry: 28, fill: '#1e293b', stroke: '#14b8a6', strokeWidth: 4, name: 'Image Area' }));
        c.add(new fabric.Textbox('UPLOAD FEATURE PHOTO', { left: w / 2, top: 470, originX: 'center', originY: 'center', width: 760, fontSize: 38, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#94a3b8', textAlign: 'center', name: 'Slot Hint' }));
        c.add(new fabric.Textbox('NEW COLLECTION OUT NOW', { left: w / 2, top: 960, originX: 'center', width: 880, fontSize: 54, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Caption' }));
        c.add(new fabric.Textbox('@yourbrand • Link in Bio', { left: w / 2, top: 1100, originX: 'center', width: 780, fontSize: 34, fontFamily: 'Plus Jakarta Sans', fill: '#fbbf24', textAlign: 'center', name: 'Handle' }));
      }
    },
    {
      id: 'soc-ig-story', cat: 'social', sub: 'ig_post_story', titleKey: 'tplIgStory',
      width: 1080, height: 1920, thumbBg: 'linear-gradient(135deg, #0f766e, #d97706)', thumbText: '#ffffff', badge: '1080×1920',
      build(c, w, h) {
        c.setBackgroundColor(new fabric.Gradient({ type: 'linear', gradientUnits: 'percentage', coords: { x1: 0, y1: 0, x2: 0, y2: 1 }, colorStops: [{ offset: 0, color: '#0f766e' }, { offset: 1, color: '#134e4a' }] }), () => {});
        c.add(new fabric.Textbox('NEW STORY\nHIGHLIGHT', { left: w / 2, top: 380, originX: 'center', width: 880, fontSize: 108, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', lineHeight: 1.1, name: 'Title' }));
        c.add(new fabric.Rect({ left: 120, top: 760, width: 840, height: 680, rx: 32, ry: 32, fill: '#ffffff', name: 'Content Box' }));
        c.add(new fabric.Textbox('Add your photo, offer or announcement here', { left: w / 2, top: 1100, originX: 'center', originY: 'center', width: 720, fontSize: 42, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#334155', textAlign: 'center', name: 'Box Text' }));
        c.add(new fabric.Textbox('SWIPE UP / DM NOW', { left: w / 2, top: 1620, originX: 'center', width: 700, fontSize: 40, fontWeight: '800', fontFamily: 'Montserrat', fill: '#fde68a', textAlign: 'center', name: 'CTA' }));
      }
    },
    {
      id: 'soc-wa-status', cat: 'social', sub: 'wa_status', titleKey: 'tplWaStatus',
      width: 1080, height: 1920, thumbBg: 'linear-gradient(135deg, #15803d, #0f766e)', thumbText: '#ffffff', badge: '1080×1920',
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
      id: 'edu-front-page', cat: 'education', sub: 'project_front', titleKey: 'tplProjectFront',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #ffffff, #ccfbf1)', thumbText: '#0f766e', badge: 'A4',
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
      id: 'edu-certificate', cat: 'education', sub: 'certificate', titleKey: 'tplCertificate',
      width: 1754, height: 1240, thumbBg: 'linear-gradient(135deg, #fffbeb, #fde68a)', thumbText: '#78350f', badge: '🏆',
      build(c, w, h) {
        c.setBackgroundColor('#fffbeb', () => {});
        addDecorativeBorder(c, w, h, '#0f766e', '#d97706');
        c.add(new fabric.Textbox('CERTIFICATE OF ACHIEVEMENT', { left: w / 2, top: 175, originX: 'center', width: 1400, fontSize: 72, fontWeight: '800', fontFamily: 'Cinzel', fill: '#0f766e', textAlign: 'center', name: 'Cert Title' }));
        c.add(new fabric.Textbox('THIS CERTIFICATE IS PROUDLY PRESENTED TO', { left: w / 2, top: 310, originX: 'center', width: 1200, fontSize: 30, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#64748b', textAlign: 'center', charSpacing: 140, name: 'Sub' }));
        c.add(new fabric.Textbox('Ananya Mukherjee', { left: w / 2, top: 410, originX: 'center', width: 1300, fontSize: 112, fontWeight: '700', fontFamily: 'Great Vibes', fill: '#b45309', textAlign: 'center', name: 'Recipient' }));
        c.add(new fabric.Line([420, 565, 1334, 565], { stroke: '#d97706', strokeWidth: 3, name: 'Name Line' }));
        c.add(new fabric.Textbox('For outstanding performance and securing First Position in the Annual Science Exhibition 2026.', { left: w / 2, top: 625, originX: 'center', width: 1260, fontSize: 36, fontFamily: 'Plus Jakarta Sans', fill: '#1e293b', textAlign: 'center', lineHeight: 1.5, name: 'Description' }));
        c.add(new fabric.Textbox('Date: 07 Dec 2026                                          Principal / Director Signature', { left: w / 2, top: 980, originX: 'center', width: 1360, fontSize: 30, fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#0f766e', textAlign: 'center', name: 'Signatures' }));
      }
    },
    {
      id: 'edu-coaching', cat: 'education', sub: 'coaching_poster', titleKey: 'tplCoaching',
      width: 1240, height: 1754, thumbBg: 'linear-gradient(135deg, #0f766e, #0f172a)', thumbText: '#ffffff', badge: '🎓',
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
      id: 'edu-id-card', cat: 'education', sub: 'student_id', titleKey: 'tplStudentId',
      width: 640, height: 1020, thumbBg: 'linear-gradient(135deg, #0f766e, #f0fdfa)', thumbText: '#0f172a', badge: '🆔',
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
      id: 'edu-timetable', cat: 'education', sub: 'timetable', titleKey: 'tplTimetable',
      width: 1754, height: 1240, thumbBg: 'linear-gradient(135deg, #f0fdfa, #fde68a)', thumbText: '#0f172a', badge: '📅',
      build(c, w, h) {
        c.setBackgroundColor('#ffffff', () => {});
        c.add(new fabric.Rect({ left: 0, top: 0, width: w, height: 170, fill: '#0f766e', name: 'Header' }));
        c.add(new fabric.Textbox('WEEKLY CLASS TIMETABLE — CLASS X', { left: w / 2, top: 85, originX: 'center', originY: 'center', width: 1400, fontSize: 56, fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Title' }));
        c.add(new fabric.Textbox('MON :  Math  |  English  |  Physics  |  History  |  Computer\nTUE :  Bengali  |  Math  |  Chemistry  |  Geography  |  Sports\nWED :  English  |  Biology  |  Math  |  Physics  |  Art\nTHU :  History  |  Math  |  Bengali  |  Chemistry  |  Lab\nFRI :  Computer  |  English  |  Biology  |  Math  |  Library', { left: 130, top: 290, width: 1500, fontSize: 40, fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#0f172a', lineHeight: 2.1, name: 'Schedule' }));
      }
    }
  ];

  /* ---------- 7. Font Selectors, Writing Color Palette & i18n ---------- */
  function populateFontSelects() {
    ['textFontSelect', 'ctxFont'].forEach((id) => {
      const sel = $(id);
      if (!sel) return;
      const prev = sel.value || 'Plus Jakarta Sans';
      sel.innerHTML = '';
      FONT_GROUPS.forEach((grp) => {
        const og = document.createElement('optgroup');
        og.label = t(grp.groupKey);
        grp.fonts.forEach((f) => {
          const opt = document.createElement('option');
          opt.value = f.name;
          opt.textContent = f.label;
          opt.style.fontFamily = f.name;
          og.appendChild(opt);
        });
        sel.appendChild(og);
      });
      sel.value = prev;
    });
  }

  function initWritingColorSwatches() {
    const wrap = $('textColorSwatches');
    if (!wrap) return;
    wrap.innerHTML = '';
    WRITING_COLORS.forEach((c) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'writing-swatch';
      btn.style.background = c.hex;
      btn.title = `${c.name} (${c.hex})`;
      btn.addEventListener('click', () => {
        $('textColorInput').value = c.hex;
        updateActiveText('fill', c.hex);
      });
      wrap.appendChild(btn);
    });
  }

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
    $('btnToggleBrush').textContent = state.brushActive ? t('stopBrush') : t('startBrush');
    populateFontSelects();
    updateCloudStatusUI();
    renderTemplateCategories();
    renderTemplatesGrid();
    renderPhotoFramesGrid();
    renderElementsGrids();
    renderSizePresets();
    renderPageTabs();
    renderLayersList();
    renderSavedProjects();
    populateCategorySelects();
    renderAdminLists();
  }

  /* ---------- 8. Fabric.js Canvas Engine, Snap Guidelines & Eyedropper ---------- */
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

    canvas.freeDrawingBrush = new fabric.PencilBrush(canvas);
    canvas.freeDrawingBrush.color = '#ffffff';
    canvas.freeDrawingBrush.width = 28;

    // Eyedropper click sampling
    canvas.on('mouse:down', (opt) => {
      if (!state.eyedropperActive) return;
      const ptr = canvas.getPointer(opt.e, true);
      const ratio = canvas.getRetinaScaling ? canvas.getRetinaScaling() : 1;
      const x = Math.max(0, Math.min(canvas.lowerCanvasEl.width - 1, Math.round(ptr.x * ratio)));
      const y = Math.max(0, Math.min(canvas.lowerCanvasEl.height - 1, Math.round(ptr.y * ratio)));
      try {
        const ctx = canvas.lowerCanvasEl.getContext('2d');
        const px = ctx.getImageData(x, y, 1, 1).data;
        const hex = '#' + [px[0], px[1], px[2]].map((v) => v.toString(16).padStart(2, '0')).join('');
        $('brushColorInput').value = hex;
        canvas.freeDrawingBrush.color = hex;
        showToast(`${t('toastColorPicked')} ${hex}`);
      } catch {
        showToast('Color sampling blocked by cross-origin image');
      }
      exitSpecialModes();
      setBrushMode(true);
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

  /* ---------- 9. Cover / Patch Brush & Eyedropper ---------- */
  function setBrushMode(active) {
    state.brushActive = !!active;
    if (active) state.eyedropperActive = false;
    canvas.isDrawingMode = state.brushActive;
    canvas.freeDrawingBrush.color = $('brushColorInput').value || '#ffffff';
    canvas.freeDrawingBrush.width = Number($('brushSizeRange').value) || 28;
    $('btnToggleBrush').textContent = state.brushActive ? t('stopBrush') : t('startBrush');
    $('btnToggleBrush').classList.toggle('btn-accent', state.brushActive);
    $('btnToggleBrush').classList.toggle('btn-primary', !state.brushActive);
    updateModeBanner();
    if (active) closeDrawerOnMobile();
  }

  function setEyedropperMode(active) {
    state.eyedropperActive = !!active;
    if (active) {
      state.brushActive = false;
      canvas.isDrawingMode = false;
      $('btnToggleBrush').textContent = t('startBrush');
      canvas.discardActiveObject();
      canvas.defaultCursor = 'crosshair';
      closeDrawerOnMobile();
    } else {
      canvas.defaultCursor = 'default';
    }
    updateModeBanner();
  }

  function exitSpecialModes() {
    state.brushActive = false;
    state.eyedropperActive = false;
    canvas.isDrawingMode = false;
    canvas.defaultCursor = 'default';
    $('btnToggleBrush').textContent = t('startBrush');
    $('btnToggleBrush').classList.remove('btn-accent');
    $('btnToggleBrush').classList.add('btn-primary');
    updateModeBanner();
  }

  function updateModeBanner() {
    const banner = $('modeBanner');
    if (state.brushActive) {
      $('modeBannerText').textContent = t('brushActiveMsg');
      banner.classList.remove('hidden');
    } else if (state.eyedropperActive) {
      $('modeBannerText').textContent = t('eyedropperActiveMsg');
      banner.classList.remove('hidden');
    } else {
      banner.classList.add('hidden');
    }
  }

  /* ---------- 10. Interactive Clipped Photo Frames (Circle, Heart, Royal Arch, Rounded Square) ---------- */
  function traceFrameClipPath(ctx, shape, size) {
    const pad = 16;
    const w = size - pad * 2;
    const h = size - pad * 2;
    const cx = size / 2;
    const cy = size / 2;
    ctx.beginPath();
    if (shape === 'circle') {
      ctx.arc(cx, cy, w / 2, 0, Math.PI * 2);
    } else if (shape === 'heart') {
      const topY = pad + h * 0.28;
      ctx.moveTo(cx, pad + h * 0.94);
      ctx.bezierCurveTo(pad - w * 0.04, pad + h * 0.62, pad + w * 0.04, pad + h * 0.04, cx, topY);
      ctx.bezierCurveTo(size - pad - w * 0.04, pad + h * 0.04, size - pad + w * 0.04, pad + h * 0.62, cx, pad + h * 0.94);
    } else if (shape === 'arch') {
      const r = w / 2;
      const archCenterY = pad + r;
      ctx.moveTo(pad, size - pad);
      ctx.lineTo(pad, archCenterY);
      ctx.arc(cx, archCenterY, r, Math.PI, 0, false);
      ctx.lineTo(size - pad, size - pad);
      ctx.closePath();
    } else {
      const r = 72;
      ctx.moveTo(pad + r, pad);
      ctx.lineTo(size - pad - r, pad);
      ctx.quadraticCurveTo(size - pad, pad, size - pad, pad + r);
      ctx.lineTo(size - pad, size - pad - r);
      ctx.quadraticCurveTo(size - pad, size - pad, size - pad - r, size - pad);
      ctx.lineTo(pad + r, size - pad);
      ctx.quadraticCurveTo(pad, size - pad, pad, size - pad - r);
      ctx.lineTo(pad, pad + r);
      ctx.quadraticCurveTo(pad, pad, pad + r, pad);
    }
    ctx.closePath();
  }

  function renderPhotoFrameDataUrl(shape, imgEl, zoom, offsetX, offsetY, borderColor) {
    const size = 640;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');

    ctx.save();
    traceFrameClipPath(ctx, shape, size);
    ctx.clip();

    if (imgEl) {
      const baseScale = Math.max(size / imgEl.width, size / imgEl.height) * (zoom || 1);
      const drawW = imgEl.width * baseScale;
      const drawH = imgEl.height * baseScale;
      const dx = (size - drawW) / 2 + ((offsetX || 0) / 100) * (size * 0.45);
      const dy = (size - drawH) / 2 + ((offsetY || 0) / 100) * (size * 0.45);
      ctx.drawImage(imgEl, dx, dy, drawW, drawH);
    } else {
      // Clean placeholder graphic inside frame
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, '#f0fdfa');
      grad.addColorStop(1, '#ccfbf1');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, size, size);

      ctx.fillStyle = '#0f766e';
      ctx.globalAlpha = 0.25;
      ctx.beginPath();
      ctx.arc(size * 0.5, size * 0.38, 72, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(size * 0.5, size * 0.78, 150, Math.PI, 0);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.fillStyle = '#0f766e';
      ctx.font = '700 32px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('TAP TO ADD PHOTO', size / 2, size * 0.54);
    }
    ctx.restore();

    // Decorative outer ring/border
    ctx.save();
    traceFrameClipPath(ctx, shape, size);
    ctx.strokeStyle = borderColor || '#d4af37';
    ctx.lineWidth = 14;
    ctx.stroke();
    ctx.restore();

    return c.toDataURL('image/png');
  }

  function addPhotoFrame(shape, opts) {
    const o = opts || {};
    const borderColor = o.borderColor || '#d4af37';
    const dataUrl = renderPhotoFrameDataUrl(shape, null, 1, 0, 0, borderColor);
    const targetPx = o.size || Math.round(Math.min(state.width, state.height) * 0.36);

    fabric.Image.fromURL(dataUrl, (img) => {
      if (!img) return;
      const scale = targetPx / img.width;
      img.set({
        left: o.left != null ? o.left : state.width / 2,
        top: o.top != null ? o.top : state.height / 2,
        originX: 'center',
        originY: 'center',
        scaleX: scale,
        scaleY: scale,
        name: `Frame (${shape})`,
        craftaFrame: true,
        craftaFrameShape: shape,
        craftaFrameSrc: '',
        craftaPhotoZoom: 1,
        craftaPhotoOffsetX: 0,
        craftaPhotoOffsetY: 0,
        craftaFrameBorderColor: borderColor
      });
      canvas.add(img);
      if (!o.silent) {
        canvas.setActiveObject(img);
        closeDrawerOnMobile();
      }
      canvas.requestRenderAll();
    });
  }

  function refreshActivePhotoFrame(newSrc) {
    const obj = canvas.getActiveObject();
    if (!obj || !obj.craftaFrame) return;
    if (newSrc !== undefined) obj.craftaFrameSrc = newSrc;

    const applyRendered = (imgEl) => {
      const dataUrl = renderPhotoFrameDataUrl(
        obj.craftaFrameShape || 'circle',
        imgEl,
        obj.craftaPhotoZoom || 1,
        obj.craftaPhotoOffsetX || 0,
        obj.craftaPhotoOffsetY || 0,
        obj.craftaFrameBorderColor || '#d4af37'
      );
      obj.setSrc(dataUrl, () => {
        canvas.requestRenderAll();
        saveHistorySnapshot();
      });
    };

    if (obj.craftaFrameSrc) {
      const imgEl = new Image();
      imgEl.crossOrigin = 'anonymous';
      imgEl.onload = () => applyRendered(imgEl);
      imgEl.src = obj.craftaFrameSrc;
    } else {
      applyRendered(null);
    }
  }

  function renderPhotoFramesGrid() {
    const grid = $('photoFramesGrid');
    if (!grid) return;
    grid.innerHTML = '';
    PHOTO_FRAMES.forEach((fr) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'frame-card';
      btn.innerHTML = `${fr.svg}<span>${escapeHtml(t(fr.labelKey))}</span>`;
      btn.addEventListener('click', () => addPhotoFrame(fr.id));
      grid.appendChild(btn);
    });
  }

  /* ---------- 11. 20-Step Undo / Redo & Multi-Page ---------- */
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

  /* ---------- 12. Object Color & Context Bar ---------- */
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
    if (obj.craftaFrame) return normalizeHex(obj.craftaFrameBorderColor || '#d4af37');
    if (obj.type === 'group' && obj._objects && obj._objects.length) {
      const first = obj._objects.find((c) => typeof c.fill === 'string' && c.fill && c.fill !== 'none');
      return normalizeHex(first ? first.fill : '#0f766e');
    }
    if (obj.type === 'line' || obj.type === 'path') return normalizeHex(obj.stroke || obj.fill || '#0f766e');
    return normalizeHex(typeof obj.fill === 'string' ? obj.fill : '#0f766e');
  }

  function setObjectPrimaryColor(obj, color) {
    if (!obj) return;
    if (obj.craftaFrame) {
      obj.craftaFrameBorderColor = color;
      refreshActivePhotoFrame();
      return;
    }
    if (obj.type === 'group' && obj._objects) {
      obj._objects.forEach((child) => {
        if (child.fill && child.fill !== 'none') child.set('fill', color);
        if (child.stroke && child.stroke !== 'none' && (!child.fill || child.fill === 'none')) child.set('stroke', color);
      });
    } else if (obj.type === 'line' || (obj.type === 'path' && !obj.fill)) {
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
    $('frameEditSection').classList.add('hidden');
    renderLayersList();
  }

  function syncControlsFromActiveObject() {
    const obj = canvas.getActiveObject();
    if (!obj) return;
    const isText = isTextObject(obj);
    const isFrame = !!obj.craftaFrame;
    const isImage = obj.type === 'image' && !isFrame;

    $('ctxFrameOnly').classList.toggle('hidden', !isFrame);
    $('frameEditSection').classList.toggle('hidden', !isFrame);
    $('ctxTextOnly').classList.toggle('hidden', !isText);
    $('ctxStrokeWrap').classList.toggle('hidden', isImage || isFrame);
    $('ctxColor').value = getObjectPrimaryColor(obj);
    $('ctxStrokeColor').value = normalizeHex(obj.stroke || '#0f172a');
    $('ctxOpacity').value = obj.opacity != null ? obj.opacity : 1;
    $('ctxLock').classList.toggle('active', !!obj.lockMovementX);

    if (isFrame) {
      const z = obj.craftaPhotoZoom || 1;
      const ox = obj.craftaPhotoOffsetX || 0;
      const oy = obj.craftaPhotoOffsetY || 0;
      $('frameZoomRange').value = z; $('frameZoomVal').textContent = Math.round(z * 100) + '%';
      $('framePanX').value = ox; $('framePanXVal').textContent = ox;
      $('framePanY').value = oy; $('framePanYVal').textContent = oy;
    }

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
      $('textCharSpacing').value = cs; $('textCharSpacingVal').textContent = cs;
      const lh = obj.lineHeight || 1.2;
      $('textLineHeight').value = lh; $('textLineHeightVal').textContent = Number(lh).toFixed(2);
      const sw = obj.strokeWidth || 0;
      $('textStrokeWidth').value = sw; $('textStrokeWidthVal').textContent = sw;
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

  /* ---------- 13. Text Tool ---------- */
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

  /* ---------- 14. Photos, Filters & Free Stock Photo Search ---------- */
  function addImageUrlToCanvas(url, label) {
    fabric.Image.fromURL(url, (img) => {
      if (!img) { showToast(t('noResults')); return; }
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
    return obj && obj.type === 'image' && !obj.craftaFrame ? obj : null;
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
        if (!key) { status.textContent = t('toastKeyMissingPixabay'); return; }
        const resp = await fetch(`https://pixabay.com/api/?key=${encodeURIComponent(key)}&q=${encodeURIComponent(q)}&image_type=photo&per_page=20`);
        const data = await resp.json();
        items = (data.hits || []).map((h) => ({ thumb: h.previewURL, full: h.webformatURL, title: h.tags }));
      } else if (provider === 'pexels') {
        const key = getStockApiKeys().pexels;
        if (!key) { status.textContent = t('toastKeyMissingPexels'); return; }
        const resp = await fetch(`https://api.pexels.com/v1/search?query=${encodeURIComponent(q)}&per_page=20`, { headers: { Authorization: key } });
        const data = await resp.json();
        items = (data.photos || []).map((p) => ({ thumb: p.src.medium, full: p.src.large, title: p.alt || q }));
      }

      if (!items.length) { status.textContent = t('noResults'); return; }
      status.textContent = `${items.length} ${t('photosFound')}`;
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

  /* ---------- 15. Elements: Shapes, Quick SVG, Iconify Live Search & Community Stickers ---------- */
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
      status.textContent = `${icons.length} ${t('iconsFound')}`;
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
            showToast(t('noResults'));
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
        btn.innerHTML = `<img src="${st.imageUrl || st.imageData || st.thumb}" alt="${escapeHtml(st.title)}" loading="lazy" /><span>${escapeHtml(st.title.slice(0, 12))}</span>`;
        btn.addEventListener('click', () => addImageUrlToCanvas(st.imageUrl || st.imageData || st.thumb, st.title));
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

  /* ---------- 16. Background & Layers ---------- */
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
      info.innerHTML = `<div class="layer-name">${escapeHtml(getLayerDisplayName(obj, i))}</div><div class="layer-type">${obj.craftaFrame ? 'photo-frame' : obj.type}</div>`;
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

  /* ---------- 17. Strict Sub-Folder Template Browser + Lazy Paginated Gallery (24 + Load More) ---------- */
  function countItemsInSubfolder(catKey, subId) {
    const customCount = state.publishedItems.filter((it) => it.itemType !== 'sticker' && it.cat === catKey && normalizeSubCategory(it.sub) === subId).length;
    const builtinCount = BUILTIN_TEMPLATES.filter((it) => it.cat === catKey && it.sub === subId).length;
    return customCount + builtinCount;
  }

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
        state.activeSubcat = CATEGORIES[catKey].subs[0].id;
        state.galleryLimit = GALLERY_PAGE_SIZE;
        renderTemplateCategories();
        renderTemplatesGrid();
      });
      tabs.appendChild(btn);
    });

    const subGrid = $('templateSubfolders');
    subGrid.innerHTML = '';
    const subs = CATEGORIES[state.activeCategory].subs;
    if (!subs.some((s) => s.id === state.activeSubcat)) {
      state.activeSubcat = subs[0].id;
    }

    subs.forEach((sub) => {
      const cnt = countItemsInSubfolder(state.activeCategory, sub.id);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'subfolder-card' + (state.activeSubcat === sub.id ? ' active' : '');
      btn.innerHTML = `
        <span class="subfolder-icon">${sub.icon}</span>
        <div class="subfolder-info">
          <div class="subfolder-name">${escapeHtml(t(sub.labelKey))}</div>
          <div class="subfolder-count">${cnt} ${escapeHtml(t('itemsWord'))}</div>
        </div>
      `;
      btn.addEventListener('click', () => {
        state.activeSubcat = sub.id;
        state.galleryLimit = GALLERY_PAGE_SIZE;
        renderTemplateCategories();
        renderTemplatesGrid();
      });
      subGrid.appendChild(btn);
    });
  }

  function addPlaceholderOverlay(setKey, w, h) {
    if (!setKey || setKey === 'none') return;
    if (setKey === 'wedding_bn' || setKey === 'wedding_bn_frame') {
      canvas.add(new fabric.Textbox('শুভ বিবাহ', { left: w / 2, top: h * 0.13, originX: 'center', width: w * 0.8, fontSize: Math.round(w * 0.085), fontWeight: '700', fontFamily: 'Galada', fill: '#7f1d1d', textAlign: 'center', name: 'Title' }));
      if (setKey === 'wedding_bn_frame') {
        addPhotoFrame('arch', { left: w / 2, top: h * 0.42, size: Math.round(w * 0.34), borderColor: '#d4af37', silent: true });
      }
      canvas.add(new fabric.Textbox('পাত্রের নাম ও পাত্রীর নাম', { left: w / 2, top: setKey === 'wedding_bn_frame' ? h * 0.64 : h * 0.44, originX: 'center', width: w * 0.8, fontSize: Math.round(w * 0.055), fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#991b1b', textAlign: 'center', name: 'Names' }));
      canvas.add(new fabric.Textbox('তারিখ ও স্থান এখানে লিখুন', { left: w / 2, top: h * 0.78, originX: 'center', width: w * 0.8, fontSize: Math.round(w * 0.032), fontWeight: '600', fontFamily: 'Hind Siliguri', fill: '#0f172a', textAlign: 'center', name: 'Venue' }));
    } else if (setKey === 'birthday_frame') {
      canvas.add(new fabric.Textbox('Happy Birthday!', { left: w / 2, top: h * 0.14, originX: 'center', width: w * 0.82, fontSize: Math.round(w * 0.09), fontWeight: '700', fontFamily: 'Great Vibes', fill: '#0f766e', textAlign: 'center', name: 'Birthday Title' }));
      addPhotoFrame('circle', { left: w / 2, top: h * 0.48, size: Math.round(w * 0.38), borderColor: '#d4af37', silent: true });
      canvas.add(new fabric.Textbox('Name • Date & Venue', { left: w / 2, top: h * 0.78, originX: 'center', width: w * 0.8, fontSize: Math.round(w * 0.036), fontWeight: '700', fontFamily: 'Plus Jakarta Sans', fill: '#0f172a', textAlign: 'center', name: 'Birthday Details' }));
    } else if (setKey === 'menu_bn') {
      canvas.add(new fabric.Textbox('প্রীতিভোজ মেনু কার্ড', { left: w / 2, top: h * 0.12, originX: 'center', width: w * 0.8, fontSize: Math.round(w * 0.06), fontWeight: '700', fontFamily: 'Noto Serif Bengali', fill: '#0f766e', textAlign: 'center', name: 'Menu Title' }));
      canvas.add(new fabric.Textbox('• স্টার্টার:\n• মেইন কোর্স:\n• চাটনি, দই ও মিষ্টি:', { left: w / 2, top: h * 0.35, originX: 'center', width: w * 0.78, fontSize: Math.round(w * 0.035), fontFamily: 'Hind Siliguri', fill: '#0f172a', textAlign: 'center', lineHeight: 1.8, name: 'Menu Items' }));
    } else if (setKey === 'school_front') {
      canvas.add(new fabric.Textbox('SCHOOL / COLLEGE NAME', { left: w / 2, top: h * 0.12, originX: 'center', width: w * 0.82, fontSize: Math.round(w * 0.045), fontWeight: '800', fontFamily: 'Montserrat', fill: '#0f766e', textAlign: 'center', name: 'School' }));
      canvas.add(new fabric.Textbox('Student Name:\nClass & Roll No:\nSubject:\nRegistration No:', { left: w * 0.16, top: h * 0.52, width: w * 0.7, fontSize: Math.round(w * 0.032), fontWeight: '600', fontFamily: 'Plus Jakarta Sans', fill: '#0f172a', lineHeight: 1.8, name: 'Student Fields' }));
    } else if (setKey === 'offer_poster') {
      canvas.add(new fabric.Textbox('SPECIAL OFFER • 50% OFF', { left: w / 2, top: h * 0.18, originX: 'center', width: w * 0.85, fontSize: Math.round(w * 0.065), fontWeight: '800', fontFamily: 'Montserrat', fill: '#ffffff', textAlign: 'center', name: 'Offer Headline' }));
    } else if (setKey === 'certificate') {
      canvas.add(new fabric.Textbox('CERTIFICATE OF MERIT', { left: w / 2, top: h * 0.18, originX: 'center', width: w * 0.8, fontSize: Math.round(w * 0.045), fontWeight: '800', fontFamily: 'Cinzel', fill: '#0f766e', textAlign: 'center', name: 'Cert Title' }));
      canvas.add(new fabric.Textbox('Recipient Name', { left: w / 2, top: h * 0.44, originX: 'center', width: w * 0.7, fontSize: Math.round(w * 0.065), fontWeight: '700', fontFamily: 'Great Vibes', fill: '#b45309', textAlign: 'center', name: 'Recipient' }));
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
    } else {
      const imgSrc = item.imageUrl || item.imageData || item.thumb;
      if (!imgSrc) return;
      state.isRestoring = true;
      canvas.clear();
      setBackgroundImageFromUrl(imgSrc, () => {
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
    const bar = $('activeFolderBar');
    const loadMoreBtn = $('btnLoadMoreTemplates');
    grid.innerHTML = '';

    // Strict exact category + sub-category match ONLY
    const customCards = state.publishedItems.filter((it) => it.itemType !== 'sticker' && it.cat === state.activeCategory && normalizeSubCategory(it.sub) === state.activeSubcat);
    const builtIns = BUILTIN_TEMPLATES.filter((it) => it.cat === state.activeCategory && it.sub === state.activeSubcat);

    const combined = [
      ...customCards.map((it) => ({ kind: 'custom', data: it })),
      ...builtIns.map((it) => ({ kind: 'builtin', data: it }))
    ];

    const subDef = CATEGORIES[state.activeCategory].subs.find((s) => s.id === state.activeSubcat);
    bar.innerHTML = `<span>${subDef ? subDef.icon + ' ' + escapeHtml(t(subDef.labelKey)) : ''}</span><span>${combined.length} ${escapeHtml(t('itemsWord'))}</span>`;

    if (!combined.length) {
      grid.innerHTML = `<p class="panel-hint" style="grid-column:1/-1;">${escapeHtml(t('noCardsInFolder'))}</p>`;
      loadMoreBtn.classList.add('hidden');
      return;
    }

    const visible = combined.slice(0, state.galleryLimit);
    visible.forEach((entry) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'template-card';

      if (entry.kind === 'custom') {
        const it = entry.data;
        const creditText = it.creatorName ? `${t('designedBy')} ${it.creatorName}${it.creatorCity ? ', ' + it.creatorCity : ''}` : '';
        const src = it.thumb || it.imageUrl || it.imageData;
        card.innerHTML = `
          <div class="template-thumb" style="background:#f1f5f9;">
            <img src="${src}" alt="${escapeHtml(it.title)}" loading="lazy" />
          </div>
          <div class="template-meta">
            <div class="template-name">${escapeHtml(it.title)}</div>
            <div class="template-dim">${it.width} × ${it.height} px</div>
            ${creditText ? `<span class="credit-badge">${escapeHtml(creditText)}</span>` : ''}
          </div>
        `;
        card.addEventListener('click', () => loadPublishedTemplate(it));
      } else {
        const tpl = entry.data;
        const title = t(tpl.titleKey);
        card.innerHTML = `
          <div class="template-thumb" style="background:${tpl.thumbBg};color:${tpl.thumbText};">
            <span class="template-thumb-badge">${escapeHtml(tpl.badge)}</span>
            <span class="template-thumb-title">${escapeHtml(title)}</span>
          </div>
          <div class="template-meta">
            <div class="template-name">${escapeHtml(title)}</div>
            <div class="template-dim">${tpl.width} × ${tpl.height} px</div>
          </div>
        `;
        card.addEventListener('click', () => loadBuiltinTemplate(tpl));
      }
      grid.appendChild(card);
    });

    const remaining = combined.length - visible.length;
    if (remaining > 0) {
      loadMoreBtn.textContent = `${t('loadMore')} (${remaining})`;
      loadMoreBtn.classList.remove('hidden');
    } else {
      loadMoreBtn.classList.add('hidden');
    }
  }

  /* ---------- 18. Size Presets & Category Dropdown Helpers ---------- */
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

    ['adminSizePreset', 'bulkSizePreset'].forEach((selId) => {
      const sel = $(selId);
      if (!sel) return;
      const prev = sel.value;
      sel.innerHTML = '';
      SIZE_PRESETS.forEach((p) => {
        const opt = document.createElement('option');
        opt.value = `${p.width}x${p.height}`;
        opt.textContent = t(p.key);
        sel.appendChild(opt);
      });
      if (prev) sel.value = prev;
    });
  }

  function populateSubcatDropdown(catSelectId, subSelectId) {
    const catKey = $(catSelectId).value || 'festivals';
    const subSel = $(subSelectId);
    if (!subSel) return;
    subSel.innerHTML = '';
    (CATEGORIES[catKey] ? CATEGORIES[catKey].subs : []).forEach((s) => {
      const opt = document.createElement('option');
      opt.value = s.id;
      opt.textContent = `${s.icon} ${t(s.labelKey)}`;
      subSel.appendChild(opt);
    });
  }

  function populateCategorySelects() {
    [
      ['shareCategorySelect', 'shareSubcatSelect'],
      ['adminCategorySelect', 'adminSubcatSelect'],
      ['bulkCategorySelect', 'bulkSubcatSelect']
    ].forEach(([cId, sId]) => {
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

  /* ---------- 19. Smart Image Compression (Safe Under 1 MB Firestore Limit) ---------- */
  function readAndCompressImage(file, maxSide, quality, forceJpeg) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          const scale = Math.min((maxSide || 1200) / img.width, (maxSide || 1200) / img.height, 1);
          const w = Math.round(img.width * scale);
          const h = Math.round(img.height * scale);
          const c = document.createElement('canvas');
          c.width = w; c.height = h;
          const ctx = c.getContext('2d');
          ctx.drawImage(img, 0, 0, w, h);
          const usePng = !forceJpeg && file.type === 'image/png';
          let mime = usePng ? 'image/png' : 'image/jpeg';
          let q = quality || 0.78;
          let dataUrl = c.toDataURL(mime, q);
          // Keep well under Firestore 1 MB document limit (~120-200 KB target)
          if (dataUrl.length > 350000) {
            mime = 'image/jpeg';
            dataUrl = c.toDataURL('image/jpeg', 0.7);
          }
          if (dataUrl.length > 350000) {
            dataUrl = c.toDataURL('image/jpeg', 0.55);
          }
          resolve({ dataUrl, width: img.width, height: img.height });
        };
        img.onerror = reject;
        img.src = ev.target.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  /* ---------- 20. Community & Admin Persistence + Dual Firebase Backend (Firestore + Storage) ---------- */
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
    if (!raw) { state.cloudConnected = false; state.db = null; state.storage = null; updateCloudStatusUI(); return; }
    let cfg;
    try { cfg = JSON.parse(raw); } catch {
      if (showFeedback) showToast(t('toastInvalidJson'));
      return;
    }
    try {
      await loadScriptOnce('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
      await loadScriptOnce('https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore-compat.js');
      await loadScriptOnce('https://www.gstatic.com/firebasejs/10.12.2/firebase-storage-compat.js');
      if (!window.firebase.apps.length) {
        window.firebase.initializeApp(cfg);
      }
      state.db = window.firebase.firestore();
      state.storage = (cfg.storageBucket && window.firebase.storage) ? window.firebase.storage() : null;
      state.cloudConnected = true;
      updateCloudStatusUI();
      await syncFromCloud();
      if (showFeedback) showToast(t('toastCloudConnected'));
    } catch {
      state.cloudConnected = false;
      state.db = null;
      state.storage = null;
      updateCloudStatusUI();
      if (showFeedback) showToast(t('toastInvalidJson'));
    }
  }

  async function syncFromCloud() {
    if (!state.db) return;
    try {
      const pubSnap = await state.db.collection('crafta_templates').orderBy('createdAt', 'desc').limit(1200).get();
      const cloudPub = [];
      pubSnap.forEach((doc) => cloudPub.push(Object.assign({ id: doc.id }, doc.data())));
      state.publishedItems = cloudPub;

      const penSnap = await state.db.collection('crafta_submissions').orderBy('createdAt', 'desc').limit(200).get();
      const cloudPen = [];
      penSnap.forEach((doc) => cloudPen.push(Object.assign({ id: doc.id }, doc.data())));
      state.pendingItems = cloudPen;

      saveLocalCommunityData();
      updatePendingBadges();
      renderTemplateCategories();
      renderTemplatesGrid();
      renderElementsGrids();
      renderAdminLists();
    } catch {
      // Smooth offline fallback to localStorage
    }
  }

  async function uploadImageSmartDualBackend(file, folderPath) {
    // 1. Try Firebase Storage first if configured & writable
    if (state.storage) {
      try {
        const cleanName = (file.name || 'card.jpg').replace(/[^a-zA-Z0-9._-]/g, '_');
        const ref = state.storage.ref().child(`crafta_cards/${folderPath}/${Date.now()}_${cleanName}`);
        await ref.put(file);
        const downloadUrl = await ref.getDownloadURL();
        return { imageUrl: downloadUrl, thumb: downloadUrl };
      } catch {
        // Storage unavailable / Spark plan -> seamlessly compress for Firestore
      }
    }
    // 2. Fallback: in-browser compression (max 1200px, ~120-180 KB JPEG under 1 MB Firestore limit)
    const compressed = await readAndCompressImage(file, 1200, 0.76, true);
    return { imageData: compressed.dataUrl, thumb: compressed.dataUrl, width: compressed.width, height: compressed.height };
  }

  async function persistItem(collectionName, item) {
    if (state.db) {
      try { await state.db.collection(collectionName).doc(String(item.id)).set(item); } catch {}
    }
  }

  async function removeCloudItem(collectionName, id) {
    if (state.db) {
      try { await state.db.collection(collectionName).doc(String(id)).delete(); } catch {}
    }
  }

  /* ---------- 21. Bulk Multi-Image Uploader & URL List Importer (Admin Portal) ---------- */
  function setBulkProgress(visible, label, current, total) {
    const wrap = $('bulkProgressWrap');
    wrap.classList.toggle('hidden', !visible);
    if (!visible) return;
    $('bulkProgressLabel').textContent = label;
    $('bulkProgressCounter').textContent = `${current} / ${total}`;
    const pct = total > 0 ? Math.round((current / total) * 100) : 0;
    $('bulkProgressFill').style.width = `${pct}%`;
  }

  async function handleBulkMultiFileUpload() {
    const files = Array.from($('bulkFilesInput').files || []);
    if (!files.length) { showToast(t('toastFillRequired')); return; }

    const cat = $('bulkCategorySelect').value;
    const sub = $('bulkSubcatSelect').value;
    const prefix = ($('bulkTitlePrefix').value || '').trim() || t(CATEGORIES[cat].subs.find((s) => s.id === sub).labelKey);
    const [w, h] = ($('bulkSizePreset').value || '1240x1754').split('x').map(Number);
    const placeholderSet = $('bulkOverlaySelect').value;
    const creatorName = ($('bulkCreditInput').value || '').trim();

    $('btnStartBulkUpload').disabled = true;
    setBulkProgress(true, t('uploadingProgress'), 0, files.length);

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        const uploaded = await uploadImageSmartDualBackend(file, `${cat}/${sub}`);
        const item = {
          id: `bulk_${Date.now()}_${i}`,
          title: `${prefix} #${i + 1}`,
          itemType: 'template',
          cat, sub,
          width: w || uploaded.width || 1240,
          height: h || uploaded.height || 1754,
          placeholderSet,
          creatorName,
          creatorCity: '',
          imageUrl: uploaded.imageUrl || '',
          imageData: uploaded.imageData || '',
          thumb: uploaded.thumb || '',
          createdAt: Date.now() + i
        };
        state.publishedItems.unshift(item);
        await persistItem('crafta_templates', item);
      } catch {
        // Continue remaining files cleanly
      }
      setBulkProgress(true, t('uploadingProgress'), i + 1, files.length);
    }

    saveLocalCommunityData();
    $('bulkFilesInput').value = '';
    $('btnStartBulkUpload').disabled = false;
    renderTemplateCategories();
    renderTemplatesGrid();
    renderAdminLists();
    showToast(`${t('toastBulkDone')} (${files.length})`);
  }

  async function handleBulkImportUrls() {
    const raw = ($('bulkUrlsInput').value || '').trim();
    const urls = raw.split(/\r?\n/).map((u) => u.trim()).filter((u) => /^https?:\/\//i.test(u));
    if (!urls.length) { showToast(t('toastFillRequired')); return; }

    const cat = $('bulkCategorySelect').value;
    const sub = $('bulkSubcatSelect').value;
    const prefix = ($('bulkTitlePrefix').value || '').trim() || t(CATEGORIES[cat].subs.find((s) => s.id === sub).labelKey);
    const [w, h] = ($('bulkSizePreset').value || '1240x1754').split('x').map(Number);
    const placeholderSet = $('bulkOverlaySelect').value;
    const creatorName = ($('bulkCreditInput').value || '').trim();

    $('btnBulkImportUrls').disabled = true;
    setBulkProgress(true, t('importingUrlsProgress'), 0, urls.length);

    for (let i = 0; i < urls.length; i++) {
      const url = urls[i];
      const item = {
        id: `url_${Date.now()}_${i}`,
        title: `${prefix} #${i + 1}`,
        itemType: 'template',
        cat, sub,
        width: w || 1240,
        height: h || 1754,
        placeholderSet,
        creatorName,
        creatorCity: '',
        imageUrl: url,
        thumb: url,
        createdAt: Date.now() + i
      };
      state.publishedItems.unshift(item);
      await persistItem('crafta_templates', item);
      setBulkProgress(true, t('importingUrlsProgress'), i + 1, urls.length);
    }

    saveLocalCommunityData();
    $('bulkUrlsInput').value = '';
    $('btnBulkImportUrls').disabled = false;
    renderTemplateCategories();
    renderTemplatesGrid();
    renderAdminLists();
    showToast(`${t('toastBulkDone')} (${urls.length})`);
  }

  /* ---------- 22. Zero-Payout Community Submission & Solo Admin Actions ---------- */
  async function handleCommunitySubmit() {
    const title = ($('shareTitleInput').value || '').trim();
    const creatorName = ($('shareCreatorName').value || '').trim();
    const creatorCity = ($('shareCreatorCity').value || '').trim();
    const cat = $('shareCategorySelect').value;
    const sub = $('shareSubcatSelect').value;

    if (!title || !creatorName) { showToast(t('toastFillRequired')); return; }

    const item = {
      id: 'sub_' + Date.now(),
      title, cat, sub, creatorName, creatorCity,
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
      const compressed = await readAndCompressImage(file, 1000, 0.78, false);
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

  function unlockAdmin() {
    const savedPin = localStorage.getItem(KEYS.adminPin) || '1234';
    if (($('adminPinInput').value || '').trim() === savedPin) {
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

    const uploaded = await uploadImageSmartDualBackend(file, `${cat}/${sub}`);
    const item = {
      id: 'adm_' + Date.now(),
      title, itemType, cat, sub,
      width: w || uploaded.width || 1080,
      height: h || uploaded.height || 1080,
      placeholderSet, creatorName, creatorCity: '',
      imageUrl: uploaded.imageUrl || '',
      imageData: uploaded.imageData || '',
      thumb: uploaded.thumb || '',
      createdAt: Date.now()
    };

    state.publishedItems.unshift(item);
    if (!saveLocalCommunityData()) return;
    await persistItem('crafta_templates', item);

    $('adminItemTitle').value = '';
    $('adminUploadFile').value = '';
    renderTemplateCategories();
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
    renderTemplateCategories();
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
    renderTemplateCategories();
    renderTemplatesGrid();
    renderElementsGrids();
    renderAdminLists();
    showToast(t('toastDeleted'));
  }

  function renderAdminLists() {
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
            <img class="admin-item-thumb" src="${it.thumb || it.imageUrl || it.imageData}" alt="" loading="lazy" />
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

    const pubList = $('adminPublishedList');
    if (pubList) {
      pubList.innerHTML = '';
      if (!state.publishedItems.length) {
        pubList.innerHTML = `<p class="panel-hint">${escapeHtml(t('noPublishedItems'))}</p>`;
      } else {
        state.publishedItems.slice(0, 60).forEach((it) => {
          const row = document.createElement('div');
          row.className = 'admin-item-row';
          row.innerHTML = `
            <img class="admin-item-thumb" src="${it.thumb || it.imageUrl || it.imageData}" alt="" loading="lazy" />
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

  /* ---------- 23. My Designs & HD Export (2× PNG/JPG & Multi-Page PDF) ---------- */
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
    const name = ($('projectNameInput').value || '').trim() || `Crafta Design ${new Date().toLocaleDateString('en-GB')}`;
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
        <div class="project-thumb"><img src="${p.thumb}" alt="${escapeHtml(p.name)}" loading="lazy" /></div>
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

  function triggerDownload(dataUrl, filename) {
    const a = document.createElement('a');
    a.href = dataUrl; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  }

  function exportActivePageImage(format) {
    exitSpecialModes();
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
    exitSpecialModes();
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
    pdf.save(`crafta-v3-${state.pages.length}pages.pdf`);
    $('exportStatus').textContent = t('toastExportDone');
    showToast(t('toastExportDone'));
  }

  /* ---------- 24. Drawer, Modals, Duplicate & Delete ---------- */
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

  function closeModal(id) { $(id).classList.add('hidden'); }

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

  /* ---------- 25. Event Bindings ---------- */
  function bindEvents() {
    // Topbar
    $('btnUndo').addEventListener('click', undo);
    $('btnRedo').addEventListener('click', redo);
    $('btnCanvasSize').addEventListener('click', () => openModal('sizeModal'));
    $('btnShareDesign').addEventListener('click', () => openModal('shareModal'));
    $('btnMyDesigns').addEventListener('click', () => openModal('designsModal'));
    $('btnAdminPanel').addEventListener('click', () => openModal('adminModal'));
    $('btnExport').addEventListener('click', () => openModal('exportModal'));
    document.querySelectorAll('.lang-btn').forEach((btn) => btn.addEventListener('click', () => applyLanguage(btn.dataset.lang)));

    // Sidebar / Bottom Nav & Templates Load More
    document.querySelectorAll('.nav-tool-btn').forEach((btn) => btn.addEventListener('click', () => openPanel(btn.dataset.panel)));
    $('btnCloseDrawer').addEventListener('click', () => { $('toolDrawer').classList.remove('open'); setTimeout(fitCanvasToViewport, 220); });
    $('btnLoadMoreTemplates').addEventListener('click', () => { state.galleryLimit += GALLERY_PAGE_SIZE; renderTemplatesGrid(); });

    // Text Panel
    $('btnAddHeading').addEventListener('click', () => addTextObject('heading'));
    $('btnAddSubheading').addEventListener('click', () => addTextObject('subheading'));
    $('btnAddBody').addEventListener('click', () => addTextObject('body'));
    $('textFontSelect').addEventListener('change', (e) => updateActiveText('fontFamily', e.target.value));
    $('textSizeInput').addEventListener('input', (e) => updateActiveText('fontSize', Math.max(8, Number(e.target.value) || 24)));
    $('textColorInput').addEventListener('input', (e) => updateActiveText('fill', e.target.value));
    $('btnTextBold').addEventListener('click', () => { const o = canvas.getActiveObject(); if (isTextObject(o)) updateActiveText('fontWeight', (o.fontWeight === 'bold' || o.fontWeight >= 700) ? 'normal' : 'bold'); });
    $('btnTextItalic').addEventListener('click', () => { const o = canvas.getActiveObject(); if (isTextObject(o)) updateActiveText('fontStyle', o.fontStyle === 'italic' ? 'normal' : 'italic'); });
    $('btnTextUnderline').addEventListener('click', () => { const o = canvas.getActiveObject(); if (isTextObject(o)) updateActiveText('underline', !o.underline); });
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

    // Photo Frames Controls (1-Tap Insert/Replace + Zoom & Pan)
    const triggerFrameReplace = () => $('framePhotoInput').click();
    $('btnReplaceFramePhoto').addEventListener('click', triggerFrameReplace);
    $('ctxReplacePhoto').addEventListener('click', triggerFrameReplace);
    $('framePhotoInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const r = new FileReader();
      r.onload = (ev) => refreshActivePhotoFrame(ev.target.result);
      r.readAsDataURL(file);
      e.target.value = '';
    });
    $('frameZoomRange').addEventListener('input', (e) => {
      const obj = canvas.getActiveObject();
      if (!obj || !obj.craftaFrame) return;
      obj.craftaPhotoZoom = parseFloat(e.target.value);
      $('frameZoomVal').textContent = Math.round(obj.craftaPhotoZoom * 100) + '%';
      refreshActivePhotoFrame();
    });
    $('framePanX').addEventListener('input', (e) => {
      const obj = canvas.getActiveObject();
      if (!obj || !obj.craftaFrame) return;
      obj.craftaPhotoOffsetX = Number(e.target.value);
      $('framePanXVal').textContent = obj.craftaPhotoOffsetX;
      refreshActivePhotoFrame();
    });
    $('framePanY').addEventListener('input', (e) => {
      const obj = canvas.getActiveObject();
      if (!obj || !obj.craftaFrame) return;
      obj.craftaPhotoOffsetY = Number(e.target.value);
      $('framePanYVal').textContent = obj.craftaPhotoOffsetY;
      refreshActivePhotoFrame();
    });

    // Cover / Patch Brush & Eyedropper
    $('btnToggleBrush').addEventListener('click', () => setBrushMode(!state.brushActive));
    $('btnEyedropper').addEventListener('click', () => setEyedropperMode(!state.eyedropperActive));
    $('btnExitMode').addEventListener('click', exitSpecialModes);
    $('brushColorInput').addEventListener('input', (e) => { canvas.freeDrawingBrush.color = e.target.value; });
    $('brushSizeRange').addEventListener('input', (e) => {
      const sz = Number(e.target.value);
      $('brushSizeVal').textContent = sz;
      canvas.freeDrawingBrush.width = sz;
    });

    // Photos Sub-Tabs & Standard Filters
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
      const file = e.target.files[0]; if (!file) return;
      const r = new FileReader();
      r.onload = (ev) => setBackgroundImageFromUrl(ev.target.result, saveHistorySnapshot);
      r.readAsDataURL(file); e.target.value = '';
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

    // Admin Portal
    $('btnUnlockAdmin').addEventListener('click', unlockAdmin);
    $('adminPinInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') unlockAdmin(); });
    document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.adminTab;
        document.querySelectorAll('[data-admin-tab]').forEach((b) => b.classList.toggle('active', b === btn));
        $('adminPaneBulk').classList.toggle('active', tab === 'bulk');
        $('adminPaneUpload').classList.toggle('active', tab === 'upload');
        $('adminPaneModerate').classList.toggle('active', tab === 'moderate');
        $('adminPaneCloud').classList.toggle('active', tab === 'cloud');
      });
    });
    $('bulkCategorySelect').addEventListener('change', () => populateSubcatDropdown('bulkCategorySelect', 'bulkSubcatSelect'));
    $('adminCategorySelect').addEventListener('change', () => populateSubcatDropdown('adminCategorySelect', 'adminSubcatSelect'));
    $('btnStartBulkUpload').addEventListener('click', handleBulkMultiFileUpload);
    $('btnBulkImportUrls').addEventListener('click', handleBulkImportUrls);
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
      state.db = null; state.storage = null; state.cloudConnected = false;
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

    // Modals, Custom Size, My Designs, Export
    document.querySelectorAll('[data-close-modal]').forEach((btn) => btn.addEventListener('click', () => closeModal(btn.dataset.closeModal)));
    document.querySelectorAll('.modal-backdrop').forEach((bd) => bd.addEventListener('click', (e) => { if (e.target === bd) bd.classList.add('hidden'); }));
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
      if (e.key === 'Escape') { exitSpecialModes(); return; }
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

  /* ---------- 26. Bootstrap ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    loadLocalCommunityData();
    initCanvas();
    initWritingColorSwatches();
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
