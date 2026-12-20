"""
One-time helper: every original event page has its OWN <style> block (they differ a little).
To keep each event looking exactly like its original page, we copy each block into one CSS file
and prefix every selector with  .event-page-<slug>  so the styles never clash.
Run: python3 tools/scope_event_css.py <site folder>
"""
import sys, os, re, glob
SITE = sys.argv[1]
OUT = os.path.join(os.path.dirname(__file__), '..', 'frontend', 'src', 'styles', 'eventPages.css')

def scope_selector(sel, scope):
    sel = sel.strip()
    if sel in ('body', 'html'):
        return scope
    return f'{scope} {sel}'

def scope_rules(css, scope):
    out, i = [], 0
    while i < len(css):
        j = css.find('{', i)
        if j == -1: break
        head = css[i:j].strip()
        depth, k = 1, j + 1
        while depth:                                   # find the matching }
            depth += {'{': 1, '}': -1}.get(css[k], 0); k += 1
        body = css[j+1:k-1]
        if head.startswith('@media'):
            out.append(f'{head} {{\n{scope_rules(body, scope)}}}\n')
        else:
            sels = ', '.join(scope_selector(s, scope) for s in head.split(','))
            out.append(f'{sels} {{{body}}}\n')
        i = k
    return ''.join(out)

parts = ['/* AUTO-GENERATED from the original event pages (see tools/scope_event_css.py).\n   Each block only affects its own event page. */\n']
for f in sorted(glob.glob(os.path.join(SITE, 'EventDetails', '*.html'))):
    slug = os.path.basename(f)[:-5]
    html = open(f, encoding='utf8', errors='replace').read()
    blocks = re.findall(r'<style[^>]*>(.*?)</style>', html, flags=re.S)
    css = re.sub(r'/\*.*?\*/', '', blocks[1], flags=re.S).replace('\r', '')   # 2nd block = event styles
    parts.append(f'\n/* ===== {slug} ===== */\n' + scope_rules(css, f'.event-page-{slug}'))
os.makedirs(os.path.dirname(OUT), exist_ok=True)
open(OUT, 'w', encoding='utf8').write(''.join(parts))
print('written', OUT)
