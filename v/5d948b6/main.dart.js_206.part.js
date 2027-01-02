((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
d3K(d,e,f,g){return new B.L2(d,e,f,g,null)},
bfD(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.az(0,e)
w=f.az(0,e)
return e.an(0,w.rj(A.an(x.Nt(w)/t,0,1)))},
dBR(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.az(0,q),o=e.b,n=o.az(0,q),m=e.d,l=m.az(0,q),k=p.Nt(n),j=n.Nt(n),i=p.Nt(l),h=l.Nt(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bfD(d,q,o),B.bfD(d,o,x),B.bfD(d,x,m),B.bfD(d,m,q)]
v=A.dD()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bh()},
dIw(){var x=A.fU()
return new B.aDu(x,$.ac())},
dlp(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dmY(d,e){var x,w,v,u,t,s,r=new A.dm(new Float64Array(16))
r.cc(d)
r.l6(r)
x=e.a
w=e.b
v=new A.ev(new Float64Array(3))
v.hd(x,w,0)
v=r.mR(v)
u=e.c
t=new A.ev(new Float64Array(3))
t.hd(u,w,0)
t=r.mR(t)
w=e.d
s=new A.ev(new Float64Array(3))
s.hd(u,w,0)
s=r.mR(s)
u=new A.ev(new Float64Array(3))
u.hd(x,w,0)
u=r.mR(u)
x=new A.ev(new Float64Array(3))
x.cc(v)
w=new A.ev(new Float64Array(3))
w.cc(t)
v=new A.ev(new Float64Array(3))
v.cc(s)
t=new A.ev(new Float64Array(3))
t.cc(u)
return new B.a8k(x,w,v,t)},
dld(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.T,w=0;w<4;++w){v=r[w]
u=B.dBR(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.N(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.N(x.a,t)}return B.d79(x)},
d79(d){return new A.N(A.jj(C.l.a5(d.a,9)),A.jj(C.l.a5(d.b,9)))},
dP6(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bw:C.aw},
L2:function L2(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
afS:function afS(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.eu$=f
_.bG$=g
_.c=_.a=null},
c9j:function c9j(){},
aKq:function aKq(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aDu:function aDu(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aG$=_.b7$=0},
afd:function afd(d,e){this.a=d
this.b=e},
bnQ:function bnQ(d,e){this.a=d
this.b=e},
alZ:function alZ(){},
a8k:function a8k(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[190],B)
D=c[456]
B.L2.prototype={
P(){var x=null,w=y.z
return new B.afS(new A.ch(x,w),new A.ch(x,w),x,x)}}
B.afS.prototype={
gdY(){var x=this.d
if(x===$){this.a.toString
x=B.dIw()
this.d=x}return x},
gRc(){var x,w=$.aC.ac$.x.h(0,this.e).gaM()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.YV(new A.ae(0,0,0+x.a,0+x.b))},
gWc(){var x=$.aC.ac$.x.h(0,this.f).gaM()
x.toString
x=y.g.a(x).gN(0)
return new A.ae(0,0,0+x.a,0+x.b)},
E7(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.T)){x=new A.dm(new Float64Array(16))
x.cc(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dm(new Float64Array(16))
w.cc(a0)
w.ea(a1.a,a1.b,0,1)
v=B.dmY(w,d.gWc())
if(d.gRc().gaBv(0))return w
x=d.gRc()
u=d.ay
t=A.fU()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.ea(q/2,o/2,0,1)
t.tM(u)
t.ea(-q/2,-o/2,0,1)
u=new A.ev(new Float64Array(3))
u.hd(r,x,0)
u=t.mR(u)
q=new A.ev(new Float64Array(3))
q.hd(s,x,0)
q=t.mR(q)
x=new A.ev(new Float64Array(3))
x.hd(s,p,0)
x=t.mR(x)
s=new A.ev(new Float64Array(3))
s.hd(r,p,0)
s=t.mR(s)
r=new Float64Array(3)
new A.ev(r).cc(u)
u=new Float64Array(3)
new A.ev(u).cc(q)
q=new Float64Array(3)
new A.ev(q).cc(x)
x=new Float64Array(3)
new A.ev(x).cc(s)
s=r[0]
p=u[0]
o=q[0]
n=x[0]
m=Math.min(s,Math.min(p,Math.min(o,n)))
r=r[1]
u=u[1]
q=q[1]
x=x[1]
l=Math.min(r,Math.min(u,Math.min(q,x)))
k=Math.max(s,Math.max(p,Math.max(o,n)))
j=Math.max(r,Math.max(u,Math.max(q,x)))
x=new A.ev(new Float64Array(3))
x.hd(m,l,0)
u=new A.ev(new Float64Array(3))
u.hd(k,l,0)
s=new A.ev(new Float64Array(3))
s.hd(k,j,0)
r=new A.ev(new Float64Array(3))
r.hd(m,j,0)
q=new A.ev(new Float64Array(3))
q.cc(x)
x=new A.ev(new Float64Array(3))
x.cc(u)
u=new A.ev(new Float64Array(3))
u.cc(s)
s=new A.ev(new Float64Array(3))
s.cc(r)
i=new B.a8k(q,x,u,s)
h=B.dld(i,v)
if(h.l(0,C.T))return w
x=w.a0B().a
u=x[0]
x=x[1]
g=a0.CO()
u-=h.a*g
x-=h.b*g
f=new A.dm(new Float64Array(16))
f.cc(a0)
s=new A.ev(new Float64Array(3))
s.hd(u,x,0)
f.afN(s)
e=B.dld(i,B.dmY(f,d.gWc()))
if(e.l(0,C.T))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dm(new Float64Array(16))
x.cc(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dm(new Float64Array(16))
s.cc(a0)
r=new A.ev(new Float64Array(3))
r.hd(u,x,0)
s.afN(r)
return s},
a5h(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dm(new Float64Array(16))
x.cc(d)
return x}w=q.gdY().a.CO()
x=q.gWc()
v=q.gRc()
u=q.gWc()
t=q.gRc()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.an(s,t.ax,t.at)/w
x=new A.dm(new Float64Array(16))
x.cc(d)
x.mW(r,r,r,1)
return x},
b9i(d,e,f){var x,w,v,u
if(e===0){x=new A.dm(new Float64Array(16))
x.cc(d)
return x}w=this.gdY().nA(f)
x=new A.dm(new Float64Array(16))
x.cc(d)
v=w.a
u=w.b
x.ea(v,u,0,1)
x.tM(-e)
x.ea(-v,-u,0,1)
return x},
SB(d){var x
A:{x=!0
if(D.cqK===d){x=!1
break A}if(D.Ar===d){this.a.toString
break A}if(D.u0===d||d==null){this.a.toString
break A}x=null}return x},
amE(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Ar
else return D.u0},
bb6(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.d3(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gT3())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.d3(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gT9())
v.w=null}v.Q=v.ch=null
v.at=v.gdY().a.CO()
v.as=v.gdY().nA(d.b)
v.ax=v.ay},
bb8(d){var x,w,v,u,t,s,r=this,q=r.gdY().a.CO(),p=r.x=d.c,o=r.gdY().nA(p),n=r.ch
if(n===D.u0)n=r.ch=r.amE(d)
else if(n==null){n=r.amE(d)
r.ch=n}if(!r.SB(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdY().su(0,r.a5h(r.gdY().a,n*d.d/q))
x=r.gdY().nA(p)
n=r.gdY()
w=r.gdY().a
v=r.as
v.toString
n.su(0,r.E7(w,x.az(0,v)))
u=r.gdY().nA(p)
p=r.as
p.toString
if(!B.d79(p).l(0,B.d79(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdY().su(0,r.b9i(r.gdY().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dP6(n,o)}n=r.as
n.toString
s=o.az(0,n)
r.gdY().su(0,r.E7(r.gdY().a,s))
r.as=r.gdY().nA(p)
break}r.a.toString},
bb4(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gT3())
x=l.w
if(x!=null)x.a.a1(0,l.gT9())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.SB(x)){l.Q=null
return}A:{if(D.u0===x){x=d.a.a
if(x.gey()<50){l.Q=null
return}w=l.gdY().a.a0B().a
v=w[0]
w=w[1]
l.a.toString
u=A.ato(0.0000135,v,x.a,0,C.fF)
l.a.toString
t=A.ato(0.0000135,w,x.b,0,C.fF)
x=x.gey()
l.a.toString
s=B.dlp(x,0.0000135,10)
x=u.gGf()
r=t.gGf()
q=y.A
p=q.i("fL<bv.T>")
o=l.y
l.r=new A.bn(o,new A.fL(new A.kv(C.nK),new A.bI(new A.N(v,w),new A.N(x,r),q),p),p.i("bn<bv.T>"))
o.e=A.dY(0,0,0,C.l.aC(s*1000),0,0)
o.am(0,l.gT3())
l.y.cB(0)
break A}if(D.Ar===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdY().a.CO()
l.a.toString
m=A.ato(0.0026999999999999997,n,x/10,0,C.fF)
l.a.toString
s=B.dlp(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fL<bv.T>")
r=l.z
l.w=new A.bn(r,new A.fL(new A.kv(C.nK),new A.bI(n,x,w),v),v.i("bn<bv.T>"))
r.e=A.dY(0,0,0,C.l.aC(s*1000),0,0)
r.am(0,l.gT9())
l.z.cB(0)
break A}break A}},
b7v(d){var x,w,v,u,t,s,r,q=this,p=d.gfX(),o=d.gck(d)
if(y.l.b(d)){x=d.ge1(d)===C.fh
if(x)q.a.toString
if(x){q.a.toString
x=o.an(0,d.gu4())
w=d.gu4()
v=A.ME(d.gdU(d),null,w,x)
if(!q.SB(D.u0)){q.a.toString
return}u=q.gdY().nA(p)
t=q.gdY().nA(p.az(0,v))
q.gdY().su(0,q.E7(q.gdY().a,t.az(0,u)))
q.a.toString
return}if(d.gu4().b===0)return
x=d.gu4()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghJ(d)
else return
q.a.toString
if(!q.SB(D.Ar))return
u=q.gdY().nA(p)
q.gdY().su(0,q.a5h(q.gdY().a,s))
r=q.gdY().nA(p)
q.gdY().su(0,q.E7(q.gdY().a,r.az(0,u)))
q.a.toString},
b4h(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gT3())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.gdY().a.a0B().a
x=q[0]
q=q[1]
w=r.gdY()
v=r.gdY().a
u=r.gdY()
t=r.r
s=t.b
t=t.a
w.su(0,r.E7(v,u.nA(s.aH(0,t.gu(t))).az(0,r.gdY().nA(new A.N(x,q)))))},
b5x(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gT9())
s.w=null
r=s.z
r.su(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aH(0,r.gu(r))
r=s.gdY().a.CO()
x=s.gdY()
v=s.x
v===$&&A.b()
u=x.nA(v)
s.gdY().su(0,s.a5h(s.gdY().a,w/r))
t=s.gdY().nA(s.x)
s.gdY().su(0,s.E7(s.gdY().a,t.az(0,u)))},
b6B(){this.p(new B.c9j())},
af(){var x=this,w=null
x.au()
x.y=A.cw(w,w,w,w,x)
x.z=A.cw(w,w,w,w,x)
x.gdY().am(0,x.gao8())},
bk(d){this.bE(d)
this.a.toString
return},
n(){var x=this,w=x.y
w===$&&A.b()
w.n()
w=x.z
w===$&&A.b()
w.n()
x.gdY().a1(0,x.gao8())
x.a.toString
w=x.gdY()
w.a0$=$.ac()
w.X$=0
x.aQU()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdY().a
w=u.a.w
v=new B.aKq(w,u.e,C.x,!0,x,t,t)
return A.B_(C.fV,A.d0(C.bv,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbb3(),u.gbb5(),u.gbb7(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.N(0,-0.005)),u.f,t,t,t,u.gb7u(),t)}}
B.aKq.prototype={
t(d){var x=this,w=A.Ce(x.w,new A.fF(x.c,x.d),null,x.r,!0)
return A.t6(w,x.e,null)}}
B.aDu.prototype={
nA(d){var x=this.a,w=new A.dm(new Float64Array(16))
if(w.l6(x)===0)A.ai(A.h1(x,"other","Matrix cannot be inverted"))
x=new A.ev(new Float64Array(3))
x.hd(d.a,d.b,0)
x=w.mR(x).a
return new A.N(x[0],x[1])}}
B.afd.prototype={
J(){return"_GestureType."+this.b}}
B.bnQ.prototype={
J(){return"PanAxis."+this.b}}
B.alZ.prototype={
bT(){this.cv()
this.cS()
this.fQ()},
n(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gfF())
x.bG$=null
x.a8()}}
B.a8k.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a8k&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.aw(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a9x)","~(a9y)","~(Ws)","~(my)"])
B.c9j.prototype={
$0(){},
$S:0};(function aliases(){var x=B.alZ.prototype
x.aQU=x.n})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.afS.prototype,"gbb5","bb6",1)
x(v,"gbb7","bb8",2)
x(v,"gbb3","bb4",3)
x(v,"gb7u","b7v",4)
w(v,"gT3","b4h",0)
w(v,"gT9","b5x",0)
w(v,"gao8","b6B",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.L2,A.I)
w(B.alZ,A.Y)
w(B.afS,B.alZ)
w(B.c9j,A.bP)
w(B.aKq,A.G)
w(B.aDu,A.d_)
v(A.fo,[B.afd,B.bnQ])
w(B.a8k,A.O)
x(B.alZ,A.hE)})()
A.bz(b.typeUniverse,JSON.parse('{"L2":{"I":[],"e":[],"h":[]},"afS":{"Y":["L2"]},"aKq":{"G":[],"e":[],"h":[]},"aDu":{"d_":["dm"],"b0":[]}}'))
var y={z:A.A("ch<Y<I>>"),B:A.A("MI"),l:A.A("G1"),g:A.A("al"),A:A.A("bI<N>"),f:A.A("bI<V>")};(function constants(){D.cup=new B.bnQ(3,"free")
D.u0=new B.afd(0,"pan")
D.Ar=new B.afd(1,"scale")
D.cqK=new B.afd(2,"rotate")})()};
(a=>{a["VPK+6T5vgW8WsCiWDvn+Qsp0vm0="]=a.current})($__dart_deferred_initializers__);