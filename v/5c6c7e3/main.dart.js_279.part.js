((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dIX(d){var x
switch(d){case"paid":x=D.vm
break
case"cancelled":x=D.aBA
break
default:x=D.OJ
break}return x},
d5G(d){var x,w,v,u,t,s,r,q=null,p=J.a6(d),o=y.k.a(p.h(d,"guest_offers")),n=A.Z(p.h(d,"id"))
A.w(p.h(d,"offer_id"))
x=p.h(d,"offer_title")
if(x==null)x=o==null?q:J.i(o,"title")
A.w(x)
if(x==null)x=""
w=p.h(d,"kind")
if(w==null)w=o==null?q:J.i(o,"kind")
w=A.w(w)==="transport"?C.qe:C.em
v=A.w(p.h(d,"guest_name"))
u=A.w(p.h(d,"guest_avatar_url"))
t=A.aF(p.h(d,"quantity"))
t=t==null?q:C.k.F(t)
if(t==null)t=1
s=A.aF(p.h(d,"nights"))
s=s==null?q:C.k.F(s)
if(s==null)s=1
A.aF(p.h(d,"amount"))
r=B.dIX(A.w(p.h(d,"status")))
p=A.w(p.h(d,"created_at"))
p=A.cV(p==null?"":p)
p=p==null?q:p.dH()
return new B.jK(n,x,w,v,u,t,s,r,p==null?new A.aa(Date.now(),0,!1):p)},
a3H:function a3H(d,e){this.a=d
this.b=e},
jK:function jK(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.y=k
_.z=l},
cO3:function cO3(){},
alH(){var x=A.a2(22),w=$.ay.c3(0.45)
return new A.Q(C.t,null,A.aV(w,1),x,C.cI,null,C.z)},
alU(d){return""+A.aw(d)+" "+C.b7[A.aq(d)-1]},
dgx(d){var x,w,v
if(d.b===C.em&&d.r!=null){x=d.w
w=d.r
if(x==null){w.toString
x="A partir de "+B.alU(w)}else{w.toString
x=B.alU(w)+" a "+B.alU(x)}return x}v=d.x
if(v==null)return null
return B.alU(v)+", "+C.f.aO(C.j.k(A.hN(v)),2,"0")+":"+C.f.aO(C.j.k(A.hO(v)),2,"0")},
aaz:function aaz(d,e){this.c=d
this.a=e},
a9K:function a9K(d,e,f){this.c=d
this.d=e
this.a=f},
a4U:function a4U(d,e){this.c=d
this.a=e}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[74],B)
D=c[197]
B.a3H.prototype={
I(){return"GuestReservationStatus."+this.b}}
B.jK.prototype={
gu8(){var x,w=this.d,v=this.r,u=""+v
if(w===C.em){w=v===1?w.e:w.f
v=this.w
x=v===1?"noite":"noites"
x=u+" "+w+", "+v+" "+x
w=x}else{w=v===1?w.e:w.f
w=u+" "+w}return w}}
B.aaz.prototype={
t(d){return new A.la(this.c,6,null,null,null)}}
B.a9K.prototype={
t(d){var x=null,w=$.ay,v=this.d,u=v?w:w.c3(0.14),t=A.a2(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aG(x,x,v?C.t:w,x,x,x,x,x,x,x,x,11,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.r,x,x,new A.Q(u,x,x,t,x,x,C.z),x,x,x,C.i6,x,x,x)}}
B.a4U.prototype={
t(d){var x=null,w=B.alH()
return A.y(x,A.x(A.a([D.c_3,C.S,D.ccW,C.aA,A.h(this.c,x,x,x,x,C.bP,C.a3,x)],y.e),C.u,C.h,C.l),C.r,x,x,w,x,x,x,C.cn,x,x,x)}}
var z=a.updateTypes([])
B.cO3.prototype={
$1(d){return this.aGZ(d)},
aGZ(d){var x=0,w=A.n(y.b),v,u,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A
t=J
x=3
return A.d(A.alK(),$async$$1)
case 3:v=u.ds(t.i(f,"platform_commission_percentage"))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:180};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a3H,A.fk)
x(B.jK,A.M)
x(B.cO3,A.bt)
w(A.G,[B.aaz,B.a9K,B.a4U])})()
A.bD(b.typeUniverse,JSON.parse('{"aaz":{"G":[],"e":[],"f":[]},"a9K":{"G":[],"e":[],"f":[]},"a4U":{"G":[],"e":[],"f":[]}}'))
var y={e:A.B("r<e>"),b:A.B("T"),k:A.B("a4<c,@>?")};(function constants(){var x=a.makeConstList
D.BU=new A.X(1,0.9647058823529412,0.8901960784313725,0.8745098039215686,C.C)
D.OJ=new B.a3H(0,"pendingPayment")
D.vm=new B.a3H(1,"paid")
D.aBA=new B.a3H(2,"cancelled")
D.Fq=x([],A.B("r<jK>"))
D.c_3=new A.Wg(C.nU,-0.016,48,null)
D.ccW=new A.F("Em breve",null,C.fS,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e07","cVr",()=>A.ez(new B.cO3(),null,!1,null,null,y.b))})()};
(a=>{a["d5W1LiJ7fpgxrCeBlSW+p2S4IJY="]=a.current})($__dart_deferred_initializers__);