((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dGd(d,e){A.bB(C.u,new B.dez(e,new B.deA(),d),!1,d,!0,!0,C.q3,y.v)},
hZ:function hZ(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
d6V:function d6V(){},
d6T:function d6T(){},
d6U:function d6U(d){this.a=d},
d6R:function d6R(){},
d6S:function d6S(){},
deA:function deA(){},
dez:function dez(d,e,f){this.a=d
this.b=e
this.c=f},
dey:function dey(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[115],B)
D=c[406]
E=c[175]
B.hZ.prototype={}
var z=a.updateTypes(["E<q<hZ>>(al)","hZ()"])
B.d6V.prototype={
$1(d){return this.aMp(d)},
aMp(d){var x=0,w=A.n(y.t),v,u,t,s,r,q,p
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:q=y.w
p=d.E(A.cE($.bb(),new B.d6T(),y.e,q),q)
if(p==null){v=D.YT
x=1
break}q=$.O().b
q===$&&A.b()
x=3
return A.d(q.R("bookings").ak(0,"*, proposals(title, description, payment_terms), events(partner_name_1, partner_name_2, venue, location, profile_photo_url, cover_photo_url), payments(status, amount), partner_profiles(business_name)").T("partner_id",p).cs(0,"event_date",!0),$async$$1)
case 3:u=f
q=A.a([],y.b)
for(t=J.bc(u,y.y),s=A.x(t),t=new A.ad(t,t.gA(t),s.i("ad<Y.E>")),s=s.i("Y.E");t.p();){r=t.d
q.push(new B.d6U(r==null?s.a(r):r).$0())}v=q
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.d6T.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
B.d6U.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="booking_number",j="event_date",i=this.a,h=J.a7(i),g=y.A,f=g.a(h.h(i,"events")),e=g.a(h.h(i,"proposals"))
g=f==null
x=A.y(g?l:J.i(f,"partner_name_1"))
if(x==null)x=""
w=A.y(g?l:J.i(f,"partner_name_2"))
if(w==null)w=""
v=y.d.a(h.h(i,"payments"))
if(v==null)v=C.al
u=J.bc(v,y.y)
A.a1(h.h(i,"id"))
if(h.h(i,k)==null)v=l
else{v=h.h(i,k)
t=y.l.a(h.h(i,"partner_profiles"))
t=t==null?l:J.i(t,"business_name")
v=E.d0X(v,J.cB(t==null?"":t),h.h(i,"reference"))}if(x.length===0)t="Cliente"
else t=w.length===0?x:x+" & "+w
s=A.y(g?l:J.i(f,"profile_photo_url"))
if(s==null)s=A.y(g?l:J.i(f,"cover_photo_url"))
r=h.h(i,j)==null?l:A.ds(A.a1(h.h(i,j)))
q=A.y(g?l:J.i(f,"venue"))
if((q==null?l:q.length!==0)===!0){f.toString
g=A.a1(J.i(f,"venue"))}else{q=A.y(g?l:J.i(f,"location"))
g=q}q=e==null
p=A.y(q?l:J.i(e,"title"))
if(p==null)p="Servi\xe7o"
o=A.y(q?l:J.i(e,"description"))
n=A.y(q?l:J.i(e,"payment_terms"))
m=A.aA(h.h(i,"total_amount"))
q=m==null?l:m
if(q==null)q=0
m=A.aA(h.h(i,"deposit_amount"))
if(m==null)m=l
if(m==null)m=0
return new B.hZ(v,t,s,r,g,p,o,n,q,m,new A.a3(u,new B.d6R(),A.x(u).i("a3<Y.E>")).bW(0,0,new B.d6S()),A.a1(h.h(i,"status")))},
$S:z+1}
B.d6R.prototype={
$1(d){return J.r(J.i(d,"status"),"paid")},
$S:40}
B.d6S.prototype={
$2(d,e){return d+A.dy(J.i(e,"amount"))},
$S:174}
B.deA.prototype={
$2(d,e){var x=null
return new A.I(C.eG,A.z(A.a([A.az(A.f(d,x,x,x,x,x,C.G,x,x),x,110),A.T(A.f(e,x,x,x,x,x,C.d3,x,x),1)],y.u),C.A,x,C.h,C.i,0,x),x)},
$S:132}
B.dez.prototype={
$1(d){var x,w=null,v=this.a,u=v.b,t=this.b
u=A.a([A.f(u==null?"Contrato":"Contrato "+u,w,w,w,w,w,C.hx,C.a4,w),C.aB,t.$2("Cliente",v.c),t.$2("Servi\xe7o",v.r)],y.u)
x=v.e
if(x!=null)u.push(t.$2("Data",A.SJ(x)))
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
u.push(new A.aq(A.a95(D.aGi,D.cmG,new B.dey(d,this.c),w),w))
return A.bN(!0,new A.I(D.awl,A.e8(A.w(u,C.B,w,C.h,C.i),C.x,w,w,w,w,C.aw),w),w,C.a5,!0)},
$S:28}
B.dey.prototype={
$0(){A.ah(this.a,!1).bd()
A.ac(this.b).bO(0,"/partner-messages",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.hZ,A.P)
w(A.bt,[B.d6V,B.d6T,B.d6R,B.dez])
w(A.bO,[B.d6U,B.dey])
w(A.ck,[B.d6S,B.deA])})()
var y=(function rtii(){var x=A.B
return{e:x("cK"),b:x("p<hZ>"),u:x("p<e>"),t:x("q<hZ>"),y:x("a2<c,@>"),d:x("q<@>?"),A:x("a2<c,@>?"),l:x("a2<@,@>?"),w:x("c?"),v:x("~")}})();(function constants(){var x=a.makeConstList
D.awl=new A.Z(20,18,20,20)
D.aGi=new A.b0(C.fz,18,null,null,null,null)
D.YT=x([],y.b)
D.cmG=new A.A("Falar com o cliente",null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eq0","ark",()=>A.dY(new B.d6V(),null,!1,null,null,y.t))})()};
(a=>{a["b1v2iKYje4QJfzILiLp7tGbvI+E="]=a.current})($__dart_deferred_initializers__);