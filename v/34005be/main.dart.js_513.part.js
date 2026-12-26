((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,D,B={rR:function rR(d,e,f,g,h,i){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i},cJb:function cJb(){}},C
J=c[1]
A=c[0]
D=c[2]
B=a.updateHolder(c[113],B)
C=c[209]
B.rR.prototype={
gPD(){switch(this.c){case"awaiting_deposit":var x="A aguardar sinal"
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
var z=a.updateTypes(["D<t<rR>>(at,c)"])
B.cJb.prototype={
$2(d,e){return this.aFk(d,e)},
aFk(a4,a5){var x=0,w=A.n(y.n),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3
var $async$$2=A.j(function(a6,a7){if(a6===1){t.push(a7)
x=u}for(;;)switch(x){case 0:u=4
l=$.Q().b
l===$&&A.b()
x=7
return A.d(l.S("bookings").aj(0,"status, total_amount, partner_profiles(id, business_name, cover_photo_url, partner_profile_categories(partner_categories(slug)))").W("wedding_id",a5).dt("status",C.bwf),$async$$2)
case 7:s=a7
r=A.a([],y.d)
for(l=y.i,k=J.bc(s,l),j=A.u(k),k=new A.af(k,k.gA(k),j.i("af<U.E>")),i=y.k,h=y.g,j=j.i("U.E");k.q();){g=k.d
q=g==null?j.a(g):g
p=i.a(J.i(q,"partner_profiles"))
g=p
g=A.x(g==null?null:J.i(g,"business_name"))
o=g==null?null:D.f.B(g)
if(o==null||o.length===0)continue
g=p
f=h.a(g==null?null:J.i(g,"partner_profile_categories"))
n=f==null?D.ai:f
m=J.dB(n)?null:i.a(J.i(l.a(J.fH(n)),"partner_categories"))
g=m
g=A.x(g==null?null:J.i(g,"slug"))
if(g==null)g="other"
e=A.x(J.i(q,"status"))
if(e==null)e=""
d=A.aC(J.i(q,"total_amount"))
if(d==null)d=null
if(d==null)d=0
a0=p
a0=A.x(a0==null?null:J.i(a0,"cover_photo_url"))
a1=p
J.bf(r,new B.rR(g,o,e,d,a0,A.x(a1==null?null:J.i(a1,"id"))))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
a3=t.pop()
v=C.Fw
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
x(B.rR,A.N)
x(B.cJb,A.cC)})()
var y={d:A.B("r<rR>"),n:A.B("t<rR>"),i:A.B("a4<c,@>"),g:A.B("t<@>?"),k:A.B("a4<c,@>?")};(function constants(){var x=a.makeConstList
C.bwf=x(["awaiting_deposit","confirmed","payment_overdue","disputed","completed"],A.B("r<c>"))
C.Fw=x([],y.d)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_w","aWZ",()=>D.bz.$2$1(new B.cJb(),y.n,A.B("c")))})()};
(a=>{a["R+60PmoF54PC4/Wg2zEzf7R4DGo="]=a.current})($__dart_deferred_initializers__);