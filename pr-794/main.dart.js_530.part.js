((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aSw(d){return B.dD3(d)},
dD3(d){var x=0,w=A.m(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aSw=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
x=7
return A.d(r.T("chat_groups").ao(0,"*").X("id",d).cd(),$async$aSw)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.Z(J.h(s,"id"))
q=A.x(J.h(s,"wedding_id"))
if(q==null)q=""
p=A.Z(J.h(s,"name"))
o=A.x(J.h(s,"last_message"))
n=J.h(s,"last_message_at")==null?null:A.d5(A.Z(J.h(s,"last_message_at")))
m=A.x(J.h(s,"created_by"))
l=J.n(J.h(s,"is_direct"),!0)
k=J.n(J.h(s,"is_event_all"),!0)
j=A.x(J.h(s,"photo_url"))
i=A.x(J.h(s,"description"))
v=new A.hd(r,q,p,o,n,!1,m,l,k,j,i)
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
return A.l($async$aSw,w)},
fJ:function fJ(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cFM:function cFM(){},
cFL:function cFL(d,e){this.a=d
this.b=e},
cDG:function cDG(){},
cED:function cED(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[78],B)
D=c[202]
B.fJ.prototype={}
var z=a.updateTypes(["F<r<fJ>>(aq,c)","F<a5<c,fJ>>(aq,c)"])
B.cFM.prototype={
$1(d){return this.aEk(d)},
aEk(d){var x=0,w=A.m(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:A.xL(d)
u=$.P()
t=u.b
t===$&&A.b()
s=t.gbq().e.a
if((s==null?null:s.r)==null){v=D.qS
x=1
break}x=3
return A.d(t.T("chat_groups").ao(0,"*").Y5(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.T("chat_group_members").ao(0,"group_id, last_read_at")
u=u.b.gbq().e.a
s=A.L(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.X("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bc(f,q),t=A.t(u),u=new A.ac(u,u.gA(u),t.i("ac<U.E>")),t=t.i("U.E")
case 5:if(!u.q()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a4(p)
n=A.Z(o.h(p,"group_id"))
s.k(0,n,o.h(p,"last_read_at")==null?null:A.d5(A.Z(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bc(r,q),q=A.t(t),t=new A.ac(t,t.gA(t),q.i("ac<U.E>")),q=q.i("U.E");t.q();){p=t.d
if(p==null)p=q.a(p)
if(s.aw(0,J.h(p,"id")))u.push(new B.cFL(p,s).$0())}v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:1297}
B.cFL.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a4(t),r=s.h(t,u)==null?A.d5(A.Z(s.h(t,"created_at"))):A.d5(A.Z(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.Z(s.h(t,"id")),o=A.x(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.Z(s.h(t,"name"))
w=A.x(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.ig(q)
else v=!1
return new A.hd(p,o,x,w,r,v,A.x(s.h(t,"created_by")),J.n(s.h(t,"is_direct"),!0),J.n(s.h(t,"is_event_all"),!0),A.x(s.h(t,"photo_url")),A.x(s.h(t,"description")))},
$S:470}
B.cDG.prototype={
$2(d,e){return this.aDT(d,e)},
aDT(d,e){var x=0,w=A.m(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aB("event_chat_people",A.T(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bc(t,y.P),s=A.t(p),p=new A.ac(p,p.gA(p),s.i("ac<U.E>")),s=s.i("U.E");p.q();){r=p.d
if(r==null)r=s.a(r)
q=J.a4(r)
u.push(new B.fJ(A.Z(q.h(r,"profile_id")),A.Z(q.h(r,"full_name")),A.x(q.h(r,"avatar_url")),A.Z(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$2,w)},
$S:z+0}
B.cED.prototype={
$2(d,e){return this.aE8(d,e)},
aE8(d,e){var x=0,w=A.m(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:q=$.P().b
q===$&&A.b()
u=y.N
t=y.z
s=A.L(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aB("chat_group_people",A.T(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bc(o.a(g),y.P),u=A.t(q),q=new A.ac(q,q.gA(q),u.i("ac<U.E>")),u=u.i("U.E")
case 4:if(!q.q()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a4(t)
s.k(0,A.Z(r.h(t,"profile_id")),new B.fJ(A.Z(r.h(t,"profile_id")),A.Z(r.h(t,"full_name")),A.x(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.fJ,A.O)
x(B.cFM,A.bA)
x(B.cFL,A.bW)
w(A.cG,[B.cDG,B.cED])})()
var y=(function rtii(){var x=A.A
return{w:x("fJ"),R:x("q<hd>"),b:x("q<fJ>"),W:x("r<hd>"),v:x("r<fJ>"),j:x("r<@>"),Y:x("a5<c,fJ>"),P:x("a5<c,@>"),N:x("c"),z:x("@"),l:x("hd?"),X:x("aa?")}})();(function constants(){var x=a.makeConstList
D.qS=x([],y.R)
D.F4=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"dR0","Pz",()=>C.bv.$1$2$retry(new B.cFM(),A.aSD(),y.W))
x($,"dQi","cPy",()=>C.bv.Mf(0,new B.cDG(),A.aSD(),y.v,y.N))
x($,"dQD","Px",()=>C.bv.Mf(0,new B.cED(),A.aSD(),y.Y,y.N))})()};
(a=>{a["SRp42ii8NiBOG4OT9T4KFRkEUI8="]=a.current})($__dart_deferred_initializers__);