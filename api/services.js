// api/services.js — Vercel Serverless Function
export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=3600');

  const services = [
    {
      id: 'ecommerce-store',
      category: 'store',
      icon: '🛒',
      title: 'ই-কমার্স স্টোর সেটআপ',
      titleEn: 'E-Commerce Store Setup',
      description: 'Shopify, WooCommerce, Daraz — সম্পূর্ণ স্টোর তৈরি থেকে পেমেন্ট গেটওয়ে পর্যন্ত।',
    },
    {
      id: 'automation',
      category: 'automation',
      icon: '⚡',
      title: 'বিজনেস অটোমেশন',
      titleEn: 'Business Automation',
      description: 'অর্ডার, ইনভেন্টরি, কাস্টমার সার্ভিস — সব অটোমেট করুন।',
    },
    {
      id: 'office-setup',
      category: 'office',
      icon: '🏢',
      title: 'অফিস সেটআপ ও স্টাফিং',
      titleEn: 'Office Setup & Staffing',
      description: 'আপনার ই-কমার্স অফিস গড়ে তুলুন — লেআউট, সফটওয়্যার, টিম নিয়োগ।',
    },
    {
      id: 'digital-marketing',
      category: 'marketing',
      icon: '📢',
      title: 'ডিজিটাল মার্কেটিং',
      titleEn: 'Digital Marketing',
      description: 'Facebook Ads, Google Ads, SEO — টার্গেটেড ক্যাম্পেইন যা বিক্রি বাড়ায়।',
    },
    {
      id: 'training',
      category: 'training',
      icon: '🎓',
      title: 'ই-কমার্স ট্রেনিং',
      titleEn: 'E-Commerce Training',
      description: 'শিখুন কিভাবে ই-কমার্স বিজনেস চালাতে হয় — লাইভ ও রেকর্ডেড কোর্স।',
    },
    {
      id: 'branding',
      category: 'branding',
      icon: '🎨',
      title: 'ব্র্যান্ডিং ও ডিজাইন',
      titleEn: 'Branding & Design',
      description: 'লোগো, প্যাকেজিং, ওয়েবসাইট — আপনার ব্র্যান্ডকে প্রফেশনাল করুন।',
    },
  ];

  return res.status(200).json({ services });
}
