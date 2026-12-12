# NILIMESH SMART BANGLA AND ENGLISH WRITER — V4

## GitHub Pages-এ আপলোড
1. ZIP ফাইলটি Extract করুন।
2. Extract করা ফোল্ডারের ভেতরের সব ফাইল ও `icons` ফোল্ডার GitHub repository-এর root-এ Upload করুন (ZIP ফাইলটি একা নয়)।
3. একই নামের পুরোনো ফাইল Replace করে Commit changes দিন।
4. Repository → Settings → Pages-এ গিয়ে Deploy from a branch, `main`, `/(root)` নির্বাচন করে Save করুন।
5. HTTPS GitHub Pages ঠিকানা Chrome-এ খুলে কিছুক্ষণ অপেক্ষা করুন; পরে Chrome menu থেকে Install app দেখুন।

## V4 সুবিধা
- V3-এর বাংলা/ইংরেজি এডিটর, ফন্ট, তালিকা, কলাম, টেবিল, ভয়েস টাইপিং, PDF/Print, HTML ও DOCX export।
- Header/Footer লেখা, ছবি/লোগো যোগ, শব্দ ও অক্ষর গণনা।
- JSON backup ও restore।
- Undo/Redo browser editing history controls।
- PWA manifest ও versioned service worker cache (V4)।

## গুরুত্বপূর্ণ
- ডকুমেন্ট ও আপলোড করা ফন্ট একই ব্রাউজার/ডিভাইসে স্থানীয়ভাবে থাকে। নিয়মিত JSON backup নিন।
- DOCX export-এর জন্য ইন্টারনেট প্রয়োজন; এতে মূলত plain text যায়, সব rich formatting/table/layout অক্ষুণ্ণ থাকে না।
- Print dialog-এ PDF নির্বাচন করুন। Chrome-এর পৃষ্ঠা নম্বর/print margin support ভিন্ন হতে পারে।
- Chrome-এ Install app না এলে Pages URL অবশ্যই HTTPS হতে হবে, সব ফাইল root-এ থাকতে হবে এবং service worker সফলভাবে চালু হতে হবে।
