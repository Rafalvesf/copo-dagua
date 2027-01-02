((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,H,I,K,C={NM:function NM(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.CW=q},d7B:function d7B(){},
dAL(d){return B.f.aJ(B.k.k(A.f7(d)),2,"0")+":"+B.f.aJ(B.k.k(A.f2(d)),2,"0")},
dEf(d,e){var x=B.c_[A.d7(d)-1],w=B.aJ[A.aj(d)-1],v=e?" "+A.aB(d):""
return x+" "+A.au(d)+" "+w+v},
dVy(d){return new C.Ot(d,null)},
Ot:function Ot(d,e){this.e=d
this.a=e},
bA8:function bA8(d,e,f){this.a=d
this.b=e
this.c=f},
bA7:function bA7(d){this.a=d},
aUa:function aUa(d,e){this.c=d
this.a=e},
cKQ:function cKQ(){},
aix:function aix(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D
J=c[1]
A=c[0]
B=c[2]
E=c[409]
F=c[331]
G=c[238]
H=c[149]
I=c[449]
K=c[77]
C=a.updateHolder(c[64],C)
D=c[448]
C.NM.prototype={
gkB(d){var x=this.d
if(x==null)x=0
return this.c+x},
gaFS(){switch(this.b){case"deposit":var x="Sinal"
break
case"final_payment":x="O resto"
break
case"guest_share":x="A tua parte"
break
default:x="Pagamento"
break}return x}}
C.Ot.prototype={
b8(d,e){var x=null,w=e.E($.dL8().$1(this.e),y.l),v=w.gu(w),u=y.u,t=A.a([B.dx],u),s=v==null,r=!s
if(r)t.push(new C.aUa(v,x))
t.push(A.qo("Comprovativo","O que pagaste na \xc0 Nossa!."))
if(w.gia()!=null&&s)t.push(D.bPG)
else if(s)t.push(D.bP4)
else B.e.n(t,this.aZs(0,d,v))
u=A.a([A.jI(B.dq,120,t,x,!0,!1)],u)
if(r)u.push(new A.v8(A.wQ("Descarregar PDF",new C.bA8(this,d,v),!1),x,x))
return A.cx(x,B.cI,A.bn(B.aj,u,B.y,B.aq,x),!0,x)},
aZs(d,e,f){var x,w,v,u,t=this,s=null,r=f.e,q=f.c,p=y.u
p=A.a([D.aJV,t.a7m(f.gaFS(),A.at(q,!0)),new A.I(B.fb,A.z(A.a([D.cj1,B.cc,A.f(A.at(q,!0),s,s,s,s,B.Q,s,s)],p),B.r,s,B.h,B.i,0,s),s),A.v(s,A.z(A.a([D.cf_,B.cc,A.f(A.at(f.gkB(0),!0),s,s,s,s,B.c0,s,s)],p),B.fT,s,B.h,B.i,0,B.aZ),B.m,s,s,D.aj9,s,s,B.iP,B.fb,s,s,s)],p)
x=f.d
w=x==null
if((w?0:x)>0){x.toString
p.push(new A.I(B.hJ,new A.cX(B.e6,s,s,A.f("Inclui "+A.at(x,!0)+" de taxa de servi\xe7o",s,s,s,s,B.cP,s,s),s),s))}v=f.r
if(v>0)p.push(new A.I(B.hJ,new A.cX(B.e6,s,s,A.f("Devolvido: "+A.at(v,!0),s,s,s,s,B.cP,s,s),s),s))
p.push(D.aK9)
if(r!=null)p.push(t.a7m("Quando",C.dEf(r,!0)+", "+C.dAL(r)))
p.push(t.a7m("Refer\xeancia",f.w))
v=f.x
u=v==null
p.push(t.asp("NIF na fatura",u?"Sem NIF":H.dms(v),!0))
p.push(D.aKl)
v=f.z
if(v.length===0)v="O restaurante"
u=u?"":" com o teu NIF"
p.push(new C.aix("Fatura da refei\xe7\xe3o",v+" passa-a"+u+".",A.at(q,!0),s,s))
if((w?0:x)>0){q=f.ay==="issued"
if(q){w=f.ch
w="Da \xc0 Nossa!"+(w==null?"":", "+w)}else w="Da \xc0 Nossa!, chega por email quando sair."
x.toString
x=A.at(x,!0)
p.push(new C.aix("Fatura da taxa de servi\xe7o",w,x,q&&f.CW!=null?new C.bA7(f):s,s))}p.push(A.v(s,D.arZ,B.m,s,s,new A.L(B.NN,s,s,A.X(6),s,s,B.x),s,s,B.iP,B.dJ,s,s,s))
return p},
asp(d,e,f){var x=null,w=f?x:B.dn
return A.v(x,A.z(A.a([A.f(d,x,x,x,x,E.j3,x,x),B.a3,A.T(A.f(e,x,x,x,x,D.c9s,B.cO,x),1)],y.u),B.r,x,B.h,B.i,0,x),B.m,x,B.o1,new A.L(x,x,w,x,x,x,B.x),x,x,x,x,x,x,x)},
a7m(d,e){return this.asp(d,e,!1)},
Eq(d,e){return this.b3S(d,e)},
b3S(d,e){var x=0,w=A.n(y.q),v=1,u=[],t,s,r,q
var $async$Eq=A.j(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:r=d.S(y.v).f
v=3
x=6
return A.d(A.d3("xfiles",""),$async$Eq)
case 6:A.bX("xfiles")
x=7
return A.d(K.d7w(e),$async$Eq)
case 7:t=g
A.bX("xfiles")
A.bX("xfiles")
x=8
return A.d(A.Ef(t,"comprovativo-"+e.w+".pdf","application/pdf"),$async$Eq)
case 8:v=1
x=5
break
case 3:v=2
q=u.pop()
r.a2(D.c4F)
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Eq,w)}}
C.aUa.prototype={
t(d){var x=null,w=this.c,v=w.e,u=A.X(6),t=w.Q
u=A.f_(u,A.v(x,t==null?x:A.kV(t,x,new C.cKQ(),!1,B.ba,x,!1,x,x,x),B.m,B.ab,x,x,x,52,x,x,x,x,52))
t=y.u
w=A.a([A.f(w.z,1,B.N,x,x,B.Q,x,x)],t)
if(v!=null)w.push(A.f(C.dEf(v,!1)+" "+C.dAL(v),x,x,x,x,B.cP,x,x))
return new A.I(B.hJ,A.z(A.a([u,B.a3,A.T(A.x(w,B.A,x,B.h,B.i),1)],t),B.r,x,B.h,B.i,0,x),x)}}
C.aix.prototype={
t(d){var x,w=this,v=null,u=w.c,t=y.u,s=A.a([A.T(A.x(A.a([A.f(u,v,v,v,v,B.Q,v,v),B.an,A.f(w.d,v,v,v,v,B.cP,v,v)],t),B.A,v,B.h,B.i),1),B.a7,A.f(w.e,v,v,v,v,B.bq,v,v)],t),r=w.f,q=r==null
if(!q)B.e.n(s,A.a([B.af,D.aH5],t))
x=A.v(v,A.z(s,B.r,v,B.h,B.i,0,v),B.m,v,B.o0,B.d3,v,v,v,B.eD,v,v,v)
return q?x:A.as(x,r,"Descarregar "+u)}}
var z=a.updateTypes(["E<NM?>(al,c)"])
C.d7B.prototype={
$2(d,e){return this.aN1(d,e)},
aN1(d,a0){var x=0,w=A.n(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
var $async$$2=A.j(function(a1,a2){if(a1===1)return A.k(a2,w)
for(;;)switch(x){case 0:e=$.O().b
e===$&&A.b()
u=y.w
t=y.b
x=3
return A.d(e.aD("my_payment_receipt",A.U(["p_payment_id",a0],u,t),t),$async$$2)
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
n=A.cp(A.o(n==null?"":n))
n=n==null?null:n.c6()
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
i=(i==null?null:B.f.C(i).length===0)===!0?null:A.y(e.h(0,"partner_logo"))
h=e.h(0,"partner_address")
h=A.o(h==null?"":h)
g=e.h(0,"event_date")
A.cp(A.o(g==null?"":g))
e=A.az(e.h(0,"people"))
if(e!=null)B.j.H(e)
e=r==null
g=A.y(e?null:J.i(r,"status"))
f=A.y(e?null:J.i(r,"number"))
v=new C.NM(u,t,o,n,m,l,p,k,j,i,h,g,f,A.y(e?null:J.i(r,"url")))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
C.bA8.prototype={
$0(){return this.a.Eq(this.b,this.c)},
$S:0}
C.bA7.prototype={
$0(){var x=this.a.CW
x.toString
return A.mG(A.de(x,0,null),B.hh,null)},
$S:0}
C.cKQ.prototype={
$3(d,e,f){return B.kJ},
$S:108};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.NM,A.P)
x(C.d7B,A.cj)
x(C.Ot,A.ex)
w(A.bM,[C.bA8,C.bA7])
w(A.F,[C.aUa,C.aix])
x(C.cKQ,A.bs)})()
A.bt(b.typeUniverse,JSON.parse('{"Ot":{"K":[],"e":[],"h":[]},"aUa":{"F":[],"e":[],"h":[]},"aix":{"F":[],"e":[],"h":[]}}'))
var y={l:A.B("ar<NM?>"),u:A.B("p<e>"),B:A.B("a2<@,@>"),w:A.B("c"),v:A.B("dh"),b:A.B("@"),m:A.B("a2<@,@>?"),a:A.B("NM?"),q:A.B("~")};(function constants(){var x=a.makeConstList
D.air=new A.dz(B.Ms,B.aa,B.aa,B.aa)
D.aj9=new A.L(null,null,D.air,null,null,null,B.x)
D.c8J=new A.R(!0,B.Du,null,null,null,null,14,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cmr=new A.A("N\xe3o \xe9 uma fatura",null,D.c8J,null,null,null,null,null,null,null)
D.c8s=new A.R(!0,B.Du,null,null,null,null,13,B.bm,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.ck3=new A.A("Serve para saberes o que pagaste. As faturas est\xe3o aqui em cima.",null,D.c8s,null,null,null,null,null,null,null)
D.bB3=x([D.cmr,B.an,D.ck3],y.u)
D.arZ=new A.fr(B.ax,B.h,B.i,B.A,null,B.bY,null,0,D.bB3,null)
D.aH5=new A.b0(B.rO,22,B.z,null,null,null)
D.aJV=new A.fd("O que pagaste",24,null,!0,null)
D.aK9=new A.fd("Pagamento",24,null,!0,null)
D.aKl=new A.fd("Faturas",24,null,!0,null)
D.cow=new A.A("N\xe3o deu para abrir este comprovativo. Tenta outra vez.",null,B.cP,null,null,null,null,null,null,null)
D.bP4=new A.I(F.rw,D.cow,null)
D.bPG=new A.I(G.kh,I.Nq,null)
D.clz=new A.A("N\xe3o foi poss\xedvel criar o PDF. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c4F=new A.bL(D.clz,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.y,null)
D.c9s=new A.R(!0,B.z,null,null,null,null,14,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.cr,null,null)
D.cf_=new A.A("PAGASTE",null,B.aA,null,null,null,null,null,null,null)
D.cj1=new A.A("Total da refei\xe7\xe3o",null,B.cP,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eq5","dL8",()=>B.bi.en(0,new C.d7B(),y.a,y.w))})()};
(a=>{a["cjBx23L+IYY3LoArldAPeKcfZeM="]=a.current})($__dart_deferred_initializers__);