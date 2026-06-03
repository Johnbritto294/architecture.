import glob

for f in sorted(glob.glob('*.html')):
    with open(f, 'r', encoding='utf-8') as fh:
        content = fh.read()
    orig = content
    content = content.replace('href="#"', 'href="404.html"')
    content = content.replace('href=\'#\'', 'href=\'404.html\'')
    
    # Fix login/signup social buttons that already point to 404.html to be consistent
    # (they already use 404.html so no change needed, but we ensure nothing else)
    
    if content != orig:
        with open(f, 'w', encoding='utf-8') as fh:
            fh.write(content)
        print('Fixed social links:', f)
    else:
        print('No social link changes needed:', f)
