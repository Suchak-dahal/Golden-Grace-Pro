"""
Fix all blog URLs across the site:
- blog/index.html refs → depth-relative blog/ clean path
- Remove duplicate blog <li> entries in footer
- Also fixes nav-item Blog href
"""
import re, glob, os

os.chdir(r'C:\Users\Acer\Downloads\public_html')
files = sorted(glob.glob('**/*.html', recursive=True))
skip = {'blog\\index.html', 'blog\\post.html', 'pricing-booking\\test-pressure-icons.html'}

updated = []
for rel in files:
    rn = rel.replace('/', '\\')
    if rn in skip:
        continue
    with open(rel, encoding='utf-8') as f:
        content = f.read()
    orig = content

    # Determine depth (number of directory separators)
    depth = rel.replace('\\', '/').count('/')
    target = '../' * depth + 'blog/'

    # Remove duplicate blog <li> entries - keep only one
    # Matches 2+ consecutive blog li's (possibly with whitespace between)
    content = re.sub(
        r'(<li><a [^>]*blog[^>]*>Blog</a></li>(\s*<li><a [^>]*blog[^>]*>Blog</a></li>)+)',
        r'<li><a href="' + target + r'">Blog</a></li>',
        content
    )

    # Replace all blog href occurrences (any depth prefix) with correct clean path
    content = re.sub(r'href="(?:\.\./)* ?blog/index\.html"', 'href="' + target + '"', content)
    content = re.sub(r'href="(?:\.\./)* ?blog/"', 'href="' + target + '"', content)
    # Also fix zero-prefix (root depth) blog/index.html
    content = content.replace('href="blog/index.html"', 'href="' + target + '"')

    if content != orig:
        with open(rel, 'w', encoding='utf-8') as f:
            f.write(content)
        updated.append(rel)

print(f'Fixed {len(updated)} files:')
for f in updated:
    print('  ', f)
