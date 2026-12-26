((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aX3(d){return B.dRs(d)},
dRs(d){var x=0,w=A.n(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aX3=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
x=7
return A.d(r.S("chat_groups").ak(0,"*").U("id",d).cj(),$async$aX3)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.a0(J.i(s,"id"))
q=A.y(J.i(s,"wedding_id"))
if(q==null)q=""
p=A.a0(J.i(s,"name"))
o=A.y(J.i(s,"last_message"))
n=J.i(s,"last_message_at")==null?null:A.d6(A.a0(J.i(s,"last_message_at")))
m=A.y(J.i(s,"created_by"))
l=J.p(J.i(s,"is_direct"),!0)
k=J.p(J.i(s,"is_event_all"),!0)
j=A.y(J.i(s,"photo_url"))
i=A.y(J.i(s,"description"))
v=new A.hw(r,q,p,o,n,!1,m,l,k,j,i)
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
return A.m($async$aX3,w)},
fT:function fT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cQt:function cQt(){},
cQs:function cQs(d,e){this.a=d
this.b=e},
cOf:function cOf(){},
cPf:function cPf(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[80],B)
D=c[213]
B.fT.prototype={
gaq(d){return this.b}}
var z=a.updateTypes(["E<t<fT>>(aq,c)","E<a4<c,fT>>(aq,c)"])
B.cQt.prototype={
$1(d){return this.aH9(d)},
aH9(d){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:A.yE(d)
u=$.Q()
t=u.b
t===$&&A.b()
s=t.gbr().e.a
if((s==null?null:s.r)==null){v=D.rk
x=1
break}x=3
return A.d(t.S("chat_groups").ak(0,"*").Zw(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.S("chat_group_members").ak(0,"group_id, last_read_at")
u=u.b.gbr().e.a
s=A.G(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.U("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bg(f,q),t=A.v(u),u=new A.ab(u,u.gA(u),t.i("ab<W.E>")),t=t.i("W.E")
case 5:if(!u.q()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a7(p)
n=A.a0(o.h(p,"group_id"))
s.j(0,n,o.h(p,"last_read_at")==null?null:A.d6(A.a0(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bg(r,q),q=A.v(t),t=new A.ab(t,t.gA(t),q.i("ab<W.E>")),q=q.i("W.E");t.q();){p=t.d
if(p==null)p=q.a(p)
if(s.aw(0,J.i(p,"id")))u.push(new B.cQs(p,s).$0())}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1380}
B.cQs.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a7(t),r=s.h(t,u)==null?A.d6(A.a0(s.h(t,"created_at"))):A.d6(A.a0(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.a0(s.h(t,"id")),o=A.y(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.a0(s.h(t,"name"))
w=A.y(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.fV(q)
else v=!1
return new A.hw(p,o,x,w,r,v,A.y(s.h(t,"created_by")),J.p(s.h(t,"is_direct"),!0),J.p(s.h(t,"is_event_all"),!0),A.y(s.h(t,"photo_url")),A.y(s.h(t,"description")))},
$S:494}
B.cOf.prototype={
$2(d,e){return this.aGH(d,e)},
aGH(d,e){var x=0,w=A.n(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aG("event_chat_people",A.S(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bg(t,y.P),s=A.v(p),p=new A.ab(p,p.gA(p),s.i("ab<W.E>")),s=s.i("W.E");p.q();){r=p.d
if(r==null)r=s.a(r)
q=J.a7(r)
u.push(new B.fT(A.a0(q.h(r,"profile_id")),A.a0(q.h(r,"full_name")),A.y(q.h(r,"avatar_url")),A.a0(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cPf.prototype={
$2(d,e){return this.aGY(d,e)},
aGY(d,e){var x=0,w=A.n(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:q=$.Q().b
q===$&&A.b()
u=y.N
t=y.z
s=A.G(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aG("chat_group_people",A.S(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bg(o.a(g),y.P),u=A.v(q),q=new A.ab(q,q.gA(q),u.i("ab<W.E>")),u=u.i("W.E")
case 4:if(!q.q()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a7(t)
s.j(0,A.a0(r.h(t,"profile_id")),new B.fT(A.a0(r.h(t,"profile_id")),A.a0(r.h(t,"full_name")),A.y(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.fT,A.O)
x(B.cQt,A.bx)
x(B.cQs,A.bR)
w(A.cz,[B.cOf,B.cPf])})()
var y=(function rtii(){var x=A.A
return{w:x("fT"),R:x("r<hw>"),b:x("r<fT>"),W:x("t<hw>"),v:x("t<fT>"),j:x("t<@>"),Y:x("a4<c,fT>"),P:x("a4<c,@>"),N:x("c"),z:x("@"),l:x("hw?"),X:x("aa?")}})();(function constants(){var x=a.makeConstList
D.rk=x([],y.R)
D.FI=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e5A","R9",()=>C.bo.$1$2$retry(new B.cQt(),A.aXb(),y.W))
x($,"e4O","d_C",()=>C.bo.Nu(0,new B.cOf(),A.aXb(),y.v,y.N))
x($,"e5a","R7",()=>C.bo.Nu(0,new B.cPf(),A.aXb(),y.Y,y.N))})()};
(a=>{a["jRp/hqlrVLr6Cpx3tseHzojDJUs="]=a.current})($__dart_deferred_initializers__);