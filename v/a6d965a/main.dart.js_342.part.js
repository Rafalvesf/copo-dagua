((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dFy(d,e){A.bB(C.u,new B.de0(e,new B.de1(),d),!1,d,!0,!0,C.q2,y.v)},
hY:function hY(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
d6m:function d6m(){},
d6k:function d6k(){},
d6l:function d6l(d){this.a=d},
d6i:function d6i(){},
d6j:function d6j(){},
de1:function de1(){},
de0:function de0(d,e,f){this.a=d
this.b=e
this.c=f},
de_:function de_(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[115],B)
D=c[406]
E=c[175]
B.hY.prototype={}
var z=a.updateTypes(["E<q<hY>>(al)","hY()"])
B.d6m.prototype={
$1(d){return this.aMk(d)},
aMk(d){var x=0,w=A.n(y.t),v,u,t,s,r,q,p
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:q=y.w
p=d.E(A.cE($.bb(),new B.d6k(),y.e,q),q)
if(p==null){v=D.YL
x=1
break}q=$.O().b
q===$&&A.b()
x=3
return A.d(q.R("bookings").aj(0,"*, proposals(title, description, payment_terms), events(partner_name_1, partner_name_2, venue, location, profile_photo_url, cover_photo_url), payments(status, amount), partner_profiles(business_name)").T("partner_id",p).cr(0,"event_date",!0),$async$$1)
case 3:u=f
q=A.a([],y.b)
for(t=J.bc(u,y.y),s=A.w(t),t=new A.ad(t,t.gA(t),s.i("ad<Y.E>")),s=s.i("Y.E");t.p();){r=t.d
q.push(new B.d6l(r==null?s.a(r):r).$0())}v=q
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.d6k.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
B.d6l.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="booking_number",j="event_date",i=this.a,h=J.a7(i),g=y.A,f=g.a(h.h(i,"events")),e=g.a(h.h(i,"proposals"))
g=f==null
x=A.y(g?l:J.i(f,"partner_name_1"))
if(x==null)x=""
w=A.y(g?l:J.i(f,"partner_name_2"))
if(w==null)w=""
v=y.d.a(h.h(i,"payments"))
if(v==null)v=C.ak
u=J.bc(v,y.y)
A.a0(h.h(i,"id"))
if(h.h(i,k)==null)v=l
else{v=h.h(i,k)
t=y.l.a(h.h(i,"partner_profiles"))
t=t==null?l:J.i(t,"business_name")
v=E.d0o(v,J.cB(t==null?"":t),h.h(i,"reference"))}if(x.length===0)t="Cliente"
else t=w.length===0?x:x+" & "+w
s=A.y(g?l:J.i(f,"profile_photo_url"))
if(s==null)s=A.y(g?l:J.i(f,"cover_photo_url"))
r=h.h(i,j)==null?l:A.dp(A.a0(h.h(i,j)))
q=A.y(g?l:J.i(f,"venue"))
if((q==null?l:q.length!==0)===!0){f.toString
g=A.a0(J.i(f,"venue"))}else{q=A.y(g?l:J.i(f,"location"))
g=q}q=e==null
p=A.y(q?l:J.i(e,"title"))
if(p==null)p="Servi\xe7o"
o=A.y(q?l:J.i(e,"description"))
n=A.y(q?l:J.i(e,"payment_terms"))
m=A.az(h.h(i,"total_amount"))
q=m==null?l:m
if(q==null)q=0
m=A.az(h.h(i,"deposit_amount"))
if(m==null)m=l
if(m==null)m=0
return new B.hY(v,t,s,r,g,p,o,n,q,m,new A.a3(u,new B.d6i(),A.w(u).i("a3<Y.E>")).bW(0,0,new B.d6j()),A.a0(h.h(i,"status")))},
$S:z+1}
B.d6i.prototype={
$1(d){return J.r(J.i(d,"status"),"paid")},
$S:42}
B.d6j.prototype={
$2(d,e){return d+A.dx(J.i(e,"amount"))},
$S:182}
B.de1.prototype={
$2(d,e){var x=null
return new A.I(C.eD,A.z(A.a([A.aA(A.f(d,x,x,x,x,C.G,x,x),x,110),A.T(A.f(e,x,x,x,x,C.da,x,x),1)],y.u),C.A,x,C.h,C.i,0,x),x)},
$S:137}
B.de0.prototype={
$1(d){var x,w=null,v=this.a,u=v.b,t=this.b
u=A.a([A.f(u==null?"Contrato":"Contrato "+u,w,w,w,w,C.hw,C.a5,w),C.aB,t.$2("Cliente",v.c),t.$2("Servi\xe7o",v.r)],y.u)
x=v.e
if(x!=null)u.push(t.$2("Data",A.SG(x)))
x=v.f
if((x==null?w:x.length!==0)===!0){x.toString
u.push(t.$2("Local",x))}u.push(t.$2("Valor",A.at(v.y,!0)))
u.push(t.$2("Sinal",A.at(v.z,!0)))
u.push(t.$2("Recebido",A.at(v.Q,!0)))
x=v.w
if((x==null?w:x.length!==0)===!0){x.toString
u.push(t.$2("Descri\xe7\xe3o",x))}v=v.x
if((v==null?w:v.length!==0)===!0){v.toString
u.push(t.$2("Condi\xe7\xf5es",v))}u.push(C.aB)
u.push(new A.aq(A.a91(D.aG0,D.cmi,new B.de_(d,this.c),w),w))
return A.bN(!0,new A.I(D.aw7,A.e9(A.x(u,C.C,w,C.h,C.i),C.y,w,w,w,w,C.ax),w),w,C.a4,!0)},
$S:31}
B.de_.prototype={
$0(){A.ah(this.a,!1).bf()
A.ac(this.b).bO(0,"/partner-messages",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.hY,A.P)
w(A.bs,[B.d6m,B.d6k,B.d6i,B.de0])
w(A.bM,[B.d6l,B.de_])
w(A.cj,[B.d6j,B.de1])})()
var y=(function rtii(){var x=A.B
return{e:x("cI"),b:x("p<hY>"),u:x("p<e>"),t:x("q<hY>"),y:x("a2<c,@>"),d:x("q<@>?"),A:x("a2<c,@>?"),l:x("a2<@,@>?"),w:x("c?"),v:x("~")}})();(function constants(){var x=a.makeConstList
D.aw7=new A.Z(20,18,20,20)
D.aG0=new A.b0(C.fy,18,null,null,null,null)
D.YL=x([],y.b)
D.cmi=new A.A("Falar com o cliente",null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"epk","arb",()=>A.dW(new B.d6m(),null,!1,null,null,y.t))})()};
(a=>{a["eoUIDma2HLUGwAZX/GURvmxZcP8="]=a.current})($__dart_deferred_initializers__);