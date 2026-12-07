/* ==========================================================================
   Crafta v4.1 — Minimal Indian Design Studio
   Zero-dependency HTML5 Canvas 2D Engine + Pure-JS QR + Magic Cutout + PWA
   ========================================================================== */
(function () {
  'use strict';

  // Fallback SVG logo if logo.png is missing in local preview
  window.CRAFTA_FALLBACK_LOGO =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">' +
        '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="#18181b"/><stop offset="100%" stop-color="#0f766e"/></linearGradient></defs>' +
        '<rect width="120" height="120" rx="26" fill="url(#g)"/>' +
        '<text x="60" y="78" text-anchor="middle" font-family="Georgia,serif" font-weight="800" font-size="64" fill="#fff">C</text>' +
      '</svg>'
    );

  // =========================================================================
  // 1. 3-LANGUAGE LIVE I18N (EN | বাংলা | हिन्दी) — ENGLISH DIGITS (0-9) ONLY
  // =========================================================================
  const I18N = {
    en: {
      create_short: 'Create',
      q_wedding: 'Wedding',
      q_menu: 'Menu Card',
      q_instagram: 'Instagram',
      q_facebook: 'Facebook',
      q_youtube: 'YouTube',
      q_business: 'Business',
      q_frontpage: 'Front Page',
      q_blank: 'Blank',
      view_all_editor: 'Open in Studio →',
      tab_background: 'Background',
      tab_layers: 'Layers',
      layers_title: 'Canvas Layers',
      layers_hint: 'Tap a layer to select, reorder, or delete.',
      create_blank: 'Create Blank',
      hero_tag: 'Complete Indian Design Studio',
      hero_title: 'Design Stunning Posters, Cards & Ads in Minutes',
      hero_subtitle: 'Festivals, Business Offers, Wedding Cards, YouTube Thumbnails & School Projects — with Bengali, Hindi & English fonts.',
      create_blank_design: '+ Create Blank Design',
      install_app: 'Install Crafta App',
      quick_sizes: 'Quick Start Sizes',
      size_wedding: 'Wedding Card',
      size_youtube: 'YouTube Thumbnail',
      size_instagram: 'Instagram Post',
      size_project: 'Project Front Page',
      size_visiting: 'Visiting Card',
      size_status: 'WhatsApp / Reel Status',
      explore_categories: 'Explore Categories',
      cat_festivals: 'Festivals & Occasions',
      cat_festivals_short: 'Festivals',
      cat_festivals_desc: 'Wedding, Durga Puja, Diwali, Eid, Birthday',
      cat_business: 'Business',
      cat_business_desc: 'Shop Offers, Visiting Cards, Menus, Flyers',
      cat_social: 'Social Media',
      cat_social_desc: 'Instagram, YouTube, WhatsApp Status',
      cat_education: 'Education',
      cat_education_desc: 'Project Front Pages, Certificates, Notices',
      recent_my_designs: 'Recent / My Designs',
      open_editor: 'Open Editor →',
      featured_templates: 'Popular Indian Templates',
      export: 'Export',
      tab_templates: 'Templates',
      tab_text: 'Text',
      tab_elements: 'Elements',
      tab_photos: 'Photos',
      tab_brush: 'Brush',
      tab_you: 'You',
      search_templates: 'Search templates...',
      load_more: 'Load More',
      add_heading: '+ Add Heading',
      add_subheading: '+ Subheading',
      add_body: '+ Body Text',
      insert_brand_footer: '1-Tap Insert Shop Brand Footer',
      edit_selected_text: 'Selected Text',
      tap_text_placeholder: 'Tap text on canvas to edit...',
      font_family: 'Font (Bengali / Hindi / English)',
      font_size: 'Size',
      curved_text: 'Curved / Arc Text',
      curve_bend: 'Bend',
      text_style_presets: 'Text Style Presets',
      preset_gold: '✨ Gold Foil Glow',
      preset_3d: '🧊 3D Extruded',
      preset_neon: '⚡ Neon Outline',
      preset_ribbon: '🎀 Clean Ribbon',
      preset_normal: 'Reset Normal',
      text_color: 'Text Color',
      custom_color: 'Custom Color',
      el_indian: '🪔 Indian',
      el_qr: '📱 QR Code',
      el_icons: '⭐ Icons',
      el_shapes: '⬜ Shapes',
      primary_color: 'Primary',
      accent_color: 'Accent',
      sticker_recolor_hint: 'Tap any border/sticker to add. Change colors to recolor selected sticker!',
      qr_type: 'QR Code Purpose',
      qr_maps: 'Wedding Venue (Google Maps Link)',
      qr_whatsapp: 'WhatsApp Chat (wa.me)',
      qr_upi: 'UPI Payment (upi://pay)',
      qr_web: 'Website / Phone Link',
      qr_fg: 'QR Color',
      qr_bg: 'Background',
      insert_qr: 'Insert QR on Canvas',
      search_icons: 'Search icons (flower, shop, phone...)',
      search: 'Go',
      icon_color: 'Icon Color',
      basic_shapes: 'Basic Shapes',
      shape_rect: '▭ Rectangle',
      shape_circle: '⚪ Circle',
      shape_pill: '💊 Pill Badge',
      shape_line: '➖ Divider Line',
      shape_fill: 'Fill Color',
      canvas_bg: 'Canvas Background',
      bg_color: 'Background Color',
      upload_photo: 'Upload Photo from Device',
      photo_frames: 'Photo Frames (Select a photo first)',
      frame_none: '⬜ None',
      frame_circle: '⚪ Circle',
      frame_heart: '❤️ Heart',
      frame_arch: '🏛️ Arch',
      frame_rounded: '🔲 Rounded',
      bg_remover_title: '🪄 Magic Cutout (Remove Background)',
      bg_remover_desc: 'Removes plain/studio backgrounds locally in your browser. Zero API needed.',
      tolerance: 'Tolerance',
      remove_bg_btn: 'Remove Background',
      restore_photo: 'Restore Original',
      wikimedia_photos: 'Free Wikimedia Photos',
      search_photos: 'Search (Durga, Lotus, Taj Mahal...)',
      patch_brush_mode: 'Cover / Patch Brush Mode',
      patch_brush_desc: 'Paint over old text or unwanted spots on any template image.',
      brush_size: 'Size',
      brush_color: 'Patch Color',
      clear_brush: 'Clear Brush Strokes',
      brand_kit_title: '🏪 Shop / User Brand Kit',
      upload_shop_logo: 'Upload Shop Logo',
      shop_name_ph: 'Shop / Your Name',
      shop_phone_ph: 'Phone / WhatsApp Number',
      shop_address_ph: 'Shop Address / City',
      save_brand_kit: 'Save Brand Kit',
      insert_footer_short: 'Insert Footer',
      language_label: '🌐 App Language',
      my_designs: 'My Designs',
      share_community: 'Share Design to Community (With Credit)',
      admin_panel: 'Admin Panel',
      quick_guide_title: '⚡ Quick Start Guide',
      guide_1: 'Pick a template or blank size.',
      guide_2: 'Tap text/stickers to move, resize, curve or apply 3D Gold.',
      guide_3: 'Save your Shop Brand Kit for 1-tap poster footers.',
      guide_4: 'Tap Export for HD 2x PNG, PDF, or direct WhatsApp Share.',
      made_for_india: 'Complete Indian Design Studio',
      page: 'Page',
      brand_footer_btn: 'Brand Footer',
      export_design: 'Export & Share Design',
      share_whatsapp: 'Share to WhatsApp / Phone',
      share_whatsapp_hint: 'Uses native mobile share sheet, or downloads PNG + opens WhatsApp.',
      export_png_2x: 'Download HD 2x PNG',
      export_jpg_2x: 'Download HD 2x JPG',
      export_pdf: 'Download Multi-Page PDF',
      canvas_size_title: 'Canvas Size',
      apply: 'Apply',
      design_name_ph: 'Design name...',
      save_now: 'Save Current',
      community_note: 'Share your template free for Crafta users. Your creator name will be credited once approved by Admin.',
      submit_for_review: 'Submit with Credit',
      enter_admin_pin: 'Enter Admin PIN (default: 1234)',
      unlock: 'Unlock',
      pending_approvals: 'Pending Community Templates',
      bulk_uploader_title: '🚀 Bulk Multi-Image Firebase / Studio Uploader',
      bulk_uploader_desc: 'Upload multiple template images at once to Firebase or save directly to local Studio library.',
      select_bulk_images: 'Select Multiple Images',
      start_bulk_upload: 'Upload All to Templates'
    },
    bn: {
      create_short: 'তৈরি করুন',
      q_wedding: 'বিবাহ',
      q_menu: 'মেনু কার্ড',
      q_instagram: 'Instagram',
      q_facebook: 'Facebook',
      q_youtube: 'YouTube',
      q_business: 'ব্যবসা',
      q_frontpage: 'ফ্রন্ট পেজ',
      q_blank: 'খালি',
      view_all_editor: 'স্টুডিওতে খুলুন →',
      tab_background: 'ব্যাকগ্রাউন্ড',
      tab_layers: 'লেয়ার',
      layers_title: 'ক্যানভাস লেয়ার',
      layers_hint: 'সিলেক্ট, ওপরে/নিচে বা ডিলিট করতে লেয়ারে ট্যাপ করুন।',
      create_blank: 'নতুন ডিজাইন',
      hero_tag: 'সম্পূর্ণ ভারতীয় ডিজাইন স্টুডিও',
      hero_title: 'মিনিটেই তৈরি করুন পোস্টার, কার্ড ও বিজ্ঞাপন',
      hero_subtitle: 'উৎসব, ব্যবসার অফার, বিয়ের কার্ড, YouTube থাম্বনেইল ও স্কুল প্রজেক্ট — বাংলা, হিন্দি ও ইংরেজি ফন্টে।',
      create_blank_design: '+ নতুন খালি ডিজাইন',
      install_app: 'Crafta অ্যাপ ইনস্টল করুন',
      quick_sizes: 'দ্রুত সাইজ বেছে নিন',
      size_wedding: 'বিয়ের কার্ড',
      size_youtube: 'YouTube থাম্বনেইল',
      size_instagram: 'Instagram পোস্ট',
      size_project: 'প্রজেক্ট ফ্রন্ট পেজ',
      size_visiting: 'ভিজিটিং কার্ড',
      size_status: 'WhatsApp স্ট্যাটাস',
      explore_categories: 'ক্যাটাগরি দেখুন',
      cat_festivals: 'উৎসব ও অনুষ্ঠান',
      cat_festivals_short: 'উৎসব',
      cat_festivals_desc: 'বিবাহ, দুর্গাপূজা, দীপাবলি, ঈদ, জন্মদিন',
      cat_business: 'ব্যবসা',
      cat_business_desc: 'দোকানের অফার, ভিজিটিং কার্ড, মেনু',
      cat_social: 'সোশ্যাল মিডিয়া',
      cat_social_desc: 'Instagram, YouTube, WhatsApp স্ট্যাটাস',
      cat_education: 'শিক্ষা',
      cat_education_desc: 'প্রজেক্ট ফ্রন্ট পেজ, সার্টিফিকেট, নোটিশ',
      recent_my_designs: 'সাম্প্রতিক / আমার ডিজাইন',
      open_editor: 'এডিটর খুলুন →',
      featured_templates: 'জনপ্রিয় ভারতীয় টেমপ্লেট',
      export: 'এক্সপোর্ট',
      tab_templates: 'টেমপ্লেট',
      tab_text: 'টেক্সট',
      tab_elements: 'এলিমেন্ট',
      tab_photos: 'ছবি',
      tab_brush: 'ব্রাশ',
      tab_you: 'আপনি',
      search_templates: 'টেমপ্লেট খুঁজুন...',
      load_more: 'আরও দেখুন',
      add_heading: '+ বড় শিরোনাম যোগ করুন',
      add_subheading: '+ উপ-শিরোনাম',
      add_body: '+ সাধারণ লেখা',
      insert_brand_footer: '1-ট্যাপে দোকানের ব্র্যান্ড ফুটার বসান',
      edit_selected_text: 'নির্বাচিত লেখা',
      tap_text_placeholder: 'ক্যানভাসে লেখায় ট্যাপ করে এডিট করুন...',
      font_family: 'ফন্ট (বাংলা / হিন্দি / ইংরেজি)',
      font_size: 'সাইজ',
      curved_text: 'বাঁকানো / আর্ক টেক্সট',
      curve_bend: 'বাঁক',
      text_style_presets: 'টেক্সট স্টাইল প্রিসেট',
      preset_gold: '✨ গোল্ড ফয়েল গ্লো',
      preset_3d: '🧊 3D শ্যাডো',
      preset_neon: '⚡ নিয়ন আউটলাইন',
      preset_ribbon: '🎀 রিবন পিল',
      preset_normal: 'সাধারণ করুন',
      text_color: 'লেখার রঙ',
      custom_color: 'নিজের রঙ',
      el_indian: '🪔 ভারতীয়',
      el_qr: '📱 QR কোড',
      el_icons: '⭐ আইকন',
      el_shapes: '⬜ শেপ',
      primary_color: 'মূল রঙ',
      accent_color: 'দ্বিতীয় রঙ',
      sticker_recolor_hint: 'যেকোনো বর্ডার বা স্টিকারে ট্যাপ করুন। রঙ বদলে নির্বাচিত স্টিকার রিকালার করুন!',
      qr_type: 'QR কোডের ধরন',
      qr_maps: 'বিয়ের ঠিকানা (Google Maps)',
      qr_whatsapp: 'WhatsApp চ্যাট (wa.me)',
      qr_upi: 'UPI পেমেন্ট (upi://pay)',
      qr_web: 'ওয়েবসাইট / ফোন লিংক',
      qr_fg: 'QR রঙ',
      qr_bg: 'ব্যাকগ্রাউন্ড',
      insert_qr: 'ক্যানভাসে QR যোগ করুন',
      search_icons: 'আইকন খুঁজুন (flower, shop, phone...)',
      search: 'খুঁজুন',
      icon_color: 'আইকনের রঙ',
      basic_shapes: 'সাধারণ শেপ',
      shape_rect: '▭ আয়তক্ষেত্র',
      shape_circle: '⚪ বৃত্ত',
      shape_pill: '💊 পিল ব্যাজ',
      shape_line: '➖ বিভাজক রেখা',
      shape_fill: 'ভেতরের রঙ',
      canvas_bg: 'ক্যানভাস ব্যাকগ্রাউন্ড',
      bg_color: 'ব্যাকগ্রাউন্ড রঙ',
      upload_photo: 'ফোন থেকে ছবি আপলোড করুন',
      photo_frames: 'ফটো ফ্রেম (আগে ছবি সিলেক্ট করুন)',
      frame_none: '⬜ সাধারণ',
      frame_circle: '⚪ বৃত্ত',
      frame_heart: '❤️ হার্ট',
      frame_arch: '🏛️ খিলান',
      frame_rounded: '🔲 গোলাকার',
      bg_remover_title: '🪄 ম্যাজিক কাটআউট (ব্যাকগ্রাউন্ড মুছুন)',
      bg_remover_desc: 'ব্রাউজারেই সাধারণ ব্যাকগ্রাউন্ড মুছে ফেলুন। কোনো API লাগবে না।',
      tolerance: 'মাত্রা',
      remove_bg_btn: 'ব্যাকগ্রাউন্ড মুছুন',
      restore_photo: 'আগের ছবি ফেরান',
      wikimedia_photos: 'ফ্রি Wikimedia ছবি',
      search_photos: 'ছবি খুঁজুন (Durga, Lotus, Taj Mahal...)',
      patch_brush_mode: 'কভার / প্যাচ ব্রাশ মোড',
      patch_brush_desc: 'টেমপ্লেটের পুরনো লেখা বা দাগ ঢাকতে এর উপর ব্রাশ চালান।',
      brush_size: 'সাইজ',
      brush_color: 'প্যাচ রঙ',
      clear_brush: 'ব্রাশ মুছে ফেলুন',
      brand_kit_title: '🏪 দোকান / ইউজার ব্র্যান্ড কিট',
      upload_shop_logo: 'দোকানের লোগো দিন',
      shop_name_ph: 'দোকান / আপনার নাম',
      shop_phone_ph: 'ফোন / WhatsApp নম্বর',
      shop_address_ph: 'দোকানের ঠিকানা / শহর',
      save_brand_kit: 'ব্র্যান্ড কিট সেভ করুন',
      insert_footer_short: 'ফুটার বসান',
      language_label: '🌐 অ্যাপের ভাষা',
      my_designs: 'আমার ডিজাইনসমূহ',
      share_community: 'কমিউনিটিতে শেয়ার করুন (ক্রেডিট সহ)',
      admin_panel: 'অ্যাডমিন প্যানেল',
      quick_guide_title: '⚡ দ্রুত গাইড',
      guide_1: 'একটি টেমপ্লেট বা খালি সাইজ বেছে নিন।',
      guide_2: 'লেখা বা স্টিকারে ট্যাপ করে সরান, বাঁকান বা 3D গোল্ড দিন।',
      guide_3: 'দোকানের ব্র্যান্ড কিট সেভ করে 1-ট্যাপে ফুটার বসান।',
      guide_4: 'HD 2x PNG, PDF বা সরাসরি WhatsApp শেয়ারে এক্সপোর্ট করুন।',
      made_for_india: 'সম্পূর্ণ ভারতীয় ডিজাইন স্টুডিও',
      page: 'পেজ',
      brand_footer_btn: 'ব্র্যান্ড ফুটার',
      export_design: 'ডিজাইন এক্সপোর্ট ও শেয়ার',
      share_whatsapp: 'WhatsApp / ফোনে শেয়ার করুন',
      share_whatsapp_hint: 'মোবাইল শেয়ার শিট খোলে, অথবা PNG ডাউনলোড করে WhatsApp খোলে।',
      export_png_2x: 'HD 2x PNG ডাউনলোড',
      export_jpg_2x: 'HD 2x JPG ডাউনলোড',
      export_pdf: 'মাল্টি-পেজ PDF ডাউনলোড',
      canvas_size_title: 'ক্যানভাস সাইজ',
      apply: 'প্রয়োগ করুন',
      design_name_ph: 'ডিজাইনের নাম...',
      save_now: 'এখনই সেভ করুন',
      community_note: 'Crafta ব্যবহারকারীদের জন্য আপনার টেমপ্লেট শেয়ার করুন। অনুমোদনের পর আপনার নাম ক্রেডিট হিসেবে দেখাবে।',
      submit_for_review: 'ক্রেডিট সহ জমা দিন',
      enter_admin_pin: 'অ্যাডমিন পিন দিন (ডিফল্ট: 1234)',
      unlock: 'আনলক করুন',
      pending_approvals: 'অপেক্ষমাণ কমিউনিটি টেমপ্লেট',
      bulk_uploader_title: '🚀 বাল্ক মাল্টি-ইমেজ Firebase আপলোডার',
      bulk_uploader_desc: 'একসাথে অনেক টেমপ্লেট ছবি Firebase বা লোকাল স্টুডিওতে আপলোড করুন।',
      select_bulk_images: 'একাধিক ছবি বাছুন',
      start_bulk_upload: 'সব ছবি টেমপ্লেটে আপলোড করুন'
    },
    hi: {
      create_short: 'बनाएं',
      q_wedding: 'शादी',
      q_menu: 'मेनू कार्ड',
      q_instagram: 'Instagram',
      q_facebook: 'Facebook',
      q_youtube: 'YouTube',
      q_business: 'बिज़नेस',
      q_frontpage: 'फ्रंट पेज',
      q_blank: 'खाली',
      view_all_editor: 'स्टूडियो में खोलें →',
      tab_background: 'बैकग्राउंड',
      tab_layers: 'लेयर्स',
      layers_title: 'कैनवास लेयर्स',
      layers_hint: 'चुनने, क्रम बदलने या हटाने के लिए लेयर पर टैप करें।',
      create_blank: 'नया डिज़ाइन',
      hero_tag: 'संपूर्ण भारतीय डिज़ाइन स्टूडियो',
      hero_title: 'मिनटों में बनाएं पोस्टर, कार्ड और विज्ञापन',
      hero_subtitle: 'त्योहार, बिज़नेस ऑफर, शादी कार्ड, YouTube थंबनेल और स्कूल प्रोजेक्ट — हिंदी, बांग्ला और इंग्लिश फॉन्ट्स के साथ।',
      create_blank_design: '+ नया खाली डिज़ाइन बनाएं',
      install_app: 'Crafta ऐप इंस्टॉल करें',
      quick_sizes: 'त्वरित साइज़ चुनें',
      size_wedding: 'शादी का कार्ड',
      size_youtube: 'YouTube थंबनेल',
      size_instagram: 'Instagram पोस्ट',
      size_project: 'प्रोजेक्ट फ्रंट पेज',
      size_visiting: 'विजिटिंग कार्ड',
      size_status: 'WhatsApp स्टेटस',
      explore_categories: 'कैटेगरी देखें',
      cat_festivals: 'त्योहार और अवसर',
      cat_festivals_short: 'त्योहार',
      cat_festivals_desc: 'शादी, दुर्गा पूजा, दिवाली, ईद, जन्मदिन',
      cat_business: 'बिज़नेस',
      cat_business_desc: 'दुकान ऑफर, विजिटिंग कार्ड, मेनू',
      cat_social: 'सोशल मीडिया',
      cat_social_desc: 'Instagram, YouTube, WhatsApp स्टेटस',
      cat_education: 'शिक्षा',
      cat_education_desc: 'प्रोजेक्ट फ्रंट पेज, सर्टिफिकेट, नोटिस',
      recent_my_designs: 'हालिया / मेरे डिज़ाइन',
      open_editor: 'एडिटर खोलें →',
      featured_templates: 'लोकप्रिय भारतीय टेम्प्लेट्स',
      export: 'एक्सपोर्ट',
      tab_templates: 'टेम्प्लेट्स',
      tab_text: 'टेक्स्ट',
      tab_elements: 'एलिमेंट्स',
      tab_photos: 'फोटो',
      tab_brush: 'ब्रश',
      tab_you: 'प्रोफ़ाइल',
      search_templates: 'टेम्प्लेट खोजें...',
      load_more: 'और देखें',
      add_heading: '+ बड़ा शीर्षक जोड़ें',
      add_subheading: '+ उप-शीर्षक',
      add_body: '+ सामान्य टेक्स्ट',
      insert_brand_footer: '1-टैप शॉप ब्रांड फ़ुटर लगाएं',
      edit_selected_text: 'चयनित टेक्स्ट',
      tap_text_placeholder: 'एडिट करने के लिए कैनवास पर टेक्स्ट टैप करें...',
      font_family: 'फॉन्ट (हिंदी / बांग्ला / इंग्लिश)',
      font_size: 'साइज़',
      curved_text: 'कर्व्ड / आर्क टेक्स्ट',
      curve_bend: 'मोड़',
      text_style_presets: 'टेक्स्ट स्टाइल प्रीसेट',
      preset_gold: '✨ गोल्ड फॉयल ग्लो',
      preset_3d: '🧊 3D शैडो',
      preset_neon: '⚡ नियॉन आउटलाइन',
      preset_ribbon: '🎀 रिबन पिल',
      preset_normal: 'सामान्य करें',
      text_color: 'टेक्स्ट का रंग',
      custom_color: 'कस्टम रंग',
      el_indian: '🪔 भारतीय',
      el_qr: '📱 QR कोड',
      el_icons: '⭐ आइकन',
      el_shapes: '⬜ शेप्स',
      primary_color: 'मुख्य रंग',
      accent_color: 'दूसरा रंग',
      sticker_recolor_hint: 'कोई भी बॉर्डर या स्टिकर टैप करें। रंग बदलकर स्टिकर रीकलर करें!',
      qr_type: 'QR कोड का उपयोग',
      qr_maps: 'शादी स्थल (Google Maps लिंक)',
      qr_whatsapp: 'WhatsApp चैट (wa.me)',
      qr_upi: 'UPI पेमेंट (upi://pay)',
      qr_web: 'वेबसाइट / फोन लिंक',
      qr_fg: 'QR रंग',
      qr_bg: 'बैकग्राउंड',
      insert_qr: 'कैनवास पर QR जोड़ें',
      search_icons: 'आइकन खोजें (flower, shop, phone...)',
      search: 'खोजें',
      icon_color: 'आइकन रंग',
      basic_shapes: 'बेसिक शेप्स',
      shape_rect: '▭ आयत',
      shape_circle: '⚪ गोला',
      shape_pill: '💊 पिल बैज',
      shape_line: '➖ लाइन',
      shape_fill: 'रंग भरें',
      canvas_bg: 'कैनवास बैकग्राउंड',
      bg_color: 'बैकग्राउंड रंग',
      upload_photo: 'डिवाइस से फोटो अपलोड करें',
      photo_frames: 'फोटो फ्रेम (पहले फोटो चुनें)',
      frame_none: '⬜ सामान्य',
      frame_circle: '⚪ गोला',
      frame_heart: '❤️ दिल',
      frame_arch: '🏛️ मेहराब',
      frame_rounded: '🔲 गोल कोने',
      bg_remover_title: '🪄 मैजिक कटआउट (बैकग्राउंड हटाएं)',
      bg_remover_desc: 'ब्राउज़र में ही सादा बैकग्राउंड हटाएं। किसी API की ज़रूरत नहीं।',
      tolerance: 'सेंसिटिविटी',
      remove_bg_btn: 'बैकग्राउंड हटाएं',
      restore_photo: 'मूल फोटो वापस लाएं',
      wikimedia_photos: 'फ्री Wikimedia फोटो',
      search_photos: 'खोजें (Durga, Lotus, Taj Mahal...)',
      patch_brush_mode: 'कवर / पैच ब्रश मोड',
      patch_brush_desc: 'टेम्प्लेट पर पुराना टेक्स्ट या निशान ढकने के लिए ब्रश चलाएं।',
      brush_size: 'साइज़',
      brush_color: 'पैच रंग',
      clear_brush: 'ब्रश स्ट्रोक हटाएं',
      brand_kit_title: '🏪 दुकान / यूज़र ब्रांड किट',
      upload_shop_logo: 'दुकान का लोगो चुनें',
      shop_name_ph: 'दुकान / आपका नाम',
      shop_phone_ph: 'फोन / WhatsApp नंबर',
      shop_address_ph: 'दुकान का पता / शहर',
      save_brand_kit: 'ब्रांड किट सेव करें',
      insert_footer_short: 'फ़ुटर लगाएं',
      language_label: '🌐 ऐप की भाषा',
      my_designs: 'मेरे डिज़ाइन',
      share_community: 'कम्युनिटी में शेयर करें (क्रेडिट के साथ)',
      admin_panel: 'एडमिन पैनल',
      quick_guide_title: '⚡ त्वरित गाइड',
      guide_1: 'एक टेम्प्लेट या खाली साइज़ चुनें।',
      guide_2: 'टेक्स्ट/स्टिकर टैप कर घुमाएं, कर्व करें या 3D गोल्ड दें।',
      guide_3: 'शॉप ब्रांड किट सेव कर 1-टैप में फ़ुटर जोड़ें।',
      guide_4: 'HD 2x PNG, PDF या सीधे WhatsApp शेयर के लिए एक्सपोर्ट दबाएं।',
      made_for_india: 'संपूर्ण भारतीय डिज़ाइन स्टूडियो',
      page: 'पेज',
      brand_footer_btn: 'ब्रांड फ़ुटर',
      export_design: 'एक्सपोर्ट और शेयर करें',
      share_whatsapp: 'WhatsApp / फोन पर शेयर करें',
      share_whatsapp_hint: 'मोबाइल शेयर शीट खोलता है, या PNG डाउनलोड कर WhatsApp खोलता है।',
      export_png_2x: 'HD 2x PNG डाउनलोड',
      export_jpg_2x: 'HD 2x JPG डाउनलोड',
      export_pdf: 'मल्टी-पेज PDF डाउनलोड',
      canvas_size_title: 'कैनवास साइज़',
      apply: 'लागू करें',
      design_name_ph: 'डिज़ाइन का नाम...',
      save_now: 'अभी सेव करें',
      community_note: 'Crafta यूज़र्स के लिए अपना टेम्प्लेट फ्री शेयर करें। एडमिन अप्रूवल के बाद आपका नाम क्रेडिट में दिखेगा।',
      submit_for_review: 'क्रेडिट के साथ भेजें',
      enter_admin_pin: 'एडमिन पिन दर्ज करें (डिफ़ॉल्ट: 1234)',
      unlock: 'अनलॉक करें',
      pending_approvals: 'लंबित कम्युनिटी टेम्प्लेट्स',
      bulk_uploader_title: '🚀 बल्क मल्टी-इमेज Firebase अपलोडर',
      bulk_uploader_desc: 'एक साथ कई टेम्प्लेट फोटो Firebase या लोकल स्टूडियो में अपलोड करें।',
      select_bulk_images: 'एक से अधिक फोटो चुनें',
      start_bulk_upload: 'सभी टेम्प्लेट्स में अपलोड करें'
    }
  };

  // =========================================================================
  // 2. CATEGORIES, STRICT SUB-FOLDERS, COLOR SWATCHES & INDIAN SVG STICKERS
  // =========================================================================
  const SUBFOLDERS = {
    festivals: ['All', 'Wedding', 'Durga Puja', 'Diwali', 'Holi', 'Eid', 'Birthday', 'Saraswati Puja'],
    business: ['All', 'Shop Offer', 'Visiting Card', 'Grand Opening', 'Menu & Price', 'Invoice'],
    social: ['All', 'Instagram Post', 'YouTube Thumbnail', 'WhatsApp Status', 'Facebook Cover'],
    education: ['All', 'Project Front Page', 'Certificate', 'Coaching Ad', 'School Notice']
  };

  const SWATCHES = [
    '#0f766e', '#d97706', '#b91c1c', '#f59e0b', '#7c2d12', '#1e3a8a', '#7c3aed',
    '#be185d', '#15803d', '#0f172a', '#ffffff', '#fffbeb', '#fef2f2', '#f0fdfa'
  ];

  // Crisp, recolorable Indian Borders & Festive Stickers (v4)
  const INDIAN_STICKERS = [
    {
      id: 'royal_corner',
      name: 'Royal Gold Corner Frame',
      w: 960, h: 960,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
        <rect x="14" y="14" width="372" height="372" fill="none" stroke="{{PRIMARY}}" stroke-width="6"/>
        <rect x="26" y="26" width="348" height="348" fill="none" stroke="{{ACCENT}}" stroke-width="2" stroke-dasharray="8 5"/>
        <path d="M14 70 Q14 14 70 14 M330 14 Q386 14 386 70 M14 330 Q14 386 70 386 M330 386 Q386 386 386 330" fill="none" stroke="{{PRIMARY}}" stroke-width="10"/>
        <circle cx="32" cy="32" r="8" fill="{{ACCENT}}"/><circle cx="368" cy="32" r="8" fill="{{ACCENT}}"/>
        <circle cx="32" cy="368" r="8" fill="{{ACCENT}}"/><circle cx="368" cy="368" r="8" fill="{{ACCENT}}"/>
      </svg>`
    },
    {
      id: 'alpona_border',
      name: 'Bengali Alpona Border',
      w: 900, h: 160,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 90">
        <line x1="10" y1="14" x2="490" y2="14" stroke="{{PRIMARY}}" stroke-width="3"/>
        <line x1="10" y1="76" x2="490" y2="76" stroke="{{PRIMARY}}" stroke-width="3"/>
        <g fill="none" stroke="{{PRIMARY}}" stroke-width="3">
          <path d="M20 45 Q45 15 70 45 Q95 75 120 45 Q145 15 170 45 Q195 75 220 45 Q245 15 270 45 Q295 75 320 45 Q345 15 370 45 Q395 75 420 45 Q445 15 470 45"/>
        </g>
        <g fill="{{ACCENT}}">
          <circle cx="45" cy="45" r="7"/><circle cx="95" cy="45" r="7"/><circle cx="145" cy="45" r="7"/>
          <circle cx="195" cy="45" r="7"/><circle cx="245" cy="45" r="7"/><circle cx="295" cy="45" r="7"/>
          <circle cx="345" cy="45" r="7"/><circle cx="395" cy="45" r="7"/><circle cx="445" cy="45" r="7"/>
        </g>
      </svg>`
    },
    {
      id: 'marigold_garland',
      name: 'Marigold Garland',
      w: 880, h: 210,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 130">
        <path d="M10 15 Q130 95 250 25 Q370 95 490 15" fill="none" stroke="#15803d" stroke-width="6"/>
        <g fill="{{PRIMARY}}" stroke="{{ACCENT}}" stroke-width="2">
          <circle cx="40" cy="36" r="14"/><circle cx="80" cy="56" r="15"/><circle cx="125" cy="64" r="16"/>
          <circle cx="170" cy="56" r="15"/><circle cx="212" cy="40" r="14"/><circle cx="250" cy="26" r="16"/>
          <circle cx="288" cy="40" r="14"/><circle cx="330" cy="56" r="15"/><circle cx="375" cy="64" r="16"/>
          <circle cx="420" cy="56" r="15"/><circle cx="460" cy="36" r="14"/>
        </g>
        <polygon points="125,82 117,108 133,108" fill="{{ACCENT}}"/>
        <polygon points="375,82 367,108 383,108" fill="{{ACCENT}}"/>
      </svg>`
    },
    {
      id: 'diya_lamp',
      name: 'Diya / Lamp',
      w: 240, h: 220,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 160">
        <path d="M90 14 C110 46 112 72 90 88 C68 72 70 46 90 14 Z" fill="#facc15"/>
        <path d="M90 36 C100 54 100 70 90 82 C80 70 80 54 90 36 Z" fill="{{PRIMARY}}"/>
        <path d="M22 92 Q90 152 158 92 Q124 106 90 106 Q56 106 22 92 Z" fill="{{ACCENT}}"/>
        <ellipse cx="90" cy="92" rx="68" ry="12" fill="{{PRIMARY}}"/>
        <circle cx="62" cy="116" r="4" fill="#fde68a"/><circle cx="90" cy="122" r="5" fill="#fde68a"/><circle cx="118" cy="116" r="4" fill="#fde68a"/>
      </svg>`
    },
    {
      id: 'lotus',
      name: 'Sacred Lotus',
      w: 260, h: 200,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150">
        <path d="M100 20 C122 54 122 96 100 120 C78 96 78 54 100 20 Z" fill="{{ACCENT}}"/>
        <path d="M100 120 C68 104 48 70 56 38 C82 54 96 86 100 120 Z" fill="{{PRIMARY}}" opacity="0.9"/>
        <path d="M100 120 C132 104 152 70 144 38 C118 54 104 86 100 120 Z" fill="{{PRIMARY}}" opacity="0.9"/>
        <path d="M100 122 C54 120 26 98 24 72 C56 76 82 96 100 122 Z" fill="{{ACCENT}}" opacity="0.8"/>
        <path d="M100 122 C146 120 174 98 176 72 C144 76 118 96 100 122 Z" fill="{{ACCENT}}" opacity="0.8"/>
        <path d="M36 128 Q100 142 164 128" fill="none" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'shankha_pola',
      name: 'Shankha-Pola',
      w: 260, h: 200,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 150">
        <circle cx="78" cy="76" r="42" fill="none" stroke="#ffffff" stroke-width="14"/>
        <circle cx="78" cy="76" r="42" fill="none" stroke="{{PRIMARY}}" stroke-width="3" stroke-dasharray="6 4"/>
        <circle cx="124" cy="76" r="42" fill="none" stroke="{{ACCENT}}" stroke-width="14"/>
        <circle cx="124" cy="76" r="42" fill="none" stroke="{{PRIMARY}}" stroke-width="2"/>
      </svg>`
    },
    {
      id: 'topor_shehnai',
      name: 'Topor-Shehnai',
      w: 260, h: 220,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 170">
        <path d="M100 14 L132 104 Q100 118 68 104 Z" fill="#fffdf7" stroke="{{PRIMARY}}" stroke-width="5"/>
        <ellipse cx="100" cy="108" rx="46" ry="12" fill="{{PRIMARY}}"/>
        <circle cx="100" cy="14" r="8" fill="{{ACCENT}}"/>
        <path d="M26 146 L94 128 L98 136 L34 156 Z" fill="{{ACCENT}}"/>
        <path d="M174 146 L106 128 L102 136 L166 156 Z" fill="{{ACCENT}}"/>
      </svg>`
    },
    {
      id: 'peacock_feather',
      name: 'Peacock Feather',
      w: 220, h: 280,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 220">
        <path d="M80 18 C126 30 140 94 80 156 C20 94 34 30 80 18 Z" fill="#0f766e"/>
        <ellipse cx="80" cy="76" rx="32" ry="42" fill="{{PRIMARY}}"/>
        <ellipse cx="80" cy="80" rx="20" ry="26" fill="#1d4ed8"/>
        <circle cx="80" cy="84" r="10" fill="{{ACCENT}}"/>
        <path d="M80 120 Q84 170 76 212" fill="none" stroke="{{PRIMARY}}" stroke-width="6" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'badge_50off',
      name: '50% OFF Badge',
      w: 240, h: 240,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
        <polygon points="90,8 110,28 138,22 146,49 172,62 162,90 172,118 146,131 138,158 110,152 90,172 70,152 42,158 34,131 8,118 18,90 8,62 34,49 42,22 70,28" fill="{{ACCENT}}" stroke="{{PRIMARY}}" stroke-width="5"/>
        <text x="90" y="88" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="38" fill="#ffffff">50%</text>
        <text x="90" y="122" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="24" fill="#fde68a">OFF</text>
      </svg>`
    },
    {
      id: 'badge_new',
      name: 'NEW Badge',
      w: 220, h: 120,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 100">
        <rect x="8" y="14" width="184" height="72" rx="36" fill="{{PRIMARY}}" stroke="{{ACCENT}}" stroke-width="5"/>
        <text x="100" y="62" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="34" fill="#ffffff">NEW!</text>
      </svg>`
    },
    {
      id: 'badge_bestseller',
      name: 'BEST SELLER Badge',
      w: 260, h: 120,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 100">
        <path d="M12 16 H228 L214 50 L228 84 H12 L26 50 Z" fill="{{ACCENT}}" stroke="{{PRIMARY}}" stroke-width="4"/>
        <text x="120" y="59" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="22" fill="#fde68a">★ BEST SELLER ★</text>
      </svg>`
    },
    {
      id: 'badge_grand_opening',
      name: 'GRAND OPENING',
      w: 320, h: 120,
      svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 100">
        <rect x="10" y="14" width="260" height="72" rx="14" fill="{{PRIMARY}}" stroke="{{ACCENT}}" stroke-width="5"/>
        <text x="140" y="47" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="20" fill="#fde68a">GRAND</text>
        <text x="140" y="73" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="800" font-size="22" fill="#ffffff">OPENING</text>
      </svg>`
    }
  ];

  // =========================================================================
  // 3. BUILT-IN STARTER TEMPLATES (All 4 Categories & Strict Sub-Folders)
  // =========================================================================
  function makeStarterTemplates() {
    return [
      {
        id: 'tpl_wed_bn', title: 'শুভ বিবাহ Royal Card', cat: 'festivals', sub: 'Wedding',
        w: 1080, h: 1520, bg: '#5c0a16', accent: '#d97706', creator: 'Crafta Studio',
        elements: [
          { type: 'sticker', stickerId: 'royal_corner', x: 540, y: 760, w: 980, h: 1400, primary: '#f59e0b', accent: '#fde68a' },
          { type: 'sticker', stickerId: 'topor_shehnai', x: 540, y: 240, w: 220, h: 190, primary: '#f59e0b', accent: '#fde68a' },
          { type: 'text', text: 'শুভ বিবাহ', x: 540, y: 470, fontSize: 106, font: 'Galada', color: '#fde68a', preset: 'gold', curved: true, curveBend: 35, bold: true },
          { type: 'text', text: 'অনির্বান  ❤️  সোহিনী', x: 540, y: 720, fontSize: 64, font: 'Hind Siliguri', color: '#ffffff', bold: true },
          { type: 'text', text: 'তারিখ: 25 নভেম্বর 2026 | সন্ধ্যা 7:00 টা', x: 540, y: 920, fontSize: 38, font: 'Hind Siliguri', color: '#fde68a' },
          { type: 'text', text: 'স্থান: রয়্যাল ব্যাঙ্কুয়েট হল, কলকাতা', x: 540, y: 1000, fontSize: 34, font: 'Hind Siliguri', color: '#fef3c7' }
        ]
      },
      {
        id: 'tpl_durga', title: 'শারদীয়া শুভেচ্ছা Durga Puja', cat: 'festivals', sub: 'Durga Puja',
        w: 1080, h: 1080, bg: '#7f1d1d', accent: '#f59e0b', creator: 'Crafta Studio',
        elements: [
          { type: 'sticker', stickerId: 'royal_corner', x: 540, y: 540, w: 980, h: 980, primary: '#f59e0b', accent: '#fef3c7' },
          { type: 'sticker', stickerId: 'lotus', x: 540, y: 260, w: 240, h: 180, primary: '#f59e0b', accent: '#fb7185' },
          { type: 'text', text: 'শুভ শারদীয়া', x: 540, y: 510, fontSize: 96, font: 'Galada', color: '#fde68a', preset: 'gold', curved: true, curveBend: 28 },
          { type: 'text', text: 'মা দুর্গার আশীর্বাদে আপনার জীবন আনন্দে ভরে উঠুক', x: 540, y: 690, fontSize: 34, font: 'Hind Siliguri', color: '#ffffff' }
        ]
      },
      {
        id: 'tpl_diwali', title: 'शुभ दीपावली Diwali Glow', cat: 'festivals', sub: 'Diwali',
        w: 1080, h: 1080, bg: '#1e1b4b', accent: '#f59e0b', creator: 'Crafta Studio',
        elements: [
          { type: 'sticker', stickerId: 'marigold_garland', x: 540, y: 120, w: 960, h: 200, primary: '#f59e0b', accent: '#ef4444' },
          { type: 'sticker', stickerId: 'diya_lamp', x: 540, y: 360, w: 230, h: 210, primary: '#f59e0b', accent: '#b91c1c' },
          { type: 'text', text: 'शुभ दीपावली', x: 540, y: 620, fontSize: 96, font: 'Rozha One', color: '#fde68a', preset: 'gold' },
          { type: 'text', text: 'रोशनी और खुशियों के त्योहार की हार्दिक शुभकामनाएं!', x: 540, y: 760, fontSize: 34, font: 'Noto Sans Devanagari', color: '#e2e8f0' }
        ]
      },
      {
        id: 'tpl_eid', title: 'Eid Mubarak Royal Teal', cat: 'festivals', sub: 'Eid',
        w: 1080, h: 1080, bg: '#0f766e', accent: '#fde68a', creator: 'Crafta Studio',
        elements: [
          { type: 'sticker', stickerId: 'royal_corner', x: 540, y: 540, w: 980, h: 980, primary: '#fde68a', accent: '#ffffff' },
          { type: 'text', text: 'Eid Mubarak', x: 540, y: 470, fontSize: 104, font: 'Playfair Display', color: '#fde68a', preset: 'gold', bold: true },
          { type: 'text', text: 'May peace, joy and prosperity bless your home.', x: 540, y: 620, fontSize: 34, font: 'Poppins', color: '#f0fdfa' }
        ]
      },
      {
        id: 'tpl_holi', title: 'Happy Holi Colors', cat: 'festivals', sub: 'Holi',
        w: 1080, h: 1080, bg: '#fdf2f8', accent: '#db2777', creator: 'Crafta Studio',
        elements: [
          { type: 'shape', shape: 'circle', x: 220, y: 240, w: 280, h: 280, color: '#f472b6', opacity: 0.45 },
          { type: 'shape', shape: 'circle', x: 860, y: 300, w: 300, h: 300, color: '#facc15', opacity: 0.45 },
          { type: 'shape', shape: 'circle', x: 540, y: 820, w: 340, h: 340, color: '#2dd4bf', opacity: 0.35 },
          { type: 'text', text: 'Happy Holi!', x: 540, y: 500, fontSize: 108, font: 'Pacifico', color: '#be185d', preset: 'extrude3d' },
          { type: 'text', text: 'রঙের উৎসবের শুভেচ্ছা | रंगों के त्योहार की बधाई', x: 540, y: 660, fontSize: 32, font: 'Hind Siliguri', color: '#0f172a', bold: true }
        ]
      },
      {
        id: 'tpl_bday', title: 'Happy Birthday Celebration', cat: 'festivals', sub: 'Birthday',
        w: 1080, h: 1080, bg: '#fffbeb', accent: '#d97706', creator: 'Crafta Studio',
        elements: [
          { type: 'sticker', stickerId: 'royal_corner', x: 540, y: 540, w: 960, h: 960, primary: '#d97706', accent: '#0f766e' },
          { type: 'text', text: 'Happy Birthday!', x: 540, y: 440, fontSize: 92, font: 'Dancing Script', color: '#0f766e', bold: true, curved: true, curveBend: 25 },
          { type: 'text', text: 'Wishing you a wonderful year ahead 🎉', x: 540, y: 620, fontSize: 36, font: 'Poppins', color: '#92400e' }
        ]
      },
      {
        id: 'tpl_saraswati', title: 'শুভ সরস্বতী পূজা', cat: 'festivals', sub: 'Saraswati Puja',
        w: 1080, h: 1080, bg: '#fef9c3', accent: '#ca8a04', creator: 'Crafta Studio',
        elements: [
          { type: 'sticker', stickerId: 'alpona_border', x: 540, y: 120, w: 920, h: 140, primary: '#b45309', accent: '#dc2626' },
          { type: 'sticker', stickerId: 'lotus', x: 540, y: 360, w: 250, h: 190, primary: '#f59e0b', accent: '#ec4899' },
          { type: 'text', text: 'শুভ বসন্ত পঞ্চমী', x: 540, y: 620, fontSize: 82, font: 'Galada', color: '#92400e', bold: true },
          { type: 'text', text: 'বিদ্যা ও জ্ঞানের আলোয় আলোকিত হোক জীবন', x: 540, y: 740, fontSize: 34, font: 'Hind Siliguri', color: '#78350f' }
        ]
      },
      {
        id: 'tpl_shop_offer', title: 'Mega 50% OFF Shop Sale', cat: 'business', sub: 'Shop Offer',
        w: 1080, h: 1080, bg: '#0f766e', accent: '#f59e0b', creator: 'Crafta Studio',
        elements: [
          { type: 'sticker', stickerId: 'badge_50off', x: 840, y: 220, w: 260, h: 260, primary: '#fde68a', accent: '#dc2626' },
          { type: 'text', text: 'FESTIVE MEGA SALE', x: 460, y: 340, fontSize: 78, font: 'Montserrat', color: '#ffffff', preset: 'extrude3d', bold: true },
          { type: 'text', text: 'Sarees • Kurtis • Jewellery', x: 540, y: 520, fontSize: 44, font: 'Poppins', color: '#fde68a', preset: 'ribbon' },
          { type: 'text', text: 'Limited Time Offer — Visit Our Store Today!', x: 540, y: 690, fontSize: 34, font: 'Poppins', color: '#f0fdfa' }
        ]
      },
      {
        id: 'tpl_visiting', title: 'Modern Visiting Card', cat: 'business', sub: 'Visiting Card',
        w: 1050, h: 600, bg: '#0f172a', accent: '#d97706', creator: 'Crafta Studio',
        elements: [
          { type: 'shape', shape: 'rect', x: 180, y: 300, w: 360, h: 600, color: '#0f766e' },
          { type: 'text', text: 'ROYAL SILK HOUSE', x: 680, y: 210, fontSize: 48, font: 'Playfair Display', color: '#fde68a', bold: true },
          { type: 'text', text: 'Wholesale & Retail Saree Boutique', x: 680, y: 280, fontSize: 26, font: 'Poppins', color: '#cbd5e1' },
          { type: 'text', text: '📞 +91 98765 43210  |  📍 Kolkata', x: 680, y: 410, fontSize: 26, font: 'Poppins', color: '#ffffff' }
        ]
      },
      {
        id: 'tpl_grand_open', title: 'Grand Opening Flyer', cat: 'business', sub: 'Grand Opening',
        w: 1080, h: 1350, bg: '#fffbeb', accent: '#b91c1c', creator: 'Crafta Studio',
        elements: [
          { type: 'sticker', stickerId: 'marigold_garland', x: 540, y: 120, w: 960, h: 200, primary: '#f59e0b', accent: '#b91c1c' },
          { type: 'sticker', stickerId: 'badge_grand_opening', x: 540, y: 380, w: 460, h: 170, primary: '#0f766e', accent: '#d97706' },
          { type: 'text', text: 'SHARMA SWEETS & BAKERY', x: 540, y: 630, fontSize: 64, font: 'Montserrat', color: '#991b1b', bold: true },
          { type: 'text', text: 'Free Tasting & 20% Inaugural Discount!', x: 540, y: 760, fontSize: 38, font: 'Poppins', color: '#0f766e', bold: true }
        ]
      },
      {
        id: 'tpl_menu', title: 'Cafe & Biryani Menu Card', cat: 'business', sub: 'Menu & Price',
        w: 1080, h: 1520, bg: '#1c1917', accent: '#f59e0b', creator: 'Crafta Studio',
        elements: [
          { type: 'sticker', stickerId: 'royal_corner', x: 540, y: 760, w: 980, h: 1400, primary: '#d97706', accent: '#fde68a' },
          { type: 'text', text: 'SPECIAL MENU', x: 540, y: 240, fontSize: 82, font: 'Playfair Display', color: '#fde68a', preset: 'gold', bold: true },
          { type: 'text', text: 'Kolkata Chicken Biryani ........ ₹180', x: 540, y: 480, fontSize: 38, font: 'Poppins', color: '#ffffff' },
          { type: 'text', text: 'Mutton Dum Biryani ............. ₹260', x: 540, y: 580, fontSize: 38, font: 'Poppins', color: '#ffffff' },
          { type: 'text', text: 'Paneer Butter Masala ........... ₹190', x: 540, y: 680, fontSize: 38, font: 'Poppins', color: '#ffffff' },
          { type: 'text', text: 'Masala Chai & Kulhad ........... ₹30', x: 540, y: 780, fontSize: 38, font: 'Poppins', color: '#fde68a' }
        ]
      },
      {
        id: 'tpl_yt_thumb', title: 'Viral YouTube Thumbnail', cat: 'social', sub: 'YouTube Thumbnail',
        w: 1280, h: 720, bg: '#0f172a', accent: '#facc15', creator: 'Crafta Studio',
        elements: [
          { type: 'shape', shape: 'rect', x: 340, y: 360, w: 680, h: 720, color: '#0f766e' },
          { type: 'sticker', stickerId: 'badge_new', x: 240, y: 140, w: 220, h: 110, primary: '#dc2626', accent: '#fde68a' },
          { type: 'text', text: '5 MIN DESIGN', x: 640, y: 320, fontSize: 108, font: 'Montserrat', color: '#facc15', preset: 'extrude3d', bold: true },
          { type: 'text', text: 'FREE IN MOBILE!', x: 640, y: 490, fontSize: 72, font: 'Montserrat', color: '#ffffff', preset: 'ribbon', bold: true }
        ]
      },
      {
        id: 'tpl_ig_quote', title: 'Instagram Quote Post', cat: 'social', sub: 'Instagram Post',
        w: 1080, h: 1080, bg: '#f0fdfa', accent: '#0f766e', creator: 'Crafta Studio',
        elements: [
          { type: 'sticker', stickerId: 'peacock_feather', x: 540, y: 250, w: 180, h: 230, primary: '#d97706', accent: '#0f766e' },
          { type: 'text', text: 'Dream Big, Start Today.', x: 540, y: 570, fontSize: 74, font: 'Playfair Display', color: '#0f766e', bold: true },
          { type: 'text', text: '@crafta.studio', x: 540, y: 720, fontSize: 34, font: 'Poppins', color: '#d97706', bold: true }
        ]
      },
      {
        id: 'tpl_wa_status', title: 'WhatsApp Offer Status', cat: 'social', sub: 'WhatsApp Status',
        w: 1080, h: 1920, bg: '#115e59', accent: '#f59e0b', creator: 'Crafta Studio',
        elements: [
          { type: 'sticker', stickerId: 'badge_bestseller', x: 540, y: 420, w: 420, h: 180, primary: '#fde68a', accent: '#b91c1c' },
          { type: 'text', text: 'ORDER NOW ON WHATSAPP', x: 540, y: 860, fontSize: 68, font: 'Montserrat', color: '#ffffff', bold: true },
          { type: 'text', text: 'Fast Home Delivery Available 🚚', x: 540, y: 1020, fontSize: 42, font: 'Poppins', color: '#fde68a' }
        ]
      },
      {
        id: 'tpl_proj_front', title: 'School Project Front Page', cat: 'education', sub: 'Project Front Page',
        w: 1240, h: 1754, bg: '#ffffff', accent: '#0f766e', creator: 'Crafta Studio',
        elements: [
          { type: 'sticker', stickerId: 'royal_corner', x: 620, y: 877, w: 1120, h: 1620, primary: '#0f766e', accent: '#d97706' },
          { type: 'text', text: 'PROJECT REPORT', x: 620, y: 310, fontSize: 82, font: 'Playfair Display', color: '#0f766e', bold: true, curved: true, curveBend: 22 },
          { type: 'text', text: 'Subject: Environmental Science', x: 620, y: 560, fontSize: 46, font: 'Poppins', color: '#d97706', bold: true },
          { type: 'text', text: 'Submitted By: Student Name', x: 620, y: 920, fontSize: 40, font: 'Poppins', color: '#0f172a' },
          { type: 'text', text: 'Class: XII  |  Roll No: 12', x: 620, y: 1010, fontSize: 38, font: 'Poppins', color: '#334155' },
          { type: 'text', text: 'School / College Name, 2026', x: 620, y: 1320, fontSize: 38, font: 'Poppins', color: '#0f766e', bold: true }
        ]
      },
      {
        id: 'tpl_certificate', title: 'Certificate of Achievement', cat: 'education', sub: 'Certificate',
        w: 1400, h: 1000, bg: '#fffdf7', accent: '#b45309', creator: 'Crafta Studio',
        elements: [
          { type: 'sticker', stickerId: 'royal_corner', x: 700, y: 500, w: 1300, h: 900, primary: '#b45309', accent: '#0f766e' },
          { type: 'text', text: 'CERTIFICATE', x: 700, y: 240, fontSize: 86, font: 'Playfair Display', color: '#0f766e', bold: true },
          { type: 'text', text: 'OF ACHIEVEMENT', x: 700, y: 330, fontSize: 38, font: 'Montserrat', color: '#b45309', bold: true },
          { type: 'text', text: 'Proudly Presented To', x: 700, y: 450, fontSize: 32, font: 'Poppins', color: '#475569' },
          { type: 'text', text: 'Aarav Chatterjee', x: 700, y: 560, fontSize: 76, font: 'Dancing Script', color: '#0f172a', bold: true },
          { type: 'text', text: 'For outstanding performance in 2026', x: 700, y: 690, fontSize: 30, font: 'Poppins', color: '#475569' }
        ]
      },
      {
        id: 'tpl_coaching', title: 'Coaching Admission Open', cat: 'education', sub: 'Coaching Ad',
        w: 1080, h: 1080, bg: '#1e3a8a', accent: '#facc15', creator: 'Crafta Studio',
        elements: [
          { type: 'sticker', stickerId: 'badge_new', x: 860, y: 180, w: 220, h: 110, primary: '#f59e0b', accent: '#ffffff' },
          { type: 'text', text: 'ADMISSION OPEN 2026', x: 540, y: 330, fontSize: 70, font: 'Montserrat', color: '#facc15', preset: 'extrude3d', bold: true },
          { type: 'text', text: 'Class 9 – 12 | NEET • JEE • Madhyamik', x: 540, y: 510, fontSize: 40, font: 'Poppins', color: '#ffffff', preset: 'ribbon' },
          { type: 'text', text: 'Experienced Teachers • Weekly Mock Tests', x: 540, y: 680, fontSize: 34, font: 'Poppins', color: '#dbeafe' }
        ]
      }
    ];
  }

  // =========================================================================
  // 4. APPLICATION STATE & STORAGE
  // =========================================================================
  const STORAGE_KEYS = {
    LANG: 'crafta_v4_lang',
    BRAND_KIT: 'crafta_v4_brand_kit',
    MY_DESIGNS: 'crafta_v4_my_designs',
    CUSTOM_TEMPLATES: 'crafta_v4_custom_templates',
    PENDING_TEMPLATES: 'crafta_v4_pending_templates'
  };

  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.LANG) || 'en',
    canvasW: 1080,
    canvasH: 1080,
    zoom: 1,
    pages: [],
    currentPageIndex: 0,
    selectedId: null,
    history: [],
    historyIndex: -1,
    brushMode: false,
    brushSize: 24,
    brushColor: '#ffffff',
    activeCat: 'festivals',
    homeActiveCat: 'festivals',
    activeSub: 'All',
    tplPageCount: 1,
    tplPageSize: 8,
    templates: [],
    deferredInstallPrompt: null,
    adminUnlocked: false
  };

  const imageCache = new Map();
  let dragState = null;
  let brushDrawing = null;

  // =========================================================================
  // 5. DOM REFERENCES
  // =========================================================================
  const $ = (id) => document.getElementById(id);
  const canvas = $('designCanvas');
  const ctx = canvas.getContext('2d');

  // =========================================================================
  // 6. PURE-JS QR CODE GENERATOR (Standards-Compliant Version 1-6, Byte Mode)
  // =========================================================================
  const SimpleQR = (function () {
    // Compact GF(256) Reed-Solomon & QR Version 2/4/6 Matrix Builder
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];

    function gfMul(a, b) {
      return a && b ? EXP[LOG[a] + LOG[b]] : 0;
    }

    function rsGenPoly(ecLen) {
      let poly = [1];
      for (let i = 0; i < ecLen; i++) {
        const next = new Array(poly.length + 1).fill(0);
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], EXP[i]);
        }
        poly = next;
      }
      return poly;
    }

    function rsEncode(data, ecLen) {
      const gen = rsGenPoly(ecLen);
      const res = new Uint8Array(ecLen);
      for (let i = 0; i < data.length; i++) {
        const factor = data[i] ^ res[0];
        res.copyWithin(0, 1);
        res[ecLen - 1] = 0;
        for (let j = 0; j < ecLen; j++) {
          res[j] ^= gfMul(gen[j + 1], factor);
        }
      }
      return res;
    }

    // Version table (ECC Level L): [version, size, totalCodewords, ecPerBlock, alignPos]
    const VERSIONS = [
      { v: 1, size: 21, dataCW: 19, ecCW: 7, align: [] },
      { v: 2, size: 25, dataCW: 34, ecCW: 10, align: [18] },
      { v: 3, size: 29, dataCW: 55, ecCW: 15, align: [22] },
      { v: 4, size: 33, dataCW: 80, ecCW: 20, align: [26] },
      { v: 5, size: 37, dataCW: 108, ecCW: 26, align: [30] }
    ];

    function encode(text) {
      const bytes = new TextEncoder().encode(text || 'https://crafta.app');
      let ver = VERSIONS[VERSIONS.length - 1];
      for (const v of VERSIONS) {
        if (bytes.length + 2 <= v.dataCW) { ver = v; break; }
      }
      const maxLen = ver.dataCW - 2;
      const payload = bytes.slice(0, maxLen);

      // Build bit stream: 0100 (byte mode) + 8-bit length + bytes + terminator
      const bits = [];
      const pushBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
      };
      pushBits(0b0100, 4);
      pushBits(payload.length, 8);
      for (let i = 0; i < payload.length; i++) pushBits(payload[i], 8);
      pushBits(0, Math.min(4, ver.dataCW * 8 - bits.length));
      while (bits.length % 8 !== 0) bits.push(0);

      const dataCW = new Uint8Array(ver.dataCW);
      for (let i = 0; i < bits.length / 8; i++) {
        let b = 0;
        for (let j = 0; j < 8; j++) b = (b << 1) | bits[i * 8 + j];
        dataCW[i] = b;
      }
      const pads = [0xec, 0x11];
      for (let i = bits.length / 8, p = 0; i < ver.dataCW; i++, p ^= 1) {
        dataCW[i] = pads[p];
      }

      const ec = rsEncode(dataCW, ver.ecCW);
      const fullCW = new Uint8Array(ver.dataCW + ver.ecCW);
      fullCW.set(dataCW, 0);
      fullCW.set(ec, ver.dataCW);

      const N = ver.size;
      const mat = Array.from({ length: N }, () => new Int8Array(N).fill(-1));
      const isFunc = Array.from({ length: N }, () => new Uint8Array(N));

      function setMod(r, c, val, func) {
        if (r < 0 || c < 0 || r >= N || c >= N) return;
        mat[r][c] = val ? 1 : 0;
        if (func) isFunc[r][c] = 1;
      }

      function drawFinder(r0, c0) {
        for (let r = -1; r <= 7; r++) {
          for (let c = -1; c <= 7; c++) {
            const inside = r >= 0 && r <= 6 && c >= 0 && c <= 6;
            const dark = inside && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
            setMod(r0 + r, c0 + c, dark, true);
          }
        }
      }

      drawFinder(0, 0);
      drawFinder(0, N - 7);
      drawFinder(N - 7, 0);

      // Timing patterns
      for (let i = 8; i < N - 8; i++) {
        setMod(6, i, i % 2 === 0, true);
        setMod(i, 6, i % 2 === 0, true);
      }

      // Alignment pattern
      for (const pos of ver.align) {
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            const dark = Math.max(Math.abs(r), Math.abs(c)) !== 1;
            setMod(pos + r, pos + c, dark, true);
          }
        }
      }

      // Reserve format info & dark module
      for (let i = 0; i < 9; i++) {
        if (i !== 6) {
          isFunc[8][i] = 1;
          isFunc[i][8] = 1;
        }
      }
      for (let i = N - 8; i < N; i++) {
        isFunc[8][i] = 1;
        isFunc[i][8] = 1;
      }
      setMod(N - 8, 8, 1, true);

      // Place data bits (mask 0: (r + c) % 2 === 0)
      let bitIdx = 0;
      const totalBits = fullCW.length * 8;
      for (let col = N - 1; col >= 1; col -= 2) {
        if (col === 6) col = 5;
        const upward = ((N - 1 - col) >> 1) % 2 === 0;
        for (let i = 0; i < N; i++) {
          const r = upward ? N - 1 - i : i;
          for (let dx = 0; dx < 2; dx++) {
            const c = col - dx;
            if (isFunc[r][c]) continue;
            let bit = 0;
            if (bitIdx < totalBits) {
              bit = (fullCW[bitIdx >> 3] >> (7 - (bitIdx & 7))) & 1;
              bitIdx++;
            }
            if ((r + c) % 2 === 0) bit ^= 1;
            mat[r][c] = bit;
          }
        }
      }

      // Format info for ECC Level L (01) + Mask 0 (000) => 0x77C4 (15 bits)
      const fmt = 0x77c4;
      for (let i = 0; i < 15; i++) {
        const bit = (fmt >> i) & 1;
        // Horizontal
        if (i < 6) mat[8][i] = bit;
        else if (i < 8) mat[8][i + 1] = bit;
        else mat[8][N - 15 + i] = bit;
        // Vertical
        if (i < 8) mat[N - 1 - i][8] = bit;
        else if (i < 9) mat[15 - i][8] = bit;
        else mat[14 - i][8] = bit;
      }

      return mat;
    }

    function drawToCanvas(targetCanvas, text, fg, bg) {
      const mat = encode(text);
      const N = mat.length;
      const quiet = 3;
      const size = targetCanvas.width;
      const cell = size / (N + quiet * 2);
      const c = targetCanvas.getContext('2d');
      c.fillStyle = bg || '#ffffff';
      c.fillRect(0, 0, size, size);
      c.fillStyle = fg || '#0f766e';
      for (let r = 0; r < N; r++) {
        for (let col = 0; col < N; col++) {
          if (mat[r][col]) {
            c.fillRect(
              Math.floor((col + quiet) * cell),
              Math.floor((r + quiet) * cell),
              Math.ceil(cell),
              Math.ceil(cell)
            );
          }
        }
      }
    }

    return { drawToCanvas };
  })();

  // =========================================================================
  // 7. HELPERS: TOAST, UID, IMAGE LOADING, PWA MANIFEST
  // =========================================================================
  let toastTimer = null;
  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  function uid() {
    return 'el_' + Math.random().toString(36).slice(2, 9);
  }

  function setupPwaManifest() {
    const manifest = {
      name: 'Crafta v4.1 — Minimal Indian Design Studio',
      short_name: 'Crafta',
      start_url: './index.html',
      display: 'standalone',
      background_color: '#f4f7f6',
      theme_color: '#0f766e',
      icons: [
        { src: 'logo.png', sizes: '192x192', type: 'image/png' },
        { src: 'logo.png', sizes: '512x512', type: 'image/png' }
      ]
    };
    const link = $('pwaManifestLink');
    if (link) {
      link.href = 'data:application/manifest+json;charset=utf-8,' + encodeURIComponent(JSON.stringify(manifest));
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      $('btnHomeInstall').classList.remove('hidden');
    });
  }

  async function triggerPwaInstall() {
    if (state.deferredInstallPrompt) {
      state.deferredInstallPrompt.prompt();
      const res = await state.deferredInstallPrompt.userChoice;
      if (res && res.outcome === 'accepted') {
        showToast('Crafta installed on your home screen!');
      }
      state.deferredInstallPrompt = null;
    } else {
      showToast('Use your browser menu → "Add to Home Screen" to install Crafta.');
    }
  }

  function getCachedImage(src, onReady) {
    if (!src) return null;
    const cached = imageCache.get(src);
    if (cached && cached.complete && cached.naturalWidth > 0) return cached;
    if (!cached) {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        if (onReady) onReady();
        renderCanvas();
      };
      img.src = src;
      imageCache.set(src, img);
    }
    return null;
  }

  function svgToDataUrl(svgStr) {
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgStr);
  }

  function buildStickerDataUrl(stickerId, primary, accent) {
    const def = INDIAN_STICKERS.find((s) => s.id === stickerId);
    if (!def) return '';
    const filled = def.svg
      .replaceAll('{{PRIMARY}}', primary || '#d97706')
      .replaceAll('{{ACCENT}}', accent || '#b91c1c');
    return svgToDataUrl(filled);
  }

  // =========================================================================
  // 8. PAGE, HISTORY & ELEMENT MANAGEMENT
  // =========================================================================
  function createEmptyPage(bg = '#fffdf7') {
    return {
      id: uid(),
      bg,
      bgImage: null,
      elements: [],
      brushStrokes: []
    };
  }

  function currentPage() {
    return state.pages[state.currentPageIndex];
  }

  function selectedElement() {
    const p = currentPage();
    if (!p || !state.selectedId) return null;
    return p.elements.find((e) => e.id === state.selectedId) || null;
  }

  function pushHistory() {
    const snap = JSON.stringify({
      w: state.canvasW,
      h: state.canvasH,
      pages: state.pages,
      idx: state.currentPageIndex
    });
    state.history = state.history.slice(0, state.historyIndex + 1);
    state.history.push(snap);
    if (state.history.length > 40) state.history.shift();
    state.historyIndex = state.history.length - 1;
    updateUndoRedoButtons();
  }

  function undo() {
    if (state.historyIndex <= 0) return;
    state.historyIndex--;
    restoreSnapshot(state.history[state.historyIndex]);
  }

  function redo() {
    if (state.historyIndex >= state.history.length - 1) return;
    state.historyIndex++;
    restoreSnapshot(state.history[state.historyIndex]);
  }

  function restoreSnapshot(snap) {
    const data = JSON.parse(snap);
    state.canvasW = data.w;
    state.canvasH = data.h;
    state.pages = data.pages;
    state.currentPageIndex = Math.min(data.idx, state.pages.length - 1);
    state.selectedId = null;
    applyCanvasDimensions();
    renderPagePills();
    syncSelectionUI();
    renderCanvas();
    updateUndoRedoButtons();
  }

  function updateUndoRedoButtons() {
    $('btnUndo').disabled = state.historyIndex <= 0;
    $('btnRedo').disabled = state.historyIndex >= state.history.length - 1;
  }

  function applyCanvasDimensions() {
    canvas.width = state.canvasW;
    canvas.height = state.canvasH;
    $('btnCanvasSize').textContent = `${state.canvasW}×${state.canvasH}`;
    $('customW').value = state.canvasW;
    $('customH').value = state.canvasH;
    fitCanvasToViewport();
  }

  function fitCanvasToViewport() {
    const vp = $('canvasViewport');
    if (!vp) return;
    const maxW = Math.max(240, vp.clientWidth - 36);
    const maxH = Math.max(240, vp.clientHeight - 36);
    const baseScale = Math.min(maxW / state.canvasW, maxH / state.canvasH, 1);
    const displayW = Math.round(state.canvasW * baseScale * state.zoom);
    const displayH = Math.round(state.canvasH * baseScale * state.zoom);
    canvas.style.width = displayW + 'px';
    canvas.style.height = displayH + 'px';
    $('zoomLabel').textContent = Math.round(state.zoom * 100) + '%';
  }

  function addElement(el) {
    const p = currentPage();
    const item = Object.assign(
      {
        id: uid(),
        x: state.canvasW / 2,
        y: state.canvasH / 2,
        w: 320,
        h: 120,
        rotation: 0,
        opacity: 1
      },
      el
    );
    p.elements.push(item);
    state.selectedId = item.id;
    pushHistory();
    syncSelectionUI();
    renderCanvas();
    return item;
  }

  // =========================================================================
  // 9. CANVAS RENDERING ENGINE (Curved Text, 3D Gold, Frames, Stickers, Brush)
  // =========================================================================
  function getGraphemes(str) {
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      const seg = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
      return Array.from(seg.segment(str), (s) => s.segment);
    }
    return Array.from(str);
  }

  function applyTextStyle(c, el, x, y, text, isMeasureOnly) {
    const fontWeight = el.bold ? '700' : '400';
    const fontStyle = el.italic ? 'italic' : 'normal';
    const size = el.fontSize || 56;
    const family = el.font || 'Poppins';
    c.font = `${fontStyle} ${fontWeight} ${size}px "${family}", sans-serif`;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    if (isMeasureOnly) return;

    const preset = el.preset || 'none';
    if (preset === 'gold') {
      const grad = c.createLinearGradient(x, y - size * 0.6, x, y + size * 0.6);
      grad.addColorStop(0, '#fffbeb');
      grad.addColorStop(0.28, '#fde047');
      grad.addColorStop(0.55, '#d97706');
      grad.addColorStop(0.82, '#fef08a');
      grad.addColorStop(1, '#92400e');
      c.save();
      c.shadowColor = 'rgba(217, 119, 6, 0.72)';
      c.shadowBlur = Math.max(12, size * 0.25);
      c.lineWidth = Math.max(2, size * 0.05);
      c.strokeStyle = '#451a03';
      c.strokeText(text, x, y);
      c.fillStyle = grad;
      c.fillText(text, x, y);
      c.restore();
    } else if (preset === 'extrude3d') {
      c.save();
      const depth = Math.max(4, Math.round(size * 0.1));
      c.fillStyle = '#0f172a';
      for (let d = depth; d >= 1; d--) {
        c.fillText(text, x + d, y + d);
      }
      c.lineWidth = Math.max(2, size * 0.04);
      c.strokeStyle = '#1e293b';
      c.strokeText(text, x, y);
      c.fillStyle = el.color || '#facc15';
      c.fillText(text, x, y);
      c.restore();
    } else if (preset === 'neon') {
      c.save();
      c.shadowColor = el.color || '#38bdf8';
      c.shadowBlur = Math.max(16, size * 0.35);
      c.lineWidth = Math.max(3, size * 0.06);
      c.strokeStyle = el.color || '#38bdf8';
      c.strokeText(text, x, y);
      c.fillStyle = '#ffffff';
      c.fillText(text, x, y);
      c.restore();
    } else {
      c.fillStyle = el.color || '#0f172a';
      c.fillText(text, x, y);
    }
  }

  function drawCurvedText(c, el) {
    const str = el.text || '';
    if (!str) return;
    applyTextStyle(c, el, 0, 0, str, true);
    const chars = getGraphemes(str);
    const widths = chars.map((ch) => c.measureText(ch).width);
    const totalW = widths.reduce((a, b) => a + b, 0) || 1;
    const bend = Math.max(-100, Math.min(100, Number(el.curveBend || 0)));

    if (Math.abs(bend) < 3) {
      applyTextStyle(c, el, 0, 0, str, false);
      return;
    }

    // Arc angle proportional to bend (-100%..+100% => -2.2..+2.2 radians)
    const maxAngle = (bend / 100) * 2.2;
    const radius = totalW / Math.abs(maxAngle);
    const sign = maxAngle > 0 ? 1 : -1;

    c.save();
    // Keep visual center near (0,0)
    const offsetY = sign * (radius - radius * Math.cos(Math.abs(maxAngle) / 2)) * 0.5;
    c.translate(0, sign * radius - offsetY);

    let cursor = -totalW / 2;
    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      const cw = widths[i];
      const mid = cursor + cw / 2;
      const angle = (mid / totalW) * maxAngle;
      c.save();
      c.rotate(angle);
      c.translate(0, -sign * radius);
      if (sign < 0) c.rotate(Math.PI);
      applyTextStyle(c, el, 0, 0, ch, false);
      c.restore();
      cursor += cw;
    }
    c.restore();
  }

  function clipPhotoFrame(c, frame, w, h) {
    const hw = w / 2;
    const hh = h / 2;
    c.beginPath();
    if (frame === 'circle') {
      c.arc(0, 0, Math.min(hw, hh), 0, Math.PI * 2);
    } else if (frame === 'rounded') {
      const r = Math.min(hw, hh) * 0.28;
      c.roundRect(-hw, -hh, w, h, r);
    } else if (frame === 'arch') {
      const r = hw;
      c.moveTo(-hw, hh);
      c.lineTo(-hw, -hh + r);
      c.arc(0, -hh + r, r, Math.PI, 0, false);
      c.lineTo(hw, hh);
      c.closePath();
    } else if (frame === 'heart') {
      c.moveTo(0, hh * 0.85);
      c.bezierCurveTo(-hw * 1.1, hh * 0.25, -hw * 1.05, -hh * 0.85, 0, -hh * 0.3);
      c.bezierCurveTo(hw * 1.05, -hh * 0.85, hw * 1.1, hh * 0.25, 0, hh * 0.85);
      c.closePath();
    } else {
      c.rect(-hw, -hh, w, h);
    }
    c.clip();
  }

  function renderPageToContext(targetCtx, page, width, height, showSelection) {
    targetCtx.save();
    targetCtx.fillStyle = page.bg || '#ffffff';
    targetCtx.fillRect(0, 0, width, height);

    if (page.bgImage) {
      const bgImg = getCachedImage(page.bgImage);
      if (bgImg) {
        targetCtx.drawImage(bgImg, 0, 0, width, height);
      }
    }

    // Draw elements
    for (const el of page.elements) {
      targetCtx.save();
      targetCtx.globalAlpha = el.opacity != null ? el.opacity : 1;
      targetCtx.translate(el.x, el.y);
      if (el.rotation) targetCtx.rotate((el.rotation * Math.PI) / 180);

      if (el.type === 'shape') {
        targetCtx.fillStyle = el.color || '#0f766e';
        const hw = el.w / 2;
        const hh = el.h / 2;
        targetCtx.beginPath();
        if (el.shape === 'circle') {
          targetCtx.ellipse(0, 0, hw, hh, 0, 0, Math.PI * 2);
        } else if (el.shape === 'pill') {
          targetCtx.roundRect(-hw, -hh, el.w, el.h, Math.min(hw, hh));
        } else {
          targetCtx.rect(-hw, -hh, el.w, el.h);
        }
        targetCtx.fill();
      } else if (el.type === 'image' || el.type === 'sticker' || el.type === 'qr') {
        const src =
          el.type === 'sticker'
            ? buildStickerDataUrl(el.stickerId, el.primary, el.accent)
            : el.src;
        const img = getCachedImage(src);
        if (img) {
          targetCtx.save();
          if (el.frame && el.frame !== 'none') {
            clipPhotoFrame(targetCtx, el.frame, el.w, el.h);
          }
          targetCtx.drawImage(img, -el.w / 2, -el.h / 2, el.w, el.h);
          targetCtx.restore();
        }
      } else if (el.type === 'text') {
        applyTextStyle(targetCtx, el, 0, 0, el.text || '', true);
        const lines = (el.text || '').split('\n');
        const lineH = (el.fontSize || 56) * 1.24;
        const maxLineW = Math.max(120, ...lines.map((l) => targetCtx.measureText(l).width));
        el.w = maxLineW + 48;
        el.h = Math.max(lineH * lines.length + 24, (el.fontSize || 56) * 1.4);

        // Clean Ribbon Pill preset background
        if (el.preset === 'ribbon') {
          targetCtx.save();
          targetCtx.fillStyle = el.ribbonColor || '#0f766e';
          targetCtx.shadowColor = 'rgba(15, 23, 42, 0.25)';
          targetCtx.shadowBlur = 12;
          targetCtx.beginPath();
          targetCtx.roundRect(-el.w / 2, -el.h / 2, el.w, el.h, el.h / 2);
          targetCtx.fill();
          targetCtx.restore();
        }

        if (el.curved && lines.length === 1) {
          drawCurvedText(targetCtx, el);
        } else {
          const startY = -((lines.length - 1) * lineH) / 2;
          lines.forEach((line, idx) => {
            applyTextStyle(targetCtx, el, 0, startY + idx * lineH, line, false);
          });
        }
      }
      targetCtx.restore();
    }

    // Draw Cover / Patch Brush strokes
    if (page.brushStrokes && page.brushStrokes.length) {
      targetCtx.save();
      targetCtx.lineCap = 'round';
      targetCtx.lineJoin = 'round';
      for (const s of page.brushStrokes) {
        if (!s.points || s.points.length < 2) continue;
        targetCtx.strokeStyle = s.color;
        targetCtx.lineWidth = s.size;
        targetCtx.beginPath();
        targetCtx.moveTo(s.points[0].x, s.points[0].y);
        for (let i = 1; i < s.points.length; i++) {
          targetCtx.lineTo(s.points[i].x, s.points[i].y);
        }
        targetCtx.stroke();
      }
      targetCtx.restore();
    }

    // Draw Selection Box & Handles
    if (showSelection && state.selectedId) {
      const sel = page.elements.find((e) => e.id === state.selectedId);
      if (sel) {
        targetCtx.save();
        targetCtx.translate(sel.x, sel.y);
        if (sel.rotation) targetCtx.rotate((sel.rotation * Math.PI) / 180);
        const hw = sel.w / 2;
        const hh = sel.h / 2;
        targetCtx.strokeStyle = '#0f766e';
        targetCtx.lineWidth = 3;
        targetCtx.setLineDash([8, 6]);
        targetCtx.strokeRect(-hw, -hh, sel.w, sel.h);
        targetCtx.setLineDash([]);

        // Resize corner handle (bottom-right)
        targetCtx.fillStyle = '#ffffff';
        targetCtx.strokeStyle = '#0f766e';
        targetCtx.lineWidth = 3;
        targetCtx.beginPath();
        targetCtx.arc(hw, hh, 13, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.stroke();

        // Rotate handle (top-center)
        targetCtx.beginPath();
        targetCtx.moveTo(0, -hh);
        targetCtx.lineTo(0, -hh - 34);
        targetCtx.stroke();
        targetCtx.fillStyle = '#d97706';
        targetCtx.beginPath();
        targetCtx.arc(0, -hh - 34, 12, 0, Math.PI * 2);
        targetCtx.fill();
        targetCtx.stroke();
        targetCtx.restore();
      }
    }

    targetCtx.restore();
  }

  function renderCanvas() {
    const p = currentPage();
    if (!p) return;
    ctx.clearRect(0, 0, state.canvasW, state.canvasH);
    renderPageToContext(ctx, p, state.canvasW, state.canvasH, true);
  }

  // =========================================================================
  // 10. POINTER INTERACTION (Select, Drag, Resize, Rotate, Patch Brush)
  // =========================================================================
  function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * state.canvasW,
      y: ((clientY - rect.top) / rect.height) * state.canvasH
    };
  }

  function toLocalCoords(el, px, py) {
    const dx = px - el.x;
    const dy = py - el.y;
    const rad = -((el.rotation || 0) * Math.PI) / 180;
    return {
      x: dx * Math.cos(rad) - dy * Math.sin(rad),
      y: dx * Math.sin(rad) + dy * Math.cos(rad)
    };
  }

  function handlePointerDown(e) {
    e.preventDefault();
    const pt = getCanvasCoords(e);
    const p = currentPage();

    // Cover / Patch Brush mode
    if (state.brushMode) {
      brushDrawing = {
        color: state.brushColor,
        size: state.brushSize,
        points: [pt]
      };
      p.brushStrokes.push(brushDrawing);
      renderCanvas();
      return;
    }

    // Check handles on currently selected element
    const sel = selectedElement();
    if (sel) {
      const loc = toLocalCoords(sel, pt.x, pt.y);
      const hw = sel.w / 2;
      const hh = sel.h / 2;
      // Rotate handle
      if (Math.hypot(loc.x - 0, loc.y - (-hh - 34)) <= 24) {
        dragState = { mode: 'rotate', el: sel };
        return;
      }
      // Resize handle
      if (Math.hypot(loc.x - hw, loc.y - hh) <= 26) {
        dragState = {
          mode: 'resize',
          el: sel,
          startX: pt.x,
          startY: pt.y,
          origW: sel.w,
          origH: sel.h,
          origFont: sel.fontSize || 56
        };
        return;
      }
    }

    // Hit test elements top-to-bottom
    let hit = null;
    for (let i = p.elements.length - 1; i >= 0; i--) {
      const el = p.elements[i];
      const loc = toLocalCoords(el, pt.x, pt.y);
      if (Math.abs(loc.x) <= el.w / 2 + 12 && Math.abs(loc.y) <= el.h / 2 + 12) {
        hit = el;
        break;
      }
    }

    state.selectedId = hit ? hit.id : null;
    if (hit) {
      dragState = {
        mode: 'move',
        el: hit,
        offsetX: pt.x - hit.x,
        offsetY: pt.y - hit.y
      };
    }
    syncSelectionUI();
    renderCanvas();
  }

  function handlePointerMove(e) {
    if (!dragState && !brushDrawing) return;
    e.preventDefault();
    const pt = getCanvasCoords(e);

    if (brushDrawing) {
      brushDrawing.points.push(pt);
      renderCanvas();
      return;
    }

    const el = dragState.el;
    if (dragState.mode === 'move') {
      let nx = pt.x - dragState.offsetX;
      let ny = pt.y - dragState.offsetY;
      // Subtle snap to center
      if (Math.abs(nx - state.canvasW / 2) < 14) nx = state.canvasW / 2;
      if (Math.abs(ny - state.canvasH / 2) < 14) ny = state.canvasH / 2;
      el.x = nx;
      el.y = ny;
    } else if (dragState.mode === 'resize') {
      const dx = pt.x - dragState.startX;
      const dy = pt.y - dragState.startY;
      if (el.type === 'text') {
        el.fontSize = Math.max(16, Math.min(180, Math.round(dragState.origFont + (dx + dy) * 0.25)));
        $('txtSizeRange').value = el.fontSize;
        $('txtSizeVal').textContent = el.fontSize;
      } else {
        el.w = Math.max(40, dragState.origW + dx * 2);
        el.h = Math.max(40, dragState.origH + dy * 2);
      }
    } else if (dragState.mode === 'rotate') {
      const angle = Math.atan2(pt.y - el.y, pt.x - el.x);
      el.rotation = Math.round((angle * 180) / Math.PI + 90);
    }
    renderCanvas();
  }

  function handlePointerUp() {
    if (brushDrawing) {
      brushDrawing = null;
      pushHistory();
    }
    if (dragState) {
      dragState = null;
      pushHistory();
    }
  }

  function renderLayersList() {
    const listEl = $('layersList');
    if (!listEl) return;
    const p = currentPage();
    listEl.innerHTML = '';
    if (!p || !p.elements.length) {
      listEl.innerHTML = '<p class="muted-xs" style="padding:12px 0;">No layers yet. Add text, photos, or elements.</p>';
      return;
    }
    // Render top-most layer first
    for (let i = p.elements.length - 1; i >= 0; i--) {
      const el = p.elements[i];
      const row = document.createElement('div');
      row.className = 'layer-row' + (el.id === state.selectedId ? ' active' : '');
      const label =
        el.type === 'text'
          ? (el.text || 'Text').slice(0, 24)
          : el.type === 'sticker'
          ? (el.stickerId || 'Sticker').replaceAll('_', ' ')
          : el.type === 'qr'
          ? 'QR Code'
          : el.type === 'shape'
          ? `Shape (${el.shape || 'rect'})`
          : 'Photo';
      row.innerHTML = `
        <span class="layer-name">${label}</span>
        <span class="layer-type-tag">${el.type}</span>
        <div class="layer-actions">
          <button type="button" class="icon-btn-sm" data-lyr-up="${i}" title="Move Up">↑</button>
          <button type="button" class="icon-btn-sm" data-lyr-down="${i}" title="Move Down">↓</button>
          <button type="button" class="icon-btn-sm layer-del-btn" data-lyr-del="${el.id}" title="Delete">✕</button>
        </div>`;
      row.addEventListener('click', () => {
        state.selectedId = el.id;
        syncSelectionUI();
        renderCanvas();
      });
      row.querySelector('[data-lyr-up]').addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (i < p.elements.length - 1) {
          [p.elements[i], p.elements[i + 1]] = [p.elements[i + 1], p.elements[i]];
          pushHistory();
          renderLayersList();
          renderCanvas();
        }
      });
      row.querySelector('[data-lyr-down]').addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (i > 0) {
          [p.elements[i], p.elements[i - 1]] = [p.elements[i - 1], p.elements[i]];
          pushHistory();
          renderLayersList();
          renderCanvas();
        }
      });
      row.querySelector('[data-lyr-del]').addEventListener('click', (ev) => {
        ev.stopPropagation();
        p.elements = p.elements.filter((item) => item.id !== el.id);
        if (state.selectedId === el.id) state.selectedId = null;
        pushHistory();
        syncSelectionUI();
        renderCanvas();
      });
      listEl.appendChild(row);
    }
  }

  function syncSelectionUI() {
    const sel = selectedElement();
    const bar = $('selectionBar');
    renderLayersList();
    if (!sel) {
      bar.classList.add('hidden');
      return;
    }
    bar.classList.remove('hidden');
    $('selOpacityRange').value = Math.round((sel.opacity != null ? sel.opacity : 1) * 100);

    if (sel.type === 'text') {
      $('txtContentInput').value = sel.text || '';
      $('txtFontSelect').value = sel.font || 'Poppins';
      $('txtSizeRange').value = sel.fontSize || 56;
      $('txtSizeVal').textContent = sel.fontSize || 56;
      $('txtColorPicker').value = sel.color || '#0f766e';
      $('chkCurvedText').checked = !!sel.curved;
      $('txtCurveRange').value = sel.curveBend || 40;
      $('txtCurveVal').textContent = (sel.curveBend || 40) + '%';
      $('btnTxtBold').classList.toggle('active', !!sel.bold);
      $('btnTxtItalic').classList.toggle('active', !!sel.italic);
    } else if (sel.type === 'sticker') {
      $('stickerPrimaryColor').value = sel.primary || '#d97706';
      $('stickerAccentColor').value = sel.accent || '#b91c1c';
    }
  }

  // =========================================================================
  // 11. 1-CLICK PHOTO BACKGROUND REMOVER (MAGIC CUTOUT — CLIENT-SIDE)
  // =========================================================================
  function runMagicCutout() {
    const sel = selectedElement();
    if (!sel || sel.type !== 'image') {
      showToast('Please select a photo on the canvas first.');
      return;
    }
    const baseSrc = sel.originalSrc || sel.src;
    const img = getCachedImage(baseSrc);
    if (!img) {
      showToast('Image is still loading, please try again in a second.');
      return;
    }

    try {
      const off = document.createElement('canvas');
      const maxDim = 900;
      const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      off.width = w;
      off.height = h;
      const octx = off.getContext('2d');
      octx.drawImage(img, 0, 0, w, h);

      const imgData = octx.getImageData(0, 0, w, h);
      const data = imgData.data;
      const tol = Number($('bgRemoveTolerance').value || 38);
      const tolDist = tol * 2.4;

      // Sample 4 corners as background reference colors
      const seeds = [
        [0, 0],
        [w - 1, 0],
        [0, h - 1],
        [w - 1, h - 1]
      ];
      const refColors = seeds.map(([sx, sy]) => {
        const idx = (sy * w + sx) * 4;
        return [data[idx], data[idx + 1], data[idx + 2]];
      });

      const visited = new Uint8Array(w * h);
      const queue = new Int32Array(w * h);
      let head = 0;
      let tail = 0;

      function colorMatchesBg(r, g, b) {
        for (let k = 0; k < refColors.length; k++) {
          const dr = r - refColors[k][0];
          const dg = g - refColors[k][1];
          const db = b - refColors[k][2];
          if (Math.sqrt(dr * dr + dg * dg + db * db) <= tolDist) return true;
        }
        return false;
      }

      // Seed border pixels
      for (let x = 0; x < w; x++) {
        const top = x;
        const bot = (h - 1) * w + x;
        if (!visited[top]) { visited[top] = 1; queue[tail++] = top; }
        if (!visited[bot]) { visited[bot] = 1; queue[tail++] = bot; }
      }
      for (let y = 0; y < h; y++) {
        const left = y * w;
        const right = y * w + (w - 1);
        if (!visited[left]) { visited[left] = 1; queue[tail++] = left; }
        if (!visited[right]) { visited[right] = 1; queue[tail++] = right; }
      }

      // BFS Flood-Fill
      while (head < tail) {
        const pos = queue[head++];
        const idx = pos * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        if (!colorMatchesBg(r, g, b)) continue;

        data[idx + 3] = 0; // Transparent
        const x = pos % w;
        const y = (pos - x) / w;

        if (x > 0 && !visited[pos - 1]) { visited[pos - 1] = 1; queue[tail++] = pos - 1; }
        if (x < w - 1 && !visited[pos + 1]) { visited[pos + 1] = 1; queue[tail++] = pos + 1; }
        if (y > 0 && !visited[pos - w]) { visited[pos - w] = 1; queue[tail++] = pos - w; }
        if (y < h - 1 && !visited[pos + w]) { visited[pos + w] = 1; queue[tail++] = pos + w; }
      }

      octx.putImageData(imgData, 0, 0);
      if (!sel.originalSrc) sel.originalSrc = sel.src;
      sel.src = off.toDataURL('image/png');
      pushHistory();
      renderCanvas();
      showToast('Background removed! Adjust tolerance or Undo if needed.');
    } catch (err) {
      showToast('Could not process external image (CORS). Upload the photo directly from your device.');
    }
  }

  function restoreOriginalPhoto() {
    const sel = selectedElement();
    if (!sel || sel.type !== 'image' || !sel.originalSrc) {
      showToast('No edited photo selected to restore.');
      return;
    }
    sel.src = sel.originalSrc;
    pushHistory();
    renderCanvas();
    showToast('Original photo restored.');
  }

  // =========================================================================
  // 12. SHOP BRAND KIT & 1-TAP INSERT BRAND FOOTER (v4)
  // =========================================================================
  function loadBrandKit() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.BRAND_KIT) || '{}');
    } catch {
      return {};
    }
  }

  function hydrateBrandKitUI() {
    const kit = loadBrandKit();
    $('brandShopName').value = kit.name || '';
    $('brandShopPhone').value = kit.phone || '';
    $('brandShopAddress').value = kit.address || '';
    if (kit.logo) $('brandLogoPreview').src = kit.logo;
  }

  function saveBrandKit() {
    const kit = loadBrandKit();
    kit.name = $('brandShopName').value.trim();
    kit.phone = $('brandShopPhone').value.trim();
    kit.address = $('brandShopAddress').value.trim();
    localStorage.setItem(STORAGE_KEYS.BRAND_KIT, JSON.stringify(kit));
    showToast('Shop Brand Kit saved!');
  }

  function insertShopBrandFooter() {
    const kit = loadBrandKit();
    const shopName = kit.name || 'Your Shop Name';
    const shopPhone = kit.phone || '+91 98765 43210';
    const shopAddr = kit.address || 'Main Road, Your City';

    const stripH = Math.round(Math.max(110, state.canvasH * 0.11));
    const stripY = state.canvasH - stripH / 2;

    // 1. Sleek Deep Teal footer bar
    addElement({
      type: 'shape',
      shape: 'rect',
      x: state.canvasW / 2,
      y: stripY,
      w: state.canvasW,
      h: stripH,
      color: '#0f766e',
      opacity: 0.96
    });

    // 2. Warm Amber top accent border line
    addElement({
      type: 'shape',
      shape: 'rect',
      x: state.canvasW / 2,
      y: stripY - stripH / 2 + 4,
      w: state.canvasW,
      h: 8,
      color: '#f59e0b'
    });

    // 3. Shop Logo (if saved)
    let textOffsetX = state.canvasW / 2;
    if (kit.logo) {
      const logoSize = Math.round(stripH * 0.72);
      addElement({
        type: 'image',
        src: kit.logo,
        frame: 'rounded',
        x: Math.round(logoSize * 0.85),
        y: stripY,
        w: logoSize,
        h: logoSize
      });
      textOffsetX = state.canvasW / 2 + logoSize * 0.35;
    }

    // 4. Shop Name + Contact details
    const titleSize = Math.max(24, Math.round(stripH * 0.3));
    const subSize = Math.max(18, Math.round(stripH * 0.21));
    addElement({
      type: 'text',
      text: shopName,
      x: textOffsetX,
      y: stripY - stripH * 0.16,
      fontSize: titleSize,
      font: 'Poppins',
      color: '#fde68a',
      bold: true
    });
    addElement({
      type: 'text',
      text: `📞 ${shopPhone}   |   📍 ${shopAddr}`,
      x: textOffsetX,
      y: stripY + stripH * 0.22,
      fontSize: subSize,
      font: 'Poppins',
      color: '#ffffff'
    });

    showToast('Shop Brand Footer inserted!');
  }

  // =========================================================================
  // 13. QR CODE GENERATOR UI (v4)
  // =========================================================================
  function getQrPayload() {
    const type = $('qrTypeSelect').value;
    if (type === 'maps') {
      return $('qrMapsUrl').value.trim() || 'https://maps.google.com/?q=Kolkata';
    }
    if (type === 'whatsapp') {
      const phone = ($('qrWaPhone').value || '919876543210').replace(/[^0-9]/g, '');
      const msg = encodeURIComponent($('qrWaMsg').value.trim() || 'Hello! I saw your poster on Crafta.');
      return `https://wa.me/${phone}?text=${msg}`;
    }
    if (type === 'upi') {
      const pa = encodeURIComponent($('qrUpiId').value.trim() || 'shop@upi');
      const pn = encodeURIComponent($('qrUpiName').value.trim() || 'Crafta Shop');
      const am = $('qrUpiAmount').value.trim();
      return `upi://pay?pa=${pa}&pn=${pn}${am ? '&am=' + encodeURIComponent(am) : ''}&cu=INR`;
    }
    return $('qrWebUrl').value.trim() || 'https://crafta.app';
  }

  function updateQrPreview() {
    const type = $('qrTypeSelect').value;
    $('qrInputsMaps').classList.toggle('hidden', type !== 'maps');
    $('qrInputsWa').classList.toggle('hidden', type !== 'whatsapp');
    $('qrInputsUpi').classList.toggle('hidden', type !== 'upi');
    $('qrInputsWeb').classList.toggle('hidden', type !== 'web');

    SimpleQR.drawToCanvas(
      $('qrPreviewCanvas'),
      getQrPayload(),
      $('qrFgColor').value,
      $('qrBgColor').value
    );
  }

  function insertQrOnCanvas() {
    const hiCanvas = document.createElement('canvas');
    hiCanvas.width = 420;
    hiCanvas.height = 420;
    SimpleQR.drawToCanvas(hiCanvas, getQrPayload(), $('qrFgColor').value, $('qrBgColor').value);
    addElement({
      type: 'qr',
      src: hiCanvas.toDataURL('image/png'),
      w: 240,
      h: 240
    });
    showToast('QR Code added to canvas!');
  }

  // =========================================================================
  // 14. TEMPLATES, STRICT SUB-FOLDERS, LAZY LOADING & HOME DASHBOARD
  // =========================================================================
  function loadAllTemplates() {
    let custom = [];
    try {
      custom = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_TEMPLATES) || '[]');
    } catch {
      custom = [];
    }
    state.templates = [...custom, ...makeStarterTemplates()];
  }

  function renderSubfolderTabs() {
    const row = $('tplSubfolderTabs');
    const subs = SUBFOLDERS[state.activeCat] || ['All'];
    row.innerHTML = '';
    subs.forEach((sub) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip' + (state.activeSub === sub ? ' active' : '');
      btn.textContent = sub;
      btn.addEventListener('click', () => {
        state.activeSub = sub;
        state.tplPageCount = 1;
        renderSubfolderTabs();
        renderTemplateGrid();
      });
      row.appendChild(btn);
    });
  }

  function renderTemplateGrid() {
    const grid = $('templateGrid');
    const q = ($('tplSearchInput').value || '').trim().toLowerCase();
    const filtered = state.templates.filter((t) => {
      if (t.cat !== state.activeCat) return false;
      if (state.activeSub !== 'All' && t.sub !== state.activeSub) return false;
      if (q && !(t.title.toLowerCase().includes(q) || t.sub.toLowerCase().includes(q))) return false;
      return true;
    });

    const limit = state.tplPageCount * state.tplPageSize;
    const slice = filtered.slice(0, limit);
    grid.innerHTML = '';

    if (!slice.length) {
      grid.innerHTML = '<p class="muted-xs" style="grid-column:1/-1;text-align:center;padding:16px;">No templates in this folder yet.</p>';
    }

    slice.forEach((t) => {
      const card = document.createElement('div');
      card.className = 'tpl-card';
      const previewHtml = t.bgImage
        ? `<img src="${t.bgImage}" alt="${t.title}" loading="lazy" />`
        : `<div style="background:${t.bg};color:${t.accent || '#fff'};width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px;">
             <strong style="font-size:13px;line-height:1.25;">${t.title}</strong>
             <span style="font-size:10px;opacity:.85;margin-top:4px;">${t.w}×${t.h}</span>
           </div>`;
      card.innerHTML = `
        <div class="tpl-preview">${previewHtml}</div>
        <div class="tpl-meta">
          <div class="tpl-name">${t.title}</div>
          <div class="tpl-sub">${t.sub}${t.creator ? ' • ' + t.creator : ''}</div>
        </div>`;
      card.addEventListener('click', () => applyTemplate(t));
      grid.appendChild(card);
    });

    $('btnLoadMoreTemplates').classList.toggle('hidden', filtered.length <= limit);
  }

  function applyTemplate(tpl) {
    openEditor();
    state.canvasW = tpl.w || 1080;
    state.canvasH = tpl.h || 1080;
    const page = createEmptyPage(tpl.bg || '#ffffff');
    page.bgImage = tpl.bgImage || null;
    page.elements = (tpl.elements || []).map((e) => Object.assign({ id: uid(), rotation: 0, opacity: 1 }, e));
    state.pages = [page];
    state.currentPageIndex = 0;
    state.selectedId = null;
    applyCanvasDimensions();
    renderPagePills();
    pushHistory();
    syncSelectionUI();
    renderCanvas();
    closeMobileDrawer();
    showToast(`Loaded: ${tpl.title}`);
  }

  function renderHomeStrips() {
    // Recent / My Designs
    const recentStrip = $('homeRecentStrip');
    let saved = [];
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.MY_DESIGNS) || '[]');
    } catch {
      saved = [];
    }
    recentStrip.innerHTML = '';
    if (!saved.length) {
      const emptyCard = document.createElement('div');
      emptyCard.className = 'strip-card';
      emptyCard.innerHTML = `
        <div class="strip-thumb" style="font-size:22px;color:#6b7280;">+</div>
        <div class="strip-info">
          <div class="strip-title">Start New Design</div>
          <div class="strip-meta">1080×1080</div>
        </div>`;
      emptyCard.addEventListener('click', () => startBlankDesign(1080, 1080));
      recentStrip.appendChild(emptyCard);
    } else {
      saved.slice(0, 8).forEach((d) => {
        const card = document.createElement('div');
        card.className = 'strip-card';
        card.innerHTML = `
          <img class="strip-thumb" src="${d.thumb || ''}" alt="${d.title}" />
          <div class="strip-info">
            <div class="strip-title">${d.title}</div>
            <div class="strip-meta">${d.w}×${d.h}</div>
          </div>`;
        card.addEventListener('click', () => loadSavedDesign(d));
        recentStrip.appendChild(card);
      });
    }

    // Category-Filtered Home Template Preview Cards (v4.1)
    const featStrip = $('homeFeaturedStrip');
    featStrip.innerHTML = '';
    const catTemplates = state.templates.filter((t) => t.cat === state.homeActiveCat);
    const listToShow = catTemplates.length ? catTemplates : state.templates.slice(0, 8);
    listToShow.forEach((t) => {
      const card = document.createElement('div');
      card.className = 'home-tpl-card';
      const thumb = t.bgImage
        ? `<div class="home-tpl-thumb" style="padding:0;"><img src="${t.bgImage}" alt="${t.title}" loading="lazy" /></div>`
        : `<div class="home-tpl-thumb" style="background:${t.bg};color:${t.accent || '#ffffff'};">
             <strong style="font-size:13.5px;line-height:1.3;">${t.title}</strong>
             <span style="font-size:10px;opacity:0.8;margin-top:6px;">${t.w}×${t.h}</span>
           </div>`;
      card.innerHTML = `${thumb}
        <div class="home-tpl-meta">
          <div class="home-tpl-title">${t.title}</div>
          <div class="home-tpl-sub">${t.sub}</div>
        </div>`;
      card.addEventListener('click', () => applyTemplate(t));
      featStrip.appendChild(card);
    });
  }

  function openHome() {
    $('editorView').classList.add('hidden');
    $('homeView').classList.remove('hidden');
    renderHomeStrips();
  }

  function openEditor() {
    $('homeView').classList.add('hidden');
    $('editorView').classList.remove('hidden');
    setTimeout(() => {
      fitCanvasToViewport();
      renderCanvas();
    }, 30);
  }

  function startBlankDesign(w, h) {
    state.canvasW = w || 1080;
    state.canvasH = h || 1080;
    state.pages = [createEmptyPage('#fffdf7')];
    state.currentPageIndex = 0;
    state.selectedId = null;
    openEditor();
    applyCanvasDimensions();
    renderPagePills();
    pushHistory();
    renderCanvas();
  }

  // =========================================================================
  // 15. ICONIFY SVG ICONS & WIKIMEDIA PHOTOS (v3 Preserved)
  // =========================================================================
  const DEFAULT_ICONS = [
    'mdi:flower-tulip', 'mdi:store', 'mdi:phone', 'mdi:whatsapp',
    'mdi:map-marker', 'mdi:star', 'mdi:heart', 'mdi:crown',
    'mdi:gift', 'mdi:school', 'mdi:cake-variant', 'mdi:fire'
  ];

  function renderIconifyIcons(iconNames) {
    const grid = $('iconifyGrid');
    const color = encodeURIComponent($('iconifyColorPicker').value || '#0f766e');
    grid.innerHTML = '';
    iconNames.forEach((name) => {
      const url = `https://api.iconify.design/${name}.svg?color=${color}`;
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'icon-tile';
      tile.title = name;
      tile.innerHTML = `<img src="${url}" alt="${name}" loading="lazy" />`;
      tile.addEventListener('click', () => {
        addElement({ type: 'image', src: url, w: 180, h: 180 });
        showToast('Icon added!');
      });
      grid.appendChild(tile);
    });
  }

  async function searchIconify() {
    const q = $('iconifySearchInput').value.trim();
    if (!q) { renderIconifyIcons(DEFAULT_ICONS); return; }
    try {
      const res = await fetch(`https://api.iconify.design/search?query=${encodeURIComponent(q)}&limit=20`);
      const data = await res.json();
      if (data.icons && data.icons.length) {
        renderIconifyIcons(data.icons);
      } else {
        showToast('No icons found, showing defaults.');
        renderIconifyIcons(DEFAULT_ICONS);
      }
    } catch {
      showToast('Icon search offline — showing built-in icons.');
      renderIconifyIcons(DEFAULT_ICONS);
    }
  }

  async function searchWikimediaPhotos(query) {
    const grid = $('wikiPhotoGrid');
    const q = (query || $('wikiSearchInput').value || 'India lotus festival').trim();
    grid.innerHTML = '<p class="muted-xs" style="grid-column:1/-1;">Loading Wikimedia photos...</p>';
    try {
      const url =
        'https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrnamespace=6&gsrlimit=12' +
        `&gsrsearch=${encodeURIComponent(q)}&prop=imageinfo&iiprop=url&iiurlwidth=400&format=json&origin=*`;
      const res = await fetch(url);
      const data = await res.json();
      const pages = data.query && data.query.pages ? Object.values(data.query.pages) : [];
      grid.innerHTML = '';
      if (!pages.length) {
        grid.innerHTML = '<p class="muted-xs" style="grid-column:1/-1;">No photos found.</p>';
        return;
      }
      pages.forEach((p) => {
        const info = p.imageinfo && p.imageinfo[0];
        if (!info || !info.thumburl) return;
        const tile = document.createElement('div');
        tile.className = 'photo-tile';
        tile.innerHTML = `<img src="${info.thumburl}" alt="Wikimedia" loading="lazy" />`;
        tile.addEventListener('click', () => {
          addElement({ type: 'image', src: info.thumburl, w: 420, h: 320, frame: 'none' });
          showToast('Photo added to canvas!');
        });
        grid.appendChild(tile);
      });
    } catch {
      grid.innerHTML = '<p class="muted-xs" style="grid-column:1/-1;">Wikimedia search requires internet. You can upload photos from your device above!</p>';
    }
  }

  // =========================================================================
  // 16. MULTI-PAGE MANAGEMENT, HD 2X EXPORT, PDF & DIRECT WHATSAPP SHARE
  // =========================================================================
  function renderPagePills() {
    const wrap = $('pagePills');
    wrap.innerHTML = '';
    state.pages.forEach((p, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'page-pill' + (idx === state.currentPageIndex ? ' active' : '');
      btn.textContent = `P${idx + 1}`;
      btn.addEventListener('click', () => {
        state.currentPageIndex = idx;
        state.selectedId = null;
        renderPagePills();
        syncSelectionUI();
        renderCanvas();
      });
      wrap.appendChild(btn);
    });
  }

  function renderOffscreenHiRes(pageIndex, scale = 2) {
    const off = document.createElement('canvas');
    off.width = state.canvasW * scale;
    off.height = state.canvasH * scale;
    const octx = off.getContext('2d');
    octx.scale(scale, scale);
    renderPageToContext(octx, state.pages[pageIndex], state.canvasW, state.canvasH, false);
    return off;
  }

  function downloadDataUrl(dataUrl, filename) {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function exportImage2x(format) {
    const off = renderOffscreenHiRes(state.currentPageIndex, 2);
    const mime = format === 'jpg' ? 'image/jpeg' : 'image/png';
    const ext = format === 'jpg' ? 'jpg' : 'png';
    downloadDataUrl(off.toDataURL(mime, 0.94), `crafta-design-2x.${ext}`);
    showToast(`HD 2x ${ext.toUpperCase()} downloaded!`);
  }

  function exportMultiPagePdf() {
    if (!window.jspdf || !window.jspdf.jsPDF) {
      showToast('jsPDF library is loading or offline. Try PNG export instead.');
      return;
    }
    const { jsPDF } = window.jspdf;
    const orient = state.canvasW >= state.canvasH ? 'l' : 'p';
    const pdf = new jsPDF({
      orientation: orient,
      unit: 'px',
      format: [state.canvasW, state.canvasH]
    });

    state.pages.forEach((_, idx) => {
      if (idx > 0) pdf.addPage([state.canvasW, state.canvasH], orient);
      const off = renderOffscreenHiRes(idx, 2);
      pdf.addImage(off.toDataURL('image/jpeg', 0.94), 'JPEG', 0, 0, state.canvasW, state.canvasH);
    });

    pdf.save('crafta-multipage-design.pdf');
    showToast(`Multi-page PDF (${state.pages.length} page${state.pages.length > 1 ? 's' : ''}) downloaded!`);
  }

  // v4: Direct WhatsApp / Mobile Share with automatic download + wa.me fallback
  async function shareToWhatsApp() {
    const off = renderOffscreenHiRes(state.currentPageIndex, 2);
    const blob = await new Promise((resolve) => off.toBlob(resolve, 'image/png'));
    const pngFile = new File([blob], 'crafta-design.png', { type: 'image/png' });

    if (navigator.canShare && navigator.canShare({ files: [pngFile] })) {
      try {
        await navigator.share({
          files: [pngFile],
          title: 'Crafta Design',
          text: 'Created with Crafta v4.1 — Minimal Indian Design Studio'
        });
        showToast('Shared successfully!');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }

    // Fallback: Download PNG + Open WhatsApp
    downloadDataUrl(off.toDataURL('image/png'), 'crafta-design.png');
    const msg = encodeURIComponent('Check out my design created with Crafta v4!');
    window.open(`https://wa.me/?text=${msg}`, '_blank', 'noopener');
    showToast('PNG downloaded! Attach it in WhatsApp.');
  }

  // =========================================================================
  // 17. MY DESIGNS, COMMUNITY SHARE & PIN-LOCKED ADMIN (1234 + BULK UPLOAD)
  // =========================================================================
  function saveCurrentDesign(customTitle) {
    const title = (customTitle || $('saveDesignTitleInput').value || 'Untitled Crafta Design').trim();
    const thumbCanvas = renderOffscreenHiRes(0, 0.35);
    const entry = {
      id: uid(),
      title,
      w: state.canvasW,
      h: state.canvasH,
      pages: JSON.parse(JSON.stringify(state.pages)),
      thumb: thumbCanvas.toDataURL('image/jpeg', 0.72),
      savedAt: Date.now()
    };
    let list = [];
    try {
      list = JSON.parse(localStorage.getItem(STORAGE_KEYS.MY_DESIGNS) || '[]');
    } catch {
      list = [];
    }
    list.unshift(entry);
    localStorage.setItem(STORAGE_KEYS.MY_DESIGNS, JSON.stringify(list.slice(0, 24)));
    renderMyDesignsList();
    renderHomeStrips();
    showToast(`Saved "${title}" to My Designs!`);
  }

  function loadSavedDesign(d) {
    openEditor();
    state.canvasW = d.w || 1080;
    state.canvasH = d.h || 1080;
    state.pages = JSON.parse(JSON.stringify(d.pages || [createEmptyPage()]));
    state.currentPageIndex = 0;
    state.selectedId = null;
    applyCanvasDimensions();
    renderPagePills();
    pushHistory();
    renderCanvas();
    closeModal('myDesignsModal');
    showToast(`Opened "${d.title}"`);
  }

  function renderMyDesignsList() {
    const listEl = $('myDesignsList');
    let list = [];
    try {
      list = JSON.parse(localStorage.getItem(STORAGE_KEYS.MY_DESIGNS) || '[]');
    } catch {
      list = [];
    }
    listEl.innerHTML = '';
    if (!list.length) {
      listEl.innerHTML = '<p class="muted-xs">No saved designs yet. Save your current canvas above!</p>';
      return;
    }
    list.forEach((d, idx) => {
      const item = document.createElement('div');
      item.className = 'design-item';
      item.innerHTML = `
        <img src="${d.thumb || ''}" alt="${d.title}" />
        <div class="design-item-foot">
          <span class="design-item-title">${d.title}</span>
          <button type="button" class="icon-btn-sm" data-del-design="${idx}">🗑️</button>
        </div>`;
      item.querySelector('img').addEventListener('click', () => loadSavedDesign(d));
      item.querySelector('[data-del-design]').addEventListener('click', (ev) => {
        ev.stopPropagation();
        list.splice(idx, 1);
        localStorage.setItem(STORAGE_KEYS.MY_DESIGNS, JSON.stringify(list));
        renderMyDesignsList();
        renderHomeStrips();
      });
      listEl.appendChild(item);
    });
  }

  function getPendingTemplates() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEYS.PENDING_TEMPLATES) || '[]');
    } catch {
      return [];
    }
  }

  function updateAdminPendingIndicators() {
    const count = getPendingTemplates().length;
    const dot = $('navAdminPendingDot');
    const badge = $('adminPendingDot');
    dot.classList.toggle('hidden', count === 0);
    badge.classList.toggle('hidden', count === 0);
    badge.textContent = String(count);
  }

  function populateSubSelect(catSelectId, subSelectId) {
    const cat = $(catSelectId).value;
    const subs = (SUBFOLDERS[cat] || ['General']).filter((s) => s !== 'All');
    const subEl = $(subSelectId);
    subEl.innerHTML = subs.map((s) => `<option value="${s}">${s}</option>`).join('');
  }

  function submitCommunityTemplate() {
    const title = $('commTitleInput').value.trim();
    const creator = $('commCreatorInput').value.trim();
    if (!title || !creator) {
      showToast('Please enter both Template Title and Your Name for credit.');
      return;
    }
    const thumb = renderOffscreenHiRes(state.currentPageIndex, 0.5).toDataURL('image/jpeg', 0.8);
    const pending = getPendingTemplates();
    pending.unshift({
      id: uid(),
      title,
      creator,
      cat: $('commCatSelect').value,
      sub: $('commSubSelect').value,
      w: state.canvasW,
      h: state.canvasH,
      bg: currentPage().bg,
      bgImage: thumb,
      elements: JSON.parse(JSON.stringify(currentPage().elements))
    });
    localStorage.setItem(STORAGE_KEYS.PENDING_TEMPLATES, JSON.stringify(pending));
    updateAdminPendingIndicators();
    closeModal('communityModal');
    showToast('Submitted! Admin will review & publish with your credit.');
  }

  function renderAdminPendingList() {
    const wrap = $('adminPendingList');
    const pending = getPendingTemplates();
    wrap.innerHTML = '';
    if (!pending.length) {
      wrap.innerHTML = '<p class="muted-xs">No pending community templates.</p>';
      return;
    }
    pending.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'pending-card';
      card.innerHTML = `
        <img src="${item.bgImage || ''}" alt="${item.title}" />
        <div class="pending-info">
          <div class="tpl-name">${item.title}</div>
          <div class="tpl-sub">By ${item.creator} • ${item.cat}/${item.sub}</div>
        </div>
        <div class="pending-actions">
          <button type="button" class="btn btn-primary btn-sm" data-approve="${idx}">✓</button>
          <button type="button" class="btn btn-outline btn-sm" data-reject="${idx}">✕</button>
        </div>`;
      card.querySelector('[data-approve]').addEventListener('click', () => {
        const custom = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_TEMPLATES) || '[]');
        custom.unshift(item);
        localStorage.setItem(STORAGE_KEYS.CUSTOM_TEMPLATES, JSON.stringify(custom));
        pending.splice(idx, 1);
        localStorage.setItem(STORAGE_KEYS.PENDING_TEMPLATES, JSON.stringify(pending));
        loadAllTemplates();
        renderTemplateGrid();
        renderAdminPendingList();
        updateAdminPendingIndicators();
        showToast(`Approved "${item.title}" with credit to ${item.creator}!`);
      });
      card.querySelector('[data-reject]').addEventListener('click', () => {
        pending.splice(idx, 1);
        localStorage.setItem(STORAGE_KEYS.PENDING_TEMPLATES, JSON.stringify(pending));
        renderAdminPendingList();
        updateAdminPendingIndicators();
        showToast('Submission removed.');
      });
      wrap.appendChild(card);
    });
  }

  async function runBulkImageUpload() {
    const files = Array.from($('bulkImageFiles').files || []);
    if (!files.length) {
      showToast('Please select one or more images first.');
      return;
    }
    const cat = $('bulkCatSelect').value;
    const sub = $('bulkSubSelect').value;
    const prefix = $('bulkTitlePrefix').value.trim() || sub;
    const fbUrl = $('firebaseEndpointInput').value.trim();
    const status = $('bulkUploadStatus');
    const custom = JSON.parse(localStorage.getItem(STORAGE_KEYS.CUSTOM_TEMPLATES) || '[]');

    for (let i = 0; i < files.length; i++) {
      status.textContent = `Uploading ${i + 1} of ${files.length}...`;
      const dataUrl = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.readAsDataURL(files[i]);
      });

      const tplObj = {
        id: uid(),
        title: `${prefix} #${i + 1}`,
        cat,
        sub,
        w: 1080,
        h: 1080,
        bg: '#ffffff',
        bgImage: dataUrl,
        creator: 'Admin Bulk',
        elements: []
      };

      // Optional Firebase REST push if URL provided
      if (fbUrl && fbUrl.startsWith('https://')) {
        try {
          await fetch(fbUrl.endsWith('.json') ? fbUrl : `${fbUrl.replace(/\/$/, '')}/templates.json`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(tplObj)
          });
        } catch {
          // Still save locally so upload never loses work
        }
      }
      custom.unshift(tplObj);
    }

    localStorage.setItem(STORAGE_KEYS.CUSTOM_TEMPLATES, JSON.stringify(custom));
    loadAllTemplates();
    renderTemplateGrid();
    renderHomeStrips();
    status.textContent = `Done! Added ${files.length} template(s) to ${cat} / ${sub}.`;
    showToast(`Bulk uploaded ${files.length} template(s)!`);
  }

  // =========================================================================
  // 18. LANGUAGE SWITCHING & MODALS & DRAWER NAVIGATION
  // =========================================================================
  function applyLanguage(lang) {
    state.lang = I18N[lang] ? lang : 'en';
    localStorage.setItem(STORAGE_KEYS.LANG, state.lang);
    const dict = I18N[state.lang];

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === state.lang);
    });
  }

  function openModal(id) {
    $(id).classList.remove('hidden');
  }
  function closeModal(id) {
    $(id).classList.add('hidden');
  }

  function openMobileDrawer() {
    $('toolDrawer').classList.add('mobile-open');
  }
  function closeMobileDrawer() {
    $('toolDrawer').classList.remove('mobile-open');
  }

  function switchTab(tabName) {
    document.querySelectorAll('.nav-tab').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-tab') === tabName);
    });
    document.querySelectorAll('.drawer-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `panel-${tabName}`);
    });
    const activeTabBtn = document.querySelector(`.nav-tab[data-tab="${tabName}"] .nav-lbl`);
    if (activeTabBtn) $('drawerTitle').textContent = activeTabBtn.textContent;
    if (tabName === 'layers') renderLayersList();
    if (window.innerWidth <= 820) openMobileDrawer();
  }

  // =========================================================================
  // 19. BUILD STATIC UI GRIDS (Swatches & Indian Stickers)
  // =========================================================================
  function renderSwatches() {
    const bindGrid = (id, onPick) => {
      const wrap = $(id);
      wrap.innerHTML = '';
      SWATCHES.forEach((hex) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'swatch';
        btn.style.background = hex;
        btn.title = hex;
        btn.addEventListener('click', () => onPick(hex));
        wrap.appendChild(btn);
      });
    };

    bindGrid('textSwatches', (hex) => {
      $('txtColorPicker').value = hex;
      const sel = selectedElement();
      if (sel && sel.type === 'text') {
        sel.color = hex;
        pushHistory();
        renderCanvas();
      }
    });

    bindGrid('bgSwatches', (hex) => {
      $('canvasBgPicker').value = hex;
      currentPage().bg = hex;
      pushHistory();
      renderCanvas();
    });

    bindGrid('brushSwatches', (hex) => {
      $('brushColorPicker').value = hex;
      state.brushColor = hex;
    });
  }

  function renderIndianStickersGrid() {
    const grid = $('indianStickersGrid');
    const primary = $('stickerPrimaryColor').value;
    const accent = $('stickerAccentColor').value;
    grid.innerHTML = '';
    INDIAN_STICKERS.forEach((st) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'sticker-item';
      const svgPreview = st.svg
        .replaceAll('{{PRIMARY}}', primary)
        .replaceAll('{{ACCENT}}', accent);
      card.innerHTML = `${svgPreview}<span>${st.name}</span>`;
      card.addEventListener('click', () => {
        addElement({
          type: 'sticker',
          stickerId: st.id,
          primary: $('stickerPrimaryColor').value,
          accent: $('stickerAccentColor').value,
          w: Math.min(st.w, state.canvasW * 0.85),
          h: Math.min(st.h, state.canvasH * 0.85)
        });
        showToast(`Added ${st.name}`);
      });
      grid.appendChild(card);
    });
  }

  // =========================================================================
  // 20. WIRE ALL EVENTS & BOOTSTRAP
  // =========================================================================
  function bindEvents() {
    // Language buttons (Home + You/Profile)
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
    });

    // Home Screen actions
    $('btnCreateBlank').addEventListener('click', () => startBlankDesign(1080, 1080));
    $('btnHomeOpenEditor').addEventListener('click', () => startBlankDesign(1080, 1080));
    $('btnHomeViewAllDesigns').addEventListener('click', () => openEditor());
    $('btnHomeInstall').addEventListener('click', triggerPwaInstall);
    $('btnInstallPwa').addEventListener('click', triggerPwaInstall);

    document.querySelectorAll('.size-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const w = Number(pill.getAttribute('data-w'));
        const h = Number(pill.getAttribute('data-h'));
        const cat = pill.getAttribute('data-cat');
        const sub = pill.getAttribute('data-sub');
        startBlankDesign(w, h);
        if (cat) {
          state.activeCat = cat;
          state.activeSub = sub || 'All';
          document.querySelectorAll('#tplCategoryTabs .chip').forEach((c) => {
            c.classList.toggle('active', c.getAttribute('data-cat') === cat);
          });
          renderSubfolderTabs();
          renderTemplateGrid();
        }
      });
    });

    document.querySelectorAll('[data-open-cat]').forEach((card) => {
      card.addEventListener('click', () => {
        const cat = card.getAttribute('data-open-cat');
        state.activeCat = cat;
        state.activeSub = 'All';
        state.tplPageCount = 1;
        openEditor();
        switchTab('templates');
        document.querySelectorAll('#tplCategoryTabs .chip').forEach((c) => {
          c.classList.toggle('active', c.getAttribute('data-cat') === cat);
        });
        renderSubfolderTabs();
        renderTemplateGrid();
      });
    });

    // Home Category Flat Pill Tabs (v4.1)
    document.querySelectorAll('[data-home-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.homeActiveCat = btn.getAttribute('data-home-cat');
        document.querySelectorAll('[data-home-cat]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        renderHomeStrips();
      });
    });

    $('btnHomeBrowseCategory').addEventListener('click', () => {
      const cat = state.homeActiveCat || 'festivals';
      state.activeCat = cat;
      state.activeSub = 'All';
      state.tplPageCount = 1;
      openEditor();
      switchTab('templates');
      document.querySelectorAll('#tplCategoryTabs .chip').forEach((c) => {
        c.classList.toggle('active', c.getAttribute('data-cat') === cat);
      });
      renderSubfolderTabs();
      renderTemplateGrid();
    });

    // Topbar
    $('btnBackHome').addEventListener('click', openHome);
    $('btnUndo').addEventListener('click', undo);
    $('btnRedo').addEventListener('click', redo);
    $('btnCanvasSize').addEventListener('click', () => openModal('sizeModal'));
    $('btnQuickSave').addEventListener('click', () => {
      renderMyDesignsList();
      openModal('myDesignsModal');
    });
    $('btnOpenExport').addEventListener('click', () => openModal('exportModal'));

    // Navigation Rail & Mobile Drawer
    document.querySelectorAll('.nav-tab').forEach((tab) => {
      tab.addEventListener('click', () => switchTab(tab.getAttribute('data-tab')));
    });
    $('btnCloseDrawer').addEventListener('click', closeMobileDrawer);

    // Templates Tab
    document.querySelectorAll('#tplCategoryTabs .chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        state.activeCat = chip.getAttribute('data-cat');
        state.activeSub = 'All';
        state.tplPageCount = 1;
        document.querySelectorAll('#tplCategoryTabs .chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        renderSubfolderTabs();
        renderTemplateGrid();
      });
    });
    $('tplSearchInput').addEventListener('input', () => {
      state.tplPageCount = 1;
      renderTemplateGrid();
    });
    $('btnLoadMoreTemplates').addEventListener('click', () => {
      state.tplPageCount++;
      renderTemplateGrid();
    });

    // Text Tab
    $('btnAddHeading').addEventListener('click', () => {
      addElement({ type: 'text', text: 'শুভ বিবাহ / Heading', fontSize: 78, font: 'Hind Siliguri', color: '#0f766e', bold: true });
    });
    $('btnAddSubheading').addEventListener('click', () => {
      addElement({ type: 'text', text: 'Subheading Text', fontSize: 48, font: 'Poppins', color: '#d97706', bold: true });
    });
    $('btnAddBody').addEventListener('click', () => {
      addElement({ type: 'text', text: 'Add your details here...', fontSize: 34, font: 'Poppins', color: '#0f172a' });
    });

    $('txtContentInput').addEventListener('input', () => {
      const sel = selectedElement();
      if (sel && sel.type === 'text') {
        sel.text = $('txtContentInput').value;
        renderCanvas();
      }
    });
    $('txtContentInput').addEventListener('change', pushHistory);

    $('txtFontSelect').addEventListener('change', () => {
      const sel = selectedElement();
      if (sel && sel.type === 'text') {
        sel.font = $('txtFontSelect').value;
        pushHistory();
        renderCanvas();
      }
    });

    $('txtSizeRange').addEventListener('input', () => {
      const val = Number($('txtSizeRange').value);
      $('txtSizeVal').textContent = val;
      const sel = selectedElement();
      if (sel && sel.type === 'text') {
        sel.fontSize = val;
        renderCanvas();
      }
    });
    $('txtSizeRange').addEventListener('change', pushHistory);

    $('btnTxtBold').addEventListener('click', () => {
      const sel = selectedElement();
      if (sel && sel.type === 'text') {
        sel.bold = !sel.bold;
        $('btnTxtBold').classList.toggle('active', sel.bold);
        pushHistory();
        renderCanvas();
      }
    });
    $('btnTxtItalic').addEventListener('click', () => {
      const sel = selectedElement();
      if (sel && sel.type === 'text') {
        sel.italic = !sel.italic;
        $('btnTxtItalic').classList.toggle('active', sel.italic);
        pushHistory();
        renderCanvas();
      }
    });
    $('btnTxtAlignLeft').addEventListener('click', () => {
      const sel = selectedElement();
      if (sel && sel.type === 'text') {
        sel.x = Math.max(sel.w / 2 + 40, state.canvasW * 0.25);
        pushHistory();
        renderCanvas();
      }
    });
    $('btnTxtAlignCenter').addEventListener('click', () => {
      const sel = selectedElement();
      if (sel && sel.type === 'text') {
        sel.x = state.canvasW / 2;
        pushHistory();
        renderCanvas();
      }
    });

    // v4: Curved Text
    $('chkCurvedText').addEventListener('change', () => {
      const sel = selectedElement();
      if (sel && sel.type === 'text') {
        sel.curved = $('chkCurvedText').checked;
        if (sel.curved && !sel.curveBend) sel.curveBend = Number($('txtCurveRange').value) || 40;
        pushHistory();
        renderCanvas();
      }
    });
    $('txtCurveRange').addEventListener('input', () => {
      const v = Number($('txtCurveRange').value);
      $('txtCurveVal').textContent = v + '%';
      const sel = selectedElement();
      if (sel && sel.type === 'text') {
        sel.curved = true;
        $('chkCurvedText').checked = true;
        sel.curveBend = v;
        renderCanvas();
      }
    });
    $('txtCurveRange').addEventListener('change', pushHistory);

    // v4: 3D Gold & Style Presets
    document.querySelectorAll('[data-text-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sel = selectedElement();
        if (!sel || sel.type !== 'text') {
          showToast('Tap a text element on the canvas first.');
          return;
        }
        sel.preset = btn.getAttribute('data-text-preset');
        pushHistory();
        renderCanvas();
      });
    });

    $('txtColorPicker').addEventListener('input', () => {
      const sel = selectedElement();
      if (sel && sel.type === 'text') {
        sel.color = $('txtColorPicker').value;
        renderCanvas();
      }
    });

    // Elements Sub-tabs
    document.querySelectorAll('.subtab').forEach((st) => {
      st.addEventListener('click', () => {
        const target = st.getAttribute('data-el-sub');
        document.querySelectorAll('.subtab').forEach((s) => s.classList.remove('active'));
        st.classList.add('active');
        document.querySelectorAll('.el-subpanel').forEach((p) => {
          p.classList.toggle('active', p.id === `elSub-${target}`);
        });
        if (target === 'qr') updateQrPreview();
      });
    });

    // Sticker recoloring
    const onStickerColorChange = () => {
      renderIndianStickersGrid();
      const sel = selectedElement();
      if (sel && sel.type === 'sticker') {
        sel.primary = $('stickerPrimaryColor').value;
        sel.accent = $('stickerAccentColor').value;
        renderCanvas();
      }
    };
    $('stickerPrimaryColor').addEventListener('input', onStickerColorChange);
    $('stickerAccentColor').addEventListener('input', onStickerColorChange);

    // QR Code Maker
    ['qrTypeSelect', 'qrMapsUrl', 'qrWaPhone', 'qrWaMsg', 'qrUpiId', 'qrUpiName', 'qrUpiAmount', 'qrWebUrl', 'qrFgColor', 'qrBgColor'].forEach((id) => {
      $(id).addEventListener('input', updateQrPreview);
      $(id).addEventListener('change', updateQrPreview);
    });
    $('btnInsertQr').addEventListener('click', insertQrOnCanvas);

    // Iconify & Shapes
    $('btnIconifySearch').addEventListener('click', searchIconify);
    $('iconifyColorPicker').addEventListener('change', () => renderIconifyIcons(DEFAULT_ICONS));
    document.querySelectorAll('[data-add-shape]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const shape = btn.getAttribute('data-add-shape');
        addElement({
          type: 'shape',
          shape,
          color: $('shapeColorPicker').value,
          w: shape === 'line' ? 540 : 280,
          h: shape === 'line' ? 10 : shape === 'pill' ? 96 : 220
        });
      });
    });
    $('shapeColorPicker').addEventListener('input', () => {
      const sel = selectedElement();
      if (sel && sel.type === 'shape') {
        sel.color = $('shapeColorPicker').value;
        renderCanvas();
      }
    });
    $('canvasBgPicker').addEventListener('input', () => {
      currentPage().bg = $('canvasBgPicker').value;
      renderCanvas();
    });

    // Photos, Frames & Magic Cutout
    $('photoUploadInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        addElement({ type: 'image', src: reader.result, originalSrc: reader.result, w: 420, h: 420, frame: 'none' });
        showToast('Photo added!');
      };
      reader.readAsDataURL(file);
      e.target.value = '';
    });

    document.querySelectorAll('.frame-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sel = selectedElement();
        if (!sel || sel.type !== 'image') {
          showToast('Select a photo on the canvas first.');
          return;
        }
        sel.frame = btn.getAttribute('data-frame');
        pushHistory();
        renderCanvas();
      });
    });

    $('bgRemoveTolerance').addEventListener('input', () => {
      $('bgRemoveTolVal').textContent = $('bgRemoveTolerance').value;
    });
    $('btnRemovePhotoBg').addEventListener('click', runMagicCutout);
    $('btnRestorePhotoBg').addEventListener('click', restoreOriginalPhoto);
    $('btnWikiSearch').addEventListener('click', () => searchWikimediaPhotos());

    // Cover / Patch Brush
    $('chkBrushMode').addEventListener('change', () => {
      state.brushMode = $('chkBrushMode').checked;
      canvas.style.cursor = state.brushMode ? 'crosshair' : 'default';
      showToast(state.brushMode ? 'Patch Brush ON — paint on canvas' : 'Patch Brush OFF');
    });
    $('brushSizeRange').addEventListener('input', () => {
      state.brushSize = Number($('brushSizeRange').value);
      $('brushSizeVal').textContent = state.brushSize;
    });
    $('brushColorPicker').addEventListener('input', () => {
      state.brushColor = $('brushColorPicker').value;
    });
    $('btnClearBrush').addEventListener('click', () => {
      currentPage().brushStrokes = [];
      pushHistory();
      renderCanvas();
    });

    // You / Profile: Brand Kit + Footer + My Designs + Community + Admin
    $('brandLogoInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const kit = loadBrandKit();
        kit.logo = reader.result;
        localStorage.setItem(STORAGE_KEYS.BRAND_KIT, JSON.stringify(kit));
        $('brandLogoPreview').src = reader.result;
        showToast('Shop logo saved!');
      };
      reader.readAsDataURL(file);
    });
    $('btnSaveBrandKit').addEventListener('click', saveBrandKit);
    $('btnInsertBrandFooter').addEventListener('click', insertShopBrandFooter);
    $('btnInsertBrandFooterText').addEventListener('click', insertShopBrandFooter);
    $('btnStageBrandFooter').addEventListener('click', insertShopBrandFooter);

    $('btnOpenMyDesigns').addEventListener('click', () => {
      renderMyDesignsList();
      openModal('myDesignsModal');
    });
    $('btnSaveCurrentDesign').addEventListener('click', () => saveCurrentDesign());

    $('btnOpenCommunityShare').addEventListener('click', () => {
      populateSubSelect('commCatSelect', 'commSubSelect');
      openModal('communityModal');
    });
    $('commCatSelect').addEventListener('change', () => populateSubSelect('commCatSelect', 'commSubSelect'));
    $('btnSubmitCommunity').addEventListener('click', submitCommunityTemplate);

    $('btnOpenAdmin').addEventListener('click', () => {
      populateSubSelect('bulkCatSelect', 'bulkSubSelect');
      $('adminPinView').classList.toggle('hidden', state.adminUnlocked);
      $('adminDashboardView').classList.toggle('hidden', !state.adminUnlocked);
      if (state.adminUnlocked) renderAdminPendingList();
      openModal('adminModal');
    });
    $('bulkCatSelect').addEventListener('change', () => populateSubSelect('bulkCatSelect', 'bulkSubSelect'));
    $('btnUnlockAdmin').addEventListener('click', () => {
      if ($('adminPinInput').value.trim() === '1234') {
        state.adminUnlocked = true;
        $('adminPinView').classList.add('hidden');
        $('adminDashboardView').classList.remove('hidden');
        renderAdminPendingList();
        showToast('Admin Portal unlocked!');
      } else {
        showToast('Incorrect PIN (default is 1234).');
      }
    });
    $('btnStartBulkUpload').addEventListener('click', runBulkImageUpload);

    // Selection Bar
    $('btnSelLayerUp').addEventListener('click', () => {
      const p = currentPage();
      const idx = p.elements.findIndex((e) => e.id === state.selectedId);
      if (idx >= 0 && idx < p.elements.length - 1) {
        [p.elements[idx], p.elements[idx + 1]] = [p.elements[idx + 1], p.elements[idx]];
        pushHistory();
        renderCanvas();
      }
    });
    $('btnSelLayerDown').addEventListener('click', () => {
      const p = currentPage();
      const idx = p.elements.findIndex((e) => e.id === state.selectedId);
      if (idx > 0) {
        [p.elements[idx], p.elements[idx - 1]] = [p.elements[idx - 1], p.elements[idx]];
        pushHistory();
        renderCanvas();
      }
    });
    $('btnSelDuplicate').addEventListener('click', () => {
      const sel = selectedElement();
      if (!sel) return;
      const copy = JSON.parse(JSON.stringify(sel));
      copy.id = uid();
      copy.x += 28;
      copy.y += 28;
      currentPage().elements.push(copy);
      state.selectedId = copy.id;
      pushHistory();
      renderCanvas();
    });
    $('btnSelCenter').addEventListener('click', () => {
      const sel = selectedElement();
      if (!sel) return;
      sel.x = state.canvasW / 2;
      sel.y = state.canvasH / 2;
      pushHistory();
      renderCanvas();
    });
    $('selOpacityRange').addEventListener('input', () => {
      const sel = selectedElement();
      if (!sel) return;
      sel.opacity = Number($('selOpacityRange').value) / 100;
      renderCanvas();
    });
    $('btnSelDelete').addEventListener('click', () => {
      const p = currentPage();
      p.elements = p.elements.filter((e) => e.id !== state.selectedId);
      state.selectedId = null;
      pushHistory();
      syncSelectionUI();
      renderCanvas();
    });

    // Multi-Page & Zoom
    $('btnAddPage').addEventListener('click', () => {
      state.pages.push(createEmptyPage('#fffdf7'));
      state.currentPageIndex = state.pages.length - 1;
      state.selectedId = null;
      renderPagePills();
      pushHistory();
      renderCanvas();
    });
    $('btnDupPage').addEventListener('click', () => {
      const copy = JSON.parse(JSON.stringify(currentPage()));
      copy.id = uid();
      state.pages.splice(state.currentPageIndex + 1, 0, copy);
      state.currentPageIndex++;
      renderPagePills();
      pushHistory();
      renderCanvas();
    });
    $('btnDelPage').addEventListener('click', () => {
      if (state.pages.length <= 1) {
        showToast('At least 1 page is required.');
        return;
      }
      state.pages.splice(state.currentPageIndex, 1);
      state.currentPageIndex = Math.max(0, state.currentPageIndex - 1);
      state.selectedId = null;
      renderPagePills();
      pushHistory();
      renderCanvas();
    });

    $('btnZoomIn').addEventListener('click', () => {
      state.zoom = Math.min(2, +(state.zoom + 0.15).toFixed(2));
      fitCanvasToViewport();
    });
    $('btnZoomOut').addEventListener('click', () => {
      state.zoom = Math.max(0.4, +(state.zoom - 0.15).toFixed(2));
      fitCanvasToViewport();
    });

    // Export & Size Modals
    $('btnShareWhatsApp').addEventListener('click', shareToWhatsApp);
    $('btnExportPng2x').addEventListener('click', () => exportImage2x('png'));
    $('btnExportJpg2x').addEventListener('click', () => exportImage2x('jpg'));
    $('btnExportPdf').addEventListener('click', exportMultiPagePdf);

    document.querySelectorAll('[data-set-size]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [w, h] = btn.getAttribute('data-set-size').split(',').map(Number);
        state.canvasW = w;
        state.canvasH = h;
        applyCanvasDimensions();
        pushHistory();
        renderCanvas();
        closeModal('sizeModal');
      });
    });
    $('btnApplyCustomSize').addEventListener('click', () => {
      const w = Math.max(300, Math.min(3000, Number($('customW').value) || 1080));
      const h = Math.max(300, Math.min(3000, Number($('customH').value) || 1080));
      state.canvasW = w;
      state.canvasH = h;
      applyCanvasDimensions();
      pushHistory();
      renderCanvas();
      closeModal('sizeModal');
    });

    // Close modals
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => closeModal(btn.getAttribute('data-close-modal')));
    });
    document.querySelectorAll('.modal').forEach((m) => {
      m.addEventListener('click', (e) => {
        if (e.target === m) m.classList.add('hidden');
      });
    });

    // Canvas pointer listeners (mouse + touch)
    canvas.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('mousemove', handlePointerMove);
    window.addEventListener('mouseup', handlePointerUp);
    canvas.addEventListener('touchstart', handlePointerDown, { passive: false });
    window.addEventListener('touchmove', handlePointerMove, { passive: false });
    window.addEventListener('touchend', handlePointerUp);

    window.addEventListener('resize', fitCanvasToViewport);
  }

  function init() {
    setupPwaManifest();
    loadAllTemplates();
    state.pages = [createEmptyPage('#fffdf7')];
    renderSwatches();
    renderIndianStickersGrid();
    renderIconifyIcons(DEFAULT_ICONS);
    renderSubfolderTabs();
    renderTemplateGrid();
    renderPagePills();
    hydrateBrandKitUI();
    updateAdminPendingIndicators();
    updateQrPreview();
    bindEvents();
    applyLanguage(state.lang);
    pushHistory();
    renderHomeStrips();
    // Start cleanly on the Welcoming Home Screen (v4)
    openHome();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
