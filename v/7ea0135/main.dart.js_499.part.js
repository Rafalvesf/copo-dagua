((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,F,I,E,K,G,L,M,N,H,O,A={
dJK(d){var x=B.f7(new B.ez(new B.a7(Q.WN,new A.cHU(d),y.A),new A.cHV(),y.U))
return x},
cHU:function cHU(d){this.a=d},
cHV:function cHV(){},
dzj(){return new A.aab(null)},
aQO:function aQO(d,e){this.a=d
this.b=e},
aab:function aab(d){this.a=d},
aQN:function aQN(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
czS:function czS(d){this.a=d},
czG:function czG(){},
czH:function czH(){},
czI:function czI(){},
czR:function czR(){},
czJ:function czJ(d,e){this.a=d
this.b=e},
czK:function czK(d){this.a=d},
czF:function czF(d){this.a=d},
czL:function czL(d){this.a=d},
czE:function czE(d){this.a=d},
czM:function czM(d,e){this.a=d
this.b=e},
czN:function czN(){},
czO:function czO(){},
czP:function czP(d,e){this.a=d
this.b=e},
czQ:function czQ(d,e){this.a=d
this.b=e},
czD:function czD(){},
aK9:function aK9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
P5:function P5(d){this.a=d},
aKa:function aKa(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cc_:function cc_(d){this.a=d},
cbZ:function cbZ(d,e){this.a=d
this.b=e},
cc0:function cc0(d){this.a=d},
cbY:function cbY(d,e){this.a=d
this.b=e},
cc1:function cc1(d,e){this.a=d
this.b=e},
cbX:function cbX(d){this.a=d},
ag4:function ag4(d){this.a=d},
cjU:function cjU(){},
cjV:function cjV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cjT:function cjT(d){this.a=d},
dFc(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.dJK(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
ddv(d,e,f){var x,w=B.dy(e,0,null)
if(w.gdd(w)==="/partners"){x=w.gem().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ae(d).ag("/partners",new N.Lu(x,!1),y.X)
return}B.ae(d).ag(e,null,y.X)},
Qr(d,e,f){return A.dMz(d,e,f)},
dMz(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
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
return B.d(A.aVT(s,p),$async$Qr)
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
return B.d(e.a0(0,$.dnh().gdN(),y.e),$async$Qr)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.dFc(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.a9m||l==null?18:19
break
case 18:x=20
return B.d(B.bQ(null,new A.cLP(f,l),!1,d,!0,!1,null,y.N),$async$Qr)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.EU(f.a),$async$Qr)
case 24:if(d.e!=null)d.O(y.q).f.a4(B.c7(null,null,null,null,null,C.y,null,B.h('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.U,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.ddv(d,l,m)
case 22:x=1
break
case 19:if(q===C.a9l)j.Wg(f.a)
A.ddv(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Qr,w)},
cTF:function cTF(){},
cLP:function cLP(d,e){this.a=d
this.b=e},
cLM:function cLM(d){this.a=d},
cLN:function cLN(d){this.a=d},
cLO:function cLO(d){this.a=d},
aVT(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$aVT=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.P().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").al(0,"partner_id, partner_profiles(business_name, cover_photo_url)").V("id",e).e7(0),$async$aVT)
case 3:u=g
p=J.a6(u)
t=B.Z(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.qb(d,t),$async$aVT)
case 4:r=g
p=s==null
q=B.w(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eC(r,q,t,B.w(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.j3)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$aVT,w)}},D,P,Q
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
A.aQO.prototype={
I(){return"_TasksTab."+this.b}}
A.aab.prototype={
P(){return new A.aQN(D.Ae)}}
A.aQN.prototype={
ae(){this.aq()
B.jJ(new A.czS(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gS().F($.zh(),y.z),e=B.U(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a7<1>")
C.e.n(e,new B.a7(d,new A.czG(),a1))
C.e.cv(e,new A.czH())
x=f.b
w=x.length+new B.a7(d,new A.czI(),a1).gA(0)
v=w+e.length
u=new A.czR()
t=y.p
s=B.a([new B.qN(new A.czJ(h,a2),"Nova tarefa",g)],t)
r=h.w
r=B.a([new B.ep("Por fazer",r===D.Ae,w,new A.czK(h),g),new B.ep("Feito",r===D.acW,e.length,new A.czL(h),g)],y.E)
q=e.length
p=v===0?0:q/v
q=B.a([new B.pw(s,g),D.aHj,new K.md(r,16,!1,g),B.vl(g,g,"O vosso plano",C.hL,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.Ae){e=B.a([D.cnE,D.aGU],t)
if(x.length===0)e.push(D.aGK)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.I)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.a9n?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.C(C.e.gJ(C.f.eV(k,B.aU("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.a1(k,", ")
i=n.ax?g:D.aH7
s.push(new B.il(D.aGI,n.e,k,i,!0,new A.czM(h,n),!1,g))}e.push(B.eQ(s,0))}e.push(D.aGT)
e.push(D.bKo)
x=B.a([],t)
if(!new B.a7(d,new A.czN(),a1).gW(0).q())x.push(D.aGL)
else for(d=C.e.gW(d),a0=new B.fE(d,new A.czO(),a0.i("fE<1>"));a0.q();){a1=d.gE(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.p(u.$1(s))
x.push(new B.il(new H.Kv(!1,!1,new A.czP(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.eQ(x,0))
C.e.n(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aGQ)
else for(o=0;o<e.length;e.length===a0||(0,B.I)(e),++o){n=e[o]
d.push(new B.il(O.PP,n.e,new A.czQ(n,u).$0(),g,!1,g,!0,g))}C.e.n(q,B.a([D.aGS,B.eQ(d,0)],t))}return B.cO(g,C.cS,B.nQ(D.bVq,40,q,g,!0,!1),!0,g)},
L0(d,e){return this.biT(d,e)},
biT(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$L0=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bQ(null,new A.czD(),!1,d,!0,!0,null,y.g),$async$L0)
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
A.aK9.prototype={}
A.P5.prototype={
P(){var x=$.ab()
return new A.aKa(new B.aI(C.ao,x),new B.aI(C.ao,x))}}
A.aKa.prototype={
m(){var x=this.d,w=$.ab()
x.a_$=w
x.X$=0
x=this.e
x.a_$=w
x.X$=0
this.a7()},
t(d){var x=this,w=null,v=B.aT(d,w,y.w).w
return B.dU(B.x(B.a([B.h("Nova tarefa",w,w,w,w,B.az(d).ok.r,w,w),C.a0,G.zr(x.d,x.w,"T\xedtulo"),C.S,G.zr(x.e,w,"Descri\xe7\xe3o (opcional)"),C.S,L.d3U("Prazo (opcional)",new A.cc_(x),x.f),C.aA,new P.a1F(x.r,new A.cc0(x),w),C.a0,new B.h_("Adicionar",new A.cc1(x,d),!1,w)],y.p),C.E,C.h,C.I),C.y,w,new B.a3(20,20,20,v.f.d+20),w,C.au)}}
A.ag4.prototype={
Lb(d,e,f,g){return this.b9X(0,e,f,g)},
b9X(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Lb=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)F.cTW(g.a)
x=3
return B.d(f.a0(0,$.wG().$1(g.a).gdN(),y.B),$async$Lb)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(I.Ux(e,u,!1),$async$Lb)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Lb,w)},
b8(d,e){var x,w,v,u,t,s=y.T,r=e.F(B.cB($.cp(),new A.cjU(),y.v,s),s)
s=e.F($.cUQ().$1(new B.Zg(null,4,r)),y.F)
x=s.gv(s)
if(x==null||J.dC(x))return C.a8
s=B.a([],y.G)
for(w=J.cb(x),v=w.gW(x),u=y.D;v.q();){t=v.gE(v)
t=e.F($.wG().$1(t.a),u)
t=t.gv(t)
if(t!=null)s.push(t)}v=B.aN(y.N)
for(w=w.gW(x);w.q();){u=w.gE(w)
if(u.f)v.B(0,u.a)}return new B.S(C.CG,B.x(B.a([D.bK_,D.bK0,new F.Lq(s,new A.cjV(this,d,e,x),v,null)],y.p),C.E,C.h,C.l),null)}}
var z=a.updateTypes(["P5(L)","~(dH)","B(nH)"])
A.cHU.prototype={
$1(d){return d.a===this.a},
$S:425}
A.cHV.prototype={
$1(d){return d.b},
$S:1539}
A.czS.prototype={
$0(){return this.a.gS().a0(0,$.zh().gb1(),y.I).nA()},
$S:1}
A.czG.prototype={
$1(d){return d.x===C.Ic},
$S:103}
A.czH.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bA(0,x==null?d.ch:x)},
$S:398}
A.czI.prototype={
$1(d){return d.x===C.l3},
$S:103}
A.czR.prototype={
$1(d){return C.f.aO(C.j.k(B.aw(d)),2,"0")+"/"+C.f.aO(C.j.k(B.aq(d)),2,"0")},
$S:132}
A.czJ.prototype={
$0(){var x=this.a
return x.L0(this.b,x.gS())},
$S:0}
A.czK.prototype={
$0(){var x=this.a
return x.p(new A.czF(x))},
$S:0}
A.czF.prototype={
$0(){return this.a.w=D.Ae},
$S:0}
A.czL.prototype={
$0(){var x=this.a
return x.p(new A.czE(x))},
$S:0}
A.czE.prototype={
$0(){return this.a.w=D.acW},
$S:0}
A.czM.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Qr(w,x.gS(),this.b)},
$S:0}
A.czN.prototype={
$1(d){return d.x===C.l3},
$S:103}
A.czO.prototype={
$1(d){return d.x===C.l3},
$S:103}
A.czP.prototype={
$0(){return this.a.gS().a0(0,$.zh().gb1(),y.I).EU(this.b.a)},
$S:0}
A.czQ.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.p(this.b.$1(v))},
$S:18}
A.czD.prototype={
$1(d){return D.cno},
$S:z+0}
A.cc_.prototype={
$1(d){var x=this.a
return x.p(new A.cbZ(x,d))},
$S:293}
A.cbZ.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cc0.prototype={
$1(d){var x=this.a
return x.p(new A.cbY(x,d))},
$S:143}
A.cbY.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cc1.prototype={
$0(){var x,w,v,u=this.a
u.p(new A.cbX(u))
if(u.w!=null)return
x=B.an(this.b,!1)
w=C.f.C(u.d.a.a)
v=C.f.C(u.e.a.a)
if(v.length===0)v=null
x.ao(new A.aK9(w,v,u.f,u.r))},
$S:0}
A.cbX.prototype={
$0(){var x=this.a
x.w=C.f.C(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cjU.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:38}
A.cjV.prototype={
$1(d){var x=this
return x.a.Lb(0,x.b,x.c,J.cVh(x.d,new A.cjT(d)))},
$S:z+1}
A.cjT.prototype={
$1(d){return d.a===this.a.a},
$S:z+2}
A.cTF.prototype={
$1(d){return this.aH6(d)},
aH6(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.P().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").cu(0),$async$$1)
case 7:s=f
r=B.E(y.N,y.c)
for(p=J.ao(s),o=y.P;p.q();){q=p.gE(p)
J.b5(r,B.Z(J.i(o.a(q),"id")),B.dzi(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bGj
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1540}
A.cLP.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.h(w.e,x,x,x,x,C.aaw,x,x)],v)
w=w.f
if(C.f.C(w==null?"":w).length!==0){w.toString
C.e.n(u,B.a([C.M,B.h(C.f.C(w),x,x,x,x,D.c51,x,x)],v))}u.push(C.bO)
u.push(new B.am(B.zX(D.aDA,D.cfY,new A.cLM(d),x),x))
if(this.b!=null)C.e.n(u,B.a([C.M,new B.am(B.ht(M.aaV,new A.cLN(d),x),x)],v))
u.push(C.an)
u.push(new B.am(B.cR(C.mw,x,x,new A.cLO(d),x,x),x))
return B.bF(!0,new B.S(C.Nw,B.x(u,C.E,C.h,C.I),x),x,C.Y,!0)},
$S:32}
A.cLM.prototype={
$0(){return B.an(this.a,!1).ao("done")},
$S:0}
A.cLN.prototype={
$0(){return B.an(this.a,!1).ao("open")},
$S:0}
A.cLO.prototype={
$0(){return B.an(this.a,!1).by()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bC,[A.cHU,A.cHV,A.czG,A.czI,A.czR,A.czN,A.czO,A.czD,A.cc_,A.cc0,A.cjU,A.cjV,A.cjT,A.cTF,A.cLP])
w(A.aQO,B.fi)
w(A.aab,B.dD)
w(A.aQN,B.dz)
x(B.bX,[A.czS,A.czJ,A.czK,A.czF,A.czL,A.czE,A.czM,A.czP,A.czQ,A.cbZ,A.cbY,A.cc1,A.cbX,A.cLM,A.cLN,A.cLO])
w(A.czH,B.cM)
w(A.aK9,B.M)
w(A.P5,B.G)
w(A.aKa,B.a0)
w(A.ag4,B.eD)})()
B.bE(b.typeUniverse,JSON.parse('{"aab":{"G":[],"e":[],"f":[]},"P5":{"G":[],"e":[],"f":[]},"aQN":{"a0":["aab"]},"aKa":{"a0":["P5"]},"ag4":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{F:x("ay<t<nH>?>"),D:x("ay<dH?>"),R:x("eC"),v:x("ex"),Z:x("pm"),e:x("D<a5<c,By>>"),B:x("D<dH?>"),E:x("r<ep>"),G:x("r<dH>"),s:x("r<c>"),p:x("r<e>"),r:x("a5<c,By>"),P:x("a5<c,@>"),U:x("ez<+(c,c),c>"),w:x("dS"),N:x("c"),I:x("u0"),z:x("Bx"),c:x("By"),A:x("a7<+(c,c)>"),g:x("aK9"),q:x("dq"),h:x("a5<c,@>?"),X:x("M?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aDA=new B.b8(C.cP,null,null,null,null,null)
D.aGI=new H.Kv(!1,!1,null,null)
D.aGP=new B.il(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bdf=x([D.aGP],y.p)
D.aGK=new B.TE(D.bdf,0,null)
D.aGL=new B.il(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aGQ=new B.il(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aGS=new E.Ey("Feito",null)
D.aGT=new E.Ey("As vossas tarefas",null)
D.aGU=new E.Ey("Pr\xf3ximas tarefas",null)
D.aH7=new B.dX("Nova",C.cV,null)
D.aHj=new B.lj("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bGj=new B.c9(C.cJ,[],B.C("c9<c,By>"))
D.caD=new B.F("Sugest\xf5es para ti",null,C.b4,null,null,null,null,null,null,null)
D.bK_=new B.S(C.by,D.caD,null)
D.ate=new B.a3(20,2,20,10)
D.c7K=new B.F("Com base no que tens procurado.",null,C.L,null,null,null,null,null,null,null)
D.bK0=new B.S(D.ate,D.c7K,null)
D.cbB=new B.F("Criadas por voc\xeas, sem limite.",null,C.L,null,null,null,null,null,null,null)
D.bKo=new B.S(C.kB,D.cbB,null)
D.cjm=B.cc("ag4")
D.bVq=new B.fd([D.cjm],B.C("fd<l_>"))
D.c51=new B.O(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cfY=new B.F("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cno=new A.P5(null)
D.cnE=new A.ag4(null)
D.Ae=new A.aQO(0,"todo")
D.acW=new A.aQO(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"e07","dnh",()=>B.ey(new A.cTF(),null,!1,null,null,y.r))})()};
(a=>{a["FbCpObnpXbeOIiiBy1sHPT1O9YM="]=a.current})($__dart_deferred_initializers__);