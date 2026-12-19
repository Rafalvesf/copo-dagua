((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dKa(d){var x
switch(d){case"paid":x=D.vp
break
case"cancelled":x=D.aC5
break
default:x=D.OI
break}return x},
d6J(d){var x,w,v,u,t,s,r,q=null,p=J.a6(d),o=y.k.a(p.h(d,"guest_offers")),n=A.X(p.h(d,"id"))
A.w(p.h(d,"offer_id"))
x=p.h(d,"offer_title")
if(x==null)x=o==null?q:J.i(o,"title")
A.w(x)
if(x==null)x=""
w=p.h(d,"kind")
if(w==null)w=o==null?q:J.i(o,"kind")
w=A.w(w)==="transport"?C.qk:C.en
v=A.w(p.h(d,"guest_name"))
u=A.w(p.h(d,"guest_avatar_url"))
t=A.aC(p.h(d,"quantity"))
t=t==null?q:C.l.G(t)
if(t==null)t=1
s=A.aC(p.h(d,"nights"))
s=s==null?q:C.l.G(s)
if(s==null)s=1
A.aC(p.h(d,"amount"))
r=B.dKa(A.w(p.h(d,"status")))
p=A.w(p.h(d,"created_at"))
p=A.cR(p==null?"":p)
p=p==null?q:p.d6()
return new B.jJ(n,x,w,v,u,t,s,r,p==null?new A.aa(Date.now(),0,!1):p)},
a3Q:function a3Q(d,e){this.a=d
this.b=e},
jJ:function jJ(d,e,f,g,h,i,j,k,l){var _=this
_.a=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.y=k
_.z=l},
cP4:function cP4(){},
alT(){var x=A.a5(22),w=$.ay.c3(0.45)
return new A.R(C.t,null,A.aV(w,1),x,C.cH,null,C.z)},
am5(d){return""+A.av(d)+" "+C.b8[A.ao(d)-1]},
dhC(d){var x,w,v
if(d.b===C.en&&d.r!=null){x=d.w
w=d.r
if(x==null){w.toString
x="A partir de "+B.am5(w)}else{w.toString
x=B.am5(w)+" a "+B.am5(x)}return x}v=d.x
if(v==null)return null
return B.am5(v)+", "+C.f.aP(C.j.k(A.hZ(v)),2,"0")+":"+C.f.aP(C.j.k(A.hN(v)),2,"0")},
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
B=a.updateHolder(c[74],B)
D=c[197]
B.a3Q.prototype={
I(){return"GuestReservationStatus."+this.b}}
B.jJ.prototype={
gu8(){var x,w=this.d,v=this.r,u=""+v
if(w===C.en){w=v===1?w.e:w.f
v=this.w
x=v===1?"noite":"noites"
x=u+" "+w+", "+v+" "+x
w=x}else{w=v===1?w.e:w.f
w=u+" "+w}return w}}
B.aaM.prototype={
t(d){return new A.lF(this.c,6,null,null,null)}}
B.a9X.prototype={
t(d){var x=null,w=$.ay,v=this.d,u=v?w:w.c3(0.14),t=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aI(x,x,v?C.t:w,x,x,x,x,x,x,x,x,11,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.r,x,x,new A.R(u,x,x,t,x,x,C.z),x,x,x,C.ia,x,x,x)}}
B.a53.prototype={
t(d){var x=null,w=B.alT()
return A.y(x,A.x(A.a([D.c0e,C.S,D.ce7,C.aD,A.h(this.c,x,x,x,x,C.bS,C.a3,x)],y.e),C.u,C.h,C.k),C.r,x,x,w,x,x,x,C.cm,x,x,x)}}
var z=a.updateTypes([])
B.cP4.prototype={
$1(d){return this.aH4(d)},
aH4(d){var x=0,w=A.n(y.b),v,u,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A
t=J
x=3
return A.d(A.alW(),$async$$1)
case 3:v=u.ds(t.i(f,"platform_commission_percentage"))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:192};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a3Q,A.fm)
x(B.jJ,A.N)
x(B.cP4,A.by)
w(A.G,[B.aaM,B.a9X,B.a53])})()
A.bE(b.typeUniverse,JSON.parse('{"aaM":{"G":[],"e":[],"f":[]},"a9X":{"G":[],"e":[],"f":[]},"a53":{"G":[],"e":[],"f":[]}}'))
var y={e:A.C("r<e>"),b:A.C("T"),k:A.C("a4<c,@>?")};(function constants(){var x=a.makeConstList
D.C2=new A.Y(1,0.9647058823529412,0.8901960784313725,0.8745098039215686,C.C)
D.OI=new B.a3Q(0,"pendingPayment")
D.vp=new B.a3Q(1,"paid")
D.aC5=new B.a3Q(2,"cancelled")
D.Fz=x([],A.C("r<jJ>"))
D.c0e=new A.Ws(C.m0,-0.016,48,null)
D.ce7=new A.E("Em breve",null,C.fY,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1s","cWt",()=>A.ev(new B.cP4(),null,!1,null,null,y.b))})()};
(a=>{a["guvbTGt48SJPXdsyg8NIYMg+POA="]=a.current})($__dart_deferred_initializers__);