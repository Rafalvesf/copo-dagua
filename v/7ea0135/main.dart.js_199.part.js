((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cWS(d,e,f,g){return new B.Km(d,e,f,g,null)},
bdt(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.aj(0,w.rg(A.ai(x.ME(w)/t,0,1)))},
dtt(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.ME(n),j=n.ME(n),i=p.ME(l),h=l.ME(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdt(d,q,o),B.bdt(d,o,x),B.bdt(d,x,m),B.bdt(d,m,q)]
v=A.dp()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dA3(){var x=A.fX()
return new B.aBG(x,$.ab())},
ddr(d,e,f){return Math.log(f/d)/Math.log(e/100)},
deR(d,e){var x,w,v,u,t,s,r=new A.dg(new Float64Array(16))
r.c5(d)
r.l6(r)
x=e.a
w=e.b
v=new A.et(new Float64Array(3))
v.h7(x,w,0)
v=r.mR(v)
u=e.c
t=new A.et(new Float64Array(3))
t.h7(u,w,0)
t=r.mR(t)
w=e.d
s=new A.et(new Float64Array(3))
s.h7(u,w,0)
s=r.mR(s)
u=new A.et(new Float64Array(3))
u.h7(x,w,0)
u=r.mR(u)
x=new A.et(new Float64Array(3))
x.c5(v)
w=new A.et(new Float64Array(3))
w.c5(t)
v=new A.et(new Float64Array(3))
v.c5(s)
t=new A.et(new Float64Array(3))
t.c5(u)
return new B.a7m(x,w,v,t)},
ddg(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.R,w=0;w<4;++w){v=r[w]
u=B.dtt(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.K(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.K(x.a,t)}return B.d_a(x)},
d_a(d){return new A.K(A.jf(C.k.a9(d.a,9)),A.jf(C.k.a9(d.b,9)))},
dGz(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bQ:C.au},
Km:function Km(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aeI:function aeI(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.es$=f
_.bG$=g
_.c=_.a=null},
c6m:function c6m(){},
aIF:function aIF(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aBG:function aBG(d,e){var _=this
_.a=d
_.X$=0
_.a_$=e
_.aG$=_.bt$=0},
ae6:function ae6(d,e){this.a=d
this.b=e},
blG:function blG(d,e){this.a=d
this.b=e},
akt:function akt(){},
a7m:function a7m(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[173],B)
D=c[436]
B.Km.prototype={
P(){var x=null,w=y.z
return new B.aeI(new A.co(x,w),new A.co(x,w),x,x)}}
B.aeI.prototype={
gdW(){var x=this.d
if(x===$){this.a.toString
x=B.dA3()
this.d=x}return x},
gQm(){var x,w=$.aA.a8$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.Nd(new A.ac(0,0,0+x.a,0+x.b))},
gVc(){var x=$.aA.a8$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gM(0)
return new A.ac(0,0,0+x.a,0+x.b)},
Dz(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.R)){x=new A.dg(new Float64Array(16))
x.c5(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dg(new Float64Array(16))
w.c5(a0)
w.e6(a1.a,a1.b,0,1)
v=B.deR(w,d.gVc())
if(d.gQm().gaA8(0))return w
x=d.gQm()
u=d.ay
t=A.fX()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e6(q/2,o/2,0,1)
t.tH(u)
t.e6(-q/2,-o/2,0,1)
u=new A.et(new Float64Array(3))
u.h7(r,x,0)
u=t.mR(u)
q=new A.et(new Float64Array(3))
q.h7(s,x,0)
q=t.mR(q)
x=new A.et(new Float64Array(3))
x.h7(s,p,0)
x=t.mR(x)
s=new A.et(new Float64Array(3))
s.h7(r,p,0)
s=t.mR(s)
r=new Float64Array(3)
new A.et(r).c5(u)
u=new Float64Array(3)
new A.et(u).c5(q)
q=new Float64Array(3)
new A.et(q).c5(x)
x=new Float64Array(3)
new A.et(x).c5(s)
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
x=new A.et(new Float64Array(3))
x.h7(m,l,0)
u=new A.et(new Float64Array(3))
u.h7(k,l,0)
s=new A.et(new Float64Array(3))
s.h7(k,j,0)
r=new A.et(new Float64Array(3))
r.h7(m,j,0)
q=new A.et(new Float64Array(3))
q.c5(x)
x=new A.et(new Float64Array(3))
x.c5(u)
u=new A.et(new Float64Array(3))
u.c5(s)
s=new A.et(new Float64Array(3))
s.c5(r)
i=new B.a7m(q,x,u,s)
h=B.ddg(i,v)
if(h.l(0,C.R))return w
x=w.a_D().a
u=x[0]
x=x[1]
g=a0.Ch()
u-=h.a*g
x-=h.b*g
f=new A.dg(new Float64Array(16))
f.c5(a0)
s=new A.et(new Float64Array(3))
s.h7(u,x,0)
f.aeI(s)
e=B.ddg(i,B.deR(f,d.gVc()))
if(e.l(0,C.R))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dg(new Float64Array(16))
x.c5(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dg(new Float64Array(16))
s.c5(a0)
r=new A.et(new Float64Array(3))
r.h7(u,x,0)
s.aeI(r)
return s},
a4k(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dg(new Float64Array(16))
x.c5(d)
return x}w=q.gdW().a.Ch()
x=q.gVc()
v=q.gQm()
u=q.gVc()
t=q.gQm()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ai(s,t.ax,t.at)/w
x=new A.dg(new Float64Array(16))
x.c5(d)
x.mW(r,r,r,1)
return x},
b7u(d,e,f){var x,w,v,u
if(e===0){x=new A.dg(new Float64Array(16))
x.c5(d)
return x}w=this.gdW().nD(f)
x=new A.dg(new Float64Array(16))
x.c5(d)
v=w.a
u=w.b
x.e6(v,u,0,1)
x.tH(-e)
x.e6(-v,-u,0,1)
return x},
RH(d){var x
A:{x=!0
if(D.cm5===d){x=!1
break A}if(D.zK===d){this.a.toString
break A}if(D.tq===d||d==null){this.a.toString
break A}x=null}return x},
als(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zK
else return D.tq},
b9d(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a2(0,v.gSa())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cZ(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a2(0,v.gSg())
v.w=null}v.Q=v.ch=null
v.at=v.gdW().a.Ch()
v.as=v.gdW().nD(d.b)
v.ax=v.ay},
b9f(d){var x,w,v,u,t,s,r=this,q=r.gdW().a.Ch(),p=r.x=d.c,o=r.gdW().nD(p),n=r.ch
if(n===D.tq)n=r.ch=r.als(d)
else if(n==null){n=r.als(d)
r.ch=n}if(!r.RH(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdW().sv(0,r.a4k(r.gdW().a,n*d.d/q))
x=r.gdW().nD(p)
n=r.gdW()
w=r.gdW().a
v=r.as
v.toString
n.sv(0,r.Dz(w,x.aA(0,v)))
u=r.gdW().nD(p)
p=r.as
p.toString
if(!B.d_a(p).l(0,B.d_a(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdW().sv(0,r.b7u(r.gdW().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dGz(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdW().sv(0,r.Dz(r.gdW().a,s))
r.as=r.gdW().nD(p)
break}r.a.toString},
b9b(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a2(0,l.gSa())
x=l.w
if(x!=null)x.a.a2(0,l.gSg())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.RH(x)){l.Q=null
return}A:{if(D.tq===x){x=d.a.a
if(x.gey()<50){l.Q=null
return}w=l.gdW().a.a_D().a
v=w[0]
w=w[1]
l.a.toString
u=A.arH(0.0000135,v,x.a,0,C.fp)
l.a.toString
t=A.arH(0.0000135,w,x.b,0,C.fp)
x=x.gey()
l.a.toString
s=B.ddr(x,0.0000135,10)
x=u.gFB()
r=t.gFB()
q=y.A
p=q.i("fQ<bq.T>")
o=l.y
l.r=new A.bi(o,new A.fQ(new A.ks(C.n0),new A.bB(new A.K(v,w),new A.K(x,r),q),p),p.i("bi<bq.T>"))
o.e=A.e8(0,0,0,C.k.aP(s*1000),0,0)
o.am(0,l.gSa())
l.y.cX(0)
break A}if(D.zK===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdW().a.Ch()
l.a.toString
m=A.arH(0.0026999999999999997,n,x/10,0,C.fp)
l.a.toString
s=B.ddr(w,0.0000135,0.1)
x=m.iz(0,s)
w=y.f
v=w.i("fQ<bq.T>")
r=l.z
l.w=new A.bi(r,new A.fQ(new A.ks(C.n0),new A.bB(n,x,w),v),v.i("bi<bq.T>"))
r.e=A.e8(0,0,0,C.k.aP(s*1000),0,0)
r.am(0,l.gSg())
l.z.cX(0)
break A}break A}},
b5M(d){var x,w,v,u,t,s,r,q=this,p=d.gh3(),o=d.gbz(d)
if(y.l.b(d)){x=d.gdZ(d)===C.eZ
if(x)q.a.toString
if(x){q.a.toString
x=o.aj(0,d.gu_())
w=d.gu_()
v=A.LX(d.gdR(d),null,w,x)
if(!q.RH(D.tq)){q.a.toString
return}u=q.gdW().nD(p)
t=q.gdW().nD(p.aA(0,v))
q.gdW().sv(0,q.Dz(q.gdW().a,t.aA(0,u)))
q.a.toString
return}if(d.gu_().b===0)return
x=d.gu_()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghG(d)
else return
q.a.toString
if(!q.RH(D.zK))return
u=q.gdW().nD(p)
q.gdW().sv(0,q.a4k(q.gdW().a,s))
r=q.gdW().nD(p)
q.gdW().sv(0,q.Dz(q.gdW().a,r.aA(0,u)))
q.a.toString},
b2x(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a2(0,r.gSa())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdW().a.a_D().a
x=q[0]
q=q[1]
w=r.gdW()
v=r.gdW().a
u=r.gdW()
t=r.r
s=t.b
t=t.a
w.sv(0,r.Dz(v,u.nD(s.aK(0,t.gv(t))).aA(0,r.gdW().nD(new A.K(x,q)))))},
b3P(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a2(0,s.gSg())
s.w=null
r=s.z
r.sv(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aK(0,r.gv(r))
r=s.gdW().a.Ch()
x=s.gdW()
v=s.x
v===$&&A.b()
u=x.nD(v)
s.gdW().sv(0,s.a4k(s.gdW().a,w/r))
t=s.gdW().nD(s.x)
s.gdW().sv(0,s.Dz(s.gdW().a,t.aA(0,u)))},
b4T(){this.p(new B.c6m())},
ae(){var x=this,w=null
x.aq()
x.y=A.cF(w,w,w,w,x)
x.z=A.cF(w,w,w,w,x)
x.gdW().am(0,x.gamY())},
bh(d){this.bD(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdW().a2(0,x.gamY())
x.a.toString
w=x.gdW()
w.a_$=$.ab()
w.X$=0
x.aPh()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdW().a
w=u.a.w
v=new B.aIF(w,u.e,C.y,!0,x,t,t)
return A.Ar(C.fA,A.d4(C.bz,v,C.a_,!1,t,t,t,t,t,t,t,t,t,t,u.gb9a(),u.gb9c(),u.gb9e(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.K(0,-0.005)),u.f,t,t,t,u.gb5L(),t)}}
B.aIF.prototype={
t(d){var x=this,w=A.NE(x.w,new A.h9(x.c,x.d),null,x.r,!0)
return A.uW(w,x.e,null)}}
B.aBG.prototype={
nD(d){var x=this.a,w=new A.dg(new Float64Array(16))
if(w.l6(x)===0)A.al(A.h3(x,"other","Matrix cannot be inverted"))
x=new A.et(new Float64Array(3))
x.h7(d.a,d.b,0)
x=w.mR(x).a
return new A.K(x[0],x[1])}}
B.ae6.prototype={
I(){return"_GestureType."+this.b}}
B.blG.prototype={
I(){return"PanAxis."+this.b}}
B.akt.prototype={
bT(){this.cw()
this.cQ()
this.fX()},
m(){var x=this,w=x.bG$
if(w!=null)w.a2(0,x.gfH())
x.bG$=null
x.a7()}}
B.a7m.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7m&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gD(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8z)","~(a8A)","~(VA)","~(mn)"])
B.c6m.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akt.prototype
x.aPh=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aeI.prototype,"gb9c","b9d",1)
x(v,"gb9e","b9f",2)
x(v,"gb9a","b9b",3)
x(v,"gb5L","b5M",4)
w(v,"gSa","b2x",0)
w(v,"gSg","b3P",0)
w(v,"gamY","b4T",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Km,A.G)
w(B.akt,A.a0)
w(B.aeI,B.akt)
w(B.c6m,A.bX)
w(B.aIF,A.H)
w(B.aBG,A.d_)
v(A.fi,[B.ae6,B.blG])
w(B.a7m,A.M)
x(B.akt,A.hQ)})()
A.bE(b.typeUniverse,JSON.parse('{"Km":{"G":[],"e":[],"f":[]},"aeI":{"a0":["Km"]},"aIF":{"H":[],"e":[],"f":[]},"aBG":{"d_":["dg"],"aX":[]}}'))
var y={z:A.C("co<a0<G>>"),B:A.C("M0"),l:A.C("Fs"),g:A.C("ag"),A:A.C("bB<K>"),f:A.C("bB<T>")};(function constants(){D.cpB=new B.blG(3,"free")
D.tq=new B.ae6(0,"pan")
D.zK=new B.ae6(1,"scale")
D.cm5=new B.ae6(2,"rotate")})()};
(a=>{a["IH83fmGajZPxTJJWOw1BZ8BlYIA="]=a.current})($__dart_deferred_initializers__);