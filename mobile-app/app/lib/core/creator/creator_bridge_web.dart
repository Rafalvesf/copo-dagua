import 'dart:js_interop';

@JS('tchinCreatorFramed')
external JSBoolean? get _framed;

@JS('tchinCreatorPost')
external JSFunction? get _post;

@JS('tchinCreatorOnMsg')
external set _onMsg(JSFunction f);

bool get framed => _framed?.toDart ?? false;

void post(String json) {
  final f = _post;
  if (f != null) f.callAsFunction(null, json.toJS);
}

void listen(void Function(String json) onMessage) {
  _onMsg = ((JSString s) => onMessage(s.toDart)).toJS;
}
