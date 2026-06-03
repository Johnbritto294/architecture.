import glob
import re

for file in glob.glob('*.html'):
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Replace the starting div with a starting anchor tag
    new_content = content.replace('<div class="project-overlay"><span>View Project', '<a href="404.html" class="project-overlay"><span>View Project')
    
    # We also need to close it with </a> instead of </div>
    # The structure is: <div class="project-overlay"><span>View Project </span></div>
    new_content = new_content.replace('</span></div>\n        <div class="project-info">', '</span></a>\n        <div class="project-info">')
    
    if new_content != content:
        with open(file, 'w', encoding='utf-8') as f:
            f.write(new_content)
        print(f'Updated {file}')
