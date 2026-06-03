import os, glob

for file in glob.glob('*.html'):
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    target_str = '<li><a href="404.html">3D Visualization</a></li>'
    replacement_str = '<li><a href="404.html">3D Visualization</a></li>\n          <li><a href="404.html">Projects</a></li>'
    
    new_content = content.replace(target_str, replacement_str)
    
    if new_content != content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
