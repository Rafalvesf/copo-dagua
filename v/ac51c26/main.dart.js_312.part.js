((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dvT(d,e){A.bN(C.u,new B.d59(e,new B.d5a(),d),!1,d,!0,!0,C.pC,y.v)},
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
cZ9:function cZ9(){},
cZ7:function cZ7(){},
cZ8:function cZ8(d){this.a=d},
cZ5:function cZ5(){},
cZ6:function cZ6(){},
d5a:function d5a(){},
d59:function d59(d,e,f){this.a=d
this.b=e
this.c=f},
d58:function d58(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[105],B)
D=c[369]
E=c[159]
B.hS.prototype={}
var z=a.updateTypes(["F<t<hS>>(aq)","hS()"])
B.cZ9.prototype={
$1(d){return this.aK0(d)},
aK0(d){var x=0,w=A.n(y.t),v,u,t,s,r,q,p
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:q=y.w
p=d.F(A.cF($.b8(),new B.cZ7(),y.e,q),q)
if(p==null){v=D.XU
x=1
break}q=$.R().b
q===$&&A.b()
x=3
return A.d(q.S("bookings").al(0,"*, proposals(title, description, payment_terms), events(partner_name_1, partner_name_2, venue, location, profile_photo_url, cover_photo_url), payments(status, amount), partner_profiles(business_name)").U("partner_id",p).cP(0,"event_date",!0),$async$$1)
case 3:u=f
q=A.a([],y.b)
for(t=J.bh(u,y.y),s=A.v(t),t=new A.ac(t,t.gA(t),s.i("ac<X.E>")),s=s.i("X.E");t.q();){r=t.d
q.push(new B.cZ8(r==null?s.a(r):r).$0())}v=q
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cZ7.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
B.cZ8.prototype={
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
v=E.cTv(v,J.cz(t==null?"":t),h.h(i,"reference"))}if(x.length===0)t="Cliente"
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
m=A.aB(h.h(i,"total_amount"))
q=m==null?l:m
if(q==null)q=0
m=A.aB(h.h(i,"deposit_amount"))
if(m==null)m=l
if(m==null)m=0
return new B.hS(v,t,s,r,g,p,o,n,q,m,new A.a5(u,new B.cZ5(),A.v(u).i("a5<X.E>")).cd(0,0,new B.cZ6()),A.a1(h.h(i,"status")))},
$S:z+1}
B.cZ5.prototype={
$1(d){return J.o(J.i(d,"status"),"paid")},
$S:40}
B.cZ6.prototype={
$2(d,e){return d+A.dA(J.i(e,"amount"))},
$S:176}
B.d5a.prototype={
$2(d,e){var x=null
return new A.M(C.eD,A.G(A.a([A.az(A.f(d,x,x,x,x,C.K,x,x),x,110),A.V(A.f(e,x,x,x,x,C.d7,x,x),1)],y.u),C.F,C.h,C.i,0,x),x)},
$S:131}
B.d59.prototype={
$1(d){var x,w=null,v=this.a,u=v.b,t=this.b
u=A.a([A.f(u==null?"Contrato":"Contrato "+u,w,w,w,w,C.hc,C.a5,w),C.aE,t.$2("Cliente",v.c),t.$2("Servi\xe7o",v.r)],y.u)
x=v.e
if(x!=null)u.push(t.$2("Data",A.RO(x)))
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
u.push(new A.ap(A.a7Z(D.aER,D.ciY,new B.d58(d,this.c),w),w))
return A.bK(!0,new A.M(D.av1,A.e3(A.w(u,C.B,C.h,C.i),C.x,w,w,w,C.ax),w),w,C.a4,!0)},
$S:31}
B.d58.prototype={
$0(){A.ak(this.a,!1).bn()
A.ad(this.b).bR(0,"/partner-messages",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.hS,A.O)
w(A.bz,[B.cZ9,B.cZ7,B.cZ5,B.d59])
w(A.bQ,[B.cZ8,B.d58])
w(A.cs,[B.cZ6,B.d5a])})()
var y=(function rtii(){var x=A.B
return{e:x("cH"),b:x("r<hS>"),u:x("r<e>"),t:x("t<hS>"),y:x("a3<c,@>"),d:x("t<@>?"),A:x("a3<c,@>?"),l:x("a3<@,@>?"),w:x("c?"),v:x("~")}})();(function constants(){var x=a.makeConstList
D.av1=new A.a0(20,18,20,20)
D.aER=new A.b_(C.eG,18,null,null,null,null)
D.XU=x([],y.b)
D.ciY=new A.D("Falar com o cliente",null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ef7","apN",()=>A.es(new B.cZ9(),null,!1,null,null,y.t))})()};
(a=>{a["phi+fPI6ie6DSKA2uZ9FrWaau+8="]=a.current})($__dart_deferred_initializers__);