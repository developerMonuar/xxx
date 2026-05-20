const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    const dirPath = path.join(dir, f);
    const isDirectory = fs.statSync(dirPath).isDirectory();
    isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
  });
}

function fixFile(filePath) {
  if (!filePath.endsWith('.tsx')) return;
  let content = fs.readFileSync(filePath, 'utf-8');
  let changed = false;

  const lucideRegex = /import\s+\{([^}]+)\}\s+from\s+["']lucide-react["']/g;
  content = content.replace(lucideRegex, (match, importsStr) => {
    let imports = importsStr.split(',').map(s => s.trim());
    const badIcons = ['Github', 'Linkedin', 'Twitter'];
    const newImports = imports.filter(i => !badIcons.includes(i));
    if (newImports.length !== imports.length) {
      changed = true;
      if (newImports.length === 0) return '';
      return `import { ${newImports.join(', ')} } from "lucide-react"`;
    }
    return match;
  });

  if (changed) {
    if (!content.includes('import { Icons }')) {
      const lastImportIndex = content.lastIndexOf('import ');
      if (lastImportIndex !== -1) {
        const endOfLine = content.indexOf('\n', lastImportIndex);
        content = content.slice(0, endOfLine + 1) + 'import { Icons } from "@/components/icons"\n' + content.slice(endOfLine + 1);
      } else {
        content = 'import { Icons } from "@/components/icons"\n' + content;
      }
    }
    
    // Replace React component tags
    content = content.replace(/<Github\b/g, '<Icons.github');
    content = content.replace(/<Linkedin\b/g, '<Icons.linkedin');
    content = content.replace(/<Twitter\b/g, '<Icons.twitter');
    
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log('Fixed', filePath);
  }
}

walkDir('./app', fixFile);
walkDir('./components', fixFile);
