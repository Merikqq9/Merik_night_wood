import io, os, re, sys

p = 'android/app/src/main/res/values/styles.xml'
if not os.path.exists(p):
    print('styles.xml not found:', p)
    sys.exit(1)

s = io.open(p, encoding='utf-8').read()
if 'windowLayoutInDisplayCutoutMode' in s:
    print('already patched')
    sys.exit(0)

m = re.search(r'<style name="AppTheme\.NoActionBar"[^>]*>.*?(</style>)', s, re.S)
if not m:
    print('AppTheme.NoActionBar not found')
    sys.exit(1)

items = '''        <item name="android:windowLayoutInDisplayCutoutMode">shortEdges</item>
        <item name="android:windowDrawsSystemBarBackgrounds">true</item>
        <item name="android:statusBarColor">@android:color/transparent</item>
        <item name="android:navigationBarColor">@android:color/transparent</item>
    '''
s = s[:m.start(1)] + items + s[m.start(1):]
io.open(p, 'w', encoding='utf-8').write(s)
print('patched', p)
