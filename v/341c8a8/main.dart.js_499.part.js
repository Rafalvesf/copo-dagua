((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dJS(d){var x=B.f7(new B.ez(new B.a7(Q.WO,new A.cI1(d),y.A),new A.cI2(),y.U))
return x},
cI1:function cI1(d){this.a=d},
cI2:function cI2(){},
dzr(){return new A.aad(null)},
aQS:function aQS(d,e){this.a=d
this.b=e},
aad:function aad(d){this.a=d},
aQR:function aQR(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cA_:function cA_(d){this.a=d},
czO:function czO(){},
czP:function czP(){},
czQ:function czQ(){},
czZ:function czZ(){},
czR:function czR(d,e){this.a=d
this.b=e},
czS:function czS(d){this.a=d},
czN:function czN(d){this.a=d},
czT:function czT(d){this.a=d},
czM:function czM(d){this.a=d},
czU:function czU(d,e){this.a=d
this.b=e},
czV:function czV(){},
czW:function czW(){},
czX:function czX(d,e){this.a=d
this.b=e},
czY:function czY(d,e){this.a=d
this.b=e},
czL:function czL(){},
aKd:function aKd(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
P5:function P5(d){this.a=d},
aKe:function aKe(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cc7:function cc7(d){this.a=d},
cc6:function cc6(d,e){this.a=d
this.b=e},
cc8:function cc8(d){this.a=d},
cc5:function cc5(d,e){this.a=d
this.b=e},
cc9:function cc9(d,e){this.a=d
this.b=e},
cc4:function cc4(d){this.a=d},
ag6:function ag6(d){this.a=d},
ck1:function ck1(){},
ck2:function ck2(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
ck0:function ck0(d){this.a=d},
dFk(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dJS(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
ddD(d,e,f){var x,w=B.dy(e,0,null)
if(w.gdd(w)==="/partners"){x=w.gem().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ag("/partners",new N.Lu(x,!1),y.X)
return}B.ae(d).ag(e,null,y.X)},
Qr(d,e,f){return A.dMH(d,e,f)},
dMH(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Qr=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.a0(0,$.zh().gb1(),y.I)
if(!f.ax)j.Ny(f.a)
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
return B.d(A.aVX(s,p),$async$Qr)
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
return B.d(B.rC(d,e,p,null,null,null),$async$Qr)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.a0(0,$.dnp().gdO(),y.e),$async$Qr)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dFk(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9n||l==null?18:19
break
case 18:x=20
return B.d(B.bR(null,new A.cLX(f,l),!1,d,!0,!1,null,y.N),$async$Qr)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EU(f.a),$async$Qr)
case 24:if(d.e!=null)d.O(y.q).f.a4(B.c7(null,null,null,null,null,C.y,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.ddD(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9m)j.Wg(f.a)
A.ddD(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qr,w)},
cTN:function cTN(){},
cLX:function cLX(d,e){this.a=d
this.b=e},
cLU:function cLU(d){this.a=d},
cLV:function cLV(d){this.a=d},
cLW:function cLW(d){this.a=d},
aVX(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aVX=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").al(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e7(0),$async$aVX)
case 3:u=g
p=J.a6(u)
t=B.Z(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.qb(d,t),$async$aVX)
case 4:r=g
p=s==null
q=B.w(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eC(r,q,t,B.w(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.j3)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aVX,w)}},D,P,Q
J=c[1]
B=c[0]
C=c[2]
F=c[135]
I=c[159]
E=c[144]
K=c[176]
G=c[153]
L=c[122]
M=c[326]
N=c[132]
H=c[85]
O=c[239]
A=a.updateHolder(c[52],A)
D=c[394]
P=c[78]
Q=c[395]
A.aQS.prototype={
I(){return"_TasksTab."+this.b}}
A.aad.prototype={
P(){return new A.aQR(D.Ae)}}
A.aQR.prototype={
ae(){this.aq()
B.jJ(new A.cA_(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().F($.zh(),y.z),e=B.U(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.czO(),a1))
C.e.cu(e,new A.czP())
x=f.b
w=x.length+new B.a7(d,new A.czQ(),a1).gA(0)
v=w+e.length
u=new A.czZ()
t=y.p
s=B.a([new B.qN(new A.czR(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.ep("Por fazer",r===D.Ae,w,new A.czS(h),g),new B.ep("Feito",r===D.acW,e.length,new A.czT(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pv(s,g),D.aHk,new K.md(r,16,!1,g),B.vl(g,g,"O vosso plano",C.hL,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Ae){e=B.a([D.cnG,D.aGV],t)
if(x.length===0)e.push(D.aGL)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9o?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.C(C.e.gJ(C.f.eV(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a1(k,", ")
i=n.ax?g:D.aH8
s.push(new B.il(D.aGJ,n.e,k,i,!0,new A.czU(h,n),!1,g))}e.push(B.eR(s,0))}e.push(D.aGU)
e.push(D.bKp)
x=B.a([],t)
if(!new B.a7(d,new A.czV(),a1).gW(0).q())x.push(D.aGM)
else for(d=C.e.gW(d),a0=new B.fE(d,new A.czW(),a0.i("fE<1>"));a0.q();){a1=d.gE(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.il(new H.Kv(!1,!1,new A.czX(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eR(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGR)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.il(O.PQ,n.e,new A.czY(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aGT,B.eR(d,0)],t))}return B.cO(g,C.cS,B.nR(D.bVq,40,q,g,!0,!1),!0,g)},
L0(d,e){return this.biT(d,e)},
biT(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$L0=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bR(null,new A.czL(),!1,d,!0,!0,null,y.g),$async$L0)
case 3:q=g
if(q==null){x=1
break}u=e.a0(0,$.zh().gb1(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Ml(q.d,s,r,t),$async$L0)
case 4:case 1:return B.l(v,w)}})
return B.m($async$L0,w)}}
A.aKd.prototype={}
A.P5.prototype={
P(){var x=$.ab()
return new A.aKe(new B.aI(C.ao,x),new B.aI(C.ao,x))}}
A.aKe.prototype={
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aT(d,w,y.w).w
return B.dU(B.x(B.a([B.h("Nova tarefa",w,w,w,w,B.az(d).ok.r,w,w),C.a0,G.zr(x.d,x.w,"T\xedtulo"),C.S,G.zr(x.e,w,"Descri\xe7\xe3o (opcional)"),C.S,L.d42("Prazo (opcional)",new A.cc7(x),x.f),C.aA,new P.a1F(x.r,new A.cc8(x),w),C.a0,new B.h_("Adicionar",new A.cc9(x,d),!1,w)],y.p),C.E,C.h,C.I),C.y,w,new B.a2(20,20,20,v.f.d+20),w,C.au)}}
A.ag6.prototype={
Lb(d,e,f,g){return this.b9X(0,e,f,g)},
b9X(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Lb=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cU3(g.a)
x=3
return B.d(f.a0(0,$.wG().$1(g.a).gdO(),y.B),$async$Lb)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.Ux(e,u,!1),$async$Lb)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Lb,w)},
b7(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cB($.cp(),new A.ck1(),y.v,s),s)
s=e.F($.cUY().$1(new B.Zg(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dD(x))return C.a8
s=B.a([],y.G)
for(w=J.cb(x),v=w.gW(x),u=y.D;v.q();){t=v.gE(v)
t=e.F($.wG().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gE(w)
if(u.f)v.B(0,u.a)}return new B.S(C.CF,B.x(B.a([D.bK0,D.bK1,new F.Lq(s,new A.ck2(this,d,e,x),v,null)],y.p),C.E,C.h,C.l),null)}}
var z=a.updateTypes(["P5(L)","~(dH)","B(nI)"])
A.cI1.prototype={
$1(d){return d.a===this.a},
$S:425}
A.cI2.prototype={
$1(d){return d.b},
$S:1540}
A.cA_.prototype={
$0(){return this.a.gS().a0(0,$.zh().gb1(),y.I).nA()},
$S:1}
A.czO.prototype={
$1(d){return d.x===C.Ib},
$S:97}
A.czP.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bA(0,x==null?d.ch:x)},
$S:398}
A.czQ.prototype={
$1(d){return d.x===C.l3},
$S:97}
A.czZ.prototype={
$1(d){return C.f.aO(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aO(C.j.k(B.aq(d)),2,"0")},
$S:132}
A.czR.prototype={
$0(){var x=this.a
return x.L0(this.b,x.gS())},
$S:0}
A.czS.prototype={
$0(){var x=this.a
return x.p(new A.czN(x))},
$S:0}
A.czN.prototype={
$0(){return this.a.w=D.Ae},
$S:0}
A.czT.prototype={
$0(){var x=this.a
return x.p(new A.czM(x))},
$S:0}
A.czM.prototype={
$0(){return this.a.w=D.acW},
$S:0}
A.czU.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qr(w,x.gS(),this.b)},
$S:0}
A.czV.prototype={
$1(d){return d.x===C.l3},
$S:97}
A.czW.prototype={
$1(d){return d.x===C.l3},
$S:97}
A.czX.prototype={
$0(){return this.a.gS().a0(0,$.zh().gb1(),y.I).EU(this.b.a)},
$S:0}
A.czY.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.czL.prototype={
$1(d){return D.cnq},
$S:z+0}
A.cc7.prototype={
$1(d){var x=this.a
return x.p(new A.cc6(x,d))},
$S:293}
A.cc6.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cc8.prototype={
$1(d){var x=this.a
return x.p(new A.cc5(x,d))},
$S:143}
A.cc5.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cc9.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cc4(u))
if(u.w!=null)return
x=B.an(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.ao(new A.aKd(w,v,u.f,u.r))},
$S:0}
A.cc4.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.ck1.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:38}
A.ck2.prototype={
$1(d){var x=this
return x.a.Lb(0,x.b,x.c,J.cVp(x.d,new A.ck0(d)))},
$S:z+1}
A.ck0.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cTN.prototype={
$1(d){return this.aH6(d)},
aH6(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").ct(0),$async$$1)
case 7:s=f
r=B.E(y.N,y.c)
for(p=J.ao(s),o=y.P;p.q();){q=p.gE(p)
J.b5(r,B.Z(J.i(o.a(q),"id")),B.dzq(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGk
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1541}
A.cLX.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaw,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.C(w),x,x,x,x,D.c52,x,x)],v))}u.push(C.bO)
u.push(new B.am(B.zX(D.aDB,D.cg_,new A.cLU(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.am(B.ht(M.aaV,new A.cLV(d),x),x)],v))
u.push(C.an)
u.push(new B.am(B.cR(C.mx,x,x,new A.cLW(d),x,x),x))
return B.bF(!0,new B.S(C.Ny,B.x(u,C.E,C.h,C.I),x),x,C.Y,!0)},
$S:32}
A.cLU.prototype={
$0(){return B.an(this.a,!1).ao("done")},
$S:0}
A.cLV.prototype={
$0(){return B.an(this.a,!1).ao("open")},
$S:0}
A.cLW.prototype={
$0(){return B.an(this.a,!1).by()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bC,[A.cI1,A.cI2,A.czO,A.czQ,A.czZ,A.czV,A.czW,A.czL,A.cc7,A.cc8,A.ck1,A.ck2,A.ck0,A.cTN,A.cLX])
w(A.aQS,B.fj)
w(A.aad,B.dE)
w(A.aQR,B.dz)
x(B.bX,[A.cA_,A.czR,A.czS,A.czN,A.czT,A.czM,A.czU,A.czX,A.czY,A.cc6,A.cc5,A.cc9,A.cc4,A.cLU,A.cLV,A.cLW])
w(A.czP,B.cM)
w(A.aKd,B.M)
w(A.P5,B.G)
w(A.aKe,B.a0)
w(A.ag6,B.eD)})()
B.bE(b.typeUniverse,JSON.parse('{"aad":{"G":[],"e":[],"f":[]},"P5":{"G":[],"e":[],"f":[]},"aQR":{"a0":["aad"]},"aKe":{"a0":["P5"]},"ag6":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ay<t<nI>?>"),D:x("ay<dH?>"),R:x("eC"),v:x("ex"),Z:x("pl"),e:x("D<a5<c,By>>"),B:x("D<dH?>"),E:x("r<ep>"),G:x("r<dH>"),s:x("r<c>"),p:x("r<e>"),r:x("a5<c,By>"),P:x("a5<c,@>"),U:x("ez<+(c,c),c>"),w:x("dR"),N:x("c"),I:x("u0"),z:x("Bx"),c:x("By"),A:x("a7<+(c,c)>"),g:x("aKd"),q:x("dq"),h:x("a5<c,@>?"),X:x("M?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDB=new B.b8(C.cP,null,null,null,null,null)
D.aGJ=new H.Kv(!1,!1,null,null)
D.aGQ=new B.il(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdg=x([D.aGQ],y.p)
D.aGL=new B.TE(D.bdg,0,null)
D.aGM=new B.il(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGR=new B.il(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGT=new E.Ey("Feito",null)
D.aGU=new E.Ey("As vossas tarefas",null)
D.aGV=new E.Ey("Pr\xf3ximas tarefas",null)
D.aH8=new B.dX("Nova",C.cV,null)
D.aHk=new B.lj("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGk=new B.c9(C.cJ,[],B.C("c9<c,By>"))
D.caF=new B.F("Sugest\xf5es para ti",null,C.b4,null,null,null,null,null,null,null)
D.bK0=new B.S(C.by,D.caF,null)
D.ate=new B.a2(20,2,20,10)
D.c7L=new B.F("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bK1=new B.S(D.ate,D.c7L,null)
D.cbD=new B.F("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKp=new B.S(C.kB,D.cbD,null)
D.cjo=B.cc("ag6")
D.bVq=new B.fd([D.cjo],B.C("fd<l_>"))
D.c52=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cg_=new B.F("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cnq=new A.P5(null)
D.cnG=new A.ag6(null)
D.Ae=new A.aQS(0,"todo")
D.acW=new A.aQS(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e0f","dnp",()=>B.ey(new A.cTN(),null,!1,null,null,y.r))})()};
(a=>{a["dSByRvwBVjlJVde7lj0SFH21adk="]=a.current})($__dart_deferred_initializers__);