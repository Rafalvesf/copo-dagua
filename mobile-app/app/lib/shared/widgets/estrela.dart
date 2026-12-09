import 'dart:math' as math;

import 'package:flutter/gestures.dart';
import 'package:flutter/material.dart';
import 'package:flutter/scheduler.dart';
import 'package:flutter_svg/flutter_svg.dart';

import 'steady_ticker.dart';

part 'estrela_svgs.dart';

/// A mascote da À Nossa!: desde 2026-12-09 um **bilhete** verde com a cara
/// a branco, tal e qual a folha do Rafael (12 bilhetes com cara); antes era
/// o brilho. O nome `Estrela` ficou para não mexer nos sítios que a usam.
///
/// Cada reação anima algumas vezes ao aparecer. Por cima disso, a mascote
/// está sempre viva, de forma suave e minimalista (pedido 2026-12-08, vídeo
/// de referência): os olhos seguem o rato ou o dedo (sem eles, olham à volta
/// de vez em quando), pisca a cada 3 a 5 s, inclina-se um pouco para onde
/// olha e respira devagar. Com «reduzir movimento» ligado, fica parada.
enum Estrela {
  /// O normal: Início, perfil, quando corre bem.
  feliz,

  /// Evento criado, pagamento feito, reserva confirmada.
  parabens,

  /// Convites, «vou» no RSVP, favoritos.
  apaixonada,

  /// Tudo tratado, perfil completo.
  fixe,

  /// Dicas e sugestões; conversas vazias.
  piscar,

  /// Proposta ou mensagem nova, algo inesperado.
  surpresa,

  /// Listas vazias, manutenção.
  dormir,

  /// A carregar, a procurar, a decidir.
  pensar,

  /// Convidado confirmou, proposta aceite.
  contente,

  /// Erros, pedido recusado, link inválido.
  triste,

  /// Algo falhou de vez: pagamento recusado, link expirado.
  zangada,

  /// Sugestões e próximos passos.
  ideia,
}

class _EstrelaSvg {
  /// O bilhete (e o chapéu dos parabéns).
  final String body;

  /// A cara que segue o olhar, sem piscar (><, corações, óculos…).
  final String? move;

  /// Os olhos ovais que seguem o olhar e piscam.
  final String? eyes;

  /// O centro da cara, para piscar e estreitar no sítio certo.
  final Alignment face;
  final double shadowY;
  const _EstrelaSvg({required this.body, this.move, this.eyes, required this.face, required this.shadowY});
}

class EstrelaMascot extends StatefulWidget {
  final Estrela reaction;

  /// Largura; a altura é 350/384 da largura.
  final double size;

  /// Continua a animar (só faz sentido em [Estrela.pensar]).
  final bool loop;

  /// Quantas vezes anima antes de parar.
  final int cycles;

  final String? semanticLabel;

  /// Sombra no chão (sem ela na barra de progresso, 2026-11-21).
  final bool shadow;

  const EstrelaMascot(
    this.reaction, {
    super.key,
    this.size = 160,
    this.loop = false,
    this.cycles = 3,
    this.semanticLabel,
    this.shadow = true,
  });

  @override
  State<EstrelaMascot> createState() => _EstrelaMascotState();
}

class _EstrelaMascotState extends State<EstrelaMascot> with SteadyTickerProviderStateMixin {
  late final AnimationController _c = AnimationController(vsync: this, duration: _period(widget.reaction));
  bool _started = false;

  // Vida (pedido 2026-12-08): olhar, piscar e respirar.
  Ticker? _idle;
  Duration _last = Duration.zero;
  double _time = 0; // segundos
  double _lx = 0, _ly = 0; // para onde olha (-1..1)
  double _tx = 0, _ty = 0; // para onde quer olhar
  double _blink = 0; // 0 aberto, 1 fechado
  double _nextBlink = 2.5, _blinkAt = -1;
  bool _doubleBlink = false;
  double _nextGlance = 1.5;
  Offset? _pointer;
  double _pointerAt = -100;
  final _rnd = math.Random();

  static Duration _period(Estrela r) => switch (r) {
        Estrela.parabens => const Duration(milliseconds: 2200),
        Estrela.contente => const Duration(milliseconds: 1800),
        Estrela.dormir => const Duration(milliseconds: 3600),
        Estrela.triste || Estrela.pensar => const Duration(milliseconds: 3000),
        Estrela.zangada => const Duration(milliseconds: 2600),
        Estrela.piscar => const Duration(milliseconds: 2600),
        _ => const Duration(milliseconds: 2400),
      };

  @override
  void didChangeDependencies() {
    super.didChangeDependencies();
    if (_started) return;
    _started = true;
    if (MediaQuery.maybeDisableAnimationsOf(context) ?? false) return;
    _run();
    // Nos testes não: a vida nunca acaba e o pumpAndSettle ficava à espera.
    if (WidgetsBinding.instance.runtimeType.toString().contains('Test')) return;
    _idle = createTicker(_tick)..start();
    GestureBinding.instance.pointerRouter.addGlobalRoute(_onPointer);
  }

  void _onPointer(PointerEvent e) {
    if (e is PointerHoverEvent || e is PointerMoveEvent || e is PointerDownEvent) {
      _pointer = e.position;
      _pointerAt = _time;
    }
  }

  void _tick(Duration now) {
    final dt = ((now - _last).inMicroseconds / 1e6).clamp(0.0, 0.1);
    _last = now;
    _time += dt;
    final r = widget.reaction;
    final looks = r != Estrela.dormir;

    // Para onde olhar: o rato ou o dedo (nos últimos 4 s); senão, olhadelas.
    final box = context.findRenderObject() as RenderBox?;
    if (looks && _pointer != null && _time - _pointerAt < 4 && box != null && box.hasSize) {
      final c = box.localToGlobal(box.size.center(Offset.zero));
      final d = _pointer! - c;
      final reach = math.max(d.distance, widget.size * 1.6);
      _tx = d.dx / reach;
      _ty = d.dy / reach;
    } else if (looks && _time >= _nextGlance) {
      final centre = _rnd.nextDouble() < 0.4;
      final a = _rnd.nextDouble() * math.pi * 2;
      _tx = centre ? 0 : math.cos(a) * 0.7;
      _ty = centre ? 0 : math.sin(a) * 0.5;
      _nextGlance = _time + 2 + _rnd.nextDouble() * 3;
    } else if (!looks) {
      _tx = _ty = 0;
    }
    final ease = 1 - math.exp(-dt * 7);
    _lx += (_tx - _lx) * ease;
    _ly += (_ty - _ly) * ease;

    // Piscar: 160 ms, às vezes duas vezes seguidas.
    if (_blinkAt < 0 && _time >= _nextBlink) _blinkAt = _time;
    if (_blinkAt >= 0) {
      final p = (_time - _blinkAt) / 0.16;
      if (p >= 1) {
        _blink = 0;
        _blinkAt = -1;
        if (!_doubleBlink && _rnd.nextDouble() < 0.2) {
          _doubleBlink = true;
          _nextBlink = _time + 0.12;
        } else {
          _doubleBlink = false;
          _nextBlink = _time + 3 + _rnd.nextDouble() * 2;
        }
      } else {
        _blink = math.sin(p * math.pi);
      }
    }
    setState(() {});
  }

  @override
  void didUpdateWidget(EstrelaMascot old) {
    super.didUpdateWidget(old);
    if (old.reaction != widget.reaction) {
      _c.duration = _period(widget.reaction);
      if (!(MediaQuery.maybeDisableAnimationsOf(context) ?? false)) _run();
    }
  }

  Future<void> _run() async {
    if (widget.loop) {
      _c.repeat();
      return;
    }
    for (var i = 0; i < widget.cycles && mounted; i++) {
      await _c.forward(from: 0).orCancel.catchError((_) {});
    }
    if (mounted) _c.value = 0;
  }

  @override
  void dispose() {
    if (_idle != null) GestureBinding.instance.pointerRouter.removeGlobalRoute(_onPointer);
    _idle?.dispose();
    _c.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final svg = _estrelaSvgs[widget.reaction]!;
    final w = widget.size;
    final h = w * 350 / 384;
    final k = w / 384; // px por unidade do desenho
    return Semantics(
      label: widget.semanticLabel ?? 'Estrela',
      image: true,
      child: SizedBox(
        width: w,
        height: h,
        child: AnimatedBuilder(
          animation: _c,
          builder: (context, _) {
            final t = _c.value;
            final m = _motion(widget.reaction, t);
            // Respirar devagar e inclinar-se para onde olha.
            final breath = math.sin(_time * math.pi * 2 / 3.6);
            final eyesSy = 1 - 0.85 * _blink;
            Widget layer(String svgText) => SvgPicture.string(svgText, width: w, height: h);
            return Stack(
              clipBehavior: Clip.none,
              children: [
                // Sombra no chão: encolhe quando a estrela sobe. Mancha
                // irregular verde #4F6B4A (pedido 2026-11-28).
                if (widget.shadow)
                Positioned(
                  left: w / 2 - 115 * k,
                  top: svg.shadowY * k - 11 * k,
                  child: Transform.scale(
                    scaleX: 1 - (m.lift.clamp(0.0, 70.0) / 140),
                    child: Opacity(
                      opacity: 1 - (m.lift.clamp(0.0, 70.0) / 140),
                      child: CustomPaint(size: Size(230 * k, 26 * k), painter: const _ShadowPainter()),
                    ),
                  ),
                ),
                Positioned.fill(
                  child: Transform.translate(
                    offset: Offset((m.dx + 4 * _lx) * k, (-m.lift + 2 * _ly) * k),
                    child: Transform(
                      alignment: const Alignment(0, 0.6),
                      transform: Matrix4.rotationZ(m.rot + 0.05 * _lx)
                        ..multiply(Matrix4.diagonal3Values(m.sx * (1 - 0.01 * breath), m.sy * (1 + 0.015 * breath), 1)),
                      child: Stack(
                        children: [
                          layer(svg.body),
                          // A cara vai para onde olha e estreita-se de lado.
                          Transform(
                            alignment: svg.face,
                            transform: Matrix4.translationValues(16 * _lx * k, 11 * _ly * k, 0)
                              ..multiply(Matrix4.diagonal3Values(1 - 0.12 * _lx.abs(), 1, 1)),
                            child: Stack(
                              children: [
                                if (svg.move != null) layer(svg.move!),
                                if (svg.eyes != null)
                                  Transform(
                                    alignment: svg.face,
                                    transform: Matrix4.diagonal3Values(1, eyesSy, 1),
                                    child: layer(svg.eyes!),
                                  ),
                              ],
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
              ],
            );
          },
        ),
      ),
    );
  }
}

/// A sombra irregular (do mockup «brilho branco»), numa caixa 152 × 26.
class _ShadowPainter extends CustomPainter {
  const _ShadowPainter();

  @override
  void paint(Canvas canvas, Size size) {
    canvas.scale(size.width / 152, size.height / 26);
    final p = Path()
      ..moveTo(5, 11)
      ..cubicTo(15, 3, 47, 5, 65, 4)
      ..cubicTo(87, 3, 113, 0, 133, 5)
      ..cubicTo(151, 9, 147, 19, 129, 20)
      ..cubicTo(107, 22, 95, 17, 75, 21)
      ..cubicTo(53, 25, 21, 23, 9, 19)
      ..cubicTo(1, 16, 0, 14, 5, 11)
      ..close();
    canvas.drawPath(p, Paint()..color = const Color(0xFFE0E0E0));
  }

  @override
  bool shouldRepaint(_ShadowPainter old) => false;
}

class _M {
  final double lift; // unidades do desenho, para cima
  final double dx;
  final double rot;
  final double sx;
  final double sy;
  const _M({this.lift = 0, this.dx = 0, this.rot = 0, this.sx = 1, this.sy = 1});
}


double _bump(double t, double a, double b) {
  if (t <= a || t >= b) return 0;
  return math.sin((t - a) / (b - a) * math.pi);
}

_M _motion(Estrela r, double t) {
  switch (r) {
    case Estrela.parabens:
      final up = _bump(t, 0.08, 0.42);
      final squash = _bump(t, 0, 0.1) + _bump(t, 0.38, 0.5);
      return _M(lift: 40 * up, rot: -0.1 * up, sx: 1 + 0.06 * squash, sy: 1 - 0.08 * squash);
    case Estrela.contente:
      return _M(lift: 34 * _bump(t, 0, 0.3) + 22 * _bump(t, 0.3, 0.6));
    case Estrela.surpresa:
      return _M(lift: 30 * _bump(t, 0, 0.24), sx: 1 + 0.04 * _bump(t, 0, 0.24), sy: 1 + 0.04 * _bump(t, 0, 0.24));
    case Estrela.dormir:
      final b = (1 - math.cos(t * math.pi * 2)) / 2;
      return _M(sx: 1 + 0.03 * b, sy: 1 - 0.03 * b);
    case Estrela.triste:
      final b = (1 - math.cos(t * math.pi * 2)) / 2;
      return _M(lift: -10 * b, rot: -0.05 * b);
    case Estrela.zangada:
      final s = t > 0.6 && t < 0.9 ? math.sin((t - 0.6) / 0.3 * math.pi * 6) : 0.0;
      return _M(dx: 10 * s, rot: 0.035 * s);
    case Estrela.pensar:
      return _M(rot: -0.1 * (1 - math.cos(t * math.pi * 2)) / 2);
    default:
      return _M(lift: 14 * (1 - math.cos(t * math.pi * 2)) / 2);
  }
}
