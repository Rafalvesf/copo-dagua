((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,C,B={
deM(d,e,f,g){return new B.Mi(d,e,f,g,null)},
bkd(d,e,f){var x,w,v=f.a,u=e.a,t=Math.pow(v[0]-u[0],2)+Math.pow(v[1]-u[1],2)
if(t===0)return e
x=d.ao(0,e)
w=f.ao(0,e)
return e.al(0,w.rM(A.ap(x.OI(w)/t,0,1)))},
dO2(d,e){var x,w,v,u,t,s,r,q=e.a,p=d.ao(0,q),o=e.b,n=o.ao(0,q),m=e.d,l=m.ao(0,q),k=p.OI(n),j=n.OI(n),i=p.OI(l),h=l.OI(l)
if(0<=k&&k<=j&&0<=i&&i<=h)return d
x=e.c
w=[B.bkd(d,q,o),B.bkd(d,o,x),B.bkd(d,x,m),B.bkd(d,m,q)]
v=A.dB()
for(q=d.a,u=1/0,t=0;t<4;++t){s=w[t]
o=s.a
r=Math.sqrt(Math.pow(q[0]-o[0],2)+Math.pow(q[1]-o[1],2))
if(r<u){v.b=s
u=r}}return v.bi()},
dUV(){var x=A.fY()
return new B.aGv(x,$.ad())},
dx5(d,e,f){return Math.log(f/d)/Math.log(e/100)},
dyF(d,e){var x,w,v,u,t,s,r=new A.dy(new Float64Array(16))
r.cl(d)
r.ll(r)
x=e.a
w=e.b
v=new A.eB(new Float64Array(3))
v.hk(x,w,0)
v=r.n3(v)
u=e.c
t=new A.eB(new Float64Array(3))
t.hk(u,w,0)
t=r.n3(t)
w=e.d
s=new A.eB(new Float64Array(3))
s.hk(u,w,0)
s=r.n3(s)
u=new A.eB(new Float64Array(3))
u.hk(x,w,0)
u=r.n3(u)
x=new A.eB(new Float64Array(3))
x.cl(v)
w=new A.eB(new Float64Array(3))
w.cl(t)
v=new A.eB(new Float64Array(3))
v.cl(s)
t=new A.eB(new Float64Array(3))
t.cl(u)
return new B.aal(x,w,v,t)},
dwT(d,e){var x,w,v,u,t,s,r=[e.a,e.b,e.c,e.d]
for(x=C.T,w=0;w<4;++w){v=r[w]
u=B.dO2(v,d).a
t=v.a
s=u[0]-t[0]
t=u[1]-t[1]
if(Math.abs(s)>Math.abs(x.a))x=new A.K(s,x.b)
if(Math.abs(t)>Math.abs(x.b))x=new A.K(x.a,t)}return B.dih(x)},
dih(d){return new A.K(A.j1(C.j.a6(d.a,9)),A.j1(C.j.a6(d.b,9)))},
e0D(d,e){if(d.l(0,e))return null
return Math.abs(e.a-d.a)>Math.abs(e.b-d.b)?C.bB:C.au},
Mi:function Mi(d,e,f,g,h){var _=this
_.f=d
_.w=e
_.at=f
_.ax=g
_.a=h},
ai6:function ai6(d,e,f,g){var _=this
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
cgC:function cgC(){},
aNA:function aNA(d,e,f,g,h,i,j){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.w=i
_.a=j},
aGv:function aGv(d,e){var _=this
_.a=d
_.W$=0
_.a_$=e
_.aG$=_.bb$=0},
ahp:function ahp(d,e){this.a=d
this.b=e},
bta:function bta(d,e){this.a=d
this.b=e},
aos:function aos(){},
aal:function aal(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g}},D
A=c[0]
C=c[2]
B=a.updateHolder(c[206],B)
D=c[495]
B.Mi.prototype={
P(){var x=null,w=y.z
return new B.ai6(new A.cm(x,w),new A.cm(x,w),x,x)}}
B.ai6.prototype={
ge6(){var x=this.d
if(x===$){this.a.toString
x=B.dUV()
this.d=x}return x},
gSt(){var x,w=$.aD.ag$.x.h(0,this.e).gaO()
w.toString
x=y.g.a(w).gN(0)
return this.a.f.a_u(new A.ag(0,0,0+x.a,0+x.b))},
gXM(){var x=$.aD.ag$.x.h(0,this.f).gaO()
x.toString
x=y.g.a(x).gN(0)
return new A.ag(0,0,0+x.a,0+x.b)},
ER(a0,a1){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this
if(a1.l(0,C.T)){x=new A.dy(new Float64Array(16))
x.cl(a0)
return x}if(d.Q!=null){d.a.toString
switch(3){case 3:break}}w=new A.dy(new Float64Array(16))
w.cl(a0)
w.ed(a1.a,a1.b,0,1)
v=B.dyF(w,d.gXM())
if(d.gSt().gaEF(0))return w
x=d.gSt()
u=d.ay
t=A.fY()
s=x.c
r=x.a
q=s-r
p=x.d
x=x.b
o=p-x
t.ed(q/2,o/2,0,1)
t.rA(u)
t.ed(-q/2,-o/2,0,1)
u=new A.eB(new Float64Array(3))
u.hk(r,x,0)
u=t.n3(u)
q=new A.eB(new Float64Array(3))
q.hk(s,x,0)
q=t.n3(q)
x=new A.eB(new Float64Array(3))
x.hk(s,p,0)
x=t.n3(x)
s=new A.eB(new Float64Array(3))
s.hk(r,p,0)
s=t.n3(s)
r=new Float64Array(3)
new A.eB(r).cl(u)
u=new Float64Array(3)
new A.eB(u).cl(q)
q=new Float64Array(3)
new A.eB(q).cl(x)
x=new Float64Array(3)
new A.eB(x).cl(s)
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
x=new A.eB(new Float64Array(3))
x.hk(m,l,0)
u=new A.eB(new Float64Array(3))
u.hk(k,l,0)
s=new A.eB(new Float64Array(3))
s.hk(k,j,0)
r=new A.eB(new Float64Array(3))
r.hk(m,j,0)
q=new A.eB(new Float64Array(3))
q.cl(x)
x=new A.eB(new Float64Array(3))
x.cl(u)
u=new A.eB(new Float64Array(3))
u.cl(s)
s=new A.eB(new Float64Array(3))
s.cl(r)
i=new B.aal(q,x,u,s)
h=B.dwT(i,v)
if(h.l(0,C.T))return w
x=w.a2j().a
u=x[0]
x=x[1]
g=a0.Du()
u-=h.a*g
x-=h.b*g
f=new A.dy(new Float64Array(16))
f.cl(a0)
s=new A.eB(new Float64Array(3))
s.hk(u,x,0)
f.ai6(s)
e=B.dwT(i,B.dyF(f,d.gXM()))
if(e.l(0,C.T))return f
s=e.a===0
if(!s&&e.b!==0){x=new A.dy(new Float64Array(16))
x.cl(a0)
return x}u=s?u:0
x=e.b===0?x:0
s=new A.dy(new Float64Array(16))
s.cl(a0)
r=new A.eB(new Float64Array(3))
r.hk(u,x,0)
s.ai6(r)
return s},
a7a(d,e){var x,w,v,u,t,s,r,q=this
if(e===1){x=new A.dy(new Float64Array(16))
x.cl(d)
return x}w=q.ge6().a.Du()
x=q.gXM()
v=q.gSt()
u=q.gXM()
t=q.gSt()
s=Math.max(w*e,Math.max((x.c-x.a)/(v.c-v.a),(u.d-u.b)/(t.d-t.b)))
t=q.a
r=A.ap(s,t.ax,t.at)/w
x=new A.dy(new Float64Array(16))
x.cl(d)
x.n8(r,r,r,1)
return x},
bej(d,e,f){var x,w,v,u
if(e===0){x=new A.dy(new Float64Array(16))
x.cl(d)
return x}w=this.ge6().nO(f)
x=new A.dy(new Float64Array(16))
x.cl(d)
v=w.a
u=w.b
x.ed(v,u,0,1)
x.rA(-e)
x.ed(-v,-u,0,1)
return x},
TY(d){var x
A:{x=!0
if(D.cuk===d){x=!1
break A}if(D.Bf===d){this.a.toString
break A}if(D.uC===d||d==null){this.a.toString
break A}x=null}return x},
apd(d){this.a.toString
if(Math.abs(d.d-1)>Math.abs(0))return D.Bf
else return D.uC},
bgE(d){var x,w,v=this
v.a.toString
x=v.y
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cV(0)
x=v.y
x.su(0,x.a)
x=v.r
if(x!=null)x.a.a1(0,v.gUq())
v.r=null}x=v.z
x===$&&A.b()
w=x.r
if(w!=null&&w.a!=null){x.cV(0)
x=v.z
x.su(0,x.a)
x=v.w
if(x!=null)x.a.a1(0,v.gUw())
v.w=null}v.Q=v.ch=null
v.at=v.ge6().a.Du()
v.as=v.ge6().nO(d.b)
v.ax=v.ay},
bgG(d){var x,w,v,u,t,s,r=this,q=r.ge6().a.Du(),p=r.x=d.c,o=r.ge6().nO(p),n=r.ch
if(n===D.uC)n=r.ch=r.apd(d)
else if(n==null){n=r.apd(d)
r.ch=n}if(!r.TY(n)){r.a.toString
return}switch(n.a){case 1:n=r.at
n.toString
r.ge6().su(0,r.a7a(r.ge6().a,n*d.d/q))
x=r.ge6().nO(p)
n=r.ge6()
w=r.ge6().a
v=r.as
v.toString
n.su(0,r.ER(w,x.ao(0,v)))
u=r.ge6().nO(p)
p=r.as
p.toString
if(!B.dih(p).l(0,B.dih(u)))r.as=u
break
case 2:n=d.r
if(n===0){r.a.toString
return}w=r.ax
w.toString
t=w+n
r.ge6().su(0,r.bej(r.ge6().a,r.ay-t,p))
r.ay=t
break
case 0:if(d.d!==1){r.a.toString
return}if(r.Q==null){n=r.as
n.toString
r.Q=B.e0D(n,o)}n=r.as
n.toString
s=o.ao(0,n)
r.ge6().su(0,r.ER(r.ge6().a,s))
r.as=r.ge6().nO(p)
break}r.a.toString},
bgC(d){var x,w,v,u,t,s,r,q,p,o,n,m,l=this
l.a.toString
l.as=l.ax=l.at=null
x=l.r
if(x!=null)x.a.a1(0,l.gUq())
x=l.w
if(x!=null)x.a.a1(0,l.gUw())
x=l.y
x===$&&A.b()
x.su(0,x.a)
x=l.z
x===$&&A.b()
x.su(0,x.a)
x=l.ch
if(!l.TY(x)){l.Q=null
return}A:{if(D.uC===x){x=d.a.a
if(x.gel()<50){l.Q=null
return}w=l.ge6().a.a2j().a
v=w[0]
w=w[1]
l.a.toString
u=A.aw2(0.0000135,v,x.a,0,C.fV)
l.a.toString
t=A.aw2(0.0000135,w,x.b,0,C.fV)
x=x.gel()
l.a.toString
s=B.dx5(x,0.0000135,10)
x=u.gH7()
r=t.gH7()
q=y.A
p=q.i("fj<bq.T>")
o=l.y
l.r=new A.bh(o,new A.fj(new A.ju(C.o5),new A.bl(new A.K(v,w),new A.K(x,r),q),p),p.i("bh<bq.T>"))
o.e=A.e5(0,0,0,C.j.aq(s*1000),0,0)
o.am(0,l.gUq())
l.y.cz(0)
break A}if(D.Bf===x){x=d.b
w=Math.abs(x)
if(w<0.1){l.Q=null
return}n=l.ge6().a.Du()
l.a.toString
m=A.aw2(0.0026999999999999997,n,x/10,0,C.fV)
l.a.toString
s=B.dx5(w,0.0000135,0.1)
x=m.iJ(0,s)
w=y.f
v=w.i("fj<bq.T>")
r=l.z
l.w=new A.bh(r,new A.fj(new A.ju(C.o5),new A.bl(n,x,w),v),v.i("bh<bq.T>"))
r.e=A.e5(0,0,0,C.j.aq(s*1000),0,0)
r.am(0,l.gUw())
l.z.cz(0)
break A}break A}},
bco(d){var x,w,v,u,t,s,r,q=this,p=d.gf7(),o=d.gco(d)
if(y.l.b(d)){x=d.gdR(d)===C.fv
if(x)q.a.toString
if(x){q.a.toString
x=o.al(0,d.goS())
w=d.goS()
v=A.NX(d.ge1(d),null,w,x)
if(!q.TY(D.uC)){q.a.toString
return}u=q.ge6().nO(p)
t=q.ge6().nO(p.ao(0,v))
q.ge6().su(0,q.ER(q.ge6().a,t.ao(0,u)))
q.a.toString
return}if(d.goS().b===0)return
x=d.goS()
q.a.toString
s=Math.exp(-x.b/200)}else if(y.B.b(d))s=d.ghO(d)
else return
q.a.toString
if(!q.TY(D.Bf))return
u=q.ge6().nO(p)
q.ge6().su(0,q.a7a(q.ge6().a,s))
r=q.ge6().nO(p)
q.ge6().su(0,q.ER(q.ge6().a,r.ao(0,u)))
q.a.toString},
b8X(){var x,w,v,u,t,s,r=this,q=r.y
q===$&&A.b()
q=q.r
if(!(q!=null&&q.a!=null)){r.Q=null
q=r.r
if(q!=null)q.a.a1(0,r.gUq())
r.r=null
q=r.y
q.su(0,q.a)
return}q=r.ge6().a.a2j().a
x=q[0]
q=q[1]
w=r.ge6()
v=r.ge6().a
u=r.ge6()
t=r.r
s=t.b
t=t.a
w.su(0,r.ER(v,u.nO(s.aI(0,t.gu(t))).ao(0,r.ge6().nO(new A.K(x,q)))))},
bae(){var x,w,v,u,t,s=this,r=s.z
r===$&&A.b()
r=r.r
if(!(r!=null&&r.a!=null)){s.Q=null
r=s.w
if(r!=null)r.a.a1(0,s.gUw())
s.w=null
r=s.z
r.su(0,r.a)
return}r=s.w
x=r.b
r=r.a
w=x.aI(0,r.gu(r))
r=s.ge6().a.Du()
x=s.ge6()
v=s.x
v===$&&A.b()
u=x.nO(v)
s.ge6().su(0,s.a7a(s.ge6().a,w/r))
t=s.ge6().nO(s.x)
s.ge6().su(0,s.ER(s.ge6().a,t.ao(0,u)))},
bbs(){this.n(new B.cgC())},
ae(){var x=this,w=null
x.ap()
x.y=A.ch(w,w,w,w,x)
x.z=A.ch(w,w,w,w,x)
x.ge6().am(0,x.gaqM())},
bl(d){this.bC(d)
this.a.toString
return},
p(){var x=this,w=x.y
w===$&&A.b()
w.p()
w=x.z
w===$&&A.b()
w.p()
x.ge6().a1(0,x.gaqM())
x.a.toString
w=x.ge6()
w.a_$=$.ad()
w.W$=0
x.aUU()},
t(d){var x,w,v,u=this,t=null
u.a.toString
x=u.ge6().a
w=u.a.w
v=new B.aNA(w,u.e,C.x,!0,x,t,t)
return A.z8(C.fM,A.d_(C.bz,v,C.a2,!1,t,t,t,t,t,t,t,t,t,t,u.gbgB(),u.gbgD(),u.gbgF(),t,t,t,t,t,t,t,t,t,t,t,!1,new A.K(0,-0.005)),u.f,t,t,t,t,t,u.gbcn(),t)}}
B.aNA.prototype={
t(d){var x=this,w=A.Dd(x.w,new A.fK(x.c,x.d),null,x.r,!0)
return A.rk(w,x.e,null)}}
B.aGv.prototype={
nO(d){var x=this.a,w=new A.dy(new Float64Array(16))
if(w.ll(x)===0)A.af(A.fS(x,"other","Matrix cannot be inverted"))
x=new A.eB(new Float64Array(3))
x.hk(d.a,d.b,0)
x=w.n3(x).a
return new A.K(x[0],x[1])}}
B.ahp.prototype={
J(){return"_GestureType."+this.b}}
B.bta.prototype={
J(){return"PanAxis."+this.b}}
B.aos.prototype={
bU(){this.cp()
this.cB()
this.fk()},
p(){var x=this,w=x.bz$
if(w!=null)w.a1(0,x.gfb())
x.bz$=null
x.a7()}}
B.aal.prototype={
k(d){var x=this
return"[0] "+x.a.k(0)+"\n[1] "+x.b.k(0)+"\n[2] "+x.c.k(0)+"\n[3] "+x.d.k(0)+"\n"},
l(d,e){var x=this
if(e==null)return!1
return e instanceof B.aal&&x.d.l(0,e.d)&&x.c.l(0,e.c)&&x.b.l(0,e.b)&&x.a.l(0,e.a)},
gF(d){var x=this
return A.ax(x.a,x.b,x.c,x.d,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b,C.b)}}
var z=a.updateTypes(["~()","~(OA)","~(OB)","~(HB)","~(lO)"])
B.cgC.prototype={
$0(){},
$S:0};(function aliases(){var x=B.aos.prototype
x.aUU=x.p})();(function installTearOffs(){var x=a._instance_1u,w=a._instance_0u
var v
x(v=B.ai6.prototype,"gbgD","bgE",1)
x(v,"gbgF","bgG",2)
x(v,"gbgB","bgC",3)
x(v,"gbcn","bco",4)
w(v,"gUq","b8X",0)
w(v,"gUw","bae",0)
w(v,"gaqM","bbs",0)})();(function inheritance(){var x=a.mixinHard,w=a.inherit,v=a.inheritMany
w(B.Mi,A.J)
w(B.aos,A.a_)
w(B.ai6,B.aos)
w(B.cgC,A.bN)
w(B.aNA,A.F)
w(B.aGv,A.cS)
v(A.fk,[B.ahp,B.bta])
w(B.aal,A.O)
x(B.aos,A.h1)})()
A.bw(b.typeUniverse,JSON.parse('{"Mi":{"J":[],"e":[],"h":[]},"ai6":{"a_":["Mi"]},"aNA":{"F":[],"e":[],"h":[]},"aGv":{"cS":["dy"],"b0":[]}}'))
var y={z:A.A("cm<a_<J>>"),B:A.A("O0"),l:A.A("Cp"),g:A.A("an"),A:A.A("bl<K>"),f:A.A("bl<V>")};(function constants(){D.cy1=new B.bta(3,"free")
D.uC=new B.ahp(0,"pan")
D.Bf=new B.ahp(1,"scale")
D.cuk=new B.ahp(2,"rotate")})()};
(a=>{a["NtSMSGR3XN8+VOyZkwi7fySRgAQ="]=a.current})($__dart_deferred_initializers__);