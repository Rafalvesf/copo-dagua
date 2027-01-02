((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={r1:function r1(d,e,f,g,h,i,j,k,l,m){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m},cXF:function cXF(){},cXE:function cXE(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[78],B)
D=c[209]
B.r1.prototype={}
var z=a.updateTypes(["G<t<r1>>(aq)","r1()"])
B.cXF.prototype={
$1(d){return this.aJu(d)},
aJu(d){var x=0,w=A.n(y.b),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=$.R().b
l===$&&A.b()
o=l.gbo().e.a
o=o==null?null:o.r
s=o==null?null:o.a
if(s==null){v=D.yh
x=1
break}u=4
x=7
return A.d(l.S("event_tickets").am(0,"id, quantity, amount, status, paid_at, wedding_id, events(partner_name_1, partner_name_2, event_type, wedding_date, ceremony_time, venue, location, cover_photo_url)").U("buyer_id",s).dX("status",["paid","refunded"]).cL(0,"created_at",!1),$async$$1)
case 7:r=f
q=A.a([],y.f)
for(l=J.bh(r,y.i),o=A.v(l),l=new A.ac(l,l.gA(l),o.i("ac<X.E>")),o=o.i("X.E");l.q();){n=l.d
p=n==null?o.a(n):n
J.ba(q,new B.cXE(p).$0())}v=q
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=D.yh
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
B.cXE.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=J.a7(l),j=y.l,i=j.b(k.h(l,"events"))?j.a(k.h(l,"events")):C.ju,h=A.a([],y.h)
for(j=["partner_name_1","partner_name_2"],u=j.length,t=0;t<u;++t){x=j[t]
s=A.y(J.i(i,x))
s=s==null?m:C.f.B(s).length!==0
if(s===!0)J.ba(h,C.f.B(A.a1(J.i(i,x))))}w=J.lZ(h," & ")
h=A.y(J.i(i,"venue"))
v=h==null?m:C.f.B(h)
A.o(k.h(l,"id"))
h=A.o(k.h(l,"wedding_id"))
if(J.aU(w)!==0)j=w
else{j=J.i(i,"event_type")
j=A.o(j==null?"Evento":j)}u=J.i(i,"wedding_date")
u=A.cU(A.o(u==null?"":u))
s=A.y(J.i(i,"ceremony_time"))
r=v!=null&&v.length!==0?v:A.y(J.i(i,"location"))
q=A.y(J.i(i,"cover_photo_url"))
p=A.az(k.h(l,"quantity"))
p=p==null?m:C.k.G(p)
if(p==null)p=1
o=A.az(k.h(l,"amount"))
if(o==null)o=m
if(o==null)o=0
n=A.o(k.h(l,"status"))
l=k.h(l,"paid_at")
l=A.cU(A.o(l==null?"":l))
return new B.r1(h,j,u,s,r,q,p,o,n,l==null?m:l.cW())},
$S:z+1};(function inheritance(){var x=a.inherit
x(B.r1,A.O)
x(B.cXF,A.by)
x(B.cXE,A.bP)})()
var y={f:A.A("r<r1>"),h:A.A("r<c>"),b:A.A("t<r1>"),i:A.A("a3<c,@>"),l:A.A("a3<@,@>")};(function constants(){var x=a.makeConstList
D.yh=x([],y.f)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eeL","dfY",()=>C.bo.$1$1(new B.cXF(),y.b))})()};
(a=>{a["1rxZK4/nnAnd667d6FKW2Ve8a5E="]=a.current})($__dart_deferred_initializers__);