R=lambda p:open(p,encoding='utf-8').read()
def make():
    s=R('page.html').replace('@@BASE@@',R('base.css')).replace('@@PROF@@',R('prof.svg')).replace('@@BODY@@',R('body.html')).replace('@@FB@@',R('feedback.html')).replace('@@FBCSS@@',R('feedback.css')).replace('@@FBJS@@',R('feedback.js')).replace('@@FLAT@@',R('flat.css')).replace('@@FIT@@',R('fit.css')).replace('@@CORE@@',R('core.js')).replace('@@SCENE@@',R('scene.js'))
    open('../index.html','w',encoding='utf-8').write(s.replace('@@LOG@@',''))
make()
