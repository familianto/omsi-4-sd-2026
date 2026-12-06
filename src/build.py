"""Gabungkan src/ menjadi satu file index.html (tanpa dependensi)."""
import os
D = os.path.dirname(os.path.abspath(__file__))
P = lambda f: os.path.join(D, f)
s = open(P('shell.html'), encoding='utf-8').read()
js = '(() => {\n' + '\n'.join(open(P(f), encoding='utf-8').read() for f in ['ipa.js', 'gen.js', 'teori.js', 'omsi2026.js', 'app.js']) + '\n})();'
assert '</script' not in js, 'teks "</script" tidak boleh ada di JS'
out = os.path.join(D, '..', 'index.html')
open(out, 'w', encoding='utf-8').write(s.replace('<script>/*SCRIPTS*/</script>', '<script>\n' + js + '\n</script>'))
print('index.html dibuat:', os.path.getsize(out), 'byte')
