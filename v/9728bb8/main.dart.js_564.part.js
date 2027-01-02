((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aZI(d){return B.dZA(d)},
dZA(d){var x=0,w=A.n(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aZI=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.R().b
r===$&&A.b()
x=7
return A.d(r.S("chat_groups").an(0,"*").U("id",d).cj(),$async$aZI)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.a1(J.i(s,"id"))
q=A.y(J.i(s,"wedding_id"))
if(q==null)q=""
p=A.a1(J.i(s,"name"))
o=A.y(J.i(s,"last_message"))
n=J.i(s,"last_message_at")==null?null:A.dg(A.a1(J.i(s,"last_message_at")))
m=A.y(J.i(s,"created_by"))
l=J.o(J.i(s,"is_direct"),!0)
k=J.o(J.i(s,"is_event_all"),!0)
j=A.y(J.i(s,"photo_url"))
i=A.y(J.i(s,"description"))
v=new A.hE(r,q,p,o,n,!1,m,l,k,j,i)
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
return A.m($async$aZI,w)},
h_:function h_(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cX4:function cX4(){},
cX3:function cX3(d,e){this.a=d
this.b=e},
cUS:function cUS(){},
cVR:function cVR(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[82],B)
D=c[220]
B.h_.prototype={
gav(d){return this.b}}
var z=a.updateTypes(["F<t<h_>>(aq,c)","F<a3<c,h_>>(aq,c)"])
B.cX4.prototype={
$1(d){return this.aJs(d)},
aJs(d){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:A.zr(d)
u=$.R()
t=u.b
t===$&&A.b()
s=t.gbr().e.a
if((s==null?null:s.r)==null){v=D.rK
x=1
break}x=3
return A.d(t.S("chat_groups").an(0,"*").a_s(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.S("chat_group_members").an(0,"group_id, last_read_at")
u=u.b.gbr().e.a
s=A.H(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.U("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bi(f,q),t=A.v(u),u=new A.ac(u,u.gA(u),t.i("ac<X.E>")),t=t.i("X.E")
case 5:if(!u.q()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a7(p)
n=A.a1(o.h(p,"group_id"))
s.j(0,n,o.h(p,"last_read_at")==null?null:A.dg(A.a1(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bi(r,q),q=A.v(t),t=new A.ac(t,t.gA(t),q.i("ac<X.E>")),q=q.i("X.E");t.q();){p=t.d
if(p==null)p=q.a(p)
if(s.aC(0,J.i(p,"id")))u.push(new B.cX3(p,s).$0())}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1406}
B.cX3.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a7(t),r=s.h(t,u)==null?A.dg(A.a1(s.h(t,"created_at"))):A.dg(A.a1(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.a1(s.h(t,"id")),o=A.y(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.a1(s.h(t,"name"))
w=A.y(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.fI(q)
else v=!1
return new A.hE(p,o,x,w,r,v,A.y(s.h(t,"created_by")),J.o(s.h(t,"is_direct"),!0),J.o(s.h(t,"is_event_all"),!0),A.y(s.h(t,"photo_url")),A.y(s.h(t,"description")))},
$S:508}
B.cUS.prototype={
$2(d,e){return this.aJ_(d,e)},
aJ_(d,e){var x=0,w=A.n(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=$.R().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aI("event_chat_people",A.S(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bi(t,y.P),s=A.v(p),p=new A.ac(p,p.gA(p),s.i("ac<X.E>")),s=s.i("X.E");p.q();){r=p.d
if(r==null)r=s.a(r)
q=J.a7(r)
u.push(new B.h_(A.a1(q.h(r,"profile_id")),A.a1(q.h(r,"full_name")),A.y(q.h(r,"avatar_url")),A.a1(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cVR.prototype={
$2(d,e){return this.aJg(d,e)},
aJg(d,e){var x=0,w=A.n(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:q=$.R().b
q===$&&A.b()
u=y.N
t=y.z
s=A.H(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aI("chat_group_people",A.S(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bi(o.a(g),y.P),u=A.v(q),q=new A.ac(q,q.gA(q),u.i("ac<X.E>")),u=u.i("X.E")
case 4:if(!q.q()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a7(t)
s.j(0,A.a1(r.h(t,"profile_id")),new B.h_(A.a1(r.h(t,"profile_id")),A.a1(r.h(t,"full_name")),A.y(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.h_,A.O)
x(B.cX4,A.bA)
x(B.cX3,A.bQ)
w(A.cs,[B.cUS,B.cVR])})()
var y=(function rtii(){var x=A.B
return{w:x("h_"),R:x("r<hE>"),b:x("r<h_>"),W:x("t<hE>"),v:x("t<h_>"),j:x("t<@>"),Y:x("a3<c,h_>"),P:x("a3<c,@>"),N:x("c"),z:x("@"),l:x("hE?"),X:x("aa?")}})();(function constants(){var x=a.makeConstList
D.rK=x([],y.R)
D.Gq=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"ee2","Sd",()=>C.bp.$1$2$retry(new B.cX4(),A.aZR(),y.W))
x($,"edg","d6C",()=>C.bp.On(0,new B.cUS(),A.aZR(),y.v,y.N))
x($,"edD","Sb",()=>C.bp.On(0,new B.cVR(),A.aZR(),y.Y,y.N))})()};
(a=>{a["6zcjqtFIchN41KfmxTLGpoegd2s="]=a.current})($__dart_deferred_initializers__);