import os, glob

for file in glob.glob('*.html'):
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    new_content = content.replace('href="services.html">Residential', 'href="404.html">Residential')
    new_content = new_content.replace('href="services.html">Commercial', 'href="404.html">Commercial')
    new_content = new_content.replace('href="services.html">Urban', 'href="404.html">Urban')
    new_content = new_content.replace('href="services.html">Interior', 'href="404.html">Interior')
    new_content = new_content.replace('href="services.html">3D', 'href="404.html">3D')
    
    if new_content != content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
