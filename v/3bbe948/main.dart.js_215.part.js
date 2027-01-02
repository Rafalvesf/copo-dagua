((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
cYq(d,e,f,g){return new B.Kx(d,e,f,g,null)},
bdI(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.aA(0,e)
w=f.aA(0,e)
return e.al(0,w.rf(A.al(x.MA(w)/t,0,1)))},
dva(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.aA(0,q),o=e.b,n=o.aA(0,q),m=e.d,l=m.aA(0,q),k=p.MA(n),j=n.MA(n),i=p.MA(l),h=l.MA(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bdI(d,q,o),B.bdI(d,o,x),B.bdI(d,x,m),B.bdI(d,m,q)]
v=A.dp()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bd()},
dBO(){var x=A.fV()
return new B.aC0(x,$.ab())},
df1(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dgr(d,e){var x,w,v,u,t,s,r=new A.dh(new Float64Array(16))
r.c5(d)
r.l3(r)
x=e.a
w=e.b
v=new A.es(new Float64Array(3))
v.h9(x,w,0)
v=r.mM(v)
u=e.c
t=new A.es(new Float64Array(3))
t.h9(u,w,0)
t=r.mM(t)
w=e.d
s=new A.es(new Float64Array(3))
s.h9(u,w,0)
s=r.mM(s)
u=new A.es(new Float64Array(3))
u.h9(x,w,0)
u=r.mM(u)
x=new A.es(new Float64Array(3))
x.c5(v)
w=new A.es(new Float64Array(3))
w.c5(t)
v=new A.es(new Float64Array(3))
v.c5(s)
t=new A.es(new Float64Array(3))
t.c5(u)
return new B.a7o(x,w,v,t)},
deR(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.S,w=0;w<4;++w){v=r[w]
u=B.dva(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.L(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.L(x.a,t)}return B.d0N(x)},
d0N(d){return new A.L(A.jg(C.l.a7(d.a,9)),A.jg(C.l.a7(d.b,9)))},
dIl(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.by:C.aw},
Kx:function Kx(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aeH:function aeH(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.er$=f
_.bH$=g
_.c=_.a=null},
c6J:function c6J(){},
aIS:function aIS(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aC0:function aC0(d,e){var _=this
_.a=d
_.X$=0
_.a0$=e
_.aG$=_.bt$=0},
ae6:function ae6(d,e){this.a=d
this.b=e},
blU:function blU(d,e){this.a=d
this.b=e},
akA:function akA(){},
a7o:function a7o(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[180],B)
D=c[445]
B.Kx.prototype={
R(){var x=null,w=y.z
return new B.aeH(new A.cw(x,w),new A.cw(x,w),x,x)}}
B.aeH.prototype={
gdT(){var x=this.d
if(x===$){this.a.toString
x=B.dBO()
this.d=x}return x},
gQh(){var x,w=$.az.a9$.x.h(0,this.e).gaN()
w.toString
x=y.g.a(w).gM(0)
return this.a.f.XW(new A.ac(0,0,0+x.a,0+x.b))},
gVe(){var x=$.az.a9$.x.h(0,this.f).gaN()
x.toString
x=y.g.a(x).gM(0)
return new A.ac(0,0,0+x.a,0+x.b)},
Dv(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.S)){x=new A.dh(new Float64Array(16))
x.c5(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dh(new Float64Array(16))
w.c5(a0)
w.e5(a1.a,a1.b,0,1)
v=B.dgr(w,d.gVe())
if(d.gQh().gaA6(0))return w
x=d.gQh()
u=d.ay
t=A.fV()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.e5(q/2,o/2,0,1)
t.tD(u)
t.e5(-q/2,-o/2,0,1)
u=new A.es(new Float64Array(3))
u.h9(r,x,0)
u=t.mM(u)
q=new A.es(new Float64Array(3))
q.h9(s,x,0)
q=t.mM(q)
x=new A.es(new Float64Array(3))
x.h9(s,p,0)
x=t.mM(x)
s=new A.es(new Float64Array(3))
s.h9(r,p,0)
s=t.mM(s)
r=new Float64Array(3)
new A.es(r).c5(u)
u=new Float64Array(3)
new A.es(u).c5(q)
q=new Float64Array(3)
new A.es(q).c5(x)
x=new Float64Array(3)
new A.es(x).c5(s)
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
x.h9(m,l,0)
u=new A.es(new Float64Array(3))
u.h9(k,l,0)
s=new A.es(new Float64Array(3))
s.h9(k,j,0)
r=new A.es(new Float64Array(3))
r.h9(m,j,0)
q=new A.es(new Float64Array(3))
q.c5(x)
x=new A.es(new Float64Array(3))
x.c5(u)
u=new A.es(new Float64Array(3))
u.c5(s)
s=new A.es(new Float64Array(3))
s.c5(r)
i=new B.a7o(q,x,u,s)
h=B.deR(i,v)
if(h.l(0,C.S))return w
x=w.a_D().a
u=x[0]
x=x[1]
g=a0.Cd()
u-=h.a*g
x-=h.b*g
f=new A.dh(new Float64Array(16))
f.c5(a0)
s=new A.es(new Float64Array(3))
s.h9(u,x,0)
f.aeH(s)
e=B.deR(i,B.dgr(f,d.gVe()))
if(e.l(0,C.S))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dh(new Float64Array(16))
x.c5(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dh(new Float64Array(16))
s.c5(a0)
r=new A.es(new Float64Array(3))
r.h9(u,x,0)
s.aeH(r)
return s},
a4h(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dh(new Float64Array(16))
x.c5(d)
return x}w=q.gdT().a.Cd()
x=q.gVe()
v=q.gQh()
u=q.gVe()
t=q.gQh()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.al(s,t.ax,t.at)/w
x=new A.dh(new Float64Array(16))
x.c5(d)
x.mR(r,r,r,1)
return x},
b7v(d,e,f){var x,w,v,u
if(e===0){x=new A.dh(new Float64Array(16))
x.c5(d)
return x}w=this.gdT().nt(f)
x=new A.dh(new Float64Array(16))
x.c5(d)
v=w.a
u=w.b
x.e5(v,u,0,1)
x.tD(-e)
x.e5(-v,-u,0,1)
return x},
RE(d){var x
A:{x=!0
if(D.cmO===d){x=!1
break A}if(D.zY===d){this.a.toString
break A}if(D.tu===d||d==null){this.a.toString
break A}x=null}return x},
alr(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.zY
else return D.tu},
b9i(d){var x,w,v=this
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
b9k(d){var x,w,v,u,t,s,r=this,q=r.gdT().a.Cd(),p=r.x=d.c,o=r.gdT().nt(p),n=r.ch
if(n===D.tu)n=r.ch=r.alr(d)
else if(n==null){n=r.alr(d)
r.ch=n}if(!r.RE(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.gdT().sv(0,r.a4h(r.gdT().a,n*d.d/q))
x=r.gdT().nt(p)
n=r.gdT()
w=r.gdT().a
v=r.as
v.toString
n.sv(0,r.Dv(w,x.aA(0,v)))
u=r.gdT().nt(p)
p=r.as
p.toString
if(!B.d0N(p).l(0,B.d0N(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.gdT().sv(0,r.b7v(r.gdT().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.dIl(n,o)}n=r.as
n.toString
s=o.aA(0,n)
r.gdT().sv(0,r.Dv(r.gdT().a,s))
r.as=r.gdT().nt(p)
break}r.a.toString},
b9g(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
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
return}A:{if(D.tu===x){x=d.a.a
if(x.geq()<50){l.Q=null
return}w=l.gdT().a.a_D().a
v=w[0]
w=w[1]
l.a.toString
u=A.arU(0.0000135,v,x.a,0,C.fu)
l.a.toString
t=A.arU(0.0000135,w,x.b,0,C.fu)
x=x.geq()
l.a.toString
s=B.df1(x,0.0000135,10)
x=u.gFy()
r=t.gFy()
q=y.A
p=q.i("fO<br.T>")
o=l.y
l.r=new A.bl(o,new A.fO(new A.kq(C.nd),new A.bE(new A.L(v,w),new A.L(x,r),q),p),p.i("bl<br.T>"))
o.e=A.eb(0,0,0,C.l.aL(s*1000),0,0)
o.am(0,l.gS7())
l.y.cU(0)
break A}if(D.zY===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.gdT().a.Cd()
l.a.toString
m=A.arU(0.0026999999999999997,n,x/10,0,C.fu)
l.a.toString
s=B.df1(w,0.0000135,0.1)
x=m.iy(0,s)
w=y.f
v=w.i("fO<br.T>")
r=l.z
l.w=new A.bl(r,new A.fO(new A.kq(C.nd),new A.bE(n,x,w),v),v.i("bl<br.T>"))
r.e=A.eb(0,0,0,C.l.aL(s*1000),0,0)
r.am(0,l.gSd())
l.z.cU(0)
break A}break A}},
b5I(d){var x,w,v,u,t,s,r,q=this,p=d.gh5(),o=d.gbA(d)
if(y.l.b(d)){x=d.gdX(d)===C.f5
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.gtW())
w=d.gtW()
v=A.M6(d.gdP(d),null,w,x)
if(!q.RE(D.tu)){q.a.toString
return}u=q.gdT().nt(p)
t=q.gdT().nt(p.aA(0,v))
q.gdT().sv(0,q.Dv(q.gdT().a,t.aA(0,u)))
q.a.toString
return}if(d.gtW().b===0)return
x=d.gtW()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghF(d)
else return
q.a.toString
if(!q.RE(D.zY))return
u=q.gdT().nt(p)
q.gdT().sv(0,q.a4h(q.gdT().a,s))
r=q.gdT().nt(p)
q.gdT().sv(0,q.Dv(q.gdT().a,r.aA(0,u)))
q.a.toString},
b2u(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gS7())
r.r=null
q=r.y
q.sv(0,q.a)
return}q=r.gdT().a.a_D().a
x=q[0]
q=q[1]
w=r.gdT()
v=r.gdT().a
u=r.gdT()
t=r.r
s=t.b
t=t.a
w.sv(0,r.Dv(v,u.nt(s.aO(0,t.gv(t))).aA(0,r.gdT().nt(new A.L(x,q)))))},
b3K(){var x,w,v,u,t,s=this,r=s.z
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
s.gdT().sv(0,s.a4h(s.gdT().a,w/r))
t=s.gdT().nt(s.x)
s.gdT().sv(0,s.Dv(s.gdT().a,t.aA(0,u)))},
b4O(){this.p(new B.c6J())},
ag(){var x=this,w=null
x.aq()
x.y=A.cF(w,w,w,w,x)
x.z=A.cF(w,w,w,w,x)
x.gdT().am(0,x.gamW())},
bi(d){this.bC(d)
this.a.toString
return},
m(){var x=this,w=x.y
w===$&&A.b()
w.m()
w=x.z
w===$&&A.b()
w.m()
x.gdT().a1(0,x.gamW())
x.a.toString
w=x.gdT()
w.a0$=$.ab()
w.X$=0
x.aPi()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.gdT().a
w=u.a.w
v=new B.aIS(w,u.e,C.x,!0,x,t,t)
return A.Ay(C.fI,A.d4(C.bD,v,C.a1,!1,t,t,t,t,t,t,t,t,t,t,u.gb9f(),u.gb9h(),u.gb9j(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.L(0,-0.005)),u.f,t,t,t,u.gb5H(),t)}}
B.aIS.prototype={
t(d){var x=this,w=A.BP(x.w,new A.hu(x.c,x.d),null,x.r,!0)
return A.qn(w,x.e,null)}}
B.aC0.prototype={
nt(d){var x=this.a,w=new A.dh(new Float64Array(16))
if(w.l3(x)===0)A.ag(A.h0(x,"other","Matrix cannot be inverted"))
x=new A.es(new Float64Array(3))
x.h9(d.a,d.b,0)
x=w.mM(x).a
return new A.L(x[0],x[1])}}
B.ae6.prototype={
I(){return"_GestureType."+this.b}}
B.blU.prototype={
I(){return"PanAxis."+this.b}}
B.akA.prototype={
bT(){this.ct()
this.cO()
this.h_()},
m(){var x=this,w=x.bH$
if(w!=null)w.a1(0,x.gfJ())
x.bH$=null
x.a8()}}
B.a7o.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.a7o&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gE(d){var x=this
return A.au(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(a8C)","~(a8D)","~(VG)","~(mm)"])
B.c6J.prototype={
$0(){},
$S:0};(function aliases(){var x=B.akA.prototype
x.aPi=x.m})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aeH.prototype,"gb9h","b9i",1)
x(v,"gb9j","b9k",2)
x(v,"gb9f","b9g",3)
x(v,"gb5H","b5I",4)
w(v,"gS7","b2u",0)
w(v,"gSd","b3K",0)
w(v,"gamW","b4O",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Kx,A.I)
w(B.akA,A.a2)
w(B.aeH,B.akA)
w(B.c6J,A.bS)
w(B.aIS,A.G)
w(B.aC0,A.d3)
v(A.fj,[B.ae6,B.blU])
w(B.a7o,A.N)
x(B.akA,A.hP)})()
A.bH(b.typeUniverse,JSON.parse('{"Kx":{"I":[],"e":[],"f":[]},"aeH":{"a2":["Kx"]},"aIS":{"G":[],"e":[],"f":[]},"aC0":{"d3":["dh"],"aY":[]}}'))
var y={z:A.B("cw<a2<I>>"),B:A.B("Ma"),l:A.B("FD"),g:A.B("aj"),A:A.B("bE<L>"),f:A.B("bE<T>")};(function constants(){D.cqg=new B.blU(3,"free")
D.tu=new B.ae6(0,"pan")
D.zY=new B.ae6(1,"scale")
D.cmO=new B.ae6(2,"rotate")})()};
(a=>{a["lDNDlTUyb+iqisXTSGjzXmpB+Ik="]=a.current})($__dart_deferred_initializers__);