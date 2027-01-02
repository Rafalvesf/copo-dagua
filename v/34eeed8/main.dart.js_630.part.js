((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var J,A,B,E,F,G,H,I,K,C={NL:function NL(d,e,f,g,h,i,j,k,l,m,n,o,p,q){var _=this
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
_.CW=q},d7L:function d7L(){},
dAW(d){return B.f.aI(B.k.k(A.f4(d)),2,"0")+":"+B.f.aI(B.k.k(A.f0(d)),2,"0")},
dEn(d,e){var x=B.bY[A.d5(d)-1],w=B.aJ[A.ag(d)-1],v=e?" "+A.aA(d):""
return x+" "+A.at(d)+" "+w+v},
dVE(d){return new C.Or(d,null)},
Or:function Or(d,e){this.e=d
this.a=e},
bAh:function bAh(d,e,f){this.a=d
this.b=e
this.c=f},
bAg:function bAg(d){this.a=d},
aUi:function aUi(d,e){this.c=d
this.a=e},
cKZ:function cKZ(){},
aiB:function aiB(d,e,f,g,h){var _=this
_.c=d
_.d=e
_.e=f
_.f=g
_.a=h}},D
J=c[1]
A=c[0]
B=c[2]
E=c[410]
F=c[333]
G=c[238]
H=c[149]
I=c[451]
K=c[77]
C=a.updateHolder(c[64],C)
D=c[450]
C.NL.prototype={
gkB(d){var x=this.d
if(x==null)x=0
return this.c+x},
gaFV(){switch(this.b){case"deposit":var x="Sinal"
break
case"final_payment":x="O resto"
break
case"guest_share":x="A tua parte"
break
default:x="Pagamento"
break}return x}}
C.Or.prototype={
b8(d,e){var x=null,w=e.E($.dLf().$1(this.e),y.l),v=w.gu(w),u=y.u,t=A.a([B.dA],u),s=v==null,r=!s
if(r)t.push(new C.aUi(v,x))
t.push(A.qq("Comprovativo","O que pagaste na \xc0 Nossa!."))
if(w.gia()!=null&&s)t.push(D.bPY)
else if(s)t.push(D.bPm)
else B.e.n(t,this.aZu(0,d,v))
u=A.a([A.jI(B.ds,120,t,x,!0,!1)],u)
if(r)u.push(new A.v6(A.wP("Descarregar PDF",new C.bAh(this,d,v),!1),x,x))
return A.cx(x,B.cJ,A.bn(B.ak,u,B.y,B.as,x),!0,x)},
aZu(d,e,f){var x,w,v,u,t=this,s=null,r=f.e,q=f.c,p=y.u
p=A.a([D.aK7,t.a7r(f.gaFV(),A.au(q,!0)),new A.I(B.fb,A.z(A.a([D.cjs,B.c6,A.f(A.au(q,!0),s,s,s,s,B.Q,s,s)],p),B.r,B.h,B.i,0,s),s),A.v(s,A.z(A.a([D.cfn,B.c6,A.f(A.au(f.gkB(0),!0),s,s,s,s,B.c0,s,s)],p),B.fT,B.h,B.i,0,B.aZ),B.m,s,s,D.ajd,s,s,B.ih,B.fb,s,s,s)],p)
x=f.d
w=x==null
if((w?0:x)>0){x.toString
p.push(new A.I(B.hM,new A.d0(B.dT,s,s,A.f("Inclui "+A.au(x,!0)+" de taxa de servi\xe7o",s,s,s,s,B.cP,s,s),s),s))}v=f.r
if(v>0)p.push(new A.I(B.hM,new A.d0(B.dT,s,s,A.f("Devolvido: "+A.au(v,!0),s,s,s,s,B.cP,s,s),s),s))
p.push(D.aKm)
if(r!=null)p.push(t.a7r("Quando",C.dEn(r,!0)+", "+C.dAW(r)))
p.push(t.a7r("Refer\xeancia",f.w))
v=f.x
u=v==null
p.push(t.ast("NIF na fatura",u?"Sem NIF":H.dmD(v),!0))
p.push(D.aKy)
v=f.z
if(v.length===0)v="O restaurante"
u=u?"":" com o teu NIF"
p.push(new C.aiB("Fatura da refei\xe7\xe3o",v+" passa-a"+u+".",A.au(q,!0),s,s))
if((w?0:x)>0){q=f.ay==="issued"
if(q){w=f.ch
w="Da \xc0 Nossa!"+(w==null?"":", "+w)}else w="Da \xc0 Nossa!, chega por email quando sair."
x.toString
x=A.au(x,!0)
p.push(new C.aiB("Fatura da taxa de servi\xe7o",w,x,q&&f.CW!=null?new C.bAg(f):s,s))}p.push(A.v(s,D.as5,B.m,s,s,new A.L(B.NN,s,s,A.W(6),s,s,B.x),s,s,B.ih,B.dx,s,s,s))
return p},
ast(d,e,f){var x=null,w=f?x:B.dp
return A.v(x,A.z(A.a([A.f(d,x,x,x,x,E.j6,x,x),B.a3,A.T(A.f(e,x,x,x,x,D.c9N,B.cO,x),1)],y.u),B.r,B.h,B.i,0,x),B.m,x,B.o4,new A.L(x,x,w,x,x,x,B.x),x,x,x,x,x,x,x)},
a7r(d,e){return this.ast(d,e,!1)},
Es(d,e){return this.b3V(d,e)},
b3V(d,e){var x=0,w=A.n(y.q),v=1,u=[],t,s,r,q
var $async$Es=A.j(function(f,g){if(f===1){u.push(g)
x=v}for(;;)switch(x){case 0:r=d.S(y.v).f
v=3
x=6
return A.d(A.d3("xfiles",""),$async$Es)
case 6:A.bX("xfiles")
x=7
return A.d(K.d7G(e),$async$Es)
case 7:t=g
A.bX("xfiles")
A.bX("xfiles")
x=8
return A.d(A.Ee(t,"comprovativo-"+e.w+".pdf","application/pdf"),$async$Es)
case 8:v=1
x=5
break
case 3:v=2
q=u.pop()
r.a2(D.c5_)
x=5
break
case 2:x=1
break
case 5:return A.l(null,w)
case 1:return A.k(u.at(-1),w)}})
return A.m($async$Es,w)}}
C.aUi.prototype={
t(d){var x=null,w=this.c,v=w.e,u=A.W(6),t=w.Q
u=A.fe(u,A.v(x,t==null?x:A.ks(t,x,new C.cKZ(),!1,B.ba,x,!1,x,x,x),B.m,B.ab,x,x,x,52,x,x,x,x,52))
t=y.u
w=A.a([A.f(w.z,1,B.O,x,x,B.Q,x,x)],t)
if(v!=null)w.push(A.f(C.dEn(v,!1)+" "+C.dAW(v),x,x,x,x,B.cP,x,x))
return new A.I(B.hM,A.z(A.a([u,B.a3,A.T(A.x(w,B.A,B.h,B.i),1)],t),B.r,B.h,B.i,0,x),x)}}
C.aiB.prototype={
t(d){var x,w=this,v=null,u=w.c,t=y.u,s=A.a([A.T(A.x(A.a([A.f(u,v,v,v,v,B.Q,v,v),B.an,A.f(w.d,v,v,v,v,B.cP,v,v)],t),B.A,B.h,B.i),1),B.a7,A.f(w.e,v,v,v,v,B.bp,v,v)],t),r=w.f,q=r==null
if(!q)B.e.n(s,A.a([B.af,D.aHj],t))
x=A.v(v,A.z(s,B.r,B.h,B.i,0,v),B.m,v,B.o3,B.d3,v,v,v,B.eC,v,v,v)
return q?x:A.ar(x,r,"Descarregar "+u)}}
var z=a.updateTypes(["E<NL?>(al,c)"])
C.d7L.prototype={
$2(d,e){return this.aN3(d,e)},
aN3(d,a0){var x=0,w=A.n(y.a),v,u,t,s,r,q,p,o,n,m,l,k,j,i,h,g,f,e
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
break}e=A.e8(s,u,t)
r=y.m.a(e.h(0,"fee_invoice"))
q=A.y(e.h(0,"invoice_nif_choice"))
if(q==="none")p=null
else{u=A.y(e.h(0,"invoice_nif"))
if(u==null){u=q==null?A.y(e.h(0,"account_nif")):null
p=u}else p=u}A.a1(e.h(0,"id"))
u=e.h(0,"type")
u=A.o(u==null?"":u)
t=A.az(e.h(0,"amount"))
if(t==null)t=null
if(t==null)t=0
o=A.az(e.h(0,"service_fee"))
if(o==null)o=null
n=e.h(0,"paid_at")
n=A.co(A.o(n==null?"":n))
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
A.co(A.o(g==null?"":g))
e=A.az(e.h(0,"people"))
if(e!=null)B.j.H(e)
e=r==null
g=A.y(e?null:J.i(r,"status"))
f=A.y(e?null:J.i(r,"number"))
v=new C.NL(u,t,o,n,m,l,p,k,j,i,h,g,f,A.y(e?null:J.i(r,"url")))
x=1
break
case 1:return A.l(v,w)}})
return A.m($async$$2,w)},
$S:z+0}
C.bAh.prototype={
$0(){return this.a.Es(this.b,this.c)},
$S:0}
C.bAg.prototype={
$0(){var x=this.a.CW
x.toString
return A.mG(A.de(x,0,null),B.hj,null)},
$S:0}
C.cKZ.prototype={
$3(d,e,f){return B.kH},
$S:108};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(C.NL,A.P)
x(C.d7L,A.ci)
x(C.Or,A.ev)
w(A.bN,[C.bAh,C.bAg])
w(A.F,[C.aUi,C.aiB])
x(C.cKZ,A.bs)})()
A.bt(b.typeUniverse,JSON.parse('{"Or":{"K":[],"e":[],"h":[]},"aUi":{"F":[],"e":[],"h":[]},"aiB":{"F":[],"e":[],"h":[]}}'))
var y={l:A.B("as<NL?>"),u:A.B("p<e>"),B:A.B("a2<@,@>"),w:A.B("c"),v:A.B("dh"),b:A.B("@"),m:A.B("a2<@,@>?"),a:A.B("NL?"),q:A.B("~")};(function constants(){var x=a.makeConstList
D.aiv=new A.dA(B.Ms,B.a8,B.a8,B.a8)
D.ajd=new A.L(null,null,D.aiv,null,null,null,B.x)
D.c93=new A.Q(!0,B.Dz,null,null,null,null,14,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cmQ=new A.A("N\xe3o \xe9 uma fatura",null,D.c93,null,null,null,null,null,null,null)
D.c8N=new A.Q(!0,B.Dz,null,null,null,null,13,B.bm,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
D.cks=new A.A("Serve para saberes o que pagaste. As faturas est\xe3o aqui em cima.",null,D.c8N,null,null,null,null,null,null,null)
D.bBj=x([D.cmQ,B.an,D.cks],y.u)
D.as5=new A.ff(B.aw,B.h,B.i,B.A,null,B.bS,null,0,D.bBj,null)
D.aHj=new A.b0(B.rO,22,B.z,null,null,null)
D.aK7=new A.fb("O que pagaste",24,null,!0,null)
D.aKm=new A.fb("Pagamento",24,null,!0,null)
D.aKy=new A.fb("Faturas",24,null,!0,null)
D.coU=new A.A("N\xe3o deu para abrir este comprovativo. Tenta outra vez.",null,B.cP,null,null,null,null,null,null,null)
D.bPm=new A.I(F.ry,D.coU,null)
D.bPY=new A.I(G.ki,I.Nq,null)
D.clY=new A.A("N\xe3o foi poss\xedvel criar o PDF. Tenta outra vez.",null,null,null,null,null,null,null,null,null)
D.c5_=new A.bL(D.clY,null,null,null,null,null,null,null,null,null,null,null,null,B.W,!1,null,null,null,B.y,null)
D.c9N=new A.Q(!0,B.z,null,null,null,null,14,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.cq,null,null)
D.cfn=new A.A("PAGASTE",null,B.aA,null,null,null,null,null,null,null)
D.cjs=new A.A("Total da refei\xe7\xe3o",null,B.cP,null,null,null,null,null,null,null)})();(function lazyInitializers(){var x=a.lazyFinal
x($,"eq9","dLf",()=>B.bk.ev(0,new C.d7L(),y.a,y.w))})()};
(a=>{a["9mitRrWv/W/YGmIJIVZtryZBsiM="]=a.current})($__dart_deferred_initializers__);