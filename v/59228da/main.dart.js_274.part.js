((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dJA(d){var x
switch(d){case"paid":x=D.vn
break
case"cancelled":x=D.aBT
break
default:x=D.OD
break}return x},
d6c(d){var x,w,v,u,t,s,r,q=null,p=J.a6(d),o=y.k.a(p.h(d,"guest_offers")),n=A.Y(p.h(d,"id"))
A.w(p.h(d,"offer_id"))
x=p.h(d,"offer_title")
if(x==null)x=o==null?q:J.i(o,"title")
A.w(x)
if(x==null)x=""
w=p.h(d,"kind")
if(w==null)w=o==null?q:J.i(o,"kind")
w=A.w(w)==="transport"?C.qf:C.em
v=A.w(p.h(d,"guest_name"))
u=A.w(p.h(d,"guest_avatar_url"))
t=A.aE(p.h(d,"quantity"))
t=t==null?q:C.k.F(t)
if(t==null)t=1
s=A.aE(p.h(d,"nights"))
s=s==null?q:C.k.F(s)
if(s==null)s=1
A.aE(p.h(d,"amount"))
r=B.dJA(A.w(p.h(d,"status")))
p=A.w(p.h(d,"created_at"))
p=A.cU(p==null?"":p)
p=p==null?q:p.dH()
return new B.jK(n,x,w,v,u,t,s,r,p==null?new A.aa(Date.now(),0,!1):p)},
a3O:function a3O(d,e){this.a=d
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
cOz:function cOz(){},
alP(){var x=A.a5(22),w=$.ay.c3(0.45)
return new A.R(C.t,null,A.aV(w,1),x,C.cH,null,C.z)},
am1(d){return""+A.av(d)+" "+C.be[A.ao(d)-1]},
dh6(d){var x,w,v
if(d.b===C.em&&d.r!=null){x=d.w
w=d.r
if(x==null){w.toString
x="A partir de "+B.am1(w)}else{w.toString
x=B.am1(w)+" a "+B.am1(x)}return x}v=d.x
if(v==null)return null
return B.am1(v)+", "+C.f.aO(C.j.k(A.hZ(v)),2,"0")+":"+C.f.aO(C.j.k(A.hN(v)),2,"0")},
aaJ:function aaJ(d,e){this.c=d
this.a=e},
a9U:function a9U(d,e,f){this.c=d
this.d=e
this.a=f},
a51:function a51(d,e){this.c=d
this.a=e}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[74],B)
D=c[195]
B.a3O.prototype={
I(){return"GuestReservationStatus."+this.b}}
B.jK.prototype={
gu8(){var x,w=this.d,v=this.r,u=""+v
if(w===C.em){w=v===1?w.e:w.f
v=this.w
x=v===1?"noite":"noites"
x=u+" "+w+", "+v+" "+x
w=x}else{w=v===1?w.e:w.f
w=u+" "+w}return w}}
B.aaJ.prototype={
t(d){return new A.la(this.c,6,null,null,null)}}
B.a9U.prototype={
t(d){var x=null,w=$.ay,v=this.d,u=v?w:w.c3(0.14),t=A.a5(999)
return A.y(x,A.h(this.c,x,x,x,x,A.aI(x,x,v?C.t:w,x,x,x,x,x,x,x,x,11,x,x,C.F,x,x,!0,x,x,x,x,x,x,x,x),x,x),C.r,x,x,new A.R(u,x,x,t,x,x,C.z),x,x,x,C.ib,x,x,x)}}
B.a51.prototype={
t(d){var x=null,w=B.alP()
return A.y(x,A.x(A.a([D.c_Q,C.U,D.cdL,C.aC,A.h(this.c,x,x,x,x,C.bS,C.a3,x)],y.e),C.u,C.h,C.l),C.r,x,x,w,x,x,x,C.cn,x,x,x)}}
var z=a.updateTypes([])
B.cOz.prototype={
$1(d){return this.aH1(d)},
aH1(d){var x=0,w=A.n(y.b),v,u,t
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:u=A
t=J
x=3
return A.d(A.alS(),$async$$1)
case 3:v=u.ds(t.i(f,"platform_commission_percentage"))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:183};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.a3O,A.fn)
x(B.jK,A.N)
x(B.cOz,A.bx)
w(A.G,[B.aaJ,B.a9U,B.a51])})()
A.bD(b.typeUniverse,JSON.parse('{"aaJ":{"G":[],"e":[],"f":[]},"a9U":{"G":[],"e":[],"f":[]},"a51":{"G":[],"e":[],"f":[]}}'))
var y={e:A.B("r<e>"),b:A.B("T"),k:A.B("a4<c,@>?")};(function constants(){var x=a.makeConstList
D.C0=new A.X(1,0.9647058823529412,0.8901960784313725,0.8745098039215686,C.C)
D.OD=new B.a3O(0,"pendingPayment")
D.vn=new B.a3O(1,"paid")
D.aBT=new B.a3O(2,"cancelled")
D.Fw=x([],A.B("r<jK>"))
D.c_Q=new A.Wr(C.nY,-0.016,48,null)
D.cdL=new A.E("Em breve",null,C.fW,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0Q","cVY",()=>A.ew(new B.cOz(),null,!1,null,null,y.b))})()};
(a=>{a["cYkXsT7jNSD3dvPvjDFT/TfyOvc="]=a.current})($__dart_deferred_initializers__);