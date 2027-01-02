((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dG6(d,e){A.bA(C.u,new B.der(e,new B.des(),d),!1,d,!0,!0,C.q1,y.v)},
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
d6N:function d6N(){},
d6L:function d6L(){},
d6M:function d6M(d){this.a=d},
d6J:function d6J(){},
d6K:function d6K(){},
des:function des(){},
der:function der(d,e,f){this.a=d
this.b=e
this.c=f},
deq:function deq(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[115],B)
D=c[406]
E=c[175]
B.hZ.prototype={}
var z=a.updateTypes(["E<q<hZ>>(al)","hZ()"])
B.d6N.prototype={
$1(d){return this.aMq(d)},
aMq(d){var x=0,w=A.n(y.t),v,u,t,s,r,q,p
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:q=y.w
p=d.E(A.cF($.bb(),new B.d6L(),y.e,q),q)
if(p==null){v=D.YP
x=1
break}q=$.O().b
q===$&&A.b()
x=3
return A.d(q.R("bookings").ak(0,"*, proposals(title, description, payment_terms), events(partner_name_1, partner_name_2, venue, location, profile_photo_url, cover_photo_url), payments(status, amount), partner_profiles(business_name)").T("partner_id",p).cr(0,"event_date",!0),$async$$1)
case 3:u=f
q=A.a([],y.b)
for(t=J.bc(u,y.y),s=A.w(t),t=new A.ad(t,t.gA(t),s.i("ad<Y.E>")),s=s.i("Y.E");t.p();){r=t.d
q.push(new B.d6M(r==null?s.a(r):r).$0())}v=q
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.d6L.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
B.d6M.prototype={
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
v=E.d0P(v,J.cB(t==null?"":t),h.h(i,"reference"))}if(x.length===0)t="Cliente"
else t=w.length===0?x:x+" & "+w
s=A.y(g?l:J.i(f,"profile_photo_url"))
if(s==null)s=A.y(g?l:J.i(f,"cover_photo_url"))
r=h.h(i,j)==null?l:A.dr(A.a1(h.h(i,j)))
q=A.y(g?l:J.i(f,"venue"))
if((q==null?l:q.length!==0)===!0){f.toString
g=A.a1(J.i(f,"venue"))}else{q=A.y(g?l:J.i(f,"location"))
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
return new B.hZ(v,t,s,r,g,p,o,n,q,m,new A.a3(u,new B.d6J(),A.w(u).i("a3<Y.E>")).bW(0,0,new B.d6K()),A.a1(h.h(i,"status")))},
$S:z+1}
B.d6J.prototype={
$1(d){return J.r(J.i(d,"status"),"paid")},
$S:39}
B.d6K.prototype={
$2(d,e){return d+A.dy(J.i(e,"amount"))},
$S:206}
B.des.prototype={
$2(d,e){var x=null
return new A.I(C.eG,A.z(A.a([A.aA(A.f(d,x,x,x,x,x,C.G,x,x),x,110),A.T(A.f(e,x,x,x,x,x,C.d3,x,x),1)],y.u),C.A,x,C.h,C.i,0,x),x)},
$S:121}
B.der.prototype={
$1(d){var x,w=null,v=this.a,u=v.b,t=this.b
u=A.a([A.f(u==null?"Contrato":"Contrato "+u,w,w,w,w,w,C.hx,C.a4,w),C.aB,t.$2("Cliente",v.c),t.$2("Servi\xe7o",v.r)],y.u)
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
u.push(new A.aq(A.a92(D.aGd,D.cmz,new B.deq(d,this.c),w),w))
return A.bN(!0,new A.I(D.awf,A.e8(A.x(u,C.B,w,C.h,C.i),C.y,w,w,w,w,C.aw),w),w,C.a5,!0)},
$S:27}
B.deq.prototype={
$0(){A.ah(this.a,!1).bd()
A.ac(this.b).bO(0,"/partner-messages",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.hZ,A.P)
w(A.bs,[B.d6N,B.d6L,B.d6J,B.der])
w(A.bO,[B.d6M,B.deq])
w(A.ck,[B.d6K,B.des])})()
var y=(function rtii(){var x=A.B
return{e:x("cK"),b:x("p<hZ>"),u:x("p<e>"),t:x("q<hZ>"),y:x("a2<c,@>"),d:x("q<@>?"),A:x("a2<c,@>?"),l:x("a2<@,@>?"),w:x("c?"),v:x("~")}})();(function constants(){var x=a.makeConstList
D.awf=new A.Z(20,18,20,20)
D.aGd=new A.b0(C.fy,18,null,null,null,null)
D.YP=x([],y.b)
D.cmz=new A.A("Falar com o cliente",null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"epS","arg",()=>A.dY(new B.d6N(),null,!1,null,null,y.t))})()};
(a=>{a["R1DPj9t+90YOdikRIeflTRIwr4c="]=a.current})($__dart_deferred_initializers__);