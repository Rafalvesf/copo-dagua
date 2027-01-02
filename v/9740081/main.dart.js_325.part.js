((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,E,B={
e2M(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
dke(d){var x
A:{if(C.a9c===d){x="fotografia"
break A}if(C.J0===d){x="coment\xe1rio"
break A}if(C.J1===d||C.tV===d){x="mensagem"
break A}x=null}return x},
xT(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$xT=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.V(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.C(h).length===0?"esta pessoa":D.f.C(h)
x=3
return A.d(A.bC(null,new B.dcV(i,f,g,u),!1,d,!0,!1,null,y.w),$async$xT)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.b09(d,i,j),$async$xT)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(G.b_N(d,e,g,u),$async$xT)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$xT,w)},
b09(d,e,f){return B.e4M(d,e,f)},
e4M(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b09=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bC(null,new B.cZu(e),!1,d,!0,!1,null,o),$async$b09)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.U(["p_kind",B.e2M(e),"p_target",f,"p_reason",n],o,q),q),$async$b09)
case 8:s="Obrigado. A equipa vai rever esta "+B.dke(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.S(y.q).f.a2(A.c7(null,null,null,null,null,D.y,null,A.f(s,null,null,null,null,null,null,null),null,D.X,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b09,w)},
XU:function XU(d,e){this.a=d
this.b=e},
dcV:function dcV(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
dcS:function dcS(d){this.a=d},
dcT:function dcT(d){this.a=d},
dcU:function dcU(d){this.a=d},
cZu:function cZu(d){this.a=d},
cZt:function cZt(d,e){this.a=d
this.b=e}},C,F,G
A=c[0]
D=c[2]
E=c[465]
B=a.updateHolder(c[175],B)
C=c[257]
F=c[302]
G=c[185]
B.XU.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.dcV.prototype={
$1(d){var x=this,w=null,v=A.a([A.k4(!1,w,w,w,!0,w,w,w,!0,w,C.Rs,w,w,w,w,new B.dcS(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.dke(x.a),w,w,w,w,C.ccQ,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.k4(!1,w,w,w,!0,w,w,w,!0,w,C.aGT,w,w,w,w,new B.dcT(d),!1,w,w,w,w,w,C.cfR,w,A.f("Bloquear "+x.d,w,w,w,w,D.hs,w,w),w,w,w))
v.push(A.k4(!1,w,w,w,!0,w,w,w,!0,w,C.aGw,w,w,w,w,new B.dcU(d),!1,w,w,w,w,w,w,w,D.dm,w,w,w))
return A.bM(!0,new A.I(D.bZ,A.x(v,D.r,D.h,D.J),w),w,D.a4,!0)},
$S:32}
B.dcS.prototype={
$0(){return A.ai(this.a,!1).af("report")},
$S:0}
B.dcT.prototype={
$0(){return A.ai(this.a,!1).af("block")},
$S:0}
B.dcU.prototype={
$0(){return A.ai(this.a,!1).bg()},
$S:0}
B.cZu.prototype={
$1(d){var x,w,v=null,u=A.a([new A.I(C.aww,A.f("Porque queres denunciar esta "+B.dke(this.a)+"?",v,v,v,v,F.acT,v,v),v),C.bQk],y.u)
for(x=0;x<6;++x){w=C.byD[x]
u.push(A.k4(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cZt(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bM(!0,new A.I(D.bZ,A.x(u,D.C,D.h,D.J),v),v,D.a4,!0)},
$S:32}
B.cZt.prototype={
$0(){return A.ai(this.a,!1).af(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.XU,A.fd)
w(A.bu,[B.dcV,B.cZu])
w(A.bN,[B.dcS,B.dcT,B.dcU,B.cZt])})()
var y={e:A.B("cJ"),u:A.B("p<e>"),w:A.B("c"),q:A.B("dk"),b:A.B("@"),v:A.B("~")};(function constants(){var x=a.makeConstList
C.Po=new A.a_(0,0,0,2)
C.aww=new A.a_(20,8,20,4)
C.Rs=new A.b0(E.wL,null,D.hC,null,null,null)
C.aGw=new A.b0(D.hf,null,null,null,null,null)
C.aGT=new A.b0(D.p5,null,D.z,null,null,null)
C.bXX=new A.S("offensive","Ofensivo ou \xf3dio")
C.bWR=new A.S("harassment","Ass\xe9dio ou amea\xe7as")
C.bWf=new A.S("sexual","Conte\xfado sexual")
C.bXN=new A.S("violence","Viol\xeancia")
C.bXl=new A.S("spam","Spam ou burla")
C.bWN=new A.S("other","Outro motivo")
C.byD=x([C.bXX,C.bWR,C.bWf,C.bXN,C.bXl,C.bWN],A.B("p<+(c,c)>"))
C.avV=new A.a_(20,0,20,6)
C.cmD=new A.A("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.cy,null,null,null,null,null,null,null)
C.bQk=new A.I(C.avV,C.cmD,null)
C.a9c=new B.XU(0,"galleryPhoto")
C.J0=new B.XU(1,"galleryComment")
C.J1=new B.XU(2,"groupMessage")
C.tV=new B.XU(3,"message")
C.ccQ=new A.Q(!0,D.hC,null,null,null,null,null,D.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.cfR=new A.A("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["/3tcSYe8XsJ3J3ioASI7TcrFnLg="]=a.current})($__dart_deferred_initializers__);