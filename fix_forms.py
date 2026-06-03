import glob
import re

correct_form = '<form class="newsletter-form" id="newsletterForm"><input type="email" placeholder="Your email" required id="newsletterEmail"><button type="submit">Subscribe</button></form>'

for file in glob.glob('*.html'):
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # We want to find any <form class="newsletter-form" ... </form> and replace it.
    new_content = re.sub(r'<form class="newsletter-form"[^>]*>.*?</form>', correct_form, content, flags=re.DOTALL)
    
    if new_content != content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f'Updated {file}')
