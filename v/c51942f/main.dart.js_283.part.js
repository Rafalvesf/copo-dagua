((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={rh:function rh(d,e,f,g,h,i,j,k,l,m){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m},d1q:function d1q(){},d1p:function d1p(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[83],B)
D=c[225]
B.rh.prototype={}
var z=a.updateTypes(["E<r<rh>>(al)","rh()"])
B.d1q.prototype={
$1(d){return this.aKQ(d)},
aKQ(d){var x=0,w=A.n(y.b),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=$.Q().b
l===$&&A.b()
o=l.gbj().e.a
o=o==null?null:o.r
s=o==null?null:o.a
if(s==null){v=D.yA
x=1
break}u=4
x=7
return A.d(l.R("event_tickets").ak(0,"id, quantity, amount, status, paid_at, wedding_id, events(partner_name_1, partner_name_2, event_type, wedding_date, ceremony_time, venue, location, cover_photo_url)").T("buyer_id",s).dH("status",["paid","refunded"]).cq(0,"created_at",!1),$async$$1)
case 7:r=f
q=A.a([],y.f)
for(l=J.bi(r,y.i),o=A.w(l),l=new A.ae(l,l.gA(l),o.i("ae<X.E>")),o=o.i("X.E");l.q();){n=l.d
p=n==null?o.a(n):n
J.b6(q,new B.d1p(p).$0())}v=q
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=D.yA
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$$1,w)},
$S:z+0}
B.d1p.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=J.a7(l),j=y.l,i=j.b(k.h(l,"events"))?j.a(k.h(l,"events")):C.jA,h=A.a([],y.h)
for(j=["partner_name_1","partner_name_2"],u=j.length,t=0;t<u;++t){x=j[t]
s=A.y(J.i(i,x))
s=s==null?m:C.f.B(s).length!==0
if(s===!0)J.b6(h,C.f.B(A.a0(J.i(i,x))))}w=J.m6(h," & ")
h=A.y(J.i(i,"venue"))
v=h==null?m:C.f.B(h)
A.o(k.h(l,"id"))
h=A.o(k.h(l,"wedding_id"))
if(J.aT(w)!==0)j=w
else{j=J.i(i,"event_type")
j=A.o(j==null?"Evento":j)}u=J.i(i,"wedding_date")
u=A.cw(A.o(u==null?"":u))
s=A.y(J.i(i,"ceremony_time"))
r=v!=null&&v.length!==0?v:A.y(J.i(i,"location"))
q=A.y(J.i(i,"cover_photo_url"))
p=A.az(k.h(l,"quantity"))
p=p==null?m:C.j.H(p)
if(p==null)p=1
o=A.az(k.h(l,"amount"))
if(o==null)o=m
if(o==null)o=0
n=A.o(k.h(l,"status"))
l=k.h(l,"paid_at")
l=A.cw(A.o(l==null?"":l))
return new B.rh(h,j,u,s,r,q,p,o,n,l==null?m:l.ci())},
$S:z+1};(function inheritance(){var x=a.inherit
x(B.rh,A.O)
x(B.d1q,A.bt)
x(B.d1p,A.bN)})()
var y={f:A.A("q<rh>"),h:A.A("q<c>"),b:A.A("r<rh>"),i:A.A("a2<c,@>"),l:A.A("a2<@,@>")};(function constants(){var x=a.makeConstList
D.yA=x([],y.f)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ekN","dlm",()=>C.bl.$1$1(new B.d1q(),y.b))})()};
(a=>{a["Ct4H658xVHC7Vd2GRVKs6mjcVlk="]=a.current})($__dart_deferred_initializers__);