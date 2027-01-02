((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
dBY(d,e){A.bH(C.u,new B.daG(e,new B.daH(),d),!1,d,!0,!0,C.pW,y.v)},
hV:function hV(d,e,f,g,h,i,j,k,l,m,n,o){var _=this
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
d3h:function d3h(){},
d3f:function d3f(){},
d3g:function d3g(d){this.a=d},
d3d:function d3d(){},
d3e:function d3e(){},
daH:function daH(){},
daG:function daG(d,e,f){this.a=d
this.b=e
this.c=f},
daF:function daF(d,e){this.a=d
this.b=e}},D,E
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[111],B)
D=c[395]
E=c[170]
B.hV.prototype={}
var z=a.updateTypes(["E<r<hV>>(al)","hV()"])
B.d3h.prototype={
$1(d){return this.aLp(d)},
aLp(d){var x=0,w=A.n(y.t),v,u,t,s,r,q,p
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:q=y.w
p=d.E(A.cG($.bb(),new B.d3f(),y.e,q),q)
if(p==null){v=D.Ys
x=1
break}q=$.Q().b
q===$&&A.b()
x=3
return A.d(q.R("bookings").ak(0,"*, proposals(title, description, payment_terms), events(partner_name_1, partner_name_2, venue, location, profile_photo_url, cover_photo_url), payments(status, amount), partner_profiles(business_name)").T("partner_id",p).cq(0,"event_date",!0),$async$$1)
case 3:u=f
q=A.a([],y.b)
for(t=J.bi(u,y.y),s=A.w(t),t=new A.ae(t,t.gA(t),s.i("ae<X.E>")),s=s.i("X.E");t.q();){r=t.d
q.push(new B.d3g(r==null?s.a(r):r).$0())}v=q
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:z+0}
B.d3f.prototype={
$1(d){var x=d.b
return x==null?null:x.a},
$S:16}
B.d3g.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m,l=null,k="booking_number",j="event_date",i=this.a,h=J.a7(i),g=y.A,f=g.a(h.h(i,"events")),e=g.a(h.h(i,"proposals"))
g=f==null
x=A.y(g?l:J.i(f,"partner_name_1"))
if(x==null)x=""
w=A.y(g?l:J.i(f,"partner_name_2"))
if(w==null)w=""
v=y.d.a(h.h(i,"payments"))
if(v==null)v=C.ak
u=J.bi(v,y.y)
A.a0(h.h(i,"id"))
if(h.h(i,k)==null)v=l
else{v=h.h(i,k)
t=y.l.a(h.h(i,"partner_profiles"))
t=t==null?l:J.i(t,"business_name")
v=E.cYq(v,J.cB(t==null?"":t),h.h(i,"reference"))}if(x.length===0)t="Cliente"
else t=w.length===0?x:x+" & "+w
s=A.y(g?l:J.i(f,"profile_photo_url"))
if(s==null)s=A.y(g?l:J.i(f,"cover_photo_url"))
r=h.h(i,j)==null?l:A.dl(A.a0(h.h(i,j)))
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
return new B.hV(v,t,s,r,g,p,o,n,q,m,new A.a3(u,new B.d3d(),A.w(u).i("a3<X.E>")).c9(0,0,new B.d3e()),A.a0(h.h(i,"status")))},
$S:z+1}
B.d3d.prototype={
$1(d){return J.p(J.i(d,"status"),"paid")},
$S:41}
B.d3e.prototype={
$2(d,e){return d+A.dt(J.i(e,"amount"))},
$S:177}
B.daH.prototype={
$2(d,e){var x=null
return new A.M(C.ew,A.B(A.a([A.aB(A.f(d,x,x,x,x,C.J,x,x),x,110),A.U(A.f(e,x,x,x,x,C.di,x,x),1)],y.u),C.A,C.h,C.i,0,x),x)},
$S:124}
B.daG.prototype={
$1(d){var x,w=null,v=this.a,u=v.b,t=this.b
u=A.a([A.f(u==null?"Contrato":"Contrato "+u,w,w,w,w,C.hn,C.a6,w),C.aB,t.$2("Cliente",v.c),t.$2("Servi\xe7o",v.r)],y.u)
x=v.e
if(x!=null)u.push(t.$2("Data",A.Sp(x)))
x=v.f
if((x==null?w:x.length!==0)===!0){x.toString
u.push(t.$2("Local",x))}u.push(t.$2("Valor",A.ay(v.y,!0)))
u.push(t.$2("Sinal",A.ay(v.z,!0)))
u.push(t.$2("Recebido",A.ay(v.Q,!0)))
x=v.w
if((x==null?w:x.length!==0)===!0){x.toString
u.push(t.$2("Descri\xe7\xe3o",x))}v=v.x
if((v==null?w:v.length!==0)===!0){v.toString
u.push(t.$2("Condi\xe7\xf5es",v))}u.push(C.aB)
u.push(new A.aq(A.a8M(D.aFJ,D.cln,new B.daF(d,this.c),w),w))
return A.bM(!0,new A.M(D.avM,A.e8(A.x(u,C.C,C.h,C.i),C.x,w,w,w,w,C.au),w),w,C.a3,!0)},
$S:32}
B.daF.prototype={
$0(){A.ai(this.a,!1).bk()
A.ac(this.b).bR(0,"/partner-messages",null)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.hV,A.O)
w(A.bt,[B.d3h,B.d3f,B.d3d,B.daG])
w(A.bN,[B.d3g,B.daF])
w(A.cj,[B.d3e,B.daH])})()
var y=(function rtii(){var x=A.A
return{e:x("cJ"),b:x("q<hV>"),u:x("q<e>"),t:x("r<hV>"),y:x("a2<c,@>"),d:x("r<@>?"),A:x("a2<c,@>?"),l:x("a2<@,@>?"),w:x("c?"),v:x("~")}})();(function constants(){var x=a.makeConstList
D.avM=new A.a1(20,18,20,20)
D.aFJ=new A.b_(C.fl,18,null,null,null,null)
D.Ys=x([],y.b)
D.cln=new A.C("Falar com o cliente",null,null,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"elw","aqH",()=>A.e_(new B.d3h(),null,!1,null,null,y.t))})()};
(a=>{a["2V0fgd3Qvjd8ph1h08CoyLO0EZY="]=a.current})($__dart_deferred_initializers__);