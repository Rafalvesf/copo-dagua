((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cWW(d,e,f,g){return new B.Kt(d,e,f,g,null)},
bdi(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.al(0,w.rg(A.ak(x.MA(w)/t,0,1)))},
dty(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.MA(n),j=n.MA(n),i=p.MA(l),h=l.MA(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdi(d,q,o),B.bdi(d,o,x),B.bdi(d,x,m),B.bdi(d,m,q)]
v=A.dk()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dA9(){var x=A.fS()
return new B.aBB(x,$.ac())},
ddt(d,e,f){return Math.log(f/d)/Math.log(e/100)},
deU(d,e){var x,w,v,u,t,s,r=new A.dc(new Float64Array(16))
r.c3(d)
r.l4(r)
x=e.a
w=e.b
v=new A.es(new Float64Array(3))
v.h7(x,w,0)
v=r.mL(v)
u=e.c
t=new A.es(new Float64Array(3))
t.h7(u,w,0)
t=r.mL(t)
w=e.d
s=new A.es(new Float64Array(3))
s.h7(u,w,0)
s=r.mL(s)
u=new A.es(new Float64Array(3))
u.h7(x,w,0)
u=r.mL(u)
x=new A.es(new Float64Array(3))
x.c3(v)
w=new A.es(new Float64Array(3))
w.c3(t)
v=new A.es(new Float64Array(3))
v.c3(s)
t=new A.es(new Float64Array(3))
t.c3(u)
return new B.a7d(x,w,v,t)},
ddi(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.R,w=0;w<4;++w){v=r[w]
u=B.dty(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.L(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.L(x.a,t)}return B.d_g(x)},
d_g(d){return new A.L(A.iA(C.k.a7(d.a,9)),A.iA(C.k.a7(d.b,9)))},
dGJ(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bG:C.av},
Kt:function Kt(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aev:function aev(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.er$=f
_.bG$=g
_.c=_.a=null},
c65:function c65(){},
aIt:function aIt(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aBB:function aBB(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aG$=_.bt$=0},
adV:function adV(d,e){this.a=d
this.b=e},
blk:function blk(d,e){this.a=d
this.b=e},
akk:function akk(){},
a7d:function a7d(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[177],B)
D=c[446]
B.Kt.prototype={
P(){var x=null,w=y.z
return new B.aev(new A.cv(x,w),new A.cv(x,w),x,x)}}
B.aev.prototype={
gdS(){var x=this.d
if(x===$){this.a.toString
x=B.dA9()
this.d=x}return x},
gQh(){var x,w=$.aA.a8$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.XP(new A.ab(0,0,0+x.a,0+x.b))},
gV9(){var x=$.aA.a8$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gM(0)
return new A.ab(0,0,0+x.a,0+x.b)},
Du(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.R)){x=new A.dc(new Float64Array(16))
x.c3(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dc(new Float64Array(16))
w.c3(a0)
w.e6(a1.a,a1.b,0,1)
v=B.deU(w,d.gV9())
if(d.gQh().gazV(0))return w
x=d.gQh()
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
u=new A.es(new Float64Array(3))
u.h7(r,x,0)
u=t.mL(u)
q=new A.es(new Float64Array(3))
q.h7(s,x,0)
q=t.mL(q)
x=new A.es(new Float64Array(3))
x.h7(s,p,0)
x=t.mL(x)
s=new A.es(new Float64Array(3))
s.h7(r,p,0)
s=t.mL(s)
r=new Float64Array(3)
new A.es(r).c3(u)
u=new Float64Array(3)
new A.es(u).c3(q)
q=new Float64Array(3)
new A.es(q).c3(x)
x=new Float64Array(3)
new A.es(x).c3(s)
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
x=new A.es(new Float64Array(3))
x.h7(m,l,0)
u=new A.es(new Float64Array(3))
u.h7(k,l,0)
s=new A.es(new Float64Array(3))
s.h7(k,j,0)
r=new A.es(new Float64Array(3))
r.h7(m,j,0)
q=new A.es(new Float64Array(3))
q.c3(x)
x=new A.es(new Float64Array(3))
x.c3(u)
u=new A.es(new Float64Array(3))
u.c3(s)
s=new A.es(new Float64Array(3))
s.c3(r)
i=new B.a7d(q,x,u,s)
h=B.ddi(i,v)
if(h.l(0,C.R))return w
x=w.a_w().a
u=x[0]
x=x[1]
g=a0.Cc()
u-=h.a*g
x-=h.b*g
f=new A.dc(new Float64Array(16))
f.c3(a0)
s=new A.es(new Float64Array(3))
s.h7(u,x,0)
f.aez(s)
e=B.ddi(i,B.deU(f,d.gV9()))
if(e.l(0,C.R))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dc(new Float64Array(16))
x.c3(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dc(new Float64Array(16))
s.c3(a0)
r=new A.es(new Float64Array(3))
r.h7(u,x,0)
s.aez(r)
return s},
a4b(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dc(new Float64Array(16))
x.c3(d)
return x}w=q.gdS().a.Cc()
x=q.gV9()
v=q.gQh()
u=q.gV9()
t=q.gQh()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ak(s,t.ax,t.at)/w
x=new A.dc(new Float64Array(16))
x.c3(d)
x.mQ(r,r,r,1)
return x},
b7g(d,e,f){var x,w,v,u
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
RC(d){var x
A:{x=!0
if(D.clS===d){x=!1
break A}if(D.zR===d){this.a.toString
break A}if(D.tn===d||d==null){this.a.toString
break A}x=null}return x},
alg(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zR
else return D.tn},
b91(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a2(0,v.gS5())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a2(0,v.gSb())
v.w=null}v.Q=v.ch=null
v.at=v.gdS().a.Cc()
v.as=v.gdS().nt(d.b)
v.ax=v.ay},
b93(d){var x,w,v,u,t,s,r=this,q=r.gdS().a.Cc(),p=r.x=d.c,o=r.gdS().nt(p),n=r.ch
if(n===D.tn)n=r.ch=r.alg(d)
else if(n==null){n=r.alg(d)
r.ch=n}if(!r.RC(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdS().sv(0,r.a4b(r.gdS().a,n*d.d/q))
x=r.gdS().nt(p)
n=r.gdS()
w=r.gdS().a
v=r.as
v.toString
n.sv(0,r.Du(w,x.aA(0,v)))
u=r.gdS().nt(p)
p=r.as
p.toString
if(!B.d_g(p).l(0,B.d_g(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdS().sv(0,r.b7g(r.gdS().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dGJ(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdS().sv(0,r.Du(r.gdS().a,s))
r.as=r.gdS().nt(p)
break}r.a.toString},
b9_(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a2(0,l.gS5())
x=l.w
if(x!=null)x.a.a2(0,l.gSb())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.RC(x)){l.Q=null
return}A:{if(D.tn===x){x=d.a.a
if(x.geq()<50){l.Q=null
return}w=l.gdS().a.a_w().a
v=w[0]
w=w[1]
l.a.toString
u=A.arx(0.0000135,v,x.a,0,C.fn)
l.a.toString
t=A.arx(0.0000135,w,x.b,0,C.fn)
x=x.geq()
l.a.toString
s=B.ddt(x,0.0000135,10)
x=u.gFw()
r=t.gFw()
q=y.A
p=q.i("fK<br.T>")
o=l.y
l.r=new A.bk(o,new A.fK(new A.kp(C.nb),new A.bD(new A.L(v,w),new A.L(x,r),q),p),p.i("bk<br.T>"))
o.e=A.e9(0,0,0,C.k.aK(s*1000),0,0)
o.am(0,l.gS5())
l.y.cU(0)
break A}if(D.zR===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdS().a.Cc()
l.a.toString
m=A.arx(0.0026999999999999997,n,x/10,0,C.fn)
l.a.toString
s=B.ddt(w,0.0000135,0.1)
x=m.ix(0,s)
w=y.f
v=w.i("fK<br.T>")
r=l.z
l.w=new A.bk(r,new A.fK(new A.kp(C.nb),new A.bD(n,x,w),v),v.i("bk<br.T>"))
r.e=A.e9(0,0,0,C.k.aK(s*1000),0,0)
r.am(0,l.gSb())
l.z.cU(0)
break A}break A}},
b5x(d){var x,w,v,u,t,s,r,q=this,p=d.gh3(),o=d.gbA(d)
if(y.l.b(d)){x=d.gdW(d)===C.f2
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gtY())
w=d.gtY()
v=A.M3(d.gdP(d),null,w,x)
if(!q.RC(D.tn)){q.a.toString
return}u=q.gdS().nt(p)
t=q.gdS().nt(p.aA(0,v))
q.gdS().sv(0,q.Du(q.gdS().a,t.aA(0,u)))
q.a.toString
return}if(d.gtY().b===0)return
x=d.gtY()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghE(d)
else return
q.a.toString
if(!q.RC(D.zR))return
u=q.gdS().nt(p)
q.gdS().sv(0,q.a4b(q.gdS().a,s))
r=q.gdS().nt(p)
q.gdS().sv(0,q.Du(q.gdS().a,r.aA(0,u)))
q.a.toString},
b2j(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a2(0,r.gS5())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdS().a.a_w().a
x=q[0]
q=q[1]
w=r.gdS()
v=r.gdS().a
u=r.gdS()
t=r.r
s=t.b
t=t.a
w.sv(0,r.Du(v,u.nt(s.aO(0,t.gv(t))).aA(0,r.gdS().nt(new A.L(x,q)))))},
b3z(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a2(0,s.gSb())
s.w=null
r=s.z
r.sv(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aO(0,r.gv(r))
r=s.gdS().a.Cc()
x=s.gdS()
v=s.x
v===$&&A.b()
u=x.nt(v)
s.gdS().sv(0,s.a4b(s.gdS().a,w/r))
t=s.gdS().nt(s.x)
s.gdS().sv(0,s.Du(s.gdS().a,t.aA(0,u)))},
b4D(){this.p(new B.c65())},
ag(){var x=this,w=null
x.av()
x.y=A.cF(w,w,w,w,x)
x.z=A.cF(w,w,w,w,x)
x.gdS().am(0,x.gamM())},
bk(d){this.bE(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdS().a2(0,x.gamM())
x.a.toString
w=x.gdS()
w.a0$=$.ac()
w.X$=0
x.aP6()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdS().a
w=u.a.w
v=new B.aIt(w,u.e,C.x,!0,x,t,t)
return A.Aw(C.fC,A.d2(C.bD,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gb8Z(),u.gb90(),u.gb92(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.L(0,-0.005)),u.f,t,t,t,u.gb5w(),t)}}
B.aIt.prototype={
t(d){var x=this,w=A.BL(x.w,new A.h7(x.c,x.d),null,x.r,!0)
return A.rR(w,x.e,null)}}
B.aBB.prototype={
nt(d){var x=this.a,w=new A.dc(new Float64Array(16))
if(w.l4(x)===0)A.ah(A.fZ(x,"other","Matrix cannot be inverted"))
x=new A.es(new Float64Array(3))
x.h7(d.a,d.b,0)
x=w.mL(x).a
return new A.L(x[0],x[1])}}
B.adV.prototype={
I(){return"_GestureType."+this.b}}
B.blk.prototype={
I(){return"PanAxis."+this.b}}
B.akk.prototype={
bT(){this.ct()
this.cO()
this.fZ()},
m(){var x=this,w=x.bG$
if(w!=null)w.a2(0,x.gfH())
x.bG$=null
x.a9()}}
B.a7d.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7d&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8r)","~(a8s)","~(Vw)","~(mi)"])
B.c65.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akk.prototype
x.aP6=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aev.prototype,"gb90","b91",1)
x(v,"gb92","b93",2)
x(v,"gb8Z","b9_",3)
x(v,"gb5w","b5x",4)
w(v,"gS5","b2j",0)
w(v,"gSb","b3z",0)
w(v,"gamM","b4D",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Kt,A.I)
w(B.akk,A.a2)
w(B.aev,B.akk)
w(B.c65,A.bS)
w(B.aIt,A.G)
w(B.aBB,A.d1)
v(A.fi,[B.adV,B.blk])
w(B.a7d,A.M)
x(B.akk,A.hM)})()
A.bF(b.typeUniverse,JSON.parse('{"Kt":{"I":[],"e":[],"f":[]},"aev":{"a2":["Kt"]},"aIt":{"G":[],"e":[],"f":[]},"aBB":{"d1":["dc"],"aX":[]}}'))
var y={z:A.B("cv<a2<I>>"),B:A.B("M7"),l:A.B("Fw"),g:A.B("aj"),A:A.B("bD<L>"),f:A.B("bD<T>")};(function constants(){D.cpk=new B.blk(3,"free")
D.tn=new B.adV(0,"pan")
D.zR=new B.adV(1,"scale")
D.clS=new B.adV(2,"rotate")})()};
(a=>{a["q0DMOnNuBi5y6uTA+jtzQyhsj9s="]=a.current})($__dart_deferred_initializers__);