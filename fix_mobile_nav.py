import glob

for f in glob.glob('*.html'):
    with open(f, 'r', encoding='utf-8') as fh:
        content = fh.read()

    if 'nav-mobile-header' not in content:
        print(f'No mobile header: {f}')
        continue

    # Replace the old header (close button only) with new header (logo + close button)
    old = '<div class="nav-mobile-header">\n        <button class="nav-close"'
    new = '<div class="nav-mobile-header">\n        <a href="index.html" class="nav-brand">\n          <img src="images/stacklylogo.webp" alt="Stackly" class="nav-mobile-logo">\n        </a>\n        <button class="nav-close"'

    if old in content and 'nav-mobile-logo' not in content:
        content = content.replace(old, new)
        with open(f, 'w', encoding='utf-8') as fh:
            fh.write(content)
        print(f'Updated: {f}')
    else:
        print(f'Skipped (already updated or not found): {f}')
