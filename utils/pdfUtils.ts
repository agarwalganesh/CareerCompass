import pdfjsLib from 'pdfjs-dist';

// Access the library object (handle potential default export wrapping from CDN)
const pdfjs: any = pdfjsLib;

// Explicitly set the worker source to match the version in package
// This prevents the "Fake worker" warning and ensures performance
const WORKER_VERSION = '3.11.174';
const WORKER_URL = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${WORKER_VERSION}/pdf.worker.min.js`;

if (pdfjs && pdfjs.GlobalWorkerOptions) {
  pdfjs.GlobalWorkerOptions.workerSrc = WORKER_URL;
}

export const extractTextFromPDF = async (file: File): Promise<string> => {
  try {
    // 1. Handle Plain Text Files (.txt)
    if (file.type === 'text/plain' || file.name.endsWith('.txt')) {
      return await file.text();
    }

    // 2. Handle PDF Files
    const arrayBuffer = await file.arrayBuffer();
    
    // Load the PDF document using the resolved pdfjs object
    const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;
    
    let fullText = '';

    // Iterate through all pages to extract text
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();
      
      // Extract text items and join them
      const pageText = (textContent.items as any[])
        .map((item: any) => item.str)
        .join(' ');
        
      fullText += pageText + '\n';
    }

    return fullText;
  } catch (error) {
    console.error("PDF Extraction Error:", error);
    // Return empty string to allow graceful fallback to filename
    return "";
  }
};