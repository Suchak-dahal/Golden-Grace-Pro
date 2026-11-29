"""
Adds 'Blog' link to desktop nav, mobile nav list, and footer Company column
across all HTML pages in public_html/ (excluding blog/ which already has them).

Desktop nav insertion: after 'Our Suburbs' nav-item
Mobile nav insertion:  after 'Our Suburbs' in mobile li list
Footer insertion:      after the FAQs <li>

Each page gets a depth-relative href:
  - Root pages (depth 0): blog/index.html
  - Depth-1 pages (services/, about/, etc.): ../blog/index.html
  - Depth-2 pages (services/cleaning/xxx/): ../../blog/index.html
  - pricing-booking subpages (depth 2): ../../blog/index.html
"""
import os, glob, re

ROOT = r'C:\Users\Acer\Downloads\public_html'
os.chdir(ROOT)

files = sorted(glob.glob('**/*.html', recursive=True))
# Skip blog pages (already have Blog link) and test files
skip = {'blog\\index.html', 'blog\\post.html', 'blog/index.html', 'blog/post.html',
        'pricing-booking\\test-pressure-icons.html'}
files = [f for f in files if f not in skip and f.replace('/','\\') not in skip]

updated = []
skipped = []

for rel_path in files:
    depth = rel_path.replace('\\','/').count('/')  # number of slashes = depth
    # blog link relative to this file
    prefix = '../' * depth
    blog_href = prefix + 'blog/index.html'

    with open(rel_path, encoding='utf-8') as fh:
        content = fh.read()

    if 'blog/index.html' in content or '>Blog<' in content:
        skipped.append(rel_path)
        continue

    changed = False

    # 1. Desktop nav: insert Blog after the 'Our Suburbs' nav-item anchor
    # Pattern: <a href="...service-areas..." class="nav-item...">Our Suburbs</a>
    new_c, n = re.subn(
        r'(<a [^>]*class="[^"]*nav-item[^"]*"[^>]*>Our Suburbs</a>)',
        r'\1\n        <a href="' + blog_href + r'" class="nav-item">Blog</a>',
        content
    )
    if n:
        content = new_c
        changed = True

    # 2. Mobile nav list: after Our Suburbs <li>
    # Pattern: <li><a href="...service-areas...">Our Suburbs</a></li>
    new_c, n = re.subn(
        r'(<li><a [^>]*>Our Suburbs</a></li>)',
        r'\1\n          <li><a href="' + blog_href + r'">Blog</a></li>',
        content
    )
    if n:
        content = new_c
        changed = True

    # 3. Footer Company column: after FAQs <li>
    # Pattern: <li><a href="...faqs...">FAQs</a></li>
    new_c, n = re.subn(
        r'(<li><a [^>]*>FAQs</a></li>)',
        r'\1\n          <li><a href="' + blog_href + r'">Blog</a></li>',
        content
    )
    if n:
        content = new_c
        changed = True

    if changed:
        with open(rel_path, 'w', encoding='utf-8') as fh:
            fh.write(content)
        updated.append(rel_path)
    else:
        skipped.append(rel_path + ' [no match found]')

print(f'Updated ({len(updated)}):')
for f in updated:
    print('  OK:', f)
print(f'\nSkipped ({len(skipped)}):')
for f in skipped:
    print('  --:', f)
