((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dKq(d){var x
switch(d){case"paid":x=D.vs
break
case"cancelled":x=D.aC6
break
default:x=D.OJ
break}return x},
d6Z(d){var x,w,v,u,t,s,r,q=null,p=J.a6(d),o=y.k.a(p.h(d,"guest_offers")),n=A.X(p.h(d,"id"))
A.w(p.h(d,"offer_id"))
x=p.h(d,"offer_title")
if(x==null)x=o==null?q:J.i(o,"title")
A.w(x)
if(x==null)x=""
w=p.h(d,"kind")
if(w==null)w=o==null?q:J.i(o,"kind")
w=A.w(w)==="transport"?C.ql:C.ep
v=A.w(p.h(d,"guest_name"))
u=A.w(p.h(d,"guest_avatar_url"))
t=A.aC(p.h(d,"quantity"))
t=t==null?q:C.l.G(t)
if(t==null)t=1
s=A.aC(p.h(d,"nights"))
s=s==null?q:C.l.G(s)
if(s==null)s=1
A.aC(p.h(d,"amount"))
r=B.dKq(A.w(p.h(d,"status")))
p=A.w(p.h(d,"created_at"))
p=A.cR(p==null?"":p)
p=p==null?q:p.d6()
return new B.jK(n,x,w,v,u,t,s,r,p==null?new A.aa(Date.now(),0,!1):p)},
a3Q:function a3Q(d,e){this.a=d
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
cPk:function cPk(){},
alU(){var x=A.a5(22),w=$.ay.c3(0.45)
return new A.R(C.t,null,A.aV(w,1),x,C.cH,null,C.z)},
am6(d){return""+A.av(d)+" "+C.b9[A.ap(d)-1]},
dhT(d){var x,w,v
if(d.b===C.ep&&d.r!=null){x=d.w
w=d.r
if(x==null){w.toString
x="A partir de "+B.am6(w)}else{w.toString
x=B.am6(w)+" a "+B.am6(x)}return x}v=d.x
if(v==null)return null
return B.am6(v)+", "+C.f.aP(C.j.k(A.hy(v)),2,"0")+":"+C.f.aP(C.j.k(A.hl(v)),2,"0")},
aaM:function aaM(d,e){this.c=d
this.a=e},
a9X:function a9X(d,e,f){this.c=d
this.d=e
this.a=f},
a53:function a53(d,e){this.c=d
this.a=e}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[75],B)
D=c[199]
B.a3Q.prototype={
I(){return"GuestReservationStatus."+this.b}}
B.jK.prototype={
gu8(){var x,w=this.d,v=this.r,u=""+v
if(w===C.ep){w=v===1?w.e:w.f
v=this.w
x=v===1?"noite":"noites"
x=u+" "+w+", "+v+" "+x
w=x}else{w=v===1?w.e:w.f
w=u+" "+w}return w}}
B.aaM.prototype={
t(d){return new A.lE(this.c,6,null,null,null)}}
B.a9X.prototype={
t(d){var x=null,w=$.ay,v=this.d,u=v?w:w.c3(0.14),t=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aI(x,x,v?C.t:w,x,x,x,x,x,x,x,x,11,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.r,x,x,new A.R(u,x,x,t,x,x,C.z),x,x,x,C.ia,x,x,x)}}
B.a53.prototype={
t(d){var x=null,w=B.alU()
return A.y(x,A.x(A.a([D.c0g,C.S,D.ce9,C.aD,A.h(this.c,x,x,x,x,C.bS,C.a3,x)],y.e),C.u,C.h,C.k),C.r,x,x,w,x,x,x,C.cm,x,x,x)}}
var z=a.updateTypes([])
B.cPk.prototype={
$1(d){return this.aH4(d)},
aH4(d){var x=0,w=A.n(y.b),v,u,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A
t=J
x=3
return A.d(A.alX(),$async$$1)
case 3:v=u.ds(t.i(f,"platform_commission_percentage"))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:196};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a3Q,A.fd)
x(B.jK,A.M)
x(B.cPk,A.bw)
w(A.G,[B.aaM,B.a9X,B.a53])})()
A.bG(b.typeUniverse,JSON.parse('{"aaM":{"G":[],"e":[],"f":[]},"a9X":{"G":[],"e":[],"f":[]},"a53":{"G":[],"e":[],"f":[]}}'))
var y={e:A.C("r<e>"),b:A.C("T"),k:A.C("a4<c,@>?")};(function constants(){var x=a.makeConstList
D.C5=new A.Y(1,0.9647058823529412,0.8901960784313725,0.8745098039215686,C.C)
D.OJ=new B.a3Q(0,"pendingPayment")
D.vs=new B.a3Q(1,"paid")
D.aC6=new B.a3Q(2,"cancelled")
D.Fz=x([],A.C("r<jK>"))
D.c0g=new A.Wt(C.m0,-0.016,48,null)
D.ce9=new A.E("Em breve",null,C.fY,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1J","cWJ",()=>A.ev(new B.cPk(),null,!1,null,null,y.b))})()};
(a=>{a["BZdVO9cuFkcGDRO8Z/P44cD8f80="]=a.current})($__dart_deferred_initializers__);