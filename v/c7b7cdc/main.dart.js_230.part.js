((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
diu(d,e,f,g){return new B.Mt(d,e,f,g,null)},
bl8(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.ap(0,e)
w=f.ap(0,e)
return e.am(0,w.rN(A.ap(x.P1(w)/t,0,1)))},
dS0(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.ap(0,q),o=e.b,n=o.ap(0,q),m=e.d,l=m.ap(0,q),k=p.P1(n),j=n.P1(n),i=p.P1(l),h=l.P1(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bl8(d,q,o),B.bl8(d,o,x),B.bl8(d,x,m),B.bl8(d,m,q)]
v=A.dE()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bk()},
dYU(){var x=A.h1()
return new B.aHi(x,$.ae())},
dB_(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dCB(d,e){var x,w,v,u,t,s,r=new A.dD(new Float64Array(16))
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
return new B.aaG(x,w,v,t)},
dAN(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.U,w=0;w<4;++w){v=r[w]
u=B.dS0(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.M(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.M(x.a,t)}return B.dm1(x)},
dm1(d){return new A.M(A.j2(C.j.a6(d.a,9)),A.j2(C.j.a6(d.b,9)))},
e4F(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bC:C.aw},
Mt:function Mt(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aiv:function aiv(d,e,f,g){var _=this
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
chR:function chR(){},
aOr:function aOr(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aHi:function aHi(d,e){var _=this
_.a=d
_.X$=0
_.a_$=e
_.aG$=_.ba$=0},
ahN:function ahN(d,e){this.a=d
this.b=e},
bu5:function bu5(d,e){this.a=d
this.b=e},
ap2:function ap2(){},
aaG:function aaG(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[212],B)
D=c[508]
B.Mt.prototype={
P(){var x=null,w=y.z
return new B.aiv(new A.cq(x,w),new A.cq(x,w),x,x)}}
B.aiv.prototype={
ge8(){var x=this.d
if(x===$){this.a.toString
x=B.dYU()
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
if(a1.l(0,C.U)){x=new A.dD(new Float64Array(16))
x.cl(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dD(new Float64Array(16))
w.cl(a0)
w.ef(a1.a,a1.b,0,1)
v=B.dCB(w,d.gYf())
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
i=new B.aaG(q,x,u,s)
h=B.dAN(i,v)
if(h.l(0,C.U))return w
x=w.a2M().a
u=x[0]
x=x[1]
g=a0.DG()
u-=h.a*g
x-=h.b*g
f=new A.dD(new Float64Array(16))
f.cl(a0)
s=new A.eC(new Float64Array(3))
s.hk(u,x,0)
f.aiN(s)
e=B.dAN(i,B.dCB(f,d.gYf()))
if(e.l(0,C.U))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dD(new Float64Array(16))
x.cl(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dD(new Float64Array(16))
s.cl(a0)
r=new A.eC(new Float64Array(3))
r.hk(u,x,0)
s.aiN(r)
return s},
a7F(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dD(new Float64Array(16))
x.cl(d)
return x}w=q.ge8().a.DG()
x=q.gYf()
v=q.gSL()
u=q.gYf()
t=q.gSL()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ap(s,t.ax,t.at)/w
x=new A.dD(new Float64Array(16))
x.cl(d)
x.n9(r,r,r,1)
return x},
bfz(d,e,f){var x,w,v,u
if(e===0){x=new A.dD(new Float64Array(16))
x.cl(d)
return x}w=this.ge8().nP(f)
x=new A.dD(new Float64Array(16))
x.cl(d)
v=w.a
u=w.b
x.ef(v,u,0,1)
x.rB(-e)
x.ef(-v,-u,0,1)
return x},
Uf(d){var x
A:{x=!0
if(D.cvV===d){x=!1
break A}if(D.Br===d){this.a.toString
break A}if(D.uR===d||d==null){this.a.toString
break A}x=null}return x},
aq0(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Br
else return D.uR},
bi1(d){var x,w,v=this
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
bi3(d){var x,w,v,u,t,s,r=this,q=r.ge8().a.DG(),p=r.x=d.c,o=r.ge8().nP(p),n=r.ch
if(n===D.uR)n=r.ch=r.aq0(d)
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
if(!B.dm1(p).l(0,B.dm1(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ge8().su(0,r.bfz(r.ge8().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.e4F(n,o)}n=r.as
n.toString
s=o.ap(0,n)
r.ge8().su(0,r.F4(r.ge8().a,s))
r.as=r.ge8().nP(p)
break}r.a.toString},
bi_(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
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
return}A:{if(D.uR===x){x=d.a.a
if(x.gem()<50){l.Q=null
return}w=l.ge8().a.a2M().a
v=w[0]
w=w[1]
l.a.toString
u=A.awM(0.0000135,v,x.a,0,C.h5)
l.a.toString
t=A.awM(0.0000135,w,x.b,0,C.h5)
x=x.gem()
l.a.toString
s=B.dB_(x,0.0000135,10)
x=u.gHj()
r=t.gHj()
q=y.A
p=q.i("fk<bv.T>")
o=l.y
l.r=new A.bj(o,new A.fk(new A.jB(C.oi),new A.bo(new A.M(v,w),new A.M(x,r),q),p),p.i("bj<bv.T>"))
o.e=A.ec(0,0,0,C.j.aq(s*1000),0,0)
o.al(0,l.gUM())
l.y.cC(0)
break A}if(D.Br===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ge8().a.DG()
l.a.toString
m=A.awM(0.0026999999999999997,n,x/10,0,C.h5)
l.a.toString
s=B.dB_(w,0.0000135,0.1)
x=m.iL(0,s)
w=y.f
v=w.i("fk<bv.T>")
r=l.z
l.w=new A.bj(r,new A.fk(new A.jB(C.oi),new A.bo(n,x,w),v),v.i("bj<bv.T>"))
r.e=A.ec(0,0,0,C.j.aq(s*1000),0,0)
r.al(0,l.gUS())
l.z.cC(0)
break A}break A}},
bdA(d){var x,w,v,u,t,s,r,q=this,p=d.gf7(),o=d.gcp(d)
if(y.l.b(d)){x=d.gdS(d)===C.fG
if(x)q.a.toString
if(x){q.a.toString
x=o.am(0,d.goU())
w=d.goU()
v=A.O8(d.ge3(d),null,w,x)
if(!q.Uf(D.uR)){q.a.toString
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
if(!q.Uf(D.Br))return
u=q.ge8().nP(p)
q.ge8().su(0,q.a7F(q.ge8().a,s))
r=q.ge8().nP(p)
q.ge8().su(0,q.F4(q.ge8().a,r.ap(0,u)))
q.a.toString},
ba7(){var x,w,v,u,t,s,r=this,q=r.y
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
bbp(){var x,w,v,u,t,s=this,r=s.z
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
bcD(){this.m(new B.chR())},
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
x.aVU()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ge8().a
w=u.a.w
v=new B.aOr(w,u.e,C.y,!0,x,t,t)
return A.zd(C.fW,A.cZ(C.bA,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbhZ(),u.gbi0(),u.gbi2(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.M(0,-0.005)),u.f,t,t,t,t,t,u.gbdz(),t)}}
B.aOr.prototype={
t(d){var x=this,w=A.Do(x.w,new A.fE(x.c,x.d),null,x.r,!0)
return A.rp(w,x.e,null)}}
B.aHi.prototype={
nP(d){var x=this.a,w=new A.dD(new Float64Array(16))
if(w.ln(x)===0)A.af(A.fW(x,"other","Matrix cannot be inverted"))
x=new A.eC(new Float64Array(3))
x.hk(d.a,d.b,0)
x=w.n4(x).a
return new A.M(x[0],x[1])}}
B.ahN.prototype={
J(){return"_GestureType."+this.b}}
B.bu5.prototype={
J(){return"PanAxis."+this.b}}
B.ap2.prototype={
bU(){this.cq()
this.cD()
this.fm()},
q(){var x=this,w=x.bz$
if(w!=null)w.a0(0,x.gfb())
x.bz$=null
x.a7()}}
B.aaG.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.aaG&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gF(d){var x=this
return A.ay(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(OM)","~(ON)","~(HJ)","~(lR)"])
B.chR.prototype={
$0(){},
$S:0};(function aliases(){var x=B.ap2.prototype
x.aVU=x.q})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aiv.prototype,"gbi0","bi1",1)
x(v,"gbi2","bi3",2)
x(v,"gbhZ","bi_",3)
x(v,"gbdz","bdA",4)
w(v,"gUM","ba7",0)
w(v,"gUS","bbp",0)
w(v,"garB","bcD",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Mt,A.K)
w(B.ap2,A.a1)
w(B.aiv,B.ap2)
w(B.chR,A.bN)
w(B.aOr,A.F)
w(B.aHi,A.cT)
v(A.fe,[B.ahN,B.bu5])
w(B.aaG,A.P)
x(B.ap2,A.h6)})()
A.bt(b.typeUniverse,JSON.parse('{"Mt":{"K":[],"e":[],"h":[]},"aiv":{"a1":["Mt"]},"aOr":{"F":[],"e":[],"h":[]},"aHi":{"cT":["dD"],"b1":[]}}'))
var y={z:A.B("cq<a1<K>>"),B:A.B("Oc"),l:A.B("Cz"),g:A.B("an"),A:A.B("bo<M>"),f:A.B("bo<V>")};(function constants(){D.czF=new B.bu5(3,"free")
D.uR=new B.ahN(0,"pan")
D.Br=new B.ahN(1,"scale")
D.cvV=new B.ahN(2,"rotate")})()};
(a=>{a["3yrkFxaGP4EZqvnL0uhfVfEyrjs="]=a.current})($__dart_deferred_initializers__);