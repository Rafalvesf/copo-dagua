((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cX0(d,e,f,g){return new B.Kr(d,e,f,g,null)},
bdj(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.al(0,w.rf(A.ak(x.MA(w)/t,0,1)))},
dtF(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.MA(n),j=n.MA(n),i=p.MA(l),h=l.MA(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdj(d,q,o),B.bdj(d,o,x),B.bdj(d,x,m),B.bdj(d,m,q)]
v=A.dl()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dAg(){var x=A.fU()
return new B.aBD(x,$.ab())},
ddz(d,e,f){return Math.log(f/d)/Math.log(e/100)},
df_(d,e){var x,w,v,u,t,s,r=new A.dc(new Float64Array(16))
r.c3(d)
r.l3(r)
x=e.a
w=e.b
v=new A.er(new Float64Array(3))
v.h7(x,w,0)
v=r.mM(v)
u=e.c
t=new A.er(new Float64Array(3))
t.h7(u,w,0)
t=r.mM(t)
w=e.d
s=new A.er(new Float64Array(3))
s.h7(u,w,0)
s=r.mM(s)
u=new A.er(new Float64Array(3))
u.h7(x,w,0)
u=r.mM(u)
x=new A.er(new Float64Array(3))
x.c3(v)
w=new A.er(new Float64Array(3))
w.c3(t)
v=new A.er(new Float64Array(3))
v.c3(s)
t=new A.er(new Float64Array(3))
t.c3(u)
return new B.a7e(x,w,v,t)},
ddo(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.R,w=0;w<4;++w){v=r[w]
u=B.dtF(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.L(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.L(x.a,t)}return B.d_k(x)},
d_k(d){return new A.L(A.je(C.k.a7(d.a,9)),A.je(C.k.a7(d.b,9)))},
dGP(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bG:C.av},
Kr:function Kr(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aex:function aex(d,e,f,g){var _=this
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
c66:function c66(){},
aIv:function aIv(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aBD:function aBD(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aG$=_.bt$=0},
adX:function adX(d,e){this.a=d
this.b=e},
bll:function bll(d,e){this.a=d
this.b=e},
akn:function akn(){},
a7e:function a7e(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[177],B)
D=c[446]
B.Kr.prototype={
R(){var x=null,w=y.z
return new B.aex(new A.cw(x,w),new A.cw(x,w),x,x)}}
B.aex.prototype={
gdT(){var x=this.d
if(x===$){this.a.toString
x=B.dAg()
this.d=x}return x},
gQh(){var x,w=$.aA.a8$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.XP(new A.ac(0,0,0+x.a,0+x.b))},
gV9(){var x=$.aA.a8$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gM(0)
return new A.ac(0,0,0+x.a,0+x.b)},
Du(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.R)){x=new A.dc(new Float64Array(16))
x.c3(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dc(new Float64Array(16))
w.c3(a0)
w.e6(a1.a,a1.b,0,1)
v=B.df_(w,d.gV9())
if(d.gQh().gazV(0))return w
x=d.gQh()
u=d.ay
t=A.fU()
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
u=t.mM(u)
q=new A.er(new Float64Array(3))
q.h7(s,x,0)
q=t.mM(q)
x=new A.er(new Float64Array(3))
x.h7(s,p,0)
x=t.mM(x)
s=new A.er(new Float64Array(3))
s.h7(r,p,0)
s=t.mM(s)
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
i=new B.a7e(q,x,u,s)
h=B.ddo(i,v)
if(h.l(0,C.R))return w
x=w.a_w().a
u=x[0]
x=x[1]
g=a0.Cc()
u-=h.a*g
x-=h.b*g
f=new A.dc(new Float64Array(16))
f.c3(a0)
s=new A.er(new Float64Array(3))
s.h7(u,x,0)
f.aez(s)
e=B.ddo(i,B.df_(f,d.gV9()))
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
s.aez(r)
return s},
a4b(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dc(new Float64Array(16))
x.c3(d)
return x}w=q.gdT().a.Cc()
x=q.gV9()
v=q.gQh()
u=q.gV9()
t=q.gQh()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ak(s,t.ax,t.at)/w
x=new A.dc(new Float64Array(16))
x.c3(d)
x.mR(r,r,r,1)
return x},
b7i(d,e,f){var x,w,v,u
if(e===0){x=new A.dc(new Float64Array(16))
x.c3(d)
return x}w=this.gdT().nt(f)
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
if(D.cm0===d){x=!1
break A}if(D.zP===d){this.a.toString
break A}if(D.to===d||d==null){this.a.toString
break A}x=null}return x},
alg(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zP
else return D.to},
b93(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gS5())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gSb())
v.w=null}v.Q=v.ch=null
v.at=v.gdT().a.Cc()
v.as=v.gdT().nt(d.b)
v.ax=v.ay},
b95(d){var x,w,v,u,t,s,r=this,q=r.gdT().a.Cc(),p=r.x=d.c,o=r.gdT().nt(p),n=r.ch
if(n===D.to)n=r.ch=r.alg(d)
else if(n==null){n=r.alg(d)
r.ch=n}if(!r.RC(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdT().sv(0,r.a4b(r.gdT().a,n*d.d/q))
x=r.gdT().nt(p)
n=r.gdT()
w=r.gdT().a
v=r.as
v.toString
n.sv(0,r.Du(w,x.aA(0,v)))
u=r.gdT().nt(p)
p=r.as
p.toString
if(!B.d_k(p).l(0,B.d_k(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdT().sv(0,r.b7i(r.gdT().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dGP(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdT().sv(0,r.Du(r.gdT().a,s))
r.as=r.gdT().nt(p)
break}r.a.toString},
b91(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gS5())
x=l.w
if(x!=null)x.a.a1(0,l.gSb())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.RC(x)){l.Q=null
return}A:{if(D.to===x){x=d.a.a
if(x.geq()<50){l.Q=null
return}w=l.gdT().a.a_w().a
v=w[0]
w=w[1]
l.a.toString
u=A.arA(0.0000135,v,x.a,0,C.fq)
l.a.toString
t=A.arA(0.0000135,w,x.b,0,C.fq)
x=x.geq()
l.a.toString
s=B.ddz(x,0.0000135,10)
x=u.gFw()
r=t.gFw()
q=y.A
p=q.i("fM<br.T>")
o=l.y
l.r=new A.bk(o,new A.fM(new A.kn(C.nc),new A.bD(new A.L(v,w),new A.L(x,r),q),p),p.i("bk<br.T>"))
o.e=A.e9(0,0,0,C.k.aK(s*1000),0,0)
o.am(0,l.gS5())
l.y.cU(0)
break A}if(D.zP===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdT().a.Cc()
l.a.toString
m=A.arA(0.0026999999999999997,n,x/10,0,C.fq)
l.a.toString
s=B.ddz(w,0.0000135,0.1)
x=m.ix(0,s)
w=y.f
v=w.i("fM<br.T>")
r=l.z
l.w=new A.bk(r,new A.fM(new A.kn(C.nc),new A.bD(n,x,w),v),v.i("bk<br.T>"))
r.e=A.e9(0,0,0,C.k.aK(s*1000),0,0)
r.am(0,l.gSb())
l.z.cU(0)
break A}break A}},
b5x(d){var x,w,v,u,t,s,r,q=this,p=d.gh3(),o=d.gbA(d)
if(y.l.b(d)){x=d.gdX(d)===C.f3
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gtY())
w=d.gtY()
v=A.M1(d.gdP(d),null,w,x)
if(!q.RC(D.to)){q.a.toString
return}u=q.gdT().nt(p)
t=q.gdT().nt(p.aA(0,v))
q.gdT().sv(0,q.Du(q.gdT().a,t.aA(0,u)))
q.a.toString
return}if(d.gtY().b===0)return
x=d.gtY()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghE(d)
else return
q.a.toString
if(!q.RC(D.zP))return
u=q.gdT().nt(p)
q.gdT().sv(0,q.a4b(q.gdT().a,s))
r=q.gdT().nt(p)
q.gdT().sv(0,q.Du(q.gdT().a,r.aA(0,u)))
q.a.toString},
b2j(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gS5())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdT().a.a_w().a
x=q[0]
q=q[1]
w=r.gdT()
v=r.gdT().a
u=r.gdT()
t=r.r
s=t.b
t=t.a
w.sv(0,r.Du(v,u.nt(s.aO(0,t.gv(t))).aA(0,r.gdT().nt(new A.L(x,q)))))},
b3z(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gSb())
s.w=null
r=s.z
r.sv(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aO(0,r.gv(r))
r=s.gdT().a.Cc()
x=s.gdT()
v=s.x
v===$&&A.b()
u=x.nt(v)
s.gdT().sv(0,s.a4b(s.gdT().a,w/r))
t=s.gdT().nt(s.x)
s.gdT().sv(0,s.Du(s.gdT().a,t.aA(0,u)))},
b4D(){this.p(new B.c66())},
ag(){var x=this,w=null
x.av()
x.y=A.cF(w,w,w,w,x)
x.z=A.cF(w,w,w,w,x)
x.gdT().am(0,x.gamM())},
bk(d){this.bE(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdT().a1(0,x.gamM())
x.a.toString
w=x.gdT()
w.a0$=$.ab()
w.X$=0
x.aP6()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdT().a
w=u.a.w
v=new B.aIv(w,u.e,C.x,!0,x,t,t)
return A.Av(C.fD,A.d2(C.bD,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gb90(),u.gb92(),u.gb94(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.L(0,-0.005)),u.f,t,t,t,u.gb5w(),t)}}
B.aIv.prototype={
t(d){var x=this,w=A.BM(x.w,new A.hh(x.c,x.d),null,x.r,!0)
return A.qk(w,x.e,null)}}
B.aBD.prototype={
nt(d){var x=this.a,w=new A.dc(new Float64Array(16))
if(w.l3(x)===0)A.ah(A.h0(x,"other","Matrix cannot be inverted"))
x=new A.er(new Float64Array(3))
x.h7(d.a,d.b,0)
x=w.mM(x).a
return new A.L(x[0],x[1])}}
B.adX.prototype={
I(){return"_GestureType."+this.b}}
B.bll.prototype={
I(){return"PanAxis."+this.b}}
B.akn.prototype={
bT(){this.ct()
this.cO()
this.fZ()},
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gfH())
x.bG$=null
x.a9()}}
B.a7e.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7e&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8s)","~(a8t)","~(Vw)","~(mi)"])
B.c66.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akn.prototype
x.aP6=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aex.prototype,"gb92","b93",1)
x(v,"gb94","b95",2)
x(v,"gb90","b91",3)
x(v,"gb5w","b5x",4)
w(v,"gS5","b2j",0)
w(v,"gSb","b3z",0)
w(v,"gamM","b4D",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Kr,A.I)
w(B.akn,A.a2)
w(B.aex,B.akn)
w(B.c66,A.bS)
w(B.aIv,A.G)
w(B.aBD,A.d1)
v(A.fi,[B.adX,B.bll])
w(B.a7e,A.M)
x(B.akn,A.hN)})()
A.bF(b.typeUniverse,JSON.parse('{"Kr":{"I":[],"e":[],"f":[]},"aex":{"a2":["Kr"]},"aIv":{"G":[],"e":[],"f":[]},"aBD":{"d1":["dc"],"aX":[]}}'))
var y={z:A.C("cw<a2<I>>"),B:A.C("M5"),l:A.C("Fw"),g:A.C("aj"),A:A.C("bD<L>"),f:A.C("bD<T>")};(function constants(){D.cpt=new B.bll(3,"free")
D.to=new B.adX(0,"pan")
D.zP=new B.adX(1,"scale")
D.cm0=new B.adX(2,"rotate")})()};
(a=>{a["AwtAJG1Qe/EJCgyBNFOF/Fn89Uk="]=a.current})($__dart_deferred_initializers__);