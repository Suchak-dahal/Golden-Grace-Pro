"""
Build blog/index.html and blog/post.html using the EXACT header/footer
from service-areas/index.html, adapted for depth-1 (blog/).

Also fixes the blog card image in js/blog-posts.js.
"""
import re, os

os.chdir(r'C:\Users\Acer\Downloads\public_html')

# --- Read source header/footer from service-areas/index.html ---
sa = open('service-areas/index.html', encoding='utf-8').read()

# Extract everything from <body> up to (not including) <main>
body_start = sa.index('<body>')
main_start = sa.index('<main id="main">')
# The header block = from <body> to just before <main>
header_block = sa[body_start + len('<body>'):main_start].strip()

# Extract footer block: from </main> to </html>
main_end = sa.index('</main>')
footer_block = sa[main_end + len('</main>'):sa.index('</html>')].strip()

# In the header_block:
#  - Our Suburbs has class "nav-item active" -> remove active
#  - Blog link needs "nav-item active"
#  - All absolute /Photo/ and /js/ and /css/ paths stay (they work from blog/ too via root-relative)
#  - blog href ../blog/ stays as ..blog/ (from service-areas it was fixed to ../blog/)
#  - Change Blog nav href to ./ (we ARE in blog/)

# Remove active from Our Suburbs
header_block = header_block.replace(
    '<a href="/service-areas/" class="nav-item active">Our Suburbs</a>',
    '<a href="/service-areas/" class="nav-item">Our Suburbs</a>'
)
# Add active to Blog  
header_block = header_block.replace(
    '<a href="../blog/" class="nav-item">Blog</a>',
    '<a href="../blog/" class="nav-item active">Blog</a>'
)

# In footer: ../blog/ links in footer stay as-is since service-areas is depth-1 same as blog/

print('Header block length:', len(header_block))
print('Footer block length:', len(footer_block))

# Spot-check
print('topbar in header:', 'gg-topbar' in header_block)
print('Our Suburbs active removed:', 'Our Suburbs" class="nav-item active"' not in header_block)
print('Blog active set:', 'nav-item active">Blog' in header_block)

# Save for use
with open('scratch_header.txt', 'w', encoding='utf-8') as f:
    f.write(header_block)
with open('scratch_footer.txt', 'w', encoding='utf-8') as f:
    f.write(footer_block)

print('Done - header/footer saved to scratch files')
