var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0DTP411yinghuayaya8moonlock8examples9installer4Page6Choose(param0) {
  this._0 = param0;
}
_M0DTP411yinghuayaya8moonlock8examples9installer4Page6Choose.prototype.$tag = 0;
function _M0DTP411yinghuayaya8moonlock8examples9installer4Page6Custom() {}
_M0DTP411yinghuayaya8moonlock8examples9installer4Page6Custom.prototype.$tag = 1;
var _M0DTP411yinghuayaya8moonlock8examples9installer4Page6Custom__ = new _M0DTP411yinghuayaya8moonlock8examples9installer4Page6Custom();
function _M0DTP411yinghuayaya8moonlock8examples9installer4Page5Quick(param0) {
  this._0 = param0;
}
_M0DTP411yinghuayaya8moonlock8examples9installer4Page5Quick.prototype.$tag = 2;
function _M0DTP411yinghuayaya8moonlock8examples9installer4Page6Review(param0) {
  this._0 = param0;
}
_M0DTP411yinghuayaya8moonlock8examples9installer4Page6Review.prototype.$tag = 3;
function _M0DTP411yinghuayaya8moonlock8examples9installer4Page4Help(param0) {
  this._0 = param0;
}
_M0DTP411yinghuayaya8moonlock8examples9installer4Page4Help.prototype.$tag = 4;
function _M0DTP411yinghuayaya8moonlock8examples9installer4Page9Installed() {}
_M0DTP411yinghuayaya8moonlock8examples9installer4Page9Installed.prototype.$tag = 5;
var _M0DTP411yinghuayaya8moonlock8examples9installer4Page9Installed__ = new _M0DTP411yinghuayaya8moonlock8examples9installer4Page9Installed();
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
function _M0TPB6Hasher(param0) {
  this.acc = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGUsRPC14json4JsonEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB4IterGsE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGRPC16string10StringViewE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB8MutLocalGORPC16string10StringViewE(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGcE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGbE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGRP211yinghuayaya8moonlock8PositioniE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGRP411yinghuayaya8moonlock8examples9installer4PageiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGRP211yinghuayaya8moonlock8PositioniE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGRP411yinghuayaya8moonlock8examples9installer4PageiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
var _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
function _M0TPB5ArrayGRP211yinghuayaya8moonlock8PositionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP311yinghuayaya8moonlock12reachability5TraceGRP211yinghuayaya8moonlock8PositioncE(param0, param1) {
  this.states = param0;
  this.actions = param1;
}
function _M0TPB5ArrayGRP411yinghuayaya8moonlock8examples9installer4PageE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP411yinghuayaya8moonlock8examples9installer6ActionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP311yinghuayaya8moonlock12reachability5TraceGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionE(param0, param1) {
  this.states = param0;
  this.actions = param1;
}
function _M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP211yinghuayaya8moonlock8PositioncERP311yinghuayaya8moonlock12reachability5LimitE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP211yinghuayaya8moonlock8PositioncERP311yinghuayaya8moonlock12reachability5LimitE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP211yinghuayaya8moonlock8PositioncERP311yinghuayaya8moonlock12reachability5LimitE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP211yinghuayaya8moonlock8PositioncERP311yinghuayaya8moonlock12reachability5LimitE2Ok.prototype.$tag = 1;
function _M0DTP311yinghuayaya8moonlock12reachability5Limit10StateLimit(param0) {
  this._0 = param0;
}
_M0DTP311yinghuayaya8moonlock12reachability5Limit10StateLimit.prototype.$tag = 0;
function _M0DTP311yinghuayaya8moonlock12reachability5Limit15TransitionLimit(param0) {
  this._0 = param0;
}
_M0DTP311yinghuayaya8moonlock12reachability5Limit15TransitionLimit.prototype.$tag = 1;
function _M0DTP311yinghuayaya8moonlock12reachability5Limit13InvalidLimits() {}
_M0DTP311yinghuayaya8moonlock12reachability5Limit13InvalidLimits.prototype.$tag = 2;
var _M0DTP311yinghuayaya8moonlock12reachability5Limit13InvalidLimits__ = new _M0DTP311yinghuayaya8moonlock12reachability5Limit13InvalidLimits();
function _M0TPB9ArrayViewGURP211yinghuayaya8moonlock8PositioniEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUicEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPB5ArrayGiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP311yinghuayaya8moonlock12reachability6ReportGRP211yinghuayaya8moonlock8PositioncE(param0, param1, param2, param3, param4) {
  this.state_count = param0;
  this.transition_count = param1;
  this.trapped_count = param2;
  this.solution = param3;
  this.counterexample = param4;
}
function _M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionERP311yinghuayaya8moonlock12reachability5LimitE3Err(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionERP311yinghuayaya8moonlock12reachability5LimitE3Err.prototype.$tag = 0;
function _M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionERP311yinghuayaya8moonlock12reachability5LimitE2Ok(param0) {
  this._0 = param0;
}
_M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionERP311yinghuayaya8moonlock12reachability5LimitE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGURP411yinghuayaya8moonlock8examples9installer4PageiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUiRP411yinghuayaya8moonlock8examples9installer6ActionEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP311yinghuayaya8moonlock12reachability6ReportGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionE(param0, param1, param2, param3, param4) {
  this.state_count = param0;
  this.transition_count = param1;
  this.trapped_count = param2;
  this.solution = param3;
  this.counterexample = param4;
}
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP211yinghuayaya8moonlock8Position(param0, param1, param2) {
  this.cell = param0;
  this.keys = param1;
  this.used = param2;
}
function _M0TP211yinghuayaya8moonlock5Route(param0, param1) {
  this.moves = param0;
  this.frames = param1;
}
function _M0TPB9ArrayViewGcE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUcRP211yinghuayaya8moonlock8PositionEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTP211yinghuayaya8moonlock10Inspection8Complete(param0) {
  this._0 = param0;
}
_M0DTP211yinghuayaya8moonlock10Inspection8Complete.prototype.$tag = 0;
function _M0DTP211yinghuayaya8moonlock10Inspection12InvalidLevel(param0) {
  this._0 = param0;
}
_M0DTP211yinghuayaya8moonlock10Inspection12InvalidLevel.prototype.$tag = 1;
function _M0DTP211yinghuayaya8moonlock10Inspection11SearchLimit(param0) {
  this._0 = param0;
}
_M0DTP211yinghuayaya8moonlock10Inspection11SearchLimit.prototype.$tag = 2;
function _M0TP211yinghuayaya8moonlock6Report(param0, param1, param2, param3, param4) {
  this.status = param0;
  this.states = param1;
  this.trapped = param2;
  this.witness = param3;
  this.solution = param4;
}
function _M0DTPC16result6ResultGRP211yinghuayaya8moonlock5BoardRP211yinghuayaya8moonlock10LevelErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211yinghuayaya8moonlock5BoardRP211yinghuayaya8moonlock10LevelErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP211yinghuayaya8moonlock5BoardRP211yinghuayaya8moonlock10LevelErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP211yinghuayaya8moonlock5BoardRP211yinghuayaya8moonlock10LevelErrorE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error45yinghuayaya_2fmoonlock_2eLevelError_2eInvalid(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error45yinghuayaya_2fmoonlock_2eLevelError_2eInvalid.prototype.$tag = 0;
function _M0TP211yinghuayaya8moonlock5Board(param0, param1, param2, param3, param4) {
  this.width = param0;
  this.height = param1;
  this.cells = param2;
  this.bits = param3;
  this.start = param4;
}
function _M0TPB5ArrayGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPB4Iter4nextN6constrS447GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS448GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4nextN6constrS471GcE = 0;
var _M0MPB4Iter4nextN6constrS472GcE = 0;
var _M0MPB4Iter4IterN6constrS497GUsRPC14json4JsonEE = 0;
var _M0MPB4Iter4IterN6constrS515GcE = 0;
var _M0FP411yinghuayaya8moonlock8examples9installer7initialN6constrS1790 = new _M0DTP411yinghuayaya8moonlock8examples9installer4Page6Choose(false);
var _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1809 = { _0: 99, _1: "自定义安装" };
var _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1810 = { _0: 113, _1: "快速安装" };
var _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1811 = { _0: 98, _1: "返回" };
var _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1812 = { _0: 115, _1: "保存配置" };
var _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1813 = { _0: 107, _1: "跳过配置" };
var _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1814 = { _0: 105, _1: "开始安装" };
var _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1815 = { _0: 104, _1: "查看帮助" };
var _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1816 = { _0: 114, _1: "回到确认页" };
var _M0MP411yinghuayaya8moonlock8examples9installer4Page7displayN5tupleS1818 = { _0: "选择安装方式", _1: "快速安装使用默认设置；自定义安装允许指定路径。" };
var _M0MP411yinghuayaya8moonlock8examples9installer4Page7displayN5tupleS1819 = { _0: "自定义配置", _1: "可以保存安装路径，也可以返回重选安装方式。" };
var _M0MP411yinghuayaya8moonlock8examples9installer4Page7displayN5tupleS1820 = { _0: "快速配置", _1: "可以使用默认值跳过配置，也可以手动保存设置。" };
var _M0MP411yinghuayaya8moonlock8examples9installer4Page7displayN5tupleS1821 = { _0: "确认安装", _1: "配置校验通过，可以开始安装。" };
var _M0MP411yinghuayaya8moonlock8examples9installer4Page7displayN5tupleS1822 = { _0: "确认安装", _1: "路径校验仍在等待自定义配置。只剩帮助按钮可用。" };
var _M0MP411yinghuayaya8moonlock8examples9installer4Page7displayN5tupleS1823 = { _0: "安装帮助", _1: "查看帮助后可以回到确认页。" };
var _M0MP411yinghuayaya8moonlock8examples9installer4Page7displayN5tupleS1824 = { _0: "安装完成", _1: "已抵达这个流程的目标状态。" };
var _M0MPC16string6String4trimN6recordS992 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MPC16string10StringView4findN6constrS680 = 0;
var _M0MPC16string10StringView9trim__endN6recordS985 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0FP211yinghuayaya8moonlock11read__boardN6recordS1698 = new _M0TPC16string10StringView("\n", 0, 1);
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP411yinghuayaya8moonlock8examples9installer10successorsN6constrS1792 = new _M0DTP411yinghuayaya8moonlock8examples9installer4Page6Choose(true);
var _M0FP411yinghuayaya8moonlock8examples9installer10successorsN5tupleS1793 = { _0: 2, _1: _M0FP411yinghuayaya8moonlock8examples9installer10successorsN6constrS1792 };
var _M0FP411yinghuayaya8moonlock8examples9installer10successorsN6constrS1794 = new _M0DTP411yinghuayaya8moonlock8examples9installer4Page6Review(true);
var _M0FP411yinghuayaya8moonlock8examples9installer10successorsN5tupleS1795 = { _0: 3, _1: _M0FP411yinghuayaya8moonlock8examples9installer10successorsN6constrS1794 };
var _M0FP411yinghuayaya8moonlock8examples9installer10successorsN6constrS1796 = new _M0DTP411yinghuayaya8moonlock8examples9installer4Page6Review(true);
var _M0FP411yinghuayaya8moonlock8examples9installer10successorsN5tupleS1797 = { _0: 3, _1: _M0FP411yinghuayaya8moonlock8examples9installer10successorsN6constrS1796 };
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  const _p = (acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0;
  return Math.imul(_p << 17 | (_p >>> 15 | 0), 668265263) | 0;
}
function _M0MPB6Hasher8consume4(self, input) {
  self.acc = _M0FPB13consume4__acc(self.acc, input);
}
function _M0MPB6Hasher13combine__uint(self, value) {
  self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
  _M0MPB6Hasher8consume4(self, value);
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP411yinghuayaya8moonlock8examples9installer6ActionEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGUicEE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGcEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGRP411yinghuayaya8moonlock8examples9installer6ActionE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP411yinghuayaya8moonlock8examples9installer6ActionEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGUicEE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGUicEE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGcE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP411yinghuayaya8moonlock8examples9installer6ActionE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP411yinghuayaya8moonlock8examples9installer6ActionE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB13StringBuilder13write__objectGcE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGcE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGUicEE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGUicEE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGcE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP411yinghuayaya8moonlock8examples9installer6ActionE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP411yinghuayaya8moonlock8examples9installer6ActionE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  let _tmp;
  if (allocate_len >= 0) {
    let _tmp$2;
    if (len >= 0) {
      let _tmp$3;
      const _p = src.length;
      if (src_offset >= 0 && src_offset <= (_p - len | 0)) {
        _tmp$3 = dst_offset >= 0 && dst_offset <= (allocate_len - len | 0);
      } else {
        _tmp$3 = false;
      }
      _tmp$2 = _tmp$3;
    } else {
      _tmp$2 = false;
    }
    _tmp = _tmp$2;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    const _p = "bounds check failed: allocate_len = ";
    _string_builder.val = `${_string_builder.val}${_p}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    const _p$2 = ", src_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$2}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    const _p$3 = ", dst_offset = ";
    _string_builder.val = `${_string_builder.val}${_p$3}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    const _p$4 = ", len = ";
    _string_builder.val = `${_string_builder.val}${_p$4}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    const _p$5 = ", src.length = ";
    _string_builder.val = `${_string_builder.val}${_p$5}`;
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src.length);
    return $panic(_string_builder.val);
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (c1 >= 55296 && c1 <= 56319) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return c1;
  }
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS398(i) {
  if (i < 10) {
    const _p = (i + 48 | 0) & 255;
    return _p;
  } else {
    const _p = (i + 97 | 0) & 255;
    const _p$2 = (_p - 10 | 0) & 255;
    return _p$2;
  }
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS398((b / 16 | 0) & 255));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS398((b % 16 | 0) & 255));
  const _p = _self;
  return _p.val;
}
function _M0MPB6Hasher12combine__int(self, value) {
  _M0MPB6Hasher13combine__uint(self, value);
}
function _M0MPB6Hasher7combineGRP411yinghuayaya8moonlock8examples9installer4PageE(self, value) {
  _M0IP411yinghuayaya8moonlock8examples9installer4PagePB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher7combineGRP211yinghuayaya8moonlock8PositionE(self, value) {
  _M0IP211yinghuayaya8moonlock8PositionPB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher14Hasher_2einner(seed) {
  return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
}
function _M0MPB6Hasher6Hasher(seed$46$opt) {
  let seed;
  if (seed$46$opt === undefined) {
    seed = _M0FPB4seed;
  } else {
    const _Some = seed$46$opt;
    seed = _Some;
  }
  return _M0MPB6Hasher14Hasher_2einner(seed);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0MPB6Hasher8finalize(self) {
  return _M0FPB13finalize__acc(self.acc);
}
function _M0IP016_24default__implPB4Hash4hashGRP411yinghuayaya8moonlock8examples9installer4PageE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRP411yinghuayaya8moonlock8examples9installer4PageE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB4Hash4hashGRP211yinghuayaya8moonlock8PositionE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGRP211yinghuayaya8moonlock8PositionE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  let lo;
  if (start <= 0) {
    lo = 0;
  } else {
    if (start >= len) {
      lo = len;
    } else {
      let _tmp;
      const _p = self.charCodeAt(start);
      if (_p >= 56320 && _p <= 57343) {
        const _p$2 = self.charCodeAt(start - 1 | 0);
        _tmp = _p$2 >= 55296 && _p$2 <= 56319;
      } else {
        _tmp = false;
      }
      if (_tmp) {
        lo = start + 1 | 0;
      } else {
        lo = start;
      }
    }
  }
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    if (_e <= 0) {
      hi = 0;
    } else {
      if (_e >= len) {
        hi = len;
      } else {
        let _tmp;
        const _p = self.charCodeAt(_e);
        if (_p >= 56320 && _p <= 57343) {
          const _p$2 = self.charCodeAt(_e - 1 | 0);
          _tmp = _p$2 >= 55296 && _p$2 <= 56319;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          hi = _e - 1 | 0;
        } else {
          hi = _e;
        }
      }
    }
  }
  return lo >= hi ? new _M0TPC16string10StringView(self, lo, lo) : new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  _M0IPB13StringBuilderPB6Logger11write__view(self, _M0MPC16string6String21clamped__view_2einner(value, start, start + len | 0));
}
function _M0IP016_24default__implPB4Show6outputGcE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC14char4CharPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, self);
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0MPB4Iter4nextGUsRPC14json4JsonEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS448GUsRPC14json4JsonEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS447GUsRPC14json4JsonEE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS472GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS471GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGUsRPC14json4JsonEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS497GUsRPC14json4JsonEE;
  }
  return new _M0TPB4IterGUsRPC14json4JsonEE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS515GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string10StringView4iter(self) {
  const start = self.start;
  const end = self.end;
  const index = new _M0TPB8MutLocalGiE(start);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < end) {
      const c1 = self.str.charCodeAt(index.val);
      if (c1 >= 55296 && c1 <= 56319 && (index.val + 1 | 0) < self.end) {
        const c2 = self.str.charCodeAt(index.val + 1 | 0);
        if (c2 >= 56320 && c2 <= 57343) {
          index.val = index.val + 2 | 0;
          return _M0FPB32code__point__of__surrogate__pair(c1, c2);
        }
      }
      index.val = index.val + 1 | 0;
      return c1;
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string6String11from__array(chars) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(Math.imul(chars.end - chars.start | 0, 4) | 0);
  const _bind = chars.end - chars.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const c = chars.buf[chars.start + _ | 0];
      _M0IPB13StringBuilderPB6Logger11write__char(buf, c);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return buf.val;
}
function _M0MPC16string6String19exact__view_2einner(self, start, end) {
  const len = self.length;
  let end$2;
  if (end === undefined) {
    end$2 = len;
  } else {
    const _Some = end;
    const _end = _Some;
    end$2 = _end;
  }
  if (start >= 0 && (start <= end$2 && end$2 <= len)) {
    if (start < len) {
      const _p = self.charCodeAt(start);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    if (end$2 < len) {
      const _p = self.charCodeAt(end$2);
      if (!(_p >= 56320 && _p <= 57343)) {
      } else {
        $panic();
      }
    }
    return new _M0TPC16string10StringView(self, start, end$2);
  } else {
    return $panic();
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (c >= 56320 && c <= 57343) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (c >= 55296 && c <= 56319) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = target.start;
  const pattern_start = pattern.start;
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(target.str, pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(target.str, found + 1 | 0, pattern.str, pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (failures$2 > 64 || failures$2 > (4 + (scanned / 8 | 0) | 0)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = target.start;
    const pattern_start = pattern.start;
    const found = _M0FPB13js__index__of(target.str, target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(pattern.str, pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = target.start;
  const found = _M0FPB30find__code__unit__from__string(target.str, target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS680;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        if (len === 0 || (total / n | 0) === len) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = self;
          let _tmp = 0;
          while (true) {
            const _ = _tmp;
            if (_ < n) {
              buf.val = `${buf.val}${str}`;
              _tmp = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return buf.val;
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC15array5Array13Array_2einnerGsE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGsE([], 0) : new _M0TPB5ArrayGsE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGUicEE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGcE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGRP411yinghuayaya8moonlock8examples9installer6ActionE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return self.buf.length;
}
function _M0MPC15array5Array14resize__bufferGUicEE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGUicEE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGcE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGcE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGRP411yinghuayaya8moonlock8examples9installer6ActionE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP411yinghuayaya8moonlock8examples9installer6ActionE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGUicEE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGUicEE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGUicEE(self, new_cap);
}
function _M0MPC15array5Array7reallocGcE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGcE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGcE(self, new_cap);
}
function _M0MPC15array5Array7reallocGRP411yinghuayaya8moonlock8examples9installer6ActionE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP411yinghuayaya8moonlock8examples9installer6ActionE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP411yinghuayaya8moonlock8examples9installer6ActionE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array4pushGUicEE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGUicEE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGcE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGcE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGRP411yinghuayaya8moonlock8examples9installer6ActionE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGRP411yinghuayaya8moonlock8examples9installer6ActionE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === self.buf.length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$4;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$4;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const code = _decoded_char;
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos < end) {
      const _p = str.charCodeAt(pos);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    let _tmp$2;
    if (pos > start) {
      const _p = str.charCodeAt(pos - 1 | 0);
      _tmp$2 = _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _p);
    } else {
      _tmp$2 = false;
    }
    if (_tmp$2) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string10StringView17trim__end_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(self, chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const end = _M0FPB24string__trim__end__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, self.start, end);
  }
}
function _M0MPC16string10StringView9trim__end(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView9trim__endN6recordS985;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView17trim__end_2einner(self, chars);
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS992;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0MPB4Iter3mapGRPC16string10StringViewsE(self, f) {
  return new _M0TPB4IterGsE(() => {
    const _bind = _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function _M0MPB4Iter3mapGcRPC16string10StringViewE(self, f) {
  return new _M0TPB4IterGRPC16string10StringViewE(() => {
    const _bind = _M0MPB4Iter4nextGcE(self);
    if (_bind === -1) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      return f(_x);
    }
  }, self.size_hint);
}
function _M0IPC14char4CharPB4Show10to__string(self) {
  return String.fromCodePoint(self);
}
function _M0MPC16string10StringView5split(self, sep) {
  const sep_len = sep.end - sep.start | 0;
  if (sep_len === 0) {
    return _M0MPB4Iter3mapGcRPC16string10StringViewE(_M0MPC16string10StringView4iter(self), (c) => {
      const _bind = _M0IPC14char4CharPB4Show10to__string(c);
      return new _M0TPC16string10StringView(_bind, 0, _bind.length);
    });
  }
  const remaining = new _M0TPB8MutLocalGORPC16string10StringViewE(self);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    const _bind = remaining.val;
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _view = _Some;
      const _bind$2 = _M0MPC16string10StringView4find(_view, sep);
      if (_bind$2 === undefined) {
        remaining.val = undefined;
        return _view;
      } else {
        const _Some$2 = _bind$2;
        const _end = _Some$2;
        remaining.val = _M0MPC16string10StringView12unsafe__view(_view, _end + sep_len | 0, _view.end - _view.start | 0);
        return _M0MPC16string10StringView12unsafe__view(_view, 0, _end);
      }
    }
  }, undefined);
}
function _M0MPB4Iter9to__arrayGsE(self) {
  const _bind = self.size_hint;
  let result;
  if (_bind === undefined) {
    result = new _M0TPB5ArrayGsE([], 0);
  } else {
    const _Some = _bind;
    const _n = _Some;
    result = _M0MPC15array5Array13Array_2einnerGsE(_n);
  }
  while (true) {
    const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      _M0MPC15array5Array4pushGUicEE(result, _x);
      continue;
    }
  }
  return result;
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array9ArrayView4iterGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE(self) {
  const i = new _M0TPB8MutLocalGiE(0);
  const len = self.end - self.start | 0;
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    if (i.val < len) {
      const elem = self.buf[self.start + i.val | 0];
      i.val = i.val + 1 | 0;
      return elem;
    } else {
      return undefined;
    }
  }, len);
}
function _M0MPC15array5Array4iterGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE(self) {
  return _M0MPC15array9ArrayView4iterGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE(new _M0TPB9ArrayViewGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE(self.buf, 0, self.len));
}
function _M0MPC15array5Array20unsafe__make__uninitGcE(len) {
  return new _M0TPB5ArrayGcE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGsE(len) {
  return new _M0TPB5ArrayGsE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGbE(len) {
  return new _M0TPB5ArrayGbE(new Array(len), len);
}
function _M0FPB21calc__grow__threshold(capacity) {
  return (Math.imul(capacity / 16 | 0, 13) | 0) + ((Math.imul(capacity % 16 | 0, 13) | 0) / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsRPC14json4JsonE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRPC14json4JsonE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGRP211yinghuayaya8moonlock8PositioniE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGRP211yinghuayaya8moonlock8PositioniE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGRP411yinghuayaya8moonlock8examples9installer4PageiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGRP411yinghuayaya8moonlock8examples9installer4PageiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGRP211yinghuayaya8moonlock8PositioniE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    const _p = _bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob();
    let _tmp$2;
    if (_p === undefined) {
      _tmp$2 = $panic();
    } else {
      const _p$2 = _p;
      _tmp$2 = _p$2;
    }
    _tmp$2.next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGRP211yinghuayaya8moonlock8PositioniE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10set__entryGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRPC14json4JsonE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGRP211yinghuayaya8moonlock8PositioniE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGRP211yinghuayaya8moonlock8PositioniE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGRP211yinghuayaya8moonlock8PositioniE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map10push__awayGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = idx + 1 & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx$2 + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGRP211yinghuayaya8moonlock8PositioniE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGRP211yinghuayaya8moonlock8PositioniE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGRP211yinghuayaya8moonlock8PositioniE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGRP211yinghuayaya8moonlock8PositioniE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = idx + 1 & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsRPC14json4JsonE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRPC14json4JsonE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGRP211yinghuayaya8moonlock8PositioniE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGRP211yinghuayaya8moonlock8PositioniE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGRP411yinghuayaya8moonlock8examples9installer4PageiE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRPC14json4JsonE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRPC14json4JsonE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRPC14json4JsonE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRPC14json4JsonE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGRP211yinghuayaya8moonlock8PositioniE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGRP211yinghuayaya8moonlock8PositioniE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGRP211yinghuayaya8moonlock8PositioniE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGRP211yinghuayaya8moonlock8PositioniE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      let _tmp$3;
      if (_curr_entry.hash === hash) {
        const _p = _curr_entry.key;
        _tmp$3 = _p.cell === key.cell && _p.keys === key.keys && _p.used === key.used;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGRP211yinghuayaya8moonlock8PositioniE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGRP211yinghuayaya8moonlock8PositioniE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGRP211yinghuayaya8moonlock8PositioniE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGRP211yinghuayaya8moonlock8PositioniE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGRP411yinghuayaya8moonlock8examples9installer4PageiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGRP411yinghuayaya8moonlock8examples9installer4PageiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _M0IP411yinghuayaya8moonlock8examples9installer4PagePB2Eq5equal(_curr_entry.key, key)) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGRP411yinghuayaya8moonlock8examples9installer4PageiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGRP411yinghuayaya8moonlock8examples9installer4PageiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGRP211yinghuayaya8moonlock8PositioniE(self, key, value) {
  _M0MPB3Map15set__with__hashGRP211yinghuayaya8moonlock8PositioniE(self, key, value, _M0IP016_24default__implPB4Hash4hashGRP211yinghuayaya8moonlock8PositionE(key));
}
function _M0MPB3Map3setGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, key, value) {
  _M0MPB3Map15set__with__hashGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, key, value, _M0IP016_24default__implPB4Hash4hashGRP411yinghuayaya8moonlock8examples9installer4PageE(key));
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRPC14json4JsonE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGRP211yinghuayaya8moonlock8PositioniE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGRP211yinghuayaya8moonlock8PositioniE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGRP211yinghuayaya8moonlock8PositioniE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGRP411yinghuayaya8moonlock8examples9installer4PageiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_capacity > length ? _capacity : length) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGRP411yinghuayaya8moonlock8examples9installer4PageiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGRP411yinghuayaya8moonlock8examples9installer4PageiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGRP211yinghuayaya8moonlock8PositioniE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGRP211yinghuayaya8moonlock8PositionE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      let _tmp$3;
      if (_entry.hash === hash) {
        const _p = _entry.key;
        _tmp$3 = _p.cell === key.cell && _p.keys === key.keys && _p.used === key.used;
      } else {
        _tmp$3 = false;
      }
      if (_tmp$3) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGRP411yinghuayaya8moonlock8examples9installer4PageiE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGRP411yinghuayaya8moonlock8examples9installer4PageE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _M0IP411yinghuayaya8moonlock8examples9installer4PagePB2Eq5equal(_entry.key, key)) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = idx + 1 & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map4iterGsRPC14json4JsonE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsRPC14json4JsonEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRPC14json4JsonEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB4Iter11find__firstGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE(self, f) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRPC14json4JsonEE(self);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (f(_x)) {
        return _x;
      }
      continue;
    }
  }
}
function _M0MPB6Hasher13combine__bool(self, value) {
  _M0MPB6Hasher13combine__uint(self, value ? 1 : 0);
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      const v = self.charCodeAt(i);
      acc = _M0FPB13consume4__acc(acc, v);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0IPC13int3IntPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher12combine__int(hasher, self);
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0IPC14bool4BoolPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher13combine__bool(hasher, self);
}
function _M0MPC15array5Array4makeGbE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGbE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3popGRPC14json10WriteFrameE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array14rev__in__placeGcE(self) {
  const len = self.len;
  const _bind = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const temp = self.buf[i];
      const _bind$2 = (len - i | 0) - 1 | 0;
      const _bind$3 = self.buf[_bind$2];
      self.buf[i] = _bind$3;
      const _bind$4 = (len - i | 0) - 1 | 0;
      self.buf[_bind$4] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MPC15array5Array14rev__in__placeGRP411yinghuayaya8moonlock8examples9installer6ActionE(self) {
  const len = self.len;
  const _bind = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const temp = self.buf[i];
      const _bind$2 = (len - i | 0) - 1 | 0;
      const _bind$3 = self.buf[_bind$2];
      self.buf[i] = _bind$3;
      const _bind$4 = (len - i | 0) - 1 | 0;
      self.buf[_bind$4] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MPC15array5Array14rev__in__placeGRP411yinghuayaya8moonlock8examples9installer4PageE(self) {
  const len = self.len;
  const _bind = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const temp = self.buf[i];
      const _bind$2 = (len - i | 0) - 1 | 0;
      const _bind$3 = self.buf[_bind$2];
      self.buf[i] = _bind$3;
      const _bind$4 = (len - i | 0) - 1 | 0;
      self.buf[_bind$4] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0IPC13int3IntPC14json6ToJson8to__json(self) {
  const _p = self + 0;
  const _p$2 = undefined;
  return new _M0DTPC14json4Json6Number(_p, _p$2);
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  if (self !== self) {
    const _p = "NaN";
    return new _M0DTPC14json4Json6String(_p);
  } else {
    if (self > $i64_reinterpret_f64(9218868437227405311n)) {
      const _p = "Infinity";
      return new _M0DTPC14json4Json6String(_p);
    } else {
      if (self < $i64_reinterpret_f64(18442240474082181119n)) {
        const _p = "-Infinity";
        return new _M0DTPC14json4Json6String(_p);
      } else {
        const _p = undefined;
        return new _M0DTPC14json4Json6Number(self, _p);
      }
    }
  }
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGsE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = new _M0DTPC14json4Json6String(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP211yinghuayaya8moonlock8PositionE(self) {
  const _p = _M0MPC15array5Array20unsafe__make__uninitGsE(self.len);
  const _p$2 = self.len;
  const _p$3 = self.buf;
  let _tmp = 0;
  while (true) {
    const _p$4 = _tmp;
    if (_p$4 < _p$2) {
      const _p$5 = _p$3[_p$4];
      const _p$6 = _M0IP211yinghuayaya8moonlock8PositionPC14json6ToJson8to__json(_p$5);
      _p.buf[_p$4] = _p$6;
      _tmp = _p$4 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC14json4Json5Array(_p);
}
function _M0FPC14json20need__escape__scalar(str, escape_slash, start, end) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _p = str.charCodeAt(i);
      if (_p === 34 || (_p === 92 || (_p < 32 || escape_slash && _p === 47))) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0FPC14json12need__escape(str, escape_slash) {
  return _M0FPC14json20need__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      const _p = "\\\"";
      buf.val = `${buf.val}${_p}`;
      return;
    }
    case 92: {
      const _p$2 = "\\\\";
      buf.val = `${buf.val}${_p$2}`;
      return;
    }
    case 47: {
      const _p$3 = "\\/";
      buf.val = `${buf.val}${_p$3}`;
      return;
    }
    case 10: {
      const _p$4 = "\\n";
      buf.val = `${buf.val}${_p$4}`;
      return;
    }
    case 13: {
      const _p$5 = "\\r";
      buf.val = `${buf.val}${_p$5}`;
      return;
    }
    case 8: {
      const _p$6 = "\\b";
      buf.val = `${buf.val}${_p$6}`;
      return;
    }
    case 9: {
      const _p$7 = "\\t";
      buf.val = `${buf.val}${_p$7}`;
      return;
    }
    case 12: {
      const _p$8 = "\\f";
      buf.val = `${buf.val}${_p$8}`;
      return;
    }
    default: {
      const _p$9 = "\\u00";
      buf.val = `${buf.val}${_p$9}`;
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  if (!_M0FPC14json12need__escape(str, escape_slash)) {
    buf.val = `${buf.val}${str}`;
    return undefined;
  }
  const _bind = str.length;
  let _tmp = 0;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const run_start = _tmp$2;
    if (i < _bind) {
      const code = str.charCodeAt(i);
      if (code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47))) {
        _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, i));
        _M0FPC14json13write__escape(buf, code);
        _tmp = i + 1 | 0;
        _tmp$2 = i + 1 | 0;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      _M0IPB13StringBuilderPB6Logger11write__view(buf, _M0MPC16string6String19exact__view_2einner(str, run_start, undefined));
      return;
    }
  }
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind = cache.len - 1 | 0;
        const _last = cache.buf[_bind];
        _M0MPC15array5Array4pushGUicEE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGUicEE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  const _p = cache.buf[level];
  buf.val = `${buf.val}${_p}`;
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp = self;
  _L: while (true) {
    const x = _tmp;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind = stack.len - 1 | 0;
        const _x = stack.buf[_bind];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$2 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp = undefined;
            continue;
          } else {
            const _Some = _bind$2;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$3 = _func(_k, _v);
              if (_bind$3 === undefined) {
                _tmp = undefined;
                continue;
              } else {
                const _Some$3 = _bind$3;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            const _p = "\":";
            buf.val = `${buf.val}${_p}`;
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_members.size === 0) {
            const _p = "{}";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGUicEE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGsRPC14json4JsonE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_arr.len === 0) {
            const _p = "[]";
            buf.val = `${buf.val}${_p}`;
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGUicEE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!(_n >= _M0FPB18double__min__value && _n <= _M0FPB18double__max__value)) {
              _tmp = _M0MPC14json4Json4JsonGdE(_n);
              continue _L;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            buf.val = `${buf.val}${_r}`;
          }
          break;
        }
        case 1: {
          const _p = "true";
          buf.val = `${buf.val}${_p}`;
          break;
        }
        case 2: {
          const _p$2 = "false";
          buf.val = `${buf.val}${_p$2}`;
          break;
        }
        default: {
          const _p$3 = "null";
          buf.val = `${buf.val}${_p$3}`;
        }
      }
      _tmp = undefined;
      continue;
    }
  }
  return buf.val;
}
function _M0MP311yinghuayaya8moonlock12reachability6Report7verdictGRP211yinghuayaya8moonlock8PositioncE(self) {
  const _bind = self.solution;
  const _bind$2 = self.counterexample;
  return _bind === undefined ? 2 : _bind$2 === undefined ? 0 : 1;
}
function _M0FP311yinghuayaya8moonlock12reachability5traceGRP211yinghuayaya8moonlock8PositioncE(states, parents, target) {
  if (target < 0) {
    return undefined;
  }
  if (target < 0 || target >= states.len) {
    $panic();
  }
  const frames = new _M0TPB5ArrayGRP211yinghuayaya8moonlock8PositionE([states.buf[target]], 1);
  const actions = new _M0TPB5ArrayGcE([], 0);
  let id = target;
  while (true) {
    if (id !== 0) {
      const _bind = id - 1 | 0;
      if (_bind < 0 || _bind >= parents.len) {
        $panic();
      }
      const _bind$2 = parents.buf[_bind];
      const _parent = _bind$2._0;
      const _action = _bind$2._1;
      _M0MPC15array5Array4pushGcE(actions, _action);
      if (_parent < 0 || _parent >= states.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUicEE(frames, states.buf[_parent]);
      id = _parent;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array14rev__in__placeGRP411yinghuayaya8moonlock8examples9installer4PageE(frames);
  _M0MPC15array5Array14rev__in__placeGcE(actions);
  return new _M0TP311yinghuayaya8moonlock12reachability5TraceGRP211yinghuayaya8moonlock8PositioncE(frames, actions);
}
function _M0FP311yinghuayaya8moonlock12reachability5traceGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionE(states, parents, target) {
  if (target < 0) {
    return undefined;
  }
  if (target < 0 || target >= states.len) {
    $panic();
  }
  const frames = new _M0TPB5ArrayGRP411yinghuayaya8moonlock8examples9installer4PageE([states.buf[target]], 1);
  const actions = new _M0TPB5ArrayGRP411yinghuayaya8moonlock8examples9installer6ActionE([], 0);
  let id = target;
  while (true) {
    if (id !== 0) {
      const _bind = id - 1 | 0;
      if (_bind < 0 || _bind >= parents.len) {
        $panic();
      }
      const _bind$2 = parents.buf[_bind];
      const _parent = _bind$2._0;
      const _action = _bind$2._1;
      _M0MPC15array5Array4pushGRP411yinghuayaya8moonlock8examples9installer6ActionE(actions, _action);
      if (_parent < 0 || _parent >= states.len) {
        $panic();
      }
      _M0MPC15array5Array4pushGUicEE(frames, states.buf[_parent]);
      id = _parent;
      continue;
    } else {
      break;
    }
  }
  _M0MPC15array5Array14rev__in__placeGRP411yinghuayaya8moonlock8examples9installer4PageE(frames);
  _M0MPC15array5Array14rev__in__placeGRP411yinghuayaya8moonlock8examples9installer6ActionE(actions);
  return new _M0TP311yinghuayaya8moonlock12reachability5TraceGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionE(frames, actions);
}
function _M0FP311yinghuayaya8moonlock12reachability21inspect__iter_2einnerGRP211yinghuayaya8moonlock8PositioncE(initial, successors, is_goal, max_states, max_transitions) {
  if (max_states < 1 || max_transitions < 0) {
    return new _M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP211yinghuayaya8moonlock8PositioncERP311yinghuayaya8moonlock12reachability5LimitE3Err(_M0DTP311yinghuayaya8moonlock12reachability5Limit13InvalidLimits__);
  }
  const states = new _M0TPB5ArrayGRP211yinghuayaya8moonlock8PositionE([initial], 1);
  const _bind = [];
  const ids = _M0MPB3Map3MapGRP211yinghuayaya8moonlock8PositioniE(new _M0TPB9ArrayViewGURP211yinghuayaya8moonlock8PositioniEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGRP211yinghuayaya8moonlock8PositioniE(ids, initial, 0);
  const parents = new _M0TPB5ArrayGUicEE([], 0);
  const predecessors = new _M0TPB5ArrayGRPB5ArrayGiEE([new _M0TPB5ArrayGiE([], 0)], 1);
  const goals = new _M0TPB5ArrayGiE([], 0);
  let edges = 0;
  let head = 0;
  while (true) {
    if (head < states.len) {
      const _bind$2 = head;
      if (_bind$2 < 0 || _bind$2 >= states.len) {
        $panic();
      }
      const state = states.buf[_bind$2];
      if (is_goal(state)) {
        _M0MPC15array5Array4pushGiE(goals, head);
      } else {
        const _it = successors(state);
        while (true) {
          const _bind$3 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it);
          if (_bind$3 === undefined) {
            break;
          } else {
            const _Some = _bind$3;
            const _x = _Some;
            const _action = _x._0;
            const _next = _x._1;
            if (edges >= max_transitions) {
              return new _M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP211yinghuayaya8moonlock8PositioncERP311yinghuayaya8moonlock12reachability5LimitE3Err(new _M0DTP311yinghuayaya8moonlock12reachability5Limit15TransitionLimit(max_transitions));
            }
            edges = edges + 1 | 0;
            const _bind$4 = _M0MPB3Map3getGRP211yinghuayaya8moonlock8PositioniE(ids, _next);
            let dest;
            if (_bind$4 === undefined) {
              const index = states.len;
              if (index >= max_states) {
                return new _M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP211yinghuayaya8moonlock8PositioncERP311yinghuayaya8moonlock12reachability5LimitE3Err(new _M0DTP311yinghuayaya8moonlock12reachability5Limit10StateLimit(max_states));
              }
              _M0MPB3Map3setGRP211yinghuayaya8moonlock8PositioniE(ids, _next, index);
              _M0MPC15array5Array4pushGUicEE(states, _next);
              _M0MPC15array5Array4pushGUicEE(parents, { _0: head, _1: _action });
              _M0MPC15array5Array4pushGUicEE(predecessors, new _M0TPB5ArrayGiE([], 0));
              dest = index;
            } else {
              const _Some$2 = _bind$4;
              dest = _Some$2;
            }
            if (dest < 0 || dest >= predecessors.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGiE(predecessors.buf[dest], head);
            continue;
          }
        }
      }
      head = head + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let first_goal;
  if (goals.len === 0) {
    first_goal = -1;
  } else {
    if (0 >= goals.len) {
      $panic();
    }
    first_goal = goals.buf[0];
  }
  const can_finish = _M0MPC15array5Array4makeGbE(states.len, false);
  const _bind$2 = goals.len;
  const _bind$3 = goals.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const goal = _bind$3[_];
      if (goal < 0 || goal >= can_finish.len) {
        $panic();
      }
      can_finish.buf[goal] = true;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  head = 0;
  while (true) {
    if (head < goals.len) {
      const _bind$4 = head;
      if (_bind$4 < 0 || _bind$4 >= goals.len) {
        $panic();
      }
      const _bind$5 = goals.buf[_bind$4];
      if (_bind$5 < 0 || _bind$5 >= predecessors.len) {
        $panic();
      }
      const _bind$6 = predecessors.buf[_bind$5];
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$7) {
          const parent = _bind$8[_];
          if (parent < 0 || parent >= can_finish.len) {
            $panic();
          }
          if (!can_finish.buf[parent]) {
            if (parent < 0 || parent >= can_finish.len) {
              $panic();
            }
            can_finish.buf[parent] = true;
            _M0MPC15array5Array4pushGiE(goals, parent);
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      head = head + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let first_trap = -1;
  let trapped_count = 0;
  const _bind$4 = can_finish.len;
  const _bind$5 = can_finish.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$4) {
      const reachable = _bind$5[i];
      if (!reachable) {
        if (first_trap === -1) {
          first_trap = i;
        }
        trapped_count = trapped_count + 1 | 0;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP211yinghuayaya8moonlock8PositioncERP311yinghuayaya8moonlock12reachability5LimitE2Ok(new _M0TP311yinghuayaya8moonlock12reachability6ReportGRP211yinghuayaya8moonlock8PositioncE(states.len, edges, trapped_count, _M0FP311yinghuayaya8moonlock12reachability5traceGRP211yinghuayaya8moonlock8PositioncE(states, parents, first_goal), _M0FP311yinghuayaya8moonlock12reachability5traceGRP211yinghuayaya8moonlock8PositioncE(states, parents, first_trap)));
}
function _M0FP311yinghuayaya8moonlock12reachability21inspect__iter_2einnerGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionE(initial, successors, is_goal, max_states, max_transitions) {
  if (max_states < 1 || max_transitions < 0) {
    return new _M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionERP311yinghuayaya8moonlock12reachability5LimitE3Err(_M0DTP311yinghuayaya8moonlock12reachability5Limit13InvalidLimits__);
  }
  const states = new _M0TPB5ArrayGRP411yinghuayaya8moonlock8examples9installer4PageE([initial], 1);
  const _bind = [];
  const ids = _M0MPB3Map3MapGRP411yinghuayaya8moonlock8examples9installer4PageiE(new _M0TPB9ArrayViewGURP411yinghuayaya8moonlock8examples9installer4PageiEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGRP411yinghuayaya8moonlock8examples9installer4PageiE(ids, initial, 0);
  const parents = new _M0TPB5ArrayGUiRP411yinghuayaya8moonlock8examples9installer6ActionEE([], 0);
  const predecessors = new _M0TPB5ArrayGRPB5ArrayGiEE([new _M0TPB5ArrayGiE([], 0)], 1);
  const goals = new _M0TPB5ArrayGiE([], 0);
  let edges = 0;
  let head = 0;
  while (true) {
    if (head < states.len) {
      const _bind$2 = head;
      if (_bind$2 < 0 || _bind$2 >= states.len) {
        $panic();
      }
      const state = states.buf[_bind$2];
      if (is_goal(state)) {
        _M0MPC15array5Array4pushGiE(goals, head);
      } else {
        const _it = successors(state);
        while (true) {
          const _bind$3 = _M0MPB4Iter4nextGUsRPC14json4JsonEE(_it);
          if (_bind$3 === undefined) {
            break;
          } else {
            const _Some = _bind$3;
            const _x = _Some;
            const _action = _x._0;
            const _next = _x._1;
            if (edges >= max_transitions) {
              return new _M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionERP311yinghuayaya8moonlock12reachability5LimitE3Err(new _M0DTP311yinghuayaya8moonlock12reachability5Limit15TransitionLimit(max_transitions));
            }
            edges = edges + 1 | 0;
            const _bind$4 = _M0MPB3Map3getGRP411yinghuayaya8moonlock8examples9installer4PageiE(ids, _next);
            let dest;
            if (_bind$4 === undefined) {
              const index = states.len;
              if (index >= max_states) {
                return new _M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionERP311yinghuayaya8moonlock12reachability5LimitE3Err(new _M0DTP311yinghuayaya8moonlock12reachability5Limit10StateLimit(max_states));
              }
              _M0MPB3Map3setGRP411yinghuayaya8moonlock8examples9installer4PageiE(ids, _next, index);
              _M0MPC15array5Array4pushGUicEE(states, _next);
              _M0MPC15array5Array4pushGUicEE(parents, { _0: head, _1: _action });
              _M0MPC15array5Array4pushGUicEE(predecessors, new _M0TPB5ArrayGiE([], 0));
              dest = index;
            } else {
              const _Some$2 = _bind$4;
              dest = _Some$2;
            }
            if (dest < 0 || dest >= predecessors.len) {
              $panic();
            }
            _M0MPC15array5Array4pushGiE(predecessors.buf[dest], head);
            continue;
          }
        }
      }
      head = head + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let first_goal;
  if (goals.len === 0) {
    first_goal = -1;
  } else {
    if (0 >= goals.len) {
      $panic();
    }
    first_goal = goals.buf[0];
  }
  const can_finish = _M0MPC15array5Array4makeGbE(states.len, false);
  const _bind$2 = goals.len;
  const _bind$3 = goals.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const goal = _bind$3[_];
      if (goal < 0 || goal >= can_finish.len) {
        $panic();
      }
      can_finish.buf[goal] = true;
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  head = 0;
  while (true) {
    if (head < goals.len) {
      const _bind$4 = head;
      if (_bind$4 < 0 || _bind$4 >= goals.len) {
        $panic();
      }
      const _bind$5 = goals.buf[_bind$4];
      if (_bind$5 < 0 || _bind$5 >= predecessors.len) {
        $panic();
      }
      const _bind$6 = predecessors.buf[_bind$5];
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$2 = 0;
      while (true) {
        const _ = _tmp$2;
        if (_ < _bind$7) {
          const parent = _bind$8[_];
          if (parent < 0 || parent >= can_finish.len) {
            $panic();
          }
          if (!can_finish.buf[parent]) {
            if (parent < 0 || parent >= can_finish.len) {
              $panic();
            }
            can_finish.buf[parent] = true;
            _M0MPC15array5Array4pushGiE(goals, parent);
          }
          _tmp$2 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      head = head + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let first_trap = -1;
  let trapped_count = 0;
  const _bind$4 = can_finish.len;
  const _bind$5 = can_finish.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$4) {
      const reachable = _bind$5[i];
      if (!reachable) {
        if (first_trap === -1) {
          first_trap = i;
        }
        trapped_count = trapped_count + 1 | 0;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPB6ResultGRP311yinghuayaya8moonlock12reachability6ReportGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionERP311yinghuayaya8moonlock12reachability5LimitE2Ok(new _M0TP311yinghuayaya8moonlock12reachability6ReportGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionE(states.len, edges, trapped_count, _M0FP311yinghuayaya8moonlock12reachability5traceGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionE(states, parents, first_goal), _M0FP311yinghuayaya8moonlock12reachability5traceGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionE(states, parents, first_trap)));
}
function _M0FP311yinghuayaya8moonlock12reachability15inspect_2einnerGRP211yinghuayaya8moonlock8PositioncE(initial, successors, is_goal, max_states, max_transitions) {
  return _M0FP311yinghuayaya8moonlock12reachability21inspect__iter_2einnerGRP211yinghuayaya8moonlock8PositioncE(initial, (s) => _M0MPC15array5Array4iterGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE(successors(s)), is_goal, max_states, max_transitions);
}
function _M0FP311yinghuayaya8moonlock12reachability15inspect_2einnerGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionE(initial, successors, is_goal, max_states, max_transitions) {
  return _M0FP311yinghuayaya8moonlock12reachability21inspect__iter_2einnerGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionE(initial, (s) => _M0MPC15array5Array4iterGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE(successors(s)), is_goal, max_states, max_transitions);
}
function _M0IP211yinghuayaya8moonlock8PositionPB4Hash13hash__combine(_x_64, _x_65) {
  _M0IPC13int3IntPB4Hash13hash__combine(_x_64.cell, _x_65);
  _M0IPC13int3IntPB4Hash13hash__combine(_x_64.keys, _x_65);
  _M0IPC13int3IntPB4Hash13hash__combine(_x_64.used, _x_65);
}
function _M0IP211yinghuayaya8moonlock8PositionPC14json6ToJson8to__json(_x_61) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "cell", _M0IPC13int3IntPC14json6ToJson8to__json(_x_61.cell));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "keys", _M0IPC13int3IntPC14json6ToJson8to__json(_x_61.keys));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "used", _M0IPC13int3IntPC14json6ToJson8to__json(_x_61.used));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP211yinghuayaya8moonlock5RoutePC14json6ToJson8to__json(_x_58) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_58.moves;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "moves", new _M0DTPC14json4Json6String(_p));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "frames", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP211yinghuayaya8moonlock8PositionE(_x_58.frames));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0IP211yinghuayaya8moonlock6ReportPC14json6ToJson8to__json(_x_55) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  const _p = _x_55.status;
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "status", new _M0DTPC14json4Json6String(_p));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "states", _M0IPC13int3IntPC14json6ToJson8to__json(_x_55.states));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "trapped", _M0IPC13int3IntPC14json6ToJson8to__json(_x_55.trapped));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "witness", _M0IP211yinghuayaya8moonlock5RoutePC14json6ToJson8to__json(_x_55.witness));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "solution", _M0IP211yinghuayaya8moonlock5RoutePC14json6ToJson8to__json(_x_55.solution));
  return new _M0DTPC14json4Json6Object($36$map);
}
function _M0FP211yinghuayaya8moonlock7message(status, detail) {
  const _bind = [{ _0: "status", _1: new _M0DTPC14json4Json6String(status) }, { _0: "message", _1: new _M0DTPC14json4Json6String(detail) }];
  const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 2), undefined);
  const value = new _M0DTPC14json4Json6Object(_p);
  return _M0MPC14json4Json17stringify_2einner(value, false, 0, undefined);
}
function _M0FP211yinghuayaya8moonlock7advance(board, p, direction) {
  const _bind = board.cells;
  const _bind$2 = p.cell;
  if (_bind$2 < 0 || _bind$2 >= _bind.len) {
    $panic();
  }
  if (_bind.buf[_bind$2] === 69) {
    return undefined;
  }
  const x = p.cell % board.width | 0;
  const y = p.cell / board.width | 0;
  let cell;
  _L: {
    _L$2: {
      switch (direction) {
        case 85: {
          if (y > 0) {
            cell = p.cell - board.width | 0;
          } else {
            break _L$2;
          }
          break;
        }
        case 82: {
          if ((x + 1 | 0) < board.width) {
            cell = p.cell + 1 | 0;
          } else {
            break _L$2;
          }
          break;
        }
        case 68: {
          if ((y + 1 | 0) < board.height) {
            cell = p.cell + board.width | 0;
          } else {
            break _L$2;
          }
          break;
        }
        case 76: {
          if (x > 0) {
            cell = p.cell - 1 | 0;
          } else {
            break _L$2;
          }
          break;
        }
        default: {
          break _L$2;
        }
      }
      break _L;
    }
    return undefined;
  }
  const _bind$3 = board.cells;
  if (cell < 0 || cell >= _bind$3.len) {
    $panic();
  }
  const tile = _bind$3.buf[cell];
  if (tile === 35) {
    return undefined;
  }
  const _bind$4 = board.bits;
  if (cell < 0 || cell >= _bind$4.len) {
    $panic();
  }
  const bit = _bind$4.buf[cell];
  if (bit === 0 || (p.used & bit) !== 0) {
    return new _M0TP211yinghuayaya8moonlock8Position(cell, p.keys, p.used);
  }
  let keys;
  _L$2: {
    _L$3: {
      switch (tile) {
        case 75: {
          keys = p.keys + 1 | 0;
          break;
        }
        case 68: {
          break _L$3;
        }
        case 67: {
          break _L$3;
        }
        case 66: {
          break _L$3;
        }
        default: {
          keys = p.keys;
        }
      }
      break _L$2;
    }
    if (p.keys === 0) {
      return undefined;
    }
    keys = tile === 66 ? p.keys : p.keys - 1 | 0;
  }
  return new _M0TP211yinghuayaya8moonlock8Position(cell, keys, p.used | bit);
}
function _M0FP211yinghuayaya8moonlock7initial(board) {
  return new _M0TP211yinghuayaya8moonlock8Position(board.start, 0, 0);
}
function _M0FP211yinghuayaya8moonlock12level__route(path) {
  if (path === undefined) {
    return new _M0TP211yinghuayaya8moonlock5Route("", new _M0TPB5ArrayGRP211yinghuayaya8moonlock8PositionE([], 0));
  } else {
    const _Some = path;
    const _t = _Some;
    const _bind = _t.actions;
    return new _M0TP211yinghuayaya8moonlock5Route(_M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_bind.buf, 0, _bind.len)), _t.states);
  }
}
function _M0FP211yinghuayaya8moonlock5solve(board, budget) {
  const result = _M0FP311yinghuayaya8moonlock12reachability15inspect_2einnerGRP211yinghuayaya8moonlock8PositioncE(_M0FP211yinghuayaya8moonlock7initial(board), (p) => {
    const moves = new _M0TPB5ArrayGUcRP211yinghuayaya8moonlock8PositionEE([], 0);
    let _bind_buf = [85, 82, 68, 76];
    let _bind_len = 4;
    const _bind = _bind_len;
    const _bind$2 = _bind_buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const dir = _bind$2[_];
        const _bind$3 = _M0FP211yinghuayaya8moonlock7advance(board, p, dir);
        if (_bind$3 === undefined) {
        } else {
          const _Some = _bind$3;
          const _next = _Some;
          _M0MPC15array5Array4pushGUicEE(moves, { _0: dir, _1: _next });
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return moves;
  }, (p) => {
    const _bind = board.cells;
    const _bind$2 = p.cell;
    if (_bind$2 < 0 || _bind$2 >= _bind.len) {
      $panic();
    }
    return _bind.buf[_bind$2] === 69;
  }, budget, 160000);
  if (result.$tag === 0) {
    return new _M0DTP211yinghuayaya8moonlock10Inspection11SearchLimit(budget);
  } else {
    const _Ok = result;
    const _r = _Ok._0;
    const _bind = _M0MP311yinghuayaya8moonlock12reachability6Report7verdictGRP211yinghuayaya8moonlock8PositioncE(_r);
    let status;
    switch (_bind) {
      case 0: {
        status = "safe";
        break;
      }
      case 1: {
        status = "risk";
        break;
      }
      default: {
        status = "impossible";
      }
    }
    return new _M0DTP211yinghuayaya8moonlock10Inspection8Complete(new _M0TP211yinghuayaya8moonlock6Report(status, _r.state_count, _r.trapped_count, _M0FP211yinghuayaya8moonlock12level__route(_r.counterexample), _M0FP211yinghuayaya8moonlock12level__route(_r.solution)));
  }
}
function _M0FP211yinghuayaya8moonlock11read__board(source) {
  if (source.length <= 2048) {
    const lines = _M0MPB4Iter9to__arrayGsE(_M0MPB4Iter3mapGRPC16string10StringViewsE(_M0MPC16string10StringView5split(_M0MPC16string6String4trim(source, undefined), _M0FP211yinghuayaya8moonlock11read__boardN6recordS1698), (line) => _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView9trim__end(line, undefined))));
    if (lines.len > 0 && lines.len <= 16) {
      if (0 >= lines.len) {
        $panic();
      }
      const width = lines.buf[0].length;
      if (width > 0 && width <= 16) {
        const cells = new _M0TPB5ArrayGcE([], 0);
        const bits = new _M0TPB5ArrayGiE([], 0);
        let start = -1;
        let exits = 0;
        let items = 0;
        const _bind = lines.len;
        const _bind$2 = lines.buf;
        let _tmp = 0;
        while (true) {
          const row = _tmp;
          if (row < _bind) {
            const line = _bind$2[row];
            if (line.length === width) {
              const _bind$3 = line.length;
              let _tmp$2 = 0;
              while (true) {
                const _string_index = _tmp$2;
                if (_string_index < _bind$3) {
                  let _decoded_next_string_index;
                  let _decoded_char;
                  _L: {
                    const _bind$4 = line.charCodeAt(_string_index);
                    if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
                      const _bind$5 = line.charCodeAt(_string_index + 1 | 0);
                      if (_bind$5 >= 56320 && _bind$5 <= 57343) {
                        const _tmp$3 = _string_index + 2 | 0;
                        const _p = (((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0;
                        _decoded_next_string_index = _tmp$3;
                        _decoded_char = _p;
                        break _L;
                      } else {
                        const _tmp$3 = _string_index + 1 | 0;
                        const _p = _bind$4;
                        _decoded_next_string_index = _tmp$3;
                        _decoded_char = _p;
                        break _L;
                      }
                    } else {
                      const _tmp$3 = _string_index + 1 | 0;
                      const _p = _bind$4;
                      _decoded_next_string_index = _tmp$3;
                      _decoded_char = _p;
                      break _L;
                    }
                  }
                  let bit = 0;
                  _L$2: {
                    _L$3: {
                      switch (_decoded_char) {
                        case 83: {
                          if (start === -1) {
                            start = cells.len;
                          } else {
                            return new _M0DTPC16result6ResultGRP211yinghuayaya8moonlock5BoardRP211yinghuayaya8moonlock10LevelErrorE3Err(new _M0DTPC15error5Error45yinghuayaya_2fmoonlock_2eLevelError_2eInvalid("地图只能有一个起点 S。"));
                          }
                          break;
                        }
                        case 69: {
                          exits = exits + 1 | 0;
                          break;
                        }
                        case 75: {
                          break _L$3;
                        }
                        case 68: {
                          break _L$3;
                        }
                        case 67: {
                          break _L$3;
                        }
                        case 66: {
                          break _L$3;
                        }
                        case 35: {
                          break;
                        }
                        case 46: {
                          break;
                        }
                        default: {
                          const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
                          const _p = "第 ";
                          _string_builder.val = `${_string_builder.val}${_p}`;
                          _M0MPB13StringBuilder13write__objectGiE(_string_builder, row + 1 | 0);
                          const _p$2 = " 行有未知符号：";
                          _string_builder.val = `${_string_builder.val}${_p$2}`;
                          _M0MPB13StringBuilder13write__objectGcE(_string_builder, _decoded_char);
                          const _p$3 = "。";
                          _string_builder.val = `${_string_builder.val}${_p$3}`;
                          return new _M0DTPC16result6ResultGRP211yinghuayaya8moonlock5BoardRP211yinghuayaya8moonlock10LevelErrorE3Err(new _M0DTPC15error5Error45yinghuayaya_2fmoonlock_2eLevelError_2eInvalid(_string_builder.val));
                        }
                      }
                      break _L$2;
                    }
                    if (items < 16) {
                      bit = 1 << items;
                      items = items + 1 | 0;
                    } else {
                      return new _M0DTPC16result6ResultGRP211yinghuayaya8moonlock5BoardRP211yinghuayaya8moonlock10LevelErrorE3Err(new _M0DTPC15error5Error45yinghuayaya_2fmoonlock_2eLevelError_2eInvalid("钥匙、门和宝箱合计最多 16 个。"));
                    }
                  }
                  _M0MPC15array5Array4pushGcE(cells, _decoded_char);
                  _M0MPC15array5Array4pushGiE(bits, bit);
                  _tmp$2 = _decoded_next_string_index;
                  continue;
                } else {
                  break;
                }
              }
            } else {
              const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
              const _p = "第 ";
              _string_builder.val = `${_string_builder.val}${_p}`;
              _M0MPB13StringBuilder13write__objectGiE(_string_builder, row + 1 | 0);
              const _p$2 = " 行的宽度与第一行不同。";
              _string_builder.val = `${_string_builder.val}${_p$2}`;
              return new _M0DTPC16result6ResultGRP211yinghuayaya8moonlock5BoardRP211yinghuayaya8moonlock10LevelErrorE3Err(new _M0DTPC15error5Error45yinghuayaya_2fmoonlock_2eLevelError_2eInvalid(_string_builder.val));
            }
            _tmp = row + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        if (start >= 0 && exits > 0) {
          return new _M0DTPC16result6ResultGRP211yinghuayaya8moonlock5BoardRP211yinghuayaya8moonlock10LevelErrorE2Ok(new _M0TP211yinghuayaya8moonlock5Board(width, lines.len, cells, bits, start));
        } else {
          return new _M0DTPC16result6ResultGRP211yinghuayaya8moonlock5BoardRP211yinghuayaya8moonlock10LevelErrorE3Err(new _M0DTPC15error5Error45yinghuayaya_2fmoonlock_2eLevelError_2eInvalid("地图需要一个起点 S 和至少一个出口 E。"));
        }
      } else {
        return new _M0DTPC16result6ResultGRP211yinghuayaya8moonlock5BoardRP211yinghuayaya8moonlock10LevelErrorE3Err(new _M0DTPC15error5Error45yinghuayaya_2fmoonlock_2eLevelError_2eInvalid("地图宽度必须在 1 至 16 格之间。"));
      }
    } else {
      return new _M0DTPC16result6ResultGRP211yinghuayaya8moonlock5BoardRP211yinghuayaya8moonlock10LevelErrorE3Err(new _M0DTPC15error5Error45yinghuayaya_2fmoonlock_2eLevelError_2eInvalid("地图高度必须在 1 至 16 格之间。"));
    }
  } else {
    return new _M0DTPC16result6ResultGRP211yinghuayaya8moonlock5BoardRP211yinghuayaya8moonlock10LevelErrorE3Err(new _M0DTPC15error5Error45yinghuayaya_2fmoonlock_2eLevelError_2eInvalid("地图文本过长，最多 16 行 × 16 列。"));
  }
}
function _M0FP211yinghuayaya8moonlock14inspect__level(source) {
  let board;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP211yinghuayaya8moonlock11read__board(source);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        board = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _Invalid = _try_err;
    const _detail = _Invalid._0;
    return new _M0DTP211yinghuayaya8moonlock10Inspection12InvalidLevel(_detail);
  }
  return _M0FP211yinghuayaya8moonlock5solve(board, 40000);
}
function _M0FP211yinghuayaya8moonlock4walk(source, moves) {
  let board;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FP211yinghuayaya8moonlock11read__board(source);
      if (_bind.$tag === 1) {
        const _ok = _bind;
        board = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    const _Invalid = _try_err;
    const _detail = _Invalid._0;
    return _M0FP211yinghuayaya8moonlock7message("invalid", _detail);
  }
  let p = _M0FP211yinghuayaya8moonlock7initial(board);
  const frames = new _M0TPB5ArrayGRP211yinghuayaya8moonlock8PositionE([p], 1);
  const _bind = moves.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L$2: {
        const _bind$2 = moves.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = moves.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L$2;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L$2;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L$2;
        }
      }
      const _bind$2 = _M0FP211yinghuayaya8moonlock7advance(board, p, _decoded_char);
      if (_bind$2 === undefined) {
        const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
        const _p = "第 ";
        _string_builder.val = `${_string_builder.val}${_p}`;
        _M0MPB13StringBuilder13write__objectGiE(_string_builder, frames.len);
        const _p$2 = " 步无法移动。";
        _string_builder.val = `${_string_builder.val}${_p$2}`;
        return _M0FP211yinghuayaya8moonlock7message("blocked", _string_builder.val);
      } else {
        const _Some = _bind$2;
        const _next = _Some;
        p = _next;
        _M0MPC15array5Array4pushGUicEE(frames, p);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  const path = new _M0TP211yinghuayaya8moonlock5Route(moves, frames);
  return _M0MPC14json4Json17stringify_2einner(_M0IP211yinghuayaya8moonlock5RoutePC14json6ToJson8to__json(path), false, 0, undefined);
}
function _M0FP211yinghuayaya8moonlock7analyze(source) {
  const _bind = _M0FP211yinghuayaya8moonlock14inspect__level(source);
  switch (_bind.$tag) {
    case 0: {
      const _Complete = _bind;
      const _report = _Complete._0;
      return _M0MPC14json4Json17stringify_2einner(_M0IP211yinghuayaya8moonlock6ReportPC14json6ToJson8to__json(_report), false, 0, undefined);
    }
    case 1: {
      const _InvalidLevel = _bind;
      const _detail = _InvalidLevel._0;
      return _M0FP211yinghuayaya8moonlock7message("invalid", _detail);
    }
    default: {
      const _SearchLimit = _bind;
      const _budget = _SearchLimit._0;
      const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
      const _p = "状态超过 ";
      _string_builder.val = `${_string_builder.val}${_p}`;
      _M0MPB13StringBuilder13write__objectGiE(_string_builder, _budget);
      const _p$2 = " 个，无法完成证明。请减少物件或缩小地图。";
      _string_builder.val = `${_string_builder.val}${_p$2}`;
      return _M0FP211yinghuayaya8moonlock7message("limit", _string_builder.val);
    }
  }
}
function _M0IP411yinghuayaya8moonlock8examples9installer4PagePB2Eq5equal(_x_60, _x_61) {
  switch (_x_60.$tag) {
    case 0: {
      const _Choose = _x_60;
      const _$42$x0_62 = _Choose._0;
      if (_x_61.$tag === 0) {
        const _Choose$2 = _x_61;
        const _$42$y0_63 = _Choose$2._0;
        return _$42$x0_62 === _$42$y0_63;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_61.$tag === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      const _Quick = _x_60;
      const _$42$x0_64 = _Quick._0;
      if (_x_61.$tag === 2) {
        const _Quick$2 = _x_61;
        const _$42$y0_65 = _Quick$2._0;
        return _$42$x0_64 === _$42$y0_65;
      } else {
        return false;
      }
    }
    case 3: {
      const _Review = _x_60;
      const _$42$x0_66 = _Review._0;
      if (_x_61.$tag === 3) {
        const _Review$2 = _x_61;
        const _$42$y0_67 = _Review$2._0;
        return _$42$x0_66 === _$42$y0_67;
      } else {
        return false;
      }
    }
    case 4: {
      const _Help = _x_60;
      const _$42$x0_68 = _Help._0;
      if (_x_61.$tag === 4) {
        const _Help$2 = _x_61;
        const _$42$y0_69 = _Help$2._0;
        return _$42$x0_68 === _$42$y0_69;
      } else {
        return false;
      }
    }
    default: {
      if (_x_61.$tag === 5) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP411yinghuayaya8moonlock8examples9installer4PagePB4Hash13hash__combine(_x_48, _x_49) {
  switch (_x_48.$tag) {
    case 0: {
      const _Choose = _x_48;
      const _$42$arg_50 = _Choose._0;
      _M0MPB6Hasher12combine__int(_x_49, 0);
      _M0IPC14bool4BoolPB4Hash13hash__combine(_$42$arg_50, _x_49);
      return;
    }
    case 1: {
      _M0MPB6Hasher12combine__int(_x_49, 1);
      return;
    }
    case 2: {
      const _Quick = _x_48;
      const _$42$arg_51 = _Quick._0;
      _M0MPB6Hasher12combine__int(_x_49, 2);
      _M0IPC14bool4BoolPB4Hash13hash__combine(_$42$arg_51, _x_49);
      return;
    }
    case 3: {
      const _Review = _x_48;
      const _$42$arg_52 = _Review._0;
      _M0MPB6Hasher12combine__int(_x_49, 3);
      _M0IPC14bool4BoolPB4Hash13hash__combine(_$42$arg_52, _x_49);
      return;
    }
    case 4: {
      const _Help = _x_48;
      const _$42$arg_53 = _Help._0;
      _M0MPB6Hasher12combine__int(_x_49, 4);
      _M0IPC14bool4BoolPB4Hash13hash__combine(_$42$arg_53, _x_49);
      return;
    }
    default: {
      _M0MPB6Hasher12combine__int(_x_49, 5);
      return;
    }
  }
}
function _M0FP411yinghuayaya8moonlock8examples9installer8is__goal(page) {
  if (page.$tag === 5) {
    return true;
  } else {
    return false;
  }
}
function _M0FP411yinghuayaya8moonlock8examples9installer10successors(page, repaired) {
  switch (page.$tag) {
    case 0: {
      const _Choose = page;
      const _custom_path_required = _Choose._0;
      return new _M0TPB5ArrayGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE([{ _0: 0, _1: _M0DTP411yinghuayaya8moonlock8examples9installer4Page6Custom__ }, { _0: 1, _1: new _M0DTP411yinghuayaya8moonlock8examples9installer4Page5Quick(_custom_path_required && !repaired) }], 2);
    }
    case 1: {
      return new _M0TPB5ArrayGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE([_M0FP411yinghuayaya8moonlock8examples9installer10successorsN5tupleS1793, _M0FP411yinghuayaya8moonlock8examples9installer10successorsN5tupleS1795], 2);
    }
    case 2: {
      const _Quick = page;
      const _custom_path_required$2 = _Quick._0;
      return new _M0TPB5ArrayGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE([{ _0: 4, _1: new _M0DTP411yinghuayaya8moonlock8examples9installer4Page6Review(!_custom_path_required$2) }, _M0FP411yinghuayaya8moonlock8examples9installer10successorsN5tupleS1797], 2);
    }
    case 3: {
      const _Review = page;
      const _ready = _Review._0;
      const actions = new _M0TPB5ArrayGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE([{ _0: 6, _1: new _M0DTP411yinghuayaya8moonlock8examples9installer4Page4Help(_ready) }], 1);
      if (_ready) {
        _M0MPC15array5Array4pushGUicEE(actions, { _0: 5, _1: _M0DTP411yinghuayaya8moonlock8examples9installer4Page9Installed__ });
      }
      return actions;
    }
    case 4: {
      const _Help = page;
      const _ready$2 = _Help._0;
      return new _M0TPB5ArrayGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE([{ _0: 7, _1: new _M0DTP411yinghuayaya8moonlock8examples9installer4Page6Review(_ready$2) }], 1);
    }
    default: {
      return new _M0TPB5ArrayGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE([], 0);
    }
  }
}
function _M0MP411yinghuayaya8moonlock8examples9installer6Action6button(self) {
  switch (self) {
    case 0: {
      return _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1809;
    }
    case 1: {
      return _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1810;
    }
    case 2: {
      return _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1811;
    }
    case 3: {
      return _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1812;
    }
    case 4: {
      return _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1813;
    }
    case 5: {
      return _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1814;
    }
    case 6: {
      return _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1815;
    }
    default: {
      return _M0MP411yinghuayaya8moonlock8examples9installer6Action6buttonN5tupleS1816;
    }
  }
}
function _M0MP411yinghuayaya8moonlock8examples9installer4Page7display(self) {
  switch (self.$tag) {
    case 0: {
      return _M0MP411yinghuayaya8moonlock8examples9installer4Page7displayN5tupleS1818;
    }
    case 1: {
      return _M0MP411yinghuayaya8moonlock8examples9installer4Page7displayN5tupleS1819;
    }
    case 2: {
      return _M0MP411yinghuayaya8moonlock8examples9installer4Page7displayN5tupleS1820;
    }
    case 3: {
      const _Review = self;
      const _x = _Review._0;
      if (_x === true) {
        return _M0MP411yinghuayaya8moonlock8examples9installer4Page7displayN5tupleS1821;
      } else {
        return _M0MP411yinghuayaya8moonlock8examples9installer4Page7displayN5tupleS1822;
      }
    }
    case 4: {
      return _M0MP411yinghuayaya8moonlock8examples9installer4Page7displayN5tupleS1823;
    }
    default: {
      return _M0MP411yinghuayaya8moonlock8examples9installer4Page7displayN5tupleS1824;
    }
  }
}
function _M0FP411yinghuayaya8moonlock8examples9installer10path__json(trace) {
  if (trace === undefined) {
    return _M0DTPC14json4Json4Null__;
  } else {
    const _Some = trace;
    const _path = _Some;
    const _p = _path.actions;
    const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGcE(_p.len);
    const _p$3 = _p.len;
    const _p$4 = _p.buf;
    let _tmp = 0;
    while (true) {
      const _p$5 = _tmp;
      if (_p$5 < _p$3) {
        const _p$6 = _p$4[_p$5];
        const _p$7 = _M0MP411yinghuayaya8moonlock8examples9installer6Action6button(_p$6)._0;
        _p$2.buf[_p$5] = _p$7;
        _tmp = _p$5 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const codes = _p$2;
    const _p$5 = _path.actions;
    const _p$6 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p$5.len);
    const _p$7 = _p$5.len;
    const _p$8 = _p$5.buf;
    let _tmp$2 = 0;
    while (true) {
      const _p$9 = _tmp$2;
      if (_p$9 < _p$7) {
        const _p$10 = _p$8[_p$9];
        const _p$11 = _M0MP411yinghuayaya8moonlock8examples9installer6Action6button(_p$10)._1;
        _p$6.buf[_p$9] = _p$11;
        _tmp$2 = _p$9 + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const labels = _p$6;
    const _p$9 = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(codes.buf, 0, codes.len));
    const _bind = [{ _0: "codes", _1: new _M0DTPC14json4Json6String(_p$9) }, { _0: "labels", _1: _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(labels) }];
    const _p$10 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 2), undefined);
    return new _M0DTPC14json4Json6Object(_p$10);
  }
}
function _M0FP411yinghuayaya8moonlock8examples9installer8diagnose(repaired) {
  const analysis = _M0FP311yinghuayaya8moonlock12reachability15inspect_2einnerGRP411yinghuayaya8moonlock8examples9installer4PageRP411yinghuayaya8moonlock8examples9installer6ActionE(_M0FP411yinghuayaya8moonlock8examples9installer7initialN6constrS1790, (p) => _M0FP411yinghuayaya8moonlock8examples9installer10successors(p, repaired), _M0FP411yinghuayaya8moonlock8examples9installer8is__goal, 40000, 160000);
  if (analysis.$tag === 1) {
    const _Ok = analysis;
    const _r = _Ok._0;
    const _bind = [{ _0: "states", _1: _M0IPC13int3IntPC14json6ToJson8to__json(_r.state_count) }, { _0: "trapped", _1: _M0IPC13int3IntPC14json6ToJson8to__json(_r.trapped_count) }, { _0: "counterexample", _1: _M0FP411yinghuayaya8moonlock8examples9installer10path__json(_r.counterexample) }, { _0: "solution", _1: _M0FP411yinghuayaya8moonlock8examples9installer10path__json(_r.solution) }];
    const _p = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 4), undefined);
    const data = new _M0DTPC14json4Json6Object(_p);
    return _M0MPC14json4Json17stringify_2einner(data, false, 0, undefined);
  } else {
    return "null";
  }
}
function _M0FP411yinghuayaya8moonlock8examples9installer6replay(repaired, moves) {
  let page = _M0FP411yinghuayaya8moonlock8examples9installer7initialN6constrS1790;
  const labels = new _M0TPB5ArrayGsE([], 0);
  const _bind = moves.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = moves.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = moves.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            const _tmp$2 = _string_index + 2 | 0;
            const _p = (((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          } else {
            const _tmp$2 = _string_index + 1 | 0;
            const _p = _bind$2;
            _decoded_next_string_index = _tmp$2;
            _decoded_char = _p;
            break _L;
          }
        } else {
          const _tmp$2 = _string_index + 1 | 0;
          const _p = _bind$2;
          _decoded_next_string_index = _tmp$2;
          _decoded_char = _p;
          break _L;
        }
      }
      const options = _M0FP411yinghuayaya8moonlock8examples9installer10successors(page, repaired);
      const _bind$2 = _M0MPB4Iter11find__firstGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE(_M0MPC15array5Array4iterGURP411yinghuayaya8moonlock8examples9installer6ActionRP411yinghuayaya8moonlock8examples9installer4PageEE(options), (pair) => _M0MP411yinghuayaya8moonlock8examples9installer6Action6button(pair._0)._0 === _decoded_char);
      if (_bind$2 === undefined) {
        return "null";
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        const _action = _x._0;
        const _next = _x._1;
        page = _next;
        _M0MPC15array5Array4pushGUicEE(labels, _M0MP411yinghuayaya8moonlock8examples9installer6Action6button(_action)._1);
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = _M0MP411yinghuayaya8moonlock8examples9installer4Page7display(page);
  const _title = _bind$2._0;
  const _description = _bind$2._1;
  const _p = _M0FP411yinghuayaya8moonlock8examples9installer10successors(page, repaired);
  const _p$2 = _M0MPC15array5Array20unsafe__make__uninitGsE(_p.len);
  const _p$3 = _p.len;
  const _p$4 = _p.buf;
  let _tmp$2 = 0;
  while (true) {
    const _p$5 = _tmp$2;
    if (_p$5 < _p$3) {
      const _p$6 = _p$4[_p$5];
      const _p$7 = _M0MP411yinghuayaya8moonlock8examples9installer6Action6button(_p$6._0);
      const _p$8 = _p$7._0;
      const _p$9 = _p$7._1;
      const _p$10 = [_p$8];
      const _p$11 = _M0MPC16string6String11from__array(new _M0TPB9ArrayViewGcE(_p$10, 0, 1));
      const _p$12 = [{ _0: "code", _1: new _M0DTPC14json4Json6String(_p$11) }, { _0: "label", _1: new _M0DTPC14json4Json6String(_p$9) }];
      const _p$13 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_p$12, 0, 2), undefined);
      const _p$14 = new _M0DTPC14json4Json6Object(_p$13);
      _p$2.buf[_p$5] = _p$14;
      _tmp$2 = _p$5 + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const options = _p$2;
  const _bind$3 = [{ _0: "page", _1: new _M0DTPC14json4Json6String(_title) }, { _0: "description", _1: new _M0DTPC14json4Json6String(_description) }, { _0: "history", _1: _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(labels) }, { _0: "choices", _1: new _M0DTPC14json4Json5Array(options) }];
  const _p$5 = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$3, 0, 4), undefined);
  const data = new _M0DTPC14json4Json6Object(_p$5);
  return _M0MPC14json4Json17stringify_2einner(data, false, 0, undefined);
}
function _M0FP311yinghuayaya8moonlock6bridge7analyze(source) {
  return _M0FP211yinghuayaya8moonlock7analyze(source);
}
function _M0FP311yinghuayaya8moonlock6bridge4walk(source, moves) {
  return _M0FP211yinghuayaya8moonlock4walk(source, moves);
}
function _M0FP311yinghuayaya8moonlock6bridge18inspect__installer(repaired) {
  return _M0FP411yinghuayaya8moonlock8examples9installer8diagnose(repaired);
}
function _M0FP311yinghuayaya8moonlock6bridge17replay__installer(repaired, moves) {
  return _M0FP411yinghuayaya8moonlock8examples9installer6replay(repaired, moves);
}
export { _M0FP311yinghuayaya8moonlock6bridge7analyze as analyze, _M0FP311yinghuayaya8moonlock6bridge4walk as walk, _M0FP311yinghuayaya8moonlock6bridge18inspect__installer as inspectInstaller, _M0FP311yinghuayaya8moonlock6bridge17replay__installer as replayInstaller }
