((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
du6(d,e,f){var x=e.i("@<0>").b8(f),w=new B.aR($.aW,x.i("aR<+(1,2)>")),v=new A.OW(d.a,e.i("OW<0>")),u=new A.OW(d.b,f.i("OW<0>"))
A.dDI(B.a([v,u],y.a),new A.b94(new B.Q4(w,x.i("Q4<+(1,2)>")),v,u,e,f))
return w},
dDI(d,e){var x={},w=x.a=x.b=0,v=new A.c_q(x,d,e)
for(;w<2;++w)d[w].bms(v)},
b94:function b94(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6j:function a6j(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OW:function OW(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
c_r:function c_r(d,e){this.a=d
this.b=e},
c_s:function c_s(d,e){this.a=d
this.b=e},
c_q:function c_q(d,e,f){this.a=d
this.b=e
this.c=f},
als(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$als=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alV(),$async$als)
case 6:t=e
$.cKt=B.ds(J.i(t,"platform_commission_percentage"))
$.d18=B.b7d(J.i(t,"organizer_fee_tiers"),$.cKt)
s=J.i(t,"partner_fee_tiers")
r=new A.cGz()
if(y.j.b(s)&&J.dP(s)){q=B.a([],y.s)
for(n=J.bd(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.ds(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.ds(J.i(p,"pct"))))+"% at\xe9 "+B.aH(B.ds(J.i(p,"up_to")),!1)
J.bg(q,l)}$.cKu=J.lD(q,", ")}else{k=B.aC(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cKu=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$als,w)},
d0B(d){var x
if(typeof d=="number")x=d
else{x=B.f5(B.p(d))
if(x==null)x=0}return x},
dez(d){var x
if(d==null)x=null
else{x=B.cR(B.p(d))
x=x==null?null:x.d6()}return x},
cFh(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cy(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cy(x==null?"":x))],y.s),new A.cFo(),y.U).a1(0," & ")
return x.length===0?"Cliente":x},
d00(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c5(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.X(J.i(v,"id")),v)}u=new A.cEI(a2)
t=new A.cEJ()
w=B.a([],y.P)
for(v=J.c5(a1),s=v.gW(a1);s.q();)w.push(new A.cEH(f,s.gD(s),a2,d,t).$0())
r=B.F(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.X(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.f5(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cIO(p,J.cy(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cR(B.p(m))
m=m==null?h:m.d6()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cy(l==null?"":l)
k=D.bGT.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f5(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G4(o,p,n,m,l,k,j,v==null?0:v))}return new A.lV(e,d,g,w,D.Wi,D.Wj,h)},
cGz:function cGz(){},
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
lV:function lV(d,e,f,g,h,i,j){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j},
buC:function buC(){},
buD:function buD(){},
buw:function buw(){},
buA:function buA(){},
buB:function buB(){},
buv:function buv(){},
buy:function buy(){},
buz:function buz(){},
bux:function bux(){},
cFo:function cFo(){},
cEI:function cEI(d){this.a=d},
cEJ:function cEJ(){},
cEH:function cEH(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DZ:function DZ(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHk:function aHk(){this.c=this.a=this.d=null},
bYD:function bYD(d,e){this.a=d
this.b=e},
bYE:function bYE(d){this.a=d},
bYI:function bYI(d,e){this.a=d
this.b=e},
bYH:function bYH(d){this.a=d},
bYJ:function bYJ(d,e){this.a=d
this.b=e},
bYG:function bYG(d){this.a=d},
bYK:function bYK(d,e){this.a=d
this.b=e},
bYF:function bYF(d){this.a=d},
ZE:function ZE(d,e,f,g,h,i){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.r=h
_.a=i}},D,I
J=c[1]
B=c[0]
C=c[2]
G=c[300]
H=c[150]
E=c[69]
F=c[151]
A=a.updateHolder(c[133],A)
D=c[444]
I=c[435]
A.a6j.prototype={
k(d){var x,w,v="ParallelWaitError",u=this.c
if(u==null){u=this.d
x=u<=1
if(x)return v
return"ParallelWaitError("+u+" errors)"}x=this.d
w=x>1
if(w)x="("+x+" errors)"
else x=""
return v+x+": "+B.p(u.a)},
gn0(){var x=this.c
x=x==null?null:x.b
return x==null?B.fe.prototype.gn0.call(this):x}}
A.OW.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bms(d){this.a.cI(new A.c_r(this,d),new A.c_s(this,d),y.d)}}
A.G4.prototype={
gFf(){var x=this.r-this.w
return x<0?0:x}}
A.ra.prototype={
gbwY(){return this.e==="Pago"},
gpZ(d){var x=this.z
return x>0?x:this.f}}
A.lV.prototype={
gaBo(){var x=this.d
return new B.a7(x,new A.buC(),B.a8(x).i("a7<1>")).cP(0,0,new A.buD())},
gay5(){return C.e.cP(this.c,0,new A.buw())},
gaBp(){var x=this.d
return new B.a7(x,new A.buA(),B.a8(x).i("a7<1>")).cP(0,0,new A.buB())},
gay6(){return C.e.cP(this.c,0,new A.buv())},
gbA2(){var x=this.d
return new B.a7(x,new A.buy(),B.a8(x).i("a7<1>")).cP(0,0,new A.buz())},
gayl(){return C.e.cP(this.e,0,new A.bux())}}
A.DZ.prototype={
P(){return new A.aHk()},
m_(d){return this.e.$0()}}
A.aHk.prototype={
zr(d,e){return this.bgF(d,e)},
bgF(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zr=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYD(r,d))
u=4
q=null
x=7
return B.d(A.du6(new B.W(r.a.m_(0),B.db("files","")),y.e,y.z),$async$zr)
case 7:p=g
q=p.a
x=8
return B.d(e.$1(q),$async$zr)
case 8:s.push(6)
x=5
break
case 4:u=3
m=t.pop()
n=r.c
if(n!=null)n.O(y.q).f.a3(D.c_H)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bYE(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zr,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lz(22),t=x.a.c,s=x.d
return B.y(w,B.x(B.a([new A.ZE(I.OV,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYI(x,v),w),G.CE,new A.ZE(C.vz,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYJ(x,v),w),G.CE,new A.ZE(C.qp,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYK(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ib,w,w,w)}}
A.ZE.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.aZ(u.c,$.ay,t,t,20),C.r,t,t,new B.R(C.an,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a2(B.x(B.a([B.h(u.d,t,t,t,t,C.bC,t,t),B.h(u.e,t,t,t,t,C.hu,t,t)],x),C.G,C.h,C.k),1)
v=$.ay
return B.f9(!1,s,!0,new B.Q(C.lH,B.K(B.a([p,C.ah,w,r?B.aF(B.RF(t,v,t,t,t,t,t,2,t,t),20,20):B.aZ(C.vt,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["C(ra)","T(T,ra)","D<~>(lV)","T(T,G4)","T(T,MI)","ra()"])
A.b94.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dG(0,new B.W(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jG(new A.a6j(new B.W(x,w),t,d,v.d.i("@<0>").b8(v.e).i("a6j<+(1?,2?),+(hg?,hg?)>")))}},
$S:12}
A.c_r.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bn(1)")}}
A.c_s.prototype={
$2(d,e){this.a.c=new B.hg(d,e)
this.b.$1(1)},
$S:24}
A.c_q.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:12}
A.cGz.prototype={
$1(d){return C.l.aD(d,1)===0?C.l.a9(d,0):C.l.a9(d,1)},
$S:190}
A.buC.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buD.prototype={
$2(d,e){return d+e.f},
$S:z+1}
A.buw.prototype={
$2(d,e){return d+e.gFf()},
$S:z+3}
A.buA.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buB.prototype={
$2(d,e){var x=e.f,w=e.z
return d+(x+F.lv(x,w>0?w:x))},
$S:z+1}
A.buv.prototype={
$2(d,e){var x=e.gFf()
return d+(x+F.lv(x,e.r))},
$S:z+3}
A.buy.prototype={
$1(d){return d.e==="Pago"},
$S:z+0}
A.buz.prototype={
$2(d,e){var x=e.f,w=e.z
return d+F.lv(x,w>0?w:x)},
$S:z+1}
A.bux.prototype={
$2(d,e){return d+e.c},
$S:z+4}
A.cFo.prototype={
$1(d){return d.length!==0},
$S:7}
A.cEI.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cFh(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cy(x==null?"Parceiro":x)}return x},
$S:451}
A.cEJ.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cy(x==null?"":x)},
$S:451}
A.cEH.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cFh(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cy(k)
k=l?p:J.i(m,"booking_number")
k=H.cIO(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bHp.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bHA.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d0B(n.h(o,"amount"))
s=A.dez(n.h(o,"paid_at"))
r=A.dez(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cy(o==null?"":o)
n=q.e.$1(m)
return new A.ra(k,w,j,v,u,t,s,r,o,n,A.d0B(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYD.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYE.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYI.prototype={
$0(){return this.a.zr("pdf",new A.bYH(this.b))},
$S:0}
A.bYH.prototype={
$1(d){return this.aEB(d)},
aEB(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
x=3
return B.d(E.cPZ(d,u.a),$async$$1)
case 3:t=f
B.cj("files")
s=E.d1v(d,"pdf")
B.cj("files")
v=B.a_z(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYJ.prototype={
$0(){return this.a.zr("xlsx",new A.bYG(this.b))},
$S:0}
A.bYG.prototype={
$1(d){return this.aEA(d)},
aEA(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
t=E.dPq(d,u.a)
B.cj("files")
s=E.d1v(d,"xlsx")
B.cj("files")
v=B.a_z(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYK.prototype={
$0(){return this.a.zr("rec",new A.bYF(this.b))},
$S:0}
A.bYF.prototype={
$1(d){return this.aEz(d)},
aEz(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
x=2
return B.d(E.cPL(d,v.a),$async$$1)
case 2:u=f
B.cj("files")
t=E.d1v(new A.lV("Comprovativos",d.b,d.c,d.d,D.Wi,D.Wj,null),"pdf")
B.cj("files")
x=3
return B.d(B.a_z(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.bw,[A.b94,A.c_r,A.c_q,A.cGz,A.buC,A.buA,A.buy,A.cFo,A.cEI,A.cEJ,A.bYH,A.bYG,A.bYF])
w(A.a6j,B.fe)
x(B.M,[A.OW,A.G4,A.ra,A.lV])
x(B.cJ,[A.c_s,A.buD,A.buw,A.buB,A.buv,A.buz,A.bux])
x(B.bQ,[A.cEH,A.bYD,A.bYE,A.bYI,A.bYJ,A.bYK])
w(A.DZ,B.H)
w(A.aHk,B.a_)
w(A.ZE,B.G)})()
B.bE(b.typeUniverse,JSON.parse('{"a6j":{"fe":[]},"DZ":{"H":[],"e":[],"f":[]},"aHk":{"a_":["DZ"]},"ZE":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.B
return{w:x("ca<c,c>"),b:x("r<G4>"),P:x("r<ra>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OW<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bn"),e:x("lV"),N:x("c"),U:x("a7<c>"),q:x("dj"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Wj=x([],B.B("r<a8n>"))
D.Wi=x([],B.B("r<MI>"))
D.bJv={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGT=new B.ca(D.bJv,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bJ5={deposit:0,final_payment:1,guest_share:2}
D.bHp=new B.ca(D.bJ5,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bJl={paid:0,pending:1,failed:2,refunded:3}
D.bHA=new B.ca(D.bJl,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c9j=new B.E("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c_H=new B.bK(D.c9j,null,null,null,null,null,null,null,null,null,null,null,null,C.U,!1,null,null,null,C.x,null)})()};
(a=>{a["M96wDJ7r/jEa5VtmQG9GVZ42wDs="]=a.current})($__dart_deferred_initializers__);