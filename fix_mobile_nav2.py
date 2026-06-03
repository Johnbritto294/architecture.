import glob

# The mobile header block to insert at the top of nav-links ul
mobile_header = '''      <div class="nav-mobile-header">
        <a href="index.html" class="nav-brand">
          <img src="images/stacklylogo.webp" alt="Stackly" class="nav-mobile-logo">
        </a>
        <button class="nav-close" id="navClose" aria-label="Close menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div class="nav-mobile-buttons">
        <a href="login.html" class="btn-nav-mobile btn-secondary">Login</a>
        <a href="signup.html" class="btn-nav-mobile btn-primary-mobile">Get Started</a>
      </div>'''

target_pages = ['services.html', 'features.html', 'contact.html', 'about.html', 'blog.html']

for f in target_pages:
    try:
        with open(f, 'r', encoding='utf-8') as fh:
            content = fh.read()

        if 'nav-mobile-header' in content:
            print(f'Already has mobile header: {f}')
            continue

        # Find the ul nav-links opening and insert mobile header after it
        marker = '<ul class="nav-links" id="navLinks">'
        if marker in content:
            content = content.replace(marker, marker + '\n' + mobile_header, 1)
            with open(f, 'w', encoding='utf-8') as fh:
                fh.write(content)
            print(f'Updated: {f}')
        else:
            print(f'Marker not found: {f}')
    except FileNotFoundError:
        print(f'File not found: {f}')
