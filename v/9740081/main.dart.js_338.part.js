((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dEv(d,e){A.bC(C.u,new B.dd5(e,new B.dd6(),d),!1,d,!0,!0,C.q2,y.v)},
hW:function hW(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
d5D:function d5D(){},
d5B:function d5B(){},
d5C:function d5C(d){this.a=d},
d5z:function d5z(){},
d5A:function d5A(){},
dd6:function dd6(){},
dd5:function dd5(d,e,f){this.a=d
this.b=e
this.c=f},
dd4:function dd4(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[112],B)
D=c[402]
E=c[172]
B.hW.prototype={}
var z=a.updateTypes(["E<r<hW>>(al)","hW()"])
B.d5D.prototype={
$1(d){return this.aM5(d)},
aM5(d){var x=0,w=A.n(y.t),v,u,t,s,r,q,p
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:q=y.w
p=d.E(A.cH($.bc(),new B.d5B(),y.e,q),q)
if(p==null){v=D.YG
x=1
break}q=$.P().b
q===$&&A.b()
x=3
return A.d(q.P("bookings").aj(0,"*, proposals(title, description, payment_terms), events(partner_name_1, partner_name_2, venue, location, profile_photo_url, cover_photo_url), payments(status, amount), partner_profiles(business_name)").T("partner_id",p).cr(0,"event_date",!0),$async$$1)
case 3:u=f
q=A.a([],y.b)
for(t=J.bj(u,y.y),s=A.w(t),t=new A.ae(t,t.gA(t),s.i("ae<Y.E>")),s=s.i("Y.E");t.p();){r=t.d
q.push(new B.d5C(r==null?s.a(r):r).$0())}v=q
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.d5B.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
B.d5C.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="booking_number",j="event_date",i=this.a,h=J.a7(i),g=y.A,f=g.a(h.h(i,"events")),e=g.a(h.h(i,"proposals"))
g=f==null
x=A.y(g?l:J.i(f,"partner_name_1"))
if(x==null)x=""
w=A.y(g?l:J.i(f,"partner_name_2"))
if(w==null)w=""
v=y.d.a(h.h(i,"payments"))
if(v==null)v=C.al
u=J.bj(v,y.y)
A.a1(h.h(i,"id"))
if(h.h(i,k)==null)v=l
else{v=h.h(i,k)
t=y.l.a(h.h(i,"partner_profiles"))
t=t==null?l:J.i(t,"business_name")
v=E.d_J(v,J.cC(t==null?"":t),h.h(i,"reference"))}if(x.length===0)t="Cliente"
else t=w.length===0?x:x+" & "+w
s=A.y(g?l:J.i(f,"profile_photo_url"))
if(s==null)s=A.y(g?l:J.i(f,"cover_photo_url"))
r=h.h(i,j)==null?l:A.dm(A.a1(h.h(i,j)))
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
return new B.hW(v,t,s,r,g,p,o,n,q,m,new A.a3(u,new B.d5z(),A.w(u).i("a3<Y.E>")).bW(0,0,new B.d5A()),A.a1(h.h(i,"status")))},
$S:z+1}
B.d5z.prototype={
$1(d){return J.q(J.i(d,"status"),"paid")},
$S:40}
B.d5A.prototype={
$2(d,e){return d+A.du(J.i(e,"amount"))},
$S:174}
B.dd6.prototype={
$2(d,e){var x=null
return new A.I(C.eA,A.z(A.a([A.aB(A.f(d,x,x,x,x,C.H,x,x),x,110),A.T(A.f(e,x,x,x,x,C.d9,x,x),1)],y.u),C.A,C.h,C.i,0,x),x)},
$S:121}
B.dd5.prototype={
$1(d){var x,w=null,v=this.a,u=v.b,t=this.b
u=A.a([A.f(u==null?"Contrato":"Contrato "+u,w,w,w,w,C.ht,C.a6,w),C.aC,t.$2("Cliente",v.c),t.$2("Servi\xe7o",v.r)],y.u)
x=v.e
if(x!=null)u.push(t.$2("Data",A.SA(x)))
x=v.f
if((x==null?w:x.length!==0)===!0){x.toString
u.push(t.$2("Local",x))}u.push(t.$2("Valor",A.au(v.y,!0)))
u.push(t.$2("Sinal",A.au(v.z,!0)))
u.push(t.$2("Recebido",A.au(v.Q,!0)))
x=v.w
if((x==null?w:x.length!==0)===!0){x.toString
u.push(t.$2("Descri\xe7\xe3o",x))}v=v.x
if((v==null?w:v.length!==0)===!0){v.toString
u.push(t.$2("Condi\xe7\xf5es",v))}u.push(C.aC)
u.push(new A.aq(A.a8X(D.aG9,D.cms,new B.dd4(d,this.c),w),w))
return A.bM(!0,new A.I(D.awa,A.eb(A.x(u,C.C,C.h,C.i),C.y,w,w,w,w,C.aw),w),w,C.a4,!0)},
$S:32}
B.dd4.prototype={
$0(){A.ai(this.a,!1).bg()
A.ac(this.b).bS(0,"/partner-messages",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.hW,A.O)
w(A.bu,[B.d5D,B.d5B,B.d5z,B.dd5])
w(A.bN,[B.d5C,B.dd4])
w(A.cj,[B.d5A,B.dd6])})()
var y=(function rtii(){var x=A.B
return{e:x("cJ"),b:x("p<hW>"),u:x("p<e>"),t:x("r<hW>"),y:x("a2<c,@>"),d:x("r<@>?"),A:x("a2<c,@>?"),l:x("a2<@,@>?"),w:x("c?"),v:x("~")}})();(function constants(){var x=a.makeConstList
D.awa=new A.a_(20,18,20,20)
D.aG9=new A.b0(C.fw,18,null,null,null,null)
D.YG=x([],y.b)
D.cms=new A.A("Falar com o cliente",null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eo8","ar3",()=>A.dW(new B.d5D(),null,!1,null,null,y.t))})()};
(a=>{a["d5+Fb3Bt/i8U8284U7Mei4g53Os="]=a.current})($__dart_deferred_initializers__);