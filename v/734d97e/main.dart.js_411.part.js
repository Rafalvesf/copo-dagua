((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,B,C,G,H,E,F,A={
dtW(d,e,f){var x=e.i("@<0>").b8(f),w=new B.aR($.aW,x.i("aR<+(1,2)>")),v=new A.OX(d.a,e.i("OX<0>")),u=new A.OX(d.b,f.i("OX<0>"))
A.dDx(B.a([v,u],y.a),new A.b92(new B.Q5(w,x.i("Q5<+(1,2)>")),v,u,e,f))
return w},
dDx(d,e){var x={},w=x.a=x.b=0,v=new A.c_j(x,d,e)
for(;w<2;++w)d[w].bms(v)},
b92:function b92(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
a6k:function a6k(d,e,f,g){var _=this
_.a=d
_.c=e
_.d=f
_.$ti=g},
OX:function OX(d,e){var _=this
_.a=d
_.c=_.b=null
_.$ti=e},
c_k:function c_k(d,e){this.a=d
this.b=e},
c_l:function c_l(d,e){this.a=d
this.b=e},
c_j:function c_j(d,e,f){this.a=d
this.b=e
this.c=f},
alt(){var x=0,w=B.n(y.H),v=1,u=[],t,s,r,q,p,o,n,m,l,k,j,i
var $async$alt=B.j(function(d,e){if(d===1){u.push(e)
x=v}for(;;)switch(x){case 0:v=3
x=6
return B.d(B.alW(),$async$alt)
case 6:t=e
$.cKj=B.ds(J.i(t,"platform_commission_percentage"))
$.d0Y=B.b7b(J.i(t,"organizer_fee_tiers"),$.cKj)
s=J.i(t,"partner_fee_tiers")
r=new A.cGp()
if(y.j.b(s)&&J.dP(s)){q=B.a([],y.s)
for(n=J.bd(s,y.f),m=B.u(n),n=new B.af(n,n.gA(n),m.i("af<U.E>")),m=m.i("U.E");n.q();){l=n.d
p=l==null?m.a(l):l
l=J.i(p,"up_to")==null?B.p(r.$1(B.ds(J.i(p,"pct"))))+"% acima":B.p(r.$1(B.ds(J.i(p,"pct"))))+"% at\xe9 "+B.aJ(B.ds(J.i(p,"up_to")),!1)
J.bg(q,l)}$.cKk=J.lD(q,", ")}else{k=B.aD(J.i(t,"partner_fee_percentage"))
o=k==null?0:k
$.cKk=o>0?B.p(r.$1(o))+"%":""}v=1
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
return B.m($async$alt,w)},
d0q(d){var x
if(typeof d=="number")x=d
else{x=B.f4(B.p(d))
if(x==null)x=0}return x},
den(d){var x
if(d==null)x=null
else{x=B.cR(B.p(d))
x=x==null?null:x.d6()}return x},
cF7(d){var x,w,v
if(d==null)return"Cliente"
x=J.a6(d)
w=x.h(d,"partner_name_1")
v=C.f.B(J.cy(w==null?"":w))
x=x.h(d,"partner_name_2")
x=new B.a7(B.a([v,C.f.B(J.cy(x==null?"":x))],y.s),new A.cFe(),y.U).a2(0," & ")
return x.length===0?"Cliente":x},
d_R(d,e,a0,a1,a2){var x,w,v,u,t,s,r,q,p,o,n,m,l,k,j,i="status",h=null,g=y.N,f=B.F(g,y.c)
for(x=J.c5(a0),w=x.gW(a0);w.q();){v=w.gD(w)
f.j(0,B.X(J.i(v,"id")),v)}u=new A.cEy(a2)
t=new A.cEz()
w=B.a([],y.P)
for(v=J.c5(a1),s=v.gW(a1);s.q();)w.push(new A.cEx(f,s.gD(s),a2,d,t).$0())
r=B.F(g,y.i)
for(g=v.gW(a1);g.q();){f=g.gD(g)
v=J.a6(f)
if(J.o(v.h(f,i),"paid")){q=B.X(v.h(f,"booking_id"))
s=r.h(0,q)
if(s==null)s=0
f=v.h(f,"amount")
if(!(typeof f=="number")){f=B.f4(B.p(f))
if(f==null)f=0}r.j(0,q,s+f)}}g=B.a([],y.b)
for(f=x.gW(a0),x=y.Y;f.q();){v=f.gD(f)
s=J.a6(v)
p=s.h(v,"booking_number")
o=x.a(s.h(v,"partner_profiles"))
o=o==null?h:J.i(o,"business_name")
if(o==null)o=a2?d:""
o=H.cIE(p,J.cy(o),s.h(v,"reference"))
p=u.$1(v)
n=t.$1(v)
m=s.h(v,"event_date")
if(m==null)m=h
else{m=B.cR(B.p(m))
m=m==null?h:m.d6()}l=x.a(s.h(v,"events"))
l=l==null?h:J.i(l,"location")
l=J.cy(l==null?"":l)
k=D.bGP.h(0,s.h(v,i))
if(k==null)k=B.p(s.h(v,i))
j=s.h(v,"total_amount")
if(!(typeof j=="number")){j=B.f4(B.p(j))
if(j==null)j=0}v=r.h(0,s.h(v,"id"))
g.push(new A.G2(o,p,n,m,l,k,j,v==null?0:v))}return new A.lV(e,d,g,w,D.Wh,D.Wi,h)},
cGp:function cGp(){},
G2:function G2(d,e,f,g,h,i,j,k){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h
_.f=i
_.r=j
_.w=k},
r8:function r8(d,e,f,g,h,i,j,k,l,m,n){var _=this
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
cFe:function cFe(){},
cEy:function cEy(d){this.a=d},
cEz:function cEz(){},
cEx:function cEx(d,e,f,g,h){var _=this
_.a=d
_.b=e
_.c=f
_.d=g
_.e=h},
DY:function DY(d,e,f,g){var _=this
_.c=d
_.d=e
_.e=f
_.a=g},
aHj:function aHj(){this.c=this.a=this.d=null},
bYw:function bYw(d,e){this.a=d
this.b=e},
bYx:function bYx(d){this.a=d},
bYB:function bYB(d,e){this.a=d
this.b=e},
bYA:function bYA(d){this.a=d},
bYC:function bYC(d,e){this.a=d
this.b=e},
bYz:function bYz(d){this.a=d},
bYD:function bYD(d,e){this.a=d
this.b=e},
bYy:function bYy(d){this.a=d},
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
G=c[297]
H=c[149]
E=c[69]
F=c[150]
A=a.updateHolder(c[132],A)
D=c[442]
I=c[433]
A.a6k.prototype={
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
A.OX.prototype={
gv(d){var x=this.b
if(x==null)this.$ti.c.a(x)
return x},
bms(d){this.a.cI(new A.c_k(this,d),new A.c_l(this,d),y.d)}}
A.G2.prototype={
gFf(){var x=this.r-this.w
return x<0?0:x}}
A.r8.prototype={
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
A.DY.prototype={
P(){return new A.aHj()},
m_(d){return this.e.$0()}}
A.aHj.prototype={
zr(d,e){return this.bgF(d,e)},
bgF(d,e){var x=0,w=B.n(y.H),v,u=2,t=[],s=[],r=this,q,p,o,n,m
var $async$zr=B.j(function(f,g){if(f===1){t.push(g)
x=u}for(;;)switch(x){case 0:if(r.d!=null){x=1
break}r.p(new A.bYw(r,d))
u=4
q=null
x=7
return B.d(A.dtW(new B.W(r.a.m_(0),B.db("files","")),y.e,y.z),$async$zr)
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
if(n!=null)n.O(y.q).f.a3(D.c_B)
s.push(6)
x=5
break
case 3:s=[2]
case 5:u=2
if(r.c!=null)r.p(new A.bYx(r))
x=s.pop()
break
case 6:case 1:return B.l(v,w)
case 2:return B.k(t.at(-1),w)}})
return B.m($async$zr,w)},
t(d){var x=this,w=null,v=x.a.d,u=B.lz(22),t=x.a.c,s=x.d
return B.y(w,B.x(B.a([new A.ZE(I.OU,t+", PDF","Resumo, reservas e pagamentos",s==="pdf",new A.bYB(x,v),w),G.CB,new A.ZE(C.vx,t+", Excel","Uma folha por tabela, pronta a filtrar",s==="xlsx",new A.bYC(x,v),w),G.CB,new A.ZE(C.qo,"Comprovativos de pagamento, PDF","Um por pagamento feito na app (n\xe3o substitui a fatura)",s==="rec",new A.bYD(x,v),w)],y.p),C.G,C.h,C.k),C.r,w,w,u,w,w,w,C.ib,w,w,w)}}
A.ZE.prototype={
t(d){var x,w,v,u=this,t=null,s=B.a5(14),r=u.f,q=r?t:u.r,p=B.a5(12)
p=B.y(C.H,B.aY(u.c,$.ay,t,t,20),C.r,t,t,new B.R(C.an,t,t,p,t,t,C.z),t,40,t,t,t,t,40)
x=y.p
w=B.a2(B.x(B.a([B.h(u.d,t,t,t,t,C.bC,t,t),B.h(u.e,t,t,t,t,C.hu,t,t)],x),C.G,C.h,C.k),1)
v=$.ay
return B.f9(!1,s,!0,new B.Q(C.lG,B.K(B.a([p,C.ah,w,r?B.aF(B.RG(t,v,t,t,t,t,t,2,t,t),20,20):B.aY(C.vq,v,t,t,20)],x),C.u,C.h,C.k,0,t),t),t,!0,t,t,t,t,t,t,t,t,q,t,t,t,t,t,t,t)}}
var z=a.updateTypes(["B(r8)","T(T,r8)","D<~>(lV)","T(T,G2)","T(T,MJ)","r8()"])
A.b92.prototype={
$1(d){var x,w,v=this,u=v.a,t=v.b,s=v.c
if(d===0)u.dG(0,new B.W(t.gv(0),s.gv(0)))
else{x=t.b
w=s.b
t=t.c
if(t==null)t=s.c
u.jG(new A.a6k(new B.W(x,w),t,d,v.d.i("@<0>").b8(v.e).i("a6k<+(1?,2?),+(hg?,hg?)>")))}},
$S:13}
A.c_k.prototype={
$1(d){this.a.b=d
this.b.$1(0)},
$S(){return this.a.$ti.i("bn(1)")}}
A.c_l.prototype={
$2(d,e){this.a.c=new B.hg(d,e)
this.b.$1(1)},
$S:24}
A.c_j.prototype={
$1(d){var x=this.a,w=x.a+=d
if(++x.b===2)this.c.$1(w)},
$S:13}
A.cGp.prototype={
$1(d){return C.l.aD(d,1)===0?C.l.a9(d,0):C.l.a9(d,1)},
$S:170}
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
A.cFe.prototype={
$1(d){return d.length!==0},
$S:7}
A.cEy.prototype={
$1(d){var x=J.a6(d),w=y.Y
if(this.a)x=A.cF7(w.a(x.h(d,"events")))
else{x=w.a(x.h(d,"partner_profiles"))
x=x==null?null:J.i(x,"business_name")
x=J.cy(x==null?"Parceiro":x)}return x},
$S:450}
A.cEz.prototype={
$1(d){var x=d==null?null:J.i(d,"proposals")
y.Y.a(x)
x=x==null?null:J.i(x,"title")
return J.cy(x==null?"":x)},
$S:450}
A.cEx.prototype={
$0(){var x,w,v,u,t,s,r,q=this,p=null,o=q.b,n=J.a6(o),m=q.a.h(0,n.h(o,"booking_id")),l=m==null,k=l?p:J.i(m,"events"),j=y.Y,i=A.cF7(j.a(k))
k=j.a(l?p:J.i(m,"partner_profiles"))
k=k==null?p:J.i(k,"business_name")
if(k==null)k=q.c?q.d:""
x=J.cy(k)
k=l?p:J.i(m,"booking_number")
k=H.cIE(k,x,l?p:J.i(m,"reference"))
j=q.c
w=j?i:q.d
j=j?q.d:x
v=D.bHl.h(0,n.h(o,"type"))
if(v==null)v=B.p(n.h(o,"type"))
u=D.bHw.h(0,n.h(o,"status"))
if(u==null)u=B.p(n.h(o,"status"))
t=A.d0q(n.h(o,"amount"))
s=A.den(n.h(o,"paid_at"))
r=A.den(n.h(o,"due_at"))
o=n.h(o,"provider")
o=J.cy(o==null?"":o)
n=q.e.$1(m)
return new A.r8(k,w,j,v,u,t,s,r,o,n,A.d0q(l?p:J.i(m,"total_amount")))},
$S:z+5}
A.bYw.prototype={
$0(){return this.a.d=this.b},
$S:0}
A.bYx.prototype={
$0(){return this.a.d=null},
$S:0}
A.bYB.prototype={
$0(){return this.a.zr("pdf",new A.bYA(this.b))},
$S:0}
A.bYA.prototype={
$1(d){return this.aEB(d)},
aEB(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
x=3
return B.d(E.cPP(d,u.a),$async$$1)
case 3:t=f
B.cj("files")
s=E.d1k(d,"pdf")
B.cj("files")
v=B.a_A(t,s,"application/pdf")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYC.prototype={
$0(){return this.a.zr("xlsx",new A.bYz(this.b))},
$S:0}
A.bYz.prototype={
$1(d){return this.aEA(d)},
aEA(d){var x=0,w=B.n(y.H),v,u=this,t,s
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
t=E.dPf(d,u.a)
B.cj("files")
s=E.d1k(d,"xlsx")
B.cj("files")
v=B.a_A(t,s,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet")
x=1
break
case 1:return B.l(v,w)}})
return B.m($async$$1,w)},
$S:z+2}
A.bYD.prototype={
$0(){return this.a.zr("rec",new A.bYy(this.b))},
$S:0}
A.bYy.prototype={
$1(d){return this.aEz(d)},
aEz(d){var x=0,w=B.n(y.H),v=this,u,t
var $async$$1=B.j(function(e,f){if(e===1)return B.k(f,w)
for(;;)switch(x){case 0:B.cj("files")
B.cj("files")
x=2
return B.d(E.cPB(d,v.a),$async$$1)
case 2:u=f
B.cj("files")
t=E.d1k(new A.lV("Comprovativos",d.b,d.c,d.d,D.Wh,D.Wi,null),"pdf")
B.cj("files")
x=3
return B.d(B.a_A(u,t,"application/pdf"),$async$$1)
case 3:return B.l(null,w)}})
return B.m($async$$1,w)},
$S:z+2};(function inheritance(){var x=a.inheritMany,w=a.inherit
x(B.by,[A.b92,A.c_k,A.c_j,A.cGp,A.buC,A.buA,A.buy,A.cFe,A.cEy,A.cEz,A.bYA,A.bYz,A.bYy])
w(A.a6k,B.fe)
x(B.N,[A.OX,A.G2,A.r8,A.lV])
x(B.cJ,[A.c_l,A.buD,A.buw,A.buB,A.buv,A.buz,A.bux])
x(B.bR,[A.cEx,A.bYw,A.bYx,A.bYB,A.bYC,A.bYD])
w(A.DY,B.H)
w(A.aHj,B.a_)
w(A.ZE,B.G)})()
B.bE(b.typeUniverse,JSON.parse('{"a6k":{"fe":[]},"DY":{"H":[],"e":[],"f":[]},"aHj":{"a_":["DY"]},"ZE":{"G":[],"e":[],"f":[]}}'))
var y=(function rtii(){var x=B.C
return{w:x("ca<c,c>"),b:x("r<G2>"),P:x("r<r8>"),s:x("r<c>"),p:x("r<e>"),a:x("r<OX<@>>"),j:x("t<@>"),c:x("a4<c,@>"),f:x("a4<@,@>"),d:x("bn"),e:x("lV"),N:x("c"),U:x("a7<c>"),q:x("dj"),i:x("T"),z:x("@"),Y:x("a4<@,@>?"),H:x("~")}})();(function constants(){var x=a.makeConstList
D.Wi=x([],B.C("r<a8o>"))
D.Wh=x([],B.C("r<MJ>"))
D.bJr={awaiting_deposit:0,confirmed:1,completed:2,expired:3,cancelled_by_couple:4,cancelled_by_partner:5,payment_overdue:6,disputed:7}
D.bGP=new B.ca(D.bJr,["A aguardar sinal","Confirmada","Conclu\xedda","Expirada","Cancelada pelo cliente","Cancelada pelo parceiro","Pagamento em atraso","Em disputa"],y.w)
D.bJ1={deposit:0,final_payment:1,guest_share:2}
D.bHl=new B.ca(D.bJ1,["Sinal","Pagamento final","Parte de convidado"],y.w)
D.bJh={paid:0,pending:1,failed:2,refunded:3}
D.bHw=new B.ca(D.bJh,["Pago","Pendente","Falhou","Reembolsado"],y.w)
D.c9d=new B.E("N\xe3o foi poss\xedvel gerar o ficheiro. Tenta novamente.",null,null,null,null,null,null,null,null,null)
D.c_B=new B.bJ(D.c9d,null,null,null,null,null,null,null,null,null,null,null,null,C.T,!1,null,null,null,C.x,null)})()};
(a=>{a["EmDr2GCPd7RZTTQjEhX2WrFBa5o="]=a.current})($__dart_deferred_initializers__);