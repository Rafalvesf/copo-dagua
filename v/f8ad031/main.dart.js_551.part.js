((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aVW(d){return B.dMo(d)},
dMo(d){var x=0,w=A.n(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aVW=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.O().b
r===$&&A.b()
x=7
return A.d(r.R("chat_groups").aj(0,"*").V("id",d).c8(),$async$aVW)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.X(J.i(s,"id"))
q=A.w(J.i(s,"wedding_id"))
if(q==null)q=""
p=A.X(J.i(s,"name"))
o=A.w(J.i(s,"last_message"))
n=J.i(s,"last_message_at")==null?null:A.da(A.X(J.i(s,"last_message_at")))
m=A.w(J.i(s,"created_by"))
l=J.o(J.i(s,"is_direct"),!0)
k=J.o(J.i(s,"is_event_all"),!0)
j=A.w(J.i(s,"photo_url"))
i=A.w(J.i(s,"description"))
v=new A.ho(r,q,p,o,n,!1,m,l,k,j,i)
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
return A.m($async$aVW,w)},
fU:function fU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cMm:function cMm(){},
cMl:function cMl(d,e){this.a=d
this.b=e},
cKb:function cKb(){},
cL9:function cL9(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[82],B)
D=c[221]
B.fU.prototype={
gao(d){return this.b}}
var z=a.updateTypes(["D<t<fU>>(ar,c)","D<a4<c,fU>>(ar,c)"])
B.cMm.prototype={
$1(d){return this.aG4(d)},
aG4(d){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:A.w0(d)
u=$.O()
t=u.b
t===$&&A.b()
s=t.gbs().e.a
if((s==null?null:s.r)==null){v=D.qV
x=1
break}x=3
return A.d(t.R("chat_groups").aj(0,"*").YU(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.R("chat_group_members").aj(0,"group_id, last_read_at")
u=u.b.gbs().e.a
s=A.F(y.N,y.X)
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
s.j(0,n,o.h(p,"last_read_at")==null?null:A.da(A.X(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bd(r,q),q=A.u(t),t=new A.af(t,t.gA(t),q.i("af<U.E>")),q=q.i("U.E");t.q();){p=t.d
if(p==null)p=q.a(p)
if(s.av(0,J.i(p,"id")))u.push(new B.cMl(p,s).$0())}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1351}
B.cMl.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a6(t),r=s.h(t,u)==null?A.da(A.X(s.h(t,"created_at"))):A.da(A.X(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.X(s.h(t,"id")),o=A.w(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.X(s.h(t,"name"))
w=A.w(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.fN(q)
else v=!1
return new A.ho(p,o,x,w,r,v,A.w(s.h(t,"created_by")),J.o(s.h(t,"is_direct"),!0),J.o(s.h(t,"is_event_all"),!0),A.w(s.h(t,"photo_url")),A.w(s.h(t,"description")))},
$S:474}
B.cKb.prototype={
$2(d,e){return this.aFD(d,e)},
aFD(d,e){var x=0,w=A.n(y.v),v,u,t,s,r,q,p,o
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
u.push(new B.fU(A.X(q.h(r,"profile_id")),A.X(q.h(r,"full_name")),A.w(q.h(r,"avatar_url")),A.X(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cL9.prototype={
$2(d,e){return this.aFT(d,e)},
aFT(d,e){var x=0,w=A.n(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:q=$.O().b
q===$&&A.b()
u=y.N
t=y.z
s=A.F(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aE("chat_group_people",A.S(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bd(o.a(g),y.P),u=A.u(q),q=new A.af(q,q.gA(q),u.i("af<U.E>")),u=u.i("U.E")
case 4:if(!q.q()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a6(t)
s.j(0,A.X(r.h(t,"profile_id")),new B.fU(A.X(r.h(t,"profile_id")),A.X(r.h(t,"full_name")),A.w(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.fU,A.N)
x(B.cMm,A.by)
x(B.cMl,A.bR)
w(A.cJ,[B.cKb,B.cL9])})()
var y=(function rtii(){var x=A.C
return{w:x("fU"),R:x("r<ho>"),b:x("r<fU>"),W:x("t<ho>"),v:x("t<fU>"),j:x("t<@>"),Y:x("a4<c,fU>"),P:x("a4<c,@>"),N:x("c"),z:x("@"),l:x("ho?"),X:x("aa?")}})();(function constants(){var x=a.makeConstList
D.qV=x([],y.R)
D.Fv=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0g","QS",()=>C.bu.$1$2$retry(new B.cMm(),A.aW4(),y.W))
x($,"e_v","cW3",()=>C.bu.MW(0,new B.cKb(),A.aW4(),y.v,y.N))
x($,"e_R","QR",()=>C.bu.MW(0,new B.cL9(),A.aW4(),y.Y,y.N))})()};
(a=>{a["Y4Io6wZL22ZIyu6aIMWLDY5hcuE="]=a.current})($__dart_deferred_initializers__);