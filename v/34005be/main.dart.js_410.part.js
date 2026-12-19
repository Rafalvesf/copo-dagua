((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dux(d,e,f){var x=e.i("@<0>").b7(f),w=new B.aU($.aX,x.i("aU<+(1,2)>")),v=new A.OS(d.a,e.i("OS<0>")),u=new A.OS(d.b,f.i("OS<0>"))
A.dEa(B.a([v,u],y.a),new A.b8Q(new B.Q0(w,x.i("Q0<+(1,2)>")),v,u,e,f))
return w},
dEa(d,e){var x={},w=x.a=x.b=0,v=new A.c_c(x,d,e)
for(;w<2;++w)d[w].bmz(v)},
b8Q:function b8Q(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6a:function a6a(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OS:function OS(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
c_d:function c_d(d,e){this.a=d
this.b=e},
c_e:function c_e(d,e){this.a=d
this.b=e},
c_c:function c_c(d,e,f){this.a=d
this.b=e
this.c=f},
alj(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$alj=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alN(),$async$alj)
case 6:t=e
$.cKU=B.dq(J.i(t,"platform_commission_percentage"))
$.d1A=B.b6Z(J.i(t,"organizer_fee_tiers"),$.cKU)
s=J.i(t,"partner_fee_tiers")
r=new A.cGV()
if(y.j.b(s)&&J.dO(s)){q=B.a([],y.s)
for(n=J.bc(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dq(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dq(J.i(p,"pct"))))+"% at\xe9 "+B.aI(B.dq(J.i(p,"up_to")),!1)
J.bf(q,l)}$.cKV=J.lA(q,", ")}else{k=B.aC(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cKV=o>0?B.p(r.$1(o))+"%":""}v=1
x=5
break
case 3:v=2
i=u.pop()
x=5
break
case 2:x=1
break
case 5:return B.l(null,w)
case 1:return B.k(u.at(-1),w)}})
return B.m($async$alj,w)},
d10(d){var x
if(typeof d=="number")x=d
else{x=B.fh(B.p(d))
if(x==null)x=0}return x},
df_(d){var x
if(d==null)x=null
else{x=B.cM(B.p(d))
x=x==null?null:x.cP()}return x},
cFC(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cw(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cw(x==null?"":x))],y.s),new A.cFJ(),y.U).a1(0," & ")
return x.length===0?"Cliente":x},
d0t(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c7(a0),w=x.gV(a0);w.q();){v=w.gD(w)
f.j(0,B.Y(J.i(v,"id")),v)}u=new A.cF2(a2)
t=new A.cF3()
w=B.a([],y.P)
for(v=J.c7(a1),s=v.gV(a1);s.q();)w.push(new A.cF1(f,s.gD(s),a2,d,t).$0())
r=B.F(g,y.i)
for(g=v.gV(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.Y(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.fh(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gV(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cJd(p,J.cw(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cM(B.p(m))
m=m==null?h:m.cP()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cw(l==null?"":l)
k=D.bGa.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.fh(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G5(o,p,n,m,l,k,j,v==null?0:v))}return new A.lU(e,d,g,w,D.Wj,D.Wk,h)},
cGV:function cGV(){},
G5:function G5(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
ra:function ra(d,e,f,g,h,i,j,k,l,m,n){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k
_.x=l
_.y=m
_.z=n},
lU:function lU(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
bup:function bup(){},
buq:function buq(){},
buj:function buj(){},
bun:function bun(){},
buo:function buo(){},
bui:function bui(){},
bul:function bul(){},
bum:function bum(){},
buk:function buk(){},
cFJ:function cFJ(){},
cF2:function cF2(d){this.a=d},
cF3:function cF3(){},
cF1:function cF1(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DW:function DW(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHd:function aHd(){this.c=this.a=this.d=null},
bYp:function bYp(d,e){this.a=d
this.b=e},
bYq:function bYq(d){this.a=d},
bYu:function bYu(d,e){this.a=d
this.b=e},
bYt:function bYt(d){this.a=d},
bYv:function bYv(d,e){this.a=d
this.b=e},
bYs:function bYs(d){this.a=d},
bYw:function bYw(d,e){this.a=d
this.b=e},
bYr:function bYr(d){this.a=d},
Zt:function Zt(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[296]
H=c[149]
E=c[69]
F=c[150]
A=a.updateHolder(c[133],A)
D=c[438]
I=c[429]
A.a6a.prototype={
k(d){var x,w,v="ParallelWaitError",u=this.c
if(u==null){u=this.d
x=u<=1
if(x)return v
return"ParallelWaitError("+u+" errors)"}x=this.d
w=x>1
if(w)x="("+x+" errors)"
else x=""
return v+x+": "+B.p(u.a)},
gmV(){var x=this.c
x=x==null?null:x.b
return x==null?B.fc.prototype.gmV.call(this):x}}
A.OS.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bmz(d){this.a.cD(new A.c_d(this,d),new A.c_e(this,d),y.d)}}
A.G5.prototype={
gFe(){var x=this.r-this.w
return x<0?0:x}}
A.ra.prototype={
gbx1(){return this.e==="Pago"},
gpT(d){var x=this.z
return x>0?x:this.f}}
A.lU.prototype={
gaBr(){var x=this.d
return new B.a7(x,new A.bup(),B.a8(x).i("a7<1>")).cu(0,0,new A.buq())},
gay8(){return C.e.cu(this.c,0,new A.buj())},
gaBs(){var x=this.d
return new B.a7(x,new A.bun(),B.a8(x).i("a7<1>")).cu(0,0,new A.buo())},
gay9(){return C.e.cu(this.c,0,new A.bui())},
gbA7(){var x=this.d
return new B.a7(x,new A.bul(),B.a8(x).i("a7<1>")).cu(0,0,new A.bum())},
gayo(){return C.e.cu(this.e,0,new A.buk())}}
A.DW.prototype={
R(){return new A.aHd()},
lV(d){return this.e.$0()}}
A.aHd.prototype={
zq(d,e){return this.bgL(d,e)},
bgL(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zq=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYp(r,d))
u=4
q=null
x=7
return B.d(A.dux(new B.V(r.a.lV(0),B.dc("files","")),y.e,y.z),$async$zq)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$zq)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.O(y.q).f.a3(D.c_g)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bYq(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zq,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lw(22),t=x.a.c,s=x.d
return B.y(w,B.w(B.a([new A.Zt(I.OX,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYu(x,v),w),G.CB,new A.Zt(C.qu,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYv(x,v),w),G.CB,new A.Zt(C.o6,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYw(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ie,w,w,w)}}
A.Zt.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.aW(u.c,$.ay,t,t,20),C.r,t,t,new B.S(C.al,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.X(B.w(B.a([B.h(u.d,t,t,t,t,C.bH,t,t),B.h(u.e,t,t,t,t,C.hw,t,t)],x),C.G,C.h,C.k),1)
v=$.ay
return B.fz(!1,s,!0,new B.O(C.lN,B.I(B.a([p,C.ag,w,r?B.aB(B.RG(t,v,t,t,t,t,t,2,t,t),20,20):B.aW(C.vu,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["C(ra)","T(T,ra)","D<~>(lU)","T(T,G5)","T(T,MF)","ra()"])
A.b8Q.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dB(0,new B.V(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jE(new A.a6a(new B.V(x,w),t,d,v.d.i("@<0>").b7(v.e).i("a6a<+(1?,2?),+(hh?,hh?)>")))}},
$S:11}
A.c_d.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bo(1)")}}
A.c_e.prototype={
$2(d,e){this.a.c=new B.hh(d,e)
this.b.$1(1)},
$S:26}
A.c_c.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cGV.prototype={
$1(d){return C.l.aB(d,1)===0?C.l.a7(d,0):C.l.a7(d,1)},
$S:191}
A.bup.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buq.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.buj.prototype={
$2(d,e){return d+e.gFe()},
$S:z+3}
A.bun.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buo.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.ls(x,w>0?w:x))},
$S:z+1}
A.bui.prototype={
$2(d,e){var x=e.gFe()
return d+(x+F.ls(x,e.r))},
$S:z+3}
A.bul.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bum.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.ls(x,w>0?w:x)},
$S:z+1}
A.buk.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cFJ.prototype={
$1(d){return d.length!==0},
$S:6}
A.cF2.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cFC(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cw(x==null?"Parceiro":x)}return x},
$S:478}
A.cF3.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cw(x==null?"":x)},
$S:478}
A.cF1.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cFC(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cw(k)
k=l?p:J.i(m,"booking_number")
k=H.cJd(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bGF.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bGQ.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d10(n.h(o,"amount"))
s=A.df_(n.h(o,"paid_at"))
r=A.df_(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cw(o==null?"":o)
n=q.e.$1(m)
return new A.ra(k,w,j,v,u,t,s,r,o,n,A.d10(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYp.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYq.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYu.prototype={
$0(){return this.a.zq("pdf",new A.bYt(this.b))},
$S:0}
A.bYt.prototype={
$1(d){return this.aED(d)},
aED(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ci("files")
B.ci("files")
x=3
return B.d(E.cQs(d,u.a),$async$$1)
case 3:t=f
B.ci("files")
s=E.d1Y(d,"pdf")
B.ci("files")
v=B.a_p(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYv.prototype={
$0(){return this.a.zq("xlsx",new A.bYs(this.b))},
$S:0}
A.bYs.prototype={
$1(d){return this.aEC(d)},
aEC(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ci("files")
B.ci("files")
t=E.dPX(d,u.a)
B.ci("files")
s=E.d1Y(d,"xlsx")
B.ci("files")
v=B.a_p(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYw.prototype={
$0(){return this.a.zq("rec",new A.bYr(this.b))},
$S:0}
A.bYr.prototype={
$1(d){return this.aEB(d)},
aEB(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ci("files")
B.ci("files")
x=2
return B.d(E.cQf(d,v.a),$async$$1)
case 2:u=f
B.ci("files")
t=E.d1Y(new A.lU("Comprovativos",d.b,d.c,d.d,D.Wj,D.Wk,null),"pdf")
B.ci("files")
x=3
return B.d(B.a_p(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bu,[A.b8Q,A.c_d,A.c_c,A.cGV,A.bup,A.bun,A.bul,A.cFJ,A.cF2,A.cF3,A.bYt,A.bYs,A.bYr])
w(A.a6a,B.fc)
x(B.N,[A.OS,A.G5,A.ra,A.lU])
x(B.cC,[A.c_e,A.buq,A.buj,A.buo,A.bui,A.bum,A.buk])
x(B.bS,[A.cF1,A.bYp,A.bYq,A.bYu,A.bYv,A.bYw])
w(A.DW,B.J)
w(A.aHd,B.a2)
w(A.Zt,B.G)})()
B.bF(b.typeUniverse,JSON.parse('{"a6a":{"fc":[]},"DW":{"J":[],"e":[],"f":[]},"aHd":{"a2":["DW"]},"Zt":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{w:x("c8<c,c>"),b:x("r<G5>"),P:x("r<ra>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OS<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bo"),e:x("lU"),N:x("c"),U:x("a7<c>"),q:x("df"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Wk=x([],B.B("r<a8h>"))
D.Wj=x([],B.B("r<MF>"))
D.bIL={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGa=new B.c8(D.bIL,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bIl={deposit:0,final_payment:1,guest_share:2}
D.bGF=new B.c8(D.bIl,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bIB={paid:0,pending:1,failed:2,refunded:3}
D.bGQ=new B.c8(D.bIB,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c91=new B.E("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c_g=new B.bK(D.c91,null,null,null,null,null,null,null,null,null,null,null,null,C.S,!1,null,null,null,C.x,null)})()};
(a=>{a["HYTii6ebrxEuBC9BorDCiT8VInY="]=a.current})($__dart_deferred_initializers__);