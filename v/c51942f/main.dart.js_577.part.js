((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,K,L,E,F,H,M,N,O,P,Q,I,R,A={
e40(d){var x=B.e3(new B.ez(new B.a3(P.Z1,new A.cYS(d),y.A),new A.cYT(),y.U))
return x},
cYS:function cYS(d){this.a=d},
cYT:function cYT(){},
dU8(){return new A.adi(null)},
aWe:function aWe(d,e){this.a=d
this.b=e},
adi:function adi(d){this.a=d},
aWd:function aWd(d){var _=this
_.w=d
_.d=$
_.c=_.a=null},
cQo:function cQo(d){this.a=d},
cQc:function cQc(){},
cQd:function cQd(){},
cQe:function cQe(){},
cQn:function cQn(){},
cQf:function cQf(d,e){this.a=d
this.b=e},
cQg:function cQg(d){this.a=d},
cQb:function cQb(d){this.a=d},
cQh:function cQh(d){this.a=d},
cQa:function cQa(d){this.a=d},
cQi:function cQi(d,e){this.a=d
this.b=e},
cQj:function cQj(){},
cQk:function cQk(){},
cQl:function cQl(d,e){this.a=d
this.b=e},
cQm:function cQm(d,e){this.a=d
this.b=e},
cQ9:function cQ9(){},
aPc:function aPc(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
Ra:function Ra(d){this.a=d},
aPd:function aPd(d,e){var _=this
_.d=d
_.e=e
_.c=_.a=_.w=_.r=_.f=null},
cnC:function cnC(d){this.a=d},
cnB:function cnB(d,e){this.a=d
this.b=e},
cnD:function cnD(d){this.a=d},
cnA:function cnA(d,e){this.a=d
this.b=e},
cnE:function cnE(d,e){this.a=d
this.b=e},
cnz:function cnz(d){this.a=d},
ajK:function ajK(d){this.a=d},
cwS:function cwS(){},
cwT:function cwT(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cwR:function cwR(d){this.a=d},
e_f(d){var x,w
A:{x="/partners"
if("orcamento"===d){x="/budget"
break A}if("convidados"===d){x="/guests"
break A}if("lugares"===d){x="/seating"
break A}if("parceiros"===d)break A
if("pagamentos"===d){x="/bookings"
break A}if("programa"===d){x="/guest-page"
break A}if(d!=null)w=A.e40(d)!=null
else w=!1
if(w)break A
x=null
break A}return x},
dx9(d,e,f){var x,w=B.dh(e,0,null)
if(w.gdq(w)==="/partners"){x=w.gdT().h(0,"category")
if(x==null)x=f==null?null:f.w
B.ac(d).ah("/partners",new Q.Cd(x,!1),y.X)
return}B.ac(d).ah(e,null,y.X)},
Sw(d,e,f){return A.e7a(d,e,f)},
e7a(d,e,f){var x=0,w=B.n(y.H),v,u=2,t=[],s,r,q,p,o,n,m,l,k,j,i
var $async$Sw=B.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:j=e.X(0,$.vN().gb0(),y.I)
if(!f.ax)j.PC(f.a)
q=f.r
x=q==="parceiros"&&C.f.aM(f.e,"Rever proposta")&&f.ay!=null?3:4
break
case 3:p=e.X(0,$.cI(),y.v).b
s=p==null?null:p.a
x=s!=null?5:6
break
case 5:u=8
p=f.ay
p.toString
x=11
return B.d(A.b0G(s,p),$async$Sw)
case 11:r=h
if(d.e!=null){p=r.a
B.ac(d).ah("/chat/"+p,r,y.X)}x=1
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
return B.d(B.vE(d,e,p,null,null,null),$async$Sw)
case 16:case 15:x=1
break
case 13:x=17
return B.d(e.X(0,$.dHK().gbT(),y.e),$async$Sw)
case 17:n=h
p=f.c
m=p==null?null:J.i(n,p)
l=m==null?null:m.x
if(l==null)l=A.e_f(q)
if(d.e==null){x=1
break}q=f.CW
x=q===C.abI||l==null?18:19
break
case 18:x=20
return B.d(B.bH(null,new A.d2m(f,l),!1,d,!0,!1,null,y.N),$async$Sw)
case 20:k=h
if(d.e==null){x=1
break}x=k==="done"?21:23
break
case 21:x=24
return B.d(j.Gm(f.a),$async$Sw)
case 24:if(d.e!=null)d.S(y.q).f.a2(B.c6(null,null,null,null,null,C.x,null,B.f('"'+f.e+'" feita.',null,null,null,null,null,null,null),null,C.X,null,null,null,null,null,null,null,null,null,null))
x=22
break
case 23:if(k==="open"&&l!=null)A.dx9(d,l,m)
case 22:x=1
break
case 19:if(q===C.abH)j.YP(f.a)
A.dx9(d,l,m)
case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$Sw,w)},
dbi:function dbi(){},
d2m:function d2m(d,e){this.a=d
this.b=e},
d2j:function d2j(d){this.a=d},
d2k:function d2k(d){this.a=d},
d2l:function d2l(d){this.a=d},
b0G(d,e){var x=0,w=B.n(y.R),v,u,t,s,r,q,p
var $async$b0G=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:p=$.Q().b
p===$&&B.b()
x=3
return B.d(p.R("proposals").ak(0,"partner_id, partner_profiles(business_name, cover_photo_url)").T("id",e).e4(0),$async$b0G)
case 3:u=g
p=J.a7(u)
t=B.a0(p.h(u,"partner_id"))
s=y.h.a(p.h(u,"partner_profiles"))
x=4
return B.d(B.oJ(d,t),$async$b0G)
case 4:r=g
p=s==null
q=B.y(p?null:J.i(s,"business_name"))
if(q==null)q="Parceiro"
v=new B.eL(r,q,t,B.y(p?null:J.i(s,"cover_photo_url")),d,t,null,null,0,null,null,C.im)
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$b0G,w)}},D
J=c[1]
B=c[0]
C=c[2]
G=c[176]
K=c[276]
L=c[191]
E=c[169]
F=c[194]
H=c[175]
M=c[374]
N=c[131]
O=c[121]
P=c[293]
Q=c[150]
I=c[91]
R=c[264]
A=a.updateHolder(c[53],A)
D=c[454]
A.aWe.prototype={
J(){return"_TasksTab."+this.b}}
A.adi.prototype={
P(){return new A.aWd(D.BG)}}
A.aWd.prototype={
ae(){this.ap()
B.jy(new A.cQo(this),y.H)},
t(a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i,h=this,g=null,f=h.gO().E($.vN(),y.z),e=B.W(f.c,y.Z),d=f.d,a0=B.a8(d),a1=a0.i("a3<1>")
C.e.m(e,new B.a3(d,new A.cQc(),a1))
C.e.c7(e,new A.cQd())
x=f.b
w=x.length+new B.a3(d,new A.cQe(),a1).gA(0)
v=w+e.length
u=new A.cQn()
t=y.p
s=B.a([new B.um(new A.cQf(h,a2),"Nova tarefa",g)],t)
r=h.w
r=F.Gb(B.a([new F.io("Por fazer",r===D.BG,w,new A.cQg(h),g),new F.io("Feito",r===D.afi,e.length,new A.cQh(h),g)],y.E),16)
q=e.length
p=v===0?0:q/v
q=B.a([new B.qj(s,g),D.aKD,r,B.VZ(g,g,"O vosso plano",C.mX,p,"de "+v+" feitas",""+q)],t)
if(h.w===D.BG){e=B.a([D.cvX,D.aKf],t)
if(x.length===0)e.push(D.aK5)
else{s=B.a([],t)
for(r=x.length,p=y.s,o=0;o<x.length;x.length===r||(0,B.H)(x),++o){n=x[o]
m=n.cx
if(m==null)l=g
else l=m===C.abJ?"Sugest\xe3o":"Para concluir"
k=n.f
j=k==null?g:C.f.B(C.e.gI(C.f.eJ(k,B.aV("(?<=[.!?])\\s",!0,!1,!1))))
k=B.a([],p)
if(l!=null)k.push(l)
if(j!=null&&j.length!==0)k.push(j)
k=k.length===0?g:C.e.Z(k,", ")
i=n.ax?g:D.aKr
s.push(new B.kp(D.aK3,n.e,k,i,!0,new A.cQi(h,n),!1,g))}e.push(B.hm(s,0))}e.push(D.aKe)
e.push(D.bOF)
x=B.a([],t)
if(!new B.a3(d,new A.cQj(),a1).gU(0).q())x.push(D.aK6)
else for(d=C.e.gU(d),a0=new B.eN(d,new A.cQk(),a0.i("eN<1>"));a0.q();){a1=d.gC(0)
t=a1.e
s=a1.y
s=s==null?g:"At\xe9 "+B.o(u.$1(s))
x.push(new B.kp(new I.Ms(!1,!1,new A.cQl(h,a1),g),t,s,g,!1,g,!1,g))}e.push(B.hm(x,0))
C.e.m(q,e)}else{d=B.a([],t)
a0=e.length
if(a0===0)d.push(D.aKb)
else for(o=0;o<e.length;e.length===a0||(0,B.H)(e),++o){n=e[o]
d.push(new B.kp(R.RQ,n.e,new A.cQm(n,u).$0(),g,!1,g,!0,g))}C.e.m(q,B.a([D.aKd,B.hm(d,0)],t))}return B.cu(g,C.cE,B.jB(D.c_U,40,q,g,!0,!1),!0,g)},
N1(d,e){return this.bqS(d,e)},
bqS(d,e){var x=0,w=B.n(y.H),v,u,t,s,r,q
var $async$N1=B.j(function(f,g){if(f===1)return B.k(g,w)
for(;;)switch(x){case 0:x=3
return B.d(B.bH(null,new A.cQ9(),!1,d,!0,!0,null,y.g),$async$N1)
case 3:q=g
if(q==null){x=1
break}u=e.X(0,$.vN().gb0(),y.I)
t=q.a
s=q.b
r=q.c
x=4
return B.d(u.Op(q.d,s,r,t),$async$N1)
case 4:case 1:return B.l(v,w)}})
return B.m($async$N1,w)}}
A.aPc.prototype={}
A.Ra.prototype={
P(){var x=$.ad()
return new A.aPd(new B.aP(C.aw,x),new B.aP(C.aw,x))}}
A.aPd.prototype={
p(){var x=this.d,w=$.ad()
x.a_$=w
x.W$=0
x=this.e
x.a_$=w
x.W$=0
this.a7()},
t(d){var x=this,w=null,v=B.aN(d,w,y.w).w
return B.e8(B.x(B.a([B.f("Nova tarefa",w,w,w,w,B.aG(d).ok.r,w,w),C.a1,H.AO(x.d,x.w,"T\xedtulo"),C.V,H.AO(x.e,w,"Descri\xe7\xe3o (opcional)"),C.V,N.dnl("Prazo (opcional)",new A.cnC(x),x.f),C.aB,new O.a4k(x.r,new A.cnD(x),w),C.a1,new B.hn("Adicionar",new A.cnE(x,d),!1,w)],y.p),C.C,C.h,C.I),C.x,w,w,new B.a1(20,20,20,v.f.d+20),w,C.au)}}
A.ajK.prototype={
Nd(d,e,f,g){return this.bhv(0,e,f,g)},
bhv(d,e,f,g){var x=0,w=B.n(y.H),v,u
var $async$Nd=B.j(function(h,i){if(h===1)return B.k(i,w)
for(;;)switch(x){case 0:if(g.f)G.dbA(g.a)
x=3
return B.d(f.X(0,$.rd().$1(g.a).gbT(),y.B),$async$Nd)
case 3:u=i
if(u==null||e.e==null){x=1
break}x=4
return B.d(L.WV(e,u,!1),$async$Nd)
case 4:case 1:return B.l(v,w)}})
return B.m($async$Nd,w)},
b8(d,e){var x,w,v,u,t,s=null,r=y.T,q=e.E(B.cG($.cI(),new A.cwS(),y.v,r),r)
r=e.E($.dcB().$1(new B.a0D(s,4,q)),y.F)
x=r.gu(r)
if(x==null||J.dx(x))return C.aa
r=B.a([],y.G)
for(w=J.bR(x),v=w.gU(x),u=y.D;v.q();){t=v.gC(v)
t=e.E($.rd().$1(t.a),u)
t=t.gu(t)
if(t!=null)r.push(t)}v=B.aL(y.N)
for(w=w.gU(x);w.q();){u=w.gC(w)
if(u.f)v.D(0,u.a)}return new B.M(C.E4,B.x(B.a([D.bOd,D.bOe,G.dfm(K.yZ,s,v,s,new A.cwT(this,d,e,x),r,C.v)],y.p),C.C,C.h,C.i),s)}}
var z=a.updateTypes(["Ra(L)","z(ob)"])
A.cYS.prototype={
$1(d){return d.a===this.a},
$S:99}
A.cYT.prototype={
$1(d){return d.b},
$S:1624}
A.cQo.prototype={
$0(){return this.a.gO().X(0,$.vN().gb0(),y.I).mi()},
$S:1}
A.cQc.prototype={
$1(d){return d.x===C.K5},
$S:104}
A.cQd.prototype={
$2(d,e){var x,w=e.Q
if(w==null)w=e.ch
x=d.Q
return w.bn(0,x==null?d.ch:x)},
$S:325}
A.cQe.prototype={
$1(d){return d.x===C.lV},
$S:104}
A.cQn.prototype={
$1(d){return C.f.aP(C.l.k(B.at(d)),2,"0")+"/"+C.f.aP(C.l.k(B.aj(d)),2,"0")},
$S:126}
A.cQf.prototype={
$0(){var x=this.a
return x.N1(this.b,x.gO())},
$S:0}
A.cQg.prototype={
$0(){var x=this.a
return x.n(new A.cQb(x))},
$S:0}
A.cQb.prototype={
$0(){return this.a.w=D.BG},
$S:0}
A.cQh.prototype={
$0(){var x=this.a
return x.n(new A.cQa(x))},
$S:0}
A.cQa.prototype={
$0(){return this.a.w=D.afi},
$S:0}
A.cQi.prototype={
$0(){var x=this.a,w=x.c
w.toString
return A.Sw(w,x.gO(),this.b)},
$S:0}
A.cQj.prototype={
$1(d){return d.x===C.lV},
$S:104}
A.cQk.prototype={
$1(d){return d.x===C.lV},
$S:104}
A.cQl.prototype={
$0(){return this.a.gO().X(0,$.vN().gb0(),y.I).Gm(this.b.a)},
$S:0}
A.cQm.prototype={
$0(){var x=this.a,w=x.at==="cta_opened"?"Explorada":"Conclu\xedda",v=x.Q
return v==null?w:w+" a "+B.o(this.b.$1(v))},
$S:18}
A.cQ9.prototype={
$1(d){return D.cvI},
$S:z+0}
A.cnC.prototype={
$1(d){var x=this.a
return x.n(new A.cnB(x,d))},
$S:513}
A.cnB.prototype={
$0(){return this.a.f=this.b},
$S:0}
A.cnD.prototype={
$1(d){var x=this.a
return x.n(new A.cnA(x,d))},
$S:94}
A.cnA.prototype={
$0(){return this.a.r=this.b},
$S:0}
A.cnE.prototype={
$0(){var x,w,v,u=this.a
u.n(new A.cnz(u))
if(u.w!=null)return
x=B.ai(this.b,!1)
w=C.f.B(u.d.a.a)
v=C.f.B(u.e.a.a)
if(v.length===0)v=null
x.ai(new A.aPc(w,v,u.f,u.r))},
$S:0}
A.cnz.prototype={
$0(){var x=this.a
x.w=C.f.B(x.d.a.a).length===0?"A tarefa precisa de um t\xedtulo":null},
$S:0}
A.cwS.prototype={
$1(d){var x=d.b
return x==null?null:x.w},
$S:46}
A.cwT.prototype={
$1(d){var x=this
return x.a.Nd(0,x.b,x.c,J.dd4(x.d,new A.cwR(d)))},
$S:282}
A.cwR.prototype={
$1(d){return d.a===this.a.a},
$S:z+1}
A.dbi.prototype={
$1(d){return this.aMo(d)},
aMo(d){var x=0,w=B.n(y.r),v,u=2,t=[],s,r,q,p,o,n,m
var $async$$1=B.j(function(e,f){if(e===1){t.push(f)
x=u}for(;;)switch(x){case 0:u=4
p=$.Q().b
p===$&&B.b()
x=7
return B.d(p.R("task_templates").ck(0),$async$$1)
case 7:s=f
r=B.I(y.N,y.c)
for(p=J.ab(s),o=y.P;p.q();){q=p.gC(p)
J.b5(r,B.a0(J.i(o.a(q),"id")),B.dU7(q))}v=r
x=1
break
u=2
x=6
break
case 4:u=3
m=t.pop()
v=D.bKl
x=1
break
x=6
break
case 3:x=2
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$$1,w)},
$S:1625}
A.d2m.prototype={
$1(d){var x=null,w=this.a,v=y.p,u=B.a([B.f(w.e,x,x,x,x,C.acL,x,x)],v)
w=w.f
if(C.f.B(w==null?"":w).length!==0){w.toString
C.e.m(u,B.a([C.N,B.f(C.f.B(w),x,x,x,x,D.cbw,x,x)],v))}u.push(C.bu)
u.push(new B.aq(B.Fx(D.aGF,D.cnL,new A.d2j(d),x),x))
if(this.b!=null)C.e.m(u,B.a([C.N,new B.aq(B.fL(M.adc,new A.d2k(d),x),x)],v))
u.push(C.am)
u.push(new B.aq(B.d1(C.nB,x,x,new A.d2l(d),x,x),x))
return B.bM(!0,new B.M(C.PB,B.x(u,C.C,C.h,C.I),x),x,C.a3,!0)},
$S:32}
A.d2j.prototype={
$0(){return B.ai(this.a,!1).ai("done")},
$S:0}
A.d2k.prototype={
$0(){return B.ai(this.a,!1).ai("open")},
$S:0}
A.d2l.prototype={
$0(){return B.ai(this.a,!1).bk()},
$S:0};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bt,[A.cYS,A.cYT,A.cQc,A.cQe,A.cQn,A.cQj,A.cQk,A.cQ9,A.cnC,A.cnD,A.cwS,A.cwT,A.cwR,A.dbi,A.d2m])
w(A.aWe,B.fk)
w(A.adi,B.dH)
w(A.aWd,B.dE)
x(B.bN,[A.cQo,A.cQf,A.cQg,A.cQb,A.cQh,A.cQa,A.cQi,A.cQl,A.cQm,A.cnB,A.cnA,A.cnE,A.cnz,A.d2j,A.d2k,A.d2l])
w(A.cQd,B.cj)
w(A.aPc,B.O)
w(A.Ra,B.J)
w(A.aPd,B.a_)
w(A.ajK,B.eu)})()
B.bw(b.typeUniverse,JSON.parse('{"adi":{"J":[],"e":[],"h":[]},"Ra":{"J":[],"e":[],"h":[]},"aWd":{"a_":["adi"]},"aPd":{"a_":["Ra"]},"ajK":{"J":[],"e":[],"h":[]}}'))
var y=(function rtii(){var x=B.A
return{F:x("ar<r<ob>?>"),D:x("ar<dw?>"),R:x("eL"),v:x("eS"),Z:x("q4"),e:x("E<a2<c,D4>>"),B:x("E<dw?>"),E:x("q<io>"),G:x("q<dw>"),s:x("q<c>"),p:x("q<e>"),r:x("a2<c,D4>"),P:x("a2<c,@>"),U:x("ez<+(c,c),c>"),w:x("dz"),N:x("c"),I:x("qH"),z:x("D3"),c:x("D4"),A:x("a3<+(c,c)>"),g:x("aPc"),q:x("dj"),h:x("a2<c,@>?"),X:x("O?"),T:x("c?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.aGF=new B.b_(C.cF,null,null,null,null,null)
D.aK3=new I.Ms(!1,!1,null,null)
D.aKa=new B.kp(null,"Sem tarefas recomendadas por agora","Bom trabalho!",null,!1,null,!1,null)
D.bgR=x([D.aKa],y.p)
D.aK5=new B.VY(D.bgR,0,null)
D.aK6=new B.kp(null,"Ainda n\xe3o criaram nenhuma tarefa vossa.",null,null,!1,null,!1,null)
D.aKb=new B.kp(null,"Ainda n\xe3o conclu\xedram nenhuma tarefa.",null,null,!1,null,!1,null)
D.aKd=new E.Gc("Feito",null)
D.aKe=new E.Gc("As vossas tarefas",null)
D.aKf=new E.Gc("Pr\xf3ximas tarefas",null)
D.aKr=new B.eV("Nova",C.en,null)
D.aKD=new B.k0("Tarefas","O plano guia-vos, voc\xeas executam.",null)
D.bKl=new B.ca(C.cH,[],B.A("ca<c,D4>"))
D.bOd=new B.M(C.bI,C.acW,null)
D.avZ=new B.a1(20,2,20,10)
D.cej=new B.C("Com base no que tens procurado.",null,C.J,null,null,null,null,null,null,null)
D.bOe=new B.M(D.avZ,D.cej,null)
D.ciO=new B.C("Criadas por voc\xeas, sem limite.",null,C.J,null,null,null,null,null,null,null)
D.bOF=new B.M(C.kb,D.ciO,null)
D.crj=B.cg("ajK")
D.c_U=new B.fr([D.crj],B.A("fr<l2>"))
D.cbw=new B.R(!0,null,null,null,null,null,14,null,null,null,null,null,1.45,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cnL=new B.C("Marcar como feita",null,null,null,null,null,null,null,null,null)
D.cvI=new A.Ra(null)
D.cvX=new A.ajK(null)
D.BG=new A.aWe(0,"todo")
D.afi=new A.aWe(1,"done")})();(function lazyInitializers(){var x=a.lazyFinal
x($,"emO","dHK",()=>B.e_(new A.dbi(),null,!1,null,null,y.r))})()};
(a=>{a["ufqpkXO8Bh2v8IxBSzQePANy5wI="]=a.current})($__dart_deferred_initializers__);