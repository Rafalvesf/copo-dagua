((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
dii(d,e,f,g){return new B.Ms(d,e,f,g,null)},
bl2(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.ap(0,e)
w=f.ap(0,e)
return e.am(0,w.rN(A.ap(x.P1(w)/t,0,1)))},
dRL(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.ap(0,q),o=e.b,n=o.ap(0,q),m=e.d,l=m.ap(0,q),k=p.P1(n),j=n.P1(n),i=p.P1(l),h=l.P1(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bl2(d,q,o),B.bl2(d,o,x),B.bl2(d,x,m),B.bl2(d,m,q)]
v=A.dD()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bk()},
dYE(){var x=A.h1()
return new B.aHc(x,$.ae())},
dAM(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dCm(d,e){var x,w,v,u,t,s,r=new A.dC(new Float64Array(16))
r.cl(d)
r.ln(r)
x=e.a
w=e.b
v=new A.eC(new Float64Array(3))
v.hk(x,w,0)
v=r.n4(v)
u=e.c
t=new A.eC(new Float64Array(3))
t.hk(u,w,0)
t=r.n4(t)
w=e.d
s=new A.eC(new Float64Array(3))
s.hk(u,w,0)
s=r.n4(s)
u=new A.eC(new Float64Array(3))
u.hk(x,w,0)
u=r.n4(u)
x=new A.eC(new Float64Array(3))
x.cl(v)
w=new A.eC(new Float64Array(3))
w.cl(t)
v=new A.eC(new Float64Array(3))
v.cl(s)
t=new A.eC(new Float64Array(3))
t.cl(u)
return new B.aaE(x,w,v,t)},
dAz(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.U,w=0;w<4;++w){v=r[w]
u=B.dRL(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.M(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.M(x.a,t)}return B.dlO(x)},
dlO(d){return new A.M(A.j2(C.j.a6(d.a,9)),A.j2(C.j.a6(d.b,9)))},
e4p(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bC:C.aw},
Ms:function Ms(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
ait:function ait(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.eb$=f
_.bz$=g
_.c=_.a=null},
chL:function chL(){},
aOk:function aOk(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aHc:function aHc(d,e){var _=this
_.a=d
_.X$=0
_.a_$=e
_.aG$=_.ba$=0},
ahL:function ahL(d,e){this.a=d
this.b=e},
bu_:function bu_(d,e){this.a=d
this.b=e},
ap_:function ap_(){},
aaE:function aaE(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[212],B)
D=c[509]
B.Ms.prototype={
P(){var x=null,w=y.z
return new B.ait(new A.cq(x,w),new A.cq(x,w),x,x)}}
B.ait.prototype={
ge8(){var x=this.d
if(x===$){this.a.toString
x=B.dYE()
this.d=x}return x},
gSL(){var x,w=$.aD.ai$.x.h(0,this.e).gaQ()
w.toString
x=y.g.a(w).gO(0)
return this.a.f.a_Y(new A.ai(0,0,0+x.a,0+x.b))},
gYf(){var x=$.aD.ai$.x.h(0,this.f).gaQ()
x.toString
x=y.g.a(x).gO(0)
return new A.ai(0,0,0+x.a,0+x.b)},
F4(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.U)){x=new A.dC(new Float64Array(16))
x.cl(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dC(new Float64Array(16))
w.cl(a0)
w.ef(a1.a,a1.b,0,1)
v=B.dCm(w,d.gYf())
if(d.gSL().gaFA(0))return w
x=d.gSL()
u=d.ay
t=A.h1()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.ef(q/2,o/2,0,1)
t.rB(u)
t.ef(-q/2,-o/2,0,1)
u=new A.eC(new Float64Array(3))
u.hk(r,x,0)
u=t.n4(u)
q=new A.eC(new Float64Array(3))
q.hk(s,x,0)
q=t.n4(q)
x=new A.eC(new Float64Array(3))
x.hk(s,p,0)
x=t.n4(x)
s=new A.eC(new Float64Array(3))
s.hk(r,p,0)
s=t.n4(s)
r=new Float64Array(3)
new A.eC(r).cl(u)
u=new Float64Array(3)
new A.eC(u).cl(q)
q=new Float64Array(3)
new A.eC(q).cl(x)
x=new Float64Array(3)
new A.eC(x).cl(s)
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
x=new A.eC(new Float64Array(3))
x.hk(m,l,0)
u=new A.eC(new Float64Array(3))
u.hk(k,l,0)
s=new A.eC(new Float64Array(3))
s.hk(k,j,0)
r=new A.eC(new Float64Array(3))
r.hk(m,j,0)
q=new A.eC(new Float64Array(3))
q.cl(x)
x=new A.eC(new Float64Array(3))
x.cl(u)
u=new A.eC(new Float64Array(3))
u.cl(s)
s=new A.eC(new Float64Array(3))
s.cl(r)
i=new B.aaE(q,x,u,s)
h=B.dAz(i,v)
if(h.l(0,C.U))return w
x=w.a2M().a
u=x[0]
x=x[1]
g=a0.DG()
u-=h.a*g
x-=h.b*g
f=new A.dC(new Float64Array(16))
f.cl(a0)
s=new A.eC(new Float64Array(3))
s.hk(u,x,0)
f.aiN(s)
e=B.dAz(i,B.dCm(f,d.gYf()))
if(e.l(0,C.U))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dC(new Float64Array(16))
x.cl(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dC(new Float64Array(16))
s.cl(a0)
r=new A.eC(new Float64Array(3))
r.hk(u,x,0)
s.aiN(r)
return s},
a7F(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dC(new Float64Array(16))
x.cl(d)
return x}w=q.ge8().a.DG()
x=q.gYf()
v=q.gSL()
u=q.gYf()
t=q.gSL()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ap(s,t.ax,t.at)/w
x=new A.dC(new Float64Array(16))
x.cl(d)
x.n9(r,r,r,1)
return x},
bfy(d,e,f){var x,w,v,u
if(e===0){x=new A.dC(new Float64Array(16))
x.cl(d)
return x}w=this.ge8().nP(f)
x=new A.dC(new Float64Array(16))
x.cl(d)
v=w.a
u=w.b
x.ef(v,u,0,1)
x.rB(-e)
x.ef(-v,-u,0,1)
return x},
Uf(d){var x
A:{x=!0
if(D.cvT===d){x=!1
break A}if(D.Bq===d){this.a.toString
break A}if(D.uQ===d||d==null){this.a.toString
break A}x=null}return x},
aq0(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Bq
else return D.uQ},
bi0(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cW(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.a0(0,v.gUM())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cW(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.a0(0,v.gUS())
v.w=null}v.Q=v.ch=null
v.at=v.ge8().a.DG()
v.as=v.ge8().nP(d.b)
v.ax=v.ay},
bi2(d){var x,w,v,u,t,s,r=this,q=r.ge8().a.DG(),p=r.x=d.c,o=r.ge8().nP(p),n=r.ch
if(n===D.uQ)n=r.ch=r.aq0(d)
else if(n==null){n=r.aq0(d)
r.ch=n}if(!r.Uf(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ge8().su(0,r.a7F(r.ge8().a,n*d.d/q))
x=r.ge8().nP(p)
n=r.ge8()
w=r.ge8().a
v=r.as
v.toString
n.su(0,r.F4(w,x.ap(0,v)))
u=r.ge8().nP(p)
p=r.as
p.toString
if(!B.dlO(p).l(0,B.dlO(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ge8().su(0,r.bfy(r.ge8().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.e4p(n,o)}n=r.as
n.toString
s=o.ap(0,n)
r.ge8().su(0,r.F4(r.ge8().a,s))
r.as=r.ge8().nP(p)
break}r.a.toString},
bhZ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a0(0,l.gUM())
x=l.w
if(x!=null)x.a.a0(0,l.gUS())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.Uf(x)){l.Q=null
return}A:{if(D.uQ===x){x=d.a.a
if(x.gem()<50){l.Q=null
return}w=l.ge8().a.a2M().a
v=w[0]
w=w[1]
l.a.toString
u=A.awI(0.0000135,v,x.a,0,C.h5)
l.a.toString
t=A.awI(0.0000135,w,x.b,0,C.h5)
x=x.gem()
l.a.toString
s=B.dAM(x,0.0000135,10)
x=u.gHj()
r=t.gHj()
q=y.A
p=q.i("fk<bv.T>")
o=l.y
l.r=new A.bj(o,new A.fk(new A.jB(C.og),new A.bo(new A.M(v,w),new A.M(x,r),q),p),p.i("bj<bv.T>"))
o.e=A.ec(0,0,0,C.j.aq(s*1000),0,0)
o.al(0,l.gUM())
l.y.cC(0)
break A}if(D.Bq===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ge8().a.DG()
l.a.toString
m=A.awI(0.0026999999999999997,n,x/10,0,C.h5)
l.a.toString
s=B.dAM(w,0.0000135,0.1)
x=m.iL(0,s)
w=y.f
v=w.i("fk<bv.T>")
r=l.z
l.w=new A.bj(r,new A.fk(new A.jB(C.og),new A.bo(n,x,w),v),v.i("bj<bv.T>"))
r.e=A.ec(0,0,0,C.j.aq(s*1000),0,0)
r.al(0,l.gUS())
l.z.cC(0)
break A}break A}},
bdz(d){var x,w,v,u,t,s,r,q=this,p=d.gf7(),o=d.gcp(d)
if(y.l.b(d)){x=d.gdS(d)===C.fG
if(x)q.a.toString
if(x){q.a.toString
x=o.am(0,d.goU())
w=d.goU()
v=A.O7(d.ge3(d),null,w,x)
if(!q.Uf(D.uQ)){q.a.toString
return}u=q.ge8().nP(p)
t=q.ge8().nP(p.ap(0,v))
q.ge8().su(0,q.F4(q.ge8().a,t.ap(0,u)))
q.a.toString
return}if(d.goU().b===0)return
x=d.goU()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghR(d)
else return
q.a.toString
if(!q.Uf(D.Bq))return
u=q.ge8().nP(p)
q.ge8().su(0,q.a7F(q.ge8().a,s))
r=q.ge8().nP(p)
q.ge8().su(0,q.F4(q.ge8().a,r.ap(0,u)))
q.a.toString},
ba6(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a0(0,r.gUM())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.ge8().a.a2M().a
x=q[0]
q=q[1]
w=r.ge8()
v=r.ge8().a
u=r.ge8()
t=r.r
s=t.b
t=t.a
w.su(0,r.F4(v,u.nP(s.aJ(0,t.gu(t))).ap(0,r.ge8().nP(new A.M(x,q)))))},
bbo(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a0(0,s.gUS())
s.w=null
r=s.z
r.su(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aJ(0,r.gu(r))
r=s.ge8().a.DG()
x=s.ge8()
v=s.x
v===$&&A.b()
u=x.nP(v)
s.ge8().su(0,s.a7F(s.ge8().a,w/r))
t=s.ge8().nP(s.x)
s.ge8().su(0,s.F4(s.ge8().a,t.ap(0,u)))},
bcC(){this.m(new B.chL())},
ac(){var x=this,w=null
x.an()
x.y=A.cj(w,w,w,w,x)
x.z=A.cj(w,w,w,w,x)
x.ge8().al(0,x.garB())},
bl(d){this.bC(d)
this.a.toString
return},
q(){var x=this,w=x.y
w===$&&A.b()
w.q()
w=x.z
w===$&&A.b()
w.q()
x.ge8().a0(0,x.garB())
x.a.toString
w=x.ge8()
w.a_$=$.ae()
w.X$=0
x.aVT()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ge8().a
w=u.a.w
v=new B.aOk(w,u.e,C.y,!0,x,t,t)
return A.zd(C.fW,A.cY(C.bA,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbhY(),u.gbi_(),u.gbi1(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.M(0,-0.005)),u.f,t,t,t,t,t,u.gbdy(),t)}}
B.aOk.prototype={
t(d){var x=this,w=A.Dm(x.w,new A.fE(x.c,x.d),null,x.r,!0)
return A.rp(w,x.e,null)}}
B.aHc.prototype={
nP(d){var x=this.a,w=new A.dC(new Float64Array(16))
if(w.ln(x)===0)A.af(A.fW(x,"other","Matrix cannot be inverted"))
x=new A.eC(new Float64Array(3))
x.hk(d.a,d.b,0)
x=w.n4(x).a
return new A.M(x[0],x[1])}}
B.ahL.prototype={
J(){return"_GestureType."+this.b}}
B.bu_.prototype={
J(){return"PanAxis."+this.b}}
B.ap_.prototype={
bU(){this.cq()
this.cD()
this.fm()},
q(){var x=this,w=x.bz$
if(w!=null)w.a0(0,x.gfb())
x.bz$=null
x.a7()}}
B.aaE.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.aaE&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gF(d){var x=this
return A.ay(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(OL)","~(OM)","~(HH)","~(lQ)"])
B.chL.prototype={
$0(){},
$S:0};(function aliases(){var x=B.ap_.prototype
x.aVT=x.q})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.ait.prototype,"gbi_","bi0",1)
x(v,"gbi1","bi2",2)
x(v,"gbhY","bhZ",3)
x(v,"gbdy","bdz",4)
w(v,"gUM","ba6",0)
w(v,"gUS","bbo",0)
w(v,"garB","bcC",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Ms,A.K)
w(B.ap_,A.a0)
w(B.ait,B.ap_)
w(B.chL,A.bN)
w(B.aOk,A.F)
w(B.aHc,A.cT)
v(A.fd,[B.ahL,B.bu_])
w(B.aaE,A.P)
x(B.ap_,A.h6)})()
A.bt(b.typeUniverse,JSON.parse('{"Ms":{"K":[],"e":[],"h":[]},"ait":{"a0":["Ms"]},"aOk":{"F":[],"e":[],"h":[]},"aHc":{"cT":["dC"],"b1":[]}}'))
var y={z:A.B("cq<a0<K>>"),B:A.B("Ob"),l:A.B("Cy"),g:A.B("an"),A:A.B("bo<M>"),f:A.B("bo<V>")};(function constants(){D.czD=new B.bu_(3,"free")
D.uQ=new B.ahL(0,"pan")
D.Bq=new B.ahL(1,"scale")
D.cvT=new B.ahL(2,"rotate")})()};
(a=>{a["Q+zvCvdTh6qGlrE9u3ZYJV8n/CI="]=a.current})($__dart_deferred_initializers__);