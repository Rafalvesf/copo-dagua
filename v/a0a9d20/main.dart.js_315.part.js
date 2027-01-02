((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dwc(d,e){A.bN(C.u,new B.d5u(e,new B.d5v(),d),!1,d,!0,!0,C.pF,y.v)},
hS:function hS(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
cZs:function cZs(){},
cZq:function cZq(){},
cZr:function cZr(d){this.a=d},
cZo:function cZo(){},
cZp:function cZp(){},
d5v:function d5v(){},
d5u:function d5u(d,e,f){this.a=d
this.b=e
this.c=f},
d5t:function d5t(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[106],B)
D=c[373]
E=c[161]
B.hS.prototype={}
var z=a.updateTypes(["G<t<hS>>(aq)","hS()"])
B.cZs.prototype={
$1(d){return this.aK2(d)},
aK2(d){var x=0,w=A.n(y.t),v,u,t,s,r,q,p
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:q=y.w
p=d.F(A.cF($.b9(),new B.cZq(),y.e,q),q)
if(p==null){v=D.Y2
x=1
break}q=$.R().b
q===$&&A.b()
x=3
return A.d(q.S("bookings").am(0,"*, proposals(title, description, payment_terms), events(partner_name_1, partner_name_2, venue, location, profile_photo_url, cover_photo_url), payments(status, amount), partner_profiles(business_name)").U("partner_id",p).cL(0,"event_date",!0),$async$$1)
case 3:u=f
q=A.a([],y.b)
for(t=J.bh(u,y.y),s=A.v(t),t=new A.ac(t,t.gA(t),s.i("ac<X.E>")),s=s.i("X.E");t.q();){r=t.d
q.push(new B.cZr(r==null?s.a(r):r).$0())}v=q
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cZq.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
B.cZr.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="booking_number",j="event_date",i=this.a,h=J.a7(i),g=y.A,f=g.a(h.h(i,"events")),e=g.a(h.h(i,"proposals"))
g=f==null
x=A.y(g?l:J.i(f,"partner_name_1"))
if(x==null)x=""
w=A.y(g?l:J.i(f,"partner_name_2"))
if(w==null)w=""
v=y.d.a(h.h(i,"payments"))
if(v==null)v=C.aj
u=J.bh(v,y.y)
A.a1(h.h(i,"id"))
if(h.h(i,k)==null)v=l
else{v=h.h(i,k)
t=y.l.a(h.h(i,"partner_profiles"))
t=t==null?l:J.i(t,"business_name")
v=E.cTN(v,J.cA(t==null?"":t),h.h(i,"reference"))}if(x.length===0)t="Cliente"
else t=w.length===0?x:x+" & "+w
s=A.y(g?l:J.i(f,"profile_photo_url"))
if(s==null)s=A.y(g?l:J.i(f,"cover_photo_url"))
r=h.h(i,j)==null?l:A.dg(A.a1(h.h(i,j)))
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
return new B.hS(v,t,s,r,g,p,o,n,q,m,new A.a4(u,new B.cZo(),A.v(u).i("a4<X.E>")).cd(0,0,new B.cZp()),A.a1(h.h(i,"status")))},
$S:z+1}
B.cZo.prototype={
$1(d){return J.p(J.i(d,"status"),"paid")},
$S:40}
B.cZp.prototype={
$2(d,e){return d+A.dA(J.i(e,"amount"))},
$S:188}
B.d5v.prototype={
$2(d,e){var x=null
return new A.M(C.eD,A.E(A.a([A.aA(A.f(d,x,x,x,x,C.J,x,x),x,110),A.U(A.f(e,x,x,x,x,C.d9,x,x),1)],y.u),C.F,C.h,C.i,0,x),x)},
$S:132}
B.d5u.prototype={
$1(d){var x,w=null,v=this.a,u=v.b,t=this.b
u=A.a([A.f(u==null?"Contrato":"Contrato "+u,w,w,w,w,C.he,C.a5,w),C.aE,t.$2("Cliente",v.c),t.$2("Servi\xe7o",v.r)],y.u)
x=v.e
if(x!=null)u.push(t.$2("Data",A.RR(x)))
x=v.f
if((x==null?w:x.length!==0)===!0){x.toString
u.push(t.$2("Local",x))}u.push(t.$2("Valor",A.aD(v.y,!0)))
u.push(t.$2("Sinal",A.aD(v.z,!0)))
u.push(t.$2("Recebido",A.aD(v.Q,!0)))
x=v.w
if((x==null?w:x.length!==0)===!0){x.toString
u.push(t.$2("Descri\xe7\xe3o",x))}v=v.x
if((v==null?w:v.length!==0)===!0){v.toString
u.push(t.$2("Condi\xe7\xf5es",v))}u.push(C.aE)
u.push(new A.ap(A.a8_(D.aEX,D.cja,new B.d5t(d,this.c),w),w))
return A.bL(!0,new A.M(D.av6,A.e7(A.x(u,C.B,C.h,C.i),C.x,w,w,w,C.ay),w),w,C.a4,!0)},
$S:31}
B.d5t.prototype={
$0(){A.ak(this.a,!1).bl()
A.ad(this.b).bR(0,"/partner-messages",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.hS,A.O)
w(A.by,[B.cZs,B.cZq,B.cZo,B.d5u])
w(A.bP,[B.cZr,B.d5t])
w(A.cr,[B.cZp,B.d5v])})()
var y=(function rtii(){var x=A.A
return{e:x("cH"),b:x("r<hS>"),u:x("r<e>"),t:x("t<hS>"),y:x("a3<c,@>"),d:x("t<@>?"),A:x("a3<c,@>?"),l:x("a3<@,@>?"),w:x("c?"),v:x("~")}})();(function constants(){var x=a.makeConstList
D.av6=new A.a_(20,18,20,20)
D.aEX=new A.aZ(C.ff,18,null,null,null,null)
D.Y2=x([],y.b)
D.cja=new A.C("Falar com o cliente",null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eft","apM",()=>A.es(new B.cZs(),null,!1,null,null,y.t))})()};
(a=>{a["6r5W/97cuS7vZHi8Oxzt5gS8aNg="]=a.current})($__dart_deferred_initializers__);