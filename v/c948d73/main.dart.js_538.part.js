((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aXr(d){return B.dSw(d)},
dSw(d){var x=0,w=A.n(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aXr=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
x=7
return A.d(r.S("chat_groups").aj(0,"*").U("id",d).ci(),$async$aXr)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.a_(J.i(s,"id"))
q=A.y(J.i(s,"wedding_id"))
if(q==null)q=""
p=A.a_(J.i(s,"name"))
o=A.y(J.i(s,"last_message"))
n=J.i(s,"last_message_at")==null?null:A.d6(A.a_(J.i(s,"last_message_at")))
m=A.y(J.i(s,"created_by"))
l=J.p(J.i(s,"is_direct"),!0)
k=J.p(J.i(s,"is_event_all"),!0)
j=A.y(J.i(s,"photo_url"))
i=A.y(J.i(s,"description"))
v=new A.hv(r,q,p,o,n,!1,m,l,k,j,i)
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
return A.m($async$aXr,w)},
fR:function fR(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cRe:function cRe(){},
cRd:function cRd(d,e){this.a=d
this.b=e},
cP1:function cP1(){},
cQ0:function cQ0(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[80],B)
D=c[210]
B.fR.prototype={
gaq(d){return this.b}}
var z=a.updateTypes(["E<t<fR>>(aq,c)","E<a5<c,fR>>(aq,c)"])
B.cRe.prototype={
$1(d){return this.aHj(d)},
aHj(d){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:A.yK(d)
u=$.Q()
t=u.b
t===$&&A.b()
s=t.gbo().e.a
if((s==null?null:s.r)==null){v=D.rn
x=1
break}x=3
return A.d(t.S("chat_groups").aj(0,"*").ZE(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.S("chat_group_members").aj(0,"group_id, last_read_at")
u=u.b.gbo().e.a
s=A.H(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.U("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bf(f,q),t=A.v(u),u=new A.ab(u,u.gA(u),t.i("ab<X.E>")),t=t.i("X.E")
case 5:if(!u.q()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a7(p)
n=A.a_(o.h(p,"group_id"))
s.j(0,n,o.h(p,"last_read_at")==null?null:A.d6(A.a_(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bf(r,q),q=A.v(t),t=new A.ab(t,t.gA(t),q.i("ab<X.E>")),q=q.i("X.E");t.q();){p=t.d
if(p==null)p=q.a(p)
if(s.aw(0,J.i(p,"id")))u.push(new B.cRd(p,s).$0())}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1393}
B.cRd.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a7(t),r=s.h(t,u)==null?A.d6(A.a_(s.h(t,"created_at"))):A.d6(A.a_(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.a_(s.h(t,"id")),o=A.y(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.a_(s.h(t,"name"))
w=A.y(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.fW(q)
else v=!1
return new A.hv(p,o,x,w,r,v,A.y(s.h(t,"created_by")),J.p(s.h(t,"is_direct"),!0),J.p(s.h(t,"is_event_all"),!0),A.y(s.h(t,"photo_url")),A.y(s.h(t,"description")))},
$S:487}
B.cP1.prototype={
$2(d,e){return this.aGR(d,e)},
aGR(d,e){var x=0,w=A.n(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aG("event_chat_people",A.S(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bf(t,y.P),s=A.v(p),p=new A.ab(p,p.gA(p),s.i("ab<X.E>")),s=s.i("X.E");p.q();){r=p.d
if(r==null)r=s.a(r)
q=J.a7(r)
u.push(new B.fR(A.a_(q.h(r,"profile_id")),A.a_(q.h(r,"full_name")),A.y(q.h(r,"avatar_url")),A.a_(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cQ0.prototype={
$2(d,e){return this.aH7(d,e)},
aH7(d,e){var x=0,w=A.n(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:q=$.Q().b
q===$&&A.b()
u=y.N
t=y.z
s=A.H(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aG("chat_group_people",A.S(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bf(o.a(g),y.P),u=A.v(q),q=new A.ab(q,q.gA(q),u.i("ab<X.E>")),u=u.i("X.E")
case 4:if(!q.q()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a7(t)
s.j(0,A.a_(r.h(t,"profile_id")),new B.fR(A.a_(r.h(t,"profile_id")),A.a_(r.h(t,"full_name")),A.y(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.fR,A.O)
x(B.cRe,A.bA)
x(B.cRd,A.bQ)
w(A.cA,[B.cP1,B.cQ0])})()
var y=(function rtii(){var x=A.C
return{w:x("fR"),R:x("r<hv>"),b:x("r<fR>"),W:x("t<hv>"),v:x("t<fR>"),j:x("t<@>"),Y:x("a5<c,fR>"),P:x("a5<c,@>"),N:x("c"),z:x("@"),l:x("hv?"),X:x("aa?")}})();(function constants(){var x=a.makeConstList
D.rn=x([],y.R)
D.FM=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e6H","Rk",()=>C.bn.$1$2$retry(new B.cRe(),A.aXz(),y.W))
x($,"e5V","d0B",()=>C.bn.NE(0,new B.cP1(),A.aXz(),y.v,y.N))
x($,"e6h","Ri",()=>C.bn.NE(0,new B.cQ0(),A.aXz(),y.Y,y.N))})()};
(a=>{a["BYI6/a2GLpWB74/HrDyuAmjZ5Jg="]=a.current})($__dart_deferred_initializers__);