((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dpn(d,e){A.bM(C.u,new B.d_j(e,new B.d_k(),d),!1,d,!0,!0,C.pe,y.v)},
hN:function hN(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
cTn:function cTn(){},
cTl:function cTl(){},
cTm:function cTm(d){this.a=d},
cTj:function cTj(){},
cTk:function cTk(){},
d_k:function d_k(){},
d_j:function d_j(d,e,f){this.a=d
this.b=e
this.c=f},
d_i:function d_i(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[103],B)
D=c[355]
E=c[154]
B.hN.prototype={}
var z=a.updateTypes(["E<t<hN>>(aq)","hN()"])
B.cTn.prototype={
$1(d){return this.aHS(d)},
aHS(d){var x=0,w=A.n(y.t),v,u,t,s,r,q,p
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:q=y.w
p=d.F(A.cI($.ba(),new B.cTl(),y.e,q),q)
if(p==null){v=D.X0
x=1
break}q=$.Q().b
q===$&&A.b()
x=3
return A.d(q.S("bookings").ak(0,"*, proposals(title, description, payment_terms), events(partner_name_1, partner_name_2, venue, location, profile_photo_url, cover_photo_url), payments(status, amount), partner_profiles(business_name)").U("partner_id",p).cJ(0,"event_date",!0),$async$$1)
case 3:u=f
q=A.a([],y.b)
for(t=J.bg(u,y.y),s=A.v(t),t=new A.ac(t,t.gA(t),s.i("ac<X.E>")),s=s.i("X.E");t.q();){r=t.d
q.push(new B.cTm(r==null?s.a(r):r).$0())}v=q
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cTl.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
B.cTm.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="booking_number",j="event_date",i=this.a,h=J.a7(i),g=y.A,f=g.a(h.h(i,"events")),e=g.a(h.h(i,"proposals"))
g=f==null
x=A.y(g?l:J.i(f,"partner_name_1"))
if(x==null)x=""
w=A.y(g?l:J.i(f,"partner_name_2"))
if(w==null)w=""
v=y.d.a(h.h(i,"payments"))
if(v==null)v=C.aj
u=J.bg(v,y.y)
A.a_(h.h(i,"id"))
if(h.h(i,k)==null)v=l
else{v=h.h(i,k)
t=y.l.a(h.h(i,"partner_profiles"))
t=t==null?l:J.i(t,"business_name")
v=E.cNO(v,J.cL(t==null?"":t),h.h(i,"reference"))}if(x.length===0)t="Cliente"
else t=w.length===0?x:x+" & "+w
s=A.y(g?l:J.i(f,"profile_photo_url"))
if(s==null)s=A.y(g?l:J.i(f,"cover_photo_url"))
r=h.h(i,j)==null?l:A.de(A.a_(h.h(i,j)))
q=A.y(g?l:J.i(f,"venue"))
if((q==null?l:q.length!==0)===!0){f.toString
g=A.a_(J.i(f,"venue"))}else{q=A.y(g?l:J.i(f,"location"))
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
return new B.hN(v,t,s,r,g,p,o,n,q,m,new A.a6(u,new B.cTj(),A.v(u).i("a6<X.E>")).cf(0,0,new B.cTk()),A.a_(h.h(i,"status")))},
$S:z+1}
B.cTj.prototype={
$1(d){return J.o(J.i(d,"status"),"paid")},
$S:40}
B.cTk.prototype={
$2(d,e){return d+A.dv(J.i(e,"amount"))},
$S:179}
B.d_k.prototype={
$2(d,e){var x=null
return new A.N(C.ex,A.F(A.a([A.aC(A.f(d,x,x,x,x,C.J,x,x),x,110),A.V(A.f(e,x,x,x,x,C.dn,x,x),1)],y.u),C.G,C.h,C.j,0,x),x)},
$S:120}
B.d_j.prototype={
$1(d){var x,w=null,v=this.a,u=v.b,t=this.b
u=A.a([A.f(u==null?"Contrato":"Contrato "+u,w,w,w,w,C.h7,C.a4,w),C.aE,t.$2("Cliente",v.c),t.$2("Servi\xe7o",v.r)],y.u)
x=v.e
if(x!=null)u.push(t.$2("Data",A.QX(x)))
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
u.push(new A.ap(A.a6K(D.aDL,D.cho,new B.d_i(d,this.c),w),w))
return A.bJ(!0,new A.N(D.atX,A.e3(A.w(u,C.C,C.h,C.j),C.x,w,w,w,C.aw),w),w,C.a3,!0)},
$S:29}
B.d_i.prototype={
$0(){A.al(this.a,!1).bo()
A.af(this.b).bQ(0,"/partner-messages",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.hN,A.O)
w(A.bz,[B.cTn,B.cTl,B.cTj,B.d_j])
w(A.bQ,[B.cTm,B.d_i])
w(A.cy,[B.cTk,B.d_k])})()
var y=(function rtii(){var x=A.D
return{e:x("cE"),b:x("r<hN>"),u:x("r<e>"),t:x("t<hN>"),y:x("a4<c,@>"),d:x("t<@>?"),A:x("a4<c,@>?"),l:x("a4<@,@>?"),w:x("c?"),v:x("~")}})();(function constants(){var x=a.makeConstList
D.atX=new A.Z(20,18,20,20)
D.aDL=new A.aY(C.eA,18,null,null,null,null)
D.X0=x([],y.b)
D.cho=new A.C("Falar com o cliente",null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e7Q","ao3",()=>A.eo(new B.cTn(),null,!1,null,null,y.t))})()};
(a=>{a["A7pltxv5CcwFuIm+fl63eK7mumI="]=a.current})($__dart_deferred_initializers__);