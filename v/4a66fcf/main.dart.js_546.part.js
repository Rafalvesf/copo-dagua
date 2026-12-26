((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aVL(d){return B.dMG(d)},
dMG(d){var x=0,w=A.n(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aVL=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
x=7
return A.d(r.S("chat_groups").aj(0,"*").W("id",d).cb(),$async$aVL)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.X(J.i(s,"id"))
q=A.x(J.i(s,"wedding_id"))
if(q==null)q=""
p=A.X(J.i(s,"name"))
o=A.x(J.i(s,"last_message"))
n=J.i(s,"last_message_at")==null?null:A.da(A.X(J.i(s,"last_message_at")))
m=A.x(J.i(s,"created_by"))
l=J.o(J.i(s,"is_direct"),!0)
k=J.o(J.i(s,"is_event_all"),!0)
j=A.x(J.i(s,"photo_url"))
i=A.x(J.i(s,"description"))
v=new A.hr(r,q,p,o,n,!1,m,l,k,j,i)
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
return A.m($async$aVL,w)},
fR:function fR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cMB:function cMB(){},
cMA:function cMA(d,e){this.a=d
this.b=e},
cKq:function cKq(){},
cLo:function cLo(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[81],B)
D=c[217]
B.fR.prototype={
gan(d){return this.b}}
var z=a.updateTypes(["D<t<fR>>(at,c)","D<a4<c,fR>>(at,c)"])
B.cMB.prototype={
$1(d){return this.aFU(d)},
aFU(d){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:A.w_(d)
u=$.Q()
t=u.b
t===$&&A.b()
s=t.gbq().e.a
if((s==null?null:s.r)==null){v=D.qV
x=1
break}x=3
return A.d(t.S("chat_groups").aj(0,"*").YQ(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.S("chat_group_members").aj(0,"group_id, last_read_at")
u=u.b.gbq().e.a
s=A.E(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.W("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bc(f,q),t=A.u(u),u=new A.af(u,u.gA(u),t.i("af<U.E>")),t=t.i("U.E")
case 5:if(!u.q()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a6(p)
n=A.X(o.h(p,"group_id"))
s.j(0,n,o.h(p,"last_read_at")==null?null:A.da(A.X(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bc(r,q),q=A.u(t),t=new A.af(t,t.gA(t),q.i("af<U.E>")),q=q.i("U.E");t.q();){p=t.d
if(p==null)p=q.a(p)
if(s.av(0,J.i(p,"id")))u.push(new B.cMA(p,s).$0())}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1362}
B.cMA.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a6(t),r=s.h(t,u)==null?A.da(A.X(s.h(t,"created_at"))):A.da(A.X(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.X(s.h(t,"id")),o=A.x(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.X(s.h(t,"name"))
w=A.x(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.h3(q)
else v=!1
return new A.hr(p,o,x,w,r,v,A.x(s.h(t,"created_by")),J.o(s.h(t,"is_direct"),!0),J.o(s.h(t,"is_event_all"),!0),A.x(s.h(t,"photo_url")),A.x(s.h(t,"description")))},
$S:523}
B.cKq.prototype={
$2(d,e){return this.aFs(d,e)},
aFs(d,e){var x=0,w=A.n(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aE("event_chat_people",A.R(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bc(t,y.P),s=A.u(p),p=new A.af(p,p.gA(p),s.i("af<U.E>")),s=s.i("U.E");p.q();){r=p.d
if(r==null)r=s.a(r)
q=J.a6(r)
u.push(new B.fR(A.X(q.h(r,"profile_id")),A.X(q.h(r,"full_name")),A.x(q.h(r,"avatar_url")),A.X(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cLo.prototype={
$2(d,e){return this.aFI(d,e)},
aFI(d,e){var x=0,w=A.n(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:q=$.Q().b
q===$&&A.b()
u=y.N
t=y.z
s=A.E(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aE("chat_group_people",A.R(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bc(o.a(g),y.P),u=A.u(q),q=new A.af(q,q.gA(q),u.i("af<U.E>")),u=u.i("U.E")
case 4:if(!q.q()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a6(t)
s.j(0,A.X(r.h(t,"profile_id")),new B.fR(A.X(r.h(t,"profile_id")),A.X(r.h(t,"full_name")),A.x(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.fR,A.N)
x(B.cMB,A.bx)
x(B.cMA,A.bS)
w(A.cG,[B.cKq,B.cLo])})()
var y=(function rtii(){var x=A.B
return{w:x("fR"),R:x("r<hr>"),b:x("r<fR>"),W:x("t<hr>"),v:x("t<fR>"),j:x("t<@>"),Y:x("a4<c,fR>"),P:x("a4<c,@>"),N:x("c"),z:x("@"),l:x("hr?"),X:x("aa?")}})();(function constants(){var x=a.makeConstList
D.qV=x([],y.R)
D.Ft=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0x","QL",()=>C.bw.$1$2$retry(new B.cMB(),A.aVT(),y.W))
x($,"e_M","cWk",()=>C.bw.MP(0,new B.cKq(),A.aVT(),y.v,y.N))
x($,"e07","QJ",()=>C.bw.MP(0,new B.cLo(),A.aVT(),y.Y,y.N))})()};
(a=>{a["QYgUdPCuqeIutV08+MaGSCry0UQ="]=a.current})($__dart_deferred_initializers__);