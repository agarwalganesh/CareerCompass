export const generateSmartLink = (platform: string, title: string, company: string): string => {
  // Combine Company + Title for highly specific search results
  const exactQuery = encodeURIComponent(`${company} ${title}`.trim());
  const simpleQuery = encodeURIComponent(title.trim());

  switch (platform.toLowerCase()) {
    // --- 🟢 INTERNSHIPS & JOBS ---
    case 'internshala':
      return `https://internshala.com/internships/keywords-${exactQuery}`;

    case 'naukri':
    case 'naukri.com':
      return `https://www.naukri.com/${exactQuery.replace(/%20/g, '-')}-jobs?k=${exactQuery}`;

    case 'linkedin':
      return `https://www.linkedin.com/jobs/search/?keywords=${exactQuery}`;

    case 'foundit':
    case 'monster':
      return `https://www.foundit.in/srp/results?query=${exactQuery}`;

    case 'freshersworld':
       return `https://www.freshersworld.com/jobs/job-search/keyword-${exactQuery.replace(/%20/g, '-')}`;

    // --- 🟠 STARTUPS ---
    case 'instahyre':
      return `https://www.instahyre.com/search-jobs/?query=${exactQuery}`;

    case 'wellfound':
    case 'angellist':
      return `https://wellfound.com/jobs?q=${exactQuery}`;
      
    case 'cutshort':
       return `https://cutshort.io/jobs?q=${exactQuery}`;

    // --- 🟣 HACKATHONS & CODING ---
    case 'unstop':
      return `https://unstop.com/search?q=${exactQuery}&menu=opportunities`;

    case 'geeksforgeeks':
    case 'gfg':
      return `https://www.geeksforgeeks.org/search?q=${exactQuery}`;

    case 'hackerrank':
       return `https://www.hackerrank.com/jobs/search?q=${exactQuery}`;

    case 'devfolio':
       return `https://www.google.com/search?q=site:devfolio.co/hackathons+${simpleQuery}`;

    // --- 🔵 LEARNING & GOVT ---
    case 'nptel':
    case 'swayam':
        return `https://swayam.gov.in/explorer?searchText=${simpleQuery}`;

    case 'google books':
      return `https://www.google.com/search?tbm=bks&q=${simpleQuery}`;

    case 'google scholar':
      return `https://scholar.google.com/scholar?q=${simpleQuery}`;

    // --- DEFAULT FALLBACK ---
    default:
      return `https://www.google.com/search?q=site:${platform}.com+${exactQuery}+apply`;
  }
};