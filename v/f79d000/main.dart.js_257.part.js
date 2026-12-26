((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={qA:function qA(d,e,f,g,h,i,j,k,l,m){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m},cRM:function cRM(){},cRL:function cRL(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[75],B)
D=c[197]
B.qA.prototype={}
var z=a.updateTypes(["E<t<qA>>(aq)","qA()"])
B.cRM.prototype={
$1(d){return this.aHj(d)},
aHj(d){var x=0,w=A.n(y.b),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=$.Q().b
l===$&&A.b()
o=l.gbo().e.a
o=o==null?null:o.r
s=o==null?null:o.a
if(s==null){v=D.xV
x=1
break}u=4
x=7
return A.d(l.S("event_tickets").aj(0,"id, quantity, amount, status, paid_at, wedding_id, events(partner_name_1, partner_name_2, event_type, wedding_date, ceremony_time, venue, location, cover_photo_url)").U("buyer_id",s).dO("status",["paid","refunded"]).cJ(0,"created_at",!1),$async$$1)
case 7:r=f
q=A.a([],y.f)
for(l=J.bf(r,y.i),o=A.v(l),l=new A.ab(l,l.gA(l),o.i("ab<X.E>")),o=o.i("X.E");l.q();){n=l.d
p=n==null?o.a(n):n
J.bc(q,new B.cRL(p).$0())}v=q
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=D.xV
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
B.cRL.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=J.a7(l),j=y.l,i=j.b(k.h(l,"events"))?j.a(k.h(l,"events")):C.jo,h=A.a([],y.h)
for(j=["partner_name_1","partner_name_2"],u=j.length,t=0;t<u;++t){x=j[t]
s=A.y(J.i(i,x))
s=s==null?m:C.f.B(s).length!==0
if(s===!0)J.bc(h,C.f.B(A.a_(J.i(i,x))))}w=J.lL(h," & ")
h=A.y(J.i(i,"venue"))
v=h==null?m:C.f.B(h)
A.o(k.h(l,"id"))
h=A.o(k.h(l,"wedding_id"))
if(J.aS(w)!==0)j=w
else{j=J.i(i,"event_type")
j=A.o(j==null?"Evento":j)}u=J.i(i,"wedding_date")
u=A.cR(A.o(u==null?"":u))
s=A.y(J.i(i,"ceremony_time"))
r=v!=null&&v.length!==0?v:A.y(J.i(i,"location"))
q=A.y(J.i(i,"cover_photo_url"))
p=A.ay(k.h(l,"quantity"))
p=p==null?m:C.l.G(p)
if(p==null)p=1
o=A.ay(k.h(l,"amount"))
if(o==null)o=m
if(o==null)o=0
n=A.o(k.h(l,"status"))
l=k.h(l,"paid_at")
l=A.cR(A.o(l==null?"":l))
return new B.qA(h,j,u,s,r,q,p,o,n,l==null?m:l.cZ())},
$S:z+1};(function inheritance(){var x=a.inherit
x(B.qA,A.P)
x(B.cRM,A.bA)
x(B.cRL,A.bQ)})()
var y={f:A.D("r<qA>"),h:A.D("r<c>"),b:A.D("t<qA>"),i:A.D("a5<c,@>"),l:A.D("a5<@,@>")};(function constants(){var x=a.makeConstList
D.xV=x([],y.f)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e7l","d9z",()=>C.bn.$1$1(new B.cRM(),y.b))})()};
(a=>{a["gMn54DiGo2rNmczS9GsuGyv8L2w="]=a.current})($__dart_deferred_initializers__);