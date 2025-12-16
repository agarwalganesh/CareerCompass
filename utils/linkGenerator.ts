export const generateSmartLink = (platform: string, title: string, company: string): string => {
  // 1. Query ko saaf karo (zyada lamba na ho)
  const safeTitle = title.split('(')[0].trim(); // Brackets hata do
  const exactQuery = encodeURIComponent(`${company} ${safeTitle}`.trim());
  const simpleQuery = encodeURIComponent(safeTitle.trim());

  // Platform ka naam chhota kar lo check karne ke liye
  const p = platform.toLowerCase();

  // --- 🟢 DIRECT LINKS (Jo pakka chalte hain) ---
  if (p.includes('linkedin')) {
    return `https://www.linkedin.com/jobs/search/?keywords=${exactQuery}`;
  }
  
  if (p.includes('google scholar')) {
    return `https://scholar.google.com/scholar?q=${simpleQuery}`;
  }

  if (p.includes('google books')) {
    return `https://www.google.com/search?tbm=bks&q=${simpleQuery}`;
  }

  if (p.includes('unstop')) {
     return `https://unstop.com/search?q=${exactQuery}&menu=opportunities`;
  }

  if (p.includes('internshala')) {
     // Internshala ka keyword search
     return `https://internshala.com/internships/keywords-${exactQuery}`;
  }

  if (p.includes('ycombinator') || p.includes('wellfound')) {
      return `https://www.ycombinator.com/jobs?q=${exactQuery}`;
  }

  // --- 🟡 GOOGLE MAGIC LINKS (Jo kabhi fail nahi honge) ---
  // Naukri, Monster, aur baaki complex sites ke liye Google Search use karo.
  // Ye user ko seedha Google Result pe le jayega jahan pehli link sahi hogi.
  
  if (p.includes('naukri')) {
    return `https://www.google.com/search?q=site:naukri.com+"${company}"+"${safeTitle}"`;
  }

  if (p.includes('geeksforgeeks') || p.includes('gfg')) {
    return `https://www.google.com/search?q=site:geeksforgeeks.org+${simpleQuery}`;
  }

  if (p.includes('devfolio')) {
     return `https://www.google.com/search?q=site:devfolio.co+"${safeTitle}"`;
  }

  // --- 🔴 DEFAULT FALLBACK (Agar kuch samajh na aaye) ---
  return `https://www.google.com/search?q=${platform}+${exactQuery}+apply`;
};