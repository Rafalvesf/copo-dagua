((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cWL(d,e,f,g){return new B.Kr(d,e,f,g,null)},
bdg(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.al(0,w.rf(A.ak(x.Mz(w)/t,0,1)))},
dto(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.Mz(n),j=n.Mz(n),i=p.Mz(l),h=l.Mz(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdg(d,q,o),B.bdg(d,o,x),B.bdg(d,x,m),B.bdg(d,m,q)]
v=A.dj()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dA_(){var x=A.fS()
return new B.aBz(x,$.ab())},
ddj(d,e,f){return Math.log(f/d)/Math.log(e/100)},
deK(d,e){var x,w,v,u,t,s,r=new A.dc(new Float64Array(16))
r.c3(d)
r.l3(r)
x=e.a
w=e.b
v=new A.er(new Float64Array(3))
v.h7(x,w,0)
v=r.mL(v)
u=e.c
t=new A.er(new Float64Array(3))
t.h7(u,w,0)
t=r.mL(t)
w=e.d
s=new A.er(new Float64Array(3))
s.h7(u,w,0)
s=r.mL(s)
u=new A.er(new Float64Array(3))
u.h7(x,w,0)
u=r.mL(u)
x=new A.er(new Float64Array(3))
x.c3(v)
w=new A.er(new Float64Array(3))
w.c3(t)
v=new A.er(new Float64Array(3))
v.c3(s)
t=new A.er(new Float64Array(3))
t.c3(u)
return new B.a7b(x,w,v,t)},
dd8(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.R,w=0;w<4;++w){v=r[w]
u=B.dto(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.L(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.L(x.a,t)}return B.d_5(x)},
d_5(d){return new A.L(A.jd(C.k.a7(d.a,9)),A.jd(C.k.a7(d.b,9)))},
dGz(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bG:C.av},
Kr:function Kr(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aes:function aes(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.eq$=f
_.bG$=g
_.c=_.a=null},
c61:function c61(){},
aIs:function aIs(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aBz:function aBz(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aG$=_.bt$=0},
adS:function adS(d,e){this.a=d
this.b=e},
bli:function bli(d,e){this.a=d
this.b=e},
akh:function akh(){},
a7b:function a7b(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[177],B)
D=c[446]
B.Kr.prototype={
P(){var x=null,w=y.z
return new B.aes(new A.cv(x,w),new A.cv(x,w),x,x)}}
B.aes.prototype={
gdS(){var x=this.d
if(x===$){this.a.toString
x=B.dA_()
this.d=x}return x},
gQg(){var x,w=$.aA.a8$.x.h(0,this.e).gaO()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.XO(new A.ac(0,0,0+x.a,0+x.b))},
gV8(){var x=$.aA.a8$.x.h(0,this.f).gaO()
x.toString
x=y.g.a(x).gM(0)
return new A.ac(0,0,0+x.a,0+x.b)},
Ds(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.R)){x=new A.dc(new Float64Array(16))
x.c3(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dc(new Float64Array(16))
w.c3(a0)
w.e6(a1.a,a1.b,0,1)
v=B.deK(w,d.gV8())
if(d.gQg().gazT(0))return w
x=d.gQg()
u=d.ay
t=A.fS()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e6(q/2,o/2,0,1)
t.tF(u)
t.e6(-q/2,-o/2,0,1)
u=new A.er(new Float64Array(3))
u.h7(r,x,0)
u=t.mL(u)
q=new A.er(new Float64Array(3))
q.h7(s,x,0)
q=t.mL(q)
x=new A.er(new Float64Array(3))
x.h7(s,p,0)
x=t.mL(x)
s=new A.er(new Float64Array(3))
s.h7(r,p,0)
s=t.mL(s)
r=new Float64Array(3)
new A.er(r).c3(u)
u=new Float64Array(3)
new A.er(u).c3(q)
q=new Float64Array(3)
new A.er(q).c3(x)
x=new Float64Array(3)
new A.er(x).c3(s)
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
x=new A.er(new Float64Array(3))
x.h7(m,l,0)
u=new A.er(new Float64Array(3))
u.h7(k,l,0)
s=new A.er(new Float64Array(3))
s.h7(k,j,0)
r=new A.er(new Float64Array(3))
r.h7(m,j,0)
q=new A.er(new Float64Array(3))
q.c3(x)
x=new A.er(new Float64Array(3))
x.c3(u)
u=new A.er(new Float64Array(3))
u.c3(s)
s=new A.er(new Float64Array(3))
s.c3(r)
i=new B.a7b(q,x,u,s)
h=B.dd8(i,v)
if(h.l(0,C.R))return w
x=w.a_v().a
u=x[0]
x=x[1]
g=a0.Ca()
u-=h.a*g
x-=h.b*g
f=new A.dc(new Float64Array(16))
f.c3(a0)
s=new A.er(new Float64Array(3))
s.h7(u,x,0)
f.aey(s)
e=B.dd8(i,B.deK(f,d.gV8()))
if(e.l(0,C.R))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dc(new Float64Array(16))
x.c3(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dc(new Float64Array(16))
s.c3(a0)
r=new A.er(new Float64Array(3))
r.h7(u,x,0)
s.aey(r)
return s},
a4a(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dc(new Float64Array(16))
x.c3(d)
return x}w=q.gdS().a.Ca()
x=q.gV8()
v=q.gQg()
u=q.gV8()
t=q.gQg()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ak(s,t.ax,t.at)/w
x=new A.dc(new Float64Array(16))
x.c3(d)
x.mQ(r,r,r,1)
return x},
b7d(d,e,f){var x,w,v,u
if(e===0){x=new A.dc(new Float64Array(16))
x.c3(d)
return x}w=this.gdS().nt(f)
x=new A.dc(new Float64Array(16))
x.c3(d)
v=w.a
u=w.b
x.e6(v,u,0,1)
x.tF(-e)
x.e6(-v,-u,0,1)
return x},
RB(d){var x
A:{x=!0
if(D.clR===d){x=!1
break A}if(D.zO===d){this.a.toString
break A}if(D.to===d||d==null){this.a.toString
break A}x=null}return x},
alf(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zO
else return D.to},
b8Y(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gS4())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gSa())
v.w=null}v.Q=v.ch=null
v.at=v.gdS().a.Ca()
v.as=v.gdS().nt(d.b)
v.ax=v.ay},
b9_(d){var x,w,v,u,t,s,r=this,q=r.gdS().a.Ca(),p=r.x=d.c,o=r.gdS().nt(p),n=r.ch
if(n===D.to)n=r.ch=r.alf(d)
else if(n==null){n=r.alf(d)
r.ch=n}if(!r.RB(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdS().sv(0,r.a4a(r.gdS().a,n*d.d/q))
x=r.gdS().nt(p)
n=r.gdS()
w=r.gdS().a
v=r.as
v.toString
n.sv(0,r.Ds(w,x.aA(0,v)))
u=r.gdS().nt(p)
p=r.as
p.toString
if(!B.d_5(p).l(0,B.d_5(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdS().sv(0,r.b7d(r.gdS().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dGz(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdS().sv(0,r.Ds(r.gdS().a,s))
r.as=r.gdS().nt(p)
break}r.a.toString},
b8W(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gS4())
x=l.w
if(x!=null)x.a.a1(0,l.gSa())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.RB(x)){l.Q=null
return}A:{if(D.to===x){x=d.a.a
if(x.gex()<50){l.Q=null
return}w=l.gdS().a.a_v().a
v=w[0]
w=w[1]
l.a.toString
u=A.aru(0.0000135,v,x.a,0,C.fn)
l.a.toString
t=A.aru(0.0000135,w,x.b,0,C.fn)
x=x.gex()
l.a.toString
s=B.ddj(x,0.0000135,10)
x=u.gFv()
r=t.gFv()
q=y.A
p=q.i("fK<br.T>")
o=l.y
l.r=new A.bk(o,new A.fK(new A.ko(C.na),new A.bD(new A.L(v,w),new A.L(x,r),q),p),p.i("bk<br.T>"))
o.e=A.e9(0,0,0,C.k.aK(s*1000),0,0)
o.am(0,l.gS4())
l.y.cU(0)
break A}if(D.zO===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdS().a.Ca()
l.a.toString
m=A.aru(0.0026999999999999997,n,x/10,0,C.fn)
l.a.toString
s=B.ddj(w,0.0000135,0.1)
x=m.ix(0,s)
w=y.f
v=w.i("fK<br.T>")
r=l.z
l.w=new A.bk(r,new A.fK(new A.ko(C.na),new A.bD(n,x,w),v),v.i("bk<br.T>"))
r.e=A.e9(0,0,0,C.k.aK(s*1000),0,0)
r.am(0,l.gSa())
l.z.cU(0)
break A}break A}},
b5u(d){var x,w,v,u,t,s,r,q=this,p=d.gh3(),o=d.gbA(d)
if(y.l.b(d)){x=d.gdW(d)===C.f2
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gtY())
w=d.gtY()
v=A.M1(d.gdP(d),null,w,x)
if(!q.RB(D.to)){q.a.toString
return}u=q.gdS().nt(p)
t=q.gdS().nt(p.aA(0,v))
q.gdS().sv(0,q.Ds(q.gdS().a,t.aA(0,u)))
q.a.toString
return}if(d.gtY().b===0)return
x=d.gtY()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghE(d)
else return
q.a.toString
if(!q.RB(D.zO))return
u=q.gdS().nt(p)
q.gdS().sv(0,q.a4a(q.gdS().a,s))
r=q.gdS().nt(p)
q.gdS().sv(0,q.Ds(q.gdS().a,r.aA(0,u)))
q.a.toString},
b2g(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gS4())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdS().a.a_v().a
x=q[0]
q=q[1]
w=r.gdS()
v=r.gdS().a
u=r.gdS()
t=r.r
s=t.b
t=t.a
w.sv(0,r.Ds(v,u.nt(s.aN(0,t.gv(t))).aA(0,r.gdS().nt(new A.L(x,q)))))},
b3w(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gSa())
s.w=null
r=s.z
r.sv(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aN(0,r.gv(r))
r=s.gdS().a.Ca()
x=s.gdS()
v=s.x
v===$&&A.b()
u=x.nt(v)
s.gdS().sv(0,s.a4a(s.gdS().a,w/r))
t=s.gdS().nt(s.x)
s.gdS().sv(0,s.Ds(s.gdS().a,t.aA(0,u)))},
b4A(){this.p(new B.c61())},
ag(){var x=this,w=null
x.av()
x.y=A.cF(w,w,w,w,x)
x.z=A.cF(w,w,w,w,x)
x.gdS().am(0,x.gamL())},
bk(d){this.bE(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdS().a1(0,x.gamL())
x.a.toString
w=x.gdS()
w.a0$=$.ab()
w.X$=0
x.aP5()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdS().a
w=u.a.w
v=new B.aIs(w,u.e,C.x,!0,x,t,t)
return A.Av(C.fB,A.d2(C.bD,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gb8V(),u.gb8X(),u.gb8Z(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.L(0,-0.005)),u.f,t,t,t,u.gb5t(),t)}}
B.aIs.prototype={
t(d){var x=this,w=A.NL(x.w,new A.h7(x.c,x.d),null,x.r,!0)
return A.rR(w,x.e,null)}}
B.aBz.prototype={
nt(d){var x=this.a,w=new A.dc(new Float64Array(16))
if(w.l3(x)===0)A.ah(A.fZ(x,"other","Matrix cannot be inverted"))
x=new A.er(new Float64Array(3))
x.h7(d.a,d.b,0)
x=w.mL(x).a
return new A.L(x[0],x[1])}}
B.adS.prototype={
I(){return"_GestureType."+this.b}}
B.bli.prototype={
I(){return"PanAxis."+this.b}}
B.akh.prototype={
bT(){this.ct()
this.cO()
this.fZ()},
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gfH())
x.bG$=null
x.a9()}}
B.a7b.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7b&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8p)","~(a8q)","~(Vv)","~(mi)"])
B.c61.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akh.prototype
x.aP5=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aes.prototype,"gb8X","b8Y",1)
x(v,"gb8Z","b9_",2)
x(v,"gb8V","b8W",3)
x(v,"gb5t","b5u",4)
w(v,"gS4","b2g",0)
w(v,"gSa","b3w",0)
w(v,"gamL","b4A",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Kr,A.I)
w(B.akh,A.a2)
w(B.aes,B.akh)
w(B.c61,A.bS)
w(B.aIs,A.G)
w(B.aBz,A.d1)
v(A.fi,[B.adS,B.bli])
w(B.a7b,A.M)
x(B.akh,A.hM)})()
A.bF(b.typeUniverse,JSON.parse('{"Kr":{"I":[],"e":[],"f":[]},"aes":{"a2":["Kr"]},"aIs":{"G":[],"e":[],"f":[]},"aBz":{"d1":["dc"],"aX":[]}}'))
var y={z:A.C("cv<a2<I>>"),B:A.C("M5"),l:A.C("Fv"),g:A.C("aj"),A:A.C("bD<L>"),f:A.C("bD<T>")};(function constants(){D.cpj=new B.bli(3,"free")
D.to=new B.adS(0,"pan")
D.zO=new B.adS(1,"scale")
D.clR=new B.adS(2,"rotate")})()};
(a=>{a["31H2Ter1juECRjAb9nCQI7PyQSM="]=a.current})($__dart_deferred_initializers__);