const fs = require('fs');
const path = require('path');

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const res = path.resolve(dir, entry.name);
    return entry.isDirectory() ? walk(res) : res;
  });
}

const files = walk(path.resolve('src')).filter((f) => f.endsWith('.jsx'));
for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  const replacements = [
    { from: /import \{ Link, useLocation \} from 'react-router-dom';/g, to: "import Link from 'next/link';\nimport { useRouter } from 'next/router';" },
    { from: /import \{ useLocation, Outlet \} from 'react-router-dom';/g, to: "import { useRouter } from 'next/router';" },
    { from: /import \{ useLocation \} from 'react-router-dom';/g, to: "import { useRouter } from 'next/router';" },
    { from: /import \{ Link \} from 'react-router-dom';/g, to: "import Link from 'next/link';" },
    { from: /\bto=/g, to: 'href=' },
    { from: /const \{ pathname \} = useLocation\(\);/g, to: 'const router = useRouter();' },
    { from: /const location = useLocation\(\);/g, to: 'const router = useRouter();' },
    { from: /location\.pathname/g, to: 'router.asPath' },
    { from: /\[location\]/g, to: '[router.asPath]' }
  ];
  for (const { from, to } of replacements) {
    const newContent = content.replace(from, to);
    if (newContent !== content) {
      content = newContent;
      changed = true;
    }
  }
  if (changed) fs.writeFileSync(file, content, 'utf8');
}
console.log('Converted', files.length, 'JSX files.');
