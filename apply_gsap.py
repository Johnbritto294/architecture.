import glob
import re

CDN_LINE = '<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>\n<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>\n'

ANIM_CALL = """\n// ===== GSAP TEXT ANIMATIONS =====\nif (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {\n  gsap.registerPlugin(ScrollTrigger);\n  const textSelectors = [\n    '.hero-tag', '.hero-title .line', '.hero-desc', '.section-tag', '.section-title',\n    '.feature-card h3', '.feature-card p', '.service-body h3', '.service-body p',\n    '.about-lead', '.about-body', '.about-values .value span',\n    '.blog-body h3', '.blog-body p',\n    '.contact-info > p', '.contact-item strong', '.contact-item span',\n    '.footer-nav h5', '.footer-nav a', '.footer-brand p', '.footer-newsletter p',\n    '.auth-head h2', '.auth-head p', '.role-badge', '.role-info',\n    '.form-group label', '.form-group input', '.form-group textarea', '.form-group select',\n    '.terms-wrap', '.auth-footer', '.err-title', '.err-desc'\n  ];\n  textSelectors.forEach(sel => {\n    document.querySelectorAll(sel).forEach(el => {\n      gsap.set(el, { opacity: 0, y: 24 });\n      gsap.to(el, {\n        opacity: 1,\n        y: 0,\n        duration: 0.8,\n        ease: 'power3.out',\n        scrollTrigger: {\n          trigger: el,\n          start: 'top 88%',\n          toggleActions: 'play none none none',\n        },\n      });\n    });\n  });\n}\n"""

script_tags = []
for f in sorted(glob.glob('*.html')):
    with open(f, 'r', encoding='utf-8') as fh:
        content = fh.read()
    orig = content

    if 'gsap/3.12.2/gsap.min.js' not in content:
        if '<link rel="stylesheet" href="style.css">' in content:
            content = content.replace('<link rel="stylesheet" href="style.css">', '<link rel="stylesheet" href="style.css">\n' + CDN_LINE, 1)
        elif 'style.css' in content and 'gsap' not in content:
            idx = content.find('style.css')
            content = content[:idx] + 'style.css">\n' + CDN_LINE + content[idx + len('style.css'):]

    if 'main.js' in content and 'initGsapTextAnimations();' not in content:
        content = content.replace('initAll();', 'initAll();\n  initGsapTextAnimations();', 1)
        content = content.replace('</script>', ANIM_CALL + '</script>', 1)

    if re.search(r'<script>\s*// Canvas', content, re.S) and 'GSAP TEXT ANIMATIONS' not in content:
        content = content.replace('</script>', ANIM_CALL + '</script>', 1)

    if content != orig:
        with open(f, 'w', encoding='utf-8') as fh:
            fh.write(content)
        print('Updated:', f)
    else:
        print('No change:', f)
