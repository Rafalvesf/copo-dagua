((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,C,B={
aVI(d){return B.dLr(d)},
dLr(d){var x=0,w=A.n(y.l),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i,h,g
var $async$aVI=A.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
r=$.P().b
r===$&&A.b()
x=7
return A.d(r.R("chat_groups").al(0,"*").V("id",d).c8(),$async$aVI)
case 7:s=f
if(s==null){v=null
x=1
break}r=A.a_(J.i(s,"id"))
q=A.w(J.i(s,"wedding_id"))
if(q==null)q=""
p=A.a_(J.i(s,"name"))
o=A.w(J.i(s,"last_message"))
n=J.i(s,"last_message_at")==null?null:A.da(A.a_(J.i(s,"last_message_at")))
m=A.w(J.i(s,"created_by"))
l=J.o(J.i(s,"is_direct"),!0)
k=J.o(J.i(s,"is_event_all"),!0)
j=A.w(J.i(s,"photo_url"))
i=A.w(J.i(s,"description"))
v=new A.hp(r,q,p,o,n,!1,m,l,k,j,i)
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
return A.m($async$aVI,w)},
fU:function fU(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cLD:function cLD(){},
cLC:function cLC(d,e){this.a=d
this.b=e},
cJu:function cJu(){},
cKs:function cKs(){}},D
J=c[1]
A=c[0]
C=c[2]
B=a.updateHolder(c[83],B)
D=c[224]
B.fU.prototype={
gaq(d){return this.b}}
var z=a.updateTypes(["D<t<fU>>(at,c)","D<a4<c,fU>>(at,c)"])
B.cLD.prototype={
$1(d){return this.aG0(d)},
aG0(d){var x=0,w=A.n(y.W),v,u,t,s,r,q,p,o,n,m,l
var $async$$1=A.j(function(e,f){if(e===1)return A.k(f,w)
for(;;)switch(x){case 0:A.vX(d)
u=$.P()
t=u.b
t===$&&A.b()
s=t.gbs().e.a
if((s==null?null:s.r)==null){v=D.qT
x=1
break}x=3
return A.d(t.R("chat_groups").al(0,"*").YT(0,"last_message_at",!1,!1),$async$$1)
case 3:r=f
t=u.b.R("chat_group_members").al(0,"group_id, last_read_at")
u=u.b.gbs().e.a
s=A.E(y.N,y.X)
m=q=y.P
l=J
x=4
return A.d(t.V("profile_id",(u==null?null:u.r).a),$async$$1)
case 4:m,u=l.bi(f,q),t=A.u(u),u=new A.ah(u,u.gA(u),t.i("ah<U.E>")),t=t.i("U.E")
case 5:if(!u.q()){x=6
break}p=u.d
if(p==null)p=t.a(p)
o=J.a6(p)
n=A.a_(o.h(p,"group_id"))
s.j(0,n,o.h(p,"last_read_at")==null?null:A.da(A.a_(o.h(p,"last_read_at"))))
x=5
break
case 6:u=A.a([],y.R)
for(t=J.bi(r,q),q=A.u(t),t=new A.ah(t,t.gA(t),q.i("ah<U.E>")),q=q.i("U.E");t.q();){p=t.d
if(p==null)p=q.a(p)
if(s.av(0,J.i(p,"id")))u.push(new B.cLC(p,s).$0())}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$1,w)},
$S:1345}
B.cLC.prototype={
$0(){var x,w,v,u="last_message_at",t=this.a,s=J.a6(t),r=s.h(t,u)==null?A.da(A.a_(s.h(t,"created_at"))):A.da(A.a_(s.h(t,u))),q=this.b.h(0,s.h(t,"id")),p=A.a_(s.h(t,"id")),o=A.w(s.h(t,"wedding_id"))
if(o==null)o=""
x=A.a_(s.h(t,"name"))
w=A.w(s.h(t,"last_message"))
if(s.h(t,u)!=null)v=q==null||r.h1(q)
else v=!1
return new A.hp(p,o,x,w,r,v,A.w(s.h(t,"created_by")),J.o(s.h(t,"is_direct"),!0),J.o(s.h(t,"is_event_all"),!0),A.w(s.h(t,"photo_url")),A.w(s.h(t,"description")))},
$S:470}
B.cJu.prototype={
$2(d,e){return this.aFB(d,e)},
aFB(d,e){var x=0,w=A.n(y.v),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&A.b()
u=y.z
o=y.j
x=3
return A.d(p.aF("event_chat_people",A.S(["p_wedding_id",e],y.N,u),u),$async$$2)
case 3:t=o.a(g)
u=A.a([],y.b)
for(p=J.bi(t,y.P),s=A.u(p),p=new A.ah(p,p.gA(p),s.i("ah<U.E>")),s=s.i("U.E");p.q();){r=p.d
if(r==null)r=s.a(r)
q=J.a6(r)
u.push(new B.fU(A.a_(q.h(r,"profile_id")),A.a_(q.h(r,"full_name")),A.w(q.h(r,"avatar_url")),A.a_(q.h(r,"role"))))}v=u
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
B.cKs.prototype={
$2(d,e){return this.aFR(d,e)},
aFR(d,e){var x=0,w=A.n(y.Y),v,u,t,s,r,q,p,o
var $async$$2=A.j(function(f,g){if(f===1)return A.k(g,w)
for(;;)switch(x){case 0:q=$.P().b
q===$&&A.b()
u=y.N
t=y.z
s=A.E(u,y.w)
p=J
o=y.j
x=3
return A.d(q.aF("chat_group_people",A.S(["p_group_id",e],u,t),t),$async$$2)
case 3:q=p.bi(o.a(g),y.P),u=A.u(q),q=new A.ah(q,q.gA(q),u.i("ah<U.E>")),u=u.i("U.E")
case 4:if(!q.q()){x=5
break}t=q.d
if(t==null)t=u.a(t)
r=J.a6(t)
s.j(0,A.a_(r.h(t,"profile_id")),new B.fU(A.a_(r.h(t,"profile_id")),A.a_(r.h(t,"full_name")),A.w(r.h(t,"avatar_url")),""))
x=4
break
case 5:v=s
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+1};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.fU,A.M)
x(B.cLD,A.bv)
x(B.cLC,A.bU)
w(A.cL,[B.cJu,B.cKs])})()
var y=(function rtii(){var x=A.B
return{w:x("fU"),R:x("r<hp>"),b:x("r<fU>"),W:x("t<hp>"),v:x("t<fU>"),j:x("t<@>"),Y:x("a4<c,fU>"),P:x("a4<c,@>"),N:x("c"),z:x("@"),l:x("hp?"),X:x("aa?")}})();(function constants(){var x=a.makeConstList
D.KA=new A.R(null,null,C.iB,null,null,null,C.z)
D.qT=x([],y.R)
D.Fs=x([],y.b)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e_h","QP",()=>C.bH.$1$2$retry(new B.cLD(),A.aVR(),y.W))
x($,"dZy","cVg",()=>C.bH.MV(0,new B.cJu(),A.aVR(),y.v,y.N))
x($,"dZU","QO",()=>C.bH.MV(0,new B.cKs(),A.aVR(),y.Y,y.N))})()};
(a=>{a["zVGDTDezww2fOROAGJuOBEoVlNI="]=a.current})($__dart_deferred_initializers__);