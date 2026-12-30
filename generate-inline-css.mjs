import { critical } from 'critical';
import { writeFile } from 'node:fs/promises';
import path from 'path';

async function generateCritical() {
  try {
    const rootDir = path.resolve('.');
    const distDir = path.join(rootDir, 'dist');
    
    // 1. Jin HTML files ki critical CSS banani hai, unki list banayein
    const pages = ['contact-us.html', 'Compound-Interest-Calculator22.html'];

    // 2. Har page ke liye loop chalayein
    for (const page of pages) {
      const { html, report } = await critical({
        base: rootDir,
        src: page, // Yahan 'index.html' ki jagah dynamic 'page' variable aayega
        inline: true,
        dimensions: [
          { width: 390, height: 844 },   // Base Mobile (< 40rem / 640px)
          { width: 640, height: 960 },   // Large Mobile / Small Tablet (sm: 40rem)
          { width: 768, height: 1024 },  // Tablet Portrait (md: 48rem)
          { width: 1280, height: 900 }   // Desktop & Laptop (lg: 64rem + max-w-7xl 80rem
        ],
        minify: true,
        ignore: [
          'svg',
          
        ]
      });

      // 3. Output ko dist folder mein usi naam se save karein
      await writeFile(path.join(distDir, page), html);
      
      console.log(`✅ Critical CSS generated for ${page}!`);
      console.log(`   Size: ${report.bytes?.critical} bytes`);
    }

  } catch (err) {
    console.error('❌ Error generating critical CSS:', err);
  }
}

generateCritical();
