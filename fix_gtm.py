import re, os
os.chdir(r'C:\Users\Acer\Downloads\public_html')
files_to_fix = [
    r'pricing-booking\test-pressure-icons.html',
    r'pricing-booking\window-cleaning\index.html'
]
for path in files_to_fix:
    with open(path, encoding='utf-8') as f:
        content = f.read()
    new_content = content.replace('GTM-WLCL57JC', 'GTM-5PX7MPHS')
    n = content.count('GTM-WLCL57JC')
    with open(path, 'w', encoding='utf-8') as f:
        f.write(new_content)
    print(f'Fixed {path} ({n} occurrences replaced)')
