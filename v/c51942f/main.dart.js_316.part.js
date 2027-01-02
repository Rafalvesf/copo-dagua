((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,E,B={
e0c(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
dhO(d){var x
A:{if(C.a8Z===d){x="fotografia"
break A}if(C.IR===d){x="coment\xe1rio"
break A}if(C.IS===d||C.tK===d){x="mensagem"
break A}x=null}return x},
xO(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$xO=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.X(0,$.bb(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bH(null,new B.dav(i,f,g,u),!1,d,!0,!1,null,y.w),$async$xO)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.b_z(d,i,j),$async$xO)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(G.b_c(d,e,g,u),$async$xO)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$xO,w)},
b_z(d,e,f){return B.e2c(d,e,f)},
e2c(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$b_z=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bH(null,new B.cXb(e),!1,d,!0,!1,null,o),$async$b_z)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.Q().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aF("report_content",A.T(["p_kind",B.e0c(e),"p_target",f,"p_reason",n],o,q),q),$async$b_z)
case 8:s="Obrigado. A equipa vai rever esta "+B.dhO(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.S(y.q).f.a2(A.c6(null,null,null,null,null,D.x,null,A.f(s,null,null,null,null,null,null,null),null,D.X,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$b_z,w)},
XK:function XK(d,e){this.a=d
this.b=e},
dav:function dav(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
das:function das(d){this.a=d},
dat:function dat(d){this.a=d},
dau:function dau(d){this.a=d},
cXb:function cXb(d){this.a=d},
cXa:function cXa(d,e){this.a=d
this.b=e}},C,F,G
A=c[0]
D=c[2]
E=c[457]
B=a.updateHolder(c[173],B)
C=c[254]
F=c[298]
G=c[183]
B.XK.prototype={
J(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.dav.prototype={
$1(d){var x=this,w=null,v=A.a([A.k2(!1,w,w,w,!0,w,w,w,!0,w,C.Rf,w,w,w,w,new B.das(d),!1,w,w,w,w,w,w,w,A.f("Denunciar "+B.dhO(x.a),w,w,w,w,C.cc0,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.k2(!1,w,w,w,!0,w,w,w,!0,w,C.aGt,w,w,w,w,new B.dat(d),!1,w,w,w,w,w,C.ceY,w,A.f("Bloquear "+x.d,w,w,w,w,D.hm,w,w),w,w,w))
v.push(A.k2(!1,w,w,w,!0,w,w,w,!0,w,C.aG5,w,w,w,w,new B.dau(d),!1,w,w,w,w,w,w,w,D.d1,w,w,w))
return A.bM(!0,new A.M(D.c8,A.x(v,D.t,D.h,D.I),w),w,D.a3,!0)},
$S:32}
B.das.prototype={
$0(){return A.ai(this.a,!1).ai("report")},
$S:0}
B.dat.prototype={
$0(){return A.ai(this.a,!1).ai("block")},
$S:0}
B.dau.prototype={
$0(){return A.ai(this.a,!1).bk()},
$S:0}
B.cXb.prototype={
$1(d){var x,w,v=null,u=A.a([new A.M(C.aw8,A.f("Porque queres denunciar esta "+B.dhO(this.a)+"?",v,v,v,v,F.acF,v,v),v),C.bPE],y.u)
for(x=0;x<6;++x){w=C.bya[x]
u.push(A.k2(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cXa(d,w),!1,v,v,v,v,v,v,v,A.f(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bM(!0,new A.M(D.c8,A.x(u,D.C,D.h,D.I),v),v,D.a3,!0)},
$S:32}
B.cXa.prototype={
$0(){return A.ai(this.a,!1).ai(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.XK,A.fk)
w(A.bt,[B.dav,B.cXb])
w(A.bN,[B.das,B.dat,B.dau,B.cXa])})()
var y={e:A.A("cJ"),u:A.A("q<e>"),w:A.A("c"),q:A.A("dj"),b:A.A("@"),v:A.A("~")};(function constants(){var x=a.makeConstList
C.Pd=new A.a1(0,0,0,2)
C.aw8=new A.a1(20,8,20,4)
C.Rf=new A.b_(E.wC,null,D.hx,null,null,null)
C.aG5=new A.b_(D.h9,null,null,null,null,null)
C.aGt=new A.b_(D.oZ,null,D.z,null,null,null)
C.bXg=new A.S("offensive","Ofensivo ou \xf3dio")
C.bWa=new A.S("harassment","Ass\xe9dio ou amea\xe7as")
C.bVz=new A.S("sexual","Conte\xfado sexual")
C.bX6=new A.S("violence","Viol\xeancia")
C.bWF=new A.S("spam","Spam ou burla")
C.bW6=new A.S("other","Outro motivo")
C.bya=x([C.bXg,C.bWa,C.bVz,C.bX6,C.bWF,C.bW6],A.A("q<+(c,c)>"))
C.avx=new A.a1(20,0,20,6)
C.cly=new A.C("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.lX,null,null,null,null,null,null,null)
C.bPE=new A.M(C.avx,C.cly,null)
C.a8Z=new B.XK(0,"galleryPhoto")
C.IR=new B.XK(1,"galleryComment")
C.IS=new B.XK(2,"groupMessage")
C.tK=new B.XK(3,"message")
C.cc0=new A.R(!0,D.hx,null,null,null,null,null,D.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.ceY=new A.C("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["jOL6qtIcxMldV/5eOe1Lk09U2ho="]=a.current})($__dart_deferred_initializers__);