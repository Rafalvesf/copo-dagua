((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aVo(d){return B.dL8(d)},
dL8(d){var x=0,w=A.n(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aVo=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
x=7
return A.d(r.S("chat_groups").aj(0,"*").V("id",d).c6(),$async$aVo)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.X(J.h(s,"id"))
q=A.w(J.h(s,"wedding_id"))
if(q==null)q=""
p=A.X(J.h(s,"name"))
o=A.w(J.h(s,"last_message"))
n=J.h(s,"last_message_at")==null?null:A.d8(A.X(J.h(s,"last_message_at")))
m=A.w(J.h(s,"created_by"))
l=J.o(J.h(s,"is_direct"),!0)
k=J.o(J.h(s,"is_event_all"),!0)
j=A.w(J.h(s,"photo_url"))
i=A.w(J.h(s,"description"))
v=new A.hq(r,q,p,o,n,!1,m,l,k,j,i)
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
return A.m($async$aVo,w)},
fQ:function fQ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cLe:function cLe(){},
cLd:function cLd(d,e){this.a=d
this.b=e},
cJ3:function cJ3(){},
cK1:function cK1(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[81],B)
D=c[215]
B.fQ.prototype={
gan(d){return this.b}}
var z=a.updateTypes(["D<t<fQ>>(at,c)","D<a4<c,fQ>>(at,c)"])
B.cLe.prototype={
$1(d){return this.aFK(d)},
aFK(d){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:A.vU(d)
u=$.O()
t=u.b
t===$&&A.b()
s=t.gbq().e.a
if((s==null?null:s.r)==null){v=D.qO
x=1
break}x=3
return A.d(t.S("chat_groups").aj(0,"*").YK(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.S("chat_group_members").aj(0,"group_id, last_read_at")
u=u.b.gbq().e.a
s=A.E(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.V("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bd(f,q),t=A.u(u),u=new A.af(u,u.gA(u),t.i("af<U.E>")),t=t.i("U.E")
case 5:if(!u.q()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a6(p)
n=A.X(o.h(p,"group_id"))
s.j(0,n,o.h(p,"last_read_at")==null?null:A.d8(A.X(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bd(r,q),q=A.u(t),t=new A.af(t,t.gA(t),q.i("af<U.E>")),q=q.i("U.E");t.q();){p=t.d
if(p==null)p=q.a(p)
if(s.au(0,J.h(p,"id")))u.push(new B.cLd(p,s).$0())}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1353}
B.cLd.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a6(t),r=s.h(t,u)==null?A.d8(A.X(s.h(t,"created_at"))):A.d8(A.X(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.X(s.h(t,"id")),o=A.w(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.X(s.h(t,"name"))
w=A.w(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.h2(q)
else v=!1
return new A.hq(p,o,x,w,r,v,A.w(s.h(t,"created_by")),J.o(s.h(t,"is_direct"),!0),J.o(s.h(t,"is_event_all"),!0),A.w(s.h(t,"photo_url")),A.w(s.h(t,"description")))},
$S:489}
B.cJ3.prototype={
$2(d,e){return this.aFi(d,e)},
aFi(d,e){var x=0,w=A.n(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=$.O().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aE("event_chat_people",A.S(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bd(t,y.P),s=A.u(p),p=new A.af(p,p.gA(p),s.i("af<U.E>")),s=s.i("U.E");p.q();){r=p.d
if(r==null)r=s.a(r)
q=J.a6(r)
u.push(new B.fQ(A.X(q.h(r,"profile_id")),A.X(q.h(r,"full_name")),A.w(q.h(r,"avatar_url")),A.X(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cK1.prototype={
$2(d,e){return this.aFy(d,e)},
aFy(d,e){var x=0,w=A.n(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:q=$.O().b
q===$&&A.b()
u=y.N
t=y.z
s=A.E(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aE("chat_group_people",A.S(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bd(o.a(g),y.P),u=A.u(q),q=new A.af(q,q.gA(q),u.i("af<U.E>")),u=u.i("U.E")
case 4:if(!q.q()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a6(t)
s.j(0,A.X(r.h(t,"profile_id")),new B.fQ(A.X(r.h(t,"profile_id")),A.X(r.h(t,"full_name")),A.w(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.fQ,A.M)
x(B.cLe,A.bx)
x(B.cLd,A.bS)
w(A.cI,[B.cJ3,B.cK1])})()
var y=(function rtii(){var x=A.B
return{w:x("fQ"),R:x("r<hq>"),b:x("r<fQ>"),W:x("t<hq>"),v:x("t<fQ>"),j:x("t<@>"),Y:x("a4<c,fQ>"),P:x("a4<c,@>"),N:x("c"),z:x("@"),l:x("hq?"),X:x("aa?")}})();(function constants(){var x=a.makeConstList
D.qO=x([],y.R)
D.Fg=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e__","QF",()=>C.bw.$1$2$retry(new B.cLe(),A.aVx(),y.W))
x($,"dZe","cUX",()=>C.bw.MP(0,new B.cJ3(),A.aVx(),y.v,y.N))
x($,"dZA","QE",()=>C.bw.MP(0,new B.cK1(),A.aVx(),y.Y,y.N))})()};
(a=>{a["dEdOcSeeo6vqb2agMaSO8NPk9BA="]=a.current})($__dart_deferred_initializers__);