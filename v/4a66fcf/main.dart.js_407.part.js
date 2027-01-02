((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
du9(d,e,f){var x=e.i("@<0>").b7(f),w=new B.aU($.aW,x.i("aU<+(1,2)>")),v=new A.OS(d.a,e.i("OS<0>")),u=new A.OS(d.b,f.i("OS<0>"))
A.dDN(B.a([v,u],y.a),new A.b8O(new B.Q_(w,x.i("Q_<+(1,2)>")),v,u,e,f))
return w},
dDN(d,e){var x={},w=x.a=x.b=0,v=new A.c_a(x,d,e)
for(;w<2;++w)d[w].bmk(v)},
b8O:function b8O(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a67:function a67(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OS:function OS(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
c_b:function c_b(d,e){this.a=d
this.b=e},
c_c:function c_c(d,e){this.a=d
this.b=e},
c_a:function c_a(d,e,f){this.a=d
this.b=e
this.c=f},
alg(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$alg=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alL(),$async$alg)
case 6:t=e
$.cKy=B.dq(J.i(t,"platform_commission_percentage"))
$.d1d=B.b6X(J.i(t,"organizer_fee_tiers"),$.cKy)
s=J.i(t,"partner_fee_tiers")
r=new A.cGB()
if(y.j.b(s)&&J.dM(s)){q=B.a([],y.s)
for(n=J.bc(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.dq(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.dq(J.i(p,"pct"))))+"% at\xe9 "+B.aI(B.dq(J.i(p,"up_to")),!1)
J.bf(q,l)}$.cKz=J.lA(q,", ")}else{k=B.aC(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cKz=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$alg,w)},
d0E(d){var x
if(typeof d=="number")x=d
else{x=B.ff(B.p(d))
if(x==null)x=0}return x},
deC(d){var x
if(d==null)x=null
else{x=B.cM(B.p(d))
x=x==null?null:x.cW()}return x},
cFi(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cv(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cv(x==null?"":x))],y.s),new A.cFp(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
d06(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.E(g,y.c)
for(x=J.c6(a0),w=x.gV(a0);w.q();){v=w.gD(w)
f.j(0,B.X(J.i(v,"id")),v)}u=new A.cEJ(a2)
t=new A.cEK()
w=B.a([],y.P)
for(v=J.c6(a1),s=v.gV(a1);s.q();)w.push(new A.cEI(f,s.gD(s),a2,d,t).$0())
r=B.E(g,y.i)
for(g=v.gV(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.X(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.ff(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gV(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cIS(p,J.cv(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cM(B.p(m))
m=m==null?h:m.cW()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cv(l==null?"":l)
k=D.bG5.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.ff(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G4(o,p,n,m,l,k,j,v==null?0:v))}return new A.lU(e,d,g,w,D.Wd,D.We,h)},
cGB:function cGB(){},
G4:function G4(d,e,f,g,h,i,j,k){var _=this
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
bun:function bun(){},
buo:function buo(){},
buh:function buh(){},
bul:function bul(){},
bum:function bum(){},
bug:function bug(){},
buj:function buj(){},
buk:function buk(){},
bui:function bui(){},
cFp:function cFp(){},
cEJ:function cEJ(d){this.a=d},
cEK:function cEK(){},
cEI:function cEI(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DV:function DV(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHc:function aHc(){this.c=this.a=this.d=null},
bYn:function bYn(d,e){this.a=d
this.b=e},
bYo:function bYo(d){this.a=d},
bYs:function bYs(d,e){this.a=d
this.b=e},
bYr:function bYr(d){this.a=d},
bYt:function bYt(d,e){this.a=d
this.b=e},
bYq:function bYq(d){this.a=d},
bYu:function bYu(d,e){this.a=d
this.b=e},
bYp:function bYp(d){this.a=d},
Zs:function Zs(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[294]
H=c[149]
E=c[69]
F=c[150]
A=a.updateHolder(c[133],A)
D=c[435]
I=c[426]
A.a67.prototype={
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
bmk(d){this.a.cD(new A.c_b(this,d),new A.c_c(this,d),y.d)}}
A.G4.prototype={
gFe(){var x=this.r-this.w
return x<0?0:x}}
A.ra.prototype={
gbwP(){return this.e==="Pago"},
gpT(d){var x=this.z
return x>0?x:this.f}}
A.lU.prototype={
gaBh(){var x=this.d
return new B.a7(x,new A.bun(),B.a8(x).i("a7<1>")).cu(0,0,new A.buo())},
gay_(){return C.e.cu(this.c,0,new A.buh())},
gaBi(){var x=this.d
return new B.a7(x,new A.bul(),B.a8(x).i("a7<1>")).cu(0,0,new A.bum())},
gay0(){return C.e.cu(this.c,0,new A.bug())},
gbzV(){var x=this.d
return new B.a7(x,new A.buj(),B.a8(x).i("a7<1>")).cu(0,0,new A.buk())},
gayf(){return C.e.cu(this.e,0,new A.bui())}}
A.DV.prototype={
R(){return new A.aHc()},
lV(d){return this.e.$0()}}
A.aHc.prototype={
zp(d,e){return this.bgx(d,e)},
bgx(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zp=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYn(r,d))
u=4
q=null
x=7
return B.d(A.du9(new B.V(r.a.lV(0),B.dc("files","")),y.e,y.z),$async$zp)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$zp)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.O(y.q).f.a3(D.c_a)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bYo(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zp,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lw(22),t=x.a.c,s=x.d
return B.y(w,B.w(B.a([new A.Zs(I.OR,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYs(x,v),w),G.CA,new A.Zs(C.vA,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYt(x,v),w),G.CA,new A.Zs(C.o1,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYu(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ie,w,w,w)}}
A.Zs.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.aX(u.c,$.ay,t,t,20),C.r,t,t,new B.S(C.al,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.Z(B.w(B.a([B.h(u.d,t,t,t,t,C.bH,t,t),B.h(u.e,t,t,t,t,C.hw,t,t)],x),C.G,C.h,C.k),1)
v=$.ay
return B.fy(!1,s,!0,new B.O(C.lM,B.J(B.a([p,C.af,w,r?B.aB(B.RF(t,v,t,t,t,t,t,2,t,t),20,20):B.aX(C.vs,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["C(ra)","T(T,ra)","D<~>(lU)","T(T,G4)","T(T,ME)","ra()"])
A.b8O.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dB(0,new B.V(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jE(new A.a67(new B.V(x,w),t,d,v.d.i("@<0>").b7(v.e).i("a67<+(1?,2?),+(hg?,hg?)>")))}},
$S:11}
A.c_b.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bo(1)")}}
A.c_c.prototype={
$2(d,e){this.a.c=new B.hg(d,e)
this.b.$1(1)},
$S:26}
A.c_a.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:11}
A.cGB.prototype={
$1(d){return C.l.aD(d,1)===0?C.l.a7(d,0):C.l.a7(d,1)},
$S:160}
A.bun.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buo.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.buh.prototype={
$2(d,e){return d+e.gFe()},
$S:z+3}
A.bul.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.bum.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.ls(x,w>0?w:x))},
$S:z+1}
A.bug.prototype={
$2(d,e){var x=e.gFe()
return d+(x+F.ls(x,e.r))},
$S:z+3}
A.buj.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buk.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.ls(x,w>0?w:x)},
$S:z+1}
A.bui.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cFp.prototype={
$1(d){return d.length!==0},
$S:6}
A.cEJ.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cFi(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cv(x==null?"Parceiro":x)}return x},
$S:495}
A.cEK.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cv(x==null?"":x)},
$S:495}
A.cEI.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cFi(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cv(k)
k=l?p:J.i(m,"booking_number")
k=H.cIS(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bGA.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bGL.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d0E(n.h(o,"amount"))
s=A.deC(n.h(o,"paid_at"))
r=A.deC(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cv(o==null?"":o)
n=q.e.$1(m)
return new A.ra(k,w,j,v,u,t,s,r,o,n,A.d0E(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYn.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYo.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYs.prototype={
$0(){return this.a.zp("pdf",new A.bYr(this.b))},
$S:0}
A.bYr.prototype={
$1(d){return this.aEt(d)},
aEt(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ci("files")
B.ci("files")
x=3
return B.d(E.cQ6(d,u.a),$async$$1)
case 3:t=f
B.ci("files")
s=E.d1B(d,"pdf")
B.ci("files")
v=B.a_o(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYt.prototype={
$0(){return this.a.zp("xlsx",new A.bYq(this.b))},
$S:0}
A.bYq.prototype={
$1(d){return this.aEs(d)},
aEs(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ci("files")
B.ci("files")
t=E.dPz(d,u.a)
B.ci("files")
s=E.d1B(d,"xlsx")
B.ci("files")
v=B.a_o(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYu.prototype={
$0(){return this.a.zp("rec",new A.bYp(this.b))},
$S:0}
A.bYp.prototype={
$1(d){return this.aEr(d)},
aEr(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.ci("files")
B.ci("files")
x=2
return B.d(E.cPU(d,v.a),$async$$1)
case 2:u=f
B.ci("files")
t=E.d1B(new A.lU("Comprovativos",d.b,d.c,d.d,D.Wd,D.We,null),"pdf")
B.ci("files")
x=3
return B.d(B.a_o(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bx,[A.b8O,A.c_b,A.c_a,A.cGB,A.bun,A.bul,A.buj,A.cFp,A.cEJ,A.cEK,A.bYr,A.bYq,A.bYp])
w(A.a67,B.fc)
x(B.N,[A.OS,A.G4,A.ra,A.lU])
x(B.cG,[A.c_c,A.buo,A.buh,A.bum,A.bug,A.buk,A.bui])
x(B.bS,[A.cEI,A.bYn,A.bYo,A.bYs,A.bYt,A.bYu])
w(A.DV,B.I)
w(A.aHc,B.a2)
w(A.Zs,B.G)})()
B.bH(b.typeUniverse,JSON.parse('{"a67":{"fc":[]},"DV":{"I":[],"e":[],"f":[]},"aHc":{"a2":["DV"]},"Zs":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{w:x("c8<c,c>"),b:x("r<G4>"),P:x("r<ra>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OS<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bo"),e:x("lU"),N:x("c"),U:x("a7<c>"),q:x("dk"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.We=x([],B.B("r<a8e>"))
D.Wd=x([],B.B("r<ME>"))
D.bIG={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bG5=new B.c8(D.bIG,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bIg={deposit:0,final_payment:1,guest_share:2}
D.bGA=new B.c8(D.bIg,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bIw={paid:0,pending:1,failed:2,refunded:3}
D.bGL=new B.c8(D.bIw,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c8V=new B.F("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c_a=new B.bK(D.c8V,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["NFTg/esSTjqL0k98EqCYTIO1XKE="]=a.current})($__dart_deferred_initializers__);