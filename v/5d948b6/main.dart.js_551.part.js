((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aXB(d){return B.dTC(d)},
dTC(d){var x=0,w=A.n(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aXB=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.Q().b
r===$&&A.b()
x=7
return A.d(r.S("chat_groups").ak(0,"*").U("id",d).cg(),$async$aXB)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.a_(J.i(s,"id"))
q=A.y(J.i(s,"wedding_id"))
if(q==null)q=""
p=A.a_(J.i(s,"name"))
o=A.y(J.i(s,"last_message"))
n=J.i(s,"last_message_at")==null?null:A.de(A.a_(J.i(s,"last_message_at")))
m=A.y(J.i(s,"created_by"))
l=J.o(J.i(s,"is_direct"),!0)
k=J.o(J.i(s,"is_event_all"),!0)
j=A.y(J.i(s,"photo_url"))
i=A.y(J.i(s,"description"))
v=new A.hx(r,q,p,o,n,!1,m,l,k,j,i)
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
return A.m($async$aXB,w)},
fP:function fP(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cSb:function cSb(){},
cSa:function cSa(d,e){this.a=d
this.b=e},
cPZ:function cPZ(){},
cQY:function cQY(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[81],B)
D=c[215]
B.fP.prototype={
gaq(d){return this.b}}
var z=a.updateTypes(["E<t<fP>>(aq,c)","E<a4<c,fP>>(aq,c)"])
B.cSb.prototype={
$1(d){return this.aHm(d)},
aHm(d){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:A.yR(d)
u=$.Q()
t=u.b
t===$&&A.b()
s=t.gbo().e.a
if((s==null?null:s.r)==null){v=D.rv
x=1
break}x=3
return A.d(t.S("chat_groups").ak(0,"*").ZL(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.S("chat_group_members").ak(0,"group_id, last_read_at")
u=u.b.gbo().e.a
s=A.H(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.U("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bg(f,q),t=A.v(u),u=new A.ab(u,u.gA(u),t.i("ab<X.E>")),t=t.i("X.E")
case 5:if(!u.q()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a7(p)
n=A.a_(o.h(p,"group_id"))
s.j(0,n,o.h(p,"last_read_at")==null?null:A.de(A.a_(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bg(r,q),q=A.v(t),t=new A.ab(t,t.gA(t),q.i("ab<X.E>")),q=q.i("X.E");t.q();){p=t.d
if(p==null)p=q.a(p)
if(s.aw(0,J.i(p,"id")))u.push(new B.cSa(p,s).$0())}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1389}
B.cSa.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a7(t),r=s.h(t,u)==null?A.de(A.a_(s.h(t,"created_at"))):A.de(A.a_(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.a_(s.h(t,"id")),o=A.y(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.a_(s.h(t,"name"))
w=A.y(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.fK(q)
else v=!1
return new A.hx(p,o,x,w,r,v,A.y(s.h(t,"created_by")),J.o(s.h(t,"is_direct"),!0),J.o(s.h(t,"is_event_all"),!0),A.y(s.h(t,"photo_url")),A.y(s.h(t,"description")))},
$S:501}
B.cPZ.prototype={
$2(d,e){return this.aGU(d,e)},
aGU(d,e){var x=0,w=A.n(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aF("event_chat_people",A.S(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bg(t,y.P),s=A.v(p),p=new A.ab(p,p.gA(p),s.i("ab<X.E>")),s=s.i("X.E");p.q();){r=p.d
if(r==null)r=s.a(r)
q=J.a7(r)
u.push(new B.fP(A.a_(q.h(r,"profile_id")),A.a_(q.h(r,"full_name")),A.y(q.h(r,"avatar_url")),A.a_(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cQY.prototype={
$2(d,e){return this.aHa(d,e)},
aHa(d,e){var x=0,w=A.n(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:q=$.Q().b
q===$&&A.b()
u=y.N
t=y.z
s=A.H(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aF("chat_group_people",A.S(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bg(o.a(g),y.P),u=A.v(q),q=new A.ab(q,q.gA(q),u.i("ab<X.E>")),u=u.i("X.E")
case 4:if(!q.q()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a7(t)
s.j(0,A.a_(r.h(t,"profile_id")),new B.fP(A.a_(r.h(t,"profile_id")),A.a_(r.h(t,"full_name")),A.y(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.fP,A.O)
x(B.cSb,A.bw)
x(B.cSa,A.bP)
w(A.cq,[B.cPZ,B.cQY])})()
var y=(function rtii(){var x=A.A
return{w:x("fP"),R:x("r<hx>"),b:x("r<fP>"),W:x("t<hx>"),v:x("t<fP>"),j:x("t<@>"),Y:x("a4<c,fP>"),P:x("a4<c,@>"),N:x("c"),z:x("@"),l:x("hx?"),X:x("aa?")}})();(function constants(){var x=a.makeConstList
D.rv=x([],y.R)
D.FX=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e7N","Rq",()=>C.bp.$1$2$retry(new B.cSb(),A.aXK(),y.W))
x($,"e70","d1D",()=>C.bp.NI(0,new B.cPZ(),A.aXK(),y.v,y.N))
x($,"e7n","Ro",()=>C.bp.NI(0,new B.cQY(),A.aXK(),y.Y,y.N))})()};
(a=>{a["kF83sNmuKNT/4M9GRqjyJqzk0ew="]=a.current})($__dart_deferred_initializers__);