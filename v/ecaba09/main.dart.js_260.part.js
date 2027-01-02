((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={qs:function qs(d,e,f,g,h,i,j,k,l,m){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m},cNo:function cNo(){},cNn:function cNn(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[73],B)
D=c[192]
B.qs.prototype={}
var z=a.updateTypes(["E<t<qs>>(at)","qs()"])
B.cNo.prototype={
$1(d){return this.aGP(d)},
aGP(d){var x=0,w=A.n(y.b),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=$.Q().b
l===$&&A.b()
o=l.gbv().e.a
o=o==null?null:o.r
s=o==null?null:o.a
if(s==null){v=D.xv
x=1
break}u=4
x=7
return A.d(l.S("event_tickets").ap(0,"id, quantity, amount, status, paid_at, wedding_id, events(partner_name_1, partner_name_2, event_type, wedding_date, ceremony_time, venue, location, cover_photo_url)").W("buyer_id",s).dS("status",["paid","refunded"]).cO(0,"created_at",!1),$async$$1)
case 7:r=f
q=A.a([],y.f)
for(l=J.bf(r,y.i),o=A.u(l),l=new A.af(l,l.gA(l),o.i("af<U.E>")),o=o.i("U.E");l.q();){n=l.d
p=n==null?o.a(n):n
J.bh(q,new B.cNn(p).$0())}v=q
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=D.xv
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
B.cNn.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=J.a6(l),j=y.l,i=j.b(k.h(l,"events"))?j.a(k.h(l,"events")):C.jd,h=A.a([],y.h)
for(j=["partner_name_1","partner_name_2"],u=j.length,t=0;t<u;++t){x=j[t]
s=A.y(J.i(i,x))
s=s==null?m:C.f.B(s).length!==0
if(s===!0)J.bh(h,C.f.B(A.a0(J.i(i,x))))}w=J.lB(h," & ")
h=A.y(J.i(i,"venue"))
v=h==null?m:C.f.B(h)
A.p(k.h(l,"id"))
h=A.p(k.h(l,"wedding_id"))
if(J.aR(w)!==0)j=w
else{j=J.i(i,"event_type")
j=A.p(j==null?"Evento":j)}u=J.i(i,"wedding_date")
u=A.cP(A.p(u==null?"":u))
s=A.y(J.i(i,"ceremony_time"))
r=v!=null&&v.length!==0?v:A.y(J.i(i,"location"))
q=A.y(J.i(i,"cover_photo_url"))
p=A.az(k.h(l,"quantity"))
p=p==null?m:C.l.F(p)
if(p==null)p=1
o=A.az(k.h(l,"amount"))
if(o==null)o=m
if(o==null)o=0
n=A.p(k.h(l,"status"))
l=k.h(l,"paid_at")
l=A.cP(A.p(l==null?"":l))
return new B.qs(h,j,u,s,r,q,p,o,n,l==null?m:l.cY())},
$S:z+1};(function inheritance(){var x=a.inherit
x(B.qs,A.N)
x(B.cNo,A.bD)
x(B.cNn,A.bY)})()
var y={f:A.C("r<qs>"),h:A.C("r<c>"),b:A.C("t<qs>"),i:A.C("a4<c,@>"),l:A.C("a4<@,@>")};(function constants(){var x=a.makeConstList
D.xv=x([],y.f)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1A","d4C",()=>C.bw.$1$1(new B.cNo(),y.b))})()};
(a=>{a["WltiXcaNBk9LZAa6O1GsrUU0dbs="]=a.current})($__dart_deferred_initializers__);