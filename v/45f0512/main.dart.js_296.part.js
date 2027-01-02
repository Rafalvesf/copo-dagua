((a,b)=>{a[b]=a[b]||{}})(self,"$__dart_deferred_initializers__")
$__dart_deferred_initializers__.current=function(a,b,c,$){var A,D,B={
dGo(d){var x
switch(d.a){case 0:x="gallery_photo"
break
case 1:x="gallery_comment"
break
case 2:x="group_message"
break
case 3:x="message"
break
default:x=null}return x},
cZV(d){var x
A:{if(C.a6C===d){x="fotografia"
break A}if(C.GU===d){x="coment\xe1rio"
break A}if(C.GV===d||C.rr===d){x="mensagem"
break A}x=null}return x},
wt(d,e,f,g,h,i,j){var x=0,w=A.n(y.v),v,u,t,s,r
var $async$wt=A.j(function(k,l){if(k===1)return A.k(l,w)
for(;;)switch(x){case 0:s=e.a_(0,$.bc(),y.e).b
r=s==null?null:s.a
s=g!=null
if(s&&g===r){x=1
break}u=h==null||D.f.B(h).length===0?"esta pessoa":D.f.B(h)
x=3
return A.d(A.bP(null,new B.cT9(i,f,g,u),!1,d,!0,!1,null,y.w),$async$wt)
case 3:t=l
if(d.e==null){x=1
break}x=t==="report"?4:5
break
case 4:x=6
return A.d(B.aUV(d,i,j),$async$wt)
case 6:case 5:x=t==="block"&&s&&d.e!=null?7:8
break
case 7:x=9
return A.d(F.aUC(d,e,g,u),$async$wt)
case 9:case 8:case 1:return A.l(v,w)}})
return A.m($async$wt,w)},
aUV(d,e,f){return B.dIm(d,e,f)},
dIm(d,e,f){var x=0,w=A.n(y.v),v,u=2,t=[],s,r,q,p,o,n,m
var $async$aUV=A.j(function(g,h){if(g===1){t.push(h)
x=u}for(;;)switch(x){case 0:o=y.w
x=3
return A.d(A.bP(null,new B.cGb(e),!1,d,!0,!1,null,o),$async$aUV)
case 3:n=h
if(n==null){x=1
break}s=null
u=5
r=$.P().b
r===$&&A.b()
q=y.b
x=8
return A.d(r.aE("report_content",A.S(["p_kind",B.dGo(e),"p_target",f,"p_reason",n],o,q),q),$async$aUV)
case 8:s="Obrigado. A equipa vai rever esta "+B.cZV(e)+" em menos de 24 horas."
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
case 7:if(d.e!=null)d.O(y.q).f.a4(A.c6(null,null,null,null,null,D.x,null,A.i(s,null,null,null,null,null,null,null),null,D.S,null,null,null,null,null,null,null,null,null,null))
case 1:return A.l(v,w)
case 2:return A.k(t.at(-1),w)}})
return A.m($async$aUV,w)},
Vj:function Vj(d,e){this.a=d
this.b=e},
cT9:function cT9(d,e,f,g){var _=this
_.a=d
_.b=e
_.c=f
_.d=g},
cT6:function cT6(d){this.a=d},
cT7:function cT7(d){this.a=d},
cT8:function cT8(d){this.a=d},
cGb:function cGb(d){this.a=d},
cGa:function cGa(d,e){this.a=d
this.b=e}},C,E,F,G
A=c[0]
D=c[2]
B=a.updateHolder(c[154],B)
C=c[228]
E=c[266]
F=c[161]
G=c[407]
B.Vj.prototype={
I(){return"ReportKind."+this.b}}
var z=a.updateTypes([])
B.cT9.prototype={
$1(d){var x=this,w=null,v=A.a([A.jn(!1,w,w,w,!0,w,w,w,!0,w,C.P1,w,w,w,w,new B.cT6(d),!1,w,w,w,w,w,w,w,A.i("Denunciar "+B.cZV(x.a),w,w,w,w,C.c5x,w,w),w,w,w)],y.u)
if(x.b&&x.c!=null)v.push(A.jn(!1,w,w,w,!0,w,w,w,!0,w,C.aDe,w,w,w,w,new B.cT7(d),!1,w,w,w,w,w,C.c8g,w,A.i("Bloquear "+x.d,w,w,w,w,D.fS,w,w),w,w,w))
v.push(A.jn(!1,w,w,w,!0,w,w,w,!0,w,C.aCR,w,w,w,w,new B.cT8(d),!1,w,w,w,w,w,w,w,D.cX,w,w,w))
return A.bE(!0,new A.Q(D.cp,A.x(v,D.u,D.h,D.J),w),w,D.Z,!0)},
$S:29}
B.cT6.prototype={
$0(){return A.ap(this.a,!1).ap("report")},
$S:0}
B.cT7.prototype={
$0(){return A.ap(this.a,!1).ap("block")},
$S:0}
B.cT8.prototype={
$0(){return A.ap(this.a,!1).bz()},
$S:0}
B.cGb.prototype={
$1(d){var x,w,v=null,u=A.a([new A.Q(C.at5,A.i("Porque queres denunciar esta "+B.cZV(this.a)+"?",v,v,v,v,E.aaa,v,v),v),C.bL3],y.u)
for(x=0;x<6;++x){w=C.buk[x]
u.push(A.jn(!1,v,v,v,!0,v,v,v,!0,v,v,v,v,v,v,new B.cGa(d,w),!1,v,v,v,v,v,v,v,A.i(w.b,v,v,v,v,v,v,v),v,v,v))}return A.bE(!0,new A.Q(D.cp,A.x(u,D.E,D.h,D.J),v),v,D.Z,!0)},
$S:29}
B.cGa.prototype={
$0(){return A.ap(this.a,!1).ap(this.b.a)},
$S:0};(function inheritance(){var x=a.inherit,w=a.inheritMany
x(B.Vj,A.fi)
w(A.bx,[B.cT9,B.cGb])
w(A.bS,[B.cT6,B.cT7,B.cT8,B.cGa])})()
var y={e:A.C("cH"),u:A.C("r<e>"),w:A.C("c"),q:A.C("df"),b:A.C("@"),v:A.C("~")};(function constants(){var x=a.makeConstList
C.MV=new A.Z(0,0,0,2)
C.at5=new A.Z(20,8,20,4)
C.P1=new A.b2(G.vn,null,D.fY,null,null,null)
C.aCR=new A.b2(D.hc,null,null,null,null,null)
C.aDe=new A.b2(D.nY,null,D.y,null,null,null)
C.bS0=new A.W("offensive","Ofensivo ou \xf3dio")
C.bRa=new A.W("harassment","Ass\xe9dio ou amea\xe7as")
C.bQF=new A.W("sexual","Conte\xfado sexual")
C.bRU=new A.W("violence","Viol\xeancia")
C.bRx=new A.W("spam","Spam ou burla")
C.bR7=new A.W("other","Outro motivo")
C.buk=x([C.bS0,C.bRa,C.bQF,C.bRU,C.bRx,C.bR7],A.C("r<+(c,c)>"))
C.asu=new A.Z(20,0,20,6)
C.ce_=new A.F("A equipa \xc0 Nossa! rev\xea todas as den\xfancias em menos de 24 horas. Quem publicou n\xe3o sabe que foste tu.",null,D.l5,null,null,null,null,null,null,null)
C.bL3=new A.Q(C.asu,C.ce_,null)
C.a6C=new B.Vj(0,"galleryPhoto")
C.GU=new B.Vj(1,"galleryComment")
C.GV=new B.Vj(2,"groupMessage")
C.rr=new B.Vj(3,"message")
C.c5x=new A.O(!0,D.fY,null,null,null,null,null,D.F,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
C.c8g=new A.F("Deixas de ver as fotografias, coment\xe1rios e mensagens desta pessoa.",null,null,null,null,null,null,null,null,null)})()};
(a=>{a["6LLcWSoyyuioJSoDRfpfcei2UaA="]=a.current})($__dart_deferred_initializers__);