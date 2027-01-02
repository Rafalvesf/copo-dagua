((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dq0(d,e){A.bM(C.u,new B.d_U(e,new B.d_V(),d),!1,d,!0,!0,C.ph,y.v)},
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
cTX:function cTX(){},
cTV:function cTV(){},
cTW:function cTW(d){this.a=d},
cTT:function cTT(){},
cTU:function cTU(){},
d_V:function d_V(){},
d_U:function d_U(d,e,f){this.a=d
this.b=e
this.c=f},
d_T:function d_T(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[103],B)
D=c[357]
E=c[154]
B.hO.prototype={}
var z=a.updateTypes(["E<t<hO>>(aq)","hO()"])
B.cTX.prototype={
$1(d){return this.aHZ(d)},
aHZ(d){var x=0,w=A.n(y.t),v,u,t,s,r,q,p
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:q=y.w
p=d.F(A.cD($.b9(),new B.cTV(),y.e,q),q)
if(p==null){v=D.Xd
x=1
break}q=$.Q().b
q===$&&A.b()
x=3
return A.d(q.S("bookings").ak(0,"*, proposals(title, description, payment_terms), events(partner_name_1, partner_name_2, venue, location, profile_photo_url, cover_photo_url), payments(status, amount), partner_profiles(business_name)").U("partner_id",p).cJ(0,"event_date",!0),$async$$1)
case 3:u=f
q=A.a([],y.b)
for(t=J.bg(u,y.y),s=A.v(t),t=new A.ac(t,t.gA(t),s.i("ac<X.E>")),s=s.i("X.E");t.q();){r=t.d
q.push(new B.cTW(r==null?s.a(r):r).$0())}v=q
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.cTV.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
B.cTW.prototype={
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
v=E.cOn(v,J.cL(t==null?"":t),h.h(i,"reference"))}if(x.length===0)t="Cliente"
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
m=A.aB(h.h(i,"total_amount"))
q=m==null?l:m
if(q==null)q=0
m=A.aB(h.h(i,"deposit_amount"))
if(m==null)m=l
if(m==null)m=0
return new B.hO(v,t,s,r,g,p,o,n,q,m,new A.a6(u,new B.cTT(),A.v(u).i("a6<X.E>")).cf(0,0,new B.cTU()),A.a_(h.h(i,"status")))},
$S:z+1}
B.cTT.prototype={
$1(d){return J.o(J.i(d,"status"),"paid")},
$S:41}
B.cTU.prototype={
$2(d,e){return d+A.dv(J.i(e,"amount"))},
$S:171}
B.d_V.prototype={
$2(d,e){var x=null
return new A.M(C.ey,A.F(A.a([A.az(A.f(d,x,x,x,x,C.J,x,x),x,110),A.U(A.f(e,x,x,x,x,C.dc,x,x),1)],y.u),C.H,C.h,C.j,0,x),x)},
$S:129}
B.d_U.prototype={
$1(d){var x,w=null,v=this.a,u=v.b,t=this.b
u=A.a([A.f(u==null?"Contrato":"Contrato "+u,w,w,w,w,C.h7,C.a4,w),C.aE,t.$2("Cliente",v.c),t.$2("Servi\xe7o",v.r)],y.u)
x=v.e
if(x!=null)u.push(t.$2("Data",A.R_(x)))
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
u.push(new A.ap(A.a6O(D.aEe,D.chX,new B.d_T(d,this.c),w),w))
return A.bJ(!0,new A.M(D.aup,A.e_(A.w(u,C.B,C.h,C.j),C.x,w,w,w,C.aw),w),w,C.a3,!0)},
$S:29}
B.d_T.prototype={
$0(){A.ak(this.a,!1).bo()
A.af(this.b).bQ(0,"/partner-messages",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.hO,A.P)
w(A.bz,[B.cTX,B.cTV,B.cTT,B.d_U])
w(A.bQ,[B.cTW,B.d_T])
w(A.cx,[B.cTU,B.d_V])})()
var y=(function rtii(){var x=A.D
return{e:x("cF"),b:x("r<hO>"),u:x("r<e>"),t:x("t<hO>"),y:x("a4<c,@>"),d:x("t<@>?"),A:x("a4<c,@>?"),l:x("a4<@,@>?"),w:x("c?"),v:x("~")}})();(function constants(){var x=a.makeConstList
D.aup=new A.Z(20,18,20,20)
D.aEe=new A.aY(C.eB,18,null,null,null,null)
D.Xd=x([],y.b)
D.chX=new A.C("Falar com o cliente",null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e8u","aoc",()=>A.eo(new B.cTX(),null,!1,null,null,y.t))})()};
(a=>{a["YprNxkavBRtevXl/pRCRQF0CEOw="]=a.current})($__dart_deferred_initializers__);