((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={rl:function rl(d,e,f,g,h,i,j,k,l,m){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.f=h
_.r=i
_.w=j
_.x=k
_.y=l
_.z=m},d4F:function d4F(){},d4E:function d4E(d){this.a=d}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[85],B)
D=c[231]
B.rl.prototype={}
var z=a.updateTypes(["E<r<rl>>(al)","rl()"])
B.d4F.prototype={
$1(d){return this.aLN(d)},
aLN(d){var x=0,w=A.n(y.b),v,u=2,t=[],s,r,q,p,o,n,m,l,k
var $async$$1=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:l=$.O().b
l===$&&A.b()
o=l.gbh().e.a
o=o==null?null:o.r
s=o==null?null:o.a
if(s==null){v=D.yM
x=1
break}u=4
x=7
return A.d(l.R("event_tickets").aj(0,"id, quantity, amount, status, paid_at, wedding_id, events(partner_name_1, partner_name_2, event_type, wedding_date, ceremony_time, venue, location, cover_photo_url)").T("buyer_id",s).dG("status",["paid","refunded"]).cs(0,"created_at",!1),$async$$1)
case 7:r=f
q=A.a([],y.f)
for(l=J.bd(r,y.i),o=A.w(l),l=new A.ad(l,l.gA(l),o.i("ad<Y.E>")),o=o.i("Y.E");l.p();){n=l.d
p=n==null?o.a(n):n
J.b4(q,new B.d4E(p).$0())}v=q
x=1
break
u=2
x=6
break
case 4:u=3
k=t.pop()
v=D.yM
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
B.d4E.prototype={
$0(){var x,w,v,u,t,s,r,q,p,o,n,m=null,l=this.a,k=J.a7(l),j=y.l,i=j.b(k.h(l,"events"))?j.a(k.h(l,"events")):C.jI,h=A.a([],y.h)
for(j=["partner_name_1","partner_name_2"],u=j.length,t=0;t<u;++t){x=j[t]
s=A.y(J.i(i,x))
s=s==null?m:C.f.C(s).length!==0
if(s===!0)J.b4(h,C.f.C(A.a1(J.i(i,x))))}w=J.m8(h," & ")
h=A.y(J.i(i,"venue"))
v=h==null?m:C.f.C(h)
A.o(k.h(l,"id"))
h=A.o(k.h(l,"wedding_id"))
if(J.aV(w)!==0)j=w
else{j=J.i(i,"event_type")
j=A.o(j==null?"Evento":j)}u=J.i(i,"wedding_date")
u=A.co(A.o(u==null?"":u))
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
l=A.co(A.o(l==null?"":l))
return new B.rl(h,j,u,s,r,q,p,o,n,l==null?m:l.c6())},
$S:z+1};(function inheritance(){var x=a.inherit
x(B.rl,A.P)
x(B.d4F,A.bs)
x(B.d4E,A.bN)})()
var y={f:A.B("p<rl>"),h:A.B("p<c>"),b:A.B("r<rl>"),i:A.B("a2<c,@>"),l:A.B("a2<@,@>")};(function constants(){var x=a.makeConstList
D.yM=x([],y.f)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eoF","doX",()=>C.bk.$1$1(new B.d4F(),y.b))})()};
(a=>{a["CaOSo6XG5IW1jpi4YHGWGyklopU="]=a.current})($__dart_deferred_initializers__);