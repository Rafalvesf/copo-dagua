((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,A={
e31(d,e){var x,w,v
if(d===D.nY){x=B.a([],y.g)
for(w=11;w>=0;--w)x.push(B.ba(B.aA(e),B.ag(e)-w,1,0,0))
return x}v=B.ba(B.aA(e),B.ag(e),B.at(e),0,0)
x=B.a([],y.g)
for(w=d.d-1;w>=0;--w)x.push(v.cm(0-864e8*w))
return x},
dAd(d,e){return d===D.nY?B.ba(B.aA(e),B.ag(e)+1,1,0,0):e.cm(864e8)},
d_H(d,e,f){var x,w,v,u=B.a([],y.O)
for(x=e.length,w=0;w<e.length;e.length===x||(0,B.G)(e),++w){v=e[w]
u.push(new A.a3c(v,f.bK(0,new A.d_I(v,d)).bW(0,0,new A.d_J())))}return u},
vV:function vV(d,e,f,g){var _=this
_.c=d
_.d=e
_.a=f
_.b=g},
a3c:function a3c(d,e){this.a=d
this.b=e},
zr:function zr(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.x=k
_.y=l
_.Q=m
_.as=n
_.at=o
_.ax=p
_.ay=q},
d_I:function d_I(d,e){this.a=d
this.b=e},
d_J:function d_J(){},
d6h:function d6h(){},
d61:function d61(){},
d62:function d62(){},
d63:function d63(){},
d69:function d69(){},
d6i:function d6i(){},
d6a:function d6a(d,e,f){this.a=d
this.b=e
this.c=f},
d6b:function d6b(d,e,f){this.a=d
this.b=e
this.c=f},
d6c:function d6c(d,e,f){this.a=d
this.b=e
this.c=f},
d6d:function d6d(d,e,f){this.a=d
this.b=e
this.c=f},
d6e:function d6e(d,e){this.a=d
this.b=e},
d6f:function d6f(){},
d6g:function d6g(){},
d64:function d64(){},
d65:function d65(){},
d66:function d66(){},
d67:function d67(){},
d68:function d68(){}},D
J=c[1]
B=c[0]
C=c[2]
A=a.updateHolder(c[116],A)
D=c[406]
A.vV.prototype={
J(){return"AnalyticsPeriod."+this.b}}
A.a3c.prototype={}
A.zr.prototype={}
var z=a.updateTypes(["E<zr>(al,vV)"])
A.d_I.prototype={
$1(d){var x=d.a,w=this.a
return!x.eq(w)&&x.eq(A.dAd(this.b,w))},
$S:312}
A.d_J.prototype={
$2(d,e){return d+e.b},
$S:313}
A.d6h.prototype={
$2(d,e){return this.aMe(d,e)},
aMe(c0,c1){var x=0,w=B.n(y.J),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9
var $async$$2=B.j(function(c2,c3){if(c2===1)return B.k(c3,w)
for(;;)switch(x){case 0:b3=y.N
b4=c0.E(B.cI($.bc(),new A.d61(),y.D,b3),b3)
b5=new B.a9(Date.now(),0,!1)
b6=A.e31(c1,b5)
b7=C.e.gI(b6)
b8=A.dAd(c1,C.e.ga4(b6))
b3=y.g
if(c1===D.nY){u=B.a([],b3)
for(t=b6.length,s=0;s<b6.length;b6.length===t||(0,B.G)(b6),++s){r=b6[s]
u.push(B.ba(B.aA(r)-1,B.ag(r),1,0,0))}q=u}else{u=B.a([],b3)
for(t=b6.length,p=0-864e8*c1.d,s=0;s<b6.length;b6.length===t||(0,B.G)(b6),++s)u.push(b6[s].cm(p))
q=u}o=C.e.gI(q)
u=$.O()
t=u.b
t===$&&B.b()
p=y.p
n=t.R("bookings").aj(0,"total_amount, status, created_at, confirmed_at").T("partner_id",b4).dG("status",["confirmed","completed"]).b4(new A.d62(),p)
m=u.b.R("quote_requests").aj(0,"status, created_at").T("partner_id",b4).b4(new A.d63(),p)
l=u.b.R("reviews").aj(0,"rating").T("partner_id",b4).T("status","published").b4(new A.d69(),p)
p=y.P
b9=J
x=3
return B.d(n,$async$$2)
case 3:k=b9.bd(c3,p)
u=B.a([],y.T)
for(t=B.w(k),j=new B.ad(k,k.gA(k),t.i("ad<Y.E>")),t=t.i("Y.E");j.p();){i=j.d
if(i==null)i=t.a(i)
h=J.a7(i)
g=h.h(i,"confirmed_at")
u.push(new B.a0Q(B.dn(B.a0(g==null?h.h(i,"created_at"):g)).c6(),B.dw(h.h(i,"total_amount"))))}b9=J
x=4
return B.d(m,$async$$2)
case 4:f=b9.bd(c3,p)
t=B.a([],y.b)
for(j=B.w(f),i=new B.ad(f,f.gA(f),j.i("ad<Y.E>")),j=j.i("Y.E");i.p();){h=i.d
if(h==null)h=j.a(h)
g=J.a7(h)
t.push(new B.aSV(B.dn(B.a0(g.h(h,"created_at"))).c6(),B.a0(g.h(h,"status"))))}e=new A.d6i()
j=y.V
d=new B.a3(u,new A.d6a(e,b7,b8),j)
a0=new B.a3(u,new A.d6b(e,o,b7),j)
j=y.m
a1=B.X(new B.a3(t,new A.d6c(e,b7,b8),j),j.i("D.E"))
a2=new B.a3(t,new A.d6d(e,o,b7),j).gA(0)
a3=B.ba(B.aA(b5),B.ag(b5),B.at(b5),0,0)
a4=a3.cm(0-B.ec(B.d5(a3)-1,0,0,0,0,0).a)
b3=B.a([],b3)
for(a5=7;a5>=0;--a5)b3.push(a4.cm(0-864e8*(7*a5)))
u=B.a([],y.O)
for(i=b3.length,s=0;s<b3.length;b3.length===i||(0,B.G)(b3),++s){a6=b3[s]
u.push(new A.a3c(a6,new B.a3(t,new A.d6e(e,a6),j).gA(0)))}b9=J
x=5
return B.d(l,$async$$2)
case 5:a7=b9.bd(c3,p)
b3=B.a([],y.n)
for(t=B.w(a7),p=new B.ad(a7,a7.gA(a7),t.i("ad<Y.E>")),t=t.i("Y.E");p.p();){j=p.d
b3.push(B.dw(J.i(j==null?t.a(j):j,"rating")))}t=d.bW(0,0,new A.d6f())
p=a0.bW(0,0,new A.d6g())
j=A.d_H(c1,b6,d)
i=A.d_H(c1,q,a0)
h=d.gA(0)
g=a0.gA(0)
A.d_H(c1,b6,new B.eA(d,new A.d64(),y.G))
a8=a1.length
a9=B.a8(a1)
A.d_H(c1,b6,new B.am(a1,new A.d65(),a9.i("am<1,+at,value(a9,V)>")))
a9=a9.i("a3<1>")
b0=new B.a3(a1,new A.d66(),a9).gA(0)
a9=new B.a3(a1,new A.d67(),a9).gA(0)
b1=b3.length
if(b1===0)b3=null
else{b1=C.e.hu(b3,new A.d68())
b3=b3.length
b1/=b3
b2=b1
b1=b3
b3=b2}v=new A.zr(c1,t,p,j,i,h,g,a8,a2,b0,a9,u,b3,b1)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$2,w)},
$S:z+0}
A.d61.prototype={
$1(d){return d.b.a},
$S:227}
A.d62.prototype={
$1(d){return d},
$S:64}
A.d63.prototype={
$1(d){return d},
$S:64}
A.d69.prototype={
$1(d){return d},
$S:64}
A.d6i.prototype={
$3(d,e,f){return!d.eq(e)&&d.eq(f)},
$S:1562}
A.d6a.prototype={
$1(d){return this.a.$3(d.a,this.b,this.c)},
$S:312}
A.d6b.prototype={
$1(d){return this.a.$3(d.a,this.b,this.c)},
$S:312}
A.d6c.prototype={
$1(d){return this.a.$3(d.a,this.b,this.c)},
$S:146}
A.d6d.prototype={
$1(d){return this.a.$3(d.a,this.b,this.c)},
$S:146}
A.d6e.prototype={
$1(d){var x=this.b
return this.a.$3(d.a,x,x.cm(6048e8))},
$S:146}
A.d6f.prototype={
$2(d,e){return d+e.b},
$S:313}
A.d6g.prototype={
$2(d,e){return d+e.b},
$S:313}
A.d64.prototype={
$1(d){return new B.a0Q(d.a,1)},
$S:1564}
A.d65.prototype={
$1(d){return new B.a0Q(d.a,1)},
$S:1565}
A.d66.prototype={
$1(d){var x=d.b
return x==="proposal_sent"||x==="accepted"},
$S:146}
A.d67.prototype={
$1(d){return d.b==="accepted"},
$S:146}
A.d68.prototype={
$2(d,e){return d+e},
$S:44};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(A.vV,B.fe)
w(B.P,[A.a3c,A.zr])
w(B.bs,[A.d_I,A.d61,A.d62,A.d63,A.d69,A.d6i,A.d6a,A.d6b,A.d6c,A.d6d,A.d6e,A.d64,A.d65,A.d66,A.d67])
w(B.ci,[A.d_J,A.d6h,A.d6f,A.d6g,A.d68])})()
var y=(function rtii(){var x=B.B
return{D:x("cJ"),O:x("p<a3c>"),g:x("p<a9>"),b:x("p<+at,status(a9,c)>"),T:x("p<+at,value(a9,V)>"),n:x("p<V>"),p:x("q<a2<c,@>>"),P:x("a2<c,@>"),G:x("eA<+at,value(a9,V),+at,value(a9,V)>"),J:x("zr"),N:x("c"),m:x("a3<+at,status(a9,c)>"),V:x("a3<+at,value(a9,V)>")}})();(function constants(){D.nY=new A.vV("12 meses",365,2,"year")
D.C_=new A.vV("30 dias",30,1,"month")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"epv","dgA",()=>C.bx.$2$1(new A.d6h(),y.J,B.B("vV")))})()};
(a=>{a["kOqALNaOoFqtURLmuf2AJRd9CSA="]=a.current})($__dart_deferred_initializers__);