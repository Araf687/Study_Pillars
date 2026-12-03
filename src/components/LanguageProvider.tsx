"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { InputHTMLAttributes } from "react";

export type Language = "en" | "bn";

const translations: Record<string, string> = {
  "মূল মেনু": "Main menu",
  "মূল অংশে যান": "Skip to main content",
  "কোর্স": "Courses",
  "কোর্সসমূহ": "Courses",
  "বৈশিষ্ট্য": "Features",
  "মেন্টর": "Mentors",
  "অভিভাবক": "Parents",
  "ব্লগ": "Blog",
  "ভর্তি চলছে": "Admissions Open",
  "ভর্তির তথ্য নাও": "Get admission information",
  "ভর্তির তথ্য চাই": "Request Admission Information",
  "ভর্তির তথ্য": "Admission Information",
  "ভর্তির ও যোগাযোগ": "Admission & Contact",
  "কল": "Call",
  "কল করো:": "Call:",
  "দ্রুত যোগাযোগ": "Quick contact",
  "ফুটার মেনু": "Footer menu",
  "দ্রুত লিংক": "Quick links",
  "যোগাযোগ": "Contact",
  "ফেসবুক পেজ": "Facebook page",
  "YouTube চ্যানেল": "YouTube channel",
  "সর্বস্বত্ব সংরক্ষিত।": "All rights reserved.",
  "আজই ভর্তির তথ্য নাও": "Get admission information today",
  "ইংরেজি ও আইসিটিতে": "Build a strong foundation in",
  "গড়ে তোলো ": "",
  "মজবুত ভিত্তি": "English and ICT",
  "ইংরেজি ও আইসিটিতে গড়ে তোলো মজবুত ভিত্তি": "Build a strong foundation in English and ICT",
  "এইচএসসি ২০২৬–২৭ শিক্ষাবর্ষ": "HSC Academic Year 2026–27",
  "পড়বো শুধু পরীক্ষার জন্য নয়, বুঝবো বাস্তব জীবনের জন্য।": "Learn not just for exams, but to understand the real world.",
  "যেখানে শুধু পড়ানো হয় না, বোঝানো হয় বাস্তবতার আলোকে।": "We don't just teach; we make learning meaningful through real-world examples.",
  "ভর্তি চলছে · নতুন ব্যাচ": "Admissions Open · New Batch",
  "কনসেপ্ট-ভিত্তিক ক্লাস": "Concept-based classes",
  "ইঞ্জিনিয়ার আইসিটি শিক্ষক": "ICT taught by engineers",
  "হাতে-কলমে প্র্যাকটিক্যাল": "Hands-on practical learning",
  "গ্রামার থেকে রাইটিং, এইচটিএমএল থেকে সি প্রোগ্রামিং — প্রতিটি অধ্যায় বুঝে, হাতে-কলমে।": "From grammar and writing to HTML and C programming—understand every chapter through hands-on learning.",
  "কোর্সগুলো দেখো": "Explore courses",
  "এই অবস্থাগুলো কি তোমার সাথেও মেলে?": "Does any of this sound familiar?",
  "মুখস্থ নয়, এবার ": "Stop memorizing. Start ",
  "বুঝে শেখো।": "understanding.",
  "ICT আর English-এ অনেক শিক্ষার্থীই আটকে যায়। দুর্বলতা থাকা স্বাভাবিক — কিন্তু সঠিক গাইডেন্স না পেলে গ্যাপটা বাড়তেই থাকে।": "Many students struggle with ICT and English. Gaps are normal—but without the right guidance, they can grow.",
  "প্রশ্ন একটু ঘুরলেই আটকে যাও?": "Get stuck when a question is phrased differently?",
  "উত্তর মুখস্থ আছে, কিন্তু প্রশ্নের ধরন বদলালে কী লিখবে বুঝতে পারো না।": "You have memorized answers, but don't know what to write when a question changes.",
  "Programming মানেই ভয়?": "Does programming feel intimidating?",
  "C, HTML-এর কোড মুখস্থ করো, কিন্তু লজিকটা কেন এমন — সেটা কেউ বোঝায়নি।": "You memorize C and HTML code, but nobody explains the logic behind it.",
  "Grammar-এর নিয়ম আছে, ব্যবহার নেই?": "Know grammar rules but struggle to use them?",
  "Tense, Voice-এর রুল জানো, কিন্তু নিজে একটা সঠিক বাক্য লিখতে গেলে দ্বিধা লাগে।": "You know tense and voice rules, but hesitate when writing a sentence yourself.",
  "কোথা থেকে শুরু করবে বুঝছো না?": "Not sure where to start?",
  "আগের দুর্বলতা জমে জমে এখন পুরো বিষয়টাই কঠিন মনে হয়।": "Past learning gaps can make the whole subject feel difficult.",
  "তাই আমরা দোষ দিই না — পদ্ধতিটা বদলাই। আগে বোঝাই ": "We don't blame you—we change the approach. First we explain ",
  "কেন": "why",
  "তারপর ": "then ",
  "কী": "what",
  "বাস্তবে": "in real life",
  "ইন্ডাস্ট্রিতে কাজ করা ইঞ্জিনিয়ারদের কাছে আইসিটি শেখার সুযোগ": "Learn ICT from engineers working in the industry",
  "কনসেপ্ট-ভিত্তিক ক্লাস — আগে বোঝা, তারপর অনুশীলন": "Concept-based classes—understand first, then practice",
  "এইচটিএমএল, সি প্রোগ্রামিং ও লজিক গেটে হাতে-কলমে প্র্যাকটিক্যাল": "Hands-on practice with HTML, C programming, and logic gates",
  "ওয়েবসাইট, প্রোগ্রাম ও নেটওয়ার্কের রিয়েল-ওয়ার্ল্ড ডেমো": "Real-world demonstrations of websites, programs, and networks",
  "গ্রামার থেকে রাইটিং — ইংরেজির প্রতিটি টপিক ধাপে ধাপে": "Step-by-step English lessons, from grammar to writing",
  "ছোট ব্যাচে প্রত্যেক শিক্ষার্থীর প্রতি আলাদা মনোযোগ": "Personal attention for every student in small batches",
  "প্রতি অধ্যায় শেষে লিখিত পরীক্ষা ও মূল্যায়ন": "Written tests and assessment after every chapter",
  "বোর্ড প্রশ্ন ও মডেল টেস্টে নিয়মিত অনুশীলন": "Regular practice with board questions and model tests",
  "সহজ ভাষায় তৈরি হ্যান্ডনোট ও লেকচার শিট": "Easy-to-follow handouts and lecture notes",
  "অভিভাবককে নিয়মিত অগ্রগতি জানানোর ব্যবস্থা": "Regular progress updates for parents",
  "অভিভাবকদের জন্য": "For parents",
  "ভর্তির আগেই দেখে নাও": "See how we teach before enrolling",
  "আমাদের YouTube চ্যানেল আর Facebook পেজে সাজেশন ভিডিও ও ক্লাসের অংশ নিয়মিত দেওয়া হয়।": "We regularly share lesson clips and exam guidance on YouTube and Facebook.",
  "আমরা কীভাবে পড়াই, ফ্রিতে দেখো": "See how we teach—for free",
  "আমরা দিই পরিষ্কার পদ্ধতি, নিয়মিত গাইডেন্স আর সৎ ফিডব্যাক — যেটা ভালো ফলাফলের আসল ভিত্তি।": "We provide a clear plan, regular guidance, and honest feedback—the real foundations of good results.",
  "আপনার সন্তানের পড়াশোনা নিয়ে আমরা সিরিয়াস": "We take your child's education seriously",
  "সন্তানের রেজাল্ট নিয়ে দুশ্চিন্তা স্বাভাবিক। আমরা চাই সে বিষয়গুলো সত্যিই বুঝুক — যাতে পরীক্ষায় তো বটেই, ভবিষ্যতেও কাজে লাগে।": "It's natural to worry about your child's results. We want them to truly understand what they learn—so it helps in exams and beyond.",
  "আমাদের পদ্ধতি": "Our approach",
  "যে ৪টি পিলারের উপর দাঁড়িয়ে তোমার বোঝা": "Four pillars that build understanding",
  "আমাদের লোগোর টর্চের হাতলটাই একটা পিলার — যেটা ধরে রাখে বোঝার আলো। প্রতিটা ক্লাস দাঁড়িয়ে থাকে এই চারটি পিলারের উপর।": "The torch handle in our logo represents a pillar holding up the light of understanding. Every class is built on these four pillars.",
  "তোমার বোঝা ও আত্মবিশ্বাস": "Your understanding and confidence",
  "আমাদের বৈশিষ্ট্যসমূহ": "What makes us different",
  "কেন Study Pillars?": "Why Study Pillars?",
  "ভালো ফলাফলের জন্য যা দরকার — বোঝা, অনুশীলন আর নিয়মিত যাচাই — সবই এক জায়গায়।": "Everything you need for better results—understanding, practice, and regular assessment—in one place.",
  "আমাদের মেন্টর": "Our mentors",
  "ক্লাসরুমে ইন্ডাস্ট্রির অভিজ্ঞতা": "Industry experience in the classroom",
  "আমাদের আইসিটি মেন্টররা বর্তমানে প্রযুক্তি খাতে কাজ করছেন। তাই বইয়ের প্রতিটা অধ্যায় বাস্তবে কোথায় ব্যবহার হয় — সেটা তারা নিজের কাজ থেকেই দেখাতে পারেন।": "Our ICT mentors work in the technology industry and show how each chapter is applied in their work.",
  "আইসিটি মেন্টরদের কাজের ক্ষেত্র": "Our ICT mentors' fields",
  "পরিষ্কার পদ্ধতি": "A clear plan",
  "কোন অধ্যায় কবে, কীভাবে পড়ানো হবে — শুরুতেই জানিয়ে দেওয়া হয়।": "You'll know from the start what we'll teach and when.",
  "প্রতি অধ্যায় শেষে পরীক্ষা": "Tests after every chapter",
  "লিখিত পরীক্ষা, বোর্ড প্রশ্ন ও মডেল টেস্টে কোথায় দুর্বলতা, কোথায় উন্নতি — নিয়মিত যাচাই।": "Written tests, board questions, and model tests help track strengths and progress.",
  "নিয়মিত অগ্রগতি জানানো": "Regular progress updates",
  "সন্তানের অগ্রগতি অভিভাবককে নিয়মিত জানানো হয়; যেকোনো প্রশ্নে মেন্টরদের সাথে সরাসরি কথা বলতে পারবেন।": "Parents receive regular updates and can speak directly with mentors whenever they have questions.",
  "মিরপুরে আমাদের ক্যাম্পাসে এসে সরাসরি কথা বলো": "Visit our Mirpur campus and talk to us in person",
  "তোমার ভবিষ্যতের ভিত্তি গড়ার প্রথম ধাপ": "The first step toward building your future",
  "এখানেই।": "starts here.",
  "HSC ইংরেজি (১ম ও ২য় পত্র) এবং HSC আইসিটি (৬টি অধ্যায়, প্র্যাকটিক্যালসহ)। HSC ১ম ও ২য় বর্ষ — দুই বর্ষের শিক্ষার্থীরাই ভর্তি হতে পারবে।": "HSC English (Papers 1 & 2) and HSC ICT (all 6 chapters, including practicals). Students in both HSC years can enroll.",
  "অবশ্যই। আমরা বেসিক থেকে শুরু করি এবং কনসেপ্ট পরিষ্কার না হওয়া পর্যন্ত এগোই না। দুর্বলতা থাকা স্বাভাবিক — সঠিক পদ্ধতিতে সেটা কাটানো যায়।": "Absolutely. We start with the basics and make sure concepts are clear before moving on. Gaps are normal and can be overcome with the right approach.",
  "পারবে। আমরা সিনট্যাক্স মুখস্থ না করিয়ে আগে লজিকটা বোঝাই — প্রতিদিনের উদাহরণ দিয়ে। লজিক বুঝলে কোড লেখা সহজ হয়ে যায়।": "Yes. We explain the logic with everyday examples before teaching syntax. Once you understand the logic, writing code becomes easier.",
  "না। কেউ সৎভাবে এমন গ্যারান্টি দিতে পারে না। আমরা নিশ্চিত করি পরিষ্কার পদ্ধতি, নিয়মিত প্র্যাকটিস ও গাইডেন্স — বাকিটা শিক্ষার্থী আর আমাদের যৌথ পরিশ্রম।": "No. No one can honestly guarantee that. We provide a clear plan, regular practice, and guidance—the rest depends on our shared effort.",
  "কনসেপ্ট আগে": "Concepts first",
  "উত্তর কী — তার আগে বোঝাই কেন এমন হয়।": "Understand why it works before learning the answer.",
  "বাস্তব উদাহরণ": "Real-world examples",
  "প্রতিটা টপিক মিলিয়ে দেখাই বাস্তব প্রযুক্তি ও জীবনের সাথে।": "Connect every topic to real technology and everyday life.",
  "নিয়মিত প্র্যাকটিস": "Regular practice",
  "ক্লাসের পর প্র্যাকটিস ও পরীক্ষা — বোঝাটা পাকা করতে।": "Practice and tests after class to reinforce learning.",
  "Doubt solving": "Doubt solving",
  "প্রশ্ন করতে লজ্জা নেই। না বোঝা পর্যন্ত আবার বোঝানো।": "Ask without hesitation. We'll explain until it's clear.",
  "যে পরিবর্তনটা আমরা দেখতে চাই": "The change we want to see",
  "বিভ্রান্তি": "Confusion",
  "পরিষ্কার বোঝা": "Clear understanding",
  "মুখস্থ": "Memorization",
  "কনসেপ্ট": "Concepts",
  "ভয়": "Fear",
  "আত্মবিশ্বাস": "Confidence",
  "শুধু থিওরি": "Theory only",
  "প্র্যাকটিক্যাল": "Practical skills",
  "HTML মানে কিছু ট্যাগ — <h1>, <p>, <a>, <table> — মুখস্থ করে পরীক্ষায় লেখা।": "HTML means memorizing tags like <h1>, <p>, <a>, and <table> to write in exams.",
  "এই ট্যাগগুলো দিয়েই তৈরি হয় প্রতিটা ওয়েবসাইট — তুমি এই মুহূর্তে যে পেজটা দেখছো, সেটাও।": "These tags build every website—including the page you're viewing right now.",
  "টেবিল, রো, কলাম, Primary Key — বইয়ের একটা ডায়াগ্রাম আর কিছু সংজ্ঞা।": "Tables, rows, columns, and primary keys—a diagram and a few definitions in a book.",
  "bKash-এর লেনদেন, ফেসবুকের পোস্ট, স্কুলের রেজাল্ট — সব তথ্য এভাবেই ডাটাবেসে জমা থাকে আর মুহূর্তে খুঁজে আনা হয়।": "bKash transactions, Facebook posts, and school results are stored in databases and retrieved instantly.",
  "Topology-র নাম — Bus, Star, Ring, Mesh — আর তাদের সুবিধা-অসুবিধার তালিকা।": "Topology names—Bus, Star, Ring, Mesh—and a list of their pros and cons.",
  "তোমার বাসার Wi-Fi রাউটার ঠিক এই Star Topology-তেই ফোন, ল্যাপটপ, টিভিকে যুক্ত রাখে।": "Your home Wi-Fi router uses this Star Topology to connect phones, laptops, and TVs.",
  "if-else, loop-এর সিনট্যাক্স মুখস্থ, আর কিছু প্রোগ্রাম হুবহু লিখে আসা।": "Memorizing if-else and loop syntax, then reproducing programs word for word.",
  "রেজাল্ট দেখার সাইটে তোমার নম্বর থেকে গ্রেড বের করে ঠিক এই লজিক — লজিক বুঝলে যেকোনো প্রোগ্রাম নিজেই লিখতে পারবে।": "A results website uses this logic to calculate your grade. Understand the logic and you can write programs yourself.",
  "Tense-এর ১২টা রুল, Right form of verbs, আর মুখস্থ করা Paragraph।": "Twelve tense rules, right forms of verbs, and memorized paragraphs.",
  "একটা প্রফেশনাল ইমেইল, ভার্সিটির ভাইভা বা চাকরির ইন্টারভিউ — সঠিক Tense আর শব্দ দিয়ে নিজের কথা আত্মবিশ্বাসের সাথে বলা।": "Write professional emails and speak confidently in university and job interviews using the right words and tenses.",
  "নম্বর দাও": "Enter a score",
  "গ্রেড": "Grade",
  "রাউটারের সাথে যুক্ত ডিভাইস": "Devices connected to a router",
  "Star Topology:\n  সব ডিভাইস → একটি Hub/Switch": "Star Topology:\n  All devices → one Hub/Switch",
  "HSC English & ICT — পূর্ণ প্রস্তুতি": "HSC English & ICT — Complete Preparation",
  "HSC ১ম ও ২য় বর্ষের শিক্ষার্থীদের জন্য — কনসেপ্ট, বাস্তব উদাহরণ আর নিয়মিত অনুশীলনে পুরো সিলেবাস।": "For HSC students in both years—with concepts, real-world examples, and regular practice across the full syllabus.",
  "গ্রামার, রাইটিং ও রিডিং কম্প্রিহেনশন — পূর্ণ প্রস্তুতি": "Complete preparation in grammar, writing, and reading comprehension",
  "Grammar — একদম বেসিক থেকে": "Grammar—from the very basics",
  "Tense, Voice, Narration, Right form — নিয়ম কেন, সেটা বুঝে": "Tense, voice, narration, and verb forms—understand why the rules work",
  "Vocabulary ও Sentence making": "Vocabulary and sentence building",
  "নিজের কথা নিজের ভাষায় সঠিকভাবে লেখা": "Express yourself clearly in your own words",
  "Reading Comprehension": "Reading comprehension",
  "প্যাসেজ পড়ে দ্রুত মূল তথ্য বের করা": "Quickly find key information in a passage",
  "Writing — Paragraph, Letter, Email, Story": "Writing—paragraphs, letters, emails, and stories",
  "মুখস্থ নয়, নিজে লেখার কাঠামো শেখা": "Learn how to write for yourself instead of memorizing",
  "English শুধু পরীক্ষার বিষয় নয় — উচ্চশিক্ষা, ফ্রিল্যান্সিং, ইন্টারভিউ আর প্রফেশনাল যোগাযোগের মূল দক্ষতা।": "English is more than an exam subject—it is essential for higher education, freelancing, interviews, and professional communication.",
  "১": "1",
  "২": "2",
  "৩": "3",
  "৪": "4",
  "৫": "5",
  "৬": "6",
  "তথ্য ও যোগাযোগ প্রযুক্তি: বিশ্ব ও বাংলাদেশ প্রেক্ষিত": "Information and Communication Technology: Global and Bangladesh perspectives",
  "AI, রোবটিক্স, Cloud — আজকের প্রযুক্তি কীভাবে কাজ করে": "AI, robotics, and cloud—how today's technology works",
  "কমিউনিকেশন সিস্টেম ও নেটওয়ার্কিং": "Communication systems and networking",
  "Wi-Fi, মোবাইল নেটওয়ার্ক, রাউটার": "Wi-Fi, mobile networks, and routers",
  "সংখ্যা পদ্ধতি ও ডিজিটাল ডিভাইস": "Number systems and digital devices",
  "Logic Gate হাতে-কলমে — কম্পিউটার কেন 0 আর 1 বোঝে": "Hands-on logic gates—why computers understand 0s and 1s",
  "ওয়েব ডিজাইন পরিচিতি ও HTML": "Introduction to web design and HTML",
  "নিজের হাতে একটা ওয়েবপেজ বানানো": "Build a webpage yourself",
  "প্রোগ্রামিং ভাষা (C)": "Programming language (C)",
  "লজিক বানানো — মুখস্থ নয়": "Build logic—don't memorize",
  "ডেটাবেজ ম্যানেজমেন্ট সিস্টেম": "Database management systems",
  "অ্যাপ কীভাবে তথ্য জমা রাখে ও খোঁজে": "How apps store and retrieve information",
  "বাস্তবে:": "In practice:",
  "প্র্যাকটিক্যালসহ — পড়াবেন ইন্ডাস্ট্রিতে কাজ করা ইঞ্জিনিয়াররা": "Including practicals, taught by engineers working in the industry",
  "ইংরেজি ও আইসিটি একসাথে নিলে বিশেষ সুবিধা": "Special benefits when you enroll in both English and ICT",
  "মেধাবী ও অসচ্ছল শিক্ষার্থীদের জন্য বিশেষ বিবেচনা": "Special consideration for meritorious students with financial need",
  "ছোট ব্যাচ": "Small batches",
  "আমরা GPA-5-এর গ্যারান্টি দিই না।": "We don't guarantee a GPA-5.",
  "চাইলে আগে একটা ফ্রি ডেমো ক্লাসও করতে পারো।": "You can also attend a free demo class first.",
  "WhatsApp-এ মেসেজটা পাঠিয়ে দাও — আমরা দ্রুত উত্তর দেব।": "Send us the message on WhatsApp and we'll reply soon.",
  "আরও দ্রুত জানতে সরাসরি কল করো:": "For a faster response, call us directly:",
  "মেসেজ পাঠাও": "Send a message",
  "পেজে মেসেজ দাও": "Message the page",
  "আমাদের ঠিকানা": "Our address",
  "Google Map-এ দেখো →": "View on Google Maps →",
  "আমি ভর্তির তথ্য জানতে চাই।": "I would like to know about admission.",
  "বই থেকে": "From books",
  "বইয়ে যা পড়ো": "What you learn in books",
  "বাস্তবে যা হয়": "How it works in real life",
  "Study Pillars-এর পার্থক্য": "The Study Pillars difference",
  "যা পড়ছো, সেটা বাস্তবে কোথায় কাজে লাগে — এটা জানলে পড়াটা আর মুখস্থ থাকে না, বোঝা হয়ে যায়। একটা বিষয় বেছে নিয়ে দেখো।": "See where what you learn is used in real life. Choose a subject and explore.",
  "বিষয় বেছে নাও": "Choose a subject",
  "শিক্ষার্থী": "Student",
  "বই থেকে বাস্তবে": "From Books to Reality",
  "প্রশ্নোত্তর": "Frequently asked questions",
  "তোমার মনে যা প্রশ্ন আছে": "Questions you may have",
  "কোন কোন বিষয় পড়ানো হয়?": "Which subjects do you teach?",
  "আমি ICT / English-এ খুব দুর্বল, আগের পরীক্ষায় খারাপ করেছি। আমার জন্য কি এই কোর্স?": "I'm weak in ICT / English and did poorly in exams. Is this course right for me?",
  "আগে কখনো Programming করিনি, বুঝতে পারব?": "I've never programmed before. Can I still learn?",
  "কোচিং সেন্টার কোথায়?": "Where is the coaching center?",
  "একটি ব্যাচে কতজন থাকে, সপ্তাহে কয় দিন ক্লাস?": "How many students are in a batch, and how many classes are held each week?",
  "ইংরেজি আর আইসিটি একসাথে নিলে কোনো সুবিধা আছে?": "Is there a benefit to taking English and ICT together?",
  "আপনারা কি GPA-5 এর গ্যারান্টি দেন?": "Do you guarantee a GPA-5?",
  "ভর্তি হবো কীভাবে?": "How do I enroll?",
  "ভর্তি ও যোগাযোগ": "Admission & contact",
  "শুরু করতে চাও? আমাদের জানাও": "Ready to get started? Get in touch",
  "নাম আর নম্বর দাও — আমরা যোগাযোগ করে ব্যাচ, সময় ও ভর্তির সব তথ্য জানিয়ে দেব।": "Share your name and number. We'll contact you with batch, schedule, and admission details.",
  "তোমার নাম লেখো।": "Please enter your name.",
  "সঠিক মোবাইল নম্বর দাও (যেমন: 017XXXXXXXX)।": "Enter a valid mobile number (e.g. 017XXXXXXXX).",
  "ধন্যবাদ,": "Thank you,",
  "আবার পূরণ করো": "Fill it in again",
  "কোন বিষয়?": "Which subject?",
  "কোন বর্ষে পড়ো?": "Which year are you in?",
  "দুটোই": "Both",
  "HSC ১ম বর্ষ": "HSC 1st Year",
  "HSC ২য় বর্ষ": "HSC 2nd Year",
  "তোমার নাম": "Your name",
  "যেমন: রাফি আহমেদ": "e.g. Rafi Ahmed",
  "মোবাইল নম্বর": "Mobile number",
  "তোমার তথ্য শুধু ভর্তি-সংক্রান্ত যোগাযোগের জন্য ব্যবহার করা হবে।": "Your information will only be used for admission-related communication.",
  "সরাসরি কল": "Call us",
  "শীঘ্রই নতুন লেখা আসছে": "New posts coming soon",
  "তুমি দুর্বল নও, হয়তো শেখার পদ্ধতিটাই তোমার জন্য সঠিক ছিল না।": "You are not weak; perhaps the way you were taught was not right for you.",
  "মিরপুর ১৩, ঢাকা": "Mirpur 13, Dhaka",
  "হারম্যান মেইনার কলেজের কাছে": "Near Hermann Gmeiner College",
  "ফোন নম্বর": "Phone number",
  "ব্যাচ সাইজ": "Batch size",
  "সপ্তাহে কত দিন": "Days per week",
  "সময়": "Duration",
  "বিস্তারিত": "Details",
  "দিন": "Days",
  "তারিখ": "Date",
  "ব্যাচের নাম": "Batch name",
  "নতুন ব্যাচ": "New batch",
  "ক্লাসের দিন": "Class days",
  "ভর্তি শুরু": "Enrollment starts",
  "ব্যাচ ও সময়সূচি": "Batch & schedule",
  "HSC English & ICT": "HSC English & ICT",
  "কোর্স ০১": "COURSE 01",
  "কোর্স ০২": "COURSE 02",
  "এইচএসসি ইংরেজি": "HSC English",
  "এইচএসসি আইসিটি": "HSC ICT",
  "১ম ও ২য় পত্র": "Papers 1 & 2",
  "৬টি অধ্যায়ই, পূর্ণ সিলেবাস": "All 6 chapters, full syllabus",
  "ইংরেজি কোর্সে ভর্তির তথ্য নাও": "Enquire about the English course",
  "আইসিটি কোর্সে ভর্তির তথ্য নাও": "Enquire about the ICT course",
  "হোম": "Home",
  "কী খুঁজছো?": "What are you looking for?",
  "খুঁজুন": "Search",
  "সব লেখা": "All posts",
  "সাম্প্রতিক লেখা": "Recent posts",
  "কোনো লেখা মেলেনি": "No posts found",
  "অন্য শব্দ দিয়ে খুঁজে দেখো।": "Try searching with different words.",
  "আমাদের Facebook পেজ আর YouTube চ্যানেলে চোখ রাখো।": "Follow us on Facebook and YouTube.",
  "এই লেখায়": "In this article",
  "শেয়ার": "Share",
  "লিংক কপি করুন": "Copy link",
  "বন্ধ করুন": "Close",
  "সব দেখুন": "See all",
  "মেনু বন্ধ করুন": "Close menu",
  "মেনু খুলুন": "Open menu",
  "C প্রোগ্রাম: a + b যোগফল প্রিন্ট করে": "C program that prints the sum of a + b",
};
const extraTranslations: Record<string, string> = {
  "Study Pillars ব্লগ": "Study Pillars Blog",
  "বইয়ের বাইরের": "Learning beyond",
  "শেখা": "books",
  "শেখা,": "books,",
  "বাস্তবের গল্প।": "stories from the real world.",
  "ICT আর English শেখার টিপস, বাস্তব উদাহরণ, পরীক্ষার প্রস্তুতি আর অভিভাবকদের জন্য পরামর্শ।": "Tips for learning ICT and English, real-world examples, exam preparation, and advice for parents.",
  "ক্যাটাগরি": "Categories",
  "✦ ফিচার্ড": "✦ Featured",
  "পড়ো": "Read",
  "টি লেখা পাওয়া গেছে": "posts found",
  "এই লেখায় যা আছে": "In this article",
  "লেখাটি কাজে লাগলে বন্ধুদের সাথে শেয়ার করো": "If you found this helpful, share it with a friend.",
  "ICT আর English শিখতে চাও": "Want to learn ICT and English",
  "বাস্তবের আলোকে?": "through real-world examples?",
  "আরও পড়ো": "Read more",
  "Facebook-এ শেয়ার": "Share on Facebook",
  "WhatsApp-এ শেয়ার": "Share on WhatsApp",
  "লেখা পাওয়া যায়নি": "Post not found",
  "মিনিটে পড়া": "min read",
  "এই পাতাটি খুঁজে পাওয়া যায়নি": "This page could not be found",
  "লিংকটি ভুল হতে পারে, অথবা পাতাটি সরিয়ে ফেলা হয়েছে।": "The link may be incorrect, or the page may have been removed.",
  "হোমপেজে যাও": "Go to homepage",
  "ব্লগ পড়ো": "Read the blog",
  "ছবি": "Image",
};

const LanguageContext = createContext<{
  language: Language;
  toggleLanguage: () => void;
  t: (text: string) => string;
} | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    const savedLanguage = window.localStorage.getItem("study-pillars-language");
    if (savedLanguage === "bn" || savedLanguage === "en") setLanguage(savedLanguage);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.body.classList.toggle("font-bangla", language === "bn");
    document.body.classList.toggle("font-display", language === "en");
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((currentLanguage) => {
      const nextLanguage = currentLanguage === "en" ? "bn" : "en";
      window.localStorage.setItem("study-pillars-language", nextLanguage);
      return nextLanguage;
    });
  };

  const t = (text: string) => {
    if (language === "bn") return text;
    const translated =
      translations[text] ??
      extraTranslations[text] ??
      text.replace(/\[([^\]]+)\]/g, (_, label: string) => `[${translations[label] ?? extraTranslations[label] ?? label}]`);
    return translated.replace(/[০-৯]/g, (digit) => String("০১২৩৪৫৬৭৮৯".indexOf(digit)));
  };

  return <LanguageContext.Provider value={{ language, toggleLanguage, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
  return context;
}

export function SkipLink() {
  const { t } = useLanguage();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-brand-amber focus:px-4 focus:py-2 focus:text-navy-950"
    >
      {t("মূল অংশে যান")}
    </a>
  );
}

export function LanguageText({ text }: { text: string }) {
  const { t } = useLanguage();
  return t(text);
}

export function LanguageInput({
  placeholderText,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { placeholderText: string }) {
  const { t } = useLanguage();
  return <input {...props} placeholder={t(placeholderText)} />;
}
