((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aSk(d){return B.dBk(d)},
dBk(d){var x=0,w=A.m(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aSk=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
x=7
return A.d(r.S("chat_groups").aj(0,"*").W("id",d).c4(),$async$aSk)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.Z(J.h(s,"id"))
q=A.w(J.h(s,"wedding_id"))
if(q==null)q=""
p=A.Z(J.h(s,"name"))
o=A.w(J.h(s,"last_message"))
n=J.h(s,"last_message_at")==null?null:A.d7(A.Z(J.h(s,"last_message_at")))
m=A.w(J.h(s,"created_by"))
l=J.n(J.h(s,"is_direct"),!0)
k=J.n(J.h(s,"is_event_all"),!0)
j=A.w(J.h(s,"photo_url"))
i=A.w(J.h(s,"description"))
v=new A.hc(r,q,p,o,n,!1,m,l,k,j,i)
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
case 6:case 1:return A.k(v,w)
case 2:return A.j(t.at(-1),w)}})
return A.l($async$aSk,w)},
fM:function fM(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cEt:function cEt(){},
cEs:function cEs(d,e){this.a=d
this.b=e},
cCp:function cCp(){},
cDm:function cDm(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[83],B)
D=c[224]
B.fM.prototype={}
var z=a.updateTypes(["F<r<fM>>(ar,c)","F<a5<c,fM>>(ar,c)"])
B.cEt.prototype={
$1(d){return this.aDu(d)},
aDu(d){var x=0,w=A.m(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:A.vp(d)
u=$.O()
t=u.b
t===$&&A.b()
s=t.gbo().e.a
if((s==null?null:s.r)==null){v=D.qB
x=1
break}x=3
return A.d(t.S("chat_groups").aj(0,"*").XB(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.S("chat_group_members").aj(0,"group_id, last_read_at")
u=u.b.gbo().e.a
s=A.M(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.W("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bg(f,q),t=A.t(u),u=new A.ai(u,u.gA(u),t.i("ai<U.E>")),t=t.i("U.E")
case 5:if(!u.t()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a4(p)
n=A.Z(o.h(p,"group_id"))
s.k(0,n,o.h(p,"last_read_at")==null?null:A.d7(A.Z(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bg(r,q),q=A.t(t),t=new A.ai(t,t.gA(t),q.i("ai<U.E>")),q=q.i("U.E");t.t();){p=t.d
if(p==null)p=q.a(p)
if(s.aw(0,J.h(p,"id")))u.push(new B.cEs(p,s).$0())}v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:1270}
B.cEs.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a4(t),r=s.h(t,u)==null?A.d7(A.Z(s.h(t,"created_at"))):A.d7(A.Z(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.Z(s.h(t,"id")),o=A.w(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.Z(s.h(t,"name"))
w=A.w(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.ic(q)
else v=!1
return new A.hc(p,o,x,w,r,v,A.w(s.h(t,"created_by")),J.n(s.h(t,"is_direct"),!0),J.n(s.h(t,"is_event_all"),!0),A.w(s.h(t,"photo_url")),A.w(s.h(t,"description")))},
$S:462}
B.cCp.prototype={
$2(d,e){return this.aD4(d,e)},
aD4(d,e){var x=0,w=A.m(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:p=$.O().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aB("event_chat_people",A.T(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bg(t,y.P),s=A.t(p),p=new A.ai(p,p.gA(p),s.i("ai<U.E>")),s=s.i("U.E");p.t();){r=p.d
if(r==null)r=s.a(r)
q=J.a4(r)
u.push(new B.fM(A.Z(q.h(r,"profile_id")),A.Z(q.h(r,"full_name")),A.w(q.h(r,"avatar_url")),A.Z(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$2,w)},
$S:z+0}
B.cDm.prototype={
$2(d,e){return this.aDk(d,e)},
aDk(d,e){var x=0,w=A.m(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:q=$.O().b
q===$&&A.b()
u=y.N
t=y.z
s=A.M(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aB("chat_group_people",A.T(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bg(o.a(g),y.P),u=A.t(q),q=new A.ai(q,q.gA(q),u.i("ai<U.E>")),u=u.i("U.E")
case 4:if(!q.t()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a4(t)
s.k(0,A.Z(r.h(t,"profile_id")),new B.fM(A.Z(r.h(t,"profile_id")),A.Z(r.h(t,"full_name")),A.w(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.fM,A.L)
x(B.cEt,A.br)
x(B.cEs,A.bR)
w(A.cF,[B.cCp,B.cDm])})()
var y=(function rtii(){var x=A.z
return{w:x("fM"),R:x("q<hc>"),b:x("q<fM>"),W:x("r<hc>"),v:x("r<fM>"),j:x("r<@>"),Y:x("a5<c,fM>"),P:x("a5<c,@>"),N:x("c"),z:x("@"),l:x("hc?"),X:x("aa?")}})();(function constants(){var x=a.makeConstList
D.K2=new A.Q(null,null,C.iu,null,null,null,C.z)
D.qB=x([],y.R)
D.EZ=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dPc","Py",()=>C.bG.$1$2$retry(new B.cEt(),A.aSs(),y.W))
x($,"dOw","cO0",()=>C.bG.LO(0,new B.cCp(),A.aSs(),y.v,y.N))
x($,"dOR","Px",()=>C.bG.LO(0,new B.cDm(),A.aSs(),y.Y,y.N))})()};
(a=>{a["FJRQCO7GiEdifXhulZ/r/TsTojs="]=a.current})($__dart_deferred_initializers__);