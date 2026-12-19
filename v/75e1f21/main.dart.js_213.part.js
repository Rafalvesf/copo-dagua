((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cXw(d,e,f,g){return new B.Kt(d,e,f,g,null)},
bdv(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.al(0,w.rf(A.ak(x.MC(w)/t,0,1)))},
dub(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.MC(n),j=n.MC(n),i=p.MC(l),h=l.MC(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdv(d,q,o),B.bdv(d,o,x),B.bdv(d,x,m),B.bdv(d,m,q)]
v=A.dp()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dAP(){var x=A.fW()
return new B.aBO(x,$.ab())},
de1(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dft(d,e){var x,w,v,u,t,s,r=new A.de(new Float64Array(16))
r.c3(d)
r.l3(r)
x=e.a
w=e.b
v=new A.er(new Float64Array(3))
v.h8(x,w,0)
v=r.mM(v)
u=e.c
t=new A.er(new Float64Array(3))
t.h8(u,w,0)
t=r.mM(t)
w=e.d
s=new A.er(new Float64Array(3))
s.h8(u,w,0)
s=r.mM(s)
u=new A.er(new Float64Array(3))
u.h8(x,w,0)
u=r.mM(u)
x=new A.er(new Float64Array(3))
x.c3(v)
w=new A.er(new Float64Array(3))
w.c3(t)
v=new A.er(new Float64Array(3))
v.c3(s)
t=new A.er(new Float64Array(3))
t.c3(u)
return new B.a7g(x,w,v,t)},
ddR(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.R,w=0;w<4;++w){v=r[w]
u=B.dub(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.L(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.L(x.a,t)}return B.d_Q(x)},
d_Q(d){return new A.L(A.jf(C.l.a7(d.a,9)),A.jf(C.l.a7(d.b,9)))},
dHn(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bG:C.av},
Kt:function Kt(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aeA:function aeA(d,e,f,g){var _=this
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
c6f:function c6f(){},
aIF:function aIF(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aBO:function aBO(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aG$=_.bt$=0},
ae_:function ae_(d,e){this.a=d
this.b=e},
bls:function bls(d,e){this.a=d
this.b=e},
aks:function aks(){},
a7g:function a7g(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[179],B)
D=c[445]
B.Kt.prototype={
P(){var x=null,w=y.z
return new B.aeA(new A.cw(x,w),new A.cw(x,w),x,x)}}
B.aeA.prototype={
gdT(){var x=this.d
if(x===$){this.a.toString
x=B.dAP()
this.d=x}return x},
gQi(){var x,w=$.aA.a8$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.XW(new A.ac(0,0,0+x.a,0+x.b))},
gVe(){var x=$.aA.a8$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gM(0)
return new A.ac(0,0,0+x.a,0+x.b)},
Dv(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.R)){x=new A.de(new Float64Array(16))
x.c3(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.de(new Float64Array(16))
w.c3(a0)
w.e5(a1.a,a1.b,0,1)
v=B.dft(w,d.gVe())
if(d.gQi().gaA3(0))return w
x=d.gQi()
u=d.ay
t=A.fW()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e5(q/2,o/2,0,1)
t.tE(u)
t.e5(-q/2,-o/2,0,1)
u=new A.er(new Float64Array(3))
u.h8(r,x,0)
u=t.mM(u)
q=new A.er(new Float64Array(3))
q.h8(s,x,0)
q=t.mM(q)
x=new A.er(new Float64Array(3))
x.h8(s,p,0)
x=t.mM(x)
s=new A.er(new Float64Array(3))
s.h8(r,p,0)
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
x.h8(m,l,0)
u=new A.er(new Float64Array(3))
u.h8(k,l,0)
s=new A.er(new Float64Array(3))
s.h8(k,j,0)
r=new A.er(new Float64Array(3))
r.h8(m,j,0)
q=new A.er(new Float64Array(3))
q.c3(x)
x=new A.er(new Float64Array(3))
x.c3(u)
u=new A.er(new Float64Array(3))
u.c3(s)
s=new A.er(new Float64Array(3))
s.c3(r)
i=new B.a7g(q,x,u,s)
h=B.ddR(i,v)
if(h.l(0,C.R))return w
x=w.a_E().a
u=x[0]
x=x[1]
g=a0.Cd()
u-=h.a*g
x-=h.b*g
f=new A.de(new Float64Array(16))
f.c3(a0)
s=new A.er(new Float64Array(3))
s.h8(u,x,0)
f.aeG(s)
e=B.ddR(i,B.dft(f,d.gVe()))
if(e.l(0,C.R))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.de(new Float64Array(16))
x.c3(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.de(new Float64Array(16))
s.c3(a0)
r=new A.er(new Float64Array(3))
r.h8(u,x,0)
s.aeG(r)
return s},
a4j(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.de(new Float64Array(16))
x.c3(d)
return x}w=q.gdT().a.Cd()
x=q.gVe()
v=q.gQi()
u=q.gVe()
t=q.gQi()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ak(s,t.ax,t.at)/w
x=new A.de(new Float64Array(16))
x.c3(d)
x.mR(r,r,r,1)
return x},
b7u(d,e,f){var x,w,v,u
if(e===0){x=new A.de(new Float64Array(16))
x.c3(d)
return x}w=this.gdT().nt(f)
x=new A.de(new Float64Array(16))
x.c3(d)
v=w.a
u=w.b
x.e5(v,u,0,1)
x.tE(-e)
x.e5(-v,-u,0,1)
return x},
RE(d){var x
A:{x=!0
if(D.cmm===d){x=!1
break A}if(D.zR===d){this.a.toString
break A}if(D.to===d||d==null){this.a.toString
break A}x=null}return x},
alo(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zR
else return D.to},
b9g(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.y
x.sv(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gS7())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.z
x.sv(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gSd())
v.w=null}v.Q=v.ch=null
v.at=v.gdT().a.Cd()
v.as=v.gdT().nt(d.b)
v.ax=v.ay},
b9i(d){var x,w,v,u,t,s,r=this,q=r.gdT().a.Cd(),p=r.x=d.c,o=r.gdT().nt(p),n=r.ch
if(n===D.to)n=r.ch=r.alo(d)
else if(n==null){n=r.alo(d)
r.ch=n}if(!r.RE(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdT().sv(0,r.a4j(r.gdT().a,n*d.d/q))
x=r.gdT().nt(p)
n=r.gdT()
w=r.gdT().a
v=r.as
v.toString
n.sv(0,r.Dv(w,x.aA(0,v)))
u=r.gdT().nt(p)
p=r.as
p.toString
if(!B.d_Q(p).l(0,B.d_Q(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdT().sv(0,r.b7u(r.gdT().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dHn(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdT().sv(0,r.Dv(r.gdT().a,s))
r.as=r.gdT().nt(p)
break}r.a.toString},
b9e(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gS7())
x=l.w
if(x!=null)x.a.a1(0,l.gSd())
x=l.y
x===$&&A.b()
x.sv(0,x.a)
x=l.z
x===$&&A.b()
x.sv(0,x.a)
x=l.ch
if(!l.RE(x)){l.Q=null
return}A:{if(D.to===x){x=d.a.a
if(x.geq()<50){l.Q=null
return}w=l.gdT().a.a_E().a
v=w[0]
w=w[1]
l.a.toString
u=A.arI(0.0000135,v,x.a,0,C.fr)
l.a.toString
t=A.arI(0.0000135,w,x.b,0,C.fr)
x=x.geq()
l.a.toString
s=B.de1(x,0.0000135,10)
x=u.gFx()
r=t.gFx()
q=y.A
p=q.i("fO<br.T>")
o=l.y
l.r=new A.bk(o,new A.fO(new A.kp(C.nd),new A.bD(new A.L(v,w),new A.L(x,r),q),p),p.i("bk<br.T>"))
o.e=A.ea(0,0,0,C.l.aL(s*1000),0,0)
o.am(0,l.gS7())
l.y.cU(0)
break A}if(D.zR===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdT().a.Cd()
l.a.toString
m=A.arI(0.0026999999999999997,n,x/10,0,C.fr)
l.a.toString
s=B.de1(w,0.0000135,0.1)
x=m.ix(0,s)
w=y.f
v=w.i("fO<br.T>")
r=l.z
l.w=new A.bk(r,new A.fO(new A.kp(C.nd),new A.bD(n,x,w),v),v.i("bk<br.T>"))
r.e=A.ea(0,0,0,C.l.aL(s*1000),0,0)
r.am(0,l.gSd())
l.z.cU(0)
break A}break A}},
b5H(d){var x,w,v,u,t,s,r,q=this,p=d.gh5(),o=d.gbA(d)
if(y.l.b(d)){x=d.gdX(d)===C.f3
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gtX())
w=d.gtX()
v=A.M3(d.gdP(d),null,w,x)
if(!q.RE(D.to)){q.a.toString
return}u=q.gdT().nt(p)
t=q.gdT().nt(p.aA(0,v))
q.gdT().sv(0,q.Dv(q.gdT().a,t.aA(0,u)))
q.a.toString
return}if(d.gtX().b===0)return
x=d.gtX()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghF(d)
else return
q.a.toString
if(!q.RE(D.zR))return
u=q.gdT().nt(p)
q.gdT().sv(0,q.a4j(q.gdT().a,s))
r=q.gdT().nt(p)
q.gdT().sv(0,q.Dv(q.gdT().a,r.aA(0,u)))
q.a.toString},
b2t(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gS7())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdT().a.a_E().a
x=q[0]
q=q[1]
w=r.gdT()
v=r.gdT().a
u=r.gdT()
t=r.r
s=t.b
t=t.a
w.sv(0,r.Dv(v,u.nt(s.aO(0,t.gv(t))).aA(0,r.gdT().nt(new A.L(x,q)))))},
b3J(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gSd())
s.w=null
r=s.z
r.sv(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aO(0,r.gv(r))
r=s.gdT().a.Cd()
x=s.gdT()
v=s.x
v===$&&A.b()
u=x.nt(v)
s.gdT().sv(0,s.a4j(s.gdT().a,w/r))
t=s.gdT().nt(s.x)
s.gdT().sv(0,s.Dv(s.gdT().a,t.aA(0,u)))},
b4N(){this.p(new B.c6f())},
af(){var x=this,w=null
x.au()
x.y=A.cE(w,w,w,w,x)
x.z=A.cE(w,w,w,w,x)
x.gdT().am(0,x.gamT())},
bi(d){this.bC(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdT().a1(0,x.gamT())
x.a.toString
w=x.gdT()
w.a0$=$.ab()
w.X$=0
x.aPf()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdT().a
w=u.a.w
v=new B.aIF(w,u.e,C.x,!0,x,t,t)
return A.Aw(C.fG,A.d3(C.bC,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gb9d(),u.gb9f(),u.gb9h(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.L(0,-0.005)),u.f,t,t,t,u.gb5G(),t)}}
B.aIF.prototype={
t(d){var x=this,w=A.BN(x.w,new A.hk(x.c,x.d),null,x.r,!0)
return A.qm(w,x.e,null)}}
B.aBO.prototype={
nt(d){var x=this.a,w=new A.de(new Float64Array(16))
if(w.l3(x)===0)A.ah(A.h1(x,"other","Matrix cannot be inverted"))
x=new A.er(new Float64Array(3))
x.h8(d.a,d.b,0)
x=w.mM(x).a
return new A.L(x[0],x[1])}}
B.ae_.prototype={
I(){return"_GestureType."+this.b}}
B.bls.prototype={
I(){return"PanAxis."+this.b}}
B.aks.prototype={
bT(){this.ct()
this.cO()
this.h0()},
m(){var x=this,w=x.bG$
if(w!=null)w.a1(0,x.gfJ())
x.bG$=null
x.a9()}}
B.a7g.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7g&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8u)","~(a8v)","~(VB)","~(mk)"])
B.c6f.prototype={
$0(){},
$S:0};(function aliases(){var x=B.aks.prototype
x.aPf=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aeA.prototype,"gb9f","b9g",1)
x(v,"gb9h","b9i",2)
x(v,"gb9d","b9e",3)
x(v,"gb5G","b5H",4)
w(v,"gS7","b2t",0)
w(v,"gSd","b3J",0)
w(v,"gamT","b4N",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Kt,A.I)
w(B.aks,A.a2)
w(B.aeA,B.aks)
w(B.c6f,A.bS)
w(B.aIF,A.G)
w(B.aBO,A.d2)
v(A.fi,[B.ae_,B.bls])
w(B.a7g,A.N)
x(B.aks,A.hO)})()
A.bG(b.typeUniverse,JSON.parse('{"Kt":{"I":[],"e":[],"f":[]},"aeA":{"a2":["Kt"]},"aIF":{"G":[],"e":[],"f":[]},"aBO":{"d2":["de"],"aW":[]}}'))
var y={z:A.C("cw<a2<I>>"),B:A.C("M7"),l:A.C("FB"),g:A.C("aj"),A:A.C("bD<L>"),f:A.C("bD<T>")};(function constants(){D.cpP=new B.bls(3,"free")
D.to=new B.ae_(0,"pan")
D.zR=new B.ae_(1,"scale")
D.cmm=new B.ae_(2,"rotate")})()};
(a=>{a["YIOz1RQ8L2fvkGgBMPyPx6kRyKo="]=a.current})($__dart_deferred_initializers__);