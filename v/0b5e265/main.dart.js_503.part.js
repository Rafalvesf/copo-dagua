((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={rO:function rO(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},cIC:function cIC(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[115],B)
C=c[213]
B.rO.prototype={
gPI(){switch(this.c){case"awaiting_deposit":var x="A aguardar sinal"
break
case"confirmed":x="Confirmado"
break
case"payment_overdue":x="Pagamento em atraso"
break
case"disputed":x="Em disputa"
break
case"completed":x="Conclu\xeddo"
break
default:x="Contratado"
break}return x},
gao(d){return this.b}}
var z=a.updateTypes(["D<t<rO>>(ar,c)"])
B.cIC.prototype={
$2(d,e){return this.aFk(d,e)},
aFk(a4,a5){var x=0,w=A.n(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$$2=A.j(function(a6,a7){if(a6===1){t.push(a7)
x=u}for(;;)switch(x){case 0:u=4
l=$.O().b
l===$&&A.b()
x=7
return A.d(l.R("bookings").aj(0,"status, total_amount, partner_profiles(id, business_name, cover_photo_url, partner_profile_categories(partner_categories(slug)))").V("wedding_id",a5).dw("status",C.bwR),$async$$2)
case 7:s=a7
r=A.a([],y.d)
for(l=y.i,k=J.bd(s,l),j=A.u(k),k=new A.af(k,k.gA(k),j.i("af<U.E>")),i=y.k,h=y.g,j=j.i("U.E");k.q();){g=k.d
q=g==null?j.a(g):g
p=i.a(J.i(q,"partner_profiles"))
g=p
g=A.w(g==null?null:J.i(g,"business_name"))
o=g==null?null:D.f.B(g)
if(o==null||o.length===0)continue
g=p
f=h.a(g==null?null:J.i(g,"partner_profile_categories"))
n=f==null?D.ai:f
m=J.dG(n)?null:i.a(J.i(l.a(J.fJ(n)),"partner_categories"))
g=m
g=A.w(g==null?null:J.i(g,"slug"))
if(g==null)g="other"
e=A.w(J.i(q,"status"))
if(e==null)e=""
d=A.aC(J.i(q,"total_amount"))
if(d==null)d=null
if(d==null)d=0
a0=p
a0=A.w(a0==null?null:J.i(a0,"cover_photo_url"))
a1=p
J.bg(r,new B.rO(g,o,e,d,a0,A.w(a1==null?null:J.i(a1,"id"))))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a3=t.pop()
v=C.FA
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$2,w)},
$S:z+0};(function inheritance(){var x=a.inherit
x(B.rO,A.N)
x(B.cIC,A.cJ)})()
var y={d:A.C("r<rO>"),n:A.C("t<rO>"),i:A.C("a4<c,@>"),g:A.C("t<@>?"),k:A.C("a4<c,@>?")};(function constants(){var x=a.makeConstList
C.bwR=x(["awaiting_deposit","confirmed","payment_overdue","disputed","completed"],A.C("r<c>"))
C.FA=x([],y.d)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dZR","aX8",()=>D.bD.$2$1(new B.cIC(),y.n,A.C("c")))})()};
(a=>{a["vn1JBWNEw33mIiYFb7t+YXO+8Hc="]=a.current})($__dart_deferred_initializers__);