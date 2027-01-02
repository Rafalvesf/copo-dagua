((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dxK(d,e){A.bx(C.u,new B.d7s(e,new B.d7t(),d),!1,d,!0,!0,C.pR,y.v)},
hO:function hO(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m
_.Q=n
_.as=o},
d_R:function d_R(){},
d_P:function d_P(){},
d_Q:function d_Q(d){this.a=d},
d_N:function d_N(){},
d_O:function d_O(){},
d7t:function d7t(){},
d7s:function d7s(d,e,f){this.a=d
this.b=e
this.c=f},
d7r:function d7r(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[115],B)
D=c[405]
E=c[175]
B.hO.prototype={}
var z=a.updateTypes(["F<r<hO>>(ak)","hO()"])
B.d_R.prototype={
$1(d){return this.aJV(d)},
aJV(d){var x=0,w=A.m(y.t),v,u,t,s,r,q,p
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:q=y.w
p=d.E(A.cA($.b8(),new B.d_P(),y.e,q),q)
if(p==null){v=D.Ye
x=1
break}q=$.M().b
q===$&&A.b()
x=3
return A.d(q.S("bookings").ai(0,"*, proposals(title, description, payment_terms), events(partner_name_1, partner_name_2, venue, location, profile_photo_url, cover_photo_url), payments(status, amount), partner_profiles(business_name)").V("partner_id",p).ck(0,"event_date",!0),$async$$1)
case 3:u=f
q=A.a([],y.b)
for(t=J.ba(u,y.y),s=A.v(t),t=new A.ab(t,t.gA(t),s.i("ab<X.E>")),s=s.i("X.E");t.q();){r=t.d
q.push(new B.d_Q(r==null?s.a(r):r).$0())}v=q
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:z+0}
B.d_P.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
B.d_Q.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="booking_number",j="event_date",i=this.a,h=J.a6(i),g=y.A,f=g.a(h.h(i,"events")),e=g.a(h.h(i,"proposals"))
g=f==null
x=A.x(g?l:J.h(f,"partner_name_1"))
if(x==null)x=""
w=A.x(g?l:J.h(f,"partner_name_2"))
if(w==null)w=""
v=y.d.a(h.h(i,"payments"))
if(v==null)v=C.al
u=J.ba(v,y.y)
A.a0(h.h(i,"id"))
if(h.h(i,k)==null)v=l
else{v=h.h(i,k)
t=y.l.a(h.h(i,"partner_profiles"))
t=t==null?l:J.h(t,"business_name")
v=E.cUX(v,J.d0(t==null?"":t),h.h(i,"reference"))}if(x.length===0)t="Cliente"
else t=w.length===0?x:x+" & "+w
s=A.x(g?l:J.h(f,"profile_photo_url"))
if(s==null)s=A.x(g?l:J.h(f,"cover_photo_url"))
r=h.h(i,j)==null?l:A.dm(A.a0(h.h(i,j)))
q=A.x(g?l:J.h(f,"venue"))
if((q==null?l:q.length!==0)===!0){f.toString
g=A.a0(J.h(f,"venue"))}else{q=A.x(g?l:J.h(f,"location"))
g=q}q=e==null
p=A.x(q?l:J.h(e,"title"))
if(p==null)p="Servi\xe7o"
o=A.x(q?l:J.h(e,"description"))
n=A.x(q?l:J.h(e,"payment_terms"))
m=A.az(h.h(i,"total_amount"))
q=m==null?l:m
if(q==null)q=0
m=A.az(h.h(i,"deposit_amount"))
if(m==null)m=l
if(m==null)m=0
return new B.hO(v,t,s,r,g,p,o,n,q,m,new A.a2(u,new B.d_N(),A.v(u).i("a2<X.E>")).bT(0,0,new B.d_O()),A.a0(h.h(i,"status")))},
$S:z+1}
B.d_N.prototype={
$1(d){return J.p(J.h(d,"status"),"paid")},
$S:58}
B.d_O.prototype={
$2(d,e){return d+A.du(J.h(e,"amount"))},
$S:184}
B.d7t.prototype={
$2(d,e){var x=null
return new A.H(C.eA,A.y(A.a([A.ay(A.f(d,x,x,x,x,x,C.G,x,x),x,110),A.S(A.f(e,x,x,x,x,x,C.cZ,x,x),1)],y.u),C.A,x,C.h,C.i,0,x),x)},
$S:133}
B.d7s.prototype={
$1(d){var x,w=null,v=this.a,u=v.b,t=this.b
u=A.a([A.f(u==null?"Contrato":"Contrato "+u,w,w,w,w,w,C.hr,C.a4,w),C.aB,t.$2("Cliente",v.c),t.$2("Servi\xe7o",v.r)],y.u)
x=v.e
if(x!=null)u.push(t.$2("Data",A.Rw(x)))
x=v.f
if((x==null?w:x.length!==0)===!0){x.toString
u.push(t.$2("Local",x))}u.push(t.$2("Valor",A.ar(v.y,!0)))
u.push(t.$2("Sinal",A.ar(v.z,!0)))
u.push(t.$2("Recebido",A.ar(v.Q,!0)))
x=v.w
if((x==null?w:x.length!==0)===!0){x.toString
u.push(t.$2("Descri\xe7\xe3o",x))}v=v.x
if((v==null?w:v.length!==0)===!0){v.toString
u.push(t.$2("Condi\xe7\xf5es",v))}u.push(C.aB)
u.push(new A.ao(A.a7r(D.aFk,D.clB,new B.d7r(d,this.c),w),w))
return A.bL(!0,new A.H(D.avo,A.dW(A.u(u,C.B,w,C.h,C.i),C.x,w,w,w,w,C.aw),w),w,C.a5,!0)},
$S:27}
B.d7r.prototype={
$0(){A.ag(this.a,!1).b9()
A.aa(this.b).bK(0,"/partner-messages",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.hO,A.R)
w(A.bo,[B.d_R,B.d_P,B.d_N,B.d7s])
w(A.bN,[B.d_Q,B.d7r])
w(A.cf,[B.d_O,B.d7t])})()
var y=(function rtii(){var x=A.A
return{e:x("cG"),b:x("o<hO>"),u:x("o<e>"),t:x("r<hO>"),y:x("a4<c,@>"),d:x("r<@>?"),A:x("a4<c,@>?"),l:x("a4<@,@>?"),w:x("c?"),v:x("~")}})();(function constants(){var x=a.makeConstList
D.avo=new A.Y(20,18,20,20)
D.aFk=new A.aU(C.ft,18,null,null,null,null)
D.Ye=x([],y.b)
D.clB=new A.z("Falar com o cliente",null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eeZ","apo",()=>A.dM(new B.d_R(),null,!1,null,null,y.t))})()};
(a=>{a["3FxXLtCcEoJz8xz/IQXUsEVgz1c="]=a.current})($__dart_deferred_initializers__);