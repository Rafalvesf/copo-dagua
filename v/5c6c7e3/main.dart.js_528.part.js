((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dK3(d){var x=B.f7(new B.eA(new B.a7(Q.WT,new A.cI9(d),y.A),new A.cIa(),y.U))
return x},
cI9:function cI9(d){this.a=d},
cIa:function cIa(){},
dzD(){return new A.aad(null)},
aQY:function aQY(d,e){this.a=d
this.b=e},
aad:function aad(d){this.a=d},
aQX:function aQX(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cA7:function cA7(d){this.a=d},
czW:function czW(){},
czX:function czX(){},
czY:function czY(){},
cA6:function cA6(){},
czZ:function czZ(d,e){this.a=d
this.b=e},
cA_:function cA_(d){this.a=d},
czV:function czV(d){this.a=d},
cA0:function cA0(d){this.a=d},
czU:function czU(d){this.a=d},
cA1:function cA1(d,e){this.a=d
this.b=e},
cA2:function cA2(){},
cA3:function cA3(){},
cA4:function cA4(d,e){this.a=d
this.b=e},
cA5:function cA5(d,e){this.a=d
this.b=e},
czT:function czT(){},
aKi:function aKi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
P8:function P8(d){this.a=d},
aKj:function aKj(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cce:function cce(d){this.a=d},
ccd:function ccd(d,e){this.a=d
this.b=e},
ccf:function ccf(d){this.a=d},
ccc:function ccc(d,e){this.a=d
this.b=e},
ccg:function ccg(d,e){this.a=d
this.b=e},
ccb:function ccb(d){this.a=d},
ag8:function ag8(d){this.a=d},
ck8:function ck8(){},
ck9:function ck9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ck7:function ck7(d){this.a=d},
dFw(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dK3(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
ddO(d,e,f){var x,w=B.dy(e,0,null)
if(w.gdd(w)==="/partners"){x=w.gem().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ag("/partners",new N.Lx(x,!1),y.X)
return}B.ae(d).ag(e,null,y.X)},
Qt(d,e,f){return A.dMT(d,e,f)},
dMT(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qt=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a1(0,$.zk().gb2(),y.I)
if(!f.ax)j.NA(f.a)
q=f.r
x=q==="parceiros"&&C.f.b1(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a1(0,$.cq(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aW1(s,p),$async$Qt)
case 11:r=h
if(d.e!=null){p=r.a
B.ae(d).ag("/chat/"+p,r,y.X)}x=1
break
u=2
x=10
break
case 8:u=7
i=t.pop()
x=10
break
case 7:x=2
break
case 10:case 6:case 4:p=f.ay
x=q==="pagamentos"&&p!=null?12:13
break
case 12:x=d.e!=null?14:15
break
case 14:x=16
return B.d(B.rE(d,e,p,null,null,null),$async$Qt)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a1(0,$.dnC().gdO(),y.e),$async$Qt)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dFw(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9r||l==null?18:19
break
case 18:x=20
return B.d(B.bP(null,new A.cM3(f,l),!1,d,!0,!1,null,y.N),$async$Qt)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EV(f.a),$async$Qt)
case 24:if(d.e!=null)d.O(y.q).f.a4(B.c8(null,null,null,null,null,C.y,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.ddO(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9q)j.Wi(f.a)
A.ddO(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qt,w)},
cTW:function cTW(){},
cM3:function cM3(d,e){this.a=d
this.b=e},
cM0:function cM0(d){this.a=d},
cM1:function cM1(d){this.a=d},
cM2:function cM2(d){this.a=d},
aW1(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aW1=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").al(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e7(0),$async$aW1)
case 3:u=g
p=J.a6(u)
t=B.Z(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.qc(d,t),$async$aW1)
case 4:r=g
p=s==null
q=B.w(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eC(r,q,t,B.w(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.j3)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aW1,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[163]
E=c[148]
K=c[182]
G=c[157]
L=c[340]
M=c[123]
N=c[135]
H=c[85]
O=c[247]
A=a.updateHolder(c[52],A)
D=c[409]
P=c[78]
Q=c[410]
A.aQY.prototype={
I(){return"_TasksTab."+this.b}}
A.aad.prototype={
P(){return new A.aQX(D.Ah)}}
A.aQX.prototype={
ae(){this.aq()
B.jJ(new A.cA7(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().G($.zk(),y.z),e=B.U(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.czW(),a1))
C.e.cI(e,new A.czX())
x=f.b
w=x.length+new B.a7(d,new A.czY(),a1).gA(0)
v=w+e.length
u=new A.cA6()
t=y.p
s=B.a([new B.qN(new A.czZ(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.es("Por fazer",r===D.Ah,w,new A.cA_(h),g),new B.es("Feito",r===D.acY,e.length,new A.cA0(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pw(s,g),D.aHm,new K.me(r,16,!1,g),B.vm(g,g,"O vosso plano",C.hL,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Ah){e=B.a([D.cnB,D.aGX],t)
if(x.length===0)e.push(D.aGN)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9s?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gJ(C.f.eL(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a0(k,", ")
i=n.ax?g:D.aHa
s.push(new B.io(D.aGL,n.e,k,i,!0,new A.cA1(h,n),!1,g))}e.push(B.eR(s,0))}e.push(D.aGW)
e.push(D.bKl)
x=B.a([],t)
if(!new B.a7(d,new A.cA2(),a1).gW(0).q())x.push(D.aGO)
else for(d=C.e.gW(d),a0=new B.fE(d,new A.cA3(),a0.i("fE<1>"));a0.q();){a1=d.gD(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.io(new H.Ky(!1,!1,new A.cA4(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eR(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGT)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.io(O.PV,n.e,new A.cA5(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aGV,B.eR(d,0)],t))}return B.cO(g,C.cS,B.nR(D.bVn,40,q,g,!0,!1),!0,g)},
L1(d,e){return this.biW(d,e)},
biW(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$L1=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bP(null,new A.czT(),!1,d,!0,!0,null,y.g),$async$L1)
case 3:q=g
if(q==null){x=1
break}u=e.a1(0,$.zk().gb2(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mn(q.d,s,r,t),$async$L1)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L1,w)}}
A.aKi.prototype={}
A.P8.prototype={
P(){var x=$.ab()
return new A.aKj(new B.aI(C.an,x),new B.aI(C.an,x))}}
A.aKj.prototype={
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aS(d,w,y.w).w
return B.dT(B.x(B.a([B.h("Nova tarefa",w,w,w,w,B.az(d).ok.r,w,w),C.a_,G.zu(x.d,x.w,"T\xedtulo"),C.S,G.zu(x.e,w,"Descri\xe7\xe3o (opcional)"),C.S,M.d4c("Prazo (opcional)",new A.cce(x),x.f),C.aD,new P.a1H(x.r,new A.ccf(x),w),C.a_,new B.h_("Adicionar",new A.ccg(x,d),!1,w)],y.p),C.E,C.h,C.I),C.y,w,new B.a3(20,20,20,v.f.d+20),w,C.at)}}
A.ag8.prototype={
Lc(d,e,f,g){return this.b9Z(0,e,f,g)},
b9Z(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Lc=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cUc(g.a)
x=3
return B.d(f.a1(0,$.wI().$1(g.a).gdO(),y.B),$async$Lc)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.Uz(e,u,!1),$async$Lc)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Lc,w)},
b7(d,e){var x,w,v,u,t,s=y.T,r=e.G(B.cB($.cq(),new A.ck8(),y.v,s),s)
s=e.G($.cV6().$1(new B.Zi(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dE(x))return C.a9
s=B.a([],y.G)
for(w=J.c7(x),v=w.gW(x),u=y.D;v.q();){t=v.gD(v)
t=e.G($.wI().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aO(y.N)
for(w=w.gW(x);w.q();){u=w.gD(w)
if(u.f)v.C(0,u.a)}return new B.S(C.CG,B.x(B.a([D.bJX,D.bJY,new F.Lt(s,new A.ck9(this,d,e,x),v,null)],y.p),C.E,C.h,C.l),null)}}
var z=a.updateTypes(["P8(N)","~(dI)","C(nI)"])
A.cI9.prototype={
$1(d){return d.a===this.a},
$S:310}
A.cIa.prototype={
$1(d){return d.b},
$S:1526}
A.cA7.prototype={
$0(){return this.a.gS().a1(0,$.zk().gb2(),y.I).nA()},
$S:1}
A.czW.prototype={
$1(d){return d.x===C.Ie},
$S:106}
A.czX.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bA(0,x==null?d.ch:x)},
$S:392}
A.czY.prototype={
$1(d){return d.x===C.l2},
$S:106}
A.cA6.prototype={
$1(d){return C.f.aO(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aO(C.j.k(B.aq(d)),2,"0")},
$S:155}
A.czZ.prototype={
$0(){var x=this.a
return x.L1(this.b,x.gS())},
$S:0}
A.cA_.prototype={
$0(){var x=this.a
return x.p(new A.czV(x))},
$S:0}
A.czV.prototype={
$0(){return this.a.w=D.Ah},
$S:0}
A.cA0.prototype={
$0(){var x=this.a
return x.p(new A.czU(x))},
$S:0}
A.czU.prototype={
$0(){return this.a.w=D.acY},
$S:0}
A.cA1.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qt(w,x.gS(),this.b)},
$S:0}
A.cA2.prototype={
$1(d){return d.x===C.l2},
$S:106}
A.cA3.prototype={
$1(d){return d.x===C.l2},
$S:106}
A.cA4.prototype={
$0(){return this.a.gS().a1(0,$.zk().gb2(),y.I).EV(this.b.a)},
$S:0}
A.cA5.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.czT.prototype={
$1(d){return D.cnl},
$S:z+0}
A.cce.prototype={
$1(d){var x=this.a
return x.p(new A.ccd(x,d))},
$S:372}
A.ccd.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ccf.prototype={
$1(d){var x=this.a
return x.p(new A.ccc(x,d))},
$S:89}
A.ccc.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.ccg.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.ccb(u))
if(u.w!=null)return
x=B.an(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ao(new A.aKi(w,v,u.f,u.r))},
$S:0}
A.ccb.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ck8.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:37}
A.ck9.prototype={
$1(d){var x=this
return x.a.Lc(0,x.b,x.c,J.cVy(x.d,new A.ck7(d)))},
$S:z+1}
A.ck7.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cTW.prototype={
$1(d){return this.aH9(d)},
aH9(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").ct(0),$async$$1)
case 7:s=f
r=B.E(y.N,y.c)
for(p=J.ao(s),o=y.P;p.q();){q=p.gD(p)
J.b5(r,B.Z(J.i(o.a(q),"id")),B.dzC(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGi
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1527}
A.cM3.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aay,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.B(w),x,x,x,x,D.c4X,x,x)],v))}u.push(C.bO)
u.push(new B.am(B.zZ(D.aDC,D.cfU,new A.cM0(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.am(B.ht(L.aaX,new A.cM1(d),x),x)],v))
u.push(C.ar)
u.push(new B.am(B.cR(C.mz,x,x,new A.cM2(d),x,x),x))
return B.bF(!0,new B.S(C.NC,B.x(u,C.E,C.h,C.I),x),x,C.Y,!0)},
$S:33}
A.cM0.prototype={
$0(){return B.an(this.a,!1).ao("done")},
$S:0}
A.cM1.prototype={
$0(){return B.an(this.a,!1).ao("open")},
$S:0}
A.cM2.prototype={
$0(){return B.an(this.a,!1).by()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bt,[A.cI9,A.cIa,A.czW,A.czY,A.cA6,A.cA2,A.cA3,A.czT,A.cce,A.ccf,A.ck8,A.ck9,A.ck7,A.cTW,A.cM3])
w(A.aQY,B.fk)
w(A.aad,B.dF)
w(A.aQX,B.dA)
x(B.bU,[A.cA7,A.czZ,A.cA_,A.czV,A.cA0,A.czU,A.cA1,A.cA4,A.cA5,A.ccd,A.ccc,A.ccg,A.ccb,A.cM0,A.cM1,A.cM2])
w(A.czX,B.cJ)
w(A.aKi,B.M)
w(A.P8,B.H)
w(A.aKj,B.a0)
w(A.ag8,B.eK)})()
B.bD(b.typeUniverse,JSON.parse('{"aad":{"H":[],"e":[],"f":[]},"P8":{"H":[],"e":[],"f":[]},"aQX":{"a0":["aad"]},"aKj":{"a0":["P8"]},"ag8":{"H":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{F:x("ax<t<nI>?>"),D:x("ax<dI?>"),R:x("eC"),v:x("ey"),Z:x("pm"),e:x("D<a4<c,BA>>"),B:x("D<dI?>"),E:x("r<es>"),G:x("r<dI>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,BA>"),P:x("a4<c,@>"),U:x("eA<+(c,c),c>"),w:x("dS"),N:x("c"),I:x("u3"),z:x("Bz"),c:x("BA"),A:x("a7<+(c,c)>"),g:x("aKi"),q:x("dk"),h:x("a4<c,@>?"),X:x("M?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDC=new B.b6(C.cP,null,null,null,null,null)
D.aGL=new H.Ky(!1,!1,null,null)
D.aGS=new B.io(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdh=x([D.aGS],y.p)
D.aGN=new B.TG(D.bdh,0,null)
D.aGO=new B.io(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGT=new B.io(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGV=new E.EA("Feito",null)
D.aGW=new E.EA("As vossas tarefas",null)
D.aGX=new E.EA("Pr\xf3ximas tarefas",null)
D.aHa=new B.dY("Nova",C.cV,null)
D.aHm=new B.li("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGi=new B.ca(C.cJ,[],B.B("ca<c,BA>"))
D.caA=new B.F("Sugest\xf5es para ti",null,C.b4,null,null,null,null,null,null,null)
D.bJX=new B.S(C.bx,D.caA,null)
D.atc=new B.a3(20,2,20,10)
D.c7G=new B.F("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bJY=new B.S(D.atc,D.c7G,null)
D.cbz=new B.F("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKl=new B.S(C.kA,D.cbz,null)
D.cji=B.cc("ag8")
D.bVn=new B.fd([D.cji],B.B("fd<l_>"))
D.c4X=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfU=new B.F("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cnl=new A.P8(null)
D.cnB=new A.ag8(null)
D.Ah=new A.aQY(0,"todo")
D.acY=new A.aQY(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0s","dnC",()=>B.ez(new A.cTW(),null,!1,null,null,y.r))})()};
(a=>{a["zA5pygtuIVOd2brd4MkW50rEdQc="]=a.current})($__dart_deferred_initializers__);