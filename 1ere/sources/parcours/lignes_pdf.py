import subprocess,re,sys,html
def page_lines(pdf,p):
    out=subprocess.run(['pdftotext','-bbox','-f',str(p),'-l',str(p),pdf,'-'],capture_output=True,text=True).stdout
    ws=[(float(m[1]),float(m[2]),html.unescape(m[3])) for m in re.finditer(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="[\d.]+" yMax="[\d.]+">(.*?)</word>',out)]
    ws.sort(key=lambda w:(round(w[1]/3),w[0]))
    lines=[]
    for x,y,t in ws:
        if lines and abs(lines[-1]['y']-y)<=2.5: lines[-1]['w'].append((x,t))
        else: lines.append({'y':y,'w':[(x,t)]})
    for l in lines:
        l['w'].sort(); l['x']=l['w'][0][0]; l['t']=' '.join(t for _,t in l['w'])
    return lines
if __name__=='__main__':
    for l in page_lines(sys.argv[1],int(sys.argv[2])): print(f"{l['y']:6.1f} {l['x']:6.1f} {l['t'][:100]}")
