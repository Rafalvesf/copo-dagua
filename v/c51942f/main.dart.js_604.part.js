((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,H,I,K,C={NA:function NA(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
_.b=d
_.c=e
_.d=f
_.e=g
_.r=h
_.w=i
_.x=j
_.y=k
_.z=l
_.Q=m
_.as=n
_.ay=o
_.ch=p
_.CW=q},d4v:function d4v(){},
dxe(d){return B.f.aP(B.l.k(A.fh(d)),2,"0")+":"+B.f.aP(B.l.k(A.f9(d)),2,"0")},
dAE(d,e){var x=B.bZ[A.de(d)-1],w=B.aI[A.aj(d)-1],v=e?" "+A.aC(d):""
return x+" "+A.at(d)+" "+w+v},
dRW(d){return new C.Og(d,null)},
Og:function Og(d,e){this.e=d
this.a=e},
bzu:function bzu(d,e,f){this.a=d
this.b=e
this.c=f},
bzt:function bzt(d){this.a=d},
aTw:function aTw(d,e){this.c=d
this.a=e},
cJd:function cJd(){},
aie:function aie(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D
J=c[1]
A=c[0]
B=c[2]
E=c[398]
F=c[325]
G=c[232]
H=c[144]
I=c[438]
K=c[75]
C=a.updateHolder(c[62],C)
D=c[437]
C.NA.prototype={
gkA(d){var x=this.d
if(x==null)x=0
return this.c+x},
gaF_(){switch(this.b){case"deposit":var x="Sinal"
break
case"final_payment":x="O resto"
break
case"guest_share":x="A tua parte"
break
default:x="Pagamento"
break}return x}}
C.Og.prototype={
b8(d,e){var x=null,w=e.E($.dHx().$1(this.e),y.l),v=w.gu(w),u=y.u,t=A.a([B.dw],u),s=v==null,r=!s
if(r)t.push(new C.aTw(v,x))
t.push(A.qk("Comprovativo","O que pagaste na \xc0 Nossa!."))
if(w.gia()!=null&&s)t.push(D.bPd)
else if(s)t.push(D.bOG)
else B.e.m(t,this.aYs(0,d,v))
u=A.a([A.jB(B.dp,120,t,x,!0,!1)],u)
if(r)u.push(new A.v0(A.wK("Descarregar PDF",new C.bzu(this,d,v),!1),x,x))
return A.cu(x,B.cE,A.bo(B.al,u,B.x,B.at,x),!0,x)},
aYs(d,e,f){var x,w,v,u,t=this,s=null,r=f.e,q=f.c,p=y.u
p=A.a([D.aJC,t.a6W(f.gaF_(),A.ay(q,!0)),new A.M(B.fi,A.B(A.a([D.cij,B.c5,A.f(A.ay(q,!0),s,s,s,s,B.S,s,s)],p),B.t,B.h,B.i,0,s),s),A.v(s,A.B(A.a([D.cen,B.c5,A.f(A.ay(f.gkA(0),!0),s,s,s,s,B.bY,s,s)],p),B.fI,B.h,B.i,0,B.aX),B.m,s,s,D.aiN,s,s,B.i6,B.fi,s,s,s)],p)
x=f.d
w=x==null
if((w?0:x)>0){x.toString
p.push(new A.M(B.hD,new A.d3(B.e_,s,s,A.f("Inclui "+A.ay(x,!0)+" de taxa de servi\xe7o",s,s,s,s,B.cL,s,s),s),s))}v=f.r
if(v>0)p.push(new A.M(B.hD,new A.d3(B.e_,s,s,A.f("Devolvido: "+A.ay(v,!0),s,s,s,s,B.cL,s,s),s),s))
p.push(D.aJR)
if(r!=null)p.push(t.a6W("Quando",C.dAE(r,!0)+", "+C.dxe(r)))
p.push(t.a6W("Refer\xeancia",f.w))
v=f.x
u=v==null
p.push(t.arG("NIF na fatura",u?"Sem NIF":H.dj6(v),!0))
p.push(D.aK2)
v=f.z
if(v.length===0)v="O restaurante"
u=u?"":" com o teu NIF"
p.push(new C.aie("Fatura da refei\xe7\xe3o",v+" passa-a"+u+".",A.ay(q,!0),s,s))
if((w?0:x)>0){q=f.ay==="issued"
if(q){w=f.ch
w="Da \xc0 Nossa!"+(w==null?"":", "+w)}else w="Da \xc0 Nossa!, chega por email quando sair."
x.toString
x=A.ay(x,!0)
p.push(new C.aie("Fatura da taxa de servi\xe7o",w,x,q&&f.CW!=null?new C.bzt(f):s,s))}p.push(A.v(s,D.arD,B.m,s,s,new A.N(B.Nz,s,s,A.Y(6),s,s,B.y),s,s,B.i6,B.el,s,s,s))
return p},
arG(d,e,f){var x=null,w=f?x:B.dk
return A.v(x,A.B(A.a([A.f(d,x,x,x,x,E.j_,x,x),B.a5,A.U(A.f(e,x,x,x,x,D.c8R,B.cK,x),1)],y.u),B.t,B.h,B.i,0,x),B.m,x,B.nU,new A.N(x,x,w,x,x,x,B.y),x,x,x,x,x,x,x)},
a6W(d,e){return this.arG(d,e,!1)},
Ee(d,e){return this.b2R(d,e)},
b2R(d,e){var x=0,w=A.n(y.q),v=1,u=[],t,s,r,q
var $async$Ee=A.j(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:r=d.S(y.v).f
v=3
x=6
return A.d(A.d4("xfiles",""),$async$Ee)
case 6:A.c0("xfiles")
x=7
return A.d(K.d4q(e),$async$Ee)
case 7:t=g
A.c0("xfiles")
A.c0("xfiles")
x=8
return A.d(A.E6(t,"comprovativo-"+e.w+".pdf","application/pdf"),$async$Ee)
case 8:v=1
x=5
break
case 3:v=2
q=u.pop()
r.a2(D.c48)
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Ee,w)}}
C.aTw.prototype={
t(d){var x=null,w=this.c,v=w.e,u=A.Y(6),t=w.Q
u=A.fb(u,A.v(x,t==null?x:A.ko(t,x,new C.cJd(),!1,B.bf,x,!1,x,x,x),B.m,B.ab,x,x,x,52,x,x,x,x,52))
t=y.u
w=A.a([A.f(w.z,1,B.O,x,x,B.S,x,x)],t)
if(v!=null)w.push(A.f(C.dAE(v,!1)+" "+C.dxe(v),x,x,x,x,B.cL,x,x))
return new A.M(B.hD,A.B(A.a([u,B.a5,A.U(A.x(w,B.A,B.h,B.i),1)],t),B.t,B.h,B.i,0,x),x)}}
C.aie.prototype={
t(d){var x,w=this,v=null,u=w.c,t=y.u,s=A.a([A.U(A.x(A.a([A.f(u,v,v,v,v,B.S,v,v),B.ay,A.f(w.d,v,v,v,v,B.cL,v,v)],t),B.A,B.h,B.i),1),B.a8,A.f(w.e,v,v,v,v,B.bs,v,v)],t),r=w.f,q=r==null
if(!q)B.e.m(s,A.a([B.ag,D.aGR],t))
x=A.v(v,A.B(s,B.t,B.h,B.i,0,v),B.m,v,B.nT,B.d5,v,v,v,B.ew,v,v,v)
return q?x:A.aw(x,r,"Descarregar "+u)}}
var z=a.updateTypes(["E<NA?>(al,c)"])
C.d4v.prototype={
$2(d,e){return this.aM5(d,e)},
aM5(d,a0){var x=0,w=A.n(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$2=A.j(function(a1,a2){if(a1===1)return A.k(a2,w)
for(;;)switch(x){case 0:e=$.Q().b
e===$&&A.b()
u=y.w
t=y.b
x=3
return A.d(e.aF("my_payment_receipt",A.T(["p_payment_id",a0],u,t),t),$async$$2)
case 3:s=a2
if(!y.B.b(s)){v=null
x=1
break}e=A.e7(s,u,t)
r=y.m.a(e.h(0,"fee_invoice"))
q=A.y(e.h(0,"invoice_nif_choice"))
if(q==="none")p=null
else{u=A.y(e.h(0,"invoice_nif"))
if(u==null){u=q==null?A.y(e.h(0,"account_nif")):null
p=u}else p=u}A.a0(e.h(0,"id"))
u=e.h(0,"type")
u=A.o(u==null?"":u)
t=A.az(e.h(0,"amount"))
if(t==null)t=null
if(t==null)t=0
o=A.az(e.h(0,"service_fee"))
if(o==null)o=null
n=e.h(0,"paid_at")
n=A.cw(A.o(n==null?"":n))
n=n==null?null:n.ci()
m=e.h(0,"status")
A.o(m==null?"":m)
m=A.az(e.h(0,"refunded_amount"))
if(m==null)m=null
if(m==null)m=0
l=e.h(0,"reference")
l=A.o(l==null?"":l)
k=e.h(0,"payer_name")
k=A.o(k==null?"":k)
j=e.h(0,"partner_name")
j=A.o(j==null?"":j)
i=A.y(e.h(0,"partner_logo"))
i=(i==null?null:B.f.B(i).length===0)===!0?null:A.y(e.h(0,"partner_logo"))
h=e.h(0,"partner_address")
h=A.o(h==null?"":h)
g=e.h(0,"event_date")
A.cw(A.o(g==null?"":g))
e=A.az(e.h(0,"people"))
if(e!=null)B.j.H(e)
e=r==null
g=A.y(e?null:J.i(r,"status"))
f=A.y(e?null:J.i(r,"number"))
v=new C.NA(u,t,o,n,m,l,p,k,j,i,h,g,f,A.y(e?null:J.i(r,"url")))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
C.bzu.prototype={
$0(){return this.a.Ee(this.b,this.c)},
$S:0}
C.bzt.prototype={
$0(){var x=this.a.CW
x.toString
return A.o_(A.dh(x,0,null),B.ii,null)},
$S:0}
C.cJd.prototype={
$3(d,e,f){return B.lT},
$S:117};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.NA,A.O)
x(C.d4v,A.cj)
x(C.Og,A.eu)
w(A.bN,[C.bzu,C.bzt])
w(A.F,[C.aTw,C.aie])
x(C.cJd,A.bt)})()
A.bw(b.typeUniverse,JSON.parse('{"Og":{"J":[],"e":[],"h":[]},"aTw":{"F":[],"e":[],"h":[]},"aie":{"F":[],"e":[],"h":[]}}'))
var y={l:A.A("ar<NA?>"),u:A.A("q<e>"),B:A.A("a2<@,@>"),w:A.A("c"),v:A.A("dj"),b:A.A("@"),m:A.A("a2<@,@>?"),a:A.A("NA?"),q:A.A("~")};(function constants(){var x=a.makeConstList
D.ai4=new A.dD(B.Mg,B.a9,B.a9,B.a9)
D.aiN=new A.N(null,null,D.ai4,null,null,null,B.y)
D.c88=new A.R(!0,B.Dn,null,null,null,null,14,B.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.clw=new A.C("N\xe3o \xe9 uma fatura",null,D.c88,null,null,null,null,null,null,null)
D.c7S=new A.R(!0,B.Dn,null,null,null,null,13,B.bm,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cjg=new A.C("Serve para saberes o que pagaste. As faturas est\xe3o aqui em cima.",null,D.c7S,null,null,null,null,null,null,null)
D.bAM=x([D.clw,B.ay,D.cjg],y.u)
D.arD=new A.fc(B.au,B.h,B.i,B.A,null,B.bR,null,0,D.bAM,null)
D.aGR=new A.b_(B.rB,22,B.z,null,null,null)
D.aJC=new A.f8("O que pagaste",24,null,!0,null)
D.aJR=new A.f8("Pagamento",24,null,!0,null)
D.aK2=new A.f8("Faturas",24,null,!0,null)
D.cnu=new A.C("N\xe3o deu para abrir este comprovativo. Tenta outra vez.",null,B.cL,null,null,null,null,null,null,null)
D.bOG=new A.M(F.ro,D.cnu,null)
D.bPd=new A.M(G.kc,I.Nc,null)
D.ckI=new A.C("N\xe3o foi poss\xedvel criar o PDF. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c48=new A.bL(D.ckI,null,null,null,null,null,null,null,null,null,null,null,null,B.X,!1,null,null,null,B.x,null)
D.c8R=new A.R(!0,B.z,null,null,null,null,14,B.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.cn,null,null)
D.cen=new A.C("PAGASTE",null,B.aE,null,null,null,null,null,null,null)
D.cij=new A.C("Total da refei\xe7\xe3o",null,B.cL,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"emg","dHx",()=>B.bl.eG(0,new C.d4v(),y.a,y.w))})()};
(a=>{a["GKUuV5bzWA/Q/Hb5UBpPmhiGdGA="]=a.current})($__dart_deferred_initializers__);