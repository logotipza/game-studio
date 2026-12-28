"""Generate Moon and Abyss figures in board coordinates. Python 3, Pillow, numpy."""
import io, json, struct
from math import sin, cos, pi, tau
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'public/tide'
OUT.mkdir(exist_ok=True)
design = json.loads((ROOT / '../../docs/living-chess/64/attacks.json').read_text())['pieces']
roles = ['pawn','rook','knight','bishop','queen','king']
A = np.array
def unit(v):
    return v / np.maximum(np.linalg.norm(v,axis=-1,keepdims=True),1e-10)

def atlas(dark,size,emission):
    colors = ('243155 101735 886340 596999' if dark else '99c9ff 4471bd d3ecff cfcaff')
    colors += ' f7b24d 10081b ffe5be 943e46 ffa409 fffbcf 22c4ff 07235c 664632 414370 8af9ff ffe6a4'
    data = []
    for i,hexcode in enumerate(colors.split()):
        y,x = np.mgrid[0:1:complex(size//16),0:1:complex(size)]
        wave = np.sin(x*tau*12+np.sin(8*y))
        veins = np.cos(tau*24*x+3*np.cos(tau*y+wave))
        light = .81 + .18*np.sin(y*pi) + .1*wave + .07*veins
        light += .36*(np.abs(veins+wave)<.075) + .35*(np.abs(y-.15-wave*.05)<.038)
        if i in (0,1,3): light += .35*wave**8 + .17*np.cos(18*y+wave)
        if i in (5,8,9,10,11,14): light = .88 + .2*y
        if emission: light *= {8:1,9:.8,10:.45,14:.65,15:.25}.get(i,0)
        data.append(light[:,:,None]*A(list(bytes.fromhex(hexcode))))
    stream=io.BytesIO()
    Image.fromarray(np.clip(np.vstack(data),0,255).astype('uint8')).save(stream,'WEBP',quality=93)
    return stream.getvalue()

def joint(name,p,parent='Body'):
    pivots[name]=A(p,dtype=float)
    parents[name]=parent
    return name

def sweep(b,c,path,n=8,orient=False,ripple=0):
    # Each ring can be assigned a second influence at a flexible joint.
    centers=A([p[:3] for p in path],float)
    ax=A([1.,0,0]); az=A([0.,0,1])
    for j,(center,p) in enumerate(zip(centers,path)):
        if orient:
            direction=unit(centers[min(len(path)-1,j+1)]-centers[max(0,j-1)])
            if abs(direction@ax)>.97: ax=A([0.,1,0])
            az=unit(np.cross(ax,direction)); ax=np.cross(direction,az)
        start=len(verts)
        for k in range(n):
            t=tau*k/n
            r=p[3]; d=p[4] if len(p)>4 else r
            point=center+(ax*r*cos(t)+az*d*sin(t))*(1+ripple*cos(t*8))
            point[1]+=ripple*r*sin(t*8)
            verts.append(point)
            uvs.append((.035+.93*k/n,(c+.1+.8*j/(len(path)-1))/16))
            weights.append(b[j] if isinstance(b,list) else b)
            a=start+k; h=start+(k+1)%n
            if j: faces.extend([(a-n,a,h),(a-n,h,h-n)])
        for k in range(1,n-1):
            if j==0: faces.append((start,start+k,start+k+1))
            if j==len(path)-1: faces.append((start,start+k+1,start+k))

def tube(b,c,path,n=6):
    sweep(b,c,path,n,True)
def gem(b,c,x,y,z,r,h=None,d=None,n=7,m=4):
    sweep(b,c,[(x,y+(h or r)*sin(t),z,r*cos(t),(d or r)*cos(t))
               for t in np.linspace(-1.403,1.403,m+1)],n)
def band(b,c,x,y,z,r,h,n=16):
    sweep(b,c,[(x,y-h,z,r*.95),(x,y,z,r),(x,y+h,z,r*.95)],n)

def face(b,y,z,r,small=False):
    def pt(x,v,w): return (x*r,y+v*r,z+w*r)
    def dot(bone,c,x,v,w,a,h,d,n=9):
        gem(bone,c,*pt(x,v,w),r*a,r*h,r*d,n)
    n=16 if small else head_n
    if dark:
        dot(b,0,0,0,0,1,.85,.85,n)
        jaw=joint(b+'Jaw',pt(0,-.22,.25),b)
        dot(jaw,0,0,-.52,.46,.88,.36,.63,n)
        dot(b,5,0,-.21,.86,.88,.56,.27,n)
        for s in (-1,1):
            bone=b if s>0 else jaw
            curve=[]
            for x in np.linspace(-1,1,17):
                v=(1-x*x)**.62
                curve.append((*pt(.86*x,-.23+s*.52*v,.93+.1*v),r*.069))
            tube(bone,7,curve,5)
            for i in range(-4,5):
                x=(i+.18*s)*.178
                v=(1-(x/.86)**2)**.62
                h=-.23+s*.5*v
                tube(bone,6,[(*pt(x,h,.94+.12*v),r*.065),
                         (*pt(x*.94,h-s*(.21+.15*(i%2))*v,1.135),r*.006)],5)
        if not small:
            bulb=joint('Lure',pt(0,.61,.45),b)
            tube(bulb,2,[(*pt(.22*t,.64+.63*sin(t*pi),.4+.98*t),(.055-.03*t)*r)
                    for t in np.linspace(0,1,10)])
            dot(bulb,8,.22,.64,1.38,.158,.173,.158)
            dot(bulb,9,.22,.65,1.485,.095,.105,.08)
    else:
        sweep(b,0,[(*pt(0,v,0),r*a,r*a*.88) for v,a in
            [(-.45,.42),(-.49,.84),(-.46,1.1),(-.29,1.075),(.08,.95),(.45,.72),(.65,.47),(.74,.16)]],n,False,.055)
        sweep(b,15,[(*pt(0,v,0),r*a,r*a*.88) for v,a in [(-.47,1.11),(-.41,1.11)]],n,False,.055)
        tube(b,11,[(*pt(x,-.20+1.6*x*x,.904-x*x*.55),.019*r) for x in np.linspace(-.19,.19,7)],5)
        for s in (-1,1):dot(b,3,.54*s,-.17,.743,.144,.069,.056)
    for s in (-1,1):
        a=.49*s if dark else .37*s
        e=.38 if dark else .062
        w=.657 if dark else .742
        eye=joint(b+'Eye'+str(s),pt(a,e,w),b)
        dot(eye,5,a,e,w,.205,.211,.106,10)
        dot(eye,8 if dark else 10,a,e,w+.041,.165,.178,.117)
        dot(eye,5 if dark else 11,a,e+.012,w+.14,.079 if dark else .122,.127,.039,8)
        dot(eye,9,a-.043,e+.087,w+.178,.044,.044,.02,5)
        if dark:
            tube(b,1,[(*pt(a-.19*s,e+.07,w+.08),r*.047),(*pt(a+.09*s,e+.24,w),r*.108),
                      (*pt(1.09*s,.65,.1),r*.018)])
            for j in range(4):
                tube(b,2 if j==0 else 13,[(*pt(.65*s,-.17,0),r*.163),
                    (*pt(1.09*s,.15-j*.215,-.16),r*.156),
                    (*pt((1.55-.08*j)*s,.42-.33*j,-.39),r*.014)],5)

def crown(b,y,z,r):
    if role in ('pawn','knight'):
        sweep(b,1,[(0,y,z,r),(0,y+r*.42,z,r*.82),(0,y+r*.73,z,r*.37),(0,y+r*.8,z,r*.08)],18)
        band(b,2,0,y,z,r*1.03,r*.075)
        gem(b,4,0,y,z+r,r*.136)
        if role=='knight':
            tube(b,3,[(0,y+r*.7,z,.028),(0,y+r,z-.035,.045),(.01,y+r*.85,z-.13,.035),(-.04,y+r*.22,z-.24,.002)],8)
        else: tube(b,4,[(0,y+r*.72,z,r*.22),(0,y+r*1.24,z,.001)],8)
    elif role=='rook':
        for x in (-.235,.235) if dark else (0,):
            rad=.128 if dark else r*1.39
            base=y-.066 if dark else y
            sweep(b,1,[(x,base-.12,z,.68*rad),(x,base,z,rad),(x,base+.126,z,rad)],18)
            for h in [0,.117]:band(b,2,x,base+h,z,rad*1.04,.018)
            for a in np.arange(10)*tau/10:
                xx=x+sin(a)*rad*.87; zz=z+cos(a)*rad*.87
                sweep(b,2,[(xx,base+.112,zz,rad*.28),(xx,base+.206,zz,rad*.28)],4)
                gem(b,8 if dark else 14,x+sin(a)*rad,base+.064,z+cos(a)*rad,.016,.034,.016,5,2)
    elif role=='bishop':
        band(b,4,0,y,z,r,.026)
        for s in [-1,1]:
            sweep(b,1,[(s*.055,y,z,.067,.1),(s*.098,y+.117,z,.077,.089),
                       (s*.082,y+.25,z,.051,.056),(s*.025,y+.36,z,.005,.009)],12)
            tube(b,4,[(s*.005,y,z+.08,.012),(s*.021,y+.12,z+.052,.012),
                      (s*.031,y+.25,z+.01,.009),(s*.025,y+.36,z,.005)])
            for i in range(4):
                gem(b,8 if dark else 14,s*.087,y+.046+i*.054,z+.098-i*.011,.016,.024,.016)
    else:
        band(b,4,0,y,z,r,.029,24)
        for i in range(9):
            a=tau*i/9
            h=(.19 if role=='king' else .082)*(.8+.35*(i%3==0))+.051*(i==0)
            x=r*sin(a); d=r*cos(a)
            sweep(b,4,[(x,y,z+d,.062),(x*1.1,y+.05,z+1.1*d,.043),
                (x*1.34,y+h,z+1.34*d,.007)],6)
            gem(b,15 if role=='king' else 2,x*1.34,y+h,z+1.34*d,.025 if role=='king' else .014)
            gem(b,8 if dark else 10,x*1.15,y+.039,z+1.15*d,.024,.032,.024)

def arms(parent,y,z,s):
    for sign in (-1,1):
        def place(x,h,d):
            return (s*sign*x,y+s*h,z+s*d)
        hold=sign==1 and role in ('pawn','knight','bishop','king')
        raised=role=='queen' or hold
        wrist=place(.324 if hold else .35,.04 if raised else -.13,.235 if not hold else .17)
        elbow=place(.21,-.105,.079)
        arm=joint('Arm'+str(sign),place(.108,0,0),parent)
        fore=joint('Fore'+str(sign),elbow,arm)
        hand=joint('Hand'+str(sign),wrist,fore)
        gem(arm,2,*pivots[arm],.079*s,.065*s,.082*s)
        tube([arm,arm,(arm,fore,.5),fore,fore],0,[(*pivots[arm],.058*s),
             (*place(.17,-.058,.03),.05*s),(*elbow,.046*s),
             (*((A(elbow)+wrist)/2),.034*s),(*wrist,.024*s)],8)
        x,h,d=wrist
        gem(hand,2,x,h,d,.044*s,.054*s,.044*s)
        for j in range(3):
            off=(j-1)*.027*s
            tube(hand,2 if not dark else 12,[(x,h+off,d+.018*s,.014*s),
                 (x+.046*sign*s,h+off,d+.044*s,.013*s),
                 (x+(.049 if hold else .10)*s*sign,h+off*(1 if hold else 2)-.015*s,d+(.009 if hold else .064)*s,.007*s)],5)
        tube(hand,2,[(x,h-.023*s,d,.016*s),(x+sign*.027*s,h-.034*s,d-.039*s,.012*s),
                     (x+sign*.059*s,h-.018*s,d-.026*s,.008*s)])
        if hold:
            x+=.034*s
            top={'bishop':1.06,'king':1.075,'pawn':.75,'knight':1.02}[role]
            lo=.018 if role!='knight' else .48
            staff=joint('Shaft',(x,h,d),hand)
            tube(staff,2,[(x,lo,d,.009),(x,h,d,.015),(x,top,d,.012)],9)
            for v in [h-.065*s,h+.065*s,top-.058]:band(staff,4,x,v,d,.021,.011,8)
            if role in ('bishop','king'):
                gem(staff,8 if dark else 14,x,top+.051,d,.058,.072,.058,12,6)
                for j in range(2):
                    tube(staff,4,[(x+.085*cos(t),top+.051+.092*sin(t)*(1-j),d+.085*sin(t)*j,.009)
                                 for t in np.linspace(0,tau,21)],5)
                gem(staff,15,x,top+.16,d,.023,.049,.023)
                joint('Tip',(x,top+.05,d),staff)
            else:
                sweep(staff,8 if dark else 14,[(x,top-.05,d,.011),(x,top,d,.053),(x,top+.138,d,.001)],6)
                joint('Tip',(x,top+.138,d),staff)
    if 'Tip' not in pivots:
        joint('Tip',pivots['Hand1'],'Hand1')

def figure():
    joint('Root',(0,0,0),None)
    joint('Body',(0,.22,0),'Root')
    y=[.55,.65,.53,.78,.825,.86][idx]
    z=.175 if idx==2 else .0
    r=[.188,.255,.222,.168,.184,.224][idx]
    if dark:
        path=[(.25,.054,.072,.013),(.22,.072,.177,.067),(.05,.103,.207,.092),(-.143,.118,.185,.115),
              (-.22,.164,.037,.13),(-.175,.233,-.094,.14),(-.042,.305,-.104,.137),(.048,.389,-.05,.121),
              (.056,y*.76,z-.05,.14),(0,y,z,.135)]
        if idx in [0,3,4]: path=[(x*.79,v*.86 if i<6 else v,w*.79,d*.77) for i,(x,v,w,d) in enumerate(path)]
        joint('Tail',path[4][:3],'Root')
        # Interpolate center and radius together to keep the belly continuous.
        smooth=[]
        for i in range(len(path)-1):
            a,b,c,d=[A(path[max(0,min(i+j,len(path)-1))]) for j in [-1,0,1,2]]
            for t in (0,.5):
                smooth.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(-a+3*b-3*c+d)*t**3))
        smooth.append(path[-1])
        sweep(['Tail']*9+[('Tail','Body',t/6) for t in range(1,6)]+['Body']*5,0,smooth,12,True)
        for i,(x,v,w,d) in enumerate(path[:-1]):
            gem('Tail' if i<5 else 'Body',8,x,v,w+d,.017,.013,.017,6,3)
    else:
        sweep(['Root',('Root','Body',.45),'Body','Body','Body'],1,
            [(0,.022,-.06,.144),(0,.105,-.069,.126),(-.043,.31,-.08,.094),
             (0,y*.79,0,.129),(0,y,z,.117)],20,False,.082)
    # Swaying mantle, with a separate tapering joint on each strand.
    count=strands
    for j in range(count):
        a=(j+.5)*tau/count
        if dark and cos(a)>.45:continue
        path=[]
        for k in range(11):
            t=k/10
            radius=r*(.57+.92*t+.18*sin(9*t+j*1.3))
            w=a+sin(5*t+j*.51)*.23+t*.45
            base=.016+.028*(j%3) if not dark else .062+.04*(j%4)
            h=(y-.07)*(1-t)+base*t
            thick=(.052 if j%2==0 or dark else .019)*(1-.98*t**3)
            path.append((radius*sin(w),h,radius*cos(w)-t*.075+z*(1-t),thick,thick*.6))
        strand=joint('Silk'+str(j),path[4][:3])
        bones=['Body']*4+[('Body',strand,.42)]+[strand]*6
        sweep(bones,3 if j%3 else 1,path,6,True)
        if j%2==0:
            tube(bones,4 if dark else 15,[(x+d*sin(a),h,w+d*cos(a),.005) for x,h,w,d,_ in path],4)
    if role=='knight':
        head=joint('Steed',(0,y-.08,z))
        face(head,y,z,r)
        joint('Rider',(0,.605,-.106))
        gem('Rider',1,0,.753,-.106,.108,.174,.091,14,6)
        for s in (-1,1):
            tube('Rider',2,[(.063*s,.67,-.118,.052),(.146*s,.596,.018,.055),(.172*s,.445,-.089,.034)],9)
            gem('Rider',1,s*.169,.45,-.056,.046,.039,.079)
        y,z,r=.942,-.083,.113
        parent='Rider'
    else:
        parent='Body'
        if idx>=3:
            gem('Body',1,0,y-.243,0,.135,.178,.111,14,6)
            for side in (-1,1):
                tube('Body',4,[(side*.139,y-.194,0,.016),(side*.09,y-.261,.11,.015),(0,y-.311,.134,.009)])
            gem('Body',4,0,y-.31,.135,.048,.062,.025)
            gem('Body',8 if dark else 14,0,y-.31,.155,.029,.041,.016)
    head=joint('Head',(0,y-r*.6,z),parent)
    face(head,y,z,r,role=='knight')
    crown(head,y+r*(.67 if dark else .43),z-.01,r*(.69 if dark else .84))
    arms(parent,y-r*.95,z-.03,[.77,1,.65,.9,.98,1.04][idx])

def animate():
    events='guard watch doze ready grumble dismiss march dash side brace block shock doubt exhale bluff salute mate laugh hello honor short long sweat thanks heart pieces cheer rise jump'.split()
    for k,name in enumerate(events+list(design[key]['attacks'])):
        attack=name in design[key]['attacks']
        move=name in ('march','dash','side','short','long','jump')
        i=k-len(events)
        duration=(1.28+.07*(i%3)+idx*.047) if attack else 3.2 if name in ('guard','doze','mate') else 1.42+.1*(k%5)
        frames=[]
        for t in np.linspace(0,1,16):
            wave=sin(t*tau); pulse=sin(t*pi)**2
            prep=sin(pi*min(t/.44,1))**2
            hit=sin(pi*max(0,min(1,(t-.32)/.56)))**2
            p=hit-.5*prep
            fall=min(1,t*1.55)**2 if name=='mate' else 0
            values={}
            def rot(b,x=0,y=0,z=0):
                if b not in pivots:return
                a,f,g=A([x,y,z])*.5
                values[b,'rotation']=(sin(a)*cos(f)*cos(g)+cos(a)*sin(f)*sin(g),
                         cos(a)*sin(f)*cos(g)-sin(a)*cos(f)*sin(g),
                         cos(a)*cos(f)*sin(g)+sin(a)*sin(f)*cos(g),
                         cos(a)*cos(f)*cos(g)-sin(a)*sin(f)*sin(g))
            turn=.048*wave
            nod=.053*wave
            lift=.012*wave
            recoil=0
            if attack:
                turn=[-.88,.07,1.12,-.28,.35,-.52,.62,-.13][i]*p*(-1 if dark else 1)
                nod=[.18,.49,.28,.35,-.12,.14,.42,.55][i]*p
                lift=(.15 if i==7 else .044)*prep+.026*hit
                recoil=(.045+.018*idx)*p
            elif move:
                turn=.17*wave
                nod=.19*pulse
                lift=.074*pulse
            elif name in ('brace','block','shock','doubt','grumble'):
                nod=-.32*hit
                turn=.22*wave
            elif name=='doze':nod=.29*pulse
            elif name=='watch':turn=.62*wave
            elif name=='ready':lift=.082*pulse
            else:
                turn+=.048*(k%5)*wave
                nod+=.027*(k%6)*pulse
            values['Root','translation']=(0,lift+.014,recoil)
            rot('Body',nod+.82*fall,turn,.06*wave+.68*fall)
            rot('Head',-.45*nod+.11*wave,.23*wave if name=='watch' else -.19*turn,.077*wave)
            rot('Steed',-.24*p if attack else .08*wave,.07*wave)
            rot('Rider',-.25*nod,.33*turn)
            rot('Tail',0,.12*wave)
            if not dark and attack:
                values['Head','scale']=(1+.09*prep,1-.21*prep+.06*hit,1+.07*prep)
            rot('Lure',-.31*p if attack else .16*wave,.19*wave)
            for part in ('Head','Steed'):
                rot(part+'Jaw',(.43*prep-.16*hit) if attack else .07*wave)
                for s in (-1,1):
                    eye=part+'Eye'+str(s)
                    blink=pulse if name=='doze' else max(0,1-abs(t-.8)*15)
                    if eye in pivots:values[eye,'scale']=(1,1-.93*blink-(.35*hit if attack else 0),1)
            for s in (-1,1):
                swing=.12*wave*s
                reach=.12*pulse
                if attack:
                    swing=(-.42 if s<0 else [-.48,-.98,.2,-.54,-.84,.32,-.22,-1][i])*p
                    reach=(.46+.035*idx)*p
                elif name in ('hello','salute','cheer','bluff'):reach=1.22*pulse
                rot('Arm'+str(s),swing,.19*s*wave,s*reach)
                rot('Fore'+str(s),-.31*reach,.12*wave)
                rot('Hand'+str(s),(.15*wave if not attack else .27*p),0,s*.14*wave)
            if attack:
                # Keep the grip anchored while compensating for arm swing.
                rot('Shaft',[.91,1.7,1.36,1.54,.62,2.1,1.16,1.85][i]*p,-turn,-.44*p)
            for j,b in enumerate(pivots):
                if b.startswith('Silk'):rot(b,.16*sin(tau*t+j),.18*wave,.13*cos(tau*t+j))
            frames.append(values)
        yield name,duration,frames

def export(textures):
    blob=bytearray()
    views=[]; accessors=[]; nodes=[]; animations=[]
    def add(data):
        views.append(dict(buffer=0,byteOffset=len(blob),byteLength=len(data)))
        blob.extend(data);blob.extend(bytes(-len(blob)%4))
        return len(views)-1
    cache={}
    def acc(values,kind,dtype='f',bounds=False):
        a=np.asarray(values,dtype=dtype)
        raw=a.tobytes()
        tag=(kind,dtype,raw)
        if tag in cache:return cache[tag]
        info=dict(bufferView=add(raw),componentType={'f':5126,'B':5121,'H':5123}[dtype],count=len(a),type=kind)
        if bounds:
            info.update(min=a.reshape(len(a),-1).min(0).tolist(),max=a.reshape(len(a),-1).max(0).tolist())
        accessors.append(info)
        cache[tag]=len(accessors)-1
        return cache[tag]
    xyz=A(verts)
    idxs=A(faces)
    normal=np.zeros_like(xyz)
    a,b,c=xyz[idxs].transpose(1,0,2)
    normals=np.cross(b-a,c-a)
    for indices in idxs.T:np.add.at(normal,indices,normals)
    normal=unit(normal)
    assert np.min(np.linalg.norm(normal,axis=1))>.99
    names=list(pivots)
    J=[];W=[];ibm=[]
    for name,p in pivots.items():
        parent=parents[name]
        if parent:nodes[names.index(parent)].setdefault('children',[]).append(len(nodes))
        nodes.append(dict(name=name,translation=(p-pivots.get(parent,0)).tolist()))
        mat=np.eye(4);mat[3,:3]=-p;ibm.append(mat.flatten())
    nodes.append(dict(name=key,mesh=0,skin=0))
    for w in weights:
        first,second,weight=w if isinstance(w,tuple) else (w,'Root',0)
        J.append([names.index(first),names.index(second),0,0]); W.append([1-weight,weight,0,0])
    attr=dict(POSITION=acc(xyz,'VEC3',bounds=True),NORMAL=acc(normal,'VEC3'),TEXCOORD_0=acc(uvs,'VEC2'),
              JOINTS_0=acc(J,'VEC4','B'),WEIGHTS_0=acc(W,'VEC4'))
    prim=dict(attributes=attr,indices=acc(idxs.flatten(),'SCALAR','H'),material=0)
    for name,duration,frames in animate():
        channels=[];samplers=[]
        times=acc(np.linspace(0,duration,len(frames)),'SCALAR',bounds=True)
        for bone,path in frames[0]:
            data=A([f[bone,path] for f in frames])
            if np.allclose(data,data[0]):continue
            channels.append(dict(sampler=len(samplers),target=dict(node=names.index(bone),path=path)))
            samplers.append(dict(input=times,output=acc(data,'VEC'+str(data.shape[1]))))
        animations.append(dict(name=name,channels=channels,samplers=samplers))
    gltf=dict(asset=dict(version='2.0',generator='Living Chess / Moon & Abyss'),scene=0,
      scenes=[dict(nodes=[0,len(names)])],nodes=nodes,meshes=[dict(primitives=[prim])],
      skins=[dict(joints=list(range(len(names))),skeleton=0,inverseBindMatrices=acc(ibm,'MAT4'))],
      animations=animations,bufferViews=views,accessors=accessors,
      materials=[dict(name=key+'Nacre',pbrMetallicRoughness=dict(baseColorTexture=dict(index=0),
            metallicFactor=.14,roughnessFactor=.36),emissiveTexture=dict(index=1),emissiveFactor=[.82]*3)],
      images=[dict(bufferView=add(t),mimeType='image/webp') for t in textures],
      textures=[dict(extensions=dict(EXT_texture_webp=dict(source=i))) for i in [0,1]],
      extensionsUsed=['EXT_texture_webp'],extensionsRequired=['EXT_texture_webp'],
      buffers=[dict(byteLength=len(blob))])
    data=json.dumps(gltf,separators=(',',':')).encode()
    data+=b' '*(-len(data)%4)
    return struct.pack('<4sIII4s',b'glTF',2,28+len(data)+len(blob),len(data),b'JSON')+data+struct.pack('<I4s',len(blob),b'BIN\0')+blob

if __name__=='__main__':
    for dark in (False,True):
        maps={name:[atlas(dark,size,e) for e in [False,True]] for name,size in [('',1024),('-lite',512)]}
        for idx,role in enumerate(roles):
            key=('b' if dark else 'w')+role
            head_n=24 if dark and idx==0 else 32
            strands=([10,12,14,12,16,14] if dark else [12,16,23,14,21,20])[idx]
            pivots={}; parents={}
            verts=[];uvs=[];weights=[];faces=[]
            figure()
            print(key,len(faces),len(pivots),np.round(np.ptp(verts,axis=0),2),flush=True)
            for suffix,textures in maps.items():
                (OUT/(key+suffix+'.glb')).write_bytes(export(textures))
    (OUT/'names.json').write_text(json.dumps({k:[v['title'] for v in x['attacks'].values()] for k,x in design.items()},ensure_ascii=False,indent=2)+'\n')
