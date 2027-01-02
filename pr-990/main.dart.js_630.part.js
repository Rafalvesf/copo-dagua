((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aYF(d){return B.e_v(d)},
e_v(d){var x=0,w=A.m(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aYF=A.i(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.M().b
r===$&&A.b()
x=7
return A.d(r.S("chat_groups").ai(0,"*").V("id",d).c0(),$async$aYF)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.a0(J.h(s,"id"))
q=A.x(J.h(s,"wedding_id"))
if(q==null)q=""
p=A.a0(J.h(s,"name"))
o=A.x(J.h(s,"last_message"))
n=J.h(s,"last_message_at")==null?null:A.dm(A.a0(J.h(s,"last_message_at")))
m=A.x(J.h(s,"created_by"))
l=J.p(J.h(s,"is_direct"),!0)
k=J.p(J.h(s,"is_event_all"),!0)
j=A.x(J.h(s,"photo_url"))
i=A.x(J.h(s,"description"))
v=new A.hz(r,q,p,o,n,!1,m,l,k,j,i)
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
return A.l($async$aYF,w)},
h4:function h4(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cZ0:function cZ0(){},
cZ_:function cZ_(d,e){this.a=d
this.b=e},
cWN:function cWN(){},
cXM:function cXM(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[90],B)
D=c[244]
B.h4.prototype={}
var z=a.updateTypes(["F<r<h4>>(ak,c)","F<a4<c,h4>>(ak,c)"])
B.cZ0.prototype={
$1(d){return this.aJl(d)},
aJl(d){var x=0,w=A.m(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.i(function(e,f){if(e===1)return A.j(f,w)
for(;;)switch(x){case 0:A.zg(d)
u=$.M()
t=u.b
t===$&&A.b()
s=t.gbe().e.a
if((s==null?null:s.r)==null){v=D.t1
x=1
break}x=3
return A.d(t.S("chat_groups").ai(0,"*").a_A(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.S("chat_group_members").ai(0,"group_id, last_read_at")
u=u.b.gbe().e.a
s=A.P(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.V("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.ba(f,q),t=A.v(u),u=new A.ab(u,u.gA(u),t.i("ab<X.E>")),t=t.i("X.E")
case 5:if(!u.q()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a6(p)
n=A.a0(o.h(p,"group_id"))
s.k(0,n,o.h(p,"last_read_at")==null?null:A.dm(A.a0(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.ba(r,q),q=A.v(t),t=new A.ab(t,t.gA(t),q.i("ab<X.E>")),q=q.i("X.E");t.q();){p=t.d
if(p==null)p=q.a(p)
if(s.aB(0,J.h(p,"id")))u.push(new B.cZ_(p,s).$0())}v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$1,w)},
$S:1349}
B.cZ_.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a6(t),r=s.h(t,u)==null?A.dm(A.a0(s.h(t,"created_at"))):A.dm(A.a0(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.a0(s.h(t,"id")),o=A.x(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.a0(s.h(t,"name"))
w=A.x(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.fN(q)
else v=!1
return new A.hz(p,o,x,w,r,v,A.x(s.h(t,"created_by")),J.p(s.h(t,"is_direct"),!0),J.p(s.h(t,"is_event_all"),!0),A.x(s.h(t,"photo_url")),A.x(s.h(t,"description")))},
$S:506}
B.cWN.prototype={
$2(d,e){return this.aIR(d,e)},
aIR(d,e){var x=0,w=A.m(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:p=$.M().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.az("event_chat_people",A.U(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.ba(t,y.P),s=A.v(p),p=new A.ab(p,p.gA(p),s.i("ab<X.E>")),s=s.i("X.E");p.q();){r=p.d
if(r==null)r=s.a(r)
q=J.a6(r)
u.push(new B.h4(A.a0(q.h(r,"profile_id")),A.a0(q.h(r,"full_name")),A.x(q.h(r,"avatar_url")),A.a0(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$2,w)},
$S:z+0}
B.cXM.prototype={
$2(d,e){return this.aJ7(d,e)},
aJ7(d,e){var x=0,w=A.m(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.i(function(f,g){if(f===1)return A.j(g,w)
for(;;)switch(x){case 0:q=$.M().b
q===$&&A.b()
u=y.N
t=y.z
s=A.P(u,y.w)
p=J
o=y.j
x=3
return A.d(q.az("chat_group_people",A.U(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.ba(o.a(g),y.P),u=A.v(q),q=new A.ab(q,q.gA(q),u.i("ab<X.E>")),u=u.i("X.E")
case 4:if(!q.q()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a6(t)
s.k(0,A.a0(r.h(t,"profile_id")),new B.h4(A.a0(r.h(t,"profile_id")),A.a0(r.h(t,"full_name")),A.x(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.k(v,w)}})
return A.l($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.h4,A.R)
x(B.cZ0,A.bo)
x(B.cZ_,A.bN)
w(A.cf,[B.cWN,B.cXM])})()
var y=(function rtii(){var x=A.A
return{w:x("h4"),R:x("o<hz>"),b:x("o<h4>"),W:x("r<hz>"),v:x("r<h4>"),j:x("r<@>"),Y:x("a4<c,h4>"),P:x("a4<c,@>"),N:x("c"),z:x("@"),l:x("hz?"),X:x("a8?")}})();(function constants(){var x=a.makeConstList
D.t1=x([],y.R)
D.GD=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eef","RZ",()=>C.bh.$1$2$retry(new B.cZ0(),A.aYN(),y.W))
x($,"edu","d9g",()=>C.bh.O9(0,new B.cWN(),A.aYN(),y.v,y.N))
x($,"edQ","RY",()=>C.bh.O9(0,new B.cXM(),A.aYN(),y.Y,y.N))})()};
(a=>{a["4YW49MrOFWvE9Gr4kekkjaNH9rE="]=a.current})($__dart_deferred_initializers__);