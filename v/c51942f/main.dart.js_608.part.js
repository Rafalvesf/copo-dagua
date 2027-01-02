((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
b08(d){return B.e5b(d)},
e5b(d){var x=0,w=A.n(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$b08=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
x=7
return A.d(r.R("chat_groups").ak(0,"*").T("id",d).c6(),$async$b08)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.a0(J.i(s,"id"))
q=A.y(J.i(s,"wedding_id"))
if(q==null)q=""
p=A.a0(J.i(s,"name"))
o=A.y(J.i(s,"last_message"))
n=J.i(s,"last_message_at")==null?null:A.dl(A.a0(J.i(s,"last_message_at")))
m=A.y(J.i(s,"created_by"))
l=J.p(J.i(s,"is_direct"),!0)
k=J.p(J.i(s,"is_event_all"),!0)
j=A.y(J.i(s,"photo_url"))
i=A.y(J.i(s,"description"))
v=new A.hH(r,q,p,o,n,!1,m,l,k,j,i)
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
return A.m($async$b08,w)},
h7:function h7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d1s:function d1s(){},
d1r:function d1r(d,e){this.a=d
this.b=e},
d_a:function d_a(){},
d09:function d09(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[88],B)
D=c[238]
B.h7.prototype={
gaw(d){return this.b}}
var z=a.updateTypes(["E<r<h7>>(al,c)","E<a2<c,h7>>(al,c)"])
B.d1s.prototype={
$1(d){return this.aKR(d)},
aKR(d){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:A.zO(d)
u=$.Q()
t=u.b
t===$&&A.b()
s=t.gbj().e.a
if((s==null?null:s.r)==null){v=D.t6
x=1
break}x=3
return A.d(t.R("chat_groups").ak(0,"*").a0m(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.R("chat_group_members").ak(0,"group_id, last_read_at")
u=u.b.gbj().e.a
s=A.I(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.T("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bi(f,q),t=A.w(u),u=new A.ae(u,u.gA(u),t.i("ae<X.E>")),t=t.i("X.E")
case 5:if(!u.q()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a7(p)
n=A.a0(o.h(p,"group_id"))
s.j(0,n,o.h(p,"last_read_at")==null?null:A.dl(A.a0(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bi(r,q),q=A.w(t),t=new A.ae(t,t.gA(t),q.i("ae<X.E>")),q=q.i("X.E");t.q();){p=t.d
if(p==null)p=q.a(p)
if(s.aB(0,J.i(p,"id")))u.push(new B.d1r(p,s).$0())}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1419}
B.d1r.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a7(t),r=s.h(t,u)==null?A.dl(A.a0(s.h(t,"created_at"))):A.dl(A.a0(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.a0(s.h(t,"id")),o=A.y(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.a0(s.h(t,"name"))
w=A.y(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.fJ(q)
else v=!1
return new A.hH(p,o,x,w,r,v,A.y(s.h(t,"created_by")),J.p(s.h(t,"is_direct"),!0),J.p(s.h(t,"is_event_all"),!0),A.y(s.h(t,"photo_url")),A.y(s.h(t,"description")))},
$S:509}
B.d_a.prototype={
$2(d,e){return this.aKm(d,e)},
aKm(d,e){var x=0,w=A.n(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aF("event_chat_people",A.T(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bi(t,y.P),s=A.w(p),p=new A.ae(p,p.gA(p),s.i("ae<X.E>")),s=s.i("X.E");p.q();){r=p.d
if(r==null)r=s.a(r)
q=J.a7(r)
u.push(new B.h7(A.a0(q.h(r,"profile_id")),A.a0(q.h(r,"full_name")),A.y(q.h(r,"avatar_url")),A.a0(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.d09.prototype={
$2(d,e){return this.aKD(d,e)},
aKD(d,e){var x=0,w=A.n(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:q=$.Q().b
q===$&&A.b()
u=y.N
t=y.z
s=A.I(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aF("chat_group_people",A.T(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bi(o.a(g),y.P),u=A.w(q),q=new A.ae(q,q.gA(q),u.i("ae<X.E>")),u=u.i("X.E")
case 4:if(!q.q()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a7(t)
s.j(0,A.a0(r.h(t,"profile_id")),new B.h7(A.a0(r.h(t,"profile_id")),A.a0(r.h(t,"full_name")),A.y(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.h7,A.O)
x(B.d1s,A.bt)
x(B.d1r,A.bN)
w(A.cj,[B.d_a,B.d09])})()
var y=(function rtii(){var x=A.A
return{w:x("h7"),R:x("q<hH>"),b:x("q<h7>"),W:x("r<hH>"),v:x("r<h7>"),j:x("r<@>"),Y:x("a2<c,h7>"),P:x("a2<c,@>"),N:x("c"),z:x("@"),l:x("hH?"),X:x("a9?")}})();(function constants(){var x=a.makeConstList
D.t6=x([],y.R)
D.GR=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ekO","SS",()=>C.bl.$1$2$retry(new B.d1s(),A.b0h(),y.W))
x($,"ek_","dcx",()=>C.bl.OY(0,new B.d_a(),A.b0h(),y.v,y.N))
x($,"ekm","SQ",()=>C.bl.OY(0,new B.d09(),A.b0h(),y.Y,y.N))})()};
(a=>{a["53ft13WazJqlfB1ZBmpZb+JD+yk="]=a.current})($__dart_deferred_initializers__);