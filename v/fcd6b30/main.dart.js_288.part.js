((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dO4(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
d68(d){var x
A:{if(C.a7C===d){x="fotografia"
break A}if(C.HC===d){x="coment\xe1rio"
break A}if(C.HD===d||C.t5===d){x="mensagem"
break A}x=null}return x},
wU(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wU=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.ba(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bM(null,new B.d_9(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wU)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aX4(d,i,j),$async$wU)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aWK(d,e,g,u),$async$wU)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wU,w)},
aX4(d,e,f){return B.dQ4(d,e,f)},
dQ4(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aX4=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bM(null,new B.cMy(e),!1,d,!0,!1,null,o),$async$aX4)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aG("report_content",A.S(["p_kind",B.dO4(e),"p_target",f,"p_reason",n],o,q),q),$async$aX4)
case 8:s="Obrigado. A equipa vai rever esta "+B.d68(e)+" em menos de 24 horas."
u=2
x=7
break
case 5:u=4
m=t.pop()
s="N\xe3o foi poss\xedvel enviar a den\xfancia. Tenta outra vez."
x=7
break
case 4:x=2
break
case 7:if(d.e!=null)d.P(y.q).f.a3(A.c0(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null),null,D.U,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aX4,w)},
Wb:function Wb(d,e){this.a=d
this.b=e},
d_9:function d_9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
d_6:function d_6(d){this.a=d},
d_7:function d_7(d){this.a=d},
d_8:function d_8(d){this.a=d},
cMy:function cMy(d){this.a=d},
cMx:function cMx(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[157],B)
C=c[226]
E=c[269]
F=c[167]
G=c[413]
B.Wb.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.d_9.prototype={
$1(d){var x=this,w=null,v=A.a([A.jO(!1,w,w,w,!0,w,w,w,!0,w,C.PX,w,w,w,w,new B.d_6(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.d68(x.a),w,w,w,w,C.c8z,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jO(!1,w,w,w,!0,w,w,w,!0,w,C.aEv,w,w,w,w,new B.d_7(d),!1,w,w,w,w,w,C.cbs,w,A.f("Bloquear "+x.d,w,w,w,w,D.h6,w,w),w,w,w))
v.push(A.jO(!1,w,w,w,!0,w,w,w,!0,w,C.aE5,w,w,w,w,new B.d_8(d),!1,w,w,w,w,w,w,w,D.d3,w,w,w))
return A.bJ(!0,new A.N(D.cg,A.w(v,D.t,D.h,D.I),w),w,D.a3,!0)},
$S:29}
B.d_6.prototype={
$0(){return A.al(this.a,!1).an("report")},
$S:0}
B.d_7.prototype={
$0(){return A.al(this.a,!1).an("block")},
$S:0}
B.d_8.prototype={
$0(){return A.al(this.a,!1).bo()},
$S:0}
B.cMy.prototype={
$1(d){var x,w,v=null,u=A.a([new A.N(C.aum,A.f("Porque queres denunciar esta "+B.d68(this.a)+"?",v,v,v,v,E.abg,v,v),v),C.bMO],y.u)
for(x=0;x<6;++x){w=C.bvV[x]
u.push(A.jO(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cMx(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bJ(!0,new A.N(D.cg,A.w(u,D.C,D.h,D.I),v),v,D.a3,!0)},
$S:29}
B.cMx.prototype={
$0(){return A.al(this.a,!1).an(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Wb,A.fn)
w(A.bz,[B.d_9,B.cMy])
w(A.bQ,[B.d_6,B.d_7,B.d_8,B.cMx])})()
var y={e:A.D("cE"),u:A.D("r<e>"),w:A.D("c"),q:A.D("di"),b:A.D("@"),v:A.D("~")};(function constants(){var x=a.makeConstList
C.NY=new A.Z(0,0,0,2)
C.aum=new A.Z(20,8,20,4)
C.PX=new A.aY(G.vX,null,D.hg,null,null,null)
C.aE5=new A.aY(D.hx,null,null,null,null,null)
C.aEv=new A.aY(D.ot,null,D.y,null,null,null)
C.bUf=new A.T("offensive","Ofensivo ou \xf3dio")
C.bTc=new A.T("harassment","Ass\xe9dio ou amea\xe7as")
C.bSB=new A.T("sexual","Conte\xfado sexual")
C.bU6=new A.T("violence","Viol\xeancia")
C.bTG=new A.T("spam","Spam ou burla")
C.bT8=new A.T("other","Outro motivo")
C.bvV=x([C.bUf,C.bTc,C.bSB,C.bU6,C.bTG,C.bT8],A.D("r<+(c,c)>"))
C.atI=new A.Z(20,0,20,6)
C.chy=new A.C("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lz,null,null,null,null,null,null,null)
C.bMO=new A.N(C.atI,C.chy,null)
C.a7C=new B.Wb(0,"galleryPhoto")
C.HC=new B.Wb(1,"galleryComment")
C.HD=new B.Wb(2,"groupMessage")
C.t5=new B.Wb(3,"message")
C.c8z=new A.P(!0,D.hg,null,null,null,null,null,D.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cbs=new A.C("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["0WEJh3lmTX6fEfZqlCxKDEHgUaQ="]=a.current})($__dart_deferred_initializers__);