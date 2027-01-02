((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
di5(d,e,f,g){return new B.Mt(d,e,f,g,null)},
bkU(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.ap(0,e)
w=f.ap(0,e)
return e.am(0,w.rN(A.ap(x.OX(w)/t,0,1)))},
dRF(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.ap(0,q),o=e.b,n=o.ap(0,q),m=e.d,l=m.ap(0,q),k=p.OX(n),j=n.OX(n),i=p.OX(l),h=l.OX(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bkU(d,q,o),B.bkU(d,o,x),B.bkU(d,x,m),B.bkU(d,m,q)]
v=A.dD()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bk()},
dYy(){var x=A.h1()
return new B.aH8(x,$.ae())},
dAA(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dCd(d,e){var x,w,v,u,t,s,r=new A.dC(new Float64Array(16))
r.ck(d)
r.ln(r)
x=e.a
w=e.b
v=new A.eE(new Float64Array(3))
v.hk(x,w,0)
v=r.n4(v)
u=e.c
t=new A.eE(new Float64Array(3))
t.hk(u,w,0)
t=r.n4(t)
w=e.d
s=new A.eE(new Float64Array(3))
s.hk(u,w,0)
s=r.n4(s)
u=new A.eE(new Float64Array(3))
u.hk(x,w,0)
u=r.n4(u)
x=new A.eE(new Float64Array(3))
x.ck(v)
w=new A.eE(new Float64Array(3))
w.ck(t)
v=new A.eE(new Float64Array(3))
v.ck(s)
t=new A.eE(new Float64Array(3))
t.ck(u)
return new B.aaD(x,w,v,t)},
dAn(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.U,w=0;w<4;++w){v=r[w]
u=B.dRF(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.M(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.M(x.a,t)}return B.dlD(x)},
dlD(d){return new A.M(A.j2(C.j.a6(d.a,9)),A.j2(C.j.a6(d.b,9)))},
e4k(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bC:C.ax},
Mt:function Mt(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
aip:function aip(d,e,f,g){var _=this
_.d=$
_.e=d
_.f=e
_.w=_.r=null
_.z=_.y=_.x=$
_.at=_.as=_.Q=null
_.ay=_.ax=0
_.ch=null
_.ea$=f
_.bz$=g
_.c=_.a=null},
chz:function chz(){},
aOf:function aOf(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aH8:function aH8(d,e){var _=this
_.a=d
_.W$=0
_.a_$=e
_.aG$=_.ba$=0},
ahJ:function ahJ(d,e){this.a=d
this.b=e},
btR:function btR(d,e){this.a=d
this.b=e},
aoV:function aoV(){},
aaD:function aaD(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[212],B)
D=c[509]
B.Mt.prototype={
P(){var x=null,w=y.z
return new B.aip(new A.cd(x,w),new A.cd(x,w),x,x)}}
B.aip.prototype={
ge7(){var x=this.d
if(x===$){this.a.toString
x=B.dYy()
this.d=x}return x},
gSG(){var x,w=$.aD.ae$.x.h(0,this.e).gaK()
w.toString
x=y.g.a(w).gO(0)
return this.a.f.a_S(new A.ag(0,0,0+x.a,0+x.b))},
gY9(){var x=$.aD.ae$.x.h(0,this.f).gaK()
x.toString
x=y.g.a(x).gO(0)
return new A.ag(0,0,0+x.a,0+x.b)},
F1(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.U)){x=new A.dC(new Float64Array(16))
x.ck(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dC(new Float64Array(16))
w.ck(a0)
w.ee(a1.a,a1.b,0,1)
v=B.dCd(w,d.gY9())
if(d.gSG().gaFx(0))return w
x=d.gSG()
u=d.ay
t=A.h1()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.ee(q/2,o/2,0,1)
t.rB(u)
t.ee(-q/2,-o/2,0,1)
u=new A.eE(new Float64Array(3))
u.hk(r,x,0)
u=t.n4(u)
q=new A.eE(new Float64Array(3))
q.hk(s,x,0)
q=t.n4(q)
x=new A.eE(new Float64Array(3))
x.hk(s,p,0)
x=t.n4(x)
s=new A.eE(new Float64Array(3))
s.hk(r,p,0)
s=t.n4(s)
r=new Float64Array(3)
new A.eE(r).ck(u)
u=new Float64Array(3)
new A.eE(u).ck(q)
q=new Float64Array(3)
new A.eE(q).ck(x)
x=new Float64Array(3)
new A.eE(x).ck(s)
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
x=new A.eE(new Float64Array(3))
x.hk(m,l,0)
u=new A.eE(new Float64Array(3))
u.hk(k,l,0)
s=new A.eE(new Float64Array(3))
s.hk(k,j,0)
r=new A.eE(new Float64Array(3))
r.hk(m,j,0)
q=new A.eE(new Float64Array(3))
q.ck(x)
x=new A.eE(new Float64Array(3))
x.ck(u)
u=new A.eE(new Float64Array(3))
u.ck(s)
s=new A.eE(new Float64Array(3))
s.ck(r)
i=new B.aaD(q,x,u,s)
h=B.dAn(i,v)
if(h.l(0,C.U))return w
x=w.a2H().a
u=x[0]
x=x[1]
g=a0.DF()
u-=h.a*g
x-=h.b*g
f=new A.dC(new Float64Array(16))
f.ck(a0)
s=new A.eE(new Float64Array(3))
s.hk(u,x,0)
f.aiJ(s)
e=B.dAn(i,B.dCd(f,d.gY9()))
if(e.l(0,C.U))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dC(new Float64Array(16))
x.ck(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dC(new Float64Array(16))
s.ck(a0)
r=new A.eE(new Float64Array(3))
r.hk(u,x,0)
s.aiJ(r)
return s},
a7A(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dC(new Float64Array(16))
x.ck(d)
return x}w=q.ge7().a.DF()
x=q.gY9()
v=q.gSG()
u=q.gY9()
t=q.gSG()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ap(s,t.ax,t.at)/w
x=new A.dC(new Float64Array(16))
x.ck(d)
x.n9(r,r,r,1)
return x},
bfx(d,e,f){var x,w,v,u
if(e===0){x=new A.dC(new Float64Array(16))
x.ck(d)
return x}w=this.ge7().nP(f)
x=new A.dC(new Float64Array(16))
x.ck(d)
v=w.a
u=w.b
x.ee(v,u,0,1)
x.rB(-e)
x.ee(-v,-u,0,1)
return x},
U9(d){var x
A:{x=!0
if(D.cvr===d){x=!1
break A}if(D.Bn===d){this.a.toString
break A}if(D.uQ===d||d==null){this.a.toString
break A}x=null}return x},
apW(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Bn
else return D.uQ},
bi0(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.a0(0,v.gUG())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cX(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.a0(0,v.gUM())
v.w=null}v.Q=v.ch=null
v.at=v.ge7().a.DF()
v.as=v.ge7().nP(d.b)
v.ax=v.ay},
bi2(d){var x,w,v,u,t,s,r=this,q=r.ge7().a.DF(),p=r.x=d.c,o=r.ge7().nP(p),n=r.ch
if(n===D.uQ)n=r.ch=r.apW(d)
else if(n==null){n=r.apW(d)
r.ch=n}if(!r.U9(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ge7().su(0,r.a7A(r.ge7().a,n*d.d/q))
x=r.ge7().nP(p)
n=r.ge7()
w=r.ge7().a
v=r.as
v.toString
n.su(0,r.F1(w,x.ap(0,v)))
u=r.ge7().nP(p)
p=r.as
p.toString
if(!B.dlD(p).l(0,B.dlD(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ge7().su(0,r.bfx(r.ge7().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.e4k(n,o)}n=r.as
n.toString
s=o.ap(0,n)
r.ge7().su(0,r.F1(r.ge7().a,s))
r.as=r.ge7().nP(p)
break}r.a.toString},
bhZ(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a0(0,l.gUG())
x=l.w
if(x!=null)x.a.a0(0,l.gUM())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.U9(x)){l.Q=null
return}A:{if(D.uQ===x){x=d.a.a
if(x.gem()<50){l.Q=null
return}w=l.ge7().a.a2H().a
v=w[0]
w=w[1]
l.a.toString
u=A.awC(0.0000135,v,x.a,0,C.h4)
l.a.toString
t=A.awC(0.0000135,w,x.b,0,C.h4)
x=x.gem()
l.a.toString
s=B.dAA(x,0.0000135,10)
x=u.gHf()
r=t.gHf()
q=y.A
p=q.i("fk<bv.T>")
o=l.y
l.r=new A.bi(o,new A.fk(new A.jC(C.oe),new A.bo(new A.M(v,w),new A.M(x,r),q),p),p.i("bi<bv.T>"))
o.e=A.ed(0,0,0,C.j.aq(s*1000),0,0)
o.al(0,l.gUG())
l.y.cB(0)
break A}if(D.Bn===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ge7().a.DF()
l.a.toString
m=A.awC(0.0026999999999999997,n,x/10,0,C.h4)
l.a.toString
s=B.dAA(w,0.0000135,0.1)
x=m.iL(0,s)
w=y.f
v=w.i("fk<bv.T>")
r=l.z
l.w=new A.bi(r,new A.fk(new A.jC(C.oe),new A.bo(n,x,w),v),v.i("bi<bv.T>"))
r.e=A.ed(0,0,0,C.j.aq(s*1000),0,0)
r.al(0,l.gUM())
l.z.cB(0)
break A}break A}},
bdy(d){var x,w,v,u,t,s,r,q=this,p=d.gf7(),o=d.gco(d)
if(y.l.b(d)){x=d.gdT(d)===C.fH
if(x)q.a.toString
if(x){q.a.toString
x=o.am(0,d.goU())
w=d.goU()
v=A.O9(d.ge3(d),null,w,x)
if(!q.U9(D.uQ)){q.a.toString
return}u=q.ge7().nP(p)
t=q.ge7().nP(p.ap(0,v))
q.ge7().su(0,q.F1(q.ge7().a,t.ap(0,u)))
q.a.toString
return}if(d.goU().b===0)return
x=d.goU()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghR(d)
else return
q.a.toString
if(!q.U9(D.Bn))return
u=q.ge7().nP(p)
q.ge7().su(0,q.a7A(q.ge7().a,s))
r=q.ge7().nP(p)
q.ge7().su(0,q.F1(q.ge7().a,r.ap(0,u)))
q.a.toString},
ba5(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a0(0,r.gUG())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.ge7().a.a2H().a
x=q[0]
q=q[1]
w=r.ge7()
v=r.ge7().a
u=r.ge7()
t=r.r
s=t.b
t=t.a
w.su(0,r.F1(v,u.nP(s.aH(0,t.gu(t))).ap(0,r.ge7().nP(new A.M(x,q)))))},
bbn(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a0(0,s.gUM())
s.w=null
r=s.z
r.su(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aH(0,r.gu(r))
r=s.ge7().a.DF()
x=s.ge7()
v=s.x
v===$&&A.b()
u=x.nP(v)
s.ge7().su(0,s.a7A(s.ge7().a,w/r))
t=s.ge7().nP(s.x)
s.ge7().su(0,s.F1(s.ge7().a,t.ap(0,u)))},
bcB(){this.m(new B.chz())},
ac(){var x=this,w=null
x.an()
x.y=A.ck(w,w,w,w,x)
x.z=A.ck(w,w,w,w,x)
x.ge7().al(0,x.garw())},
bl(d){this.bC(d)
this.a.toString
return},
q(){var x=this,w=x.y
w===$&&A.b()
w.q()
w=x.z
w===$&&A.b()
w.q()
x.ge7().a0(0,x.garw())
x.a.toString
w=x.ge7()
w.a_$=$.ae()
w.W$=0
x.aVR()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ge7().a
w=u.a.w
v=new B.aOf(w,u.e,C.y,!0,x,t,t)
return A.zc(C.fW,A.cZ(C.bA,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbhY(),u.gbi_(),u.gbi1(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.M(0,-0.005)),u.f,t,t,t,t,t,u.gbdx(),t)}}
B.aOf.prototype={
t(d){var x=this,w=A.Dn(x.w,new A.f5(x.c,x.d),null,x.r,!0)
return A.rq(w,x.e,null)}}
B.aH8.prototype={
nP(d){var x=this.a,w=new A.dC(new Float64Array(16))
if(w.ln(x)===0)A.af(A.fW(x,"other","Matrix cannot be inverted"))
x=new A.eE(new Float64Array(3))
x.hk(d.a,d.b,0)
x=w.n4(x).a
return new A.M(x[0],x[1])}}
B.ahJ.prototype={
J(){return"_GestureType."+this.b}}
B.btR.prototype={
J(){return"PanAxis."+this.b}}
B.aoV.prototype={
bU(){this.cp()
this.cD()
this.fl()},
q(){var x=this,w=x.bz$
if(w!=null)w.a0(0,x.gfb())
x.bz$=null
x.a8()}}
B.aaD.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.aaD&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gF(d){var x=this
return A.ay(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(ON)","~(OO)","~(HJ)","~(lP)"])
B.chz.prototype={
$0(){},
$S:0};(function aliases(){var x=B.aoV.prototype
x.aVR=x.q})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.aip.prototype,"gbi_","bi0",1)
x(v,"gbi1","bi2",2)
x(v,"gbhY","bhZ",3)
x(v,"gbdx","bdy",4)
w(v,"gUG","ba5",0)
w(v,"gUM","bbn",0)
w(v,"garw","bcB",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Mt,A.K)
w(B.aoV,A.a1)
w(B.aip,B.aoV)
w(B.chz,A.bM)
w(B.aOf,A.F)
w(B.aH8,A.cM)
v(A.ff,[B.ahJ,B.btR])
w(B.aaD,A.P)
x(B.aoV,A.h6)})()
A.bt(b.typeUniverse,JSON.parse('{"Mt":{"K":[],"e":[],"h":[]},"aip":{"a1":["Mt"]},"aOf":{"F":[],"e":[],"h":[]},"aH8":{"cM":["dC"],"b1":[]}}'))
var y={z:A.B("cd<a1<K>>"),B:A.B("Od"),l:A.B("Cy"),g:A.B("an"),A:A.B("bo<M>"),f:A.B("bo<V>")};(function constants(){D.cza=new B.btR(3,"free")
D.uQ=new B.ahJ(0,"pan")
D.Bn=new B.ahJ(1,"scale")
D.cvr=new B.ahJ(2,"rotate")})()};
(a=>{a["wsFPDcOhxXnRyg/mC96WMWRBrUA="]=a.current})($__dart_deferred_initializers__);