((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aVP(d){return B.dLO(d)},
dLO(d){var x=0,w=A.n(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aVP=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
x=7
return A.d(r.R("chat_groups").al(0,"*").V("id",d).c8(),$async$aVP)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.Y(J.i(s,"id"))
q=A.w(J.i(s,"wedding_id"))
if(q==null)q=""
p=A.Y(J.i(s,"name"))
o=A.w(J.i(s,"last_message"))
n=J.i(s,"last_message_at")==null?null:A.da(A.Y(J.i(s,"last_message_at")))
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
return A.m($async$aVP,w)},
fU:function fU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cLT:function cLT(){},
cLS:function cLS(d,e){this.a=d
this.b=e},
cJK:function cJK(){},
cKI:function cKI(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[82],B)
D=c[221]
B.fU.prototype={
gap(d){return this.b}}
var z=a.updateTypes(["D<t<fU>>(at,c)","D<a4<c,fU>>(at,c)"])
B.cLT.prototype={
$1(d){return this.aG2(d)},
aG2(d){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:A.vY(d)
u=$.P()
t=u.b
t===$&&A.b()
s=t.gbt().e.a
if((s==null?null:s.r)==null){v=D.qQ
x=1
break}x=3
return A.d(t.R("chat_groups").al(0,"*").YV(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.R("chat_group_members").al(0,"group_id, last_read_at")
u=u.b.gbt().e.a
s=A.F(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.V("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bf(f,q),t=A.u(u),u=new A.af(u,u.gA(u),t.i("af<U.E>")),t=t.i("U.E")
case 5:if(!u.q()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a6(p)
n=A.Y(o.h(p,"group_id"))
s.j(0,n,o.h(p,"last_read_at")==null?null:A.da(A.Y(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bf(r,q),q=A.u(t),t=new A.af(t,t.gA(t),q.i("af<U.E>")),q=q.i("U.E");t.q();){p=t.d
if(p==null)p=q.a(p)
if(s.av(0,J.i(p,"id")))u.push(new B.cLS(p,s).$0())}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1349}
B.cLS.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a6(t),r=s.h(t,u)==null?A.da(A.Y(s.h(t,"created_at"))):A.da(A.Y(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.Y(s.h(t,"id")),o=A.w(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.Y(s.h(t,"name"))
w=A.w(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.h2(q)
else v=!1
return new A.ho(p,o,x,w,r,v,A.w(s.h(t,"created_by")),J.o(s.h(t,"is_direct"),!0),J.o(s.h(t,"is_event_all"),!0),A.w(s.h(t,"photo_url")),A.w(s.h(t,"description")))},
$S:486}
B.cJK.prototype={
$2(d,e){return this.aFC(d,e)},
aFC(d,e){var x=0,w=A.n(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aE("event_chat_people",A.S(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bf(t,y.P),s=A.u(p),p=new A.af(p,p.gA(p),s.i("af<U.E>")),s=s.i("U.E");p.q();){r=p.d
if(r==null)r=s.a(r)
q=J.a6(r)
u.push(new B.fU(A.Y(q.h(r,"profile_id")),A.Y(q.h(r,"full_name")),A.w(q.h(r,"avatar_url")),A.Y(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cKI.prototype={
$2(d,e){return this.aFS(d,e)},
aFS(d,e){var x=0,w=A.n(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:q=$.P().b
q===$&&A.b()
u=y.N
t=y.z
s=A.F(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aE("chat_group_people",A.S(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bf(o.a(g),y.P),u=A.u(q),q=new A.af(q,q.gA(q),u.i("af<U.E>")),u=u.i("U.E")
case 4:if(!q.q()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a6(t)
s.j(0,A.Y(r.h(t,"profile_id")),new B.fU(A.Y(r.h(t,"profile_id")),A.Y(r.h(t,"full_name")),A.w(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.fU,A.N)
x(B.cLT,A.bx)
x(B.cLS,A.bQ)
w(A.cJ,[B.cJK,B.cKI])})()
var y=(function rtii(){var x=A.B
return{w:x("fU"),R:x("r<ho>"),b:x("r<fU>"),W:x("t<ho>"),v:x("t<fU>"),j:x("t<@>"),Y:x("a4<c,fU>"),P:x("a4<c,@>"),N:x("c"),z:x("@"),l:x("ho?"),X:x("aa?")}})();(function constants(){var x=a.makeConstList
D.qQ=x([],y.R)
D.Ft=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_F","QQ",()=>C.bz.$1$2$retry(new B.cLT(),A.aVY(),y.W))
x($,"dZV","cVy",()=>C.bz.MV(0,new B.cJK(),A.aVY(),y.v,y.N))
x($,"e_g","QP",()=>C.bz.MV(0,new B.cKI(),A.aVY(),y.Y,y.N))})()};
(a=>{a["Q2bz72MNgJAIrCu4cpRcGcTTSug="]=a.current})($__dart_deferred_initializers__);