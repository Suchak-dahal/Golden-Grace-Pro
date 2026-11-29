"""
Comprehensive blog fix script:
1. Removes duplicate blog <li> entries from footer across all pages
2. Fixes blog href to correct depth-relative clean path (no index.html)
3. Fixes the nav Blog link href (no index.html)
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

    depth = rel.replace('\\', '/').count('/')
    target = '../' * depth + 'blog/'

    # Remove ALL existing blog <li> entries then re-insert clean one after FAQs
    # Step 1: strip every blog li (may be duplicates anywhere in footer)
    content = re.sub(r'\s*<li><a [^>]*blog[^>]*>Blog</a></li>', '', content)

    # Step 2: strip every Blog nav-item from desktop nav (will re-add cleanly)
    content = re.sub(r'\s*<a [^>]*blog[^>]*class="nav-item[^"]*"[^>]*>Blog</a>', '', content)
    content = re.sub(r'\s*<a [^>]*class="nav-item[^"]*"[^>]*blog[^>]*>Blog</a>', '', content)

    # Step 3: re-insert Blog nav-item after Our Suburbs nav-item
    content = re.sub(
        r'(<a [^>]*class="[^"]*nav-item[^"]*"[^>]*>Our Suburbs</a>)',
        r'\1\n      <a href="' + target + r'" class="nav-item">Blog</a>',
        content
    )

    # Step 4: re-insert Blog li in footer after FAQs li (clean position)
    content = re.sub(
        r'(<li><a [^>]*>FAQs</a></li>)',
        r'\1\n        <li><a href="' + target + r'">Blog</a></li>',
        content
    )

    # Step 5: fix any remaining blog/index.html refs to clean path
    content = re.sub(r'href="[^"]*blog/index\.html"', 'href="' + target + '"', content)

    if content != orig:
        with open(rel, 'w', encoding='utf-8') as f:
            f.write(content)
        updated.append(rel)

print(f'Fixed {len(updated)} files:')
for f in updated:
    print('  ', f)

# Spot-check service-areas footer
sa = open('service-areas/index.html', encoding='utf-8').read()
blog_li_count = sa.count('>Blog<')
print(f'\nservice-areas blog count: {blog_li_count} (expect 2: 1 nav + 1 footer)')
print('Blog in nav:', '="nav-item">Blog<' in sa or '"nav-item active">Blog<' in sa or 'nav-item">Blog' in sa)
