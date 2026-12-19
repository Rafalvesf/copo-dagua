((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dJX(d){var x=B.f9(new B.eA(new B.a7(Q.WR,new A.cI8(d),y.A),new A.cI9(),y.U))
return x},
cI8:function cI8(d){this.a=d},
cI9:function cI9(){},
dzw(){return new A.aaf(null)},
aQX:function aQX(d,e){this.a=d
this.b=e},
aaf:function aaf(d){this.a=d},
aQW:function aQW(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cA6:function cA6(d){this.a=d},
czV:function czV(){},
czW:function czW(){},
czX:function czX(){},
cA5:function cA5(){},
czY:function czY(d,e){this.a=d
this.b=e},
czZ:function czZ(d){this.a=d},
czU:function czU(d){this.a=d},
cA_:function cA_(d){this.a=d},
czT:function czT(d){this.a=d},
cA0:function cA0(d,e){this.a=d
this.b=e},
cA1:function cA1(){},
cA2:function cA2(){},
cA3:function cA3(d,e){this.a=d
this.b=e},
cA4:function cA4(d,e){this.a=d
this.b=e},
czS:function czS(){},
aKi:function aKi(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
P5:function P5(d){this.a=d},
aKj:function aKj(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
ccc:function ccc(d){this.a=d},
ccb:function ccb(d,e){this.a=d
this.b=e},
ccd:function ccd(d){this.a=d},
cca:function cca(d,e){this.a=d
this.b=e},
cce:function cce(d,e){this.a=d
this.b=e},
cc9:function cc9(d){this.a=d},
aga:function aga(d){this.a=d},
ck6:function ck6(){},
ck7:function ck7(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ck5:function ck5(d){this.a=d},
dFq(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dJX(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
ddJ(d,e,f){var x,w=B.dA(e,0,null)
if(w.gdd(w)==="/partners"){x=w.gen().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ag("/partners",new N.Lv(x,!1),y.X)
return}B.ae(d).ag(e,null,y.X)},
Qr(d,e,f){return A.dMM(d,e,f)},
dMM(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qr=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a0(0,$.zn().gb1(),y.I)
if(!f.ax)j.NC(f.a)
q=f.r
x=q==="parceiros"&&C.f.b2(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.a0(0,$.cp(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.aW0(s,p),$async$Qr)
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
return B.d(B.rG(d,e,p,null,null,null),$async$Qr)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a0(0,$.dnu().gdO(),y.e),$async$Qr)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dFq(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9p||l==null?18:19
break
case 18:x=20
return B.d(B.bQ(null,new A.cM3(f,l),!1,d,!0,!1,null,y.N),$async$Qr)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EW(f.a),$async$Qr)
case 24:if(d.e!=null)d.O(y.q).f.a3(B.c6(null,null,null,null,null,C.x,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.S,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.ddJ(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9o)j.Wh(f.a)
A.ddJ(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qr,w)},
cTV:function cTV(){},
cM3:function cM3(d,e){this.a=d
this.b=e},
cM0:function cM0(d){this.a=d},
cM1:function cM1(d){this.a=d},
cM2:function cM2(d){this.a=d},
aW0(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aW0=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").al(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e9(0),$async$aW0)
case 3:u=g
p=J.a6(u)
t=B.a0(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.qb(d,t),$async$aW0)
case 4:r=g
p=s==null
q=B.x(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eD(r,q,t,B.x(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.j1)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aW0,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[139]
I=c[166]
E=c[149]
K=c[183]
G=c[158]
L=c[124]
M=c[338]
N=c[136]
H=c[85]
O=c[251]
A=a.updateHolder(c[52],A)
D=c[408]
P=c[78]
Q=c[409]
A.aQX.prototype={
I(){return"_TasksTab."+this.b}}
A.aaf.prototype={
P(){return new A.aQW(D.Ag)}}
A.aQW.prototype={
ac(){this.ap()
B.jK(new A.cA6(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().F($.zn(),y.z),e=B.U(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.czV(),a1))
C.e.cv(e,new A.czW())
x=f.b
w=x.length+new B.a7(d,new A.czX(),a1).gA(0)
v=w+e.length
u=new A.cA5()
t=y.p
s=B.a([new B.qN(new A.czY(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.eq("Por fazer",r===D.Ag,w,new A.czZ(h),g),new B.eq("Feito",r===D.acY,e.length,new A.cA_(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pv(s,g),D.aHk,new K.mf(r,16,!1,g),B.vm(g,g,"O vosso plano",C.hH,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Ag){e=B.a([D.cok,D.aGV],t)
if(x.length===0)e.push(D.aGL)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9q?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.C(C.e.gJ(C.f.eW(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a1(k," \xb7 ")
i=n.ax?g:D.aH8
s.push(new B.im(D.aGJ,n.e,k,i,!0,new A.cA0(h,n),!1,g))}e.push(B.eQ(s,0))}e.push(D.aGU)
e.push(D.bKD)
x=B.a([],t)
if(!new B.a7(d,new A.cA1(),a1).gW(0).q())x.push(D.aGM)
else for(d=C.e.gW(d),a0=new B.fE(d,new A.cA2(),a0.i("fE<1>"));a0.q();){a1=d.gE(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.im(new H.Kx(!1,!1,new A.cA3(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eQ(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGR)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.im(O.PT,n.e,new A.cA4(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aGT,B.eQ(d,0)],t))}return B.cO(g,C.cS,B.nP(D.bVT,40,q,g,!0,!1),!0,g)},
L4(d,e){return this.bj0(d,e)},
bj0(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$L4=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bQ(null,new A.czS(),!1,d,!0,!0,null,y.g),$async$L4)
case 3:q=g
if(q==null){x=1
break}u=e.a0(0,$.zn().gb1(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Mp(q.d,s,r,t),$async$L4)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L4,w)}}
A.aKi.prototype={}
A.P5.prototype={
P(){var x=$.ab()
return new A.aKj(new B.aI(C.aq,x),new B.aI(C.aq,x))}}
A.aKj.prototype={
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aT(d,w,y.w).w
return B.dU(B.w(B.a([B.h("Nova tarefa",w,w,w,w,B.az(d).ok.r,w,w),C.a_,G.zw(x.d,x.w,"T\xedtulo"),C.U,G.zw(x.e,w,"Descri\xe7\xe3o (opcional)"),C.U,L.d4a("Prazo (opcional)",new A.ccc(x),x.f),C.aB,new P.a1I(x.r,new A.ccd(x),w),C.a_,new B.h_("Adicionar",new A.cce(x,d),!1,w)],y.p),C.E,C.h,C.I),C.x,w,new B.a3(20,20,20,v.f.d+20),w,C.av)}}
A.aga.prototype={
Lf(d,e,f,g){return this.ba9(0,e,f,g)},
ba9(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Lf=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cUb(g.a)
x=3
return B.d(f.a0(0,$.wI().$1(g.a).gdO(),y.B),$async$Lf)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.Ux(e,u,!1),$async$Lf)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Lf,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cA($.cp(),new A.ck6(),y.v,s),s)
s=e.F($.cV5().$1(new B.Zj(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dH(x))return C.a6
s=B.a([],y.G)
for(w=J.cb(x),v=w.gW(x),u=y.D;v.q();){t=v.gE(v)
t=e.F($.wI().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gE(w)
if(u.f)v.B(0,u.a)}return new B.S(C.CL,B.w(B.a([D.bKd,D.bKe,new F.Lr(s,new A.ck7(this,d,e,x),v,null)],y.p),C.E,C.h,C.l),null)}}
var z=a.updateTypes(["P5(M)","~(dq)","C(nF)"])
A.cI8.prototype={
$1(d){return d.a===this.a},
$S:482}
A.cI9.prototype={
$1(d){return d.b},
$S:1536}
A.cA6.prototype={
$0(){return this.a.gS().a0(0,$.zn().gb1(),y.I).nA()},
$S:1}
A.czV.prototype={
$1(d){return d.x===C.Id},
$S:101}
A.czW.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bA(0,x==null?d.ch:x)},
$S:305}
A.czX.prototype={
$1(d){return d.x===C.l3},
$S:101}
A.cA5.prototype={
$1(d){return C.f.aO(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aO(C.j.k(B.aq(d)),2,"0")},
$S:141}
A.czY.prototype={
$0(){var x=this.a
return x.L4(this.b,x.gS())},
$S:0}
A.czZ.prototype={
$0(){var x=this.a
return x.p(new A.czU(x))},
$S:0}
A.czU.prototype={
$0(){return this.a.w=D.Ag},
$S:0}
A.cA_.prototype={
$0(){var x=this.a
return x.p(new A.czT(x))},
$S:0}
A.czT.prototype={
$0(){return this.a.w=D.acY},
$S:0}
A.cA0.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qr(w,x.gS(),this.b)},
$S:0}
A.cA1.prototype={
$1(d){return d.x===C.l3},
$S:101}
A.cA2.prototype={
$1(d){return d.x===C.l3},
$S:101}
A.cA3.prototype={
$0(){return this.a.gS().a0(0,$.zn().gb1(),y.I).EW(this.b.a)},
$S:0}
A.cA4.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:19}
A.czS.prototype={
$1(d){return D.co3},
$S:z+0}
A.ccc.prototype={
$1(d){var x=this.a
return x.p(new A.ccb(x,d))},
$S:516}
A.ccb.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.ccd.prototype={
$1(d){var x=this.a
return x.p(new A.cca(x,d))},
$S:128}
A.cca.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cce.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cc9(u))
if(u.w!=null)return
x=B.ap(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.aq(new A.aKi(w,v,u.f,u.r))},
$S:0}
A.cc9.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ck6.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:38}
A.ck7.prototype={
$1(d){var x=this
return x.a.Lf(0,x.b,x.c,J.cVx(x.d,new A.ck5(d)))},
$S:z+1}
A.ck5.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cTV.prototype={
$1(d){return this.aHh(d)},
aHh(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").cu(0),$async$$1)
case 7:s=f
r=B.F(y.N,y.c)
for(p=J.an(s),o=y.P;p.q();){q=p.gE(p)
J.b3(r,B.a0(J.i(o.a(q),"id")),B.dzv(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGz
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1537}
A.cM3.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aay,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.C(w),x,x,x,x,D.c5z,x,x)],v))}u.push(C.bO)
u.push(new B.al(B.A1(D.aDF,D.cgz,new A.cM0(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.al(B.ht(M.aaX,new A.cM1(d),x),x)],v))
u.push(C.ap)
u.push(new B.al(B.cP(C.mz,x,x,new A.cM2(d),x,x),x))
return B.bF(!0,new B.S(C.Nt,B.w(u,C.E,C.h,C.I),x),x,C.Y,!0)},
$S:32}
A.cM0.prototype={
$0(){return B.ap(this.a,!1).aq("done")},
$S:0}
A.cM1.prototype={
$0(){return B.ap(this.a,!1).aq("open")},
$S:0}
A.cM2.prototype={
$0(){return B.ap(this.a,!1).by()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bv,[A.cI8,A.cI9,A.czV,A.czX,A.cA5,A.cA1,A.cA2,A.czS,A.ccc,A.ccd,A.ck6,A.ck7,A.ck5,A.cTV,A.cM3])
w(A.aQX,B.fk)
w(A.aaf,B.dC)
w(A.aQW,B.dx)
x(B.bN,[A.cA6,A.czY,A.czZ,A.czU,A.cA_,A.czT,A.cA0,A.cA3,A.cA4,A.ccb,A.cca,A.cce,A.cc9,A.cM0,A.cM1,A.cM2])
w(A.czW,B.cL)
w(A.aKi,B.L)
w(A.P5,B.G)
w(A.aKj,B.Z)
w(A.aga,B.ev)})()
B.bq(b.typeUniverse,JSON.parse('{"aaf":{"G":[],"e":[],"f":[]},"P5":{"G":[],"e":[],"f":[]},"aQW":{"Z":["aaf"]},"aKj":{"Z":["P5"]},"aga":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.A
return{F:x("ax<t<nF>?>"),D:x("ax<dq?>"),R:x("eD"),v:x("en"),Z:x("pk"),e:x("D<a4<c,Bz>>"),B:x("D<dq?>"),E:x("r<eq>"),G:x("r<dq>"),s:x("r<c>"),p:x("r<e>"),r:x("a4<c,Bz>"),P:x("a4<c,@>"),U:x("eA<+(c,c),c>"),w:x("dD"),N:x("c"),I:x("u1"),z:x("By"),c:x("Bz"),A:x("a7<+(c,c)>"),g:x("aKi"),q:x("dk"),h:x("a4<c,@>?"),X:x("L?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDF=new B.ba(C.du,null,null,null,null,null)
D.aGJ=new H.Kx(!1,!1,null,null)
D.aGQ=new B.im(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdr=x([D.aGQ],y.p)
D.aGL=new B.TE(D.bdr,0,null)
D.aGM=new B.im(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGR=new B.im(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGT=new E.Ez("Feito",null)
D.aGU=new E.Ez("As vossas tarefas",null)
D.aGV=new E.Ez("Pr\xf3ximas tarefas",null)
D.aH8=new B.dX("Nova",C.cW,null)
D.aHk=new B.li("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGz=new B.c9(C.cH,[],B.A("c9<c,Bz>"))
D.cbb=new B.E("Sugest\xf5es para ti",null,C.b4,null,null,null,null,null,null,null)
D.bKd=new B.S(C.bz,D.cbb,null)
D.ate=new B.a3(20,2,20,10)
D.c8h=new B.E("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bKe=new B.S(D.ate,D.c8h,null)
D.cc9=new B.E("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKD=new B.S(C.jM,D.cc9,null)
D.ck0=B.cc("aga")
D.bVT=new B.fe([D.ck0],B.A("fe<kH>"))
D.c5z=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cgz=new B.E("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.co3=new A.P5(null)
D.cok=new A.aga(null)
D.Ag=new A.aQX(0,"todo")
D.acY=new A.aQX(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0j","dnu",()=>B.ez(new A.cTV(),null,!1,null,null,y.r))})()};
(a=>{a["TksmoORqml3lZcmyuQizST36o6Y="]=a.current})($__dart_deferred_initializers__);