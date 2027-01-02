((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aW8(d){return B.dO5(d)},
dO5(d){var x=0,w=A.n(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aW8=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
x=7
return A.d(r.S("chat_groups").aj(0,"*").W("id",d).cf(),$async$aW8)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.Z(J.i(s,"id"))
q=A.x(J.i(s,"wedding_id"))
if(q==null)q=""
p=A.Z(J.i(s,"name"))
o=A.x(J.i(s,"last_message"))
n=J.i(s,"last_message_at")==null?null:A.db(A.Z(J.i(s,"last_message_at")))
m=A.x(J.i(s,"created_by"))
l=J.o(J.i(s,"is_direct"),!0)
k=J.o(J.i(s,"is_event_all"),!0)
j=A.x(J.i(s,"photo_url"))
i=A.x(J.i(s,"description"))
v=new A.ht(r,q,p,o,n,!1,m,l,k,j,i)
x=1
break
u=2
x=6
break
case 4:u=3
g=t.pop()
v=null
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aW8,w)},
fS:function fS(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cNY:function cNY(){},
cNX:function cNX(d,e){this.a=d
this.b=e},
cLN:function cLN(){},
cML:function cML(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[81],B)
D=c[216]
B.fS.prototype={
gaq(d){return this.b}}
var z=a.updateTypes(["D<t<fS>>(at,c)","D<a4<c,fS>>(at,c)"])
B.cNY.prototype={
$1(d){return this.aGV(d)},
aGV(d){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:A.w0(d)
u=$.Q()
t=u.b
t===$&&A.b()
s=t.gbv().e.a
if((s==null?null:s.r)==null){v=D.r6
x=1
break}x=3
return A.d(t.S("chat_groups").aj(0,"*").Zq(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.S("chat_group_members").aj(0,"group_id, last_read_at")
u=u.b.gbv().e.a
s=A.F(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.W("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bd(f,q),t=A.u(u),u=new A.af(u,u.gA(u),t.i("af<V.E>")),t=t.i("V.E")
case 5:if(!u.q()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a6(p)
n=A.Z(o.h(p,"group_id"))
s.j(0,n,o.h(p,"last_read_at")==null?null:A.db(A.Z(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bd(r,q),q=A.u(t),t=new A.af(t,t.gA(t),q.i("af<V.E>")),q=q.i("V.E");t.q();){p=t.d
if(p==null)p=q.a(p)
if(s.aw(0,J.i(p,"id")))u.push(new B.cNX(p,s).$0())}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1369}
B.cNX.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a6(t),r=s.h(t,u)==null?A.db(A.Z(s.h(t,"created_at"))):A.db(A.Z(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.Z(s.h(t,"id")),o=A.x(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.Z(s.h(t,"name"))
w=A.x(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.h8(q)
else v=!1
return new A.ht(p,o,x,w,r,v,A.x(s.h(t,"created_by")),J.o(s.h(t,"is_direct"),!0),J.o(s.h(t,"is_event_all"),!0),A.x(s.h(t,"photo_url")),A.x(s.h(t,"description")))},
$S:493}
B.cLN.prototype={
$2(d,e){return this.aGt(d,e)},
aGt(d,e){var x=0,w=A.n(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aG("event_chat_people",A.R(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bd(t,y.P),s=A.u(p),p=new A.af(p,p.gA(p),s.i("af<V.E>")),s=s.i("V.E");p.q();){r=p.d
if(r==null)r=s.a(r)
q=J.a6(r)
u.push(new B.fS(A.Z(q.h(r,"profile_id")),A.Z(q.h(r,"full_name")),A.x(q.h(r,"avatar_url")),A.Z(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cML.prototype={
$2(d,e){return this.aGJ(d,e)},
aGJ(d,e){var x=0,w=A.n(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:q=$.Q().b
q===$&&A.b()
u=y.N
t=y.z
s=A.F(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aG("chat_group_people",A.R(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bd(o.a(g),y.P),u=A.u(q),q=new A.af(q,q.gA(q),u.i("af<V.E>")),u=u.i("V.E")
case 4:if(!q.q()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a6(t)
s.j(0,A.Z(r.h(t,"profile_id")),new B.fS(A.Z(r.h(t,"profile_id")),A.Z(r.h(t,"full_name")),A.x(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.fS,A.N)
x(B.cNY,A.by)
x(B.cNX,A.bS)
w(A.cD,[B.cLN,B.cML])})()
var y=(function rtii(){var x=A.C
return{w:x("fS"),R:x("r<ht>"),b:x("r<fS>"),W:x("t<ht>"),v:x("t<fS>"),j:x("t<@>"),Y:x("a4<c,fS>"),P:x("a4<c,@>"),N:x("c"),z:x("@"),l:x("ht?"),X:x("aa?")}})();(function constants(){var x=a.makeConstList
D.r6=x([],y.R)
D.FB=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e1Y","QT",()=>C.bw.$1$2$retry(new B.cNY(),A.aWg(),y.W))
x($,"e1c","cXJ",()=>C.bw.Nm(0,new B.cLN(),A.aWg(),y.v,y.N))
x($,"e1y","QR",()=>C.bw.Nm(0,new B.cML(),A.aWg(),y.Y,y.N))})()};
(a=>{a["SJj5he/LcKaqeiY3kaYgSmIicRI="]=a.current})($__dart_deferred_initializers__);