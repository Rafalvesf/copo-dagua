((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aZU(d){return B.e_j(d)},
e_j(d){var x=0,w=A.n(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aZU=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.R().b
r===$&&A.b()
x=7
return A.d(r.S("chat_groups").am(0,"*").U("id",d).cj(),$async$aZU)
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
l=J.p(J.i(s,"is_direct"),!0)
k=J.p(J.i(s,"is_event_all"),!0)
j=A.y(J.i(s,"photo_url"))
i=A.y(J.i(s,"description"))
v=new A.hF(r,q,p,o,n,!1,m,l,k,j,i)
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
return A.m($async$aZU,w)},
h1:function h1(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cXH:function cXH(){},
cXG:function cXG(d,e){this.a=d
this.b=e},
cVu:function cVu(){},
cWt:function cWt(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[83],B)
D=c[222]
B.h1.prototype={
gav(d){return this.b}}
var z=a.updateTypes(["G<t<h1>>(aq,c)","G<a3<c,h1>>(aq,c)"])
B.cXH.prototype={
$1(d){return this.aJv(d)},
aJv(d){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:A.zt(d)
u=$.R()
t=u.b
t===$&&A.b()
s=t.gbo().e.a
if((s==null?null:s.r)==null){v=D.rP
x=1
break}x=3
return A.d(t.S("chat_groups").am(0,"*").a_w(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.S("chat_group_members").am(0,"group_id, last_read_at")
u=u.b.gbo().e.a
s=A.H(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.U("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bh(f,q),t=A.v(u),u=new A.ac(u,u.gA(u),t.i("ac<X.E>")),t=t.i("X.E")
case 5:if(!u.q()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a7(p)
n=A.a1(o.h(p,"group_id"))
s.j(0,n,o.h(p,"last_read_at")==null?null:A.dg(A.a1(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bh(r,q),q=A.v(t),t=new A.ac(t,t.gA(t),q.i("ac<X.E>")),q=q.i("X.E");t.q();){p=t.d
if(p==null)p=q.a(p)
if(s.aC(0,J.i(p,"id")))u.push(new B.cXG(p,s).$0())}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1408}
B.cXG.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a7(t),r=s.h(t,u)==null?A.dg(A.a1(s.h(t,"created_at"))):A.dg(A.a1(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.a1(s.h(t,"id")),o=A.y(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.a1(s.h(t,"name"))
w=A.y(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.fJ(q)
else v=!1
return new A.hF(p,o,x,w,r,v,A.y(s.h(t,"created_by")),J.p(s.h(t,"is_direct"),!0),J.p(s.h(t,"is_event_all"),!0),A.y(s.h(t,"photo_url")),A.y(s.h(t,"description")))},
$S:508}
B.cVu.prototype={
$2(d,e){return this.aJ2(d,e)},
aJ2(d,e){var x=0,w=A.n(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=$.R().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aH("event_chat_people",A.S(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bh(t,y.P),s=A.v(p),p=new A.ac(p,p.gA(p),s.i("ac<X.E>")),s=s.i("X.E");p.q();){r=p.d
if(r==null)r=s.a(r)
q=J.a7(r)
u.push(new B.h1(A.a1(q.h(r,"profile_id")),A.a1(q.h(r,"full_name")),A.y(q.h(r,"avatar_url")),A.a1(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cWt.prototype={
$2(d,e){return this.aJj(d,e)},
aJj(d,e){var x=0,w=A.n(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:q=$.R().b
q===$&&A.b()
u=y.N
t=y.z
s=A.H(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aH("chat_group_people",A.S(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bh(o.a(g),y.P),u=A.v(q),q=new A.ac(q,q.gA(q),u.i("ac<X.E>")),u=u.i("X.E")
case 4:if(!q.q()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a7(t)
s.j(0,A.a1(r.h(t,"profile_id")),new B.h1(A.a1(r.h(t,"profile_id")),A.a1(r.h(t,"full_name")),A.y(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.h1,A.O)
x(B.cXH,A.by)
x(B.cXG,A.bP)
w(A.cr,[B.cVu,B.cWt])})()
var y=(function rtii(){var x=A.A
return{w:x("h1"),R:x("r<hF>"),b:x("r<h1>"),W:x("t<hF>"),v:x("t<h1>"),j:x("t<@>"),Y:x("a3<c,h1>"),P:x("a3<c,@>"),N:x("c"),z:x("@"),l:x("hF?"),X:x("aa?")}})();(function constants(){var x=a.makeConstList
D.rP=x([],y.R)
D.Gt=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eeM","Sg",()=>C.bo.$1$2$retry(new B.cXH(),A.b_2(),y.W))
x($,"ee_","d7j",()=>C.bo.Oq(0,new B.cVu(),A.b_2(),y.v,y.N))
x($,"eem","Se",()=>C.bo.Oq(0,new B.cWt(),A.b_2(),y.Y,y.N))})()};
(a=>{a["GCzKOf432d9/jylt1pTkcWbN3n4="]=a.current})($__dart_deferred_initializers__);