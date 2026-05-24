const fs = require('fs');
const path = require('path');

const sections = ['tools', 'projects', 'portfolios', 'libraries'];

sections.forEach(section => {
  // Update page.tsx
  const pagePath = path.join(__dirname, `app/${section}/page.tsx`);
  let pageContent = fs.readFileSync(pagePath, 'utf8');
  
  if (!pageContent.includes('Suspense')) {
    pageContent = pageContent.replace('import', 'import { Suspense } from "react"\nimport');
    
    const clientComponentName = section.charAt(0).toUpperCase() + section.slice(1) + 'Client';
    const clientRegex = new RegExp(`<${clientComponentName}[^>]*/>`);
    
    pageContent = pageContent.replace(clientRegex, match => {
      return `<Suspense fallback={<div className="py-12 text-center text-muted-foreground">Loading...</div>}>\n        ${match}\n      </Suspense>`;
    });
    
    fs.writeFileSync(pagePath, pageContent);
    console.log(`Updated ${pagePath}`);
  }

  // Update client component
  const clientPath = path.join(__dirname, `app/${section}/${section}-client.tsx`);
  let clientContent = fs.readFileSync(clientPath, 'utf8');
  
  if (!clientContent.includes('useSearchParams')) {
    clientContent = clientContent.replace(
      'import { useState } from "react"',
      'import { useState } from "react"\nimport { useRouter, usePathname, useSearchParams } from "next/navigation"'
    );
    
    const clientComponentName = section.charAt(0).toUpperCase() + section.slice(1) + 'Client';
    
    // Replace state-based pagination
    clientContent = clientContent.replace(
      'const [currentPage, setCurrentPage] = useState(1)',
      `const router = useRouter()\n  const pathname = usePathname()\n  const searchParams = useSearchParams()\n  \n  const pageParam = searchParams.get("page")\n  const currentPage = pageParam ? parseInt(pageParam, 10) : 1\n\n  function handlePageChange(newPage: number) {\n    const params = new URLSearchParams(searchParams.toString())\n    params.set("page", newPage.toString())\n    router.push(\`\${pathname}?\${params.toString()}\`, { scroll: true })\n  }`
    );
    
    // Update handleFilter to clear query string page
    clientContent = clientContent.replace(
      'setCurrentPage(1)',
      `const params = new URLSearchParams(searchParams.toString())\n    params.delete("page")\n    router.replace(\`\${pathname}?\${params.toString()}\`, { scroll: false })`
    );
    
    // Replace setCurrentPage in Pagination component
    clientContent = clientContent.replace(
      'onPageChange={setCurrentPage}',
      'onPageChange={handlePageChange}'
    );
    
    fs.writeFileSync(clientPath, clientContent);
    console.log(`Updated ${clientPath}`);
  }
});
