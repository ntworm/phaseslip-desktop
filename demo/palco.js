"use strict";
(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __esm = (fn, res, err) => function __init() {
    if (err) throw err[0];
    try {
      return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
    } catch (e) {
      throw err = [e], e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // vendor/phaseslip-motor/phaseslip.mjs
  var phaseslip_exports = {};
  __export(phaseslip_exports, {
    default: () => phaseslip_default
  });
  async function criarMotor(moduleArg = {}) {
    var Module = moduleArg;
    var _scriptName = "";
    if (true) {
      try {
        new URL(".", _scriptName).href;
      } catch {
      }
      0;
    }
    console.log.bind(console);
    var err = console.error.bind(console);
    var ABORT = false;
    class EmscriptenEH {
    }
    class CppException extends EmscriptenEH {
      constructor(excPtr) {
        super();
        this.excPtr = excPtr;
      }
    }
    function binaryDecode(bin) {
      for (var c, i = 0, l = bin.length, o = new Uint8Array(l); i < l; ++i) {
        c = bin.charCodeAt(i);
        o[i] = ~c >> 8 & c;
      }
      return o;
    }
    function getMemoryBuffer() {
      return wasmMemory.buffer;
    }
    function updateMemoryViews() {
      if (HEAP8?.buffer?.resizable) return;
      var b = getMemoryBuffer();
      HEAP8 = new Int8Array(b);
      HEAP16 = new Int16Array(b);
      HEAPU8 = new Uint8Array(b);
      HEAPU16 = new Uint16Array(b);
      HEAP32 = new Int32Array(b);
      HEAPU32 = new Uint32Array(b);
      HEAPF32 = new Float32Array(b);
      HEAPF64 = new Float64Array(b);
      HEAP64 = new BigInt64Array(b);
      HEAPU64 = new BigUint64Array(b);
    }
    function preRun() {
      var preRun2 = Module["preRun"];
      if (preRun2) {
        if (typeof preRun2 === "function") preRun2 = [preRun2];
        onPreRuns.push(...preRun2);
      }
      callRuntimeCallbacks(onPreRuns);
    }
    function initRuntime() {
      0;
      wasmExports["__wasm_call_ctors"]();
    }
    function postRun() {
      var postRun2 = Module["postRun"];
      if (postRun2) {
        if (typeof postRun2 === "function") postRun2 = [postRun2];
        onPostRuns.push(...postRun2);
      }
      callRuntimeCallbacks(onPostRuns);
    }
    function abort(what) {
      Module["onAbort"]?.(what);
      what = `Aborted(${what})`;
      err(what);
      ABORT = true;
      what += ". Build with -sASSERTIONS for more info.";
      throw new WebAssembly.RuntimeError(what);
    }
    var wasmBinaryFile;
    function findWasmBinary() {
      return binaryDecode('\0asm\0\0\0\x82O`\x7F\0`\x7F\x7F`\x7F\x7F\0`\x7F\x7F\x7F`\x7F\x7F\x7F\x7F\0`\x7F\x7F\x7F\0`\x7F\x7F\x7F\x7F`\x7F\x7F\x7F\x7F\x7F\0`\0\0`\x7F\x7F\x7F\x7F\x7F\x7F\0`\x7F\x7F\x7F|\x7F\0`\x7F\x7F\x7F|\0`||`\x7F\x7F|\0`\x7F\x7F\x7F|\x7F\x7F\0`\0\x7F`\x7F\x7F\x7F\x7F\x7F`\x7F\x7F\x7F\x7F|\x7F\0`\x07\x7F\x7F\x7F\x7F\x7F\x7F\x7F\0`\x7F\x7F\x7F|`\x7F\x7F\x7F\x7F\x7F\x7F`\x7F\x7F\x7F\x7F\x7F|\0`\x7F\x7F\x7F\x7F|`\x07\x7F\x7F\x7F\x7F|\x7F\x7F\0`\x7F\x7F\x7F|\x7F`\x7F\x7F|`\x7F|`\x7F||`\x7F\x7F\x7F\x7F|\0`\x07\x7F\x7F\x7F\x7F\x7F\x7F|\0`\x7F\x7F\x7F\x7F\x7F|`\x7F\x7F\x7F\x7F\x7F\x7F\x7F`\x07\x7F\x7F\x7F\x7F\x7F|\x7F\0`\b\x7F\x7F\x7F\x7F\x7F\x7F\x7F\x7F\0`\x7F|\x7F\x7F`\b\x7F\x7F\x7F\x7F\x7F\x7F||\0`\x7F\x7F\x7F||`|||`~\x7F`|\x7F|`\x7F\x7F|\x7F\0`\b\x7F\x7F\x7F\x7F\x7F\x7F\x7F|\0`\x7F\x7F\x7F\x7F|\x7F`\x7F\x7F|\x7F\x7F`\x7F\x7F||`\x7F\x7F\x7F\x7F||`	\x7F\x7F\x7F\x7F\x7F\x7F\x7F||\0`\b\x7F\x7F\x7F\x7F|\x7F\x7F|\0`	\x7F\x7F\x7F\x7F|\x7F\x7F\x7F\x7F\0`\x07\x7F\x7F\x7F||||\0`\x07\x7F\x7F|\x7F\x7F\x7F\x7F\0`\x7F\x7F\x7F\x7F\x7F\x7F|`\r\x7F\x7F\x7F\x7F\x7F\x7F\x7F\x7F\x7F\x7F\x7F\x7F\x7F\0`\n\x7F\x7F\x7F\x7F\x7F\x7F\x7F\x7F\x7F\x7F\0`\b\x7F\x7F\x7F\x7F\x7F|\x7F\x7F\0`\b\x7F\x7F\x7F\x7F\x7F\x7F|\x7F\0`\x7F\x7F\x7F~~\0`\x7F|\x7F\0`\x7F~\x7F`\x7F~\x7F\x7F`\x7F\x7F||\0`\x07\x7F\x7F\x7F|\x7F\x7F|\0`\x7F\x7F||||\0`\b\x7F\x7F\x7F|\x7F\x7F\x7F\x7F\0`\x7F\x7F|\x7F\x7F\0`\x7F|\x7F`\x7F|\x7F\x7F\x7F\x7F\0`\x7F\x7F\x7F|\x7F\x7F`\x7F\x7F\x7F\x7F|\x7F\x7F`\x07\x7F\x7F\x7F\x7F|\x7F\x7F\x7F`\x07\x7F\x7F\x7F\x7F\x7F|\x7F\x7F`\x7F\x7F|\x7F`|\x7F\x7F`||\x7F|`|\x7F`|\0`|~`~\x7F\x7F`\x07\x7F|\x7F\x7F\x7F\x7F\x7F\x7F\x87Lenv	invoke_ii\0env\binvoke_v\0\0env\vinvoke_viii\0env\vinvoke_vidi\0(env\finvoke_viiii\0\x07env\x1B__cxa_find_matching_catch_2\0env__resumeException\0\0env\vinvoke_viid\0\venv	invoke_vi\0env\ninvoke_dii\0env__cxa_begin_catch\0env\ninvoke_iii\0env\v__cxa_throw\0env\ninvoke_vii\0env\x1B__cxa_find_matching_catch_3\0env\rinvoke_viiidi\0env__cxa_end_catch\0\benv\vinvoke_iiii\0env\rinvoke_viiiii\0	env\finvoke_viiid\0envinvoke_viiiiii\0env\finvoke_iiiii\0env\rinvoke_viiiid\0envinvoke_viiiiid\0env\vinvoke_diii\0env\finvoke_diiii\0envinvoke_viiiiiid\0)env\finvoke_iiiid\0*env\vinvoke_iidi\0+envinvoke_viiidii\0env\ninvoke_did\0,env\finvoke_diiid\0-env\rinvoke_iiiiii\0envinvoke_viiiiiidd\0.envinvoke_viiidiid\0/envinvoke_viiiidi\0 envinvoke_viiidiiii\x000envinvoke_viidddd\x001env\rinvoke_viidii\0envinvoke_vidiiii\x002env_embind_register_function\0!env_emval_new_array\0env\binvoke_i\0env_emval_new_object\0env\x1B__cxa_find_matching_catch_4\0env\r_emval_decref\0\0env_emval_new_cstring\0env_emval_set_property\0envllvm_eh_typeid_for\0env_emval_get_property\0env_emval_create_invoker\0env\r_emval_invoke\0env\rinvoke_diiiii\x003env_emval_run_destructors\0\0env\x1B_emval_array_to_memory_view\0env\r_emval_incref\0\0env_embind_register_class\x004env"_embind_register_class_constructor\0	env_embind_register_class_function\x005env\x1B__cxa_find_matching_catch_6\0envemscripten_asm_const_int\0env_emval_get_global\0envinvoke_viiiidii\x006env_emval_is_string\0envinvoke_viiiiidi\x007env_embind_register_void\0env_embind_register_bool\0env_embind_register_integer\0\x07env_embind_register_bigint\x008env_embind_register_float\0env\x1B_embind_register_std_string\0env_embind_register_std_wstring\0env_embind_register_emval\0\0env_embind_register_memory_view\0env	_abort_js\0\benvemscripten_resize_heap\0\xA6\xA4\b\f\r\b9\0\r\0\0""\b:;\v\0\0\0\b\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\b\0\0\0\0\0\0\0\0\0\0\x07\v\0\0\0\0\0\0\0\0\0\x07\0\0\0\0\0\0\0\0\0\0\0\r\r\0\0\0\r\v\0<\0\0\0\0\n\x07\r\0\0\0\x07=\0\n\n\n\0\0\0>\n##\f\x1B\x07\v$\x07$\x1B?@A\n\vB\0\0\v\n\v\n\n\bC\n\0\b\0DE F\v	\rG\0\0\0\0\0\b\b%HI\f\x1B\fJKL\f\f%&&\f\'\f\0\0\x07\0\0\0\0\0\0\0\'M\x07N\0!\0\0\0\0\0\b\b\b\0\0\0\x07	\x07\x07\x07			\0\0\0\0\x07p\xF7\xF7\x07\x80\x80\x80(\x7FA\x80\xF8\v\x7FA\0\v\x7F\0A\x80\b\v\x7F\0A\x85\xE6\v\x7F\0A\x98\xE6\v\x7F\0A\xD4\xE6\v\x07\x9Dmemory\0__wasm_call_ctors\0L__indirect_function_table\0free\0\xF9malloc\0\xF8\r__getTypeName\0\xDE\bsetThrew\0\xFC_emscripten_tempret_set\0\xFD_emscripten_stack_restore\0\xED_emscripten_stack_alloc\0\xEEemscripten_stack_get_current\0\xEF"__cxa_decrement_exception_refcount\0\xC5"__cxa_increment_exception_refcount\0\xC4__cxa_can_catch\0\xE4__cxa_get_exception_ptr\0\xE5__rodata_start\f__rodata_end__start_em_embind__stop_em_embind	\x82\x07\0A\v\xF6[\x91\xACgN\xA5QhTPR{O]be\xE8{{ijklmnop{iqrlmstu{ivwlmxyzi|}lm~\x7F\x80i\x81\x82lm\x83\x84\x85i\x86\x87lm\x88\x89\x8AO\x9AO{i\x9F\x8Di\xA8\xA1\xB4\xA2\x9C\f\xEB\x95\xA9\xAA\x98\xAB\x97\x9D\xAD\xA0i\xB0i\xB1\xB7\xB2\xAF\xBB\xBCO\xDA\xC1\xA8\xC2\xBA\x8B\xB0\xC3\xC4\xA6\xC5\xC6\xC7\xC8\xCA\xCD\xCE\xB5\xB2\xDE\x9E\xD2\x9F\xA3\xB1\xB2\xDC\xDD\xB9\xF5\xE0\xE1\xD0\xD1aU\xD2Z\xD5\x95\xB8\xB4\x9DX\xE2\xE3\xE4\xE5\xE6m\xE7\xE8\xE9\xB0\xFF\xEC\xB3\xF0\xEF\xF0\x82\xFE\xF3\xF4\xF6\xF7\xC1\xF8\xF9\xFA\xFB\xFCm\xFD\xFE\xFF\x80\x81\x82\x83\xFCm\xFD\x84\x85\x86\x87\x88\x89\x8Am\x8B\x8C\x8D\x8E\x8F\x90\x91\x8Am\x92\x93\x94\x97\xF8\x98\x99M\xA4\xA9\xA0\x93\xA2\xA1\xA5\x9D\xAB\xA7O\x92\xAF\xAB\xAC\x93\xE1\xDA\xDB\xB3\xB4fO\x9D\xE4\xB5\xB6\xB7\xB8\xB9\xDC\xD4\xBA\xDE\xBE\xBF\xDF\xC0\xAB\xDD\xEB\xC7\xC9O\xCE\xCF\xD0\xE3\xE8\xE9\xD2\xFE\xE0\xD3\xD5\xD7O\xD8\xD9\xA9\xD6\xC5\xC6\xE6\xE7\xE2\xD2g\xEA\xF1\xF2\x99\xF3\xF6\xAEg\xF9\xFA\x84\xFC\xF1\xFC\x86\x87\xA3-\x88\xD6)+\x89\x89\x8A\x8B\x8B\x89\x8D\x8B\x8B\x89\x89./\x8E1\x8F2356\x91\x92\x90\x8B\x85\x94\x95\x96\x97\x98\x99\x9A\x9B\x9C\x9D\x9E\x9F\xA0\xA1\xA2\xA3\xA4\xA5\xA6\xA7\xA8\xA9\xAA\xAB\xAC\xAD\xAE\xAF\xB0\xFD\xFB\xB2\xB3\x81\x80\xB5\xB6\xB7\xB8\xC4\xC3\xC2\xB1\xB9\xBF\xBA\xBB\xCF\xBC\xBD\xBE\xBF\xC0\xC1\xA4\xD87\xC2\x89\xCC\xCC\x89\x89\xCD=\xCE\xD0\xD1\xD2\xCC\x89\x8A\xD3\xAD\xD4\xD5\xCC\xCC\xD7\xC9\xCF\x8A\x93i\xC3i\xC4\xC5\xC6\xC7\xFCm\xC8\xCA\xCBi\xD6i\xD7\xD8\xD9\xDA\xFCm\xDB\xDC\xDD\xE0\x8Ai\x8F\x8A\x8A\x8A\x8D\xC0\x8A\x99\x9A\xA7\xA8\xA9\xB5\xB6\xBD\xBC\xBE\xBF{i\xBA\xB7\xB8\xB9\xBB\xF7i\xC1\xCE\xCF\xE1\xC6\x8B\xCC\xCD\x8C{ill\xD0i\xD2\xE3\xE0\xD5i\xE2\xDF\xD6i\xE1\xDC\xD8i\xD9i\xE6i\xE7\xEA\xC1\xEC\xEA\xEA\f\x9B\n\xDC\x90\xA4\xC6\b\x7F#\0A@j"\0$\0A\xE0\xE8B\x007\0 \0A:\0\x1B \0A\xEC\0; \0A:\0 \0A:\0\' \0A\0:\0 \0A\xEC\xCA\x99\xA3\x076 \0A:\x003 \0A\xE5\0; \0A\b:\0? \0A\0:\0+ \0A\0:\0< \0B\xE5\xE6\xC5\xAB\xD7\xCC\x9C\xB2\xE1\x0074 \0A\xDF\r/\0\0;( \0A\xE1\r-\0\0:\0*A\xDC\xE8A\xE0\xE86\0A\xA4\xEEA\x006\0A\xE0A\xDC\xE8 \0Aj \0A@kA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@ AG@ \0,\0?A\0H@ \0(< \0(4\xF9\v \0,\x003A\0H@ \0(0 \0((\xF9\v \0,\0\'A\0H@ \0($ \0(\xF9\v \0,\0\x1BA\0H@ \0( \0(\xF9\v \0,\0A\0H@ \0(\f \0(\xF9\v \0A:\0\x1B \0A\xF2\0; \0A:\0 \0A\xBF	(\0\x006 \0A\xC3	-\0\0:\0 \0A:\0\' \0A\0:\0 \0A:\x003 \0A\xE4\0; \0A\xF7\f/\0\0;( \0A\xF9\f-\0\0:\0* \0A\x07:\0? \0A\0:\0+A\xEC\xE8B\x007\0A\xE8\xE8A\xEC\xE86\0 \0A\0:\0;A\xA4\xEEA\x006\0 \0A\xE4(\0\x006\x007 \0A\xE1(\0\x0064A\xE0A\xE8\xE8 \0Aj \0A@kA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0,\0?A\0H@ \0(< \0(4\xF9\v \0,\x003A\0H@ \0(0 \0((\xF9\v \0,\0\'A\0H@ \0($ \0(\xF9\v \0,\0\x1BA\0H@ \0( \0(\xF9\v \0,\0A\0H@ \0(\f \0(\xF9\v \0A@k$\0\f\v!A\xDC\xE8\xAE \0,\0?A\0H@ \0(< \0(4\xF9\v \0,\x003A\0H@ \0(0 \0((\xF9\v \0,\0\'A\0H@ \0($ \0(\xF9\v \0,\0\x1BA\0H@ \0( \0(\xF9\v \0,\0A\0N\r \0(\f \0(\xF9 \0\v!A\xE8\xE8\xAE \0,\0?A\0H@ \0(< \0(4\xF9\v \0,\x003A\0H@ \0(0 \0((\xF9\v \0,\0\'A\0H@ \0($ \0(\xF9\v \0,\0\x1BA\0H@ \0( \0(\xF9\v \0,\0A\0N\r\0 \0(\f \0(\xF9\v \0\vA\xF4\xE8A\xC76\0A\xF8\xE8A\x006\0A\xF2AA\xB0\xC7\0A\xA7\xC8\0A\xA6A\xA7A\0A\0(A\xF4\xE8\xDFA\xAC\xE9A\x9A6\0A\xB0\xE9A\x006\0\x93A\xAC\xE9\xDFA\xA8\xEAA\xB36\0A\xAC\xEAA\x006\0\xE0A\xAC\xEAA\xA4\xEA(\x006\0A\xA4\xEAA\xA8\xEA6\0\vB|D\0\0\0\0\0\0\xA0@! \0D\0\0\0\0\0p\xE7@e|  \0D\0\0\0\0\0\0\xA0@\xA2D\0\0\0\0\0p\xE7@\xA3D\0\0\0\0\0\0\xE0?\xA0\x9C\v\v\x9F\r\x7F| D\0\0\0\0\0\0N@\xA2\xFC"	A\0 	 ("I\x1BE@ \0 6 \0A\x006\0\v  \x9C"D\0\0\0\0\0\0\xF0? D\0\0\0\0\0\0\xF0?d\x1B\xFC"n"\nA 	 n" AM\x1B"\fM@ \0 	6 \0A\x006\0\v \nA\x80\x80\x80\x80I@ \nAt"\r\x91"\x07! \rA\bk"\bAvAjA\x07q"@@ B\x007\0 A\bj! Aj" G\r\0\v\v \bA8O@ \x07 \rj!@ B\x0078 B\x0070 B\x007( B\x007  B\x007 B\x007 B\x007\b B\x007\0 A@k" G\r\0\v\v Aq!\b (\0! !@D\0\0\0\0\0\0\0\0!@ \v"\r l" \vAj"\v lO\r\0A\0! \b@@   Atj*\0\xBB" \xA2\xA0! Aj! Aj" \bG\r\0\v\v AM\r\0@   Atj"*\0\xBB" \xA2\xA0 *\xBB" \xA2\xA0 *\b\xBB" \xA2\xA0 *\f\xBB" \xA2\xA0! Aj" G\r\0\v\v \x07 \rAtj 9\0  j! \n \vK\r\0\v \fAq!D\0\0\0\0\0\0\0\0!A\0!A\0!@ AO@ \fA|q!\vA\0!\b@  \x07 Atj"+\0\xA0 +\b\xA0 +\xA0 +\xA0! Aj! \bAj"\b \vG\r\0\v E\r\v@  \x07 Atj+\0\xA0! Aj! Aj" G\r\0\v\vA!A\0! \n \fAj"O@ !@  \x07 AtjA\bk+\0 \x07 AtjA\bk+\0\xA1\xA0"   c"\x1B!   \x1B! Aj" \fj" \nM\r\0\v  l!\v \0 6\0 \0  k" 	  	I\x1B6 \x07\xF9\vO\0\v\b\0A\xD4\fc\0\v\xBB\x07\x7F \0A\x006\b \0B\x007\0@@@\x7F AmAj"E@ \0A\x006 \0B\x007\f \0A\fj\f\v A\x80\x80\x80\x80O\r At"\x91! \0 6\b \0 6\0 E"\x07E@ A\0 \xFC\v\0\v \0A\x006 \0B\x007\f \0 Au"\b6A\xA4\xEEA\x006\0A \0!A\xA4\xEE(\0!	A\xA4\xEEA\x006\0 	AF\r \0 6 \0 6\f \x07E@ A\0 \xFC\v\0\v \0 \b6 \0A\fj\v!A\xA4\xEEA\x006\0A   \0 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \0S \0\v! \0A\x006 \xF9 \0\v\vO\0\v\xA7\x07\x7F|~#\0A0k"$\0 \0A\x006\b \0B\x007\0A\xB0\x91! \0A\x1B6\b \0 6\0 Am!\x07  \xB7\xA3!\vAr!@@ | \xB7D\0\0\0\0\0\0\b@\xA3"\xEAA\xFFq"D\0\0\0\0\0\0\x90<\xEA"kD\0\0\0\0\0\0\x80@\xEA kO@ D\0\0\0\0\0\0\xF0?\xA0  I\r \xBD!\r@D\0\0\0\0\0\0\x90@\xEA K\r\0D\0\0\0\0\0\0\0\0 \rB\x80\x80\x80\x80\x80\x80\x80xQ\r D\0\0\0\0\0\0\xF0?\xA0D\0\0\0\0\0\0\xF0\x7F\xEA M\r \rB\0Y@A\0\xE8\f\v \rB\x80\x80\x80\x80\x80\x80\xB3\xC8@T\r\0A\0\xE9\f\v A\0 \rB\x86B\x80\x80\x80\x80\x80\x80\x80\x8D\x81\x7FX\x1B!\v  A\xE0\xEF\0+\0"	\xA0"\n 	\xA1\xA1" \xA2"	 	\xA2 A\x88\xF0\0+\0\xA2A\x80\xF0\0+\0\xA0\xA2 	 A\xF8\xEF\0+\0\xA2A\xF0\xEF\0+\0\xA0\xA2 A\xE8\xEF\0+\0\xA2 \n\xBD"\r\xA7AtA\xF0q"+\x90p\xA0\xA0\xA0! )\x98p \rB-\x86|! E@| \rB\x80\x80\x80\x80\b\x83P@ B\x80\x80\x80\x80\x80\x80\x80\b}\xBF"	 \xA2 	\xA0" \xA0\f\v B\x80\x80\x80\x80\x80\x80\x80\xF0?|\xBF"	 \xA2"\n 	\xA0"D\0\0\0\0\0\0\xF0?c|#\0Ak"B\x80\x80\x80\x80\x80\x80\x80\b7\b +\bD\0\0\0\0\0\0\0\xA2\xEBD\0\0\0\0\0\0\0\0 D\0\0\0\0\0\0\xF0?\xA0"\f \n 	 \xA1\xA0 D\0\0\0\0\0\0\xF0? \f\xA1\xA0\xA0\xA0D\0\0\0\0\0\0\xF0\xBF\xA0" D\0\0\0\0\0\0\0\0a\x1B \vD\0\0\0\0\0\0\0\xA2\v\f\v \xBF"	 \xA2 	\xA0\vD\0\0\0\0\0@\x8F@\xA2"9\b  \x07 D\xC0\xD6\xC7\xC3\x9A\xF5\xF1?\xA2 \v\xA3\x9B\xFC"  \x07J\x1B6 A D\xC0\xD6\xC7\xC3\x9A\xF5\xF1?\xA3 \v\xA3\x9B\xFC" AL\x1B6   \bAtj"6 \0(\b!  \x006(  A\bj6$  Aj6  \0\x7F  \bG@  )7\b  )\b7\0 Aj\f\vA\xA4\xEEA\x006\0A A j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\v \0(\0"kAu"\b6 Aj"A\rG\r\0\v A0j$\0\v! \0(\0"@ \0A\x006 \0(\b \xF9\v \0\v\x8C\v\x7F\x07|#\0Ak"$\0 \0B\x007\b \0B\x007\0 (!A\xA4\xEEA\x006\0 B\x007\bA \0  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ ("\b@ \0(\0!\x07 (\0!	@D\0\0\0\0\0\0\0\0!@@@ 	 Atj"(\b" (\f"\nN\r\0 (\f!\v (\0!\f (\f!\r (\0!D\0\0\0\0\0\0\0\0!D\0\0\0\0\0\0\0\0!D\0\0\0\0\0\0\0\0!@   At"j+\0"  \fj+\0"\xA2  \rj+\0"  \vj+\0"\xA2\xA0\xA0!   \xA2  \xA2\xA0\xA0!   \xA2  \xA2\xA0\xA0! Aj" \nG\r\0\vD\0\0\0\0\0\0\0\0!  \xA2"D\0\0\0\0\0\0\0\0dE\r\0D\0\0\0\0\0\0\xF0\xBF!  \x9F\xA3"D\0\0\0\0\0\0\xF0\xBFcE\r\v \x07 Atj 9\0\f\v \x07 AtjD\0\0\0\0\0\0\xF0?  D\0\0\0\0\0\0\xF0?d\x1B"9\0 D\0\0\0\0\0\0\xE0?dE\r\0 \0 \0(\fAj6\f\v Aj" \bG\r\0\v\v Aj$\0\v! \0(\0"@ \0A\x006 \0(\b \xF9\v \0\v<\x7F \0(\f"@ \0A\x006 \0( \xF9\v \0(\0"@ \0A\x006 \0(\b \xF9\v\v\x9A\r\x7F| D\0\0\0\0\0\0N@\xA2\xFC"	A\0 	 ("I\x1BE@ \0 6 \0A\x006\0\v  \x9C"D\0\0\0\0\0\0\xF0? D\0\0\0\0\0\0\xF0?d\x1B\xFC"n"\nA 	 n" AM\x1B"\fM@ \0 	6 \0A\x006\0\v \nA\x80\x80\x80\x80I@ \nAt"\r\x91"\x07! \rA\bk"\bAvAjA\x07q"@@ B\x007\0 A\bj! Aj" G\r\0\v\v \bA8O@ \x07 \rj!@ B\x0078 B\x0070 B\x007( B\x007  B\x007 B\x007 B\x007\b B\x007\0 A@k" G\r\0\v\v Aq!\b (\0! !@D\0\0\0\0\0\0\0\0!@ \v"\r l" \vAj"\v lO\r\0A\0! \b@@   Atj+\0" \xA2\xA0! Aj! Aj" \bG\r\0\v\v AM\r\0@   Atj"+\0" \xA2\xA0 +\b" \xA2\xA0 +" \xA2\xA0 +" \xA2\xA0! Aj" G\r\0\v\v \x07 \rAtj 9\0  j! \n \vK\r\0\v \fAq!D\0\0\0\0\0\0\0\0!A\0!A\0!@ AO@ \fA|q!\vA\0!\b@  \x07 Atj"+\0\xA0 +\b\xA0 +\xA0 +\xA0! Aj! \bAj"\b \vG\r\0\v E\r\v@  \x07 Atj+\0\xA0! Aj! Aj" G\r\0\v\vA!A\0! \n \fAj"O@ !@  \x07 AtjA\bk+\0 \x07 AtjA\bk+\0\xA1\xA0"   c"\x1B!   \x1B! Aj" \fj" \nM\r\0\v  l!\v \0 6\0 \0  k" 	  	I\x1B6 \x07\xF9\vO\0\v\x80\x7F~#\0A0k"$\0A\xD0\x91"A\0A\xD0\xFC\v\0  A\xC0j6\xBC \0 6\0 )\0!	 )\0!\b  9P@@ D\0\0\0\0\0\0\0\0e\r\0 	B \x88"\n \bB \x88"\v \n \vT\x1B\xA7E\r\0  \b7\bA\xA4\xEEA\x006\0  \b7\0A Aj  \x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (!  ("6H E\r\0A\xA4\xEEA\x006\0 \xA5!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6L +P!A\xA4\xEEA\x006\0A\x07 Aj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (X"@ A\x006\\ (` \xF9\v  (6X  (6\\  ( 6` (H!A\xA4\xEEA\x006\0AA\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r  6  6\f  \b7 A\x84!6\0  6( Aj A0jV@ ((" AjF\x7FA E\rA\v!\x07  (\0 \x07j(\0\0\0\vA\xA4\xEEA\x006\0AA\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r  6  6\f  	7 A\xB0$6\0  6( Aj V@ ((" AjF\x7FA E\rA\v!  (\0 j(\0\0\0\v  6$  	7 A\xE0\'6  Aj6( Aj AjV ((" AjF\x7FA E\rA\v!  (\0 j(\0\0\0\v A0j$\0 \0\v! \0(\0! \0A\x006\0 @ W\v \0\v\xFD\x7F#\0Ak"$\0@@ \0 F\r\0 (! \0 \0("F@  F@ (\0(\f!A\xA4\xEEA\x006\0   \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0(" (\0(\0\0 \0A\x006 ("(\0(\f!A\xA4\xEEA\x006\0   \0\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (" (\0(\0\0 A\x006 \0 \x006 (\0(\f!\0A\xA4\xEEA\x006\0 \0  \rA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r  (\0(\0\0  6\f\v (\0(\f!A\xA4\xEEA\x006\0   \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0(" (\0(\0\0 \0 (6  6\f\v  F@ (\0(\f!A\xA4\xEEA\x006\0   \0\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (" (\0(\0\0  \0(6 \0 \x006\f\v \0 6  6\v Aj$\0\vA\0d\0\v\xC0\x7F#\0Ak"$\0@ \0@ \0(\xC0!A\xA4\xEEA\x006\0  \0A\xBCj6\f A\fj hA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0(\xB0"@ \0A\x006\xB4 \0(\xB8 \xF9\v \0(\xA4"@ \0A\x006\xA8 \0(\xAC \xF9\v \0(\x98"@ \0A\x006\x9C \0(\xA0 \xF9\v \0(|"@ \0A\x006\x80 \0(\x84 \xF9\v \0(p"@ \0A\x006t \0(x \xF9\v \0(d"@ \0A\x006h \0(l \xF9\v \0(X"@ \0A\x006\\ \0(` \xF9\v@ \0(@" \0A0jF\x7FA E\rA\v!  (\0 j(\0\0\0\v@ \0((" \0AjF\x7FA E\rA\v!  (\0 j(\0\0\0\v@ \0 \0("F\x7FA E\rA\v!  (\0 j(\0\0\0\v \0\xF9\v Aj$\0\vA\0d\0\v\x80\x7F~#\0A0k"$\0A\xD0\x91"A\0A\xD0\xFC\v\0  A\xC0j6\xBC \0 6\0 )\0!	 )\0!\b  9P@@ D\0\0\0\0\0\0\0\0e\r\0 	B \x88"\n \bB \x88"\v \n \vT\x1B\xA7E\r\0  \b7\bA\xA4\xEEA\x006\0  \b7\0A	 Aj  \x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (!  ("6H E\r\0A\xA4\xEEA\x006\0 \xA5!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6L +P!A\xA4\xEEA\x006\0A\x07 Aj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (X"@ A\x006\\ (` \xF9\v  (6X  (6\\  ( 6` (H!A\xA4\xEEA\x006\0AA\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r  6  6\f  \b7 A\xD0*6\0  6( Aj A0jV@ ((" AjF\x7FA E\rA\v!\x07  (\0 \x07j(\0\0\0\vA\xA4\xEEA\x006\0AA\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r  6  6\f  	7 A\xB4-6\0  6( Aj V@ ((" AjF\x7FA E\rA\v!  (\0 j(\0\0\0\v  6$  	7 A\x9806  Aj6( Aj AjV ((" AjF\x7FA E\rA\v!  (\0 j(\0\0\0\v A0j$\0 \0\v! \0(\0! \0A\x006\0 @ W\v \0\v\x1B\x7F \0(\0! \0A\x006\0 @ W\v\v\x8C	\v\x7F|~#\0A0k"$\0@@ \0(\0"(HE\r\0@@@ (h\r\0 (@"\0E\r A\fj \0 \0(\0(\0 (L!\0A\xA4\xEEA\x006\0A\n Aj A\fj \0A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r (d"\0@ A\x006h (l \0\xF9 A\x006l B\x007d\v  (6d  (6h  ( 6l A\x006  B\x007A\0!\0 (p"@ A\x006t (x \xF9 A\x006x B\x007p (!\0\v  ($6p  ((6t  (,6x A\x006, B\x007$ \0@ A\x006 (  \0\xF9\v (\f"\0@ A\x006 ( \0\xF9\v (\\!\0 B\x007 A\xFC\0j \0 Aj[ (\\"\fE\r\0 (X!\r@@ \r \bAtj"\0(\f"	 \0(\b"\0L\r\0 \0Aj! (| \bAtj"+\0! (p!\n (d!\v 	 \0kAq@   \v \0At"\0j+\0" \xA2 \0 \nj+\0" \xA2\xA0\xA0"9\0 !\0\v  	F\r\0@   \v \0At"j+\0" \xA2  \nj+\0" \xA2\xA0\xA0"9\0   \v A\bj"j+\0" \xA2  \nj+\0" \xA2\xA0\xA0"9\0 \0Aj"\0 	G\r\0\v\v \bAj"\b \fG\r\0\v\v@  \xF3\xA1\x99D\x95\xD6&\xE8\v.>e@ (HA\xFF\xFFK\r\v   \\!\x07\f\v A\xC0j! \xEC! (\xC0"\0E\r@ \0)" U@ \0(\0"\0\r\f\v  R@ \0("\0\r\f\v\v \0 F\r \0AA \x1Bj(\0!\x07\f\v]\0\v@ -\0\x88AF@  )\x90}B\x81}B\xFE_V\r\v  ^E\r\v B\x007@   Aj_\r\0  (\xC8Aj6\xC8  ^E\r   Aj_\r\0   \\!\x07\f\v@@ "\0(\0"E\r\0@ "\0)" U@ \0! \0(\0"\r\f\v  Q\r \0("\r\0\v \0Aj!\vA \x91" 7 )!  \x006\b B\x007\0  7  6\0 (\xBC(\0"\0@  \x006\xBC\v (\xC0 `  (\xC4Aj6\xC4\v AjAr Aj Aq\x1B(\0!\x07\v A0j$\0 \x07\v!\0 (\f"@ A\x006 ( \xF9\v \0\0\v\xA9\x07\x7F|@@ \0(\b" O@ \0(\0!\b@ \0("   K\x1B"	E\r\0 +\0!\n \b! 	"A\x07q"@@  \n9\0 Ak! A\bj! \x07Aj"\x07 G\r\0\v\v 	A\bI\r\0@  \n98  \n90  \n9(  \n9   \n9  \n9  \n9\b  \n9\0 A@k! A\bk"\r\0\v\v  M\r \b Atj"  kAtj! +\0!\n@  \n9\0 A\bj" G\r\0\v \0 AtAu6\v \0(\0"\x07\x7F \0A\x006 \x07\xF9 \0A\x006\b \0B\x007\0A\0 \v! A\x80\x80\x80\x80O\rA\xFF\xFF\xFF\xFF At"   I\x1B A\xFF\xFF\xFF\xFF\0O\x1B"A\x80\x80\x80\x80O\r At\x91! \0 6\b \0 6\0 +\0!\n ! At"A\bk"AvAjA\x07q"\x07@A\0!@  \n9\0 A\bj! Aj" \x07G\r\0\v\v A8I\r\0  j!@  \n98  \n90  \n9(  \n9   \n9  \n9  \n9\b  \n9\0 A@k" G\r\0\v\v \0 6\vO\0\v\x95\x7F#\0A@j"$\0 \0 \0(\xC8Aj6\xC8  9\b  :\0$@ \0("@ A4j  A\bj A$j (\0(\0 (8E@A\0!\0\f\v \0(L!A\xA4\xEEA\x006\0A\n A\bj A4j A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0A\v A$j \0A\xD8\0j \0A\xE4\0j A\bjA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r (0!\0 ($"@ A\x006( (, \xF9\v ("@ A\x006 ( \xF9\v (\b"E\r A\x006\f ( \xF9\f\v!\0\f\v!\0 A\bjS\v (4"@ A\x0068 (< \xF9\v \0\0\v]\0\v (4"@ A\x0068 (< \xF9\v A@k$\0 \0\v\x7FA\xC2"\0A\xF0\xC36\0 \0A\xFC\xC3A\f\f\0\v\x83\x7F|#\0A0k"$\0  \xB99\b A\0:\0\0@@ \0("@ A$j  A\bj  (\0(\0 (("\nE\r \0(L!A\xA4\xEEA\x006\0A\n A\bj A$j A\xA4\xEE(\0!A\xA4\xEEA\x006\0@\x7F@@@@ AG@ \0(\\!A\xA4\xEEA\x006\0 B\x007\0A \0A\x98j  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0 (\f! B\x007\0A \0A\xA4j  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0 (\f! B\x007\0A \0A\xB0j  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0(\\"\v\r (!\f\b\v!\f\v\f\v\f\v \0(X!\f (! (\b!\r@ \f Atj"(\b" (\f"H@ \0(\x98 Atj!\x07 \0(\xB0! \0(\xA4! \0(p! \0(d!@ \x07 \x07+\0 \r At"j"\b+\0" \xA2  j"	+\0" \xA2\xA0\xA09\0  j  j"+\0 \b+\0\xA2  j"+\0 	+\0\xA2\xA09\0  j +\0 	+\0\xA2 +\0 \b+\0\xA2\xA19\0 Aj" G\r\0\v\v \v Aj"G\r\0\v\f\v\v! A\bjS\v ($"@ A\x006( (, \xF9\v \0\v]\0\v \0A:\0\x88 \0 7\x90 @ A\x006 ( \xF9\v (\b"E\r\0 A\x006\f ( \xF9\v ($"@ A\x006( (, \xF9\v A0j$\0 \nA\0G\v\xAE\f\x7F	|~#\0A@j"$\0  \0)\x90"}"\xB9D-DT\xFB!@\xA2 \0(L\xB7\xA3"\xE5! \xF5!@@@@@\x7F@@@@  Q@ \0(\\"E@ B\x007\0A!\x07\f\v\v A\x80\x80\x80\x80O\r At"\x91!\b @ \bA\0 \xFC\v\0\v B\x007\0 Aj!\f\x07\v \x005H!@ \0(\\"E\r\0 A\x80\x80\x80\x80O\r At"\x07\x91!\b \x07E\r\0 \bA\0 \x07\xFC\v\0\v     U\x1B"70   |78  B?\x87"\x85 }"\xA7"\nAt"\vAu!\x07 \nA\x80\x80\x80\x80I!@ A0j j)\0! A\x006, B\x007$@ \nE\r\0@ E@A\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\vA\xA4\xEEA\x006\0A \v\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@  \n6,  6$ \v@ A\0 \v\xFC\v\0\v  \x076(\f\v!\f\b\v! ($"E\r\x07 A\x006( (, \xF9\f\x07\vB\0!@   |7\b \0(("E@A\xA4\xEEA\x006\0AA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v (\0(!A\xA4\xEEA\x006\0   A\bj	!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ($ \xA7Atj 9\0 B|" R\r\0\vA\xA4\xEEA\x006\0A\n A\bj A$jA\x80\xC0\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (! \0(\\"@D\0\0\0\0\0\0\xC0@ \0(L\xB7\xA3! \0(X!A\0!	 (\b!@D\0\0\0\0\0\0\0\0!A   	Atj"(\b"\f\xB7\xA2\x9C\xFC" AL\x1BAk"A\xFF  (\f"\xB7\xA2\x9B\xFC" A\xFFN\x1B"\rAjL@@  At"j+\0" \xA2  j+\0" \xA2\xA0"   c\x1B!  \rJ! Aj! E\r\0\v\v \b 	Atj"   \fk\xB7\xA2 +\0\xA09\0 	Aj"	 G\r\0\v\v @ A\x006 ( \xF9\v (\b"@ A\x006\f ( \xF9\v ($"@ A\x006( (, \xF9\v A\bj"AG\r\0\v \0(\\! B\x007\0 @ Aj!\f\x07\vA!\x07\f\x07\vO\0\v\f\v\0\v\v! ($"E\r\0 A\x006( (, \xF9\v \b@ \b\xF9\v \0\v \0(\x98! \0(|!A\0!\x07A\0!\nA\0!\vA\0!\f@  \fAt"j+\0  j+\0"\xA2"D\0\0\0\0\0\0\0\0a\r \x9F!\x1BD\0\0\0\0\0\0\0\0! \0(X \fAtj"(\b" (\f"	H@@  	H@ A\x80j" 	  	H\x1B" Aj"\r  \rJ\x1B!\r  \xB7\xA2"\xF5! \xE5! \0(\xB0! \0(\xA4!@  \xA2!    At"j+\0\xA2   j+\0\xA2\xA1\xA0!  \xA2  \xA2\xA0!  \xA2 \xA1! Aj" \rG\r\0\v \r!\v  	H\r\0\v\v  \x1B\xA3"\x99D\0\0\0\0\0\0\xE0\xBF\xA0\x99 \b j+\0D\0\0\0\0\0\0 @\xA2 \xA3\x9FD\x95\xD6&\xE8\v.>\xA0e"E! @ !\x07\f\v D\0\0\0\0\0\0\xE0?d@  \vAj"\v6\0\v D\0\0\0\0\0\0\xE0\xBFc@  \nAj"\n6\0\v \fAj"\f G\r\0\v !\x07\f\v \bE\r\v \b\xF9\v A@k$\0 \x07\v\xD8\x7F  \0 F":\0\f@ \r\0@ (\b"-\0\f\r@@ (\b"(\0" F@@ ("E\r\0 -\0\f\r\0 A:\0\f  \0 F:\0\f A:\0\f\f\v@ (\0 F@ !\f\v  ("(\0"6@ E@  6\b  6\0\f\v  6\b (\b"(\0!  6\b  F@  6\0\f\v  6\v  6\0  6\b (\b"(\0!\v A:\0\f A\0:\0\f  ("6\0 @  6\b\v  (\b"6\b@ (\0 F@  6\0\f\v  6\v  6  6\b\v E\r -\0\f\r A:\0\f  \0 F:\0\f A:\0\f\v ! \0 G\r\f\v\v@ (\0" G@ !\f\v  ("6\0 @  6\b (\b!\v  6\b@ (\0 F@  6\0\f\v  6\v  6  6\b (\b!\v A:\0\f A\0:\0\f  ("(\0"6 @  6\b\v  (\b"6\b@ (\0 F@  6\0\f\v  6\v  6\0  6\b\v\v\xC1\b\x7F|#\0A\xE0\0k"$\0 \0A\x006\b \0B\x007\0@ ("@ (\0" Atj!\v A j!\x07@@ -\0\r\0 -\0AqE\r\0A\0!\b@ ("E\r\0 (\0" Atj! +\0 +\b\xA0D\0\0\0\0\0\0\xE0?\xA2!\f@@ \f +\0fE\r\0 \f +\beE\r\0 !\b\f\v A j" G\r\0\v\v \x07A\0:\0 \x07B\x007 \x07B\x007\b \x07B\x007\0 A\0:\0@ A;\x009  )\x007\0  )\b7\b  )7  (\06\0 \0\x7F \bE@ A:\0@  \n 	A\xC8\0lj"6L \0(\b!  \x006X  6T  A\xCC\0j6P\x7F  	G@  A\xC8\0\xFC\n\0\0 A\xC8\0j\f\vA\xA4\xEEA\x006\0A A\xD0\0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (L\v \0(\0"\nkA\xC8\0m\f\v \b+ +\xA1\x99 dE@ \b-\0 -\0F\r\v \x07 \b(\06\0 \x07 \b)7 \x07 \b)\b7\b \x07 \b)\x007\0  \n 	A\xC8\0lj"6L \0(\b!  \x006X  6T  A\xCC\0j6P\x7F  	G@  A\xC8\0\xFC\n\0\0 A\xC8\0j\f\vA\xA4\xEEA\x006\0A A\xD0\0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (L\v \0(\0"\nkA\xC8\0m\v"	6\v A j" \vG\r\0\v\v A\xE0\0j$\0\v! \0(\0"@ \0A\x006 \0(\b \xF9\v \0\v\xC7\b\x7F@ \0(\b"("Aj"A\xE4\xF1\xB8I@ \0(!\x07A\xE3\xF1\xB8 (\b"At"   K\x1B A\xF1\xB8\x9CO\x1B"\x7F A\xE4\xF1\xB8O\r A\xC8\0l\x91A\0\v!  A\xC8\0l"j"\b \x07A\xC8\0\xFC\n\0\0 (\0! @   \xFC\n\0\0\v  6\b  6  6\0 @ \xF9\v \0(\0 \bA\xC8\0j6\0\vO\0\vf\0\vQ\x7FA\b\xC2!A\xA4\xEEA\x006\0A  \0\v!A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG@ A\xFC\xE4A\f\0\v!\0 \xC3 \0\0\v\v\0 \0\n\xCA\0\v\0 \0 \x9B"A\xF0\xE46\0 \v\x7FA\xC2"\0A\xBC\xE36\0 \0A\xE0\xE3A\f\0\v\xD0\x07\x7F@ \0(\b"("Aj"A\x80\x80\x80\x80I@ \0(!A\xFF\xFF\xFF\xFF\0 (\b"At"   K\x1B A\xFF\xFF\xFF?O\x1B"\x7F A\x80\x80\x80\x80O\r At\x91A\0\v!  At"\x07j" )\b7\b  )\x007\0 (\0! \x07@   \x07\xFC\n\0\0\v  6\b  6  6\0 @ \xF9\v \0(\0 Aj6\0\vO\0\vf\0\v\'\x7F @@ \0 (\0h (! \xF9 "\r\0\v\v\v\x07\0 \0\xF9\v\'\x7FA\x91"A\x84!6\0  \0)7  \0)\f7\f \v\0 A\x84!6\0  \0)7  \0)\f7\f\v\0\v\0 \0 \0(\0(\0\0\v\xD6\x7F (! (\f! (!\x07 \0A\x006\b \0B\x007\0@@ E\r\0 A\x80\x80\x80\x80O\r At"\x91! \0 6\b \0 6\0A\0! @ A\0 \xFC\v\0\v \0 Au6 Aq! \x07 Atj!\0 AO@ A\xFC\xFF\xFF\xFFq!A\0!@  Atj \0 Atj*\0\xBB9\0  Ar"Atj \0 Atj*\0\xBB9\0  Ar"Atj \0 Atj*\0\xBB9\0  Ar"Atj \0 Atj*\0\xBB9\0 Aj! Aj" G\r\0\v E\r\vA\0!@  Atj \0 Atj*\0\xBB9\0 Aj! Aj" G\r\0\v\v\vO\0\v\0 \0AjA\0 (A\xB4#F\x1B\v\0A\xAC#\v\'\x7FA\x91"A\xB0$6\0  \0)7  \0)\f7\f \v\0 A\xB0$6\0  \0)7  \0)\f7\f\v\xC0\b~\x7F\x07|#\0Ak"\r$\0 -\0\0! +\0! \r )"7\b (! (\f! \r 7\0B\0!#\0Ak"$\0 \0"\fA\x006\b \0B\x007\0@  j \x9B\xFCA\0 D\0\0\0\0\0\0\0\0d\x1Bj" \r"\0("  I\x1B" M\r\0 \0(\0!A\xA4\xEEA\x006\0 B\x007\bA \f  A\bjA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0@ \0AG@  Atj!\0  k  k" A\x7FF\x1B\xAD!D\0\0\0\0\0\0\xF0\xBFD\0\0\0\0\0\0\xF0? \x1B!  \xF3\xA1\x99D\x95\xD6&\xE8\v.>e\r E\r B}!\x07 B|\xBA! \f(\0!\fA\0!@@  \xB8\xA0"D\0\0\0\0\0\0\xC0e\r\0  f\r\0D\0\0\0\0\0\0\0\0!B \x9C\xFC" BW\x1BB}" B|" \x07  \x07S\x1B"W@@ \0 "\xA7Atj*\0\xBB! B|! |D\0\0\0\0\0\0\xF0?  \xB9\xA1"\x99"D\xEA-\x81\x99\x97q=c\r\0D\0\0\0\0\0\0\0\0 D\0\0\0\0\0\0@f\r\0 D-DT\xFB!	@\xA2"\xF5 \xA3 D\0\0\0\0\0\0\xD0?\xA2"\xF5 \xA3\xA2\v \xA2\xA0!  S\r\0\v\v \f Atj  \xA29\0\v Aj" G\r\0\v\f\v!\0 \f(\0"@ \fA\x006 \f(\b \xF9\v \0\0\v \xEC! E\r\0 \f(\0! AG@ \xAD"B\x83!	 B\xFE\xFF\xFF\xFF\x83!\nB\0!@   |"\bV@  \xA7Atj  \0 \b\xA7Atj*\0\xBB\xA29\0\v  B\x84"\b |"\vV@  \b\xA7Atj  \0 \v\xA7Atj*\0\xBB\xA29\0\v B|! \x07B|"\x07 \nR\r\0\v 	P\r\v  |" Z\r\0  \xA7Atj  \0 \xA7Atj*\0\xBB\xA29\0\v Aj$\0 \rAj$\0\v\0 \0AjA\0 (A\xE4&F\x1B\v\0A\xDC&\v\'\x7FA\x91"A\xE0\'6\0  \0)7  \0(\f6\f \v\0 A\xE0\'6\0  \0)7  \0(\f6\f\v;~|@ )\0"B\0S\r\0  \x005\f|" \x005\bY\r\0 \0( \xA7Atj*\0\xBB!\v \v\0 \0AjA\0 (A\xD4)F\x1B\v\0A\xCC)\v\0 \0\v\'\x7FA\x91"A\xD0*6\0  \0)7  \0)\f7\f \v\0 A\xD0*6\0  \0)7  \0)\f7\f\v\xBD\x7F (! (\f! (! \0A\x006\b \0B\x007\0@@ E\r\0 A\x80\x80\x80\x80O\r At"\x91! \0 6\b \0 6\0A\0! @ A\0 \xFC\v\0\v \0 Au6 Aq!\x07  Atj!\0 AO@ A\xFC\xFF\xFF\xFFq!A\0!@  At"j \0 j+\x009\0  A\br"j \0 j+\x009\0  Ar"j \0 j+\x009\0  Ar"j \0 j+\x009\0 Aj! Aj" G\r\0\v \x07E\r\vA\0!@  At"j \0 j+\x009\0 Aj! Aj" \x07G\r\0\v\v\vO\0\v\0 \0AjA\0 (A\xB8,F\x1B\v\0A\xB0,\v\'\x7FA\x91"A\xB4-6\0  \0)7  \0)\f7\f \v\0 A\xB4-6\0  \0)7  \0)\f7\f\v\xB8\b~\x7F|#\0Ak"\r$\0 -\0\0! +\0! \r )"7\b (! (\f! \r 7\0#\0Ak"$\0 \0A\x006\b \0B\x007\0@ "\f  \fj \x9B\xFCA\0 D\0\0\0\0\0\0\0\0d\x1Bj" \r"("  I\x1B"O\r\0 (\0!A\xA4\xEEA\x006\0 B\x007\bA \0  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  \fAtj!  \fk  \fk"\f \fA\x7FF\x1B\xAD!D\0\0\0\0\0\0\xF0\xBFD\0\0\0\0\0\0\xF0? \x1B!  \xF3\xA1\x99D\x95\xD6&\xE8\v.>e\r E\r B}!\x07 B|\xBA! \0(\0!\0A\0!\f@@  \f\xB8\xA0"D\0\0\0\0\0\0\xC0e\r\0  f\r\0D\0\0\0\0\0\0\0\0!B \x9C\xFC" BW\x1BB}" B|" \x07  \x07S\x1B"W@@  "\xA7Atj+\0! B|!  |D\0\0\0\0\0\0\xF0?  \xB9\xA1"\x99"D\xEA-\x81\x99\x97q=c\r\0D\0\0\0\0\0\0\0\0 D\0\0\0\0\0\0@f\r\0 D-DT\xFB!	@\xA2"\xF5 \xA3 D\0\0\0\0\0\0\xD0?\xA2"\xF5 \xA3\xA2\v\xA2\xA0!  S\r\0\v\v \0 \fAtj  \xA29\0\v \fAj"\f G\r\0\v\f\v! \0(\0"\f@ \0A\x006 \0(\b \f\xF9\v \0\v \xEC! E\r\0 \0(\0!\f AG@ \xAD"B\x83!	 B\xFE\xFF\xFF\xFF\x83!\nB\0!@   |"\bV@ \f \xA7Atj   \b\xA7Atj+\0\xA29\0\v  B\x84"\b |"\vV@ \f \b\xA7Atj   \v\xA7Atj+\0\xA29\0\v B|! \x07B|"\x07 \nR\r\0\v 	P\r\v  |" Z\r\0 \f \xA7Atj   \xA7Atj+\0\xA29\0\v Aj$\0 \rAj$\0\v\0 \0AjA\0 (A\x9C/F\x1B\v\0A\x94/\v\'\x7FA\x91"A\x9806\0  \0)7  \0(\f6\f \v\0 A\x9806\0  \0)7  \0(\f6\f\v:~|@ )\0"B\0S\r\0  \x005\f|" \x005\bY\r\0 \0( \xA7Atj+\0!\v \v\0 \0AjA\0 (A\xE01F\x1B\v\0A\xD81\v\x80\x7F \0A\0:\0\f \0A\0:\0\0@ -\0\fAF@ \0A\x006\b \0B\x007\0 ("@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\v (\0!A\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6\b \0A\x006 \0 6\0 @   \xFC\n\0\0\v \0 6\v \0A:\0\f\v \0\v! \0(\0"@ \0A\x006 \0(\b \xF9\v \0\x8D \0\v\'\0@ \0-\0\fAG\r\0 \0,\0\vA\0N\r\0 \0(\b \0(\0\xF9\v\v-\x7F@ \0-\0\fAG\r\0 \0(\0"E\r\0 \0A\x006 \0(\b \xF9\v\v\xB5\x7F \0(\0"(\0"@ ! "! ("@  A0lj!@ A\fk(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v Ak(\0"@ AkA\x006\0 Ak(\0 \xF9\v  A0k"G\r\0\v (\0! \0(\0"(\0!\v   kA0m6 (\b \xF9\v\vg\x7F#\0Ak"$\0@ \0-\0<AG\r\0 \0,\0;A\0N\r\0 \0(8 \0(0\xF9\v \0( "@ \0A\x006$ \0(( \xF9\v  \0Aj6\f A\fj\x8E Aj$\0\v_\x7F@ \0-\0,AG\r\0 \0,\0+A\0N\r\0 \0(( \0( \xF9\v@ \0-\0AG\r\0 \0 \0("F\x7FA E\rA\v!\0  (\0 \0j(\0\0\0\v\v\xF5\x7F#\0A k"$\0 A\0:\0  \x006\0@@@ @ A\xD6\xAA\xD5*O@A\xA4\xEEA\x006\0A\xC6\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\vA\xA4\xEEA\x006\0A A0l\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6\b \0A\x006 \0 6\0  6  6 A\0:\0  \x006\b  Aj6  Aj6\f@  F@ !\f\v !@A\xA4\xEEA\x006\0A\xC7\0  \vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (A0j"6 A0j" G\r\0\v \0(\0!\v \0  kA0m6\v A j$\0\v!\f\v! A\bj\x9B \0  \0(\0kA0m6\v \x8E \0\vA\x7F @@ \0 (\0\x92 (! ,\0\x1BA\0H@ ( (\xF9\v \xF9 "\r\0\v\v\v\xC7\b\x7F@ \0(\b"("Aj"A\x80\x80\x80\x80I@ \0(!\x07A\xFF\xFF\xFF\xFF (\b"At"   K\x1B A\xFF\xFF\xFF\xFF\0O\x1B"\x7F A\x80\x80\x80\x80O\r At\x91A\0\v!  At"j"\b \x07+\x009\0 (\0! @   \xFC\n\0\0\v  6\b  6  6\0 @ \xF9\v \0(\0 \bA\bj6\0\vO\0\vf\0\v6\x7F@ \0("\0E\r\0 \0 \0("Ak6 \r\0 \0 \0(\0(\b\0\0 \0\x90\v\v\xB2\x7F \0(\0"(\0"@ ! "! ("@  A\xF8\0lj!@ Ak,\0\0A\0H@ Ak(\0 A$k(\0\xF9\v A%k,\0\0A\0H@ A(k(\0 A0k(\0\xF9\v  A\xF8\0k"G\r\0\v (\0! \0(\0"(\0!\v   kA\xF8\0m6 (\b \xF9\v\v\x89\x7F#\0Ak"$\0@ \0(\xB0"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0,\0\xABA\0H@ \0(\xA8 \0(\xA0\xF9\v  \0A\x84j6\b A\bj\x8E  \0A\xDC\0j6\f A\fj\x8E@ \0-\x004AG\r\0 \0,\x003A\0N\r\0 \0(0 \0((\xF9\v@ \0-\0$AG\r\0 \0("E\r\0 \0A\x006 \0(  \xF9\v@ \0("E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v Aj$\0\vR\x7F@ \0-\0,AG\r\0 \0,\0+A\0N\r\0 \0(( \0( \xF9\v@ \0-\0AG\r\0 \0("E\r\0 \0A\x006 \0( \xF9\v\v\xCD\x7F#\0Ak"$\0 \0,\0\xCFA\0H@ \0(\xCC \0(\xC4\xF9\v@ \0(\xC0"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0,\0\xBBA\0H@ \0(\xB8 \0(\xB0\xF9\v@ \0-\0\x88AG\r\0 \0,\0oA\0H@ \0(l \0(d\xF9\v \0,\0cA\0N\r\0 \0(` \0(X\xF9\v  \x006\f A\fj\x95 Aj$\0\v:\x7F@ \0(\xC8" \0A\xB8jF\x7FA E\rA\v!  (\0 j(\0\0\0\v \0\x96\v\xDA\x7F \0 )7 \0 )\b7\b \0 )\x007\0 \0A\x006  \0B\x007@@@@@@ ("@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xC8\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\x07\v (!A\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6  \0A\x006 \0 6 @   \xFC\n\0\0\v \0 6\v \0A\x006, \0B\x007$ (("E\r A\x80\x80\x80\x80I\rA\xA4\xEEA\x006\0A\xC8\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!\f\v ($!A\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6, \0A\x006( \0 6$ @   \xFC\n\0\0\v \0 6(\v \0\v! \0($"E\r\0 \0A\x006( \0(, \xF9\v \0("@ \0A\x006 \0(  \xF9\v \0\v\0\v~\x7F@ \0-\0\f\r\0 \0(\b(\0" \0((\0"F\r\0@ A\fk(\0"\0@ A\bkA\x006\0 Ak(\0 \0\xF9\v Ak(\0"\0@ AkA\x006\0 Ak(\0 \0\xF9\v A0k" G\r\0\v\v\vA\x7F \0(\0! \0A\x006\0 @@ \0-\0\bAG\r\0 ,\0\x1BA\0N\r\0 ( (\xF9\v \xF9\v\v\xC2\x7F \0(\b" O@ \0(\0! \0(" I@ At"@   \xFC\n\0\0\v \0(\0 \0(Atj!   j"k"@   \xFC\n\0\0\v \0  j \0(\0kAu6\v  k"@   \xFC\n\0\0\v \0  j \0(\0kAu6\v \0(\0"\x7F \0A\x006 \xF9 \0A\x006\b \0B\x007\0A\0 \v!@ A\x80\x80\x80\x80O\r\0A\xFF\xFF\xFF\xFF At"   I\x1B A\xFF\xFF\xFF\xFFO\x1B"A\x80\x80\x80\x80O\r\0 At\x91! \0 6\b \0A\x006 \0 6\0  k"@   \xFC\n\0\0\v \0 Au6\vO\0\v\xAA\x7F \0(\0"@ \0 " \0("@  A0lj!@ A\fk(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v Ak(\0"@ AkA\x006\0 Ak(\0 \xF9\v  A0k"G\r\0\v \0(\0!\v kA0m6 \0(\b \xF9 \0A\x006\b \0B\x007\0\v\vg\x7F#\0Ak"$\0@ \0-\0LAG\r\0 \0,\0KA\0N\r\0 \0(H \0(@\xF9\v \0(0"@ \0A\x0064 \0(8 \xF9\v  \0A$j6\f A\fj\x8E Aj$\0\v\x91\x7F \0\x7F "\xF7! ( ,\0\v" A\0H"\x1B!  (\bA\xFF\xFF\xFF\xFF\x07qAkA\n \x1B" kK@    j k A\0A\0  \xAE \f\v @ (\0  A\0H\x1B! @ ! @  j  \xFC\n\0\0\v  A\0   jI\x1BA\0  O\x1Bj!\v @   \xFC\n\0\0\v  j!@ ,\0\vA\0H@  6\f\v  A\xFF\0q:\0\v\v  jA\0:\0\0\v \v"(\b6\b \0 )\x007\0 B\x007\0 A\x006\b\v\xD5\x7F@ (\bA\xFF\xFF\xFF\xFF\x07qAkA\n ,\0\v"A\0H"\x1B" (  \x1B"k \xF7"I@    j k  A\0  \xAE\f\v E\r\0 (\0  A\0H\x1B! @  j  \xFC\n\0\0\v  j!@ ,\0\vA\0H@  6\f\v  A\xFF\0q:\0\v\v  jA\0:\0\0\v \0 (\b6\b \0 )\x007\0 B\x007\0 A\x006\b\v\xF0\x7F (\0  ,\0\v"A\0H"\x1B!@ (  \x1B" (\bA\xFF\xFF\xFF\xFF\x07qAkA\n ,\0\v"A\0H"\x1B" (  \x1B"kK@    j k  A\0  \xAE\f\v E\r\0 (\0  A\0H\x1B! @  j  \xFC\n\0\0\v  j!@ ,\0\vA\0H@  6\f\v  A\xFF\0q:\0\v\v  jA\0:\0\0\v \0 (\b6\b \0 )\x007\0 B\x007\0 A\x006\b\v\b\0A\xB6c\0\v\x9E\x7F| \0A\x006\b \0B\x007\0@@ A\0L\r\0 A\x80\x80\x80\x80O\r A\0 A\0J\x1B"At"\x91! \0 6\b \0 6\0 @ A\0 \xFC\v\0\v \0 Au"6 AO@ A\xFE\xFF\xFF\xFFq! Aq! Ak\xB8!A\0!A\0!\0@  AtjD\0\0\0\0\0\0\xE0? \xB8D-DT\xFB!@\xA2 \xA3\xE5D\0\0\0\0\0\0\xE0?\xA2\xA19\0  Ar"AtjD\0\0\0\0\0\0\xE0? \xB8D-DT\xFB!@\xA2 \xA3\xE5D\0\0\0\0\0\0\xE0?\xA2\xA19\0 Aj! \0Aj"\0 G\r\0\v E\r  AtjD\0\0\0\0\0\0\xE0? \xB8D-DT\xFB!@\xA2 \xA3\xE5D\0\0\0\0\0\0\xE0?\xA2\xA19\0\vA\0!\0 !@ B\x80\x80\x80\x80\x80\x80\x80\xF8?7\0 Ak! A\bj! \0Aj"\0 G\r\0\v A\bI\r\0@ B\x80\x80\x80\x80\x80\x80\x80\xF8?78 B\x80\x80\x80\x80\x80\x80\x80\xF8?70 B\x80\x80\x80\x80\x80\x80\x80\xF8?7( B\x80\x80\x80\x80\x80\x80\x80\xF8?7  B\x80\x80\x80\x80\x80\x80\x80\xF8?7 B\x80\x80\x80\x80\x80\x80\x80\xF8?7 B\x80\x80\x80\x80\x80\x80\x80\xF8?7\b B\x80\x80\x80\x80\x80\x80\x80\xF8?7\0 A@k! A\bJ!\0 A\bk! \0\r\0\v\v\vO\0\v\x7FA!@ "At! \0 J\r\0\v \v\x8E\x7F#\0A@j"$\0 \0iAI \0A\0JqE@A\b\xC2!A\xA4\xEEA\x006\0A\xCE\0 Aj  A\x1Bj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@ AG@A\xA4\xEEA\x006\0A\xCF\0 A(j A\xFDA\xA4\xEE(\0!A\xA4\xEEA\x006\0A!@@ AG@A\xA4\xEEA\x006\0A\xD0\0 A\fj \0\rA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0@@@ \0AG@A\xA4\xEEA\x006\0A\xD1\0 A4j A(j A\fjA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\rA\xA4\xEEA\x006\0A\xD2\0  A4j\v!A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG@A\xA4\xEEA\x006\0A\xD3\0 A\xD0\xE5A\xD4\0A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0A\0! \0AG\r\v\v!\0 ,\0?A\0N\r (< (4\xF9\f\v!\0\f\v!\0\v ,\0A\0N\r\0 ( (\f\xF9\v ,\x003A\0H@ (0 ((\xF9\v ,\0\vA\0H\r\f\v!\0 ,\0\vA\0N\r\v (\b (\0\xF9\v \r\f\v!\0\v \xC3\v \0\v\0\v A@k$\0\v\xB6	\x7F|#\0A\xE0\0k"$\0@@A\xAC\xE8-\0\0Aq\r\0A\xAC\xE8\xC7E\r\0A\xA4\xEEA\x006\0A\xB0\xE7\x95A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xAC\xE8\xC8\v#\0Ak"$\0 A:\0\f A\xB0\xE76\bA\xB0\xE7\x94@A\xA8\xE8(\0"A\xFF\xFF\xFF\xFF\x07O@A\xC8\xE7 A\bj\x93\f\v\vA\xA8\xE8 Aj6\0 A\bj\x96 Aj$\0@A\xBC\xE8-\0\0Aq\r\0A\xBC\xE8\xC7E\r\0A\xB0\xE8A\xB4\xE86\0A\xB4\xE8B\x007\0A\xBC\xE8\xC8\vA!@A\xB4\xE8(\0"E\r\0@@ (" J@ (\0"\rA!\f\v  F\r ("\r\0\vA!\f\vA! A\xB4\xE8F\r\0 \0 (6\0 \0 ("6A\0! E\r\0  (Aj6\vA\xA4\xEEA\x006\0A\xD8\0A\xB0\xE7\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@ AG@ E\r@A\xAC\xE8-\0\0Aq\r\0A\xAC\xE8\xC7E\r\0A\xA4\xEEA\x006\0A\xB0\xE7\x95A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xAC\xE8\xC8\v A\xB0\xE76L A:\0P#\0Ak"$\0 A:\0\f A\xB0\xE76\bA\xB0\xE7\x94@A\xA8\xE8(\0"A\0H@A\xC8\xE7 A\bj\x93\f\v\vA\xA8\xE8 A\x80\x80\x80\x80xr"6\0@ A\xFF\xFF\xFF\xFF\x07q@A\xF8\xE7 A\bj\x93A\xA8\xE8(\0!\f\v\v A\bj\x96 Aj$\0@A\xBC\xE8-\0\0Aq\r\0A\xBC\xE8\xC7E\r\0A\xB0\xE8A\xB4\xE86\0A\xB4\xE8B\x007\0A\xBC\xE8\xC8\vA\xB4\xE8(\0"E\r@ (" J@ (\0"\r\f\v  G@ ("\r\f\v\v A\xB4\xE8F\r \0 (6\0 \0 ("6 E\r  (Aj6\f\vA\0d\0\v!\xC9 \0\v A\x006H B\x007@ B\x0078 B\x0070 B\x007( B\x007  B\x007 B\x007A\xA4\xEEA\x006\0 B\x007\0A Aj Am"\nAj" A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@\x7F@@ AG@A\xA4\xEEA\x006\0 B\x007\0A Aj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r@ A\x7FH\r\0 \xB7!\vA\0! (! (! AjAO@ \nAjA~q!\b@  At"	j \xB8D-DT\xFB!@\xA2 \v\xA3"\f\xE59\0  	j \f\xF59\0  Ar"	At"\x07j 	\xB8D-DT\xFB!@\xA2 \v\xA3"\f\xE59\0  \x07j \f\xF59\0 Aj! Aj" \bG\r\0\v \nAq\r\v  At"j \xB8D-DT\xFB!@\xA2 \v\xA3"\v\xE59\0  j \v\xF59\0\v  (6(  )7,  ($6<  )74A\0!\x07 A\x006\b B\x007\0 A6X A\x006T AJ\rA\0!\b\f\v\f\v Av!	A\0!\bA!@@ 	" (T"q@@  s! Av"!  q\r\0\v\v   s"6T   J\x7F  \b \x07Atj"6\\ (\b!  6  A\xD8\0j6  A\xDC\0j6 \x7F  \x07G@  6\0 Aj\f\vA\xA4\xEEA\x006\0A\xD9\0 Aj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\\\v" (\0kAu"6  6\\ (\b!  6  A\xD4\0j6  A\xDC\0j6 \x7F  G@  (T6\0 Aj\f\vA\xA4\xEEA\x006\0A\xD9\0 Aj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\\\v (\0"\bkAu"\x076 (X \vAj"6X  J\r\0\v (@"E\r A\x006D (H \xF9 A\x006@ (!\x07 (\0!\b\f\v! (\0"E\r A\x006 (\b \xF9\f\v\v! AjS\f\v  \x076D  \b6@  (\b"6HA\xA4\xEEA\x006\0AA0\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A\x8056\0 B\x007 ((! A\x006(  6\f (,! A\x006,  6 (0! A\x0060  6 (4! A\x0064  6 (8! A\x0068  6 (<! A\x006<  6  A\x006@  \b6$ A\x006D  \x076( A\x006H  6, \0 6 \0 A\fj"	6\0@A\xB4\xE8(\0"E@A\xB4\xE8!A\xB4\xE8!\f\v@ "(" J@ ! (\0"\r\f\v  F\r ("\r\0\v Aj!\vA\xA4\xEEA\x006\0AA\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r  6  	6  6  (Aj6  6\b B\x007\0  6\0A\xB0\xE8(\0(\0"@A\xB0\xE8 6\0\vA\xB4\xE8(\0 `A\xB8\xE8A\xB8\xE8(\0Aj6\0\f\v!\f\v! \0\x94\v A(j"("\0@ A\x006 (  \0\xF9\v (\f"\0@ A\x006 ( \0\xF9\v (\0"\0@ A\x006 (\b \0\xF9\v@@ A\xCC\0j"\0-\0AF@ \0(\0!\0A\xA4\xEEA\x006\0A\xDA\0 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\v\f\vA\0d\0\v \0\v -\0PAG\r\0A\xA4\xEEA\x006\0A\xDA\0 (L\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v A\xE0\0j$\0\v!\xC9 \0\v|\x7F \xF7"A\xF7\xFF\xFF\xFF\x07I@@ A\nM@ \0 :\0\v \0!\f\v A\xF8\xFF\xFF\xFF\x07q"A\bj\x91! \0 A\xF8\xFF\xFF\xFF\x07k6\b \0 6 \0 6\0\v @   \xFC\n\0\0\v  jA\0:\0\0 \0\v\xA3\0\v\0A\xF8\xE7\x8EA\xC8\xE7\x8EA\xB0\xE7\x8E\v\f\0A\xB4\xE8(\0\xAF\v\xC7\b\x7F@ \0(\b"("Aj"A\x80\x80\x80\x80I@ \0(!\x07A\xFF\xFF\xFF\xFF (\b"At"   K\x1B A\xFF\xFF\xFF\xFFO\x1B"\x7F A\x80\x80\x80\x80O\r At\x91A\0\v!  At"j"\b \x07(\x006\0 (\0! @   \xFC\n\0\0\v  6\b  6  6\0 @ \xF9\v \0(\0 \bAj6\0\vO\0\vf\0\v\xE4	\x7F\x07|#\0Ak"\n$\0 A\xC6	\xA6\x7F@@@ Am" (H@ ( J\r\vA\b\xC2!\0A\xA4\xEEA\x006\0A\xDB\0 \0A\x8B\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \0\xC3 \0\v \nA\bj \xA7A\xD8\xE8-\0\0E@\xCBA\xD8\xE8A:\0\0\vA\xA4\xEEA\x006\0 \nB\x007\0AA\xC0\xE8  \nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@A\xA4\xEEA\x006\0 \nB\x007\0AA\xCC\xE8  \nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r@  \0("  I\x1B"A\0L\r\0 Aq!\vA\xC0\xE8(\0! \0(\0!A\0!\0 AO@ A\xFC\xFF\xFF\xFF\x07q!\f@  \0At"j  j+\x009\0  A\br"	j  	j+\x009\0  Ar"	j  	j+\x009\0  Ar"j  j+\x009\0 \0Aj!\0 \bAj"\b \fG\r\0\v \vE\r\v@  \0At"j  j+\x009\0 \0Aj!\0 \x07Aj"\x07 \vG\r\0\v\v@@ A\0J@ At"\0@A\xCC\xE8(\0A\0 \0\xFC\v\0\v AF\r \n(\b"\r("\v@A\0!\0A\xCC\xE8(\0!A\xC0\xE8(\0! \r(!\f@  \f \0Atj"(\0At"\x07j"\b+\0! \b  (At"j"	+\x009\0 	 9\0  \x07j"\x07+\0! \x07  j"+\x009\0  9\0 \0Aj"\0 \vI\r\0\v\vA!A\xC4\xE8(\0"AH\rA\xCC\xE8(\0!A\xC0\xE8(\0! \r(\f! \r(\0!@ Av!  hv!\rA\0!\f@A\0!\0@  \0 \fj"\x07At"\bj"	+\0!  \bj"\b \b+\0"  \0 \rlAt"\bj+\0"   \x07jAt"\x07j"\v+\0"\xA2 \b j+\0"  \x07j"\x07+\0"\xA2\xA0"\xA09\0 	   \xA2  \xA2\xA1"\xA09\0 \v  \xA19\0 \x07  \xA19\0 \0Aj"\0 G\r\0\v \f j"\f H\r\0\v At" L\r\0\v\v A\x7FH\r\v (\0!A\0!A\xCC\xE8(\0! (\0!\x07A\xC0\xE8(\0!\b AjAO@ AjA~q!\vA\0!	@ \x07 At"\0j \0 \bj+\x009\0 \0 j \0 j+\x009\0 \x07 \0A\br"\0j \0 \bj+\x009\0 \0 j \0 j+\x009\0 Aj! 	Aj"	 \vG\r\0\v Aq\r\v \x07 At"\0j \0 \bj+\x009\0 \0 j \0 j+\x009\0\v@ \n(\f"\0E\r\0 \0 \0("Ak6 \r\0 \0 \0(\0(\b\0\0 \0\x90\v \nAj$\0\v\f\v A\xD0\xE5A\xD4\0\f\0\v\v!\0 \nA\bj\x94 \0\0\vF\0A\xCC\xE8(\0"\0@A\xD0\xE8A\x006\0A\xD4\xE8(\0 \0\xF9\vA\xC0\xE8(\0"\0@A\xC4\xE8A\x006\0A\xC8\xE8(\0 \0\xF9\v\v\xF1\f\r\x7F\x07|#\0A@j"$\0 A\xC5	\xA6@@  (G@A\b\xC2!A\xA4\xEEA\x006\0A\xD0\0 Aj \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@A\xA4\xEEA\x006\0A\xDD\0 AjA\xAD  AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0A\xCF\0 A(j AjA\xA5 A\xA4\xEE(\0!A\xA4\xEEA\x006\0A!@@@@@ AG@ (!A\xA4\xEEA\x006\0A\xD0\0 Aj \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xD1\0 A4j A(j AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xD2\0  A4j\v!\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@A\0!A\xA4\xEEA\x006\0A\xD3\0 \0A\xD0\xE5A\xD4\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v! ,\0?A\0N\r (< (4\xF9\f\v!\f\v!\f\v!\v ,\0A\0N\r\0 (\f (\xF9\v ,\x003A\0N\r\0 (0 ((\xF9\v ,\0\'A\0H@ ($ (\xF9\v ,\0\x1BA\0H\r\f\v!A! ,\0\x1BA\0N\r\v ( (\xF9\v \r\f\v!\v \xC3\f\v A4j \xA7A\xD8\xE8-\0\0E@\xCBA\xD8\xE8A:\0\0\vA\xA4\xEEA\x006\0 B\x007(AA\xCC\xE8  A(jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ Am! A\x7FN@A\xCC\xE8(\0!\x07 \0(!\b (\0!	 \0(!\nA\0!@ 	 At"j  \nI| \0(\0 Atj+\0D\0\0\0\0\0\0\0\0\v9\0  \x07j  \bI| \0(\f j+\0D\0\0\0\0\0\0\0\0\v9\0  F! Aj! E\r\0\v\v@  Aj"L\r\0 Ak!\x07A\xCC\xE8(\0! (\0!\0  kAqE@ \0 At"\bj \0  kAt"j+\x009\0  \bj  j+\0\x9A9\0 Aj!\v  \x07F\r\0@ \0 At"j \0  kAt"\x07j+\x009\0  j  \x07j+\0\x9A9\0 \0 Aj"At"\x07j \0  kAt"j+\x009\0  \x07j  j+\0\x9A9\0 Aj" G\r\0\v\v (4!\bA\0!\0 ("\vAN@ \b("\f@A\xCC\xE8(\0! (\0! \b(!	@  	 \0Atj"(\0At"j"\x07+\0! \x07  (At"j"\r+\x009\0 \r 9\0  j"+\0!   j"+\x009\0  9\0 \0Aj"\0 \fI\r\0\v\vA\xCC\xE8(\0! (\0! \b(\f! \b(\0!A!\n@ \nAv! \v \nhv!\bA\0!	@A\0!\0@  \0 	j"At"\x07j"\r+\0!  \x07j"\x07 \x07+\0"  \0 \blAt"\x07j+\0"   jAt"j"\f+\0"\xA2 \x07 j+\0"  j"+\0"\xA2\xA1"\xA09\0 \r   \xA2  \xA2\xA0"\xA09\0 \f  \xA19\0   \xA19\0 \0Aj"\0 G\r\0\v 	 \nj"	 \vH\r\0\v \nAt"\n \vL\r\0\vA\xCC\xE8(\0! \v\xB8! (\0!A\0!\0@  \0At"j" +\0 \xA39\0  j" +\0 \xA39\0 \0Aj"\0 \vG\r\0\v\v@ (8"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v A@k$\0\v! A4j\x94\v \v\0\vX\x7F \0@@ \0"(\0\xAF \0(!\0@ ("E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \xF9 \0\r\0\v\v\vX\x7F \0($"@ \0A\x006( \0(, \xF9\v \0("@ \0A\x006 \0(  \xF9\v \0(\f"@ \0A\x006 \0( \xF9\v\v\xBB\x7F \0("@ \0(\0" A\xF8\0lj!\x07@@ (L ,\0S" A\0H"\x1BAG\r\0 A\xC8\0j"(\0"  \x1B(\0\0A\xE1\xD8\xD1\x8BG\r\0@ A\0H@ A6L\f\v A:\0S !\v A\0:\0 A\xFF-\0\0:\0 A\xFB(\0\x006\0\0 A\xD4\0j \xB0\v A\xF8\0j" \x07G\r\0\v\v@ \0-\0\x88E\r\0 \0(\\ \0,\0c" A\0H"\x1BAG\r\0 \0A\xD8\0j"(\0"  \x1B(\0\0A\xE1\xD8\xD1\x8BG\r\0@ A\0H@ \0A6\\\f\v \0A:\0c !\v A\0:\0 A\xFF-\0\0:\0 A\xFB(\0\x006\0\0 \0A\xE4\0j \xB0\v\v\xF1\x7F@ (\xC8 ,\0\xCF" A\0H"\x1BAG\r\0 (\xC4 A\xC4j \x1B"(\0\0A\xF4\xE4\xBD\x9Bs -\0A\xE1\0sr\r\0 (\xB4 ,\0\xBB" A\0H"\x1B" ( ,\0\v" A\0H"\x1BF@ (\xB0 A\xB0j \x1B (\0  \x1B \xEFE\r\v A\xE9\xB1\v@ \xB3E\r\0A\0!@ E\r\0 ("E\r\0 (\0" A\xF8\0lj!@ -\0`AG@ !\f\v A\xF8\0j" G\r\0\v\v@ ("E\r\0 (\0" A\xF8\0lj!@ -\0`AF@ A\xF8\0j" G\r\f\v\v E\r\0 + +\xA1\x99D\0\0\0\0\0\0\0@d\r\0 -\0\x90 -\0\x90F\r\v A\xB8\xB1\v (\0! A\x006\0 \0 6\0 (! A\x006 \0 6 (\b! A\x006\b \0A\0:\0\x88 \0A\0:\0 \0 6\b -\0\x88AF@ \0Aj AjA\xC8\0\xFC\n\0\0 \0 (`6` \0 )X7X B\x007X A\x006` \0 (l6l \0 )d7d A\x006l B\x007d \0 )p7p \0 )x7x \0 -\0\x80:\0\x80 \0A:\0\x88\v \0 /\xA8;\xA8 \0 )\xA07\xA0 \0 )\x987\x98 \0 )\x907\x90 \0 (\xB86\xB8 \0 )\xB07\xB0 A\x006\xB8 B\x007\xB0 \0 (\xBC6\xBC \0 (\xC06\xC0 B\x007\xBC \0 (\xCC6\xCC \0 )\xC47\xC4 B\x007\xC4 A\x006\xCC \0 )\xD87\xD8 \0 )\xD07\xD0\v\xC2\x7F@ \0(\xB4 \0,\0\xBB" A\0H\x1BA\x07G\r\0 \0(\xB0 \0A\xB0j A\0H\x1B"(\0\0A\xE5\xDC\x95\x93\x07s (\0A\xF2\xCE\xA5\x8Bsr\r\0 \0A\xC4j!@@@ \0(\xC8 \0,\0\xCF" A\0H\x1BAk\0\v (\0  A\0H\x1B"(\0\0A\xF0\xC2\xCD\x9B\x07s -\0A\xE1\0srE\r\f\v (\0  A\0H\x1B")\0\0B\xF3\xCA\xB5\x83\xF2\xCC\xDC\xB0\xF6\0\x85 1\0\bB\xE5\0\x85\x84B\0R\r\v \0("E\r\0 \0(\0"\0 A\xF8\0lj!@@ \0-\0`\r\0 \0(L \0,\0S" A\0H"\x1BAG\r\0 \0(H \0A\xC8\0j \x1B(\0\0A\xE1\xD8\xD1\x8BG\r\0A\vA\0! \0A\xF8\0j"\0 G\r\0\v\v \v\xAE\x7F#\0A\xC0k"$\0@@ -\x008AG\r\0 \0\xB3E\r\0   A\xB8j\xB5 -\0\xB0! \0\xB3!@@ AF@ E\r A\x90j! ("E\r (\0" A\xF8\0lj!@ -\0`AG@ !\f\v A\xF8\0j" G\r\0\v\f\v E\rA\x90!\v@@ \0("E\r\0 \0(\0" A\xF8\0lj!@ -\0`AF@ A\xF8\0j" G\r\f\v\v E\r\0 + +\xA1\x99D\0\0\0\0\0\0\0@d\r\0 -\0\0 \0-\0\x90F\r\vA\xA4\xEEA\x006\0A\xE1\0 \0A\xB8\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r -\0\xB0\r\f\v E\r\v@ -\0\x88AG\r\0 ,\0oA\0H@ (l (d\xF9\v ,\0cA\0N\r\0 (` (X\xF9\v  6\xBC A\xBCj\x95\v A\xC0j$\0\v! \xB6 \0\v\xFA\x07\x7F#\0A\xC0k"$\0@ (\0"-\0<AF@ ,\0;A\0N@  A0j"(\b6\b  )\x007\0\f\v  (0 (4\xAF\f\v A\x07:\0\v A\0:\0\x07 A\x9F(\0\x006\0 A\xA2(\0\x006\0\v@@ ( ,\0\v" A\0H"\x1BA\x07F@ (\0"  \x1B"(\0\0A\xE4\xD2\x85\xE3s (\0A\xEC\xDE\x9D\xFBsrA\0G! @ (\b \xF9\v \r  (\0"6\xB8  ("6\xBC E\r  (Aj6\f\v E\r\0 (\b (\0\xF9\v A\xB8j A\xACj\xB7 (\xB8!\v@@@@@@ \r\0 ("@ (\0(!A\xA4\xEEA\x006\0  A\xB0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xE2\0  A\xB0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xBC!  )\x007\xB8@ E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v@ (\xB4"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v (\xB8"\r\v \0A\0:\0\xB0 \0A\0:\0\0\f\vA\xA4\xEEA\x006\0A\xE3\0   A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\0! A\x006\0 \0 6\0 (! A\x006 \0 6 (\b! A\x006\b \0A\0:\0\x88 \0A\0:\0 \0 6\b -\0\x88AF@ \0Aj AjA\xC8\0\xFC\n\0\0 \0 (`6` \0 )X7X B\x007X A\x006` \0 (l6l \0 )d7d A\x006l B\x007d \0 )p7p \0 )x7x \0 -\0\x80:\0\x80 \0A:\0\x88\v \0 /\xA8;\xA8 \0 )\xA07\xA0 \0 )\x987\x98 \0 )\x907\x90 \0A:\0\xB0  6\xB0 A\xB0j\x95\v@ (\xBC"\0E\r\0 \0 \0("Ak6 \r\0 \0 \0(\0(\b\0\0 \0\x90\v A\xC0j$\0\v!\0\f\v!\0 A\xB0j\x94\f\v!\0\v A\xB8j\x94 \0\0\vn\x7F#\0Ak"$\0 \0-\0\xB0AF@@ \0-\0\x88AG\r\0 \0,\0oA\0H@ \0(l \0(d\xF9\v \0,\0cA\0N\r\0 \0(` \0(X\xF9\v  \x006\f A\fj\x95\v Aj$\0\v\xA5\x7F#\0Ak"$\0@ (\0"@@ -\0<AF@ ,\0;A\0N@  A0j"(\b6\b  )\x007\0\f\v  (0 (4\xAF\f\v A\x07:\0\v A\0:\0\x07 A\x9F(\0\x006\0 A\xA2(\0\x006\0\v@@ ( ,\0\v" A\0H"\x1BA\x07G\r\0 (\0  \x1B"(\0\0A\xE4\xD2\x85\xE3s (\0A\xEC\xDE\x9D\xFBsr\r\0 \0 (\x006\0 \0 ("6 E\r  (Aj6 -\0\v!\f\v \0B\x007\0\v \xC0A\0N\r (\b (\0\xF9\f\v \0B\x007\0\v Aj$\0\v\x9E\v\x7F#\0A k"$\0@@@@@@@@@ ( ,\0\v" A\0H"\x1BA\x07G\r\0 (\0  \x1B"(\0\0A\xE5\xDC\x95\x93\x07s (\0A\xF2\xCE\xA5\x8Bsr\r\0 (\xC8"E\r \0  (\0(\0\f\b\vA\x9F! (\xB4 ,\0\xBB" A\0H\x1BA\x07F@A\x9FA\xEB (\xB0 A\xB0j A\0H\x1B"(\0\0A\xE4\xD2\x85\xE3s (\0A\xEC\xDE\x9D\xFBsr\x1B!\v A\x07:\0 A\0:\0\x1B  (\06\0  (\0\x006 (\0"E\r@ -\0<AF@ ,\0;A\0H\r  A0j"(\b6  )\x007\b\f\v A\x07:\0 A\0:\0 A\x9F(\0\x006\b A\xA2(\0\x006\0\v\f\v (4! (0!A\xA4\xEEA\x006\0A\xE4\0 A\bj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!\f\v \0B\x007\0\f\vA\0! (\f ,\0" A\0H\x1B" ( ,\0" A\0H\x1BF@ (\b A\bj A\0H\x1B ( Aj A\0H\x1B \xEFE!\v A\0H@ ( (\b\xF9\v E\r\0 \0 (\x006\0 \0 ("6 E\r  (Aj6\f\v@ (\xAC"E\r\0@@ -\0<AF@ ,\0;A\0H\r  A0j"(\b6  )\x007\b\f\v A\x07:\0 A\0:\0 A\x9F(\0\x006\b A\xA2(\0\x006\0\v\f\v (4! (0!A\xA4\xEEA\x006\0A\xE4\0 A\bj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0!\f\vA\0! (\f ,\0" A\0H\x1B" ( ,\0" A\0H\x1BF@ (\b A\bj A\0H\x1B ( Aj A\0H\x1B \xEFE!\v A\0H@ ( (\b\xF9\v E\r\0 \0 (\xAC6\0 \0 (\xB0"6 E\r  (Aj6\f\v (\xC8"E@ \0B\x007\0\f\v (\0(!A\xA4\xEEA\x006\0   \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@@ (\0"@ -\0<AF@ ,\0;A\0H\r  A0j"(\b6  )\x007\b\f\v A\x07:\0 A\0:\0 A\x9F(\0\x006\b A\xA2(\0\x006\0\v\f\v \0B\x007\0\f\v (4! (0!A\xA4\xEEA\x006\0A\xE4\0 A\bj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \x94\f\v!\v ,\0A\0H@ ( (\xF9\v \0\v@@ (\f ,\0" A\0H"\x1B" ( ,\0" A\0H"\x1BG\r\0 (\b A\bj \x1B ( Aj \x1B \xEF\r\0 \0 (\x006\0 \0 ("6 E\r  (Aj6 -\0!\f\v \0B\x007\0\v \xC0A\0N\r\0 ( (\b\xF9\v ("E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v ,\0A\0N\r\0 ( (\xF9\v A j$\0\v\x86\v\v\x7F#\0A\xB0k"$\0@ -\0\x88E@ \0A\0:\0\xB0 \0A\0:\0\0\f\v +@D\0\0\0\0\0\0\0\0f@ \0A\0:\0\xB0 \0A\0:\0\0\f\v@ ("E\r\0 (\0" A\xF8\0lj!@ -\0`AG@  A\xF8\0j"G\r\f\v\v \0A\0:\0\xB0 \0A\0:\0\0\f\v A\x80j \xBA!A\xA4\xEEA\x006\0A\xE5\0 Aj Aj"\n\v!\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@  /\xA8;\xA8  )\xA07\xA0  )\x987\x98  )\x907\x90\x7F@ ("@ (\0" A\xF8\0lj!\v A\xE8\0j! A\xDC\0j!\x07 A\xD0\0j!	@A\xA4\xEEA\x006\0A\xE6\0 A\bj \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  A\bjA\xC8\0\xFC\n\0\0 A\xC8\0j! ,\0SA\0H@ (P (H\xF9 A\x006\b B\x007\0\v  	(\b6\b  	)\x007\0 A\0:\0P A\0:\0[ A\xD4\0j!@ ,\0_A\0N@  \x07(\b6\b  \x07)\x007\0  -\0:\0p  )\b7h  )\x007`\f\v (\\ (T\xF9 ,\0[!\f  \x07(\b6\b  \x07)\x007\0 A\0:\0\\ A\0:\0g  -\0:\0p  )\b7h  )\x007` \fA\0N\r\0 (X (P\xF9\v A\xF8\0j" \vG\r\0\v\vA\xA4\xEEA\x006\0A\xE6\0 A\bj \n\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ -\0\x88! \b A\bjA\xC8\0\xFC\n\0\0 A\xD8\0j! A\xD0\0j!@ AF@ ,\0cA\0H@ (` (X\xF9\v  (\b6\b  )\x007\0 A\0:\0P A\0:\0[ A\xE4\0j! ,\0oA\0H@ (l (d\xF9\v  (d6\b  )\\7\0 A\0:\0g A\0:\0\\  -\0x:\0\x80  )p7x  )h7p\f\v  (\b6\b  )\x007\0 B\x007\0 A\x006\b  (d6l  )\\7d A\x006d B\x007\\  )h7p  )p7x  -\0x:\0\x80 A:\0\x88\v A\x90j! ,\0[A\0H@ (X (P\xF9\v A\x90j! (\0!\x07 -\0\0! A\x006\0  As:\0\x90 \0 \x076\0 (! A\x006 \0 6 (\b! A\x006\b \0A\0:\0\x88 \0A\0:\0 \0 6\b -\0\x88AF@ \0Aj \bA\xC8\0\xFC\n\0\0 \0 (\b6` \0 )\x007X B\x007\0 A\x006\b \0 (l6l \0 )d7d A\x006l B\x007d \0 )p7p \0 )x7x \0 -\0\x80:\0\x80 \0A:\0\x88\v \0 /;\xA8 \0 )7\xA0 \0 )\b7\x98 \0 )\x007\x90 \0A:\0\xB0  6\b A\bj\x95\f\v\f\v\v! \xBD \0\v!  6\b A\bj\x95 \0\v A\xB0j$\0\v\xB5\x7F#\0Ak"$\0 \0A\x006\b \0B\x007\0 (\0! (! A\0:\0\f  \x006\b @@@@ A\xA3\xC4\x88O@A\xA4\xEEA\x006\0A\xE7\0A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\0\vA\xA4\xEEA\x006\0A A\xF8\0l\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 \0 6\b \0A\x006 \0 6\0A\xA4\xEEA\x006\0A\xE8\0 \0   A\xF8\0lj !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \0  \0(\0kA\xF8\0m6\f\v!\v A\bj\x95 \0\v \0  \0(\0kA\xF8\0m6\v Aj$\0 \0\v\x94\x7F \0A\0:\0x \0A\0:\0\0 -\0xAF@ \0 A\xC8\0\xFC\n\0\0 \0A\xC8\0j!@@@@ ,\0SA\0N@  A\xC8\0j"(\b6\b  )\x007\0\f\v (L! (H!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0A\xD4\0j! ,\0_A\0N@  A\xD4\0j"(\b6\b  )\x007\0\f\v (X! (T!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \0,\0SA\0N\r \0(P \0(H\xF9\f\v!\v@ \0-\0xAG\r\0 \0,\0_A\0H@ \0(\\ \0(T\xF9\v \0,\0SA\0N\r\0 \0(P \0(H\xF9\v \0\v \0 -\0p:\0p \0 )h7h \0 )`7` \0A:\0x\v \0\v\xAD\x07\x7F#\0Ak"$\0 \0 A\xC8\0\xFC\n\0\0 A\xC8\0j! \0A\xC8\0j!@ ,\0SA\0N@  (\b6\b  )\x007\0\f\v  (H (L\xAF\v A\xD4\0j!\x07 \0A\xD4\0j!@ ,\0_A\0N@  \x07(\b6\b  \x07)\x007\0\f\v (X! (T!\bA\xA4\xEEA\x006\0A\xE4\0  \b A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0! \0,\0SA\0H@ \0(P \0(H\xF9\v \0\v \0 -\0p":\0p \0 )h7h \0 )`7` \0 +0\x9A90 \0 +8\x9A98 Aq@ \0A\0:\0p\v@ (L ,\0S" A\0H"\x1BAG\r\0 (\0  \x1B(\0\0A\xE1\xD8\xD1\x8BG\r\0@ \0,\0SA\0H@ \0A6L \0(H!\f\v \0A:\0S\v A\0:\0 A\xFF-\0\0:\0 A\xFB(\0\x006\0\0\v (X!@@@@@ ,\0_A\0N"\r\0 AG\r\0 \x07(\0")\0\0B\xF3\xCA\xB5\x83\xE2\xAC\x98\xB6\xE1\0\x85 )\0\bB\xA0\xCA\xB5\x83\xB2\xEC\xDB\xB6\xF5\0\x85\x84 1\0B\xED\0\x85\x84P\r\f\v \r AG\r \x07(\0")\0\0B\xE3\xDE\xC9\xA3\xD7\x8C\x88\xB3\xEF\0\x85 )\0\bB\xF2\xC2\x81\xA1\xD6\x8C\x88\xB8\xE1\0\x85\x84 )\0\vB\xE4\xCA\x81\x81\x97\xAC\xDD\xB9\xE1\0\x85\x84B\0R\r\vA\xA4\xEEA\x006\0A\xE4\0 Aj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\vA\xA4\xEEA\x006\0AA\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r B\x92\x80\x80\x80\x80\x83\x80\x80\x80\x7F7\b  6 A\xDE/\0\0;\0 A\xD6)\0\x007\0\b A\xCE)\0\x007\0\0 A\0:\0\v \0,\0_A\0H@ \0(\\ \0(T\xF9\v  (\f6\b  )7\0 Aj$\0\v! \0\xBE \0\vb\x7F#\0Ak"$\0@ \0-\0\x88AG\r\0 \0,\0oA\0H@ \0(l \0(d\xF9\v \0,\0cA\0N\r\0 \0(` \0(X\xF9\v  \x006\f A\fj\x95 Aj$\0\v4\0 \0,\0_A\0H@ \0(\\ \0(T\xF9\v \0,\0SA\0H@ \0(P \0(H\xF9\v\v\xE3\x7F#\0A0k"$\0A\xA4\xEEA\x006\0 A\0:\0, A\0:\0$  A\xB8j"6 AA\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@! A j\xC0 \0\v A\0:\0 A\0:\0\b  6 A\x8C66\0  6A\xA4\xEEA\x006\0A\xE9\0 \0  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@!  (\0(\0\0 \0\v  (\0(\0\0 A0j$\0\v@\x7F@ \0-\0\fAG\r\0 \0(\b"\0E\r\0 \0 \0("Ak6 \r\0 \0 \0(\0(\b\0\0 \0\x90\v\v\xABS\n\x7F~|#\0A\xD0k"$\0 A\x88	j (\0 A\bj"\n\xB2 +\x98! +\x90!A\xA4\xEEA\x006\0 A\x98j A\xE8\0j"\v  \xA8A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@\x7F@@@@@@@@@@@@@\x7F@@ AF\r\0 (\x8C	E\r\f -\0\xA0AqE\r\f (\x9C!\b (\x98!	@@ (\xA4 ,\0\xAB" A\0H"\x1BAG\r\0 (\xA0 A\xA0j \x1B"(\0\0A\xE7\xE4\xD5\x83\x07s -\0A\xEF\0sr\r\0A\xA4\xEEA\x006\0A\xEB\0 \v 	 \b!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r D{\xAEG\xE1z\x94?f\r\f\vA\xA4\xEEA\x006\0A\xEB\0 A@k 	 \b!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xEB\0 \v 	 \b!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r D{\xAEG\xE1z\x94?fE\r\r D{\xAEG\xE1z\x94?fE\r\r\v B\x007\xC8\r A\0;\xC0\r B\x007\xB8\r B\x007\xAC\r A\0:\0\xA8\r A\0:\0\xA0\r A\0:\0\xA8\f A\x006\xA0\f B\x007\x98\f B\x007\xD0\r@@@ (\x8C	"@ (\x88	" A\xF8\0lj!@@ ,\0_A\0N\r\0 (XAG\r\0 (T")\0\0B\xF0\xDE\xB1\x8B\xA6\xAE\x9A\xB2\xE1\0\x85 )\0\bB\xE4\xCA\x81\xC9\xE6\xED\xD8\xB2\xF2\0\x85\x84 3\0B\xF4\xC2\x85\x84B\0R\r\0 -\0p\r\v A\xF8\0j" G\r\0\v\vA\xA4\xEEA\x006\0A\xEC\0 A\xD8j A\x88	j\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xE5\0 Aj A\x98	j\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!\0  6\xC0 A\xC0j\x95\f\v  \n)\b7\xC0\n  \n)\x007\xB8\nA\xA4\xEEA\x006\0A\xED\0 A\xC8\nj Aj\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\0:\0\xE4\n A\0:\0\xD8\n A\xD8\nj! -\x004AF@ ,\x003A\0N@  A(j"(\b6\b  )\x007\0\f\v (,! ((!\x07A\xA4\xEEA\x006\0A\xE4\0  \x07 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!\0@ -\0\xE4\nAG\r\0 ,\0\xE3\nA\0N\r\0 (\xE0\n (\xD8\n\xF9\v -\0\xD4\nAG\r (\0"E\r A\x006\xCC\n (\xD0\n \xF9\f\v AA	 -\0\x98\n"\x1B"\x07:\0\xE3\n \x07@ A\xE7A\x8F \x1B \x07\xFC\n\0\0\v A\xB8\njA&A) \x1BjA\0:\0\0 A:\0\xE4\n A\x98\nj\f\v  /\xB0\n;\xA8  )\xA8\n7\xA0  )\xA0\n7\x98  )\x98\n7\x90\f\b\v!\0\f\v\v!\0\f\vA\xA4\xEEA\x006\0 -\0\x98\n! A:\0\xE4\nA\xEE\0 A\xE7A\x8F \x1B\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\x98\nj\v! (\0!A\xA4\xEEA\x006\0A\xE3\0 A\xC0j  A\xB8\njA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xC4\rA\xA4\xEEA\x006\0A\xEC\0 A\xD8j A\x88	j\v!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\rA\xA4\xEEA\x006\0A\xE5\0 Aj A\x98	j\vA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF@!\0  6\xD0 A\xD0j\x95\f\x07\v  /;\xA8  )7\xA0  )\b7\x98  )\x007\x90\f\v!\0\f\vA\xA4\xEEA\x006\0A\xEF\0  A\xC0j 	 \b!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xEF\0  A\x88	j 	 \b!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  d@A\xA4\xEEA\x006\0A\xEC\0 A\xD8j A\xC0j\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xE5\0 Aj A\xD0j\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@!\0  6\xD0 A\xD0j\x95\f\v  /\xE8;\xA8  )\xE07\xA0  )\xD87\x98  )\xD07\x90\f\vA\xA4\xEEA\x006\0A\xEC\0 A\xD8j A\x88	j\v!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\rA\xA4\xEEA\x006\0A\xE5\0 Aj A\x98	j\vA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF@!\0  6\xD0 A\xD0j\x95\f\v  /;\xA8  )7\xA0  )\b7\x98  )\x007\x90\v@ -\0\xC8AG\r\0 ,\0\xAFA\0H@ (\xAC (\xA4\xF9\v ,\0\xA3A\0N\r\0 (\xA0 (\x98\xF9\v  A\xC0j6\xD0 A\xD0j\x95@ -\0\xE4\nAG\r\0 ,\0\xE3\nA\0N\r\0 (\xE0\n (\xD8\n\xF9\v -\0\xD4\nAG\r (\0"E\r A\x006\xCC\n (\xD0\n \xF9\f\v!\0\f\v A\xA8\fj! (\x98\f"@  " (\x9C\f"\x07@  \x07A\xF8\0lj!@ Ak,\0\0A\0H@ Ak(\0 A$k(\0\xF9\v A%k,\0\0A\0H@ A(k(\0 A0k(\0\xF9\v  A\xF8\0k"G\r\0\v (\x98\f!\v kA\xF8\0m6\x9C\f (\xA0\f \xF9\v  (\xD86\x98\f )\xDC!\r A\x006\xE0  \r7\x9C\f B\x007\xD8A\xA4\xEEA\x006\0  A\xE8j\xC4A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@@@@ AG@ A\xA8\rj" /\x80;  )\xF87  )\xF07\b  )\xE87\0@ -\0\xE0AG\r\0 ,\0\xC7A\0H@ (\xC4 (\xBC\xF9\v ,\0\xBBA\0N\r\0 (\xB8 (\xB0\xF9\v  A\xD8j6\xC0 A\xC0j\x95 A:\0\x90  	6\x8C A:\0\xB8\x07  \b6\xB4\x07  \b6\xCC\r  	6\xC8\rA\xA4\xEEA\x006\0  )\x8C7\b  )\xB4\x077\0A\xF1\0 A@k \v A\bj !A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A\xC8\rj!  9\xD0\r (\x98\f!\b A\x006\x98\f  \b6\xC0\x07 )\x9C\f!\r B\x007\x9C\f A\0:\0\xC8\b A\0:\0\xD0\x07  \r7\xC4\x07 -\0\xA0\rAF@ A\xD0\x07j A\xC8\0\xFC\n\0\0 A:\0\xC8\b  (\xF8\f6\xA0\b  )\xF0\f7\x98\b B\x007\xF0\f A\x006\xF8\f )\xFC\f!\r B\x007\xFC\f  \r7\xA4\b (\x84\r! A\x006\x84\r  6\xAC\b  )\x88\r7\xB0\b  )\x90\r7\xB8\b  -\0\x98\r:\0\xC0\b\v  /;\xE8\b  )7\xE0\b  )\b7\xD8\b  )\x007\xD0\b  )\x007\xF0\b  )\b7\xF8\b A:\0\x80	  A\x98\fj6\xC0 A\xC0j\x95 -\0\x80	\r\f\v!\0\f\vA\xA4\xEEA\x006\0A\xF2\0 A\xB4\x07j A\xC0\x07j A\0AA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@A\xA4\xEEA\x006\0A\xF3\0 A\xC0j  A\xC0\x07j A\xB4\x07jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r -\0\xA8\x07AF@A\xA4\xEEA\x006\0A\xF4\0 A\xF0j  A\xC0j -\0\xA0\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\0\f\r\v@ ("E@A\xA4\xEEA\x006\0AA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\0\v (\0(!A\xA4\xEEA\x006\0  A\xD0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 (\xD0"E@ B\x007\x88 A\0;\x80 B\x007\xF8 B\x007\xEC A\0:\0\xE8 A\0:\0\xE0 A\0:\0\xE8 A\x006\xE0 B\x007\xD8 B\x007\x90 B\x007\x98 B\x007\xA0 B\x007\xA8 B\x007\xB0A\xA4\xEEA\x006\0 A:\0\xB8A\xF5\0 A\x98\fj  A\xC0\x07j +\xF8\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ A\xD8j A\x98\fj\xC9 ,\0\xE7\rA\0H@ (\xE4\r (\xDC\r\xF9\v@ (\xD8\r"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v ,\0\xD3\rA\0H@ (\xD0\r (\xC8\r\xF9\v@ -\0\xA0\rAG\r\0 ,\0\x87\rA\0H@ (\x84\r (\xFC\f\xF9\v ,\0\xFB\fA\0N\r\0 (\xF8\f (\xF0\f\xF9\v  A\x98\fj6\xB8\n A\xB8\nj\x95 A:\0\xB8\f\f\v!\0 A\xD8j\x98\f	\vA\xA4\xEEA\x006\0A\xE3\0 A\x98j  \nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@@ (\x9CE@ B\x007\x88 A\0;\x80 B\x007\xF8 B\x007\xEC A\0:\0\xE8 A\0:\0\xE0 A\0:\0\xE8 A\x006\xE0 B\x007\xD8 B\x007\x90 B\x007\x98 B\x007\xA0 B\x007\xA8 B\x007\xB0A\xA4\xEEA\x006\0 A:\0\xB8A\xF5\0 A\x98\fj  A\xC0\x07j +\xF8\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\xD8j A\x98\fj\xC9 ,\0\xE7\rA\0H@ (\xE4\r (\xDC\r\xF9\v@ (\xD8\r"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v ,\0\xD3\rA\0H@ (\xD0\r (\xC8\r\xF9\v@ -\0\xA0\rAG\r\0 ,\0\x87\rA\0H@ (\x84\r (\xFC\f\xF9\v ,\0\xFB\fA\0N\r\0 (\xF8\f (\xF0\f\xF9\v  A\x98\fj6\xB8\n A\xB8\nj\x95 A:\0\xB8\f\f\vA\xA4\xEEA\x006\0A\xF2\0 A\x8Cj A\x98j A\xD0jAA\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@ AG@A\xA4\xEEA\x006\0A\xF3\0 A\x98\fj  A\xC0\x07j A\x8CjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r -\0\x80AG\rA\xA4\xEEA\x006\0A\xF6\0 A\xD8j A\x98\fj\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  -\0\xF8\r:\0\xE0\f\v!\0\f\r\v!\0\f\v\v B\x007\x88 A\0;\x80 B\x007\xF8 B\x007\xEC A\0:\0\xE8 A\0:\0\xE0 A\0:\0\xE8 A\x006\xE0 B\x007\xD8 B\x007\x90 B\x007\x98 B\x007\xA0 B\x007\xA8 B\x007\xB0A\xA4\xEEA\x006\0 A:\0\xB8A\xF5\0 A\xB8\nj  A\xC0\x07j +\xF8\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b A\xD8j A\xB8\nj\xC9 ,\0\x87\fA\0H@ (\x84\f (\xFC\v\xF9\v@ (\xF8\v"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v ,\0\xF3\vA\0H@ (\xF0\v (\xE8\v\xF9\v@ -\0\xC0\vAG\r\0 ,\0\xA7\vA\0H@ (\xA4\v (\x9C\v\xF9\v ,\0\x9B\vA\0N\r\0 (\x98\v (\x90\v\xF9\v  A\xB8\nj6\xCC A\xCCj\x95 A:\0\xB8\v -\0\x80AF@ ,\0\xE7\rA\0H@ (\xE4\r (\xDC\r\xF9\v@ (\xD8\r"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v ,\0\xD3\rA\0H@ (\xD0\r (\xC8\r\xF9\v@ -\0\xA0\rAG\r\0 ,\0\x87\rA\0H@ (\x84\r (\xFC\f\xF9\v ,\0\xFB\fA\0N\r\0 (\xF8\f (\xF0\f\xF9\v  A\x98\fj6\xB8\n A\xB8\nj\x95\v (\x8C"E\r\f  " (\x90"@  A\xD0lj!@ A\xD0k"\xCB  G\r\0\v (\x8C!\v kA\xD0m6\x90 (\x94 \xF9\f\f\v!\0\f\x07\v!\0 A\xD8j\x98\f\b\v!\0\f\b\v!\0\f\f\v!\0\f\vA\0d\0\v!\0\f\n\v!\0 A\xD8j\x98\v -\0\x80AG\r\0 A\x98\fj\x98\v A\x8Cj\xCC\v A\x98j\xBD\v A\xD0j\x94\f\v@ -\0\xA0AG\r\0 ,\0\x87A\0H@ (\x84 (\xFC\xF9\v ,\0\xFBA\0N\r\0 (\xF8 (\xF0\xF9\v  A\x98j6\x98\f A\x98\fj\x95\v@ (\xD4"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\vA\xA4\xEEA\x006\0A\xF4\0 A\xF0j  A\xD8j -\0\xB8A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ,\0\xA7A\0H@ (\xA4 (\x9C\xF9\v@ (\x98"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v ,\0\x93A\0H@ (\x90 (\x88\xF9\v@ -\0\xE0AG\r\0 ,\0\xC7A\0H@ (\xC4 (\xBC\xF9\v ,\0\xBBA\0N\r\0 (\xB8 (\xB0\xF9\v  A\xD8j6\x98\f A\x98\fj\x95\v -\0\xA8\x07AF@ ,\0\x8F\x07A\0H@ (\x8C\x07 (\x84\x07\xF9\v@ (\x80\x07"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v ,\0\xFBA\0H@ (\xF8 (\xF0\xF9\v@ -\0\xC8AG\r\0 ,\0\xAFA\0H@ (\xAC (\xA4\xF9\v ,\0\xA3A\0N\r\0 (\xA0 (\x98\xF9\v  A\xC0j6\x98\f A\x98\fj\x95\v (\xB4\x07"E\r	  " (\xB8\x07"@  A\xD0lj!@ A\xD0k"\xCB  G\r\0\v (\xB4\x07!\v kA\xD0m6\xB8\x07 (\xBC\x07 \xF9\f	\v!\0 A\xD8j\x98\v -\0\xA8\x07AG\r\0 A\xC0j\x98\v A\xB4\x07j\xCC\f	\v!\0\v A\xC0j\xBD\v A\xB8\nj\x97\v A\x98\fj\xBD\f\v A\0:\0\x80	 A\0:\0\xC0\x07\v B\x007\xC8\r A\0;\xC0\r B\x007\xB8\r B\x007\xAC\r A\0:\0\xA8\r A\0:\0\xA0\r A\0:\0\xA8\f A\x006\xA0\f B\x007\x98\f B\x007\xD0\r B\x007\xD8\r B\x007\xE0\r B\x007\xE8\r B\x007\xF0\rA\xA4\xEEA\x006\0A\xF7\0 A\x98\fj (\x88	"  (\x8C	"A\xF8\0lj A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xF8\0 A\xA8\fj A\x98	j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\xA8\rj" /\xB0\n;  )\xA8\n7  )\xA0\n7\b  )\x98\n7\0@@ (\0"-\0<AF@ ,\0;A\0H\r  A0j"(\b6\xC8  )\x007\xC0\f\v A\x07:\0\xCB A\0:\0\xC7 A\x9F(\0\x006\xC0 A\xA2(\0\x006\0\xC3\f\v (4! (0!A\xA4\xEEA\x006\0A\xE4\0 A\xC0j  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0\f\v A\xC8\rj! ,\0\xD3\rA\0H@ (\xD0\r (\xC8\r\xF9\v  (\xC86\b  )\xC07\0 (\0! ("@  (Aj6\v  6\xD4\r (\xD8\r!  6\xD8\r@ E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v\x7F ,\0\xE7\rA\0H@ A	6\xE0\r (\xDC\r\f\v A	:\0\xE7\r A\xDC\rj\v"A\0:\0	 A\xE0-\0\0:\0\b A\xD8)\0\x007\0\0A\xA4\xEEA\x006\0 B\x007\xF0\r B\x007\xE8\rA\xF4\0 A\xF0j  A\x98\fjAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ,\0\xE7\rA\0H@ (\xE4\r (\xDC\r\xF9\v@ (\xD8\r"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v ,\0\xD3\rA\0H@ (\xD0\r (\xC8\r\xF9\v@ -\0\xA0\rAG\r\0 ,\0\x87\rA\0H@ (\x84\r (\xFC\f\xF9\v ,\0\xFB\fA\0N\r\0 (\xF8\f (\xF0\f\xF9\v  A\x98\fj6\xC0 A\xC0j\x95\v -\0\x80	AF@@ -\0\xC8\bAG\r\0 ,\0\xAF\bA\0H@ (\xAC\b (\xA4\b\xF9\v ,\0\xA3\bA\0N\r\0 (\xA0\b (\x98\b\xF9\v  A\xC0\x07j6\x98\f A\x98\fj\x95\v@ -\0\x90\nAG\r\0 ,\0\xF7	A\0H@ (\xF4	 (\xEC	\xF9\v ,\0\xEB	A\0N\r\0 (\xE8	 (\xE0	\xF9\v  A\x88	j6\x98\f A\x98\fj\x95@@@@@@ -\0\xB4E@  (\xF0"\v6 (\xF4! B\x007\xF0  6 (\xF8!\b A\x006\xF8 A\0:\0\x98 A\0:\0   \b6 A j!\x07 -\0\xF8"\nAF@ \x07 A\x80jA\xC8\0\xFC\n\0\0 A:\0\x98  (\xD06p  )\xC87h B\x007\xC8 A\x006\xD0 )\xD4!\r B\x007\xD4  \r7t (\xDC! A\x006\xDC  6|  )\xE07\x80  )\xE87\x88  -\0\xF0:\0\x90\v  /\x98;\xB8  )\x907\xB0  )\x887\xA8  )\x807\xA0 )\xA0!\r B\x007\xA0  \r7\xC0 (\xA8! A\x006\xA8  6\xC8  (\xAC"	6\xCC  (\xB0"\f6\xD0 B\x007\xAC  (\xBC6\xDC  )\xB47\xD4 A\x006\xBC B\x007\xB4  )\xC87\xE8  )\xC07\xE0 A\xD4j! A\xC0j! -\x008E@ A\xC0j! A\x80j! A\x006 \0 \v6\0 A\x006 \0 6 A\x006 \0A\0:\0\x88 \0A\0:\0 \0 \b6\b \n@ \0Aj \x07A\xC8\0\xFC\n\0\0 \0 (p6` \0 )h7X B\x007h A\x006p \0 (|6l \0 )t7d A\x006| B\x007t \0 )\x807p \0 )\x887x \0 -\0\x90:\0\x80 \0A:\0\x88\v \0 /;\xA8 \0 )7\xA0 \0 )\b7\x98 \0 )\x007\x90 \0 (\b6\xB8 \0 )\x007\xB0 B\x007\0 A\x006\b \0 \f6\xC0 \0 	6\xBC B\x007\xCC \0 (\b6\xCC \0 )\x007\xC4 B\x007\0 A\x006\b \0 )\b7\xD8 \0 )\x007\xD0\f\v@@ Aj\xB3@A\xA4\xEEA\x006\0A\xF9\0 A\xC0j  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r -\0\x98!\n (!\b (! (!\v\f\v A\0:\0\xF0 A\0:\0\xC0\v A\xE0j! A\xA0j!	  \v6\x98\f B\x007  6\x9C\f A\x006 A\0:\0\xA0\r A\0:\0\xA8\f  \b6\xA0\f \nAq@ A\xA8\fj \x07A\xC8\0\xFC\n\0\0 A:\0\xA0\r  (p6\xF8\f  )h7\xF0\f B\x007h A\x006p )t!\r B\x007t  \r7\xFC\f (|! A\x006|  6\x84\r  )\x807\x88\r  )\x887\x90\r  -\0\x90:\0\x98\r\v  	/;\xC0\r  	)7\xB8\r  	)\b7\xB0\r  	)\x007\xA8\r  (\b6\xD0\r  )\x007\xC8\r B\x007\0 A\x006\b  )\xCC7\xD4\r B\x007\xCC  (\b6\xE4\r  )\x007\xDC\r B\x007\0 A\x006\b  )\b7\xF0\r  )\x007\xE8\r@ (\0"-\0<AF@ ,\0;A\0H\r  A0j"(\b6\xE0  )\x007\xD8\f\v A\x07:\0\xE3 A\0:\0\xDF A\x9F(\0\x006\xD8 A\xA2(\0\x006\0\xDB\f\v (4! (0!A\xA4\xEEA\x006\0A\xE4\0 A\xD8j  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!\0\f\v!\0\f\v@@ (\0"-\0<AF@ ,\0;A\0H\r  A0j"(\b6\xA0\f  )\x007\x98\f\f\v A\x07:\0\xA3\f A\0:\0\x9F\f A\x9F(\0\x006\x98\f A\xA2(\0\x006\0\x9B\f\f\v (4! (0!A\xA4\xEEA\x006\0A\xE4\0 A\x98\fj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0!\0\f\v@@ (\xB8 ,\0\xBF" A\0H"\x1BAG\r\0 (\xB4 A\xB4j \x1B"(\0\0A\xF4\xE4\xBD\x9Bs -\0A\xE1\0sr\r\0 (\xA4 ,\0\xAB" A\0H"\x1B" (\x9C\f ,\0\xA3\f" A\0H"\x1BF@ (\xA0 A\xA0j \x1B (\x98\f A\x98\fj \x1B \xEFE\r\vA\xA4\xEEA\x006\0A\xE1\0 A\xF0jA\xE9\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v ,\0\xA3\fA\0H@ (\xA0\f (\x98\f\xF9\v (\xF0! A\x006\xF0 \0 6\0 (\xF4! A\x006\xF4 \0 6 (\xF8! A\x006\xF8 \0A\0:\0\x88 \0A\0:\0 \0 6\b -\0\xF8AF@ \0Aj A\x80jA\xC8\0\xFC\n\0\0 \0 (\xD06` \0 )\xC87X B\x007\xC8 A\x006\xD0 \0 (\xDC6l \0 )\xD47d A\x006\xDC B\x007\xD4 \0 )\xE07p \0 )\xE87x \0 -\0\xF0:\0\x80 \0A:\0\x88\v \0 /\x98;\xA8 \0 )\x907\xA0 \0 )\x887\x98 \0 )\x807\x90 \0 (\xA86\xB8 \0 )\xA07\xB0 A\x006\xA8 B\x007\xA0 \0 (\xAC6\xBC \0 (\xB06\xC0 B\x007\xAC \0 (\xBC6\xCC \0 )\xB47\xC4 B\x007\xB4 A\x006\xBC \0 )\xC87\xD8 \0 )\xC07\xD0\f\v!\0 ,\0\xA3\fA\0N\r (\xA0\f (\x98\f\xF9\f\vA\xA4\xEEA\x006\0A\xFA\0 \0 A\x98\fj A\xD8j A\xC0jA\0 -\0\xF0\x1BA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG@ ,\0\xE3A\0H@ (\xE0 (\xD8\xF9\v ,\0\xE7\rA\0H@ (\xE4\r (\xDC\r\xF9\v@ (\xD8\r"\0E\r\0 \0 \0("Ak6 \r\0 \0 \0(\0(\b\0\0 \0\x90\v ,\0\xD3\rA\0H@ (\xD0\r (\xC8\r\xF9\v@ -\0\xA0\rAG\r\0 ,\0\x87\rA\0H@ (\x84\r (\xFC\f\xF9\v ,\0\xFB\fA\0N\r\0 (\xF8\f (\xF0\f\xF9\v  A\x98\fj6\xD8 A\xD8j\x95 -\0\xF0AF@@ -\0\xC8AG\r\0 ,\0\xAFA\0H@ (\xAC (\xA4\xF9\v ,\0\xA3A\0N\r\0 (\xA0 (\x98\xF9\v  A\xC0j6\xD8 A\xD8j\x95\v ,\0\xDFA\0N\r (\xDC (\xD4\xF9\f\v!\0 ,\0\xE3A\0N\r\0 (\xE0 (\xD8\xF9\v A\x98\fj\x98 A\xC0j\xB6\v Aj\x98\v A\xF0j\x98 \0\0\v@ (\xD0"\0E\r\0 \0 \0("Ak6 \r\0 \0 \0(\0(\b\0\0 \0\x90\v ,\0\xCBA\0H@ (\xC8 (\xC0\xF9\v@ -\0\x98AG\r\0 ,\0\x7FA\0H@ (| (t\xF9\v ,\0sA\0N\r\0 (p (h\xF9\v  Aj6\x98\f A\x98\fj\x95 ,\0\xBFA\0N\r\0 (\xBC (\xB4\xF9\v@ (\xB0"\0E\r\0 \0 \0("Ak6 \r\0 \0 \0(\0(\b\0\0 \0\x90\v ,\0\xABA\0H@ (\xA8 (\xA0\xF9\v@ -\0\xF8AG\r\0 ,\0\xDFA\0H@ (\xDC (\xD4\xF9\v ,\0\xD3A\0N\r\0 (\xD0 (\xC8\xF9\v  A\xF0j6\x98\f A\x98\fj\x95 A\xD0j$\0\v\v!\0 A\x98\fj\x98\v#\0Ak"$\0 A\xC0\x07j"-\0\xC0AF@@ -\0\x88AG\r\0 ,\0oA\0H@ (l (d\xF9\v ,\0cA\0N\r\0 (` (X\xF9\v  6\f A\fj\x95\v Aj$\0\v A\x88	j\xBD \0\0\v\xC8\x7F~|#\0A0k"$\0  \0(6  \0)7  \0)\b7\b  \0)\x007\0 B\x007 A\x006$ Aj" \0("  \0( "A0lj \x91 \xAC"\x07B| \x005 "\b \x07 \bS\x1B!\x07 A\0 A\0J\x1B"\xAD!\b ("!   ( "\x7F  A0lj!@ A\fk(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v Ak(\0"@ AkA\x006\0 Ak(\0 \xF9\v  A0k"G\r\0\v ( \vkA0m6 @ \x07 \bU@ \0(!A\xA4\xEEA\x006\0A\xFB\0   A0l"j  \x07\xA7A0l"j  kA0mA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0 \x9E!	A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0  6, A,j\x8E A0j$\0 	\v!  6, A,j\x8E \0\v\xA8\x7F|#\0A\x80k"$\0 A\x006\\ B\x007T@@@@@@ ("@ (\0" A\xF8\0lj!	A\0!@ +\0!\n +\b!\v +!\f -\0`!\x07 A\0:\0@ D\0\0\0\0\0\0\0\0 \f \x07\x1B98  \v90  \n9(   \bAtj"6l (\\!\x07  A\xD4\0j6x  A(j6t  A\xEC\0j6p \x7F \x07 \bG@  )@7  )87  )07\b  )(7\0 A j\f\vA\xA4\xEEA\x006\0A\xFD\0 A\xF0\0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (l\v (T"kAu"\b6X A\xF8\0j" 	G\r\0\v\v \0+\x90!\nA\xA4\xEEA\x006\0A\xFE\0 A\xE0\0j \0A\xE8\0j" A\xD4\0j \nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (T"@ A\x006X (\\ \xF9\v -\0\x90!A\xA4\xEEA\x006\0A\xFF\0 A(j  A\xE0\0j A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A:\0$  6  A:\0  6A\xA4\xEEA\x006\0  ) 7  )7\bA\xF1\0 \0A@k A(j Aj A\bj!\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  A\xC4\0j6p A\xF0\0j\x8E (`"@ A\x006d (h \xF9\v A\x80j$\0 \n\v! (T"E\r A\x006X (\\ \xF9\f\v! (T"E\r A\x006X (\\ \xF9 \0\v!\f\v!  A\xC4\0j6p A\xF0\0j\x8E\v (`"E\r\0 A\x006d (h \xF9 \0\v \0\v\xA1\x7F@ \0-\0x" -\0xF@ E\r \0 A\xC8\0\xFC\n\0\0 \0A\xC8\0j! \0,\0SA\0H@ \0(P \0(H\xF9 A\x006\b B\x007\0\v  A\xC8\0j"(\b6\b  )\x007\0 A\0:\0H A\0:\0S \0A\xD4\0j! \0,\0_A\0H@ \0(\\ \0(T\xF9 A\x006\b B\x007\0\v  (\\6\b  )T7\0 A\0:\0_ A\0:\0T \0 -\0p:\0p \0 )h7h \0 )`7`\v @ \0,\0_A\0H@ \0(\\ \0(T\xF9\v \0,\0SA\0H@ \0(P \0(H\xF9\v \0A\0:\0x\v \0 A\xC8\0\xFC\n\0\0 \0 (P6P \0 )H7H B\x007H A\x006P \0 (\\6\\ \0 )T7T A\x006\\ B\x007T \0 )`7` \0 )h7h \0 -\0p:\0p \0A:\0x\v\v\xF9\x7F#\0A\x80k"$\0 \0A\x006\b \0B\x007\0@@@@@ (\0"-\0<AF@ ,\0;A\0H\r  A0j"(\b6\xE8  )\x007\xE0\f\v A\x07:\0\xEB A\0:\0\xE7 A\x9F(\0\x006\xE0 A\xA2(\0\x006\0\xE3\f\v (4!\x07 (0!A\xA4\xEEA\x006\0A\xE4\0 A\xE0j  \x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0!\f\v B\x007\xC0 A\0;\xB8 B\x007\xB0 B\x007\xA4 A\0:\0\xA0 A\0:\0\x98 A\0:\0\xA0 A\x006\x98 B\x007\x90 B\x007\xC8 B\x007\xD0 A:\0\xD8 (\0! (!\x07A\xA4\xEEA\x006\0A\xF7\0 A\x90j   \x07A\xF8\0lj \x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@ AF\r\0A\xA4\xEEA\x006\0A\xF8\0 A\xA0j Aj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 A\xC0j!\x07 A\xA0j" /\xA8;  )\xA07  )\x987\b  )\x907\0 ,\0\xEB!@ ,\0\xCBA\0H@A\xA4\xEEA\x006\0A\x80 \x07 (\xE0 A\xE0j A\0H"\b\x1B (\xE4  \b\x1BA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v A\0H@A\xA4\xEEA\x006\0A\x81 \x07 (\xE0 (\xE4A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v \x07 (\xE86\b \x07 )\xE07\0\v (\0! ("\x07@ \x07 \x07(Aj6\v  6\xCC (\xD0!  \x076\xD0@ E\r\0  ("\x07Ak6 \x07\r\0  (\0(\b\0\0 \x90\v  :\0\xD8  6\xD4  \0(\0 \0("A\xD0lj"\b6\xD8 \0(\b!\x07  \x006  A\x90j6\f  A\xD8j6\b  \x07G@A\xA4\xEEA\x006\0A\x82 \b A\x90j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@! \0 \b \0(\0kA\xD0m6\f\v  (\xD8A\xD0j6\xD8\f\vA\xA4\xEEA\x006\0A\x83 A\bj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f\v \0 (\xD8 \0(\0kA\xD0m6A\xA4\xEEA\x006\0A\x84 A\xD8j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ -\0\x88AG\r B\x007\xB8 A\0;\xB0 B\x007\xA8 B\x007\x9C A\0:\0\x98 A\0:\0\x90 A\0:\0 A\x006 B\x007\b B\x007\xC0 B\x007\xC8A\xA4\xEEA\x006\0 (\xDC! (\xD8! A:\0\xD0A\xF7\0 A\bj   A\xF8\0lj A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AF\r\0A\xA4\xEEA\x006\0A\xF8\0 Aj A\xE8j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 A\xB8j! A\x98j" /\x80;  )\xF87  )\xF07\b  )\xE87\0 ,\0\xEB!@ ,\0\xC3A\0H@A\xA4\xEEA\x006\0A\x80  (\xE0 A\xE0j A\0H"\x07\x1B (\xE4  \x07\x1BA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v A\0H@A\xA4\xEEA\x006\0A\x81  (\xE0 (\xE4A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v  (\xE86\b  )\xE07\0\v (\0! ("@  (Aj6\v  6\xC4 (\xC8!  6\xC8@ E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v  :\0\xD0  Aj6\xCC  \0(\0 \0("A\xD0lj"6\xEC \0(\b!  \x006\xF8  A\bj6\xF4  A\xECj6\xF0  G@A\xA4\xEEA\x006\0A\x82  A\bj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@! \0  \0(\0kA\xD0m6\f\v  (\xECA\xD0j6\xEC\f\vA\xA4\xEEA\x006\0A\x83 A\xF0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\v A\bj\xCB A\xD8j\xB6\f\v!\v A\x90j\xCB ,\0\xEBA\0N\r\0 (\xE8 (\xE0\xF9\v \0\xCC \0\v \0 (\xEC \0(\0kA\xD0m6@ (\xC8"\0E\r\0 \0 \0("Ak6 \r\0 \0 \0(\0(\b\0\0 \0\x90\v ,\0\xC3A\0H@ (\xC0 (\xB8\xF9\v@ -\0\x90AG\r\0 ,\0wA\0H@ (t (l\xF9\v ,\0kA\0N\r\0 (h (`\xF9\v  A\bj6\xF0 A\xF0j\x95 -\0\x88AG\r\0@ -\0\xE0AG\r\0 ,\0\xC7A\0H@ (\xC4 (\xBC\xF9\v ,\0\xBBA\0N\r\0 (\xB8 (\xB0\xF9\v  A\xD8j6\b A\bj\x95\v@ (\xD0"\0E\r\0 \0 \0("Ak6 \r\0 \0 \0(\0(\b\0\0 \0\x90\v ,\0\xCBA\0H@ (\xC8 (\xC0\xF9\v@ -\0\x98AG\r\0 ,\0\xFFA\0H@ (\xFC (\xF4\xF9\v ,\0\xF3A\0N\r\0 (\xF0 (\xE8\xF9\v  A\x90j6\b A\bj\x95 ,\0\xEBA\0H@ (\xE8 (\xE0\xF9\v A\x80j$\0\v\xB9\r\x7F|~#\0A\xD0k"$\0@ ("@ (\0" A\xD0lj!@   (\xB0 (\xB4\xC3"\b +\xB8"	D\x9A\x99\x99\x99\x99\x99\xA9\xBF\xA0f@ B\x007\x90 A\0;\x88 B\x007\x80 B\x007\xF4 A\0:\0\xF0 A\0:\0\xE8 A\0:\0\xF0 A\x006\xE8 B\x007\xE0 B\x007\x98 B\x007\xA0 B\x007\xA8 B\x007\xB0 B\x007\xB8 A:\0\xC0 B\x007\xB0 A\0;\xA8 B\x007\xA0 B\x007\x94 A\0:\0\x90 A\0:\0\x88 A\0:\0 A\x006\b B\x007\0 B\x007\xB8 B\x007\xC0 B\x007\xC8 B\x007\xD0 B\x007\xD8@@@  F"E@ (\0! (!A\xA4\xEEA\x006\0A\xF7\0    A\xF8\0lj A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\xF8\0 Aj Aj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 A\x90j" /\xA8;  )\xA07  )\x987\b  )\x907\0 \r A\xB0j! A\xB0j! ,\0\xBB! ,\0\xBBA\0H@ (\xB0! (\xB4!\x07A\xA4\xEEA\x006\0A\x80    A\0H"\x1B \x07  \x1BA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v A\0N\r (\xB4! (\xB0!A\xA4\xEEA\x006\0A\x81   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v! \x98 A\xE0j\x98 \0\v  (\b6\b  )\x007\0\v (\xBC! (\xC0"@  (Aj6\v  6\xBC (\xC0!  6\xC0@ E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v (\xC4!\x7F ,\0\xCFA\0H@ A6\xC8 (\xC4\f\v A:\0\xCF A\xC4j\v"A\0:\0 A\x99A\x9D \x1B"-\0:\0  (\0\x006\0\0  \b9\xD8  	9\xD0 A\xE0j \xC9 ,\0\xCFA\0H@ (\xCC (\xC4\xF9\v@ (\xC0"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v ,\0\xBBA\0H@ (\xB8 (\xB0\xF9\v@ -\0\x88AG\r\0 ,\0oA\0H@ (l (d\xF9\v ,\0cA\0N\r\0 (` (X\xF9\v A\x90j! A\xF0j!  6\xCC A\xCCj\x95  -\0\xC8":\0\xC0 (\xE0! A\x006\xE0 \0 6\0 (\xE4! A\x006\xE4 \0 6 (\xE8! A\x006\xE8 \0A\0:\0\x88 \0A\0:\0 \0 6\b -\0\xE8"AF@ \0Aj A\xF0jA\xC8\0\xFC\n\0\0 \0 (\xC06` \0 )\xB87X B\x007\xB8 A\x006\xC0 \0 (\xCC6l \0 )\xC47d A\x006\xCC B\x007\xC4 \0 )\xD07p \0 )\xD87x \0 -\0\xE0:\0\x80 \0A:\0\x88\v \0 /;\xA8 \0 )7\xA0 \0 )\b7\x98 \0 )\x007\x90 \0 (\b6\xB8 \0 )\x007\xB0 B\x007\0 A\x006\b \0 (\x9C6\xBC \0 (\xA06\xC0 B\x007\x9C \0 (\xAC6\xCC \0 )\xA47\xC4 A\x006\xAC B\x007\xA4 \0 )\xB87\xD8 )\xB0!\n \0 :\0\xE0 \0A:\0\xE8 \0 \n7\xD0@ E\r\0 ,\0\xCFA\0H@ (\xCC (\xC4\xF9\v ,\0\xC3A\0N\r\0 (\xC0 (\xB8\xF9\v  A\xE0j6\0 \x95\f\v A\xD0j" G\r\0\v\v \0A\0:\0\xE8 \0A\0:\0\0\v A\xD0j$\0\v\xAB\x7F#\0A\xF0k"$\0@@@@@@ (\xAC"@ -\x004AqE\r\v \0 \xCA\f\v (\0! \0 \xCA!\0A\xA4\xEEA\x006\0A\xE3\0 A\bj   \x1B A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\x85 A\xB8j  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0\xDB \0 (\xB86\0 \0 (\xBC6 \0 (\xC06\b A\x006\xC0 B\x007\xB8A\xA4\xEEA\x006\0 \0Aj A\xC8j\xC4A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 /\xE0;\xA8 \0 )\xD87\xA0 \0 )\xD07\x98 \0 )\xC87\x90@ -\0\xC0AG\r\0 ,\0\xA7A\0H@ (\xA4 (\x9C\xF9\v ,\0\x9BA\0N\r\0 (\x98 (\x90\xF9\v  A\xB8j6\xEC A\xECj\x95@ -\0\x90AG\r\0 ,\0wA\0H@ (t (l\xF9\v ,\0kA\0N\r\0 (h (`\xF9\v  A\bj6\xEC A\xECj\x95\v A\xF0j$\0\v!\f\v! A\bj\xBD\v \0\x98 \0\vA\0d\0\v\xF9	\x7F#\0A\x90k"$\0 A\0:\0\x88 A\0:\0\x80 AjA\0A\xE2\0\xFC\v\0 Aj!\f A\xEC\0j!	 A\xE0\0j!@@@\x7F@@ -\0\x88AF@ Aj \fA\xC8\0\xFC\n\0\0@@ ,\0cA\0H@ (\\! (X!\x07A\xA4\xEEA\x006\0A\x81  \x07 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b A\xE4\0j! ,\0o!\x07 ,\0wA\0N\r (d!\b (h!\nA\xA4\xEEA\x006\0A\x80 	 \b  \x07A\0H"\v\x1B \n \x07 \v\x1BA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\b\v  A\xD8\0j"(\b6\b  )\x007\0 ,\0oA\0H\r A\xE4\0j!\f\v \x07A\0N\r\v (h! (d!\x07A\xA4\xEEA\x006\0A\x81 	 \x07 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v (E\r Aj (\0"A\xC8\0\xFC\n\0\0@  AjF\r\0@@@ ,\0SA\0H@ (L!\x07 (H!\bA\xA4\xEEA\x006\0A\x81  \b \x07A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AG\r\f	\v  A\xC8\0j"\x07(\b6\b  \x07)\x007\0 ,\0_A\0H\r A\xD4\0j!\x07\f\v A\xD4\0j!\x07 ,\0_!\b ,\0wA\0H@ (T!\n (X!\vA\xA4\xEEA\x006\0A\x80 	 \n \x07 \bA\0H"\x07\x1B \v \b \x07\x1BA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\b\f\v \bA\0N\r\v (X!\x07 (T!\bA\xA4\xEEA\x006\0A\x81 	 \b \x07A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\f\v 	 \x07(\b6\b 	 \x07)\x007\0\v A\xE0\0j\f\v 	 (\b6\b 	 )\x007\0\v A\xF0\0j\v! A\xF8\0j"\x07 -\0:\0 \x07 )\b7\b \x07 )\x007\0\v B\x007  +\xA09 @\x7F@@@@@@ (d"\b ,\0k" A\0H"\x07\x1BAG\r\0 (`  \x07\x1B(\0\0A\xE1\xD8\xD1\x8BG\r\0 A:\0 A\0:\0\r A\xFB(\0\x006\b A\xFF-\0\0:\0\f\f\v \x07E@  (\b6  )\x007\b\f\vA\xA4\xEEA\x006\0A\xE4\0 A\bj (` \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r -\0k!\v \xC0A\0N\r\0 (h (`\xF9\v  (6\b  )\b7\0A\xA4\xEEA\x006\0A\xEE\0 	A\xB6\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\0;x -\0\x88AF@ A\0:\0\x88\v  9H \0B\x007\xB0 \0A\0;\xA8 \0B\x007\xA0 \0B\x007\x94 \0A\0:\0\x90 \0A\0:\0\x88 \0A\0:\0 \0A\x006\b \0B\x007\0 \0B\x007\xB8 \0B\x007\xC0 \0B\x007\xC8 \0B\x007\xD0 \0B\x007\xD8 \0 G@ (\0! (!A\xA4\xEEA\x006\0A\xF7\0 \0   A\xF8\0lj A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\xF8\0 \0Aj" \f\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0A\x90j" /\xA8;  )\xA07  )\x987\b  )\x907\0A\xA4\xEEA\x006\0A\x86 \0A AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\x87  Aj\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\0:\0\0 (\0"-\0<AF@ ,\0;A\0H\r  A0j"(\b6  )\x007\b\f\v A\x07:\0 A\0:\0 A\x9F(\0\x006\b A\xA2(\0\x006\0\v\f\v!\f\v\f\v (4! (0!A\xA4\xEEA\x006\0A\xE4\0 A\bj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v! \0\x98\f\v \0A\xB0j! \0,\0\xBBA\0H@ \0(\xB8 \0(\xB0\xF9\v  (6\b  )\b7\0 (\0! ("@  (Aj6\v \0 6\xBC \0(\xC0! \0 6\xC0@ E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v\x7F \0,\0\xCFA\0H@ \0A6\xC8 \0(\xC4\f\v \0A:\0\xCF \0A\xC4j\v"A\0:\0 A\xE6\xD2\x8D\x8B6\0\0 \0 9\xD8 \0 9\xD0 ,\0wA\0H@ (t (l\xF9\v ,\0kA\0H@ (h (`\xF9\v A\x90j$\0\v!\v Aj\xBE \0\v\xBA\x7F~ \0\xDB \0 (\x006\0 \0 (6 \0 (\b6\b A\x006\b B\x007\0A\xA4\xEEA\x006\0 \0Aj Aj\xC4A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ \0 /\xA8;\xA8 \0 )\xA07\xA0 \0 )\x987\x98 \0 )\x907\x90 A\xB0j! \0A\xB0j! \0,\0\xBBA\0H@ \0(\xB8 \0(\xB0\xF9 A\x006\b B\x007\0\v  (\b6\b  )\x007\0 A\0:\0\xB0 A\0:\0\xBB )\xBC! B\x007\xBC \0(\xC0! \0 7\xBC@ E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0A\xC4j! \0,\0\xCFA\0H@ \0(\xCC \0(\xC4\xF9 A\x006\b B\x007\0\v  (\xCC6\b  )\xC47\0 A\0:\0\xCF A\0:\0\xC4 \0 )\xD87\xD8 \0 )\xD07\xD0\vA\0d\0\v\x80\x7F#\0Ak"$\0 \0 \xBA!\0A\xA4\xEEA\x006\0A\xE5\0 \0Aj Aj\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@!  \x006\f A\fj\x95 \0\v \0 /\xA8;\xA8 \0 )\xA07\xA0 \0 )\x987\x98 \0 )\x907\x90 \0A\xB0j!@@@@ ,\0\xBBA\0N@  A\xB0j"(\b6\b  )\x007\0\f\v (\xB4! (\xB0!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0 (\xBC6\xBC \0 (\xC0"6\xC0 @  (Aj6\v \0A\xC4j!@ ,\0\xCFA\0N@  A\xC4j"(\b6\b  )\x007\0\f\v (\xC8! (\xC4!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0 )\xD87\xD8 \0 )\xD07\xD0 Aj$\0 \0\v!\f\v! \0A\xBCj\x94 \0,\0\xBBA\0N\r\0 \0(\xB8 \0(\xB0\xF9\v \0\xBD \0\v\xB1\x7F#\0Ak"$\0@ \0(\xC0"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0,\0\xBBA\0H@ \0(\xB8 \0(\xB0\xF9\v@ \0-\0\x88AG\r\0 \0,\0oA\0H@ \0(l \0(d\xF9\v \0,\0cA\0N\r\0 \0(` \0(X\xF9\v  \x006\f A\fj\x95 Aj$\0\vZ\x7F \0(\0"@ \0 " \0("@  A\xD0lj!@ A\xD0k"\xCB  G\r\0\v \0(\0!\v kA\xD0m6 \0(\b \xF9\v\v\x9E\x7F#\0Ak"$\0@@ \0(\b O@ \0(\0! \0(" I@ A\bj   A\xF8\0lj \xDF (\b! \0(\0! \0(!A\xA4\xEEA\x006\0A\xE8\0 \0    A\xF8\0lj"!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@! \0  \0(\0kA\xF8\0m6 \0\v \0  \0(\0kA\xF8\0m6\f\v A\bj   \xDF (\f" \0(\0" \0(A\xF8\0lj"G@@ Ak,\0\0A\0H@ Ak(\0 A$k(\0\xF9\v A%k,\0\0A\0H@ A(k(\0 A0k(\0\xF9\v  A\xF8\0k"G\r\0\v \0(\0!\v \0  kA\xF8\0m6\f\v \0\xDB A\xA3\xC4\x88O\rA\xA2\xC4\x88 \0(\b"At"   I\x1B A\x91\xA2\xC4\bO\x1B"A\xA3\xC4\x88O\r A\xF8\0l\x91! \0 6\b \0A\x006 \0 6\0A\xA4\xEEA\x006\0A\xE8\0 \0   !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@! \0  \0(\0kA\xF8\0m6 \0\v \0  \0(\0kA\xF8\0m6\v Aj$\0\vO\0\v\xF4\x7F@ \0-\0x" -\0xF@ E\r \0 A\xC8\0\xFC\n\0\0@ \0 F\r\0 A\xC8\0j! \0A\xC8\0j! ,\0S!@ \0,\0SA\0H@  (H  A\0H"\x1B (L  \x1B\xB1\f\v A\0H@  (H (L\xB2\f\v  (\b6\b  )\x007\0\v A\xD4\0j! \0A\xD4\0j! ,\0_! \0,\0_A\0H@  (T  A\0H"\x1B (X  \x1B\xB1\f\v A\0H@  (T (X\xB2\f\v  (\b6\b  )\x007\0\v \0 -\0p:\0p \0 )h7h \0 )`7`\v @ \0,\0_A\0H@ \0(\\ \0(T\xF9\v \0,\0SA\0H@ \0(P \0(H\xF9\v \0A\0:\0x\v \0 A\xC8\0\xFC\n\0\0 \0A\xC8\0j!@ ,\0SA\0N@  A\xC8\0j"(\b6\b  )\x007\0\f\v  (H (L\xAF\v \0A\xD4\0j!@ ,\0_A\0N@  A\xD4\0j"(\b6\b  )\x007\0\f\v (X! (T!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0! \0,\0SA\0H@ \0(P \0(H\xF9\v \0\v \0 -\0p:\0p \0 )h7h \0 )`7` \0A:\0x\v\v\xE7\x7F~#\0A\xE0k"$\0@@ (\0"\x07E\r\0@ \x07-\0<AF@ \x07,\0;A\0N@  \x07A0j"\x07(\b60  \x07)\x007(\f\v A(j \x07(0 \x07(4\xAF\f\v A\x07:\x003 A\0:\0/ A\x9F(\0\x006( A\xA2(\0\x006\0+\v (, ,\x003"\x07 \x07A\0H\x1B"\n \0(\xB4 \0,\0\xBB"\b \bA\0H\x1BF@ (( A(j \x07A\0H\x1B \0(\xB0 \0A\xB0j \bA\0H\x1B \n\xEFE!	\v \x07A\0H@ (0 ((\xF9\v 	\r\0 A(j (\0 A\bj\xB2  )\0"\f7  )\0!\vA\xA4\xEEA\x006\0  \v7  \f7  \v7\bA\x88 \0 A(j   Aj A\bj A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r@ -\0\xB0AG\r\0 ,\0\x97A\0H@ (\x94 (\x8C\xF9\v ,\0\x8BA\0N\r\0 (\x88 (\x80\xF9\v  A(j6\xDC A\xDCj\x95\v A\xE0j$\0\v!\0 A(j\xBD \0\0\v\x80\x7F|~#\0A\xE0\0k"	$\0 \0A\xC4j!\x07@@@@ \0(\xC8 \0,\0\xCF"\b \bA\0H"\n\x1BAk\0\v \x07(\0 \x07 \n\x1B"\x07)\0\0B\xF3\xCA\xB5\x83\xF2\xCC\xDC\xB0\xF6\0\x85 \x071\0\bB\xE5\0\x85\x84P\r\f\v \x07(\0 \x07 \bA\0H\x1B"\x07(\0\0A\xF0\xC2\xCD\x9B\x07s \x07Aj"\b-\0\0A\xE1\0sr\r \x07(\0\0A\xF0\xC2\xCD\x9B\x07s \b-\0\0A\xE1\0srE!\v )\0! )\0! 	A\xD0\0j \0\xD1A\xA4\xEEA\x006\0A\x89 	A4j \rA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0@@@@@@@ \x07AG@A\xA4\xEEA\x006\0A\x8A 	A@k 	A\xD0\0j 	A4jD\0\0\0\0\0\0\0@A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r 	(4"\x07@ 	A\x0068 	(< \x07\xF9\v 	(P"\x07@ 	A\x006T 	(X \x07\xF9\v 	(D"\rA!\x07\f\x07\v!\x07\f\v!\x07 	(4"\bE\r\0 	A\x0068 	(< \b\xF9\v 	(P"\bE\r 	A\x006T 	(X \b\xF9 \x07\0\v 	B\x0078 	 	A8j"\r64 	 7( 	 7 A\xA4\xEEA\x006\0 	 7\b 	 7\0A\x8B 	A0j 	A\bj 	 \x1B!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0@@@ \x07AG@ 	A\x006 	B\x007 	(D"\bE\r 	(@"\x07 \bA\xC8\0lj!A\0!\nA\0!\b@ 	 \b \nAtj"\b6L 	(! 	 \x076T 	 	Aj6X 	 	A\xCC\0j6P 	\x7F  \nG@ \b \x07)7 \b \x07)7 \b \x07)\b7\b \b \x07)\x007\0 \bA j\f\vA\xA4\xEEA\x006\0A\x8C 	A\xD0\0j\bA\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAF\r 	(L\v 	("\bk"Au"\n6 \x07-\0@E@ 	  \bj"\b6L 	(!\v 	 \x07A j"6T 	 	Aj6X 	 	A\xCC\0j6P 	\x7F \n \vG@ \b )7 \b )7 \b )\b7\b \b )\x007\0 \bA j\f\vA\xA4\xEEA\x006\0A\x8C 	A\xD0\0j\bA\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAF\r 	(L\v 	("\bkAu"\n6\v \x07A\xC8\0j"\x07 G\r\0\v \nE\r \b \b \nAtjA> \ngAtkA\xD3 	("\x07E\r 	(" \x07Atj!\f@ -\0!\n +!@@ 	(8"\x07E\r\0@@A\x7FAA\x81\x7FA\0  \x07+"b\x1B  d\x1B  c\x1B"\bE@ \nA\xFFq"\b \x07-\0"K  \bKk!\b\v \bAG@ \bA\xFFqA\xFFG\r \x07(\0"\x07\r\f\v \x07("\x07\r\f\v\v \x07 \rG\r\vA\xA4\xEEA\x006\0A\x8D   \nAq!\vA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r \r"!\x07@ 	(8"\bE\r\0@A\x7FAA\x81\x7FA\0  \b"\x07+"b\x1B  d\x1B  c\x1B"\bE@ \nA\xFFq"\b \x07-\0"K  \bKk!\b\v \bAG@ \bA\xFFqA\xFFG\r \x07! \x07(\0"\b\r\f\v \x07("\b\r\0\v \x07Aj!\vA\xA4\xEEA\x006\0AA(\0!\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \b \v6  \b \n:\0 \b 9 \b \x076\b \bB\x007\0  \b6\0 	(4(\0"\x07@ 	 \x0764\v 	(8 \b` 	 	(<Aj6<\v A j" \fG\r\0\v\f\v!\x07\f\v 	(D"\x07E@A!\x07\f\v 	(@" \x07A\xC8\0lj!A\0!@ -\0!\n +!@@ 	(8"\x07E\r\0@A\x7FAA\x81\x7FA\0  \x07+"b\x1B  d\x1B  c\x1B"\bE@ \nA\xFFq"\b \x07-\0"K  \bKk!\b\v \bAG@ \bA\xFFqA\xFFF@ \x07(\0"\x07\r\f\v \x07 \rF\r \x07( !\v\f\v \x07("\x07\r\0\v\vA\xA4\xEEA\x006\0A\x8D   \nAq!\vA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r \r"!\x07@ 	(8"\bE\r\0@A\x7FAA\x81\x7FA\0  \b"\x07+"b\x1B  d\x1B  c\x1B"\bE@ \nA\xFFq"\b \x07-\0"K  \bKk!\b\v \bAG@ \bA\xFFqA\xFFG\r \x07! \x07(\0"\b\r\f\v \x07("\b\r\0\v \x07Aj!\vA\xA4\xEEA\x006\0AA(\0!\bA\xA4\xEE(\0!\fA\xA4\xEEA\x006\0 \fAF\r \b \v6  \b \n:\0 \b 9 \b \x076\b \bB\x007\0  \b6\0 	(4(\0"\x07@ 	 \x0764\v 	(8 \b` 	 	(<Aj6<\v -\0@E@ -\0:!\n +0!@@ 	(8"\x07E\r\0@A\x7FAA\x81\x7FA\0  \x07+"b\x1B  d\x1B  c\x1B"\bE@ \nA\xFFq"\b \x07-\0"K  \bKk!\b\v \bAG@ \bA\xFFqA\xFFF@ \x07(\0"\x07\r\f\v \x07 \rF\r \x07( !\f\f\v \x07("\x07\r\0\v\vA\xA4\xEEA\x006\0A\x8D   \nAq!\fA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r \r"!\x07@ 	(8"\bE\r\0@A\x7FAA\x81\x7FA\0  \b"\x07+"b\x1B  d\x1B  c\x1B"\bE@ \nA\xFFq"\b \x07-\0"K  \bKk!\b\v \bAG@ \bA\xFFqA\xFFG\r \x07! \x07(\0"\b\r\f\v \x07("\b\r\0\v \x07Aj!\vA\xA4\xEEA\x006\0AA(\0!\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \b \f6  \b \n:\0 \b 9 \b \x076\b \bB\x007\0  \b6\0 	(4(\0"\x07@ 	 \x0764\v 	(8 \b` 	 	(<Aj6<\v \f j!\v \v j!  A\xC8\0j"G\r\0\v\f\v!\x07 	("\b@ 	A\x006 	( \b\xF9\v Y\v 	A4j\xD4 	(@"\bE\r\0 	A\x006D 	(H \b\xF9\v \x07\0\v  AjH!\x07  AjN!\v 	("\b@ 	A\x006 	( \b\xF9\v YA\xA4\xEEA\x006\0 	(8!\b 	 	A4j6P 	A\xD0\0j \b\xD5A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAG\r\0A\0d\0\v 	(@"\b@ 	A\x006D 	(H \b\xF9\v E\r\0 \x07E@ 	A\xD0\0j A\xE8\0j +\x90 +\x98\xA8@@ E\r\0 	-\0XAG\r\0   	(P 	(T\xC3! 	-\0XAG\r  \0+\xD0D\x9A\x99\x99\x99\x99\x99\xA9\xBF\xA0cE\r \0A\xB8\xB1\f\v \0+\xD8!\v \0 G@ \0 (\0"\x07 \x07 ("\bA\xF8\0lj \b\xCD\v \0Aj Aj\xCE \0 /\xA8;\xA8 \0 )\xA07\xA0 \0 )\x987\x98 \0 )\x907\x90@ (\0"\x07-\0<AF@ \x07,\0;A\0N@ 	 \x07A0j"\x07(\b6H 	 \x07)\x007@\f\v 	A@k \x07(0 \x07(4\xAF\f\v 	A\x07:\0K 	A\0:\0G 	A\x9F(\0\x006@ 	A\xA2(\0\x006\0C\v \0A\xB0j!\x07 \0,\0\xBBA\0H@ \0(\xB8 \0(\xB0\xF9 \x07A\x006\b \x07B\x007\0\v \x07 	(H6\b \x07 	)@7\0 (\0!\x07 ("\b@ \b \b(Aj6\v \0 \x076\xBC \0(\xC0!\x07 \0 \b6\xC0@ \x07E\r\0 \x07 \x07("\bAk6 \b\r\0 \x07 \x07(\0(\b\0\0 \x07\x90\v \0 9\xD8\f\v \r\0 \0A\xB8\xB1\v 	A\xE0\0j$\0\v\xC8\x7F#\0A@j"$\0 \0A\x006\b \0B\x007\0@@ ("@ A\x80\x80\x80\xC0\0O\r At\x91! \0 6\b \0 6\0 (\0" A\xF8\0lj!\x07@ A\0:\0" A\x80;   +\x009\b  +\b9  +9  (L ,\0S" A\0H"\x1BAF\x7F (H A\xC8\0j \x1B(\0\0A\xE1\xD8\xD1\x8BFA\0\v:\0   -\0`:\0!  -\0\x90:\0"   Atj"6, \0(\b!  \x0068  A\bj64  A,j60 \0\x7F  G@  ) 7  )7  )7\b  )\b7\0 A j\f\vA\xA4\xEEA\x006\0A\x8C A0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (,\v \0(\0"kAu"6 A\xF8\0j" \x07G\r\0\v\v A@k$\0\v! \0(\0"@ \0A\x006 \0(\b \xF9\v \0\vO\0\v\xE3\x07\x7F@ \0(\b"("Aj"A\x80\x80\x80\xC0\0I@ \0(!A\xFF\xFF\xFF? (\b"At"   K\x1B A\xFF\xFF\xFFO\x1B"\x7F A\x80\x80\x80\xC0\0O\r At\x91A\0\v!  At"\x07j" )7  )7  )\b7\b  )\x007\0 (\0! \x07@   \x07\xFC\n\0\0\v  6\b  6  6\0 @ \xF9\v \0(\0 A j6\0\vO\0\vf\0\v\xAD>\x7F|~#\0A k"$\0@@ Ak!\r A\xD0\0k! A\xE0\0k!\n A0k! A@j!\v A k!\b@ Aq!@@@@@@  \0"kAu"	\b\b\0\v Ak+\0 +cE\r\x07  )7  )7  )\b7\b  )\x007\0  A k"\0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0\f\x07\v A k! A j!\0 Ak"\x07+\0! +0" +cE@  cE\r\x07  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 +0 +cE\r\x07  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0\f\x07\v  c@  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\x07\v  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0 \x07+\0 +0cE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v A@k!\0 A j! +P!@ +0" +cE@  cE\r  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0 +0 +cE\r  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v  c@  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0\f\v  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0  +0cE\r\0  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0\v Ak+\0 +PcE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 A k"\x07(\06\0 \0 \x07)7 \0 \x07)\b7\b \0 \x07)\x007\0 \x07 )7 \x07 (\06\0 \x07 )\b7\b \x07 )\x007\0 +P +0cE\r  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0 +0 +cE\r  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v 	AL@  F A j" Fr!\0 Aq@ \0\r !\0@ !\x07 \0+0" \0+c@ \0)8! \0+(! \0+ !  \0)\b7\b  \0)7  \0(\06\0  \0)\x007\0@ " \0F\r\0@@  \0Ak+\0cE\r \0 \0A k"(\06\0 \0 )7 \0 )\b7\b \0 )\x007\0 "\0 G\r\0\v !\f\v \0!\v  9\0  9  \xA7"\0;  9\b  \0Av:\0\v \x07"\0A j" G\r\0\v\f\v \0\r@ !\x07 +0" +c@ +\b! +\0! )8! !\0@ \0" "\0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0A k!  \0Ak+\0c\r\0\v \0 9\0 \0 9 \0 \xA7"; \0 9\b \0 Av:\0\v \x07"A j" G\r\0\v\f\v E@  F\r 	AkAv"!\n@  \nAt"Ar"\0Atj!\x07@ 	 Aj"M@ \x07+!\f\v  Atj+" \x07+"  d"\x07\x1B!  \0 \x07\x1B!\0\v   \nAtj"+"cE@ +\b! +\0! )! \n!\f@@  \fAtj"\x07  \0Atj"(\06\0 \x07 )7 \x07 )\b7\b \x07 )\x007\0 \0 J\r\0  \0At"\fAr"\x07Atj!\b@ 	 \fAj"\fL@ \b+!\f\v  \fAtj+" \b+"  d"\b\x1B! \f \x07 \b\x1B!\x07\v \0!\f \x07!\0  cE\r\v\v  9\0  9  \xA7"\0;  9\b  \0Av:\0\v \nA\0J!\0 \nAk!\n \0\r\0\v@  )7  )7  )\b7\b  )\x007\0 	"AkAv!\nA\0!\x07 !@ \x07At"\fAr!\b  \x07Atj"	A j!\0@  \fAj"\x07L@ \b!\x07\f\v \x07 \b 	+0 	+Pc"\f\x1B!\x07 	A@k \0 \f\x1B!\0\v  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0! \x07 \nL\r\0\v@ A k" \0F@ \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0\f\v \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )\x007\0  )\b7\b  )7  (\06\0 \0 kA jAu"AH\r\0 \0+"  AkAv"\x07Atj"	+dE\r\0 \0+\b! \0+\0! \0)!@@ \0 	"(\06\0 \0 )7 \0 )\b7\b \0 )\x007\0 \x07E\r\0 !\0  \x07AkAv"\x07Atj"	+ c\r\v\v  9\0  9  \xA7"\0;  9\b  \0Av:\0\v Ak!	 AJ\r\0\v\f\v  	AtA`qj!\0 \r+\0!@ 	A\x81O@@ \0+" +cE@  cE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 \b(\06\0 \0 \b)7 \0 \b)\b7\b \0 \b)\x007\0 \b )7 \b (\06\0 \b )\b7\b \b )\x007\0 \0+ +cE\r  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0\f\v  c@  )7  )7  )\b7\b  )\x007\0  \b(\06\0  \b)7  \b)\b7\b  \b)\x007\0 \b )7 \b (\06\0 \b )\b7\b \b )\x007\0\f\v  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0 \r+\0 \0+cE\r\0  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 \b(\06\0 \0 \b)7 \0 \b)\b7\b \0 \b)\x007\0 \b )7 \b (\06\0 \b )\b7\b \b )\x007\0\v \0A k! A j!\x07 +\0!@ \0Ak"\f+\0" +0cE@  cE\r  )7  )7  )\b7\b  )\x007\0  \v(\06\0  \v)7  \v)\b7\b  \v)\x007\0 \v )7 \v (\06\0 \v )\b7\b \v )\x007\0 \f+\0 +0cE\r  \x07)7  \x07)7  \x07)\b7\b  \x07)\x007\0 \x07 (\06\0 \x07 )7 \x07 )\b7\b \x07 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v  c@  \x07)7  \x07)7  \x07)\b7\b  \x07)\x007\0 \x07 \v(\06\0 \x07 \v)7 \x07 \v)\b7\b \x07 \v)\x007\0 \v )7 \v (\06\0 \v )\b7\b \v )\x007\0\f\v  \x07)7  \x07)7  \x07)\b7\b  \x07)\x007\0 \x07 (\06\0 \x07 )7 \x07 )\b7\b \x07 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 +\0 \f+\0cE\r\0  )7  )7  )\b7\b  )\x007\0  \v(\06\0  \v)7  \v)\b7\b  \v)\x007\0 \v )7 \v (\06\0 \v )\b7\b \v )\x007\0\v \0A j!\x07 A@k!	 +\0!@ \0+0" +PcE@  cE\r  \x07)7  \x07)7  \x07)\b7\b  \x07)\x007\0 \x07 \n(\06\0 \x07 \n)7 \x07 \n)\b7\b \x07 \n)\x007\0 \n )7 \n (\06\0 \n )\b7\b \n )\x007\0 \0+0 +PcE\r  	)7  	)7  	)\b7\b  	)\x007\0 	 \x07(\06\0 	 \x07)7 	 \x07)\b7\b 	 \x07)\x007\0 \x07 )7 \x07 (\06\0 \x07 )\b7\b \x07 )\x007\0\f\v  c@  	)7  	)7  	)\b7\b  	)\x007\0 	 \n(\06\0 	 \n)7 	 \n)\b7\b 	 \n)\x007\0 \n )7 \n (\06\0 \n )\b7\b \n )\x007\0\f\v  	)7  	)7  	)\b7\b  	)\x007\0 	 \x07(\06\0 	 \x07)7 	 \x07)\b7\b 	 \x07)\x007\0 \x07 )7 \x07 (\06\0 \x07 )\b7\b \x07 )\x007\0 +\0 \0+0cE\r\0  \x07)7  \x07)7  \x07)\b7\b  \x07)\x007\0 \x07 \n(\06\0 \x07 \n)7 \x07 \n)\b7\b \x07 \n)\x007\0 \n )7 \n (\06\0 \n )\b7\b \n )\x007\0\v \0+0!@ \0+" \f+\0cE@  cE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 \x07(\06\0 \0 \x07)7 \0 \x07)\b7\b \0 \x07)\x007\0 \x07 )7 \x07 (\06\0 \x07 )\b7\b \x07 )\x007\0 \0+ \f+\0cE\r  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0\f\v  c@  )7  )7  )\b7\b  )\x007\0  \x07(\06\0  \x07)7  \x07)\b7\b  \x07)\x007\0 \x07 )7 \x07 (\06\0 \x07 )\b7\b \x07 )\x007\0\f\v  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0 \0+0 \0+cE\r\0  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 \x07(\06\0 \0 \x07)7 \0 \x07)\b7\b \0 \x07)\x007\0 \x07 )7 \x07 (\06\0 \x07 )\b7\b \x07 )\x007\0\v  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0\f\v +" \0+cE@  cE\r  )7  )7  )\b7\b  )\x007\0  \b(\06\0  \b)7  \b)\b7\b  \b)\x007\0 \b )7 \b (\06\0 \b )\b7\b \b )\x007\0 + \0+cE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v  c@  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 \b(\06\0 \0 \b)7 \0 \b)\b7\b \0 \b)\x007\0 \b )7 \b (\06\0 \b )\b7\b \b )\x007\0\f\v  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 \r+\0 +cE\r\0  )7  )7  )\b7\b  )\x007\0  \b(\06\0  \b)7  \b)\b7\b  \b)\x007\0 \b )7 \b (\06\0 \b )\b7\b \b )\x007\0\v Ak!@ \r\0 +" Ak+\0d\r\0 "\0!@ \r+\0 d@@ \0"A j!\0  +0cE\r\0\f\v\0\v@ A j"\0 O\r +0! \0!  cE\r\0\v\v " \0K@@ Ak!\x07 A k!  \x07+\0c\r\0\v\v +\b! +\0! )! \0 I@@  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0@ \0"\x07A j!\0  \x07+0cE\r\0\v@ "\x07A k!  \x07Ak+\0c\r\0\v \0 I\r\0\v\v \0A k" G@  (\06\0  )7  )\b7\b  )\x007\0\v  9\0  9\b \0A\bk" \xA7"\x07Av:\0  \x07;\0 \0Ak 9\0A\0!\f\v +\b! +\0! )! +! !	@ 	"\0A j!	 \0+0 c\r\0\v "!\f@ \0 F@@  	M@ !\f\f\v Ak!\0 A k"\f! \0+\0 cE\r\0\f\v\0\v@ \f"\0A k!\f \0Ak+\0 cE\r\0\v\v 	"\0 \f"I@@  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0@ \0"\x07A j!\0 \x07+0 c\r\0\v@ "\x07A k! \x07Ak+\0 cE\r\0\v \0 I\r\0\v\v \0A k" G@  (\06\0  )7  )\b7\b  )\x007\0\v  9\0  9\b \0A\bk"\x07 \xA7"Av:\0 \x07 ;\0 \0Ak 9\0 	 \fO@  \xEA!\x07 \0 \xEA@ ! !\0 \x07E\r\f\v \x07\r\v\v    \xD3A\0!\f\v\v\v  A j A@k A\xE0\0j A k\xEB\v A j$\0\vV\x7F#\0Ak"$\0 \0(!A\xA4\xEEA\x006\0  \x006\f A\fj \xD5A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@A\0d\0\v Aj$\0\v(\x7F @@ \0 (\0\xD5 (! \xF9 "\r\0\v\v\v\xFD:\b\x7F~#\0A\xB0k"$\0 )\0!  )\0"70  7(  7\xE8  7\xE0 A\xF0j!	 A0j!\f A(j!\v#\0A\xB0k"$\0@@@\x7F@@@@@@@@@@@@@ "( ,\0\v"\x07 \x07A\0H"\b\x1BAk\0\v (\0  \b\x1B(\0\0A\xE1\xEA\xD1\xFBG\r \v)\0! \f)\0!A\xA4\xEEA\x006\0 A\x9F(\0\x006\xE0 A\xA2(\0\x006\0\xE3 A\x87;\0\xEB A\0:\0\xE7A\x9D A\xD0\0j A\xE0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@ AG@ A\x87;\0\xFB A\0:\0\xF7A\xA4\xEEA\x006\0 A\xEB(\0\x006\xF0 A\xEE(\0\x006\0\xF3A\x9D A\x80j A\xF0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (X6\xF8  )P7\xF0 B\x007P A\x006X A\x80j A\xE0\0jA\xD0\0\xFC\n\0\0  (\x886\xD8  )\x807\xD0 B\x007\x80 A\x006\x88 A\xE0j A\x90jA\xD0\0\xFC\n\0\0@ -\0\xFCAG\r\0 ,\0\xFBA\0N\r\0 (\xF8 (\xF0\xF9 ,\0[A\0N\r\0 (X (P\xF9\v@ -\0\xECAG\r\0 ,\0\xEBA\0N\r\0 (\xE8 (\xE0\xF9\v  7\x80  7HA\xA4\xEEA\x006\0  7  7\bA\x9E A\xD0\0j Aj A\bj  A\xF0j A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0AA\xE0\0\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r A\xB036\0 B\x007  )P7  )X7  (`6  (d!\x07 A\x006d  \x076$ (h!\x07 A\x006h  \x076( (l!\x07 A\x006l  \x076, (p!\x07 A\x006p  \x0760 (t!\x07 A\x006t  \x0764 (x!\x07 A\x006x  \x0768 (|!\x07 A\0:\0L A\0:\0@  \x076< Aj!\x07 -\0\x8CAF@ A@k"\b (\x886\b \b )\x807\0 B\x007\x80 A\x006\x88 A:\0L\v  )\x987X  )\x907P  6D  \x076@A\xA4\xEEA\x006\0AA\xE0\0\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r A\xB036\0 B\x007  )\xA07  )\xA87  (\xB06  (\xB4!\x07 A\x006\xB4  \x076$ (\xB8!\x07 A\x006\xB8  \x076( (\xBC!\x07 A\x006\xBC  \x076, (\xC0!\x07 A\x006\xC0  \x0760 (\xC4!\x07 A\x006\xC4  \x0764 (\xC8!\x07 A\x006\xC8  \x0768 (\xCC!\x07 A\0:\0L A\0:\0@  \x076< Aj!\x07 -\0\xDCAF@ A@k"\b (\xD86\b \b )\xD07\0 B\x007\xD0 A\x006\xD8 A:\0L\v  )\xE87X  )\xE07P  6<  \x0768A\xA4\xEEA\x006\0A\x9F 	 A@k A8j A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r  ("\x07Ak6 \x07E@  (\0(\b\0\0 \x90\v@ (D"E\r\0  ("\x07Ak6 \x07\r\0  (\0(\b\0\0 \x90\v@ -\0\xDCAG\r\0 ,\0\xDBA\0N\r\0 (\xD8 (\xD0\xF9\v A\xB4j! (\xC0"\x07@ A\x006\xC4 (\xC8 \x07\xF9\v  6@ A@k\x8E@ -\0\x8CAG\r\0 ,\0\x8BA\0N\r\0 (\x88 (\x80\xF9\v A\xE4\0j! (p"\x07@ A\x006t (x \x07\xF9\v  6@ A@k\x8E ,\0\xDBA\0H@ (\xD8 (\xD0\xF9\v ,\0\xFBA\0N\r (\xF8 (\xF0\xF9\f\v!\f\v!@ -\0\xFCAG\r\0 ,\0\xFBA\0N\r\0 (\xF8 (\xF0\xF9\v ,\0[A\0N\r\0 (X (P\xF9\v -\0\xECAG\r ,\0\xEBA\0N\r (\xE8 (\xE0\xF9 \0\v!\f\v!\f\v!\f\v! A8j\x94\v A@k\x94\v A\xD0\0j\xED\v A\xF0j\xEE\f\v (\0  \b\x1B"\b(\0\0A\xE4\xD2\x85\xE3s \b(\0A\xEC\xDE\x9D\xFBsrE\r (\0  \x07A\0H\x1B"\x07(\0\0A\xE5\xDC\x95\x93\x07s \x07(\0A\xF2\xCE\xA5\x8BsrE\r\vA\b\xC2!\x07A\xA4\xEEA\x006\0A\xA0 A\xF0jA\xCF  A\xA4\xEE(\0!A\xA4\xEEA\x006\0A!	 AF\rA\xA4\xEEA\x006\0A\xD2\0 \x07 A\xF0j\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ A\xC886\0A\xA4\xEEA\x006\0A\xD3\0 A\xD04A\xD4\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0A\0!	 AG\r\v! ,\0\xFBA\0H@ (\xF8 (\xF0\xF9\v 	E\r\f\f\v\v A\0:\0\x98 A\0:\0\x80 -\0AF@A\0!\b@ ("\x07@  \x07F@  A\x80j6\x90 \x07(\0(\f!\bA\xA4\xEEA\x006\0 \b \x07 A\x80j\rA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AG\r\f\v\v \x07(\0(\b!\bA\xA4\xEEA\x006\0 \b \x07\0!\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\n\v  \b6\x90\v A:\0\x98\v A\0:\0\xAC A\0:\0\xA0 A\xA0j!\x07 -\0,AF@ ,\0+A\0N@ \x07 A j"\b(\b6\b \x07 \b)\x007\0\f\v ($!\b ( !\nA\xA4\xEEA\x006\0A\xE4\0 \x07 \n \bA\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAG\r!@ -\0\xACAG\r\0 ,\0\xABA\0N\r\0 (\xA8 (\xA0\xF9\v -\0\x98AG\r\fA (\x90"\x07 A\x80jF\r\n \x07E\r\f\f	\v@ ,\0\vA\0N@ \x07 (\b6\b \x07 )\x007\0\f\v (!\b (\0!\nA\xA4\xEEA\x006\0A\xE4\0 \x07 \n \bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\v A:\0\xAC\f\v\0\v!\f\b\v A:\0\xAC ,\0\v!\b ,\0\xABA\0H@ (\0!\n (!\rA\xA4\xEEA\x006\0A\x80 \x07 \n  \bA\0H"\x07\x1B \r \b \x07\x1BA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\f\v \bA\0N\r (!\b (\0!\nA\xA4\xEEA\x006\0A\x81 \x07 \n \bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AG\r\v!\f\v \x07 (\b6\b \x07 )\x007\0\v  \f)\0"70 \v)\0!A\xA4\xEEA\x006\0  7(  7   7A\xA1 A\xD0\0j A j Aj  A\x80jA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0@@@ \x07AG@A\x9F!\b ( ,\0\v"\x07 \x07A\0H\x1BA\x07F@A\x9FA\xEB (\0  \x07A\0H\x1B"\x07(\0\0A\xE4\xD2\x85\xE3s \x07(\0A\xEC\xDE\x9D\xFBsr\x1B!\b\v 	B\x0070 	A\x006( 	B\x007\0 	B\x007\b 	A\x006A\xA4\xEEA\x006\0AA\xE0\0\0!\x07A\xA4\xEE(\0!\vA\xA4\xEEA\x006\0@@ \vAG@ \b-\0!\v \b/\0!\f \b(\0\0!\n \x07A\xB036\0 \x07B\x007 \x07 )P7 \x07 )X7 \x07 (`6  (d!\b A\x006d \x07 \b6$ (h!\b A\x006h \x07 \b6( (l!\b A\x006l \x07 \b6, (p!\b A\x006p \x07 \b60 (t!\b A\x006t \x07 \b64 (x!\b A\x006x \x07 \b68 (|!\b \x07A\0:\0L \x07A\0:\0@ \x07 \b6< \x07Aj!\b -\0\x8CAF@ \x07A@k"\r (\x886\b \r )\x807\0 B\x007\x80 A\x006\x88 \x07A:\0L\v \x07 )\x987X \x07 )\x907P 	 \x076 	 \b6\0 	A\bj"\x07 F\r ,\0\vA\0N\r (!\b (\0!A\xA4\xEEA\x006\0A\x81 \x07  \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f\v \x07 (\b6\b \x07 )\x007\0\v  9\x80  7\xF8  7\xF0A\xA4\xEEA\x006\0A\xA2 A\x88j \v!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\x80\x80\x8086\xF8  \n6\xF0A\xA4\xEEA\x006\0  \f \vAtrA\xFF\xFF\xFF\x07q6\xF4A\xA3 	Aj A\xF0j\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ,\0\xFBA\0H@ (\xF8 (\xF0\xF9\v@ -\0\xE4AG\r\0 ,\0\xE3A\0N\r\0 (\xE0 (\xD8\xF9\v@ -\0\xD4AG\r\0 (\xC8"E\r\0 A\x006\xCC (\xD0 \xF9\v@ -\0\xB4AG\r\0 ,\0\xB3A\0N\r\0 (\xB0 (\xA8\xF9\v@ -\0\xA0AG\r\0 \x07 (\x98"F\x7FA E\rA\v!\x07  (\0 \x07j(\0\0\0\v@ -\0\x8CAG\r\0 ,\0\x8BA\0N\r\0 (\x88 (\x80\xF9\v A\xE4\0j! (p"\x07@ A\x006t (x \x07\xF9\v  6\xF0 A\xF0j\x8E@ -\0\xACAG\r\0 ,\0\xABA\0N\r\0 (\xA8 (\xA0\xF9\v -\0\x98AG\r\n (\x90" A\x80jF\x7FA E\r\vA\v!\x07  (\0 \x07j(\0\0\0\f\n\v!\f\v!\f\v! A\xF0j\xF1\v 	\xD7 A\xD0\0j\x8F\v A\x80j\x90 \0\v! -\0\x98AG\rA (\x90"\x07 A\x80jF\r \x07E\r\vA\v! \x07 \x07(\0 j(\0\0\0 \0\v \x07\xC3 \0\v \0\v A\xB0j$\0 A\0:\0\xC4 A\0:\0\xB8 A\0:\0\xB4 A\0:\0\xA8 A\0:\0\xA0 B\x007\x90 A\0:\0\x98 B\x007\x94 A\x006\xF4 B\x007\xEC A:\0\xC8 B\x007\x9C B\x007\xA4 A\x006\xAC A:\0\xBB A\xAB\r/\0\0;\xB0 A\xAD\r-\0\0:\0\xB2 A\x006\xD8 A:\0\xC4 B\x007\xBC A\0:\0\xB3 (\xF0! (\xF4"@  (Aj6  6\x94\v  6\x90  )87P  )07HA\xA4\xEEA\x006\0A\xED\0 A\xD8\0j A@k\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@@@ AG@ A\0:\0t A\0:\0h A\xE8\0j!@@@ -\0\\AF@@ ,\0[A\0N@  A\xD0\0j"\x07(\b6\b  \x07)\x007\0\f\v (T!\x07 (P!\bA\xA4\xEEA\x006\0A\xE4\0  \b \x07A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\v A:\0t\v  -\0a:\0x  )H7\x98  -\0P:\0\xA0 -\0\xB4"\x07 -\0dG\r \x07E\r (\xA8"\x07@ A\x006\xAC (\xB0 \x07\xF9\v  (\x006\xA8  )\\7\xAC A\x006\0 B\x007\\\f\v!@ -\0tAG\r\0 ,\0sA\0N\r\0 (p (h\xF9\v -\0dAG\r\f (\0"E\r\f A\x006\\ (` \xF9\f\f\v \x07@ (\xA8"\x07@ A\x006\xAC (\xB0 \x07\xF9\v A\0:\0\xB4\f\v (\0!\x07 A\x006\0  \x076\xA8 A:\0\xB4 )\\! B\x007\\  7\xAC\v B \x88! B \x88! A\xB8j!\x07@ -\0\xC4"\b -\0tF@ \bE\r ,\0\xC3A\0H@ (\xC0 (\xB8\xF9\v \x07 (\b6\b \x07 )\x007\0 A\0:\0h A\0:\0s\f\v \b@ ,\0\xC3A\0H@ (\xC0 (\xB8\xF9\v A\0:\0\xC4\f\v \x07 (\b6\b \x07 )\x007\0 B\x007\0 A\x006\b A:\0\xC4\v  V!\x07 \xA7! \xA7!	  -\0x:\0\xC8@ -\0tAG\r\0 ,\0sA\0N\r\0 (p (h\xF9\v 	  \x07\x1B!\b \xA7!\x07@ -\0dAG\r\0 (\0"E\r\0 A\x006\\ (` \xF9\v  \x076\x88   \b \bA\x7FF\x1B6\x8CA\xA4\xEEA\x006\0  )\x887 A\x8F A\xC8\0j A j \x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (`6\xE8  )X7\xE0  )P7\xD8  )H7\xD0 (\xEC"\x07@  \x07" (\xF0"@  A0lj!@ A\fk(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v Ak(\0"@ AkA\x006\0 Ak(\0 \xF9\v \x07 A0k"G\r\0\v (\xEC!\v kA0m6\xF0 (\xF4 \xF9\v  (d6\xEC )h! A\x006l  7\xF0 B\x007d  A\xE4\0j6\xF8 A\xF8j\x8E  	 \b \bA\x7FF\x1B6\x84  >\x80A\xA4\xEEA\x006\0  )\x807A\x8F A\xC8\0j Aj \x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (`6\x90  )X7\x88  )P7\x80  )H7\xF8 A\xE4\0j!	 (\x94"\x07@  \x07" (\x98"@  A0lj!@ A\fk(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v Ak(\0"@ AkA\x006\0 Ak(\0 \xF9\v \x07 A0k"G\r\0\v (\x94!\v kA0m6\x98 (\x9C \xF9\v  (d6\x94 )h! A\x006l  7\x98 B\x007d  	6\xF8 A\xF8j\x8E  \b\xB8 \xA39\xA8 B\x007\xA0A\xA4\xEEA\x006\0 A\0:\0T A\0:\0L  A\x88j"\x076HAA\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@! A\xC8\0j\xC0\f\v\v A\0:\0 A\0:\0\b  \x076 A\x8C66\0 (\xD8! A\x006\xD8@  A\xC8j"\b F\x7FA E\rA\v (\0j(\0\0\0\v  6\xD8\x7F ,\0\xBBA\0H@ A6\xB4 (\xB0\f\v A:\0\xBB A\xB0j\v"A\0:\0 A\xAD\r-\0\0:\0 A\xAB\r/\0\0;\0\0 (\xA0! (\xA4"@  (Aj6\v  6\xBC (\xC0!  6\xC0@ E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v -\0`!A\xA4\xEEA\x006\0  :\0\xC4A\xE9\0 \0 A\x90j \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r -\0`E\r\v ( ,\0\v" A\0H"\x1BAk\x07\x07\x07\v!\f	\v!\f\b\v!\f\x07\v!\f\v (\0  \x1B(\0\0A\xE1\xEA\xD1\xFBF\r\f\v (\0  \x1B"(\0\0A\xE5\xDC\x95\x93\x07s (\0A\xF2\xCE\xA5\x8Bsr\r\vA\xA4\xEEA\x006\0A\x90 A\xF8j A\x90j  \0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xF8"@A\xA4\xEEA\x006\0A\xE3\0 A\xC8\0j  A0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@  78  7@A\xA4\xEEA\x006\0  7  7\bA\x88 \0 A\xC8\0j A\xF8j A\x90j Aj A\bj A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r@ -\0\xD0AG\r\0 ,\0\xB7A\0H@ (\xB4 (\xAC\xF9\v ,\0\xABA\0N\r\0 (\xA8 (\xA0\xF9\v  A\xC8\0j6\xAC A\xACj\x95 (\xFC"E\r\b  ("Ak6 \r\b  (\0(\b\0\0 \x90\f\b\v!\f\v! A\xC8\0j\xBD\v A\xF8j\x94\f\v (\xFC"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\vA\xA4\xEEA\x006\0A\x91 \0 A\x90j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!\f\v!\v \0\x98\v A\x90j\x99 A\xF0j\xD7 \0\v@ \b (\xD8"F\x7FA E\rA\v!  (\0 j(\0\0\0\v A\x90j\x96@ (\xA4"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v@ \x07 (\x98"F\x7FA E\rA\v!  (\0 j(\0\0\0\v ,\0\x83A\0H@ (\x80 (\xF8\xF9\v@ (\xF4"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v A\xB0j$\0\v\xB0\x7F@ \0(4"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v@ \0((" \0AjF\x7FA E\rA\v!  (\0 j(\0\0\0\v \0,\0A\0H@ \0( \0(\b\xF9\v@ \0("E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v\v\xE5V\x7F|~#\0A\xE0k"$\0 )\0!  )\0"7(  7   7\xD0  7\xC8 A\xD8j!	 A(j!\f A j!\v#\0A\xB0k"$\0@@@\x7F@@@@@@@@@@@@@ "( ,\0\v"\x07 \x07A\0H"\b\x1BAk\0\v (\0  \b\x1B(\0\0A\xE1\xEA\xD1\xFBG\r \v)\0! \f)\0!A\xA4\xEEA\x006\0 A\x9F(\0\x006\xE0 A\xA2(\0\x006\0\xE3 A\x87;\0\xEB A\0:\0\xE7A\x9D A\xD0\0j A\xE0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@ AG@ A\x87;\0\xFB A\0:\0\xF7A\xA4\xEEA\x006\0 A\xEB(\0\x006\xF0 A\xEE(\0\x006\0\xF3A\x9D A\x80j A\xF0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (X6\xF8  )P7\xF0 B\x007P A\x006X A\x80j A\xE0\0jA\xD0\0\xFC\n\0\0  (\x886\xD8  )\x807\xD0 B\x007\x80 A\x006\x88 A\xE0j A\x90jA\xD0\0\xFC\n\0\0@ -\0\xFCAG\r\0 ,\0\xFBA\0N\r\0 (\xF8 (\xF0\xF9 ,\0[A\0N\r\0 (X (P\xF9\v@ -\0\xECAG\r\0 ,\0\xEBA\0N\r\0 (\xE8 (\xE0\xF9\v  7\x80  7HA\xA4\xEEA\x006\0  7  7\bA\xA4 A\xD0\0j Aj A\bj  A\xF0j A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0AA\xE0\0\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r A\xB036\0 B\x007  )P7  )X7  (`6  (d!\x07 A\x006d  \x076$ (h!\x07 A\x006h  \x076( (l!\x07 A\x006l  \x076, (p!\x07 A\x006p  \x0760 (t!\x07 A\x006t  \x0764 (x!\x07 A\x006x  \x0768 (|!\x07 A\0:\0L A\0:\0@  \x076< Aj!\x07 -\0\x8CAF@ A@k"\b (\x886\b \b )\x807\0 B\x007\x80 A\x006\x88 A:\0L\v  )\x987X  )\x907P  6D  \x076@A\xA4\xEEA\x006\0AA\xE0\0\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r A\xB036\0 B\x007  )\xA07  )\xA87  (\xB06  (\xB4!\x07 A\x006\xB4  \x076$ (\xB8!\x07 A\x006\xB8  \x076( (\xBC!\x07 A\x006\xBC  \x076, (\xC0!\x07 A\x006\xC0  \x0760 (\xC4!\x07 A\x006\xC4  \x0764 (\xC8!\x07 A\x006\xC8  \x0768 (\xCC!\x07 A\0:\0L A\0:\0@  \x076< Aj!\x07 -\0\xDCAF@ A@k"\b (\xD86\b \b )\xD07\0 B\x007\xD0 A\x006\xD8 A:\0L\v  )\xE87X  )\xE07P  6<  \x0768A\xA4\xEEA\x006\0A\x9F 	 A@k A8j A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r  ("\x07Ak6 \x07E@  (\0(\b\0\0 \x90\v@ (D"E\r\0  ("\x07Ak6 \x07\r\0  (\0(\b\0\0 \x90\v@ -\0\xDCAG\r\0 ,\0\xDBA\0N\r\0 (\xD8 (\xD0\xF9\v A\xB4j! (\xC0"\x07@ A\x006\xC4 (\xC8 \x07\xF9\v  6@ A@k\x8E@ -\0\x8CAG\r\0 ,\0\x8BA\0N\r\0 (\x88 (\x80\xF9\v A\xE4\0j! (p"\x07@ A\x006t (x \x07\xF9\v  6@ A@k\x8E ,\0\xDBA\0H@ (\xD8 (\xD0\xF9\v ,\0\xFBA\0N\r (\xF8 (\xF0\xF9\f\v!\f\v!@ -\0\xFCAG\r\0 ,\0\xFBA\0N\r\0 (\xF8 (\xF0\xF9\v ,\0[A\0N\r\0 (X (P\xF9\v -\0\xECAG\r ,\0\xEBA\0N\r (\xE8 (\xE0\xF9 \0\v!\f\v!\f\v!\f\v! A8j\x94\v A@k\x94\v A\xD0\0j\xED\v A\xF0j\xEE\f\v (\0  \b\x1B"\b(\0\0A\xE4\xD2\x85\xE3s \b(\0A\xEC\xDE\x9D\xFBsrE\r (\0  \x07A\0H\x1B"\x07(\0\0A\xE5\xDC\x95\x93\x07s \x07(\0A\xF2\xCE\xA5\x8BsrE\r\vA\b\xC2!\x07A\xA4\xEEA\x006\0A\xA0 A\xF0jA\xCF  A\xA4\xEE(\0!A\xA4\xEEA\x006\0A!	 AF\rA\xA4\xEEA\x006\0A\xD2\0 \x07 A\xF0j\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ A\xC886\0A\xA4\xEEA\x006\0A\xD3\0 A\xD04A\xD4\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0A\0!	 AG\r\v! ,\0\xFBA\0H@ (\xF8 (\xF0\xF9\v 	E\r\f\f\v\v A\0:\0\x98 A\0:\0\x80 -\0AF@A\0!\b@ ("\x07@  \x07F@  A\x80j6\x90 \x07(\0(\f!\bA\xA4\xEEA\x006\0 \b \x07 A\x80j\rA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AG\r\f\v\v \x07(\0(\b!\bA\xA4\xEEA\x006\0 \b \x07\0!\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\n\v  \b6\x90\v A:\0\x98\v A\0:\0\xAC A\0:\0\xA0 A\xA0j!\x07 -\0,AF@ ,\0+A\0N@ \x07 A j"\b(\b6\b \x07 \b)\x007\0\f\v ($!\b ( !\nA\xA4\xEEA\x006\0A\xE4\0 \x07 \n \bA\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAG\r!@ -\0\xACAG\r\0 ,\0\xABA\0N\r\0 (\xA8 (\xA0\xF9\v -\0\x98AG\r\fA (\x90"\x07 A\x80jF\r\n \x07E\r\f\f	\v@ ,\0\vA\0N@ \x07 (\b6\b \x07 )\x007\0\f\v (!\b (\0!\nA\xA4\xEEA\x006\0A\xE4\0 \x07 \n \bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\v A:\0\xAC\f\v\0\v!\f\b\v A:\0\xAC ,\0\v!\b ,\0\xABA\0H@ (\0!\n (!\rA\xA4\xEEA\x006\0A\x80 \x07 \n  \bA\0H"\x07\x1B \r \b \x07\x1BA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\f\v \bA\0N\r (!\b (\0!\nA\xA4\xEEA\x006\0A\x81 \x07 \n \bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AG\r\v!\f\v \x07 (\b6\b \x07 )\x007\0\v  \f)\0"70 \v)\0!A\xA4\xEEA\x006\0  7(  7   7A\xA5 A\xD0\0j A j Aj  A\x80jA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0@@@ \x07AG@A\x9F!\b ( ,\0\v"\x07 \x07A\0H\x1BA\x07F@A\x9FA\xEB (\0  \x07A\0H\x1B"\x07(\0\0A\xE4\xD2\x85\xE3s \x07(\0A\xEC\xDE\x9D\xFBsr\x1B!\b\v 	B\x0070 	A\x006( 	B\x007\0 	B\x007\b 	A\x006A\xA4\xEEA\x006\0AA\xE0\0\0!\x07A\xA4\xEE(\0!\vA\xA4\xEEA\x006\0@@ \vAG@ \b-\0!\v \b/\0!\f \b(\0\0!\n \x07A\xB036\0 \x07B\x007 \x07 )P7 \x07 )X7 \x07 (`6  (d!\b A\x006d \x07 \b6$ (h!\b A\x006h \x07 \b6( (l!\b A\x006l \x07 \b6, (p!\b A\x006p \x07 \b60 (t!\b A\x006t \x07 \b64 (x!\b A\x006x \x07 \b68 (|!\b \x07A\0:\0L \x07A\0:\0@ \x07 \b6< \x07Aj!\b -\0\x8CAF@ \x07A@k"\r (\x886\b \r )\x807\0 B\x007\x80 A\x006\x88 \x07A:\0L\v \x07 )\x987X \x07 )\x907P 	 \x076 	 \b6\0 	A\bj"\x07 F\r ,\0\vA\0N\r (!\b (\0!A\xA4\xEEA\x006\0A\x81 \x07  \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f\v \x07 (\b6\b \x07 )\x007\0\v  9\x80  7\xF8  7\xF0A\xA4\xEEA\x006\0A\xA2 A\x88j \v!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\x80\x80\x8086\xF8  \n6\xF0A\xA4\xEEA\x006\0  \f \vAtrA\xFF\xFF\xFF\x07q6\xF4A\xA6 	Aj A\xF0j\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ,\0\xFBA\0H@ (\xF8 (\xF0\xF9\v@ -\0\xE4AG\r\0 ,\0\xE3A\0N\r\0 (\xE0 (\xD8\xF9\v@ -\0\xD4AG\r\0 (\xC8"E\r\0 A\x006\xCC (\xD0 \xF9\v@ -\0\xB4AG\r\0 ,\0\xB3A\0N\r\0 (\xB0 (\xA8\xF9\v@ -\0\xA0AG\r\0 \x07 (\x98"F\x7FA E\rA\v!\x07  (\0 \x07j(\0\0\0\v@ -\0\x8CAG\r\0 ,\0\x8BA\0N\r\0 (\x88 (\x80\xF9\v A\xE4\0j! (p"\x07@ A\x006t (x \x07\xF9\v  6\xF0 A\xF0j\x8E@ -\0\xACAG\r\0 ,\0\xABA\0N\r\0 (\xA8 (\xA0\xF9\v -\0\x98AG\r\n (\x90" A\x80jF\x7FA E\r\vA\v!\x07  (\0 \x07j(\0\0\0\f\n\v!\f\v!\f\v! A\xF0j\xF1\v 	\xD7 A\xD0\0j\x8F\v A\x80j\x90 \0\v! -\0\x98AG\rA (\x90"\x07 A\x80jF\r \x07E\r\vA\v! \x07 \x07(\0 j(\0\0\0 \0\v \x07\xC3 \0\v \0\v A\xB0j$\0 A\0:\0\xAC A\0:\0\xA0 A\0:\0\x9C A\0:\0\x90 A\0:\0\x88 B\x007\xF8 A\0:\0\x80 B\x007\xFC A\x006\xDC B\x007\xD4 A:\0\xB0 B\x007\x84 B\x007\x8C A\x006\x94 A:\0\xA3 A\xAB\r/\0\0;\x98 A\xAD\r-\0\0:\0\x9A A\x006\xC0 A:\0\xAC B\x007\xA4 A\0:\0\x9B (\xD8! (\xDC"@  (Aj6  6\xFC\v  6\xF8  )878  )070A\xA4\xEEA\x006\0A\xED\0 A@k A@k\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@@@@@@@@@@@@@@@ AG@ A\0:\0\\ A\0:\0P A\xD0\0j!@@@ -\0\\AF@@ ,\0[A\0N@  A\xD0\0j"\b(\b6\b  \b)\x007\0\f\v (T!\b (P!	A\xA4\xEEA\x006\0A\xE4\0  	 \bA\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAF\r\v A:\0\\\v  -\0a:\0`  )07\x80  -\x008:\0\x88 -\0\x9C"\b -\0LG\r \bE\r (\x90"\b@ A\x006\x94 (\x98 \b\xF9\v  (\x006\x90  )D7\x94 A\x006\0 B\x007D\f\v!@ -\0\\AG\r\0 ,\0[A\0N\r\0 (X (P\xF9\v -\0LAG\r (\0"E\r A\x006D (H \xF9\f\v \b@ (\x90"\b@ A\x006\x94 (\x98 \b\xF9\v A\0:\0\x9C\f\v (\0!\b A\x006\0  \b6\x90 A:\0\x9C )D! B\x007D  7\x94\v B \x88! B \x88! A\xA0j!\b@ -\0\xAC"	 -\0\\F@ 	E\r ,\0\xABA\0H@ (\xA8 (\xA0\xF9\v \b (\b6\b \b )\x007\0 A\0:\0P A\0:\0[\f\v 	@ ,\0\xABA\0H@ (\xA8 (\xA0\xF9\v A\0:\0\xAC\f\v \b (\b6\b \b )\x007\0 B\x007\0 A\x006\b A:\0\xAC\v  V!\b \xA7! \xA7!\v  -\0`:\0\xB0@ -\0\\AG\r\0 ,\0[A\0N\r\0 (X (P\xF9\v \v  \b\x1B!	 \xA7!\b@ -\0LAG\r\0 (\0"E\r\0 A\x006D (H \xF9\v  \b6\xF0   	 	A\x7FF\x1B6\xF4A\xA4\xEEA\x006\0  )\xF07A\x92 A0j Aj \x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \xA7!\x07  (H6\xD0  )@7\xC8  )87\xC0  )07\xB8 A\xCC\0j!\n (\xD4"\b@  \b" (\xD8"@  A0lj!@ A\fk(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v Ak(\0"@ AkA\x006\0 Ak(\0 \xF9\v \b A0k"G\r\0\v (\xD4!\v kA0m6\xD8 (\xDC \xF9\v  (L6\xD4 )P! A\x006T  7\xD8 B\x007L  \n6\xD0 A\xD0j\x8E  \v 	 	A\x7FF\x1B6\xEC  \x076\xE8A\xA4\xEEA\x006\0  )\xE87A\x92 A0j Aj \x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (H6\xF8  )@7\xF0  )87\xE8  )07\xE0 A\xCC\0j!\v (\xFC"\b@  \b" (\x80"@  A0lj!@ A\fk(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v Ak(\0"@ AkA\x006\0 Ak(\0 \xF9\v \b A0k"G\r\0\v (\xFC!\v kA0m6\x80 (\x84 \xF9\v  (L6\xFC )P! A\x006T  7\x80 B\x007L  \v6\xD0 A\xD0j\x8E  	\xB8 \xA39\x90 B\x007\x88A\xA4\xEEA\x006\0 A\0:\0< A\0:\x004  A\xF0j"	60AA\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@! A0j\xC0\f\v A\0:\0 A\0:\0\b  	6 A\x8C66\0 (\xC0! A\x006\xC0@  A\xB0j"\v F\x7FA E\rA\v (\0j(\0\0\0\v  6\xC0\x7F ,\0\xA3A\0H@ A6\x9C (\x98\f\v A:\0\xA3 A\x98j\v"A\0:\0 A\xAD\r-\0\0:\0 A\xAB\r/\0\0;\0\0 (\x88! (\x8C"@  (Aj6\v  6\xA4 (\xA8!  6\xA8@ E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v -\0`!A\xA4\xEEA\x006\0  :\0\xACA\xE9\0 \0 A\xF8j \vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r -\0`E\r ( ,\0\v" A\0H"\x1BAk\x07\x07\x07\v!\f\v!\f\v!\f\v!\f\v (\0  \x1B(\0\0A\xE1\xEA\xD1\xFBF\r\f\v (\0  \x1B"(\0\0A\xE5\xDC\x95\x93\x07s (\0A\xF2\xCE\xA5\x8Bsr\r\vA\xA4\xEEA\x006\0A\x90 A\xE0j A\xF8j  \0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xE0"@A\xA4\xEEA\x006\0A\xE3\0 A0j  A0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ \0A\xC4j!@@@ \0(\xC8 \0,\0\xCF" A\0H\x1BAk\0\v (\0  A\0H\x1B"(\0\0A\xF0\xC2\xCD\x9B\x07s -\0A\xE1\0sr\rA!\f\v (\0  A\0H\x1B")\0\0B\xF3\xCA\xB5\x83\xF2\xCC\xDC\xB0\xF6\0\x85 1\0\bB\xE5\0\x85\x84B\0R\r\vA\xA4\xEEA\x006\0A\x89 A\xD0j \0\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\x89 A\xB4j A0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@ AG@A\xA4\xEEA\x006\0A\x8A A\xC0j A\xD0j A\xB4jD\0\0\0\0\0\0\0@A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xB4"@ A\x006\xB8 (\xBC \xF9\v (\xD0"@ A\x006\xD4 (\xD8 \xF9\v (\xC4"\rA!\f\v!\f\v! (\xB4"E\r\0 A\x006\xB8 (\xBC \xF9\v (\xD0"E\r\r A\x006\xD4 (\xD8 \xF9\f\r\v B\x007\xB8  A\xB8j"\x076\xB4  7\xA8  7\xA0A\xA4\xEEA\x006\0  7\b  7\0A\x93 A\xB0j A\bj  \x1B!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\x006\x9C B\x007\x94 (\xC4"E\r (\xC0" A\xC8\0lj!A\0!\bA\0!@   \bAtj"6\xCC (\x9C!  6\xD4  A\x94j6\xD8  A\xCCj6\xD0 \x7F  \bG@  )7  )7  )\b7\b  )\x007\0 A j\f\vA\xA4\xEEA\x006\0A\x8C A\xD0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b (\xCC\v (\x94"k"Au"\b6\x98 -\0@E@   j"6\xCC (\x9C!\n  A j"6\xD4  A\x94j6\xD8  A\xCCj6\xD0 \x7F \b \nG@  )7  )7  )\b7\b  )\x007\0 A j\f\vA\xA4\xEEA\x006\0A\x8C A\xD0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	 (\xCC\v (\x94"kAu"\b6\x98\v A\xC8\0j" G\r\0\v \bE\r   \bAtjA> \bgAtkA\xD9 (\x98"E\r (\x94" Atj!\f@ -\0!\b +!@@ (\xB8"E\r\0@@A\x7FAA\x81\x7FA\0  +"b\x1B  d\x1B  c\x1B"E@ \bA\xFFq" -\0"K  Ik!\v AG@ A\xFFqA\xFFG\r (\0"\r\f\v ("\r\f\v\v  \x07G\r\vA\xA4\xEEA\x006\0A\x8D   \bAq!\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b \x07"!@ (\xB8"E\r\0@A\x7FAA\x81\x7FA\0  "+"b\x1B  d\x1B  c\x1B"E@ \bA\xFFq" -\0"K  Ik!\v AG@ A\xFFqA\xFFG\r ! (\0"\r\f\v ("\r\0\v Aj!\vA\xA4\xEEA\x006\0AA(\0!A\xA4\xEE(\0!\rA\xA4\xEEA\x006\0 \rAF\r\b  \n6   \b:\0  9  6\b B\x007\0  6\0 (\xB4(\0"@  6\xB4\v (\xB8 `  (\xBCAj6\xBC\v A j" \fG\r\0\v\f\v!\f\f\v (\xE4"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\vA\xA4\xEEA\x006\0A\x91 \0 A\xF8j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!\f\v\v!\f\n\v!\f\v (\xC4"E@A!\f\v (\xC0" A\xC8\0lj!A\0!\r@ -\0!\b +!@@ (\xB8"E\r\0@A\x7FAA\x81\x7FA\0  +"b\x1B  d\x1B  c\x1B"E@ \bA\xFFq" -\0"K  Ik!\v AG@ A\xFFqA\xFFF@ (\0"\r\f\v  \x07F\r ( !\n\f\v ("\r\0\v\vA\xA4\xEEA\x006\0A\x8D   \bAq!\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \x07"!@ (\xB8"E\r\0@A\x7FAA\x81\x7FA\0  "+"b\x1B  d\x1B  c\x1B"E@ \bA\xFFq" -\0"K  Ik!\v AG@ A\xFFqA\xFFG\r ! (\0"\r\f\v ("\r\0\v Aj!\vA\xA4\xEEA\x006\0AA(\0!A\xA4\xEE(\0!\fA\xA4\xEEA\x006\0 \fAF\r  \n6   \b:\0  9  6\b B\x007\0  6\0 (\xB4(\0"@  6\xB4\v (\xB8 `  (\xBCAj6\xBC\v -\0@E@ -\0:!\b +0!@@ (\xB8"E\r\0@A\x7FAA\x81\x7FA\0  +"b\x1B  d\x1B  c\x1B"E@ \bA\xFFq" -\0"K  Ik!\v AG@ A\xFFqA\xFFF@ (\0"\r\f\v  \x07F\r ( !\f\f\v ("\r\0\v\vA\xA4\xEEA\x006\0A\x8D   \bAq!\fA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \x07"!@ (\xB8"E\r\0@A\x7FAA\x81\x7FA\0  "+"b\x1B  d\x1B  c\x1B"E@ \bA\xFFq" -\0"K  Ik!\v AG@ A\xFFqA\xFFG\r ! (\0"\r\f\v ("\r\0\v Aj!\vA\xA4\xEEA\x006\0AA(\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  \f6   \b:\0  9  6\b B\x007\0  6\0 (\xB4(\0"@  6\xB4\v (\xB8 `  (\xBCAj6\xBC\v \f j!\v \n \rj!\r  A\xC8\0j"G\r\0\v\f\v! (\x94"@ A\x006\x98 (\x9C \xF9\v Y\v A\xB4j\xD4 (\xC0"E\r A\x006\xC4 (\xC8 \xF9\f\v  \rAjH! \r AjN!\v (\x94"@ A\x006\x98 (\x9C \xF9\v YA\xA4\xEEA\x006\0 (\xB8!  A\xB4j6\xD0 A\xD0j \xD5A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v (\xC0"@ A\x006\xC4 (\xC8 \xF9\v E\r@ E@A\xA4\xEEA\x006\0 A\xD0j A\xE0j +\x88 +\x90\xA8A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r@@ E\r\0 -\0\xD8AG\r\0A\xA4\xEEA\x006\0A\xEF\0 A\xF8j A0j (\xD0 (\xD4!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r -\0\xD8AG\r  \0+\xD0D\x9A\x99\x99\x99\x99\x99\xA9\xBF\xA0cE\rA\xA4\xEEA\x006\0A\xE1\0 \0A\xB8\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\n\f\v \0+\xD8!\v A0j \0G@A\xA4\xEEA\x006\0A\xF7\0 \0 (0"  (4"A\xF8\0lj A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\xF8\0 \0Aj A@k\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 /\xD8;\xA8 \0 )\xD07\xA0 \0 )\xC87\x98 \0 )\xC07\x90 (\xE0"-\0<AF@ ,\0;A\0H\r  A0j"(\b6\xC8  )\x007\xC0\f\b\v A\x07:\0\xCB A\0:\0\xC7 A\x9F(\0\x006\xC0 A\xA2(\0\x006\0\xC3\f\x07\v \r\x07A\xA4\xEEA\x006\0A\xE1\0 \0A\xB8\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\x07\v (4! (0!A\xA4\xEEA\x006\0A\xE4\0 A\xC0j  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\v A0j\xBD\v A\xE0j\x94\v \0\x98\v A\xF8j\x99 A\xD8j\xD7 \0\v \0A\xB0j! \0,\0\xBBA\0H@ \0(\xB8 \0(\xB0\xF9\v  (\xC86\b  )\xC07\0 (\xE0! (\xE4"@  (Aj6\v \0 6\xBC \0(\xC0! \0 6\xC0@ E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0 9\xD8\v@ -\0\xB8AG\r\0 ,\0\x9FA\0H@ (\x9C (\x94\xF9\v ,\0\x93A\0N\r\0 (\x90 (\x88\xF9\v  A0j6\xD0 A\xD0j\x95 (\xE4"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v@ \v (\xC0"F\x7FA E\rA\v!  (\0 j(\0\0\0\v A\xF8j\x96@ (\x8C"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v@ 	 (\x80"F\x7FA E\rA\v!  (\0 j(\0\0\0\v ,\0\xEBA\0H@ (\xE8 (\xE0\xF9\v@ (\xDC"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v A\xE0j$\0\v\xAD>\x7F|~#\0A k"$\0@@ Ak!\r A\xD0\0k! A\xE0\0k!\n A0k! A@j!\v A k!\b@ Aq!@@@@@@  \0"kAu"	\b\b\0\v Ak+\0 +cE\r\x07  )7  )7  )\b7\b  )\x007\0  A k"\0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0\f\x07\v A k! A j!\0 Ak"\x07+\0! +0" +cE@  cE\r\x07  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 +0 +cE\r\x07  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0\f\x07\v  c@  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\x07\v  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0 \x07+\0 +0cE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v A@k!\0 A j! +P!@ +0" +cE@  cE\r  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0 +0 +cE\r  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v  c@  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0\f\v  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0  +0cE\r\0  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0\v Ak+\0 +PcE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 A k"\x07(\06\0 \0 \x07)7 \0 \x07)\b7\b \0 \x07)\x007\0 \x07 )7 \x07 (\06\0 \x07 )\b7\b \x07 )\x007\0 +P +0cE\r  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0 +0 +cE\r  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v 	AL@  F A j" Fr!\0 Aq@ \0\r !\0@ !\x07 \0+0" \0+c@ \0)8! \0+(! \0+ !  \0)\b7\b  \0)7  \0(\06\0  \0)\x007\0@ " \0F\r\0@@  \0Ak+\0cE\r \0 \0A k"(\06\0 \0 )7 \0 )\b7\b \0 )\x007\0 "\0 G\r\0\v !\f\v \0!\v  9\0  9  \xA7"\0;  9\b  \0Av:\0\v \x07"\0A j" G\r\0\v\f\v \0\r@ !\x07 +0" +c@ +\b! +\0! )8! !\0@ \0" "\0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0A k!  \0Ak+\0c\r\0\v \0 9\0 \0 9 \0 \xA7"; \0 9\b \0 Av:\0\v \x07"A j" G\r\0\v\f\v E@  F\r 	AkAv"!\n@  \nAt"Ar"\0Atj!\x07@ 	 Aj"M@ \x07+!\f\v  Atj+" \x07+"  d"\x07\x1B!  \0 \x07\x1B!\0\v   \nAtj"+"cE@ +\b! +\0! )! \n!\f@@  \fAtj"\x07  \0Atj"(\06\0 \x07 )7 \x07 )\b7\b \x07 )\x007\0 \0 J\r\0  \0At"\fAr"\x07Atj!\b@ 	 \fAj"\fL@ \b+!\f\v  \fAtj+" \b+"  d"\b\x1B! \f \x07 \b\x1B!\x07\v \0!\f \x07!\0  cE\r\v\v  9\0  9  \xA7"\0;  9\b  \0Av:\0\v \nA\0J!\0 \nAk!\n \0\r\0\v@  )7  )7  )\b7\b  )\x007\0 	"AkAv!\nA\0!\x07 !@ \x07At"\fAr!\b  \x07Atj"	A j!\0@  \fAj"\x07L@ \b!\x07\f\v \x07 \b 	+0 	+Pc"\f\x1B!\x07 	A@k \0 \f\x1B!\0\v  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0! \x07 \nL\r\0\v@ A k" \0F@ \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0\f\v \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )\x007\0  )\b7\b  )7  (\06\0 \0 kA jAu"AH\r\0 \0+"  AkAv"\x07Atj"	+dE\r\0 \0+\b! \0+\0! \0)!@@ \0 	"(\06\0 \0 )7 \0 )\b7\b \0 )\x007\0 \x07E\r\0 !\0  \x07AkAv"\x07Atj"	+ c\r\v\v  9\0  9  \xA7"\0;  9\b  \0Av:\0\v Ak!	 AJ\r\0\v\f\v  	AtA`qj!\0 \r+\0!@ 	A\x81O@@ \0+" +cE@  cE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 \b(\06\0 \0 \b)7 \0 \b)\b7\b \0 \b)\x007\0 \b )7 \b (\06\0 \b )\b7\b \b )\x007\0 \0+ +cE\r  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0\f\v  c@  )7  )7  )\b7\b  )\x007\0  \b(\06\0  \b)7  \b)\b7\b  \b)\x007\0 \b )7 \b (\06\0 \b )\b7\b \b )\x007\0\f\v  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0 \r+\0 \0+cE\r\0  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 \b(\06\0 \0 \b)7 \0 \b)\b7\b \0 \b)\x007\0 \b )7 \b (\06\0 \b )\b7\b \b )\x007\0\v \0A k! A j!\x07 +\0!@ \0Ak"\f+\0" +0cE@  cE\r  )7  )7  )\b7\b  )\x007\0  \v(\06\0  \v)7  \v)\b7\b  \v)\x007\0 \v )7 \v (\06\0 \v )\b7\b \v )\x007\0 \f+\0 +0cE\r  \x07)7  \x07)7  \x07)\b7\b  \x07)\x007\0 \x07 (\06\0 \x07 )7 \x07 )\b7\b \x07 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v  c@  \x07)7  \x07)7  \x07)\b7\b  \x07)\x007\0 \x07 \v(\06\0 \x07 \v)7 \x07 \v)\b7\b \x07 \v)\x007\0 \v )7 \v (\06\0 \v )\b7\b \v )\x007\0\f\v  \x07)7  \x07)7  \x07)\b7\b  \x07)\x007\0 \x07 (\06\0 \x07 )7 \x07 )\b7\b \x07 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 +\0 \f+\0cE\r\0  )7  )7  )\b7\b  )\x007\0  \v(\06\0  \v)7  \v)\b7\b  \v)\x007\0 \v )7 \v (\06\0 \v )\b7\b \v )\x007\0\v \0A j!\x07 A@k!	 +\0!@ \0+0" +PcE@  cE\r  \x07)7  \x07)7  \x07)\b7\b  \x07)\x007\0 \x07 \n(\06\0 \x07 \n)7 \x07 \n)\b7\b \x07 \n)\x007\0 \n )7 \n (\06\0 \n )\b7\b \n )\x007\0 \0+0 +PcE\r  	)7  	)7  	)\b7\b  	)\x007\0 	 \x07(\06\0 	 \x07)7 	 \x07)\b7\b 	 \x07)\x007\0 \x07 )7 \x07 (\06\0 \x07 )\b7\b \x07 )\x007\0\f\v  c@  	)7  	)7  	)\b7\b  	)\x007\0 	 \n(\06\0 	 \n)7 	 \n)\b7\b 	 \n)\x007\0 \n )7 \n (\06\0 \n )\b7\b \n )\x007\0\f\v  	)7  	)7  	)\b7\b  	)\x007\0 	 \x07(\06\0 	 \x07)7 	 \x07)\b7\b 	 \x07)\x007\0 \x07 )7 \x07 (\06\0 \x07 )\b7\b \x07 )\x007\0 +\0 \0+0cE\r\0  \x07)7  \x07)7  \x07)\b7\b  \x07)\x007\0 \x07 \n(\06\0 \x07 \n)7 \x07 \n)\b7\b \x07 \n)\x007\0 \n )7 \n (\06\0 \n )\b7\b \n )\x007\0\v \0+0!@ \0+" \f+\0cE@  cE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 \x07(\06\0 \0 \x07)7 \0 \x07)\b7\b \0 \x07)\x007\0 \x07 )7 \x07 (\06\0 \x07 )\b7\b \x07 )\x007\0 \0+ \f+\0cE\r  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0\f\v  c@  )7  )7  )\b7\b  )\x007\0  \x07(\06\0  \x07)7  \x07)\b7\b  \x07)\x007\0 \x07 )7 \x07 (\06\0 \x07 )\b7\b \x07 )\x007\0\f\v  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0 \0+0 \0+cE\r\0  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 \x07(\06\0 \0 \x07)7 \0 \x07)\b7\b \0 \x07)\x007\0 \x07 )7 \x07 (\06\0 \x07 )\b7\b \x07 )\x007\0\v  )7  )7  )\b7\b  )\x007\0  \0(\06\0  \0)7  \0)\b7\b  \0)\x007\0 \0 )7 \0 (\06\0 \0 )\b7\b \0 )\x007\0\f\v +" \0+cE@  cE\r  )7  )7  )\b7\b  )\x007\0  \b(\06\0  \b)7  \b)\b7\b  \b)\x007\0 \b )7 \b (\06\0 \b )\b7\b \b )\x007\0 + \0+cE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v  c@  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 \b(\06\0 \0 \b)7 \0 \b)\b7\b \0 \b)\x007\0 \b )7 \b (\06\0 \b )\b7\b \b )\x007\0\f\v  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 \r+\0 +cE\r\0  )7  )7  )\b7\b  )\x007\0  \b(\06\0  \b)7  \b)\b7\b  \b)\x007\0 \b )7 \b (\06\0 \b )\b7\b \b )\x007\0\v Ak!@ \r\0 +" Ak+\0d\r\0 "\0!@ \r+\0 d@@ \0"A j!\0  +0cE\r\0\f\v\0\v@ A j"\0 O\r +0! \0!  cE\r\0\v\v " \0K@@ Ak!\x07 A k!  \x07+\0c\r\0\v\v +\b! +\0! )! \0 I@@  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0@ \0"\x07A j!\0  \x07+0cE\r\0\v@ "\x07A k!  \x07Ak+\0c\r\0\v \0 I\r\0\v\v \0A k" G@  (\06\0  )7  )\b7\b  )\x007\0\v  9\0  9\b \0A\bk" \xA7"\x07Av:\0  \x07;\0 \0Ak 9\0A\0!\f\v +\b! +\0! )! +! !	@ 	"\0A j!	 \0+0 c\r\0\v "!\f@ \0 F@@  	M@ !\f\f\v Ak!\0 A k"\f! \0+\0 cE\r\0\f\v\0\v@ \f"\0A k!\f \0Ak+\0 cE\r\0\v\v 	"\0 \f"I@@  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0@ \0"\x07A j!\0 \x07+0 c\r\0\v@ "\x07A k! \x07Ak+\0 cE\r\0\v \0 I\r\0\v\v \0A k" G@  (\06\0  )7  )\b7\b  )\x007\0\v  9\0  9\b \0A\bk"\x07 \xA7"Av:\0 \x07 ;\0 \0Ak 9\0 	 \fO@  \xEA!\x07 \0 \xEA@ ! !\0 \x07E\r\f\v \x07\r\v\v    \xD9A\0!\f\v\v\v  A j A@k A\xE0\0j A k\xEB\v A j$\0\v\x98\x7F#\0A k"$\0  6  6 A\0:\0  \x006\b  Aj6  Aj6\f  G@@  A\xC8\0\xFC\n\0\0 A\xC8\0j!\0@@@@ ,\0SA\0N@ \0 A\xC8\0j"(\b6\b \0 )\x007\0\f\v (L! (H!A\xA4\xEEA\x006\0A\xE4\0 \0  A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\v A\xD4\0j!\0 ,\0_A\0N@ \0 A\xD4\0j"(\b6\b \0 )\x007\0\f\v (X! (T!A\xA4\xEEA\x006\0A\xE4\0 \0  A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\r! ,\0SA\0N\r (P (H\xF9\f\v!\v@ A\bj"-\0\f\r\0 (\b(\0"\0 ((\0"F\r\0@ \0Ak,\0\0A\0H@ \0Ak(\0 \0A$k(\0\xF9\v \0A%k,\0\0A\0H@ \0A(k(\0 \0A0k(\0\xF9\v \0A\xF8\0k"\0 G\r\0\v\v \0\v  -\0p:\0p  )h7h  )`7`  (A\xF8\0j"6 A\xF8\0j" G\r\0\v\v A j$\0 \v\xA7\x7F \0(\0"@ \0 " \0("@  A\xF8\0lj!@ Ak,\0\0A\0H@ Ak(\0 A$k(\0\xF9\v A%k,\0\0A\0H@ A(k(\0 A0k(\0\xF9\v  A\xF8\0k"G\r\0\v \0(\0!\v kA\xF8\0m6 \0(\b \xF9 \0A\x006\b \0B\x007\0\v\v\xDE\x7F#\0Ak"$\0 \0 \xBA!\0A\xA4\xEEA\x006\0A\xE5\0 \0Aj Aj\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@!  \x006\f A\fj\x95 \0\v \0 /\xA8;\xA8 \0 )\xA07\xA0 \0 )\x987\x98 \0 )\x907\x90 \0A\xB0j!@@ ,\0\xBBA\0N@  A\xB0j"(\b6\b  )\x007\0\f\v (\xB4! (\xB0!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0 (\xBC6\xBC \0 (\xC0"6\xC0 @  (Aj6\v \0 -\0\xC8:\0\xC8 \0 (\xC46\xC4 Aj$\0\v! \0\xBD \0\v\xB5\v\x7F#\0Ak"$\0@@ \0(\b"("Aj"A\xB2\xA7\xEC	I@A\xB1\xA7\xEC	 (\b"At"\x07   \x07I\x1B A\xD8\x93\xF6O\x1B"\bA\xB2\xA7\xEC	O\r \0(! \bA\xD0l\x91!  \b6\f A\x006\b  6\0A\xA4\xEEA\x006\0   A\xD0lj"	6A\x82 	 \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\0! 	 ("A\xB0~l"\vj!\n @  A\xD0lj!\x07 ! \n!@ (\0! A\x006\0  6\0 (! A\x006  6 (\b! A\x006\b A\0:\0\x88 A\0:\0  6\b -\0\x88AF@ Aj AjA\xC8\0\xFC\n\0\0  (`6`  )X7X B\x007X A\x006`  (l6l  )d7d A\x006l B\x007d  )p7p  )x7x  -\0\x80:\0\x80 A:\0\x88\v  /\xA8;\xA8  )\xA07\xA0  )\x987\x98  )\x907\x90  (\xB86\xB8  )\xB07\xB0 A\x006\xB8 B\x007\xB0  (\xBC6\xBC  (\xC06\xC0 B\x007\xBC  -\0\xC8:\0\xC8  (\xC46\xC4 A\xD0j! A\xD0j" \x07G\r\0\v@ \xCB A\xD0j" \x07G\r\0\v (\0!\v  \n6\0 (\b  \b6\b A\xD0 \vkA\xD0m6 @ \xF9\v \0(\0 	A\xD0j6\0 Aj$\0\vO\0\vf\0\v! ("!\0   (\b"\x7F  A\xD0lj!\0@ \0A\xD0k"\0\xCB \0 G\r\0\v ( \0\vkA\xD0m6\b (\0"\0@ (\f \0\xF9\v \0\v\xDB\x07\x7F#\0A k"$\0@@@ \0(\b O@ \0(\0! \0(" I@ \x7F E@ !A\0\f\v  A0lj!@  )7  )\b7\b  )\x007\0  G@ Aj ("  ("\x07Atj \x07\x9D A$j ($"  (("\x07Atj \x07\x9D\v A0j! A0j" G\r\0\v \0(\0! \0(\vA0l j"6  6 A\0:\0  \x006\b  Aj6  Aj6\f@@  F@ !\f\v !@A\xA4\xEEA\x006\0A\xC7\0  \vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (A0j"6 A0j" G\r\0\v \0(\0!\v \0  kA0m6\f\v! A\bj\x9B \0  \0(\0kA0m6 \0\v  F\x7F @  )7  )\b7\b  )\x007\0  G@ Aj ("  ("Atj \x9D A$j ($"  (("Atj \x9D\v A0j! A0j" G\r\0\v \0(! \0(\0\v! \0   A0lj" G\x7F@ A\fk(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v Ak(\0"@ AkA\x006\0 Ak(\0 \xF9\v  A0k"G\r\0\v \0(\0 \vkA0m6\f\v \0\x9E A\xD6\xAA\xD5*O\rA\xD5\xAA\xD5* \0(\b"At"   I\x1B A\xAA\xD5\xAAO\x1B"A\xD6\xAA\xD5*O\r A0l\x91! \0 6\b \0A\x006 \0 6\0  6  6 A\0:\0  \x006\b  Aj6  Aj6\f@  F@ !\f\v !@A\xA4\xEEA\x006\0A\xC7\0  \vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (A0j"6 A0j" G\r\0\v \0(\0!\v \0  kA0m6\v A j$\0\vO\0\v! A\bj\x9B \0  \0(\0kA0m6 \0\v\xCA\x7F  G@@  A\xC8\0\xFC\n\0\0@  F\r\0 A\xC8\0j! A\xC8\0j! ,\0S!@ ,\0SA\0H@  (H  A\0H"\x1B (L  \x1B\xB1\f\v A\0H@  (H (L\xB2\f\v  (\b6\b  )\x007\0\v A\xD4\0j! A\xD4\0j! ,\0_! ,\0_A\0H@  (T  A\0H"\x1B (X  \x1B\xB1\f\v A\0H@  (T (X\xB2\f\v  (\b6\b  )\x007\0\v  -\0p:\0p  )h7h  )`7` A\xF8\0j! A\xF8\0j" G\r\0\v\v \0 6 \0 6\0\v\xDC\n\b\x7F@ \0(\b O@ \0("\n   \nK\x1B"@ A\xE0\0j! A\xD4\0j!	 A\xC8\0j!\b \0(\0!@  A\xC8\0\xFC\n\0\0@  F\r\0 A\xC8\0j! ,\0S!\x07@ ,\0SA\0H@  (H \b \x07A\0H"\x1B (L \x07 \x1B\xB1\f\v \x07A\0H@  (H (L\xB2\f\v  \b(\b6\b  \b)\x007\0\v A\xD4\0j! ,\0_!\x07 ,\0_A\0H@  (T 	 \x07A\0H"\x1B (X \x07 \x1B\xB1\f\v \x07A\0H@  (T (X\xB2\f\v  	(\b6\b  	)\x007\0\v  -\0:\0p  )\b7h  )\x007` A\xF8\0j! Ak"\r\0\v\v \0(!  \nM\r \0(\0 A\xF8\0lj"  \nkA\xF8\0lj!	 A\xE0\0j! A\xD4\0j!\x07 A\xC8\0j!@  A\xC8\0\xFC\n\0\0 A\xC8\0j!@@@@ ,\0SA\0N@  (\b6\b  )\x007\0\f\v (L!\b (H!A\xA4\xEEA\x006\0A\xE4\0   \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A\xD4\0j! ,\0_A\0N@  \x07(\b6\b  \x07)\x007\0\f\v (X!\b (T!A\xA4\xEEA\x006\0A\xE4\0   \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! ,\0SA\0N\r (P (H\xF9\f\v!\v \0  \0(\0kA\xF8\0m6 \0\v  -\0:\0p  )\b7h  )\x007` A\xF8\0j" 	G\r\0\v \0 	 \0(\0kA\xF8\0m6\v \0\xDB@ A\xA3\xC4\x88O\r\0A\xA2\xC4\x88 \0(\b"At"   I\x1B A\x91\xA2\xC4\bO\x1B"A\xA3\xC4\x88O\r\0 A\xF8\0l\x91! \0 6\b \0A\x006 \0 6\0  A\xF8\0lj!	 A\xE0\0j! A\xD4\0j!\x07 A\xC8\0j!@  A\xC8\0\xFC\n\0\0 A\xC8\0j!@@@@ ,\0SA\0N@  (\b6\b  )\x007\0\f\v (L!\b (H!A\xA4\xEEA\x006\0A\xE4\0   \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A\xD4\0j! ,\0_A\0N@  \x07(\b6\b  \x07)\x007\0\f\v (X!\b (T!A\xA4\xEEA\x006\0A\xE4\0   \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! ,\0SA\0N\r (P (H\xF9\f\v!\v \0  \0(\0kA\xF8\0m6 \0\v  -\0:\0p  )\b7h  )\x007` A\xF8\0j" 	G\r\0\v \0 	 \0(\0kA\xF8\0m6\vO\0\v \0 \0(\0" A\xF8\0lj"  G\x7F  A\xF8\0lj!@ Ak,\0\0A\0H@ Ak(\0 A$k(\0\xF9\v A%k,\0\0A\0H@ A(k(\0 A0k(\0\xF9\v  A\xF8\0k"G\r\0\v \0(\0 \vkA\xF8\0m6\v\x97\x7F \0-\0x! \0 A\xC8\0\xFC\n\0\0 A\xC8\0j! \0A\xC8\0j! AF@@ \0 F\r\0 ,\0S!@ \0,\0SA\0H@  (H  A\0H"\x1B (L  \x1B\xB1\f\v A\0H@  (H (L\xB2\f\v  (\b6\b  )\x007\0\v A\xD4\0j! \0A\xD4\0j! ,\0_! \0,\0_A\0H@  (T  A\0H"\x1B (X  \x1B\xB1\f\v A\0H@  (T (X\xB2\f\v  (\b6\b  )\x007\0\v \0 -\0p:\0p \0 )h7h \0 )`7` \0\v@ ,\0SA\0N@  (\b6\b  )\x007\0\f\v  (H (L\xAF\v \0A\xD4\0j!@ ,\0_A\0N@  A\xD4\0j"(\b6\b  )\x007\0\f\v (X! (T!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0! \0,\0SA\0H@ \0(P \0(H\xF9\v \0\v \0 -\0p:\0p \0 )h7h \0 )`7` \0A:\0x \0\vJ\x7F \0A\x8C66\0@ \0-\0AG\r\0 \0(\f"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0\vM\x7F \0A\x8C66\0@ \0-\0AG\r\0 \0(\f"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0\xF9\vi\x7FA\x91"A\x8C66\0 \0(! A\0:\0 A\0:\0\b  6 \0-\0AF@  \0(\b6\b  \0(\f"\x006\f \0@ \0 \0(Aj6\v A:\0\v \vb\x7F A\x8C66\0 \0(! A\0:\0 A\0:\0\b  6 \0-\0AF@  \0(\b6\b  \0(\f"\x006\f \0@ \0 \0(Aj6\v A:\0\v\v@\x7F@ \0-\0AG\r\0 \0(\f"\0E\r\0 \0 \0("Ak6 \r\0 \0 \0(\0(\b\0\0 \0\x90\v\v\xD8\x7F#\0Ak"$\0@ -\0AF@ (\f! (\b!\f\v@ (("E@ B\x007\b\f\v A\bj  (\0(\0 -\0AG\r\0 (\f"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v  (\b"6\b (\f! A:\0  6\f\v \0 6 \0 6\0 @  (Aj6\v Aj$\0\v\0 \0AjA\0 (A\xD07F\x1B\v\0A\xC87\v\x9D\x7F|~#\0A k"$\0A!@@@@@@  \0kAu\0\v Ak+\0 \0+cE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 A k"(\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v A k! \0A j! Ak"+\0!\x07 \0+0"\b \0+cE@ \x07 \bcE\r  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 \0+0 \0+cE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v \x07 \bc@  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 +\0 \0+0cE\r  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v \0A@k! \0A j! \0+P!\x07@ \0+0"\b \0+"	cE@ \x07 \bcE\r  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 \0+0 	cE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v \x07 \bc@  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 \x07 \0+0cE\r\0  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\v Ak+\0 \0+PcE\r  )7  )7  )\b7\b  )\x007\0  A k"(\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 \0+P \0+0cE\r  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 \0+0 \0+cE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v \0 \0A j \0A@k \0A\xE0\0j A k\xEB\f\v \0A j! \0A@k! \0+P!\x07@ \0+0"\b \0+"	cE@ \x07 \bcE\r  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 \0+0 	cE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v \x07 \bc@  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 \x07 \0+0cE\r\0  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\v \0A\xE0\0j" F\r\0@@ +"\x07 +cE\r\0 +\b!\b  )\b7\b +\0!	  )\x007\0  )7 )!\n  (\06\0@@ \x07 Ak+\0cE\r  A k"(\06\0  )7  )\b7\b  )\x007\0 " \0G\r\0\v \0!\v  	9\0  \x079  \n\xA7";  \b9\b  Av:\0 Aj"A\bG\r\0 A j F!\f\v "A j"!  G\r\0\vA!\v A j$\0 \v\xE0\f\x7F|#\0A k! +!@ +"\x07 \0+cE@  \x07cE\r  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 + \0+cE\r  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v  \x07c@  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\f\v  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 + +cE\r\0  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\v@ + +cE\r\0  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 + +cE\r\0  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 + \0+cE\r\0  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\v@ + +cE\r\0  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 + +cE\r\0  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 + +cE\r\0  )7  )7  )\b7\b  )\x007\0  (\06\0  )7  )\b7\b  )\x007\0  )7  (\06\0  )\b7\b  )\x007\0 + \0+cE\r\0  \0)7  \0)7  \0)\b7\b  \0)\x007\0 \0 (\06\0 \0 )7 \0 )\b7\b \0 )\x007\0  )7  (\06\0  )\b7\b  )\x007\0\v\v\xA5\x7F|#\0A0k"$\0 A\fj! (\0!\b (\0!\x07#\0A\xA0k"$\0 A\0:\0\x94 A\0:\0\x88 A\0:\0\x84 A\0:\0\xF8 A\0:\0\xF0 A\0:\0\xE8 A0j"-\0\bAF@  -\0\b:\0\xF0  )\x007\xE8\vA\xA4\xEEA\x006\0A\xE3\0 A\xB8j \b A\xE8jA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@ AG@A\xA4\xEEA\x006\0A\xE3\0 A\bj \x07 A\xE8jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\f\r A\x07:\0\v A\0:\0\x07 A\x9F(\0\x006\0 A\xA2(\0\x006\0\f\v!\f\v (\xBCE@ A\x07:\0\v A\0:\0\x07 A\xEB(\0\x006\0 A\xEE(\0\x006\0\f\vA\xA4\xEEA\x006\0 \x07 A\xB8j\xF4!	A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AF\r\0A\xA4\xEEA\x006\0 \x07 A\bj\xF4!\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 A\x07:\0\v \n 	D{\xAEG\xE1z\x84?\xA0dE\r A\0:\0\x07 A\xEE(\0\x006\0 A\xEB(\0\x006\0\f\v! A\bj\xBD\f\v A\0:\0\x07 A\xA2(\0\x006\0 A\x9F(\0\x006\0\v@ -\0\x90AG\r\0 ,\0wA\0H@ (t (l\xF9\v ,\0kA\0N\r\0 (h (`\xF9\v  A\bj6\x9C A\x9Cj\x95@ -\0\xC0AG\r\0 ,\0\xA7A\0H@ (\xA4 (\x9C\xF9\v ,\0\x9BA\0N\r\0 (\x98 (\x90\xF9\v  A\xB8j6\b A\bj\x95@ -\0\x94AG\r\0 ,\0\x93A\0N\r\0 (\x90 (\x88\xF9\v@ -\0\x84AG\r\0 (\xF8"E\r\0 A\x006\xFC (\x80 \xF9\v A\xA0j$\0\f\v!\v A\xB8j\xBD\v A\xE8j\x97 \0\v \0B\x0070 \0A\x006( \0B\x007\0 \0B\x007\b \0A\x006@@@@@@ ( ,\0" A\0H"\x1BA\x07G\r\0 (\f A\fj \x1B"(\0\0A\xE5\xDC\x95\x93\x07s (\0A\xF2\xCE\xA5\x8Bsr\r\0 (\0!@ ("E@ \0 6 \0 6\0\f\v  (Aj6 \0 6\0 \0(! \0 6 E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v@ \0A\bj" A\fjF\r\0 ,\0! \0,\0A\0H@A\xA4\xEEA\x006\0A\x80  (\f A\fj A\0H"\x1B (  \x1BA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v A\0H@A\xA4\xEEA\x006\0A\x81  (\f (A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v  (6\b  )\f7\0\v (\0!@ ("E@ A\x006   6 A\xDC86  Aj6(\f\v  (Aj6  (Aj6  6   6 A\xDC86  (Aj6  Aj6(  ("Ak6 \r\0  (\0(\b\0\0 \x90\v Aj \0AjV@ ((" AjF\x7FA E\rA\v!  (\0 j(\0\0\0\v@ E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v (\0! ("@  (Aj6\v \0 60 \0(4! \0 64 E\r  ("\0Ak6 \0E\r\f\v (\0!@ ("E@ \0 6 \0 6\0\f\v  (Aj6 \0 6\0 \0(! \0 6 E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0A\bj" A\fjF\r ,\0! \0,\0A\0H@A\xA4\xEEA\x006\0A\x80  (\f A\fj A\0H"\x1B (  \x1BA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v A\0N\rA\xA4\xEEA\x006\0A\x81  (\f (A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v! \0\xD7 ,\0A\0H@ ( (\f\xF9\v \0\v  (6\b  )\f7\0\v (\0!@ ("E@ A\x006   6 A\xA4;6  Aj6(\f\v  (Aj6  (Aj6  6   6 A\xA4;6  (Aj6  Aj6(  ("Ak6 \r\0  (\0(\b\0\0 \x90\v Aj \0AjV@ ((" AjF\x7FA E\rA\v!  (\0 j(\0\0\0\v@ E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v (\0! ("@  (Aj6\v \0 60 \0(4! \0 64 E\r  ("\0Ak6 \0\r\v  (\0(\b\0\0 \x90\v ,\0A\0H@ ( (\f\xF9\v A0j$\0\v\xBF\x7F#\0Ak"$\0@ \0-\0\x8CAG\r\0 \0,\0\x8BA\0N\r\0 \0(\x88 \0(\x80\xF9\v \0(p"@ \0A\x006t \0(x \xF9\v  \0A\xE4\0j6\b A\bj\x8E@ \0-\0<AG\r\0 \0,\0;A\0N\r\0 \0(8 \0(0\xF9\v \0( "@ \0A\x006$ \0(( \xF9\v  \0Aj6\f A\fj\x8E Aj$\0\v4\0 \0,\0kA\0H@ \0(h \0(`\xF9\v \0,\0\vA\0H@ \0(\b \0(\0\xF9\v\v\xBF\x7F \0A\0:\0 \0A\0:\0\0@\x7F@@ -\0AF@@ ("@  F@ \0 \x006 ("(\0(\f!A\xA4\xEEA\x006\0   \0\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v (\0(\b!A\xA4\xEEA\x006\0  \0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0 6\v \0A:\0\v \0A\0:\0, \0A\0:\0 @@@@@@@ -\0,AF@ \0A j!@ ,\0+A\0N@  A j"(\b6\b  )\x007\0\f\v ($! ( !A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0A:\0,\v \0 )878 \0 )070A\xA4\xEEA\x006\0A\xED\0 \0A@k A@k\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0A\0:\0\\ \0A\0:\0P -\0\\AG\r \0A\xD0\0j! ,\0[A\0H\r  A\xD0\0j"(\b6\b  )\x007\0\f\v! \x8C \0-\0AG\r	A \0 \0("F\r\b \r\x07\f	\v (T! (P!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0A:\0\\\v \0 /`;` \0\v!\f\v! \x8C \x8D\v \0\x90 \0\v! \0-\0AG\rA \0 \0("F\r E\r\vA\v!\0  (\0 \0j(\0\0\0\v \0\v\xE1\x7F#\0A\xB0k"$\0  )\x007\b  )\b7  )7 A j Aj\xEF! A\x88j!@@ ,\0\x8BA\0N@  A\x80j"(\b6\b  )\x007\0\f\v (\x84! (\x80!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0AA\x98\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@ A\xEC=6\0  )\b7\b  )7  )7A\xA4\xEEA\x006\0A\xA2 A j \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A\x88j! ,\0\x93A\0N@  (\b6\b  )\x007\0\f\vA\xA4\xEEA\x006\0A\xE4\0  (\x88 (\x8CA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \xF2\f\v!\v \xF9\f\v!\v A\bj\xF1 \0\v  6\xA8 A\x98j \0V@ (\xA8" A\x98jF\x7FA E\rA\v!  (\0 j(\0\0\0\v ,\0\x93A\0H@ (\x90 (\x88\xF9\v@ -\0|AG\r\0 ,\0{A\0N\r\0 (x (p\xF9\v@ -\0lAG\r\0 (`"E\r\0 A\x006d (h \xF9\v@ -\0LAG\r\0 ,\0KA\0N\r\0 (H (@\xF9\v@ -\x008AG\r\0  (0"F\x7FA E\rA\v!  (\0 j(\0\0\0\v A\xB0j$\0 \0\v! \xF2 \0\v\xCC\x7F \0,\0\x8BA\0H@ \0(\x88 \0(\x80\xF9\v@ \0-\0tAG\r\0 \0,\0sA\0N\r\0 \0(p \0(h\xF9\v@ \0-\0dAG\r\0 \0(X"E\r\0 \0A\x006\\ \0(` \xF9\v@ \0-\0DAG\r\0 \0,\0CA\0N\r\0 \0(@ \0(8\xF9\v@ \0-\x000AG\r\0 \0((" \0AjF\x7FA E\rA\v!\0  (\0 \0j(\0\0\0\v\v\xAD\x7F@ \0-\0\\AG\r\0 \0,\0[A\0N\r\0 \0(X \0(P\xF9\v@ \0-\0LAG\r\0 \0(@"E\r\0 \0A\x006D \0(H \xF9\v@ \0-\0,AG\r\0 \0,\0+A\0N\r\0 \0(( \0( \xF9\v@ \0-\0AG\r\0 \0 \0("F\x7FA E\rA\v!\0  (\0 \0j(\0\0\0\v\v\xE2\x7F#\0A\xB0k"$\0  )\x007\b  )\b7  )7 A j Aj\xEF! A\x88j!@@ ,\0\x8BA\0N@  A\x80j"(\b6\b  )\x007\0\f\v (\x84! (\x80!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0AA\x98\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@ A\xEC\xC1\x006\0  )\b7\b  )7  )7A\xA4\xEEA\x006\0A\xA2 A j \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A\x88j! ,\0\x93A\0N@  (\b6\b  )\x007\0\f\vA\xA4\xEEA\x006\0A\xE4\0  (\x88 (\x8CA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \xF2\f\v!\v \xF9\f\v!\v A\bj\xF1 \0\v  6\xA8 A\x98j \0V@ (\xA8" A\x98jF\x7FA E\rA\v!  (\0 j(\0\0\0\v ,\0\x93A\0H@ (\x90 (\x88\xF9\v@ -\0|AG\r\0 ,\0{A\0N\r\0 (x (p\xF9\v@ -\0lAG\r\0 (`"E\r\0 A\x006d (h \xF9\v@ -\0LAG\r\0 ,\0KA\0N\r\0 (H (@\xF9\v@ -\x008AG\r\0  (0"F\x7FA E\rA\v!  (\0 j(\0\0\0\v A\xB0j$\0 \0\v! \xF2 \0\v\xA2|\x7F@ (E\r\0 \0("\x07E\r\0 \0("\b \x07A0lj!\n@  \b|D\0\0\0\0\0\0\0\0 ("	E\r\0 (\0"\x07 	A\xF8\0lj!	 \0(\f\xB7D\0\0\0\0\0\0\xE0?\xA2 \b(\0\xB7\xA0 \0+\0\xA3!@@ \x07+\0 eE\r\0  \x07+\bcE\r\0D\0\0\0\0\0\0\0\0 \x07+ \x07-\0`\x1B\f\v \x07A\xF8\0j"\x07 	G\r\0\vD\0\0\0\0\0\0\0\0\v\xE7 \b+\b" \b+"\xA2\x9F\xA2\xA0!  \xA0!  \xA0! \bA0j"\b \nG\r\0\vD\0\0\0\0\0\0\0\0!  \xA2"D\0\0\0\0\0\0\0\0a\r\0 \x9A  -\0\x90\x1B \x9F\xA3!\v \v\xD9\b	\x7F#\0A\x80k"$\0 (! Aj! \0 \xBA"Aj!\0\x7F@@@ E@A\xA4\xEEA\x006\0A\xE5\0 \0 \vA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\r!\0  6\b A\bj\x95 \0\0\vA\xA4\xEEA\x006\0A\xE5\0 \0 \v!\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF@!\0  6\b A\bj\x95 \0\0\v  /\xA8;\xA8  )\xA07\xA0  )\x987\x98  )\x907\x90 ("@ (\0"\0 A\xF8\0lj!\n A\xE8\0j! A\xDC\0j!\x07 A\xD0\0j!	@A\xA4\xEEA\x006\0A\xA8 A\bj   \0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 A\bjA\xC8\0\xFC\n\0\0 \0A\xC8\0j! \0,\0SA\0H@ \0(P \0(H\xF9 A\x006\b B\x007\0\v  	(\b6\b  	)\x007\0 A\0:\0P A\0:\0[ \0A\xD4\0j!@ \0,\0_A\0N@  \x07(\b6\b  \x07)\x007\0 \0 -\0:\0p \0 )\b7h \0 )\x007`\f\v \0(\\ \0(T\xF9 ,\0[!\v  \x07(\b6\b  \x07)\x007\0 A\0:\0\\ A\0:\0g \0 -\0:\0p \0 )\b7h \0 )\x007` \vA\0N\r\0 (X (P\xF9\v \0A\xF8\0j"\0 \nG\r\0\v\v -\0\x88E\rA\xA4\xEEA\x006\0A\xA8 A\bj   \bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG@ -\0\x88! \b A\bjA\xC8\0\xFC\n\0\0 A\xD8\0j! A\xD0\0j!\0@ AF@ ,\0cA\0H@ (` (X\xF9\v  \0(\b6\b  \0)\x007\0 A\0:\0P A\0:\0[ A\xE4\0j!\0 ,\0oA\0H@ (l (d\xF9\v \0 (d6\b \0 )\\7\0 A\0:\0g A\0:\0\\  -\0x:\0\x80  )p7x  )h7p\f\v  \0(\b6\b  \0)\x007\0 \0B\x007\0 \0A\x006\b  (d6l  )\\7d A\x006d B\x007\\  )h7p  )p7x  -\0x:\0\x80 A:\0\x88\v ,\0[A\0N\r (X (P\xF9\f\v\f\v  /\xA8;\xA8  )\xA07\xA0  )\x987\x98  )\x907\x90\v A\x80j$\0\v\v!\0 \xBD \0\0\v\x9D\f\b\x7F|#\0A\x80k"$\0 A\xC8\0j!@@@@@ (L"\b ,\0S" A\0H"\x1BAG\r\0 (\0  \x1B(\0\0A\xE1\xD8\xD1\x8BG\r\0 -\0`AG\r\v \0 A\xC8\0\xFC\n\0\0 \0A\xC8\0j!@ E@  (\b6\b  )\x007\0\f\v  (\0 \b\xAF\v \0A\xD4\0j! ,\0_A\0N@  A\xD4\0j"(\b6\b  )\x007\0\f\v (X! (T!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \0,\0SA\0N\r \0(P \0(H\xF9\f\v A\xE0\0j!	@@ ("\bE\r\0 (\0" \bA\xF8\0lj!\b +\0 +\b\xA0D\0\0\0\0\0\0\xE0?\xA2!\f@@@ +\0 \feE\r\0 \f +\bcE\r\0  A\xC8\0\xFC\n\0\0 A\xC8\0j!\b@ ,\0SA\0N@ \b A\xC8\0j"\x07(\b6\b \b \x07)\x007\0\f\v \b (H (L\xAF\v A\xD4\0j!\x07 ,\0_A\0N@ \x07 A\xD4\0j"\n(\b6\b \x07 \n)\x007\0\f\v (X!\n (T!\vA\xA4\xEEA\x006\0A\xE4\0 \x07 \v \nA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AG\r! ,\0SA\0N\r (P (H\xF9 \0\v A\xF8\0j" \bG\r\f\v\v  -\0p:\0p  )h7h  )`7` A:\0x@@@ ,\0_"\nA\0N\r\0 (XAG\r\0 (T"\x07)\0\0B\xF0\xDE\xB1\x8B\xA6\xAE\x9A\xB2\xE1\0\x85 \x07)\0\bB\xE4\xCA\x81\xC9\xE6\xED\xD8\xB2\xF2\0\x85\x84 \x073\0B\xF4\xC2\x85\x84B\0R\r\0A!\f\vA\0!@ -\0\x90 -\0\x90F\r\0 (L ,\0S" A\0H"\x1BAF@ (H \b \x1B"(\0\0A\xE2\xC2\xA5\xC3\x07s -\0A\xE1\0srE\r\v +0D\0\0\0\0\0\0\xD0?f!\v \nA\0N\r (T!\x07\v (\\ \x07\xF9\v ,\0SA\0H@ (P (H\xF9 E\r\f\v \r\v \0 A\xC8\0\xFC\n\0\0 \0A\xC8\0j!@ ,\0SA\0N@  (\b6\b  )\x007\0\f\v  (H (L\xAF\v \0A\xD4\0j!@ ,\0_A\0N@  A\xD4\0j"(\b6\b  )\x007\0\f\v (X! (T!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0! \0,\0SA\0N\r \0(P \0(H\xF9 \0\v \0 	-\0:\0p \0 	)\b7h \0 	)\x007`\f\v \0 A\xC8\0\xFC\n\0\0 \0A\xC8\0j!@ ,\0SA\0N@  (\b6\b  )\x007\0\f\v  (H (L\xAF\v \0A\xD4\0j!@ ,\0_A\0N@  A\xD4\0j"(\b6\b  )\x007\0\f\v (X! (T!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0! \0,\0SA\0N\r \0(P \0(H\xF9 \0\v \0 	-\0:\0p \0 	)\b7h \0 	)\x007`@ \0,\0SA\0H@ \0A6L \0(H!\f\v \0A:\0S\v A\0:\0 A\xFF-\0\0:\0 A\xFB(\0\x006\0\0A\xA4\xEEA\x006\0A\xEE\0 A\xCE\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \0\xBE \0\v \0\v \0 -\0p:\0p \0 )h7h \0 )`7`\v A\x80j$\0\v\n\0 \0\xEB\xF9\v@\x7F \0A\xDC86\0@ \0(\b"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0\vC\x7F \0A\xDC86\0@ \0(\b"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0\xF9\v;\x7FA\f\x91"A\xDC86\0  \0(6  \0(\b"\x006\b \0@ \0 \0(Aj6\v \v2\0 A\xDC86\0  \0(6  \0(\b"\x006\b \0@ \0 \0(Aj6\v\v6\x7F@ \0(\b"\0E\r\0 \0 \0("Ak6 \r\0 \0 \0(\0(\b\0\0 \0\x90\v\v*\0 \0 (6\0 \0 (\b"6 @  (Aj6\v\v\0 \0AjA\0 (A\xA8:F\x1B\v\0A\xA0:\v@\x7F \0A\xA4;6\0@ \0(\b"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0\vC\x7F \0A\xA4;6\0@ \0(\b"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0\xF9\v;\x7FA\f\x91"A\xA4;6\0  \0(6  \0(\b"\x006\b \0@ \0 \0(Aj6\v \v2\0 A\xA4;6\0  \0(6  \0(\b"\x006\b \0@ \0 \0(Aj6\v\v\0 \0AjA\0 (A\xF0<F\x1B\v\0A\xE8<\v\0 \0A\xEC=6\0 \0A\bj\xF1 \0\v\0 \0A\xEC=6\0 \0A\bj\xF1 \0\xF9\v\xF2\x7FA\x98\x91"A\xEC=6\0  \0)\b7\b  \0)7  \0)7A\xA4\xEEA\x006\0A\xA2 A j \0A j\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@ A\x88j! \0,\0\x93A\0N@  \0A\x88j"\0(\b6\b  \0)\x007\0\f\v \0(\x8C! \0(\x88!\0A\xA4\xEEA\x006\0A\xE4\0  \0 A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\r!\0 \xF2\f\v!\0\v \xF9 \0\0\v \v\xB7\x7F A\xEC=6\0  \0)\b7\b  \0)7  \0)7 A j \0A j\xEF! A\x88j!@ \0,\0\x93A\0N@  \0A\x88j"\0(\b6\b  \0)\x007\0\f\v \0(\x8C! \0(\x88!\0A\xA4\xEEA\x006\0A\xE4\0  \0 A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\r\0!\0 \xF2 \0\0\v\v\n\0 \0A\bj\xF1\v\xB6\v\x7F~|@#\0A\xB0k"$\0 A\0:\0\x90 A\0:\0x@\x7F@@ A\bj"-\x000AF@@ (("@ Aj F@  A\xF8\0j6\x88 (\0(\f!A\xA4\xEEA\x006\0   A\xF8\0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v (\0(\b!A\xA4\xEEA\x006\0  \0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v  6\x88\v A:\0\x90\v A\0:\0\xA4 A\0:\0\x98 A\x98j!@@@@@ -\0DAF@ ,\0CA\0N@  A8j"(\b6\b  )\x007\0\f\v (<! (8!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!@ -\0\xA4AG\r\0 ,\0\xA3A\0N\r\0 (\xA0 (\x98\xF9\v -\0\x90AG\r	A (\x88" A\xF8\0jF\r\b \r\x07\f	\v@ ,\0\x8BA\0N@  A\x80j"(\b6\b  )\x007\0\f\v (\x84! (\x80!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A:\0\xA4\f\v A:\0\xA4 A\x80j! ,\0\x8B! ,\0\xA3A\0H@ (\x80! (\x84!\x07A\xA4\xEEA\x006\0A\x80    A\0H"\x1B \x07  \x1BA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v A\0N\r (\x84! (\x80!A\xA4\xEEA\x006\0A\x81   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f\v  (\b6\b  )\x007\0\v  )\0"\b7   )\b"	7 +!\nA\xA4\xEEA\x006\0  \b7  	7\bA\xA1 A(j Aj A\bj \n A\xF8\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@A\xA4\xEEA\x006\0AA\xE0\0\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\xB036\0 B\x007  )(7  )07  (86  (<! A\x006<  6$ (@! A\x006@  6( (D! A\x006D  6, (H! A\x006H  60 (L! A\x006L  64 (P! A\x006P  68 (T! A\0:\0L A\0:\0@  6< Aj! A<j! -\0dAF@ A@k" (`6\b  )X7\0 B\x007X A\x006` A:\0L\v  )p7X  )h7P \0 6 \0 6\0  6\xAC A\xACj\x8E@ -\0\xA4AG\r\0 ,\0\xA3A\0N\r\0 (\xA0 (\x98\xF9\v@ -\0\x90AG\r\0 (\x88" A\xF8\0jF\x7FA E\rA\v!  (\0 j(\0\0\0\v A\xB0j$\0\f\x07\v!\f\v! A(j\x8F\v A\xF8\0j\x90 \0\v! -\0\x90AG\rA (\x88" A\xF8\0jF\r E\r\vA\v!  (\0 j(\0\0\0\v \0\v\v\0 \0A\bjA\0 (A\xA4\xC0\0F\x1B\v\0A\x9C\xC0\0\v\0 \0A\xEC\xC1\x006\0 \0A\bj\xF1 \0\v\0 \0A\xEC\xC1\x006\0 \0A\bj\xF1 \0\xF9\v\xF3\x7FA\x98\x91"A\xEC\xC1\x006\0  \0)\b7\b  \0)7  \0)7A\xA4\xEEA\x006\0A\xA2 A j \0A j\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@ A\x88j! \0,\0\x93A\0N@  \0A\x88j"\0(\b6\b  \0)\x007\0\f\v \0(\x8C! \0(\x88!\0A\xA4\xEEA\x006\0A\xE4\0  \0 A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\r!\0 \xF2\f\v!\0\v \xF9 \0\0\v \v\xB8\x7F A\xEC\xC1\x006\0  \0)\b7\b  \0)7  \0)7 A j \0A j\xEF! A\x88j!@ \0,\0\x93A\0N@  \0A\x88j"\0(\b6\b  \0)\x007\0\f\v \0(\x8C! \0(\x88!\0A\xA4\xEEA\x006\0A\xE4\0  \0 A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\r\0!\0 \xF2 \0\0\v\v\xB6\v\x7F~|@#\0A\xB0k"$\0 A\0:\0\x90 A\0:\0x@\x7F@@ A\bj"-\x000AF@@ (("@ Aj F@  A\xF8\0j6\x88 (\0(\f!A\xA4\xEEA\x006\0   A\xF8\0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v (\0(\b!A\xA4\xEEA\x006\0  \0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v  6\x88\v A:\0\x90\v A\0:\0\xA4 A\0:\0\x98 A\x98j!@@@@@ -\0DAF@ ,\0CA\0N@  A8j"(\b6\b  )\x007\0\f\v (<! (8!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!@ -\0\xA4AG\r\0 ,\0\xA3A\0N\r\0 (\xA0 (\x98\xF9\v -\0\x90AG\r	A (\x88" A\xF8\0jF\r\b \r\x07\f	\v@ ,\0\x8BA\0N@  A\x80j"(\b6\b  )\x007\0\f\v (\x84! (\x80!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A:\0\xA4\f\v A:\0\xA4 A\x80j! ,\0\x8B! ,\0\xA3A\0H@ (\x80! (\x84!\x07A\xA4\xEEA\x006\0A\x80    A\0H"\x1B \x07  \x1BA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v A\0N\r (\x84! (\x80!A\xA4\xEEA\x006\0A\x81   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f\v  (\b6\b  )\x007\0\v  )\0"\b7   )\b"	7 +!\nA\xA4\xEEA\x006\0  \b7  	7\bA\xA5 A(j Aj A\bj \n A\xF8\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@A\xA4\xEEA\x006\0AA\xE0\0\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\xB036\0 B\x007  )(7  )07  (86  (<! A\x006<  6$ (@! A\x006@  6( (D! A\x006D  6, (H! A\x006H  60 (L! A\x006L  64 (P! A\x006P  68 (T! A\0:\0L A\0:\0@  6< Aj! A<j! -\0dAF@ A@k" (`6\b  )X7\0 B\x007X A\x006` A:\0L\v  )p7X  )h7P \0 6 \0 6\0  6\xAC A\xACj\x8E@ -\0\xA4AG\r\0 ,\0\xA3A\0N\r\0 (\xA0 (\x98\xF9\v@ -\0\x90AG\r\0 (\x88" A\xF8\0jF\x7FA E\rA\v!  (\0 j(\0\0\0\v A\xB0j$\0\f\x07\v!\f\v! A(j\x8F\v A\xF8\0j\x90 \0\v! -\0\x90AG\rA (\x88" A\xF8\0jF\r E\r\vA\v!  (\0 j(\0\0\0\v \0\v\v\0 \0A\bjA\0 (A\xA4\xC4\0F\x1B\v\0A\x9C\xC4\0\v\xD6\x7F|#\0A\xA0k"$\0 A\xF4\0j (" \x96 \0A\x006$ \0B\x007 \0 6\b \0 9\0 \0 (t6\f \0 (x6 \0 (|6 \0 (\x806@ \xB7 D\0\0\0\0\0\0\xD0?\xA2fE\r\0 \0Aj!A\xA4\xEEA\x006\0A\xCF A\xC4\0j A\xF4\0j\rA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0\x7F@@ \x07AG@A\xA4\xEEA\x006\0A\xD0 A8j  (t (xA\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ (8"\n (<"E\r \n Atj! A,j! A j!\f A\xE8\0j! A\xDC\0j! A\xD0\0j! (\0!@\x7F@@ \n(\0!\v@ (t"A\0L\r\0  \vAtj!A\0! (P!\x07 (D! AG@ Aq! A\xFE\xFF\xFF\xFF\x07q!\rA\0!@ \x07 At"\bj  \bj+\0  Atj*\0\xBB\xA29\0 \x07 Ar"\bAt"	j  	j+\0  \bAtj*\0\xBB\xA29\0 Aj! Aj" \rG\r\0\v E\r\v \x07 At"j  j+\0  Atj*\0\xBB\xA29\0\vA\xA4\xEEA\x006\0A  (|  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@D\0\0\0\0\0\0\0\0!D\0\0\0\0\0\0\0\0!@ (\x88"\bE\r\0 (h! (\\!\x07 (\x84"! \bAt"	Ak"AqE@ \x07 (\0At"j+\0" \xA2  j+\0" \xA2\xA0! Aj!\v E\r\0  	j!@  \x07 (\0At"j+\0" \xA2  j+\0" \xA2\xA0\xA0 \x07 (At"j+\0" \xA2  j+\0" \xA2\xA0\xA0! A\bj" G\r\0\v\v D\0\0\0\0\0\0\0@ (|\xB7\xA3"\xA2!@ (\x94"E\r\0 (h! (\\!\x07 (\x90"! At"	Ak"AqE@ \x07 (\0At"j+\0" \xA2  j+\0" \xA2\xA0! Aj!\v E\r\0  	j!@  \x07 (\0At"j+\0" \xA2  j+\0" \xA2\xA0\xA0 \x07 (At"j+\0" \xA2  j+\0" \xA2\xA0\xA0! A\bj" G\r\0\v\v \fB\x007 \fB\x007\b \fB\x007\0   \xA29  9  \v6\bA\xA4\xEEA\x006\0 A\x006\x9CA\xD1 \f \b A\x9CjA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0 (\x88! A\x006\x9CA\xD1   A\x9CjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r@ (\x88"E\r\0A\0! (,!\x07 (h! ( ! (\\!\b (\x84!	 AG@ Aq! A~q!A\0!\r@  At"j \b  	j(\0At"\vj+\0\xB68\0  \x07j  \vj+\0\xB68\0  Ar"j \b  	j(\0At"\vj+\0\xB68\0  \x07j  \vj+\0\xB68\0 Aj! \rAj"\r G\r\0\v E\r\v  At"j \b  	j(\0At"j+\0\xB68\0  \x07j  j+\0\xB68\0\v \0( " \0($G\rA\xA4\xEEA\x006\0A\xD2  A\bj\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! A\bj\x9A\f\x07\v\f\v (\0 A0lj" )7  )7\b  )\b7\0 ( ! A\x006   6 ($! A\x006$  6 ((! A\x006(  6  (,! A\x006,  6$ (0! A\x0060  6( (4! A\x0064  6, A0j!\v \0  \0(kA0m6  (,"@ A\x0060 (4 \xF9\v ( "@ A\x006$ (( \xF9\v \nAj"\n F\r	\f\v\v!\f\v\v! A\bj\x9A\v (8"E\r A\x006< (@ \xF9\f\v!\v A\xC4\0j\x9B\f\v!\v  6D A\xC4\0j\x8E A\xF4\0j\x9C \0\v (8\v"\n@ A\x006< (@ \n\xF9\v (h"@ A\x006l (p \xF9\v (\\"@ A\x006` (d \xF9\v (P"@ A\x006T (X \xF9\v (D"E\r\0 A\x006H (L \xF9\v (\x90"@ A\x006\x94 (\x98 \xF9\v (\x84"@ A\x006\x88 (\x8C \xF9\v A\xA0j$\0\v\xEA\x07\x7F|#\0A k"$\0 \0B\x007  \0B\x007 \0B\x007 \0B\x007\b \0|D\0\0\0\0\0\0\xF8\x7F D\0\0\0\0\0\0\xE0?\xA0\x9C"\n \nb\r\0 \xB7"\v E \nD\0\0\0\0\0\0\0\0aq\r\0 \n \v \n \vc\x1B\v\xFC"6\0 \0 D\0\0\0\0\0\0\xE0?\xA2D\0\0\0\0\0\0\xE0?\xA0\x9C\xFC"6@@@@@@ A\0L@A\b\xC2!A\xA4\xEEA\x006\0A\xDB\0 A\xF3\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\xC886\0A\xA4\xEEA\x006\0A\xD3\0 A\xD04A\xD4\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\vA\xA4\xEEA\x006\0 M!\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0 \n \xB7\xA0\xFC\xA5!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6\b A\x006\b A\x7FH\r \0Aj! \0Aj!\x07A\0!@@  \xB7\xA2 \xB7\xA3"\nD\0\0\0\0\0\x004@f"E\r\0 \nD\0\0\0\0\0\0i@eE\r\0  \0( \0("\bAtj"6\f \0(!	  \x076  A\bj6  A\fj6 \0\x7F \b 	G@  6\0 Aj\f\vA\xA4\xEEA\x006\0A\xD9\0 Aj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\f\v \0(kAu6\v@ E\r\0 \nD\0\0\0\0\0\x88\xD3@eE\r\0  \0( \0( "Atj"6\f \0($!  6  A\bj6  A\fj6 \0\x7F  G@  (\b6\0 Aj\f\vA\xA4\xEEA\x006\0A\xD9\0 Aj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\f\v \0(kAu6 \v  (\b"Aj"6\b  \0(\b"AmH\r\0\v\f\v! \xC3\f\v!\f\v \0 \0(\x7F \0((\0A\0\v6\f A j$\0\v!\v \0\x9C \v\0\v\xEE\x7F~#\0Ak"$\0 (\b! \0B\x007( \0B\x007  \0B\x007 \0B\x007 \0B\x007\b \0B\x007\0 (\0!A\xA4\xEEA\x006\0A\xD4  \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 Am!\x7F@@@ AG@ (\0! )\0! \0 (\b6\b \0 7\0A\xA4\xEEA\x006\0 B\x007\0A \0A\fj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0 B\x007\0A \0Aj Aj" A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0 B\x007\0A \0A$j  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r Aj$\0\v\f\v\f\v\f\v\v! \0\x9B \0\v\xA9\x07\x7F}@@ \0(\b" O@ \0(\0!\b@ \0("   K\x1B"	E\r\0 *\0!\n \b! 	"A\x07q"@@  \n8\0 Ak! Aj! \x07Aj"\x07 G\r\0\v\v 	A\bI\r\0@  \n8  \n8  \n8  \n8  \n8\f  \n8\b  \n8  \n8\0 A j! A\bk"\r\0\v\v  M\r \b Atj"  kAtj! *\0!\n@  \n8\0 Aj" G\r\0\v \0 AtAu6\v \0(\0"\x07\x7F \0A\x006 \x07\xF9 \0A\x006\b \0B\x007\0A\0 \v! A\x80\x80\x80\x80O\rA\xFF\xFF\xFF\xFF At"   I\x1B A\xFF\xFF\xFF\xFFO\x1B"A\x80\x80\x80\x80O\r At\x91! \0 6\b \0 6\0 *\0!\n ! At"Ak"AvAjA\x07q"\x07@A\0!@  \n8\0 Aj! Aj" \x07G\r\0\v\v AI\r\0  j!@  \n8  \n8  \n8  \n8  \n8\f  \n8\b  \n8  \n8\0 A j" G\r\0\v\v \0 6\vO\0\v\x8E\x7F#\0Ak"$\0@ \0("Aj"A\xD6\xAA\xD5*I@A\xD5\xAA\xD5* \0(\b"At"   I\x1B A\xAA\xD5\xAAO\x1B"A\xD6\xAA\xD5*O\r A0l\x91!  6\f  6\0   A0lj"6  )7  )\b7\b  )\x007\0 (! A\x006  6 (! A\x006  6 ( ! A\x006   6  ($! A\x006$  6$ ((! A\x006(  6( (,! A\x006,  6,A\xA4\xEEA\x006\0 A6\b  \0 \0Aj \0A\bj\xA9A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ ("!   (\b"\0\x7F  \0A0lj!@ A\fk(\0"\0@ A\bkA\x006\0 Ak(\0 \0\xF9\v Ak(\0"\0@ AkA\x006\0 Ak(\0 \0\xF9\v  A0k"G\r\0\v ( \vkA0m6\b (\0"@ (\f \xF9\v Aj$\0 A0j\v! \xAA \0\vO\0\vf\0\v<\x7F \0($"@ \0A\x006( \0(, \xF9\v \0("@ \0A\x006 \0(  \xF9\v\vt\x7F \0($"@ \0A\x006( \0(, \xF9\v \0("@ \0A\x006 \0(  \xF9\v \0(\f"@ \0A\x006 \0( \xF9\v \0(\0"@ \0A\x006 \0(\b \xF9\v\v<\x7F \0("@ \0A\x006  \0($ \xF9\v \0("@ \0A\x006 \0( \xF9\v\v\xC5\x7F|#\0A\xA0k"$\0 A\xF4\0j (" \x96 \0A\x006$ \0B\x007 \0 6\b \0 9\0 \0 (t6\f \0 (x6 \0 (|6 \0 (\x806@ \xB7 D\0\0\0\0\0\0\xD0?\xA2fE\r\0 \0Aj!A\xA4\xEEA\x006\0A\xCF A\xC4\0j A\xF4\0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0\x7F@@ AG@A\xA4\xEEA\x006\0A\xD0 A8j  (t (xA\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ (8"\n (<"E\r \n Atj! A,j! A j!\r A\xE8\0j! A\xDC\0j! A\xD0\0j! (\0!@\x7F@@ \n(\0!\v@ (t"A\0L\r\0  \vAtj!A\0! (P! (D!\x07 AG@ Aq!\f A\xFE\xFF\xFF\xFF\x07q!\bA\0!	@  At"j  j+\0  \x07j+\0\xA29\0  A\br"j  j+\0  \x07j+\0\xA29\0 Aj! 	Aj"	 \bG\r\0\v \fE\r\v  At"j  j+\0  \x07j+\0\xA29\0\vA\xA4\xEEA\x006\0A  (|  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@D\0\0\0\0\0\0\0\0!D\0\0\0\0\0\0\0\0!@ (\x88"	E\r\0 (h! (\\! (\x84"! 	At"\bAk"\x07AqE@  (\0At"j+\0" \xA2  j+\0" \xA2\xA0! Aj!\v \x07E\r\0  \bj!\x07@   (\0At"j+\0" \xA2  j+\0" \xA2\xA0\xA0  (At"j+\0" \xA2  j+\0" \xA2\xA0\xA0! A\bj" \x07G\r\0\v\v D\0\0\0\0\0\0\0@ (|\xB7\xA3"\xA2!@ (\x94"\x07E\r\0 (h! (\\! (\x90"! \x07At"\bAk"\x07AqE@  (\0At"j+\0" \xA2  j+\0" \xA2\xA0! Aj!\v \x07E\r\0  \bj!\x07@   (\0At"j+\0" \xA2  j+\0" \xA2\xA0\xA0  (At"j+\0" \xA2  j+\0" \xA2\xA0\xA0! A\bj" \x07G\r\0\v\v \rB\x007 \rB\x007\b \rB\x007\0   \xA29  9  \v6\bA\xA4\xEEA\x006\0 A\x006\x9CA\xD1 \r 	 A\x9CjA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0 (\x88! A\x006\x9CA\xD1   A\x9CjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r@ (\x88"E\r\0A\0! (,! (h! ( !\x07 (\\!	 (\x84!\b AG@ Aq! A~q!A\0!\v@ \x07 At"j 	  \bj(\0At"\fj+\0\xB68\0  j  \fj+\0\xB68\0 \x07 Ar"j 	  \bj(\0At"\fj+\0\xB68\0  j  \fj+\0\xB68\0 Aj! \vAj"\v G\r\0\v E\r\v \x07 At"j 	  \bj(\0At"j+\0\xB68\0  j  j+\0\xB68\0\v \0( " \0($G\rA\xA4\xEEA\x006\0A\xD2  A\bj\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! A\bj\x9A\f\x07\v\f\v (\0 A0lj" )7  )7\b  )\b7\0 ( ! A\x006   6 ($! A\x006$  6 ((! A\x006(  6  (,! A\x006,  6$ (0! A\x0060  6( (4! A\x0064  6, A0j!\v \0  \0(kA0m6  (,"@ A\x0060 (4 \xF9\v ( "@ A\x006$ (( \xF9\v \nAj"\n F\r	\f\v\v!\f\v\v! A\bj\x9A\v (8"E\r A\x006< (@ \xF9\f\v!\v A\xC4\0j\x9B\f\v!\v  6D A\xC4\0j\x8E A\xF4\0j\x9C \0\v (8\v"\n@ A\x006< (@ \n\xF9\v (h"@ A\x006l (p \xF9\v (\\"@ A\x006` (d \xF9\v (P"@ A\x006T (X \xF9\v (D"E\r\0 A\x006H (L \xF9\v (\x90"@ A\x006\x94 (\x98 \xF9\v (\x84"@ A\x006\x88 (\x8C \xF9\v A\xA0j$\0\v\xE2|\x7F@ \0( "E\r\0 \0(!@ A0l"A0k"\x07A0nAjAq"\bE@ !\0\f\v !\0@ \0"A0j!\0  +\xA0!  +\b\xA0! Aj" \bG\r\0\v\v \x07A\x8FM\r\0  j!@  \0+\xA0 \0+@\xA0 \0+p\xA0 \0+\xA0\xA0!  \0+\b\xA0 \0+8\xA0 \0+h\xA0 \0+\x98\xA0! \0A\xC0j"\0 G\r\0\v\vD\0\0\0\0\0\0\0\0  \xA3 D\0\0\0\0\0\0\0\0e\x1B\v\xC5\b\x7F|#\0A k"$\0 \0A\x006\b \0B\x007\0@ ( "@ ("\x07 A0lj!	@D\0\0\0\0\0\0\0\0!\f@ ("E\r\0 (\0" Atj! (\f\xB7D\0\0\0\0\0\0\xE0?\xA2 \x07(\0\xB7\xA0 +\0\xA3!\r@ -\0"\nAO@A\xA4\xEEA\x006\0A\xD6A\x97	A\xDA	 \nA\xFFG\x1B\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\v@ \r  +\0\xA0f@ \r  +\b\xA0c\r\v A j" G\r\f\v\v +\x9D!\f\v  \f9\0  \v \bAtj"6\f \0(\b!  \x006  6  A\fj6 \0\x7F  \bG@  \f9\0 A\bj\f\vA\xA4\xEEA\x006\0A\xD7 Aj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\f\v \0(\0"\vkAu"\b6 \x07A0j"\x07 	G\r\0\v\v A j$\0\v! \0(\0"@ \0A\x006 \0(\b \xF9\v \0\v$\x7FA\b\xC2" \x006 A\xB0\xDC6\0 A\xBC\xDCA\f\0\v\x9B\b\r\x7F\x07|}#\0A@j"$\0 \0 (6 \0 )7 \0 )\b7\b \0 )\x007\0 \0A\x006$ \0B\x007 \0Aj"\n ("  ( "A0lj \x91 \0("\x07! \0 \x07 \0( "\x7F \x07 A0lj!@ A\fk(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v Ak(\0"@ AkA\x006\0 Ak(\0 \xF9\v \x07 A0k"G\r\0\v \n(\0 \vkA0m6  ( @ A4j!\v A(j!	@D\0\0\0\0\0\0\0\0! ( \bK@ (\0 \bAtj+\0!\v ( \bA0lj!D\0\0\0\0\0\0\xF0?! ( \bK@D\0\0\0\0\0\0\xF0\xBFD\0\0\0\0\0\0\xF0? (\0 \bAvA\xFC\xFF\xFF\xFFqj(\0 \bvAq\x1B!\v 	B\x007 	B\x007\b 	B\x007\0  (\x006  +\b9  +9  (!A\xA4\xEEA\x006\0 A\x006\fA\xD1 	  A\fjA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@ AG@ ((!A\xA4\xEEA\x006\0 A\x006\fA\xD1 \v  A\fjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (,"\x07@ ($!\f (!\r (! (\xB7!A\0! (4! ((!@   j\xB7D-DT\xFB!@\xA2\xA2 \xA3"\xF5! \f At"j*\0!  j  \xE5"  \rj*\0\xBB"\xA2  \xBB"\xA2\xA1\xA2\xB68\0  j   \xA2  \xA2\xA0\xA2\xB68\0 Aj" \x07G\r\0\v\v \0( " \0($F\r \0(!A\xA4\xEEA\x006\0A\xC7\0  A0lj"\x07 Aj\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \0 \x07 \0(kA0m6 \f\v!\f\v!\f\v A0j!\f\vA\xA4\xEEA\x006\0A\xD8 \n Aj\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!\v Aj\x9A  \n6 Aj\x8E \0\v \0  \0(kA0m6  (4"@ A\x0068 (< \xF9\v (("@ A\x006, (0 \xF9\v \bAj"\b ( I\r\0\v\v A@k$\0\v\xA8\x7F#\0Ak"$\0@ \0("Aj"A\xD6\xAA\xD5*I@A\xD5\xAA\xD5* \0(\b"At"   I\x1B A\xAA\xD5\xAAO\x1B"A\xD6\xAA\xD5*O\r A0l\x91!  6\f A\x006\b  6\0A\xA4\xEEA\x006\0   A0lj"6A\xC7\0  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AF\r\0A\xA4\xEEA\x006\0 A6\b  \0 \0Aj \0A\bj\xA9A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\0 ("!\0   (\b"\x7F  A0lj!\0@ \0A\fk(\0"@ \0A\bkA\x006\0 \0Ak(\0 \xF9\v \0Ak(\0"@ \0AkA\x006\0 \0Ak(\0 \xF9\v  \0A0k"\0G\r\0\v ( \0\vkA0m6\b (\0"\0@ (\f \0\xF9\v Aj$\0 A0j\v!\0 \xAA \0\0\vO\0\vf\0\v\xC3\n\x7F#\0A k"$\0 ( !	 A\x006 B\x007@ 	@ 	A\x80\x80\x80\x80O\r 	At"\x91!\b  	6  \b6 @ \bA\0 \xFC\v\0\v  Au6\v@ 	 ("  	K\x1B"E\r\0 Aq!\f (\0!A\0! AO@ A|q!\r@ \b At"j  j+\0\x9D9\0 \b A\br"\x07j  \x07j+\0\x9D9\0 \b Ar"\x07j  \x07j+\0\x9D9\0 \b Ar"j  j+\0\x9D9\0 Aj! \vAj"\v \rG\r\0\v \fE\r\v@ \b At"j  j+\0\x9D9\0 Aj! \nAj"\n \fG\r\0\v\v A\x006 B\x007\b@@@@ 	E@A\0!\x07\f\vA\0!\nA\xA4\xEEA\x006\0A 	AkAvAj"At\0!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  \x076\bA\0 k!  6@ A\x07q"\vE@ \x07!\f\v \x07!@  6\0 Ak! Aj! \nAj"\n \vG\r\0\v\v 	A\xE1O@@  6  6  6  6  6\f  6\b  6  6\0 A j! A\bk"\r\0\v\v  	6\f\vA\xA4\xEEA\x006\0A\xD9 \0  Aj A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \x07@ \x07\xF9\v \b@ \b\xF9\v A j$\0\v!\f\v! \x07E\r\0 \x07\xF9\v \b@ \b\xF9\v \0\vO\0\v\xEA\x7F|#\0A0k"$\0@@@@@@@@ ("E@A\b\xC2!A\xA4\xEEA\x006\0A\xDA A\xAF\r\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \xC3 \0\v (\0! AG@ +\0!A!@   A(lj"+\0b\r	 (\f (\fG\r	 ( (G\r	 ( (G\r	 ( (G\r	 (  ( G\r	 Aj" G\r\0\v\v \0 (6 \0 )7 \0 )\b7\b \0 )\x007\0 \0A\x006$ \0B\x007 \0Aj" ("  ( "A0lj \x91 \0("! \0  \0( "\x7F  A0lj!@ A\fk(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v Ak(\0"@ AkA\x006\0 Ak(\0 \xF9\v  A0k"G\r\0\v (\0 \vkA0m6  ( @ A$j! Aj!\f@@@@@\x7F A0l" (j"("E@A\0!A\0\f\v A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xC8\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\vA\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r @ A\0 \xFC\v\0\v Au\v!\b\x7F (("E@A\0!\x07A\0\f\v A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xC8\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v\vA\xA4\xEEA\x006\0A At"\0!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\n @ \x07A\0 \xFC\v\0\v Au\v!D\0\0\0\0\0\0\0\0!D\0\0\0\0\0\0\0\0! ("@ (\0" A(lj! \bA~q! \bAq!@ ( j!@ \bE\r\0 ($!	 (!\vA\0!A\0!\r \bAG@@  At"j"\n \n*\0  \vj*\0\x928\0  \x07j"\n \n*\0  	j*\0\x928\0  Ar"j"\n \n*\0  \vj*\0\x928\0  \x07j"\n \n*\0  	j*\0\x928\0 Aj! \rAj"\r G\r\0\v E\r\v  At"j" *\0  \vj*\0\x928\0  \x07j" *\0  	j*\0\x928\0\v  +\xA0! A(j" G\r\0\v\v \bE\r \bAF@A\0!\f\v \bAq!\r \bA~q!\vA\0!A\0!	@   At"j*\0\xBB" \xA2  \x07j*\0\xBB" \xA2\xA0\xA0  Ar"j*\0\xBB" \xA2  \x07j*\0\xBB" \xA2\xA0\xA0! Aj! 	Aj"	 \vG\r\0\v\f\v!\f\n\v \rE\r\v   At"j*\0\xBB" \xA2  \x07j*\0\xBB" \xA2\xA0\xA0!\v (! \fB\x007 \fB\x007\b \fB\x007\0 (\0!  9  D\0\0\0\0\0\0\0@ \xB7\xA3\xA29\b  6\0A\xA4\xEEA\x006\0A\xDB \f   \bAtj \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xDB  \x07 \x07 Atj A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r@ \0( " \0($G@ \0(!A\xA4\xEEA\x006\0A\xC7\0  A0lj"	 \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@! \0 	 \0(kA0m6 \f\x07\v A0j!\f\vA\xA4\xEEA\x006\0A\xD8  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0  \0(kA0m6  ($"@ A\x006( (, \xF9\v ("@ A\x006 (  \xF9\v \x07@ \x07\xF9\v @ \xF9\v Aj" ( I\r\0\v\v A0j$\0\v A\xD04A\xD4\0\f\0\v!\v \x9A \x07E\r \x07\xF9\f\v!\v E\r\0 \xF9\v  6\0 \x8E \0\v\0\vA\b\xC2!A\xA4\xEEA\x006\0A\xDA A\x9C\n\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@! \xC3 \0\v A\xD04A\xD4\0\f\0\v\0 \0 \x9D"A\xC886\0 \v\xE7\v\n\x7F|~#\0A@j"$\0@@@@@ \0( " ( G@A\b\xC2!A\xA4\xEEA\x006\0A\xDA A\xC5\n\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \xC3 \0\v )\0! )\0! A\x0068 B\x0070 A\x006, B\x007$ Ak \xA7 B\x80\x80\x80\x80\x83P\x1B"\vA\0 \xA7"A\0 A\0J\x1B B\x80\x80\x80\x80\x83P\x1B"H\r@@  \0( N\r  A0l" \0(j"	6   (0 (4"\bAtj"6< (8!  A0j6  A j6\f  A<j6\b \x7F  \bG@  	6\0 Aj\f\vA\xA4\xEEA\x006\0A\xDC A\bj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (<\v (0kAu64  ( j"6   ($ (("Atj"6< (,!\b  A$j6  A j6\f  A<j6\b@ \x7F  \bG@  6\0 Aj\f\vA\xA4\xEEA\x006\0A\xDC A\bj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (<\v ($kAu6(  \vF! Aj! E\r\f\v\v!\f\v!\f\v A\xD04A\xD4\0\f\0\vA\xA4\xEEA\x006\0A\xDD A\bj A0j A$j!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@!\f\v ($"@ A\x006( (, \xF9\v (0"@ A\x0064 (8 \xF9\v \x07(\0!\n \x07("\f\rD\0\0\0\0\0\0\0@ \0(\xB7\xA3D\0\0\0\0\0\0\0\0\xA2!\f\v ($"@ A\x006( (, \xF9\v (0"@ A\x0064 (8 \xF9\v \0\v \x07(\f!\rA\0!\v@ \n \vAt"j(\0"("@  \rj(\0"($!\b (! ($!	 (!A\0!@   At"j*\0\xBB  j*\0\xBB\xA2  	j*\0\xBB  \bj*\0\xBB\xA2\xA0\xA0! Aj" G\r\0\v\v \vAj"\v \fG\r\0\vD\0\0\0\0\0\0\0@ \0(\xB7\xA3!@ \fAt"	Ak"AvAjA\x07q"\bE@ \n!\f\vA\0! \n!@ "Aj!  (\0+\b\xA0! Aj" \bG\r\0\v\v  \xA2! AI\r\0 	 \nj!@  (\0+\b\xA0 (+\b\xA0 (\b+\b\xA0 (\f+\b\xA0 (+\b\xA0 (+\b\xA0 (+\b\xA0 (+\b\xA0! A j" G\r\0\v\v \x07(\f!D\0\0\0\0\0\0\0\0!D\0\0\0\0\0\0\0\0!@ \x07("E\r\0@ At"Ak"	AvAjA\x07q"\bE@ !\f\vA\0! !@ "Aj!  (\0+\b\xA0! Aj" \bG\r\0\v\v 	AI\r\0  j!@  (\0+\b\xA0 (+\b\xA0 (\b+\b\xA0 (\f+\b\xA0 (+\b\xA0 (+\b\xA0 (+\b\xA0 (+\b\xA0! A j" G\r\0\v\v  \xA2"D\0\0\0\0\0\0\0\0b@  \x9F\xA3!\v @ \x07A\x006 \x07( \xF9 \x07(\0!\n\v \n@ \x07A\x006 \x07(\b \n\xF9\v A@k$\0 \v\xBC\x7F \0A\x006\b \0B\x007\0@@@@@@ ("@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xDEA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\x07\v (\0!A\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6\b \0A\x006 \0 6\0 @   \xFC\n\0\0\v \0 6\v \0A\x006 \0B\x007\f ("E\r A\x80\x80\x80\x80I\rA\xA4\xEEA\x006\0A\xDEA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!\f\v (\0!A\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6 \0A\x006 \0 6\f @   \xFC\n\0\0\v \0 6\v \0\v! \0(\f"E\r\0 \0A\x006 \0( \xF9\v \0(\0"@ \0A\x006 \0(\b \xF9\v \0\v\0\v\xB1\x7F|@ ( "@ (\f\xB7D\0\0\0\0\0\0\xE0?\xA2!	 +\0!\n (!\x07A\x7F!A\0!A\x7F!@    	 \x07 A0lj(\0\xB7\xA0 \n\xA3"\ve  \vdq"\b\x1B!   A\0H\x1B  \b\x1B! Aj" G\r\0\v A\0N\r\v \0A\0:\0\0 \0A\0:\0\b\v \0 \xAD \xADB \x86\x847\0 \0A:\0\b\v\xA0\x7F \0(" (\0"APlj!\b @ (\0"\x07 A0lj!	 \x07! \b!@  )7  )\b7\b  )\x007\0 (! A\x006  6 (! A\x006  6 ( ! A\x006   6  ($! A\x006$  6$ ((! A\x006(  6( (,! A\x006,  6, A0j! A0j" 	G\r\0\v@ \x07($"@ \x07A\x006( \x07(, \xF9\v \x07("@ \x07A\x006 \x07(  \xF9\v \x07A0j"\x07 	G\r\0\v \0(!\v \0 \b6 \0  \0(\bA0lj \bkA0m6\b A\x006\0 \0 (\x006  \b6\0 \0(\b! \0A\x006\b  6\0 \0(\f! \0 (\x006\f  6\0 \0 \0(6\0\v\xA2\x7F \0("! \0  \0(\b"\x7F  A0lj!@ A\fk(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v Ak(\0"@ AkA\x006\0 Ak(\0 \xF9\v  A0k"G\r\0\v \0( \vkA0m6\b \0(\0"@ \0(\f \xF9\v\vZ\x7F#\0Ak"\0$\0A\xA4\xEEA\x006\0A\xE0\xE8(\0! \0A\xDC\xE86\f \0A\fj \x92A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@A\0d\0\v \0Aj$\0\vZ\x7F#\0Ak"\0$\0A\xA4\xEEA\x006\0A\xEC\xE8(\0! \0A\xE8\xE86\f \0A\fj \x92A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@A\0d\0\v \0Aj$\0\v\xE3\x7F@ \0-\0\f" -\0\fF@ \0 F\r E\r ,\0\v! \0,\0\vA\0H@ \0 (\0  A\0H"\0\x1B (  \0\x1B\xB1\v A\0H@ \0 (\0 (\xB2\v \0 (\b6\b \0 )\x007\0\v @ \0,\0\vA\0H@ \0(\b \0(\0\xF9\v \0A\0:\0\f\v@ ,\0\vA\0N@ \0 (\b6\b \0 )\x007\0\f\v \0 (\0 (\xAF\v \0A:\0\f\v\vV\x7F#\0Ak"$\0 \0(!A\xA4\xEEA\x006\0  \x006\f A\fj \x92A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@A\0d\0\v Aj$\0\v\xBF\b\f\x7F#\0A k"	$\0@@  F\r\0 \0("E@A\x91! 	A\0:\0 	 \x006 	 6 A\x006\0 Aj!@ ,\0\vA\0N@  (\b6\b  )\x007\0\f\v (! (\0!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v  \0Aj6\b B\x007\0 \0 6 \0(\0(\0"@ \0 6\0\v  ` \0 \0(\bAj6\b \0(! A\fj!\v@ "("\r\0\v 	 6\f  F\r\0@ 	 \x006 	 	A\fj6 !\b#\0Ak"\n$\0 	Aj"(\0!\x07@@\x7F@@ ((\0"( Aj ,\0\x1B"A\0H"\f\x1B "(\0  ,\0\v"\rA\0H"\x1B"\v ( \r \x1B" (  \f\x1B"  I\x1B\xEF"\fE@  K\r\f\v \fA\0N\r\vA\x91! \nA\0:\0\f \n \x076\b \n 6 A\x006\0 Aj!@@ \b,\0\vA\0N@  \b(\b6\b  \b)\x007\0\f\v \b(! \b(\0!\vA\xA4\xEEA\x006\0A\xE4\0  \v A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ((\0!\v  6\b B\x007\0  6 \x07(\0(\0"@ \x07 6\0\v \x07( ` \x07 \x07(\bAj6\b ( 6\0\f\v! \nAj\f\v@ \x07("E@ \x07Aj"!\f\v@@@ \v "( Aj ,\0\x1B"A\0H"\x1B (  \x1B"   K\x1B\xEF"E@  F\r\x07  I\r\f\v A\0N\r\v ! (\0"\r\f\v ("\r\0\v Aj!\vA\x91! \nA\0:\0\f \n \x076\b \n 6 A\x006\0 Aj! \b,\0\vA\0N@  \b(\b6\b  \b)\x007\0\f\v \b(!\v \b(\0!\bA\xA4\xEEA\x006\0A\xE4\0  \b \vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \nAj\v\x9C \0\v  6\b B\x007\0  6\0 \x07(\0(\0"@ \x07 6\0\v \x07( ` \x07 \x07(\bAj6\b\v \nAj$\0 A\fj" G\r\0\v\v 	A j$\0\v! 	Aj\x9C \0\v\xED\x7F#\0Ak"$\0@ -\0\fE@ \0A\xF0\xC5\0(\x006\b \0A\xE8\xC5\0)\x007\0 \0AjA\xF8\xC5\0A\xD0\0\xFC\n\0\0\f\v@ ( ,\0\v" A\0H"\x1BA\x07G\r\0 (\0  \x1B"(\0\0A\xE4\xD2\x85\xE3s (\0A\xEC\xDE\x9D\xFBsrE@ \0A\xF0\xC5\0(\x006\b \0A\xE8\xC5\0)\x007\0 \0AjA\xF8\xC5\0A\xD0\0\xFC\n\0\0\f\v (\0  A\0H\x1B"(\0\0A\xE5\xDC\x95\x93\x07s (\0A\xF2\xCE\xA5\x8Bsr\r\0 \0A\xD0\xC6\0(\x006\b \0A\xC8\xC6\0)\x007\0 \0AjA\xD8\xC6\0A\xD0\0\xFC\n\0\0\f\vA\b\xC2!\0A\xA4\xEEA\x006\0A\xA0 AjA\xE4  A\xA4\xEE(\0!A\xA4\xEEA\x006\0A!@@@ AG@A\xA4\xEEA\x006\0A\xD2\0 \0 Aj\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ A\xC886\0A\xA4\xEEA\x006\0A\xD3\0 A\xD04A\xD4\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0A\0! AG\r\v! ,\0A\0H@ (\f (\xF9\v E\r\f\v!\v \0\xC3\v \v\0\v Aj$\0\v\xEE\x7F~#\0A\x80k"$\0  )\0"7   )\0"\x077  7  \x077\b A(j Aj A\bj  \xF0A\xA4\xEEA\x006\0A\xE3\0 \0 A(j A0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@@ -\0dAG\r\0 ,\0cA\0N\r\0 (` (X\xF9\v (H"@ A\x006L (P \xF9\v  A<j6| A\xFC\0j\x8E A\x80j$\0\v! A(j\x8F \0\v\xFE`\x7F\x07|#\0A\xE0k"$\0 +\0! (\b!	 B\x007\xB0 B\x007\xB8 (!A\xA4\xEEA\x006\0 B\x007xA A\xB0j  A\xF8\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@@@@@@@ AG@ ("E\r A\x006\b B\x007\0 A\x006\xC8 B\x007\xC0 (" A0lj!\n@  (\0 ("Atj"6\xF0 (\b!\x07  A\bj"\b6|  6\x80  A\xF0j6x \x7F  \x07G@  \b+\x009\0 A\bj\f\vA\xA4\xEEA\x006\0A\xE3 A\xF8\0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (\xF0\v (\0kAu6  (\xC0 (\xC4"Atj"6\xF0 (\xC8!\x07  Aj"\b6|  A\xC0j6\x80  A\xF0j6x \x7F  \x07G@  \b+\x009\0 A\bj\f\vA\xA4\xEEA\x006\0A\xE3 A\xF8\0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (\xF0\v (\xC0kAu6\xC4 \n A0j"G\r\0\v\f\v!\x07\f\f\v A\x006\x80 B\x007x@@@ ("@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v (\0!\bA\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r  6\x80  6x @  \b \xFC\n\0\0\v  6|\vA\xA4\xEEA\x006\0A\xE4 A\xF8\0jD\0\0\0\0\0\xC0W@!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (x"@ A\x006| (\x80 \xF9\v A\x006\xF8 B\x007\xF0 (\xC4"E\r A\x80\x80\x80\x80I\rA\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\f\v!\x07 (x"E\r\f A\x006| (\x80 \xF9\f\f\v (\xC0!\bA\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\n  6\xF8  6\xF0 @  \b \xFC\n\0\0\v  6\xF4\vA\xA4\xEEA\x006\0A\xE4 A\xF0jD\0\0\0\0\0\xC0W@!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xF0"@ A\x006\xF4 (\xF8 \xF9\v A\x006\x88 B\x007\x80 ("@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\n\v (\0!\bA\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r	  6\x88  6\x80 @  \b \xFC\n\0\0\v  6\x84\vA\xA4\xEEA\x006\0A\xE4 A\x80jD\0\0\0\0\0\xC0R@!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\x80"@ A\x006\x84 (\x88 \xF9\v A\x006\xD8 B\x007\xD0 (\xC4"@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f	\v (\xC0!\bA\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\b  6\xD8  6\xD0 @  \b \xFC\n\0\0\v  6\xD4\vA\xA4\xEEA\x006\0A\xE4 A\xD0jD\0\0\0\0\0\xC0R@!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xD0"@ A\x006\xD4 (\xD8 \xF9\v ("@ D\xFC\xA9\xF1\xD2MbP?\xA2! D\xFC\xA9\xF1\xD2MbP?\xA2! (!\x07A\0! (\xB0!\b@@ \x07 A0lj"+" dE\r\0 +\b"D\x95\xD6&\xE8\v.>dE\r\0 D\x95\xD6&\xE8\v.>dE\r\0  dE\r\0 (E\r\0  (\xBCAj6\xBC \b AtjD\0\0\0\0\0\0\xF8\x7FD\0\0\0\0\0\0\xF0?  \xA3" D\0\0\0\0\0\0\xF0?d\x1B  b\x1BD\0\0\0\0\0\0\xF0?  \xA3"\x9F" D\0\0\0\0\0\0\xF0?d\x1BD\0\0\0\0\0\0\xF8\x7F D\0\0\0\0\0\0\0\0f\x1B\xA29\0\v Aj" G\r\0\v\v (\xC0"@ A\x006\xC4 (\xC8 \xF9\v (\0"@ A\x006 (\b \xF9\v (!\v \0A\0;\xA8 \0A\0:\0\x90 \0A\0:\0\x88 \0A\0:\0 \0A\x006\b \0B\x007\0 \0 6\x94 (\xBC! \0 	\xB7 \xA3"9\xA0 \0 6\x98 \r \0A\0:\0\x90\f\v!\x07 (x"E\r\b A\x006| (\x80 \xF9\f\b\v!\x07 (\xF0"E\r\x07 A\x006\xF4 (\xF8 \xF9\f\x07\v!\x07 (\x80"E\r A\x006\x84 (\x88 \xF9\f\v!\x07 (\xD0"E\r A\x006\xD4 (\xD8 \xF9\f\v -\0\b!\n +\0! A\x006\xAC B\x007\xA4@\x7F@@@@@@@@@@@@@@@@@ @ (" A0lj!\bA\0!A\0!@  (\f\xB7D\0\0\0\0\0\0\xE0?\xA2 (\0\xB7\xA0 +\0\xA3"9\0   Atj"6\xC0 (\xAC!\x07  A\xA4j6\x80  6|  A\xC0j6x \x7F  \x07G@  9\0 A\bj\f\vA\xA4\xEEA\x006\0A\xD7 A\xF8\0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xC0\v (\xA4"kAu"6\xA8 A0j" \bG\r\0\v\v A\0:\0\xBC A\0:\0\xB0@@@@@@@\x7F@@@ -\0<AF@@ ,\0;A\0N@  A0j"(\b6\xB8  )\x007\xB0\f\v (4! (0!A\xA4\xEEA\x006\0A\xE4\0 A\xB0j  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A:\0\xBC\vA\xA4\xEEA\x006\0A\x9D A\xC0j A\xB0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r D\0\0\0\0\0\x88\xC3@\xA2" \xA0D\0\0\0\0\0\0\xE0?\xA0\x9CD\0\0\0\0\0@\xCF@ \n\x1B!@ -\0\xBCAG\r\0 ,\0\xBBA\0N\r\0 (\xB8 (\xB0\xF9\vA\xA4\xEEA\x006\0A\xE5 A\x80j  A\xB0j AA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xE5 A\xD0j  A\xB0j A\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07A\xA4\xEEA\x006\0 A\x80j A\xD0j A j\xDB!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b A\x006\xCC B\x007\xC4D\0\0\0\0\0\0\xF0\xBFD\0\0\0\0\0\0\xF0? \x1B! A\xD0j A\x80j \x1B!	 -\0AG\r	  (\b\xB7 +\0\xA39\xC8A\0!A\xA4\xEEA\x006\0 A\x006\xF8 A\x006\xF0AA\b\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r B\x007\0  6\xF0 B\x81\x80\x80\x807\xF4 ("\x07\rA\0!\f\v!\x07 -\0\xBCAG\r ,\0\xBBA\0N\r A\xB0j\f\x1B\v \x07A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r$\f\v (!A\xA4\xEEA\x006\0A \x07At"\v\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \v@   \v\xFC\n\0\0\v  \vj!A\0 \x07A\x81I\r \x07!@ At\x92"\r Av"\r\0\v\vA\0\v!A\0!\vA\xA4\xEEA\x006\0   \x07  \xB3A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r @ \xF9\v \x07E\r\r !@  +\0"9\0@ D\0\0\0\0\0\0\0\0dE\r\0  +\xC8cE\r\0  (\xF0 (\xF4"\x07Atj"6\xB8 (\xF8!\b  A\xF0j6\x80  6|  A\xB8j6x \x7F \x07 \bG@  9\0 A\bj\f\vA\xA4\xEEA\x006\0A\xE3 A\xF8\0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b (\xB8\v (\xF0kAu6\xF4\v A\bj" G\r\0\v\f\r\v!\x07 -\0\xBCAG\r ,\0\xBBA\0N\r A\xB0j\f\v!\x07\f\v!\x07\f\v!\x07\f\vA\xA4\xEEA\x006\0A\xE8 A\xC8j 	Aj"\n \x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\x006\xDC B\x007\xD4 (\xCC"@ A\x88j!@ (\xC8" \v"Atj!\r@@  Aj"  K\x1B"\vAk"\x07 G@ \r(\0!\b !@  Aj"Atj(\0 \bG\r !  \x07G\r\0\v\v \r(\0!\b\f\v !\x07 !\v\vA\0! A\x006\b B\x007\0A\0!@  \x07K\r\0@@@@@@@@ \n(\0 A\flj(\0 \bAtj(\0A\0J@@ (\b G@  Atj 6\0\f\v Aj"\rA\xFF\xFF\xFF\xFFK\r@A\xFF\xFF\xFF\xFF At" \r  \rK\x1B A\xFF\xFF\xFF\xFFO\x1B"E@A\0!\f\v A\xFF\xFF\xFF\xFFK\rA\xA4\xEEA\x006\0A At\0!A\xA4\xEE(\0!\fA\xA4\xEEA\x006\0 \fAF\r\v  At"\fj 6\0 \f@   \f\xFC\n\0\0\v  6\b  \r6  6\0 @ \xF9\v !\v   Atj (\0"kAjAu"6\v \x07 Aj"O\r\f\v\vA\xA4\xEEA\x006\0A\xE9A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r$\f\vA\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r#\v!\x07\f\v E\r 	(\f \bAtj+\0!A\xA4\xEEA\x006\0 A\0:\0\x90 B\x007\x88 A\x006\x80 B\x007xA\xEB A\xF8\0j   Atj A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AF\r\0A\xA4\xEEA\x006\0A\xEC 	 A\xB0j  !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 A\0:\0\x90  9\x88 (\xD8" (\xDCG@ (\xD4 Atj"A\x006\b B\x007\0@@ (|"@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r(!\x07 (\0"E\r A\x006 (\b \xF9\f\v (x!A\xA4\xEEA\x006\0A At"\0!\x07A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAF\r  6\b A\x006  \x076\0 @ \x07  \xFC\n\0\0\v  6\v  -\0\b:\0  )\x007 A j!\f\v!\x07\v   (\xD4kAu6\xD8\f\vA\xA4\xEEA\x006\0A\xED A\xD4j A\xF8\0j\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\x07\v (x"E\r\0 A\x006| (\x80 \xF9\v (\0"E\r\f A\x006 (\b \xF9\f\f\v   (\xD4kAu6\xD8 (x"@ A\x006| (\x80 \xF9\v (\0!\v E\r\0 A\x006 (\b \xF9\v \v (\xCC"I\r\0\v\vA\xA4\xEEA\x006\0A\xEE A\xF0j A\xD4j\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@ AG@A\0!A\0!@@@@ Aj"\x07 (I@A\0!A\0!\n@ (\0"\v At"\rj"\b("E\r\0 A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r,\f\v \b(\0!\fA\xA4\xEEA\x006\0A At"\0!\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r E\r\0 \n \f \xFC\n\0\0\v \b-\0! \b+!@ \v \x07Atj"\v("\bE\r\0 \bA\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r,\f\v \v(\0!A\xA4\xEEA\x006\0A \bAt"\0!A\xA4\xEE(\0!\fA\xA4\xEEA\x006\0 \fAF\r E\r\0   \xFC\n\0\0\v  \v+\xA1\x99D\0\0\0\0\0\0@d"E@ \v-\0!\vA\0! A\x006\b B\x007\0 @A\xA4\xEEA\x006\0A At"\f\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6\b  6\0 \f@  \n \f\xFC\n\0\0\v  6\vA\xA4\xEEA\x006\0A\xEF   Atj   \bAtj \b A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xEC 	 A\xB0j  !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\0:\0\x90 B\x007\x88 A\x006\x80 B\x007xA\xA4\xEEA\x006\0A\xEB A\xF8\0j (\0"  ("\fAtj \fA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  9\x88  \v rAq:\0\x90 (\0!A\xA4\xEEA\x006\0   \rj" A@k\xB8A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\0!A\xA4\xEEA\x006\0A\xF1   \rj A\xF8\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (x"@ A\x006| (\x80 \xF9\v (\0"@ A\x006 (\b \xF9\vA!\v @ \xF9\v \n@ \n\xF9\v \x07! \r\v Aq!A\0!A\0! \r\0\v (\xD4"\b@  \b" (\xD8"@  Atj!@ A k"(\0"\x07@ AkA\x006\0 Ak(\0 \x07\xF9\v \b "G\r\0\v (\xD4!\v kAu6\xD8 (\xDC \xF9\v (\xC8"@ (\xD0 \xF9\vA\xA4\xEEA\x006\0A\xF2 A\xD4j  	 A\xB0j A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xF3   A\xD4j A\xA4jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\n +\0! (\b! A\x006\xC0 B\x007\xB8 ("\x07E\r (\f! A\0:\0\xA0 B\x007\x98 B\x007x B\x007\x80 B\x007\x88 A\x006\x90 A\x88j!\n \xB7 \xA3!  \x07AG| (\0+\0 \v9\x80  \nG@ (\0! (!\x07A\xA4\xEEA\x006\0A\xEB \n   \x07Atj \x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v  +9\x98 -\0!A\xA4\xEEA\x006\0  :\0\xA0A\xF4 A\xB8j A\xF8\0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\x88"@ A\x006\x8C (\x90 \xF9\vA! ("\x07AK@@ (\f! A\0:\0\xA0 B\x007\x98 B\x007x B\x007\x80 B\x007\x88 A\x006\x90  (\0 Atj"\bA\bk+\x009x  Atj!  \x07 Aj"G| \b+\0 \v9\x80  \nG@ (\0!\x07 (!\bA\xA4\xEEA\x006\0A\xEB \n \x07 \x07 \bAtj \bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\b\v  +9\x98 -\0!A\xA4\xEEA\x006\0  :\0\xA0A\xF4 A\xB8j A\xF8\0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07 (\x88"@ A\x006\x8C (\x90 \xF9\v  ("\x07I\r\0\v\v (\f"\bE\r	 \x07\r\x07 \b!\f\b\v!\x07\f\v!\x07 (x"	E\r\0 A\x006| (\x80 	\xF9\v (\0"	E\r\r A\x006 (\b 	\xF9\f\r\v!\x07\f\v!\x07 \xBB\f\v!\x07 (\x88"@ A\x006\x8C (\x90 \xF9\v A\xB8j\xBC \xBD\f\v (\f"\b! \b\r\f\v \b \x07Atj!@ A k"(\0"\x07@ AkA\x006\0 Ak(\0 \x07\xF9\v \b "G\r\0\v (\f!\v  \b kAu6 ( \xF9\v (\0"@ A\x006 (\b \xF9\v (\xD4"\b@  \b" (\xD8"@  Atj!@ A k"(\0"\x07@ AkA\x006\0 Ak(\0 \x07\xF9\v \b "G\r\0\v (\xD4!\v kAu6\xD8 (\xDC \xF9\v (\0"\b@  \b" ("@  Atj!@ A k"(\0"\x07@ AkA\x006\0 Ak(\0 \x07\xF9\v \b "G\r\0\v (\0!\v kAu6 (\b \xF9\v (\xC4"@ (\xC8"@  A0lj!@ A k(\0"@ AkA\x006\0 Ak(\0 \xF9\v  A0k"G\r\0\v\v (\xCC \xF9\v  (\xB8"6\xC4  (\xBC"6\xC8  (\xC06\xCC\f\f\v!\x07\v A\xD4j\xBB \xBB\f\v!\x07\f\v!\x07\f\n\v!\x07\f\v!\x07\f\v\v E\r \xF9\f\v!\x07\v \n@ \n\xF9\v \xBB\f\v!\x07 \xBB\v A\xD4j\xBB (\xC8"E\r (\xD0 \xF9\f\v  (\xF0 (\xF4"Atj"6\0 (\xF8!  A\xF0j6\x80  A\xC8j6|  6x@  G@  +\xC89\0 A\bj!\f\vA\xA4\xEEA\x006\0A\xE3 A\xF8\0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ (\0!\f\v!\x07\f\v A\x006\xDC B\x007\xD4   (\xF0kAu"6\xF4@@@ AO@ 	Aj!\b 	A\fj!\n A\x88j!A!A\0!@ (\xF0"\x07 Atj+\0! \x07 Atj+\0!A\xA4\xEEA\x006\0A\xF5  	 A\xB0j \n \b A\xA4j  !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\0:\0\xA0 B\x007\x98 A\x006\b B\x007\0  9\x80  9xA\xA4\xEEA\x006\0A\xEB  (\0"  ("\x07Atj \x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\0:\0\xA0  +9\x98A\xA4\xEEA\x006\0A\xF4 A\xD4j A\xF8\0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\x88"@ A\x006\x8C (\x90 \xF9\v (\0"@ A\x006 (\b \xF9\v ! Aj" (\xF4I\r\0\v\v @ \xF9\v (\xF0"@ A\x006\xF4 (\xF8 \xF9\v (\xC4"@ (\xC8"@  A0lj!@ A k(\0"@ AkA\x006\0 Ak(\0 \xF9\v  A0k"G\r\0\v\v (\xCC \xF9\v  (\xD4"6\xC4  (\xD8"6\xC8  (\xDC6\xCC\f\v!\x07\f\v!\x07 (\x88"@ A\x006\x8C (\x90 \xF9\v (\0"E\r\0 A\x006 (\b \xF9\v A\xD4j\xBC\f\v A\x80j A\xD0j \x1B!\n +@! -\0H! A\x006\xC0 B\x007\xB8@@ E\r\0 D\0\0\0\0\0\0\xA0@ \x1B!  A0lj! A\xE0\0j!\b A\xD4\0j! A\xC8\0j!\x07@@@@@A\xA4\xEEA\x006\0A\xF6 A\xF0j 	 A\xB0j  A\xA4jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xF7 A\xF8\0j  A\xF0j   A\xC0j "A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r +\b! +\0!A\xA4\xEEA\x006\0A\xF8  A\xF8\0j 	 \n A\xA4j A\xB0j  !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r@ (\xBC" (\xC0F@A\xA4\xEEA\x006\0A\xF9 A\xB8j \v!A\xA4\xEE(\0!\vA\xA4\xEEA\x006\0 \vAG\r!\x07 \xBE\f\v (\xB8 A\xF8\0lj" A\xC8\0\xFC\n\0\0  \x07(\b6P  \x07)\x007H \x07B\x007\0 \x07A\x006\b  (\b6\\  )\x007T B\x007\0 A\x006\b  \b-\0:\0p  \b)\b7h  \b)\x007` A\xF8\0j!\v   (\xB8kA\xF8\0m6\xBC ,\0_A\0H@ (\\ (T\xF9\v ,\0SA\0H@ (P (H\xF9\v ,\0\xD7A\0H@ (\xD4 (\xCC\xF9\v ,\0\xCBA\0H@ (\xC8 (\xC0\xF9\v A0j" G\r\f\v\v!\x07\f\v!\x07\f\v!\x07\v A\xF8\0j\xBE\f\v A\x006\xDC B\x007\xD4@@@@@@@ 	("@A\0!A\0!\x07A\0!@ (\xB0 Atj+\0D\0\0\0\0\0\0\0\0d@  6\xC8  \x07 Atj"6\xF0 (\xDC!\x07  A\xD4j6\b  A\xC8j6  A\xF0j6\0 \x7F  \x07G@  6\0 Aj\f\vA\xA4\xEEA\x006\0A\xFA \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xF0\v (\xD4"\x07kAu"6\xD8 	(!\v Aj" I\r\0\v\vA\xA4\xEEA\x006\0 A\xD4j 	Aj 	A\fj\xDD!\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\x006\xD0 B\x007\xC8 (\xD8"@ (\xD4" Atj! \rAt!\vA\0!A\0!\x07@  (\0"6\xC4 	( A\flj(\0 \vj(\0A\0J@  \x07 Atj"\x076\xF0 (\xD0!\b  A\xC8j6\b  A\xC4j6  A\xF0j6\0 \x7F  \bG@ \x07 6\0 \x07Aj\f\vA\xA4\xEEA\x006\0A\xD9\0 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xF0\v (\xC8"\x07kAu"6\xCC\v Aj" G\r\0\v\v 	(\f \rAtj+\0!A\xA4\xEEA\x006\0A\xEC 	 A\xB0j A\xC8j !A\xA4\xEE(\0!A\xA4\xEEA\x006\0@\x7F@@ AG@ A\0:\0\x98 B\x007\x90 B\x007\xF0 B\x007\xF8 B\x007\x80 A\x006\x88 +\0! (\b!A\xA4\xEEA\x006\0  \xB7 \xA39\xF8A\xEB A\x80j (\xC8"  (\xCC"Atj A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\0:\0\x98  9\x90 +@! -\0H!A\xA4\xEEA\x006\0A\xF6  	 A\xB0j A\xF0j A\xA4jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xF7 A\xF8\0j A\xF0j    A\xC0j D\0\0\0\0\0\0\xA0@ Aq\x1B"A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\x80"@ A\x006\x84 (\x88 \xF9\v (\xC8"@ A\x006\xCC (\xD0 \xF9\v (\xD4"@ A\x006\xD8 (\xDC \xF9\v \0 A\xB8jF\rA\xA4\xEEA\x006\0A\xF7\0 \0 (\xB8"  (\xBC"A\xF8\0lj A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!\x07\f	\v!\x07\f	\v\f\v\v!\x07 (\x80"E\r A\x006\x84 (\x88 \xF9\f\vA\xA4\xEEA\x006\0A\xF8  A\xF8\0j 	 \n A\xA4j A\xB0jD\0\0\0\0\0\0\0\0 !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0-\0\x88! \0Aj A\xC8\0\xFC\n\0\0 \0A\xD8\0j! A\xC8\0j!@ AF@ \0,\0cA\0H@ \0(` \0(X\xF9\v  (\b6\b  )\x007\0 A\0:\0H A\0:\0S \0A\xE4\0j! \0,\0oA\0H@ \0(l \0(d\xF9\v  (\\6\b  )T7\0 A\0:\0_ A\0:\0T \0 -\0p:\0\x80 \0 )h7x \0 )`7p\f\v  (\b6\b  )\x007\0 B\x007\0 A\x006\b \0 (\\6l \0 )T7d A\x006\\ B\x007T \0 )`7p \0 )h7x \0 -\0p:\0\x80 \0A:\0\x88\v ,\0SA\0H@ (P (H\xF9\v \0 :\0\x90 A\x006\xF8 B\x007\xF0@ (\xBC"@ (\xB8" A\xF8\0lj!\nA\0!A\0!@   Atj"6\xD4 (\xF8!\x07  Aj"\b6  A\xF0j6\b  A\xD4j6\0 \x7F  \x07G@  \b+\x009\0 A\bj\f\vA\xA4\xEEA\x006\0A\xE3 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xD4\v (\xF0"kAu"6\xF4 A\xF8\0j" \nG\r\0\v\v +\0!A\xA4\xEEA\x006\0 A\xF0j \xEB!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 @ \0A\x81;\xA8\v (\xF0"@ A\x006\xF4 (\xF8 \xF9\v ,\0\xD7A\0H@ (\xD4 (\xCC\xF9\v ,\0\xCBA\0H@ (\xC8 (\xC0\xF9\v  A\xB8j6x A\xF8\0j\x95 (\xC4"@ (\xC8"@  A0lj!@ A k(\0"@ AkA\x006\0 Ak(\0 \xF9\v  A0k"G\r\0\v\v (\xCC \xF9\v (\xE8"\x07@  \x07" (\xEC"@  A\flj!@ A\fk"(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v \x07 "G\r\0\v (\xE8!\v kA\fm6\xEC (\xF0 \xF9\v (\xDC"@ A\x006\xE0 (\xE4 \xF9\v  A\xD0j6x A\xF8\0j\x8E (\x98"\x07@  \x07" (\x9C"@  A\flj!@ A\fk"(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v \x07 "G\r\0\v (\x98!\v kA\fm6\x9C (\xA0 \xF9\v (\x8C"@ A\x006\x90 (\x94 \xF9\v  A\x80j6x A\xF8\0j\x8E ,\0\xCBA\0H@ (\xC8 (\xC0\xF9\v (\xA4"E\r A\x006\xA8 (\xAC \xF9\f\v!\x07 (\xF0"E\r A\x006\xF4 (\xF8 \xF9\f\v!\x07\f\v!\x07\f\v!\x07\f\v!\x07\v A\xF8\0j\xBE\f\v (\xC8"E\r\0 A\x006\xCC (\xD0 \xF9\v (\xD4"E\r\0 A\x006\xD8 (\xDC \xF9\v  A\xB8j6x A\xF8\0j\x95\f\v!\x07 E\r\0 \xF9\v E\r \xF9\f\v!\x07\v (\xF0"E\r\0 A\x006\xF4 (\xF8 \xF9\v A\xC4j\xBC\v A\xD0j\xC1\v A\x80j\xC1\v ,\0\xCBA\0N\r A\xC0j\v"(\0! (\b \xF9\v (\xA4"@ A\x006\xA8 (\xAC \xF9\v \0\xBD (\xB0"E\r A\x006\xB4 (\xB8 \xF9 \x07\0\v (\xB0"@ A\x006\xB4 (\xB8 \xF9\v A\xE0j$\0\v!\x07\f\v!\x07 (\x80"E\r A\x006\x84 (\x88 \xF9\f\v!\x07 (\xF0"E\r\0 A\x006\xF4 (\xF8 \xF9\v (\xC0"@ A\x006\xC4 (\xC8 \xF9\v (\0"E\r\0 A\x006 (\b \xF9\v (\xB0"E\r\0 A\x006\xB4 (\xB8 \xF9\v \x07\0\v\0\v\xE1\x7F|@@@ \0\v A\bk"+\0"	 \0+\0"\ncE\r \0 	9\0  \n9\0\v A\x80L@ \0 F\r \0A\bj" F\r \0!@ ! +\b"\n +\0"	c@  	9\b\x7F \0 \0 F\r\0@@ \n A\bk"+\0"	cE\r  	9\0 " \0G\r\0\v \0\f\v \v \n9\0\v "A\bj" G\r\0\v\f\v  Av"k!\x07 \0 At"\bj!@  L@ \0   \xCB   \x07  \bj"\xCB  Atj! !@  G@ \0 +\0"	 +\0"\n 	 \nc"\x1B9\0 \0A\bj!\0 A\bA\0 \x1Bj!  A\0A\b \x1Bj"G\r\f\v\v  F\r@ \0 +\x009\0 \0A\bj!\0 A\bj" G\r\0\v\f\v \0    \xB3   \x07  \xB3 \0    \x07  \xCC\v  F\r\0@ \0 +\x009\0 \0A\bj!\0 A\bj" G\r\0\v\v\v\xCB\x7F|#\0A0k"$\0@@@ ("\rE@ \0A\x006\b \0B\x007\0\f\v (\0"(!\f (\0!	 (! A\x006, B\x007$@@@@@@@@ @ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\f\vA\xA4\xEEA\x006\0A At\0!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6,  \x076$@ At"\vAk"\nAvAjA\x07q"\bE@ 	! \x07!\f\v 	! \x07!@  (\0\xB79\0 A\bj! Aj! Aj" \bG\r\0\v\v \nAO@ 	 \vj!@  (\0\xB79\0  (\xB79\b  (\b\xB79  (\f\xB79  (\xB79   (\xB79(  (\xB790  (\xB798 A@k! A j" G\r\0\v\v   \x07kAu6(\v A\x006  B\x007 \rAG\r \0A\x006\b \0B\x007\0\f\v! ($"E\r\b (, \xF9\f\b\v \fA\xFE\xFF\xFF\xFFq! \fAq! \fAt"Au! \fAt"Au! \fA\xFF\xFF\xFF\xFFK!\x1BA!@@@@ ($!A\0!@ (("\x07AI\r\0 \x07Ak"Aq! +\0!A\0!\bA!@ \x07AkAI@A\0!\f\v A|q!A\0!A\0!\x07@  Aj"	Atj+\0"  Aj"\nAtj+\0"  Aj"\vAtj+\0"  Atj+\0"     c"\x1B"  c"\x1B"  c"\x1B"  c"\x1B! 	 \n \v   \x1B \x1B \x1B \x1B! Aj! \x07Aj"\x07 G\r\0\v E\r\v@  Atj+\0"   c"\x07\x1B!   \x07\x1B! Aj! \bAj"\b G\r\0\v\v  Atj+\0!A\0!\b A\x006 B\x007\f@ \fE@A\0!\x07\f\v \fA\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! (\f"E\r\b A\x006 ( \xF9\f\b\vA\xA4\xEEA\x006\0A \0!	A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@ AG@  	6\f  \f6 @ 	A\0 \xFC\v\0\v  6 \x1BE\rA\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!\f\n\vA\xA4\xEEA\x006\0A \0!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f\vA\0! @ \x07A\0 \xFC\v\0\v  \xA1! (\0 A\flj(\0!\nA\0!\v@ \fAG@@ 	 At"\bj    At"j+\0" f"\x1B6\0 \x07 j   \x1B \b \nj(\0\xB7\xA09\0 	 Ar"\bAt"j \b   \bAt"j+\0" f"\x1B6\0 \x07 j   \x1B \n j(\0\xB7\xA09\0 Aj! \vAj"\v G\r\0\v E\r\v 	 At"\bj    At"	j+\0" f"\x1B6\0 \x07 	j   \x1B \b \nj(\0\xB7\xA09\0\v !\b\v@@ (" ( G@ ( A\flj"A\x006\b B\x007\0@@ ("@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! (\0"E\r A\x006 (\b \xF9\f\v (\f!\vA\xA4\xEEA\x006\0A At"\0!	A\xA4\xEE(\0!\nA\xA4\xEEA\x006\0 \nAF\r  6\b A\x006  	6\0 @ 	 \v \xFC\n\0\0\v  6\v A\fj!\f\v!\v   (kA\fm6\f\vA\xA4\xEEA\x006\0A\xFD Aj A\fj\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0   (kA\fm6A\xFE A$j \x07 \x07 \bAtj \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 \x07@ \x07\xF9\v (\f"@ A\x006 ( \xF9\v Aj" \rF\r\f\v\v!\v \x07E\r\0 \x07\xF9\v (\f"E\r A\x006 ( \xF9\f\v \0A\x006\b \0B\x007\0 \rA\x80\x80\x80\x80I\r\0A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\b\f\vA\0!A\xA4\xEEA\x006\0A \rAt"\0!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 \0 \r6\b \0 \x076\0 @ \x07A\0 \xFC\v\0\v \0 Au6 (("AI\r Ak"Aq! ($"+\0!A\0!\b AkAO\rA!A\0!\f\v!\v Aj\xC8 ($"E\r A\x006( (, \xF9 \0\v A|q!A\0!A!A\0!	@  Aj"\nAtj+\0"  Aj"\vAtj+\0"  Aj"Atj+\0"  Atj+\0"     c"\x1B"  c"\x1B"  c"\x1B"  c"\x1B! \n \v    \x1B \x1B \x1B \x1B! Aj! 	Aj"	 G\r\0\v E\r\v@  Atj+\0"   c"	\x1B!   	\x1B! Aj! \bAj"\b G\r\0\v\v \x07 \rAk"Atj 6\0 (!@@ @ \rAk!\n Aq"	@A\0!\b@ \x07 Ak"Atj  A\flj(\0 Atj(\0"6\0 \bAj"\b 	G\r\0\v\v \nAI\r@ At \x07j"	Ak A\fl j"\bA\fk(\0 Atj(\0"6\0 	A\bk \bAk(\0 Atj(\0"6\0 	A\fk \bA$k(\0 Atj(\0"6\0 \x07 Ak"Atj \bA0k(\0 Atj(\0"6\0 \r\0\v\f\v E\r\v  " ("@  A\flj!@ A\fk"(\0"\b@ A\bkA\x006\0 Ak(\0 \b\xF9\v " G\r\0\v (!\v kA\fm6 (  \xF9\v ($"E\r\0 A\x006( (, \xF9\v A0j$\0\v \0\v\0\v\xA9\v\x7F#\0Ak"\x07$\0@ \0("	Aj"A\x80\x80\x80\xC0\0I@A\xFF\xFF\xFF? \0(\b"At"   I\x1B A\xFF\xFF\xFFO\x1B"\nA\x80\x80\x80\xC0\0O\r \nAt\x91!\b \x07 \n6\f \x07A\x006\b \x07 \b6\0 \x07 \b 	At"j"6 A\x006\b B\x007\0@ ("@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\v (\0!\vA\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!\fA\xA4\xEEA\x006\0 \fAF\r  6\b A\x006  6\0 @  \v \xFC\n\0\0\v  6\v  -\0:\0  )7 \0(\0! 	@ \b! ! A k"A qE@ (\0! A\x006\0  6\0 (! A\x006  6 (\b! A\x006\b  6\b  )7  -\0:\0 A j! A j!\v  j! @@ (\0! A\x006\0  6\0 (! A\x006  6 (\b! A\x006\b  6\b  )7  -\0:\0 ( ! A\x006   6  ($! A\x006$  6$ ((! A\x006(  6(  )070  -\x008:\x008 A@k! A@k" G\r\0\v\v@ (\0"@ A\x006 (\b \xF9\v A j" G\r\0\v \0(\0!\v \0 \b6\0 \0 	Aj6 \0(\b \0 \n6\b @ \xF9\v \x07Aj$\0 A j\v! (\0"@ A\x006 (\b \xF9\v \x07\xD1 \0\vO\0\vf\0\v\xC4\x7F#\0Ak"$\0 \0A\x006\b \0B\x007\0 (\0! (! A\0:\0\f  \x006\b @@@@ A\x80\x80\x80\xC0\0O@A\xA4\xEEA\x006\0A\xFFA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\0\vA\xA4\xEEA\x006\0A At\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 \0 6\b \0A\x006 \0 6\0A\xA4\xEEA\x006\0A\x80 \0   Atj !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \0  \0(\0kAu6\f\v!\v@ A\bj"-\0\r\0 (\0"(\0"E\r\0 ! "\0! ("\x07@ \0 \x07Atj!\0@ \0A k"(\0"@ \0AkA\x006\0 \0Ak(\0 \xF9\v "\0 G\r\0\v (\0! (\0"(\0!\0\v   kAu6 (\b \0\xF9\v \0\v \0  \0(\0kAu6\v Aj$\0 \0\v\xD8\b\x7F@@@ A\0L\r\0  \0(\0"\bk! \0(\b"	 \0("k N@ \b At"\x07j"	 k"\nAu"\v H@   \nj"\bk"@ 	 \b \xFC\n\0\0\v \0  	j \0(\0"\bk"\fAu"6 \vA\0L\r \b \fj!\v \0 \x07 \x07 At jk j" jJ\x7F  j! \v!@  (\x006\0 Aj! Aj" 	I\r\0\v  \bkAu \v6 @ \v k  \xFC\n\0\0\v \nE\r   \n\xFC\n\0\0 \v \x07 At"\n jk! 	! \x07 \x07 \nkJ@  j!@  (\x006\0 Aj! Aj" 	I\r\0\v\v \0  \bkAu6 @ 	 k  \xFC\n\0\0\v At"E\r   \xFC\n\0\0 \v  j"A\x80\x80\x80\x80O\rA\xFF\xFF\xFF\xFF 	At"\x07   \x07I\x1B 	A\xFF\xFF\xFF\xFFO\x1B"\n\x7F \nA\x80\x80\x80\x80O\r \nAt\x91A\0\v j!\x07 At"\v@ \x07  \v\xFC\n\0\0\v \b Atj k"@ \x07 \vj  \xFC\n\0\0\v \0  Auk"6 \x07 Atk! @  \b \xFC\n\0\0\v \0 \n6\b \0 6 \0 6\0 \b@ \b\xF9\v \x07!\v \vO\0\vf\0\v\xB2\x7F  G@@ \0("At"  \0(\0"kF@ !\f\v  j!   kj! !@ (\0"@ A\x006 (\b \xF9 A\x006\b B\x007\0\v  (\x006\0  (6  (\b6\b A\x006\b B\x007\0  -\0:\0  )7 A j! A j" G\r\0\v \0(! \0(\0!\v \0    kj"  Atj"G\x7F@ A k"(\0"@ AkA\x006\0 Ak(\0 \xF9\v  "G\r\0\v \0(\0 \vkAu6\v \v\xA6\b\x07\x7F~#\0Ak"$\0  \0(\0"k!\x07@@@@ \0(" \0(\bG@  At"\bj" F@ \0(\0 \0(Atj"A\x006\b B\x007\0@ ("@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\v (\0!\bA\xA4\xEEA\x006\0A At"\0!\x07A\xA4\xEE(\0!	A\xA4\xEEA\x006\0 	AF\r  6\b A\x006  \x076\0 @ \x07 \b \xFC\n\0\0\v  6\v  -\0:\0  )7 \0  \0(\0kA jAu6\f\v! (\0"@ A\x006 (\b \xF9\v \0  \0(\0kAu6 \0\v  Ak"-\0\b:\0  )\x007  A k"(\x006\0 Ak)\0!\n B\x007\0 AkA\x006\0  \n7 \0  \0(\0kA jAu6 \x07A j \bG@ !\0@ \0A k"(\0"\x07@ \0Ak"\bA\x006\0 \0Ak(\0 \x07\xF9 A\x006\0 \bB\x007\0\v  A k"\x07(\x006\0 \0Ak Ak"\b(\x006\0 \0Ak Ak(\x006\0 \x07A\x006\0 \bB\x007\0 \0Ak"\0 Ak"-\0\b:\0\b \0 )\x007\0 !\0 \x07" G\r\0\v\v A A\0  I\x1BA\0  M\x1Bj"\0 G@  \0(\0"  \0("\x07Atj \x07\x9D\v  \0-\0:\0  \0)7\f\v Aj"A\x80\x80\x80\xC0\0O\r A\x006\0A\xFF\xFF\xFF? At"   K\x1B A\xFF\xFF\xFFO\x1B"@ A\x80\x80\x80\xC0\0O\r  At\x91"\b6\0\v  6\f A\x006\bA\xA4\xEEA\x006\0  \x07 \bj6A\x81  \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0   \0 \0Aj \0A\bj\xD0!A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r ("!\0   (\b"\x7F  Atj!\0@ \0A k"(\0"\x07@ \0AkA\x006\0 \0Ak(\0 \x07\xF9\v "\0 G\r\0\v ( \0\vkAu6\b (\0"\0E\r\0 (\f \0\xF9\v Aj$\0 \vO\0\vf\0\v!\0 \xD1 \0\0\v\xA5	\x7F#\0A k"\x07$\0 \x07 \0(\0 \0("	A0lj"6\f \0(\b!\n \x07 \x006 \x07 6 \x07 \x07A\fj6@ 	 \nG@  )\b7\b  )\x007\0 A\x006 B\x007@ ("	@ 	A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\0\v (!A\xA4\xEEA\x006\0A 	At"\n\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  	6 A\x006  6 \n@   \n\xFC\n\0\0\v  	6\v  -\0(:\0(  ) 7  \0 A0j" \0(\0kA0m6 \x07 6\f\f\v!\x07 ("@ A\x006 ( \xF9\v \0  \0(\0kA0m6 \x07\0\v#\0Ak"\b$\0@@ \x07Aj"\n(\b"\v("\rAj"A\xD6\xAA\xD5*I@A\xD5\xAA\xD5* \v(\b"At"   K\x1B A\xAA\xD5\xAAO\x1B"A\xD6\xAA\xD5*O\r \n(! A0l\x91! \b 6\f \bA\x006\b \b 6\0 \b  \rA0l"\fj"6  )\b7\b  )\x007\0 A\x006 B\x007@ ("@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\v (!A\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!	A\xA4\xEEA\x006\0 	AF\r  6 A\x006  6 @   \xFC\n\0\0\v  6\v  -\0(:\0(  ) 7  \v(\0! \r@  \fj!\r ! !@  )\b7\b  )\x007\0 (!\f A\x006  \f6 (!\f A\x006  \f6 (!\f A\x006  \f6  ) 7   -\0(:\0( A0j! A0j" \rG\r\0\v@ ("@ A\x006 ( \xF9\v A0j" \rG\r\0\v \v(\0!\v \v 6 \v 6\0 \v(\b \v 6\b @ \xF9\v \n(\0 A0j6\0 \bAj$\0\f\v! ("@ A\x006 ( \xF9\v \b("!\0 \b  \b(\b"\x7F  A0lj!\0@ \0A k(\0"@ \0AkA\x006\0 \0Ak(\0 \xF9\v  \0A0k"\0G\r\0\v \b( \0\vkA0m6\b \b(\0"\0@ \b(\f \0\xF9\v \0\vO\0\vf\0\v\v \0 \x07(\f \0(\0kA0m6 \x07A j$\0\vv\x7F \0(\0"@ \0 " \0("@  Atj!@ A k"(\0"@ AkA\x006\0 Ak(\0 \xF9\v " G\r\0\v \0(\0!\v kAu6 \0(\b \xF9\v\vw\x7F \0(\0"@ \0 " \0("@  A0lj!@ A k(\0"@ AkA\x006\0 Ak(\0 \xF9\v  A0k"G\r\0\v \0(\0!\v kA0m6 \0(\b \xF9\v\v\x92\x7F \0(\f"@ \0 " \0("@  Atj!@ A k"(\0"@ AkA\x006\0 Ak(\0 \xF9\v " G\r\0\v \0(\f!\v kAu6 \0( \xF9\v \0(\0"@ \0A\x006 \0(\b \xF9\v\v\xA5\x7F|#\0A0k"$\0 A\x006 B\x007@@ ("\b@@@ At"\x07 (\0j+\0D\0\0\0\0\0\0\0\0e\r\0 (\0 \x07j+\0"\v +\0c\r\0 \v +\bf\r\0  6\f  \n 	Atj"\x076 (!\b  Aj6(  A\fj6$  Aj6  \x7F \b 	G@ \x07 6\0 \x07Aj\f\vA\xA4\xEEA\x006\0A\xFA A j\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r (\v ("\nkAu"	6 (!\b\v Aj" \bI\r\0\v\v + !\vA\xA4\xEEA\x006\0A\x83 A j  Aj \vA\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ + !\vA\xA4\xEEA\x006\0A\x84 \0   A j \v Aj#A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ( "@ A\x006$ (( \xF9\v ("@ A\x006 ( \xF9\v A0j$\0\v!\f\v! ( "\x07E\r A\x006$ (( \x07\xF9\f\v!\v ("\x07@ A\x006 ( \x07\xF9\v \0\v\xF2\x7F|#\0A\xD0k"\x07$\0 \x07A\x88j A\xC8\0\xFC\n\0\0 \x07  + \xA29\xA8 \x07  +(\xA29\xB0 -\0(! + ! (!\b| ,\0\vA\0N@ \x07 (\b6\b \x07 )\x007\0 \f\v \x07 (\0 (\xAF + \v!	 \x07Aj AjA\xD0\0\xFC\n\0\0A\xA4\xEEA\x006\0 \x07A:\0`A\x85 \x07A\xEC\0j \x07A\x88j \bA\0G   Aq \x07 	\x99 f$A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@@ \x07-\0`AG\r\0 \x07,\0\vA\0N\r\0 \x07(\b \x07(\0\xF9\v \0A\0:\0p \0A\0:\0h \0B\x007H \0B\x007P \0B\x007X \0A\0;` \0 +\x009\0 \0 +\b9\b \0 + 9 \0 \x07+\x889 \0 \x07+\x909  \0 \x07+\xA09( \0 \x07+\xA890 \0 \x07+\xB098 \0 \x07+\x989@@ \0A\xC8\0j" \x07A\xEC\0jF\r\0 \x07,\0wA\0H@A\xA4\xEEA\x006\0A\x81  \x07(l \x07(pA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v  \x07(t6\b  \x07)l7\0\v@ \0A\xD4\0j" \x07A\xF8\0j"F\r\0 \x07,\0\x83! \0,\0_A\0H@A\xA4\xEEA\x006\0A\x80  \x07(x  A\0H"\b\x1B \x07(|  \b\x1BA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v A\0H@A\xA4\xEEA\x006\0A\x81  \x07(x \x07(|A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v  (\b6\b  )\x007\0\v \0 \x07-\0\x84:\0` \0 -\0(:\0a \0-\0pAF@ \0A\0:\0p\v \x07,\0\x83A\0H@ \x07(\x80 \x07(x\xF9\v \x07,\0wA\0H@ \x07(t \x07(l\xF9\v \x07A\xD0j$\0\v!\0@ \x07-\0`AG\r\0 \x07,\0\vA\0N\r\0 \x07(\b \x07(\0\xF9\v \0\0\v! \0\xBE \x07A\xEC\0j\xCA \0\v\xF5\x7F#\0Ak"$\0@ \0("Aj"A\xA3\xC4\x88I@A\xA2\xC4\x88 \0(\b"At"   I\x1B A\x91\xA2\xC4\bO\x1B"A\xA3\xC4\x88O\r A\xF8\0l\x91!  6\f  6\0   A\xF8\0lj"6  A\xC8\0\xFC\n\0\0  (P6P  )H7H B\x007H A\x006P  (\\6\\  )T7T B\x007T A\x006\\  -\0p:\0p  )h7h  )`7`A\xA4\xEEA\x006\0 A6\b  \0 \0Aj \0A\bj\xD2A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ ("\0!  \0 (\b"\x7F \0 A\xF8\0lj!@ Ak,\0\0A\0H@ Ak(\0 A$k(\0\xF9\v A%k,\0\0A\0H@ A(k(\0 A0k(\0\xF9\v \0 A\xF8\0k"G\r\0\v ( \vkA\xF8\0m6\b (\0"@ (\f \xF9\v Aj$\0 A\xF8\0j\v! ("!\0   (\b"\x7F  A\xF8\0lj!\0@ \0Ak,\0\0A\0H@ \0Ak(\0 \0A$k(\0\xF9\v \0A%k,\0\0A\0H@ \0A(k(\0 \0A0k(\0\xF9\v  \0A\xF8\0k"\0G\r\0\v ( \0\vkA\xF8\0m6\b (\0"\0@ (\f \0\xF9\v \0\vO\0\vf\0\v\xB1\x7F#\0Ak"$\0 \0("@ \0 " \0("@  A\flj!@ A\fk"(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v " G\r\0\v \0(!\v kA\fm6 \0(  \xF9\v \0(\f"@ \0A\x006 \0( \xF9\v  \x006\f A\fj\x8E Aj$\0\v\xEE\x7F~#\0A\x80k"$\0  )\0"7   )\0"\x077  7  \x077\b A(j Aj A\bj  \xFBA\xA4\xEEA\x006\0A\xE3\0 \0 A(j A0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@@ -\0dAG\r\0 ,\0cA\0N\r\0 (` (X\xF9\v (H"@ A\x006L (P \xF9\v  A<j6| A\xFC\0j\x8E A\x80j$\0\v! A(j\x8F \0\v\xEE\x7F~#\0A\x80k"$\0  )\0"7   )\0"\x077  7  \x077\b A(j Aj A\bj  \xFDA\xA4\xEEA\x006\0A\xE3\0 \0 A(j A0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@@ -\0dAG\r\0 ,\0cA\0N\r\0 (` (X\xF9\v (H"@ A\x006L (P \xF9\v  A<j6| A\xFC\0j\x8E A\x80j$\0\v! A(j\x8F \0\v\xEE\x7F~#\0A\x80k"$\0  )\0"7   )\0"\x077  7  \x077\b A(j Aj A\bj  \xFEA\xA4\xEEA\x006\0A\xE3\0 \0 A(j A0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@@ -\0dAG\r\0 ,\0cA\0N\r\0 (` (X\xF9\v (H"@ A\x006L (P \xF9\v  A<j6| A\xFC\0j\x8E A\x80j$\0\v! A(j\x8F \0\v\x9E	\v\x7F|#\0A0k"$\0@@@@ ("E\r\0@@@@ (\0 \rAtj+\0D\0\0\0\0\0\0\0\0e\r\0 (\0 \rA0lj"\b("E\r\0A  AO\x1B!	A\0!@ \b( Atj!@  \nG@ \x07 Atj +\x009\0\f\v Aj"\nA\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b\f\v@A\xFF\xFF\xFF\xFF At"\v \n \n \vI\x1B A\xFF\xFF\xFF\xFF\0O\x1B"\nE@A\0!\v\f\v \nA\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xE9A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\x07\f	\vA\xA4\xEEA\x006\0A \nAt\0!\vA\xA4\xEE(\0!\fA\xA4\xEEA\x006\0 \fAF\r\v \v At"\fj +\x009\0 \f@ \v \x07 \f\xFC\n\0\0\v \x07@ \x07\xF9\v \v!\x07\v Aj! Aj" 	G\r\0\v (!\v  \rAj"\rK\r\f\v\v!\f\v\0\vA\xA4\xEEA\x006\0 \x07 \x07 At"	j"\b A j\xFEA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f\vA\0!A\0!@@@@@@@@ \0\v \x07A\bj! \x07!@@ +\0 +\ba\r "A\bj" \bG\r\0\vA\0!\f\v \b Aj"G@ +\0!@ +\0" b@  9\b ! A\bj!\v A\bj" \bG\r\0\v\vA\0! A\bj" \bF\r\0  \x07k"	E!\v A\x006 B\x007 \r \x07 	j!	A\0! \x07!@  +\0"9\b@ @   AtjA\bk+\0\xA1D\0\0\0\0\0\0\0@e\r\v   Atj"6 (!\b  Aj6(  A\bj6$  Aj6  \x7F  \bG@  9\0 A\bj\f\vA\xA4\xEEA\x006\0A\xE3 A j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\v ("kAu"6\v 	 A\bj"G\r\0\v\f\v A\x006 B\x007\f\v! (!\f\v E\r\0 A\x006 \0 6\0 A\x006 \0 6 \0 (6\b\f\v \0A\x006\b \0B\x007\0A\xA4\xEEA\x006\0AA\b\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@!\f\v \0A6\b \0 6\0 B\x007\0 \0A6 E\r\0 A\x006 ( \xF9\v \x07@ \x07\xF9\v A0j$\0\v @ A\x006 ( \xF9\v\v \x07@ \x07\xF9\v \0\v\xC2\x07\b\x7F|#\0Ak"$\0 \0A\x006\b \0B\x007\0@@@@@ (@@ (! A\x006\f B\x007@@@@ E\r\0@@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\r\vA\xA4\xEEA\x006\0A At"\0!\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AG\r!\f\v\v! ("E\r\n A\x006\b (\f \xF9\f\n\v  6\f  \b6A\0!\x07 @ \bA\0 \xFC\v\0\v  Au6\b (\0 	Atj+\0"D\0\0\0\0\0\0\0\0dE\r\0@\x7F (\0 	A0lj"("\n@ (" \nAtj!\bD\0\0\0\0\0\0\0\0!\r@ (\0 \x07Atj+\0!\f +\b! +\0!A\xA4\xEEA\x006\0 \f \xA1\xE0!\fA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  \x99\xA2 \f\xA2"\f \r \f \rd\x1B!\r Aj" \bG\r\0\v (! (!\b \rD\0\0\0\0\0\x88\xC3@\xA2D\0\0\0\0\0\0\xE0?\xA0\x9C\xFC\f\vA\0\v! \b \x07Atj 6\0 \x07Aj"\x07 I\r\0\v\v \0(" \0(\bG\rA\xA4\xEEA\x006\0A\xFD \0 Aj\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f\v \0(\0 A\flj"A\x006\b B\x007\0 (\b"@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r	! (\0"\x07E\r A\x006 (\b \x07\xF9\f\v (!\vA\xA4\xEEA\x006\0A At"\x07\0!\bA\xA4\xEE(\0!\nA\xA4\xEEA\x006\0 \nAF\r  6\b A\x006  \b6\0 \x07@ \b \v \x07\xFC\n\0\0\v  6\v A\fj!\v \0  \0(\0kA\fm6 ("@ A\x006\b (\f \xF9\v 	Aj"	 (I\r\0\v\v Aj$\0\v!\v \0  \0(\0kA\fm6\v ("E\r\0 A\x006\b (\f \xF9\v \0\xC8 \0\v\0\v\x9A\n\x7F#\0Ak"$\0@ \0("Aj"A\xD6\xAA\xD5\xAAI@A\xD5\xAA\xD5\xAA \0(\b"At"   K\x1B A\xAA\xD5\xAA\xD5\0O\x1B"\x07A\xD6\xAA\xD5\xAAO\r \x07A\fl\x91!  \x076\f A\x006\b  6\0   A\fl"\bj"6 A\x006\b B\x007\0@ ("@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\0\v (\0!\nA\xA4\xEEA\x006\0A At"\0!	A\xA4\xEE(\0!\vA\xA4\xEEA\x006\0 \vAF\r  6\b A\x006  	6\0 @ 	 \n \xFC\n\0\0\v  6\v \0(\0! \b@   \b\xFC\n\0\0\v \0 \x076\b \0 6 \0 6\0 @ \xF9\v Aj$\0 A\fj\v!\0 (\0"@ A\x006 (\b \xF9\v ("!   (\b"\x7F  A\flj!@ A\fk"(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v " G\r\0\v ( \vkA\fm6\b (\0"@ (\f \xF9\v \0\0\vO\0\vf\0\vv\x7F \0(\0"@ \0 " \0("@  A\flj!@ A\fk"(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v " G\r\0\v \0(\0!\v kA\fm6 \0(\b \xF9\v\v\xC2\x7F \0(\b" O@ \0(\0! \0(" I@ At"@   \xFC\n\0\0\v \0(\0 \0(Atj!   j"k"@   \xFC\n\0\0\v \0  j \0(\0kAu6\v  k"@   \xFC\n\0\0\v \0  j \0(\0kAu6\v \0(\0"\x7F \0A\x006 \xF9 \0A\x006\b \0B\x007\0A\0 \v!@ A\x80\x80\x80\x80O\r\0A\xFF\xFF\xFF\xFF At"   I\x1B A\xFF\xFF\xFF\xFF\0O\x1B"A\x80\x80\x80\x80O\r\0 At\x91! \0 6\b \0A\x006 \0 6\0  k"@   \xFC\n\0\0\v \0 Au6\vO\0\v4\0 \0,\0A\0H@ \0( \0(\f\xF9\v \0,\0\vA\0H@ \0(\b \0(\0\xF9\v\v\xDE\x7F|@@@@ \0\v A\bk"+\0"\x07 \0+\0"\bc@  \x079\0  \0+\x009\b\v  \b9\0  +\x009\b\v A\bL@ \0 F\r  \0+\x009\0 \0A\bj" F\r !\0@ \0A\bj!@ +\0"\x07 \0+\0"\bc@ \0 \b9\b\x7F  \0 F\r\0@ \0 \0A\bk"+\0"\x07 +\0dE\r \0 \x079\0  "\0G\r\0\v \v +\x009\0\f\v  \x079\0\v !\0 A\bj" G\r\0\v\f\v \0 \0 Av"At"j"   \xB3    k"  j \xB3 !@@  F\r  +\0"\x07 \0+\0"\b \x07 \bc"\x1B9\0 A\bj! A\bA\0 \x1Bj! \0A\0A\b \x1Bj"\0 G\r\0\v  F\r@  +\x009\0 A\bj! A\bj" G\r\0\v\f\v \0 F\r@  \0+\x009\0 A\bj! \0A\bj"\0 G\r\0\v\f\v  \0+\x009\0\v\v\x9D\b\x7F|#\0Ak"$\0@ E\r\0@@@  L\r\0  L\r\0 E\r +\0!@  \0+\0"c\r \0A\bj!\0 Ak"\r\0\v\f\v@@  L@ \0 F\r ! \0!\x07@  \x07+\x009\0 A\bj! \x07A\bj"\x07 G\r\0\v\f\v  F\r ! !\x07@  \x07+\x009\0 A\bj! \x07A\bj"\x07 G\r\0\v\f\v@  G@ \0 +\0" +\0"  c"\x07\x1B9\0 \0A\bj!\0 A\bA\0 \x07\x1Bj!  A\0A\b \x07\x1Bj"G\r\f\v\v  k"E\r \0  \xFC\n\0\0\f\v@ \0 G@ A\bk" A\bk"	+\0" A\bk"\b+\0"  d"\x07\x1B9\0 	  \x07\x1B!   \b \x07\x1B"G\r\f\v\v@ A\bk" A\bk"+\x009\0  G\r\0\v\f\v@  H@  Am"\vAtj!	@ \0 F@ \0!\x07\f\v  \0kAu!\b 	+\0! \0!\x07@ \x07 \x07 \bAv"\fAtj"\nA\bj  \n+\0c"\n\x1B!\x07 \f \b \fA\x7Fsj \n\x1B"\b\r\0\v\v \x07 \0kAu!\r\f\v AF@ \0 9\0  9\0\f\v \0 Am"\rAtj!\x07@  F@ !	\f\v  kAu!\b \x07+\0! !	@ 	 \bAv"\fAtj"\nA\bj 	 \n+\0 c"\n\x1B!	 \b \fA\x7Fsj \f \n\x1B"\b\r\0\v\v 	 kAu!\v\v A\bj \x07  	\xCD (\b!\b\x7F \v \rj  \rk"  \vk"jH@ \0 \x07 \b \r \v  \xCC \b!\0 	\f\v \b 	     \xCC \v! \r! \b! \x07\v! \r\0\v\v Aj$\0\v\xF7	\x7F|  F@ \0 6 \0 6\0\v  F@ \0 6 \0 6\0\v@  A\bj"F@ +\0!\r  k"@   \xFC\n\0\0\v  j" \r9\0\f\v  A\bjF@ A\bk"+\0!\r   k"k! @   \xFC\n\0\0\v  \r9\0\f\v  k"\fAu"  kAu"  J\x1BA\0J@ !\x07@\x7F  L@ At"\nA\bk"AvAjAq!\b AI!\v@ \x07" \nj!\x07@ E\r\0A\0!	 \x07! \b@@ +\0!\r  +\x009\0  \r9\0 A\bj! A\bj! 	Aj"	 \bG\r\0\v\v \v\r\0@ +\0!\r  +\x009\0  \r9\0 +\b!\r  +\b9\b  \r9\b +!\r  +9  \r9 +!\r  +9  \r9 A j! A j" \x07G\r\0\v\v   k"L\r\0\v \f\v Aq!\b AkA\xFF\xFF\xFF\xFFqAI!\v@ " k!@ E\r\0 \x07 Atj!A\0!	 \x07 Atj"\n! \b@@ +\0!\r  +\x009\0  \r9\0 A\bj! A\bj! 	Aj"	 \bG\r\0\v\v \v\r\0@ +\0!\r  +\x009\0  \r9\0 +\b!\r  +\b9\b  \r9\b +!\r  +9  \r9 +!\r  +9  \r9 A j! A j" \nG\r\0\v\v  J\r\0\v \vA\0J\r\0\v\v  \fj!\v \0 6 \0 6\0\v\xB8\x7F#\0A k"$\0  6  6 A\0:\0  \x006\b  Aj6  Aj6\f@@@  G@@ A\x006\b B\x007\0 ("\0@ \0A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\v (\0!\x07A\xA4\xEEA\x006\0A \0At"\0!A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAF\r  \x006\b A\x006  6\0 @  \x07 \xFC\n\0\0\v  \x006\v  -\0:\0  )7  A j"6 A j" G\r\0\v\v A j$\0 \v! (\0"\0E\r A\x006 (\b \0\xF9\f\v!\v@ A\bj"-\0\f\r\0 (\b(\0"\0 ((\0"F\r\0@ \0A k"(\0"@ \0AkA\x006\0 \0Ak(\0 \xF9\v "\0 G\r\0\v\v \0\v\xFD\x07\v\x7F \0(" \0(\b"At"j!@@@ \0(\f"	  \0(\0"\nkAu" jG\r\0  \nG@  AjA~mAt"j! \0 \x7F@ (\0"@ A\x006 (\b \xF9 A\x006\b B\x007\0\v  (\x006\0  (6  (\b6\b A\x006\b B\x007\0  -\0:\0  )7 A j! A j" G\r\0\v \0( \v j"6 \0  kAu6\b\f\v 	At"A\x80\x80\x80\xC0\0O\rA  AM\x1B"\vAt\x91"\f \vAtA`qj!\x07\x7F E@ \x07!\bA\0\f\v \x07! ! A k"	A qE@ (\0! A\x006\0  6\0 (! A\x006  6 (\b! A\x006\b  6\b  )7  -\0:\0 A j! A j!\v  \x07j!\b 	@@ (\0! A\x006\0  6\0 (! A\x006  6 (\b! A\x006\b  6\b  )7  -\0:\0 ( ! A\x006   6  ($! A\x006$  6$ ((! A\x006(  6(  )070  -\x008:\x008 A@k! A@k" \bG\r\0\v\v \0(\f \0(\b\v! \0 \v6\f \0 \x076 \0 \f6\0 \0 \b \x07kAu6\b @  Atj!@ A k"(\0"@ AkA\x006\0 Ak(\0 \xF9\v " G\r\0\v\v E\r\0 \n\xF9\v !\v A\x006\b B\x007\0@ ("@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\v (\0!\bA\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6\b A\x006  6\0 @  \b \xFC\n\0\0\v  6\v  -\0:\0  )7 \0  \0(kA jAu6\b\v! (\0"@ A\x006 (\b \xF9\v \0\vf\0\v\xA3\x7F \0(\b! \0(!	 (\0"\x07 (\0Atj"\b F\x7F 	 	 Atj! !@ (\0!\x07 A\x006\0  \x076\0 (!\x07 A\x006  \x076 (\b!\x07 A\x006\b  \x076\b  )7  -\0:\0 A j! A j" \bG\r\0\v !@ (\0"@ A\x006 (\b \xF9\v A j" \bG\r\0\v (\0!\x07 \0(\b! \0(\v! \0  \b kAu"\bj6\b  (\0 \bk"6\0  Atk!\n  \x07G@ \n! \x07!@ (\0!\b A\x006\0  \b6\0 (!\b A\x006  \b6 (\b!\b A\x006\b  \b6\b  )7  -\0:\0 A j! A j" G\r\0\v@ \x07(\0"@ \x07A\x006 \x07(\b \xF9\v \x07A j"\x07 G\r\0\v (\0!\v \0 \n6 \0 \0(\b j6\b A\x006\0 \0 (\x006  \n6\0 \0(\b! \0A\x006\b  6\0 \0(\f! \0 (\x006\f  6\0 \0 \0(6\0 	\v|\x7F \0("! \0  \0(\b"\x7F  Atj!@ A k"(\0"@ AkA\x006\0 Ak(\0 \xF9\v " G\r\0\v \0( \vkAu6\b \0(\0"@ \0(\f \xF9\v\v\xF2\x7F \0(" (\0"A\x88\x7Flj!\x07 @ (\0" A\xF8\0lj!\b ! \x07!@  A\xC8\0\xFC\n\0\0  (P6P  )H7H B\x007H A\x006P  (\\6\\  )T7T B\x007T A\x006\\  -\0p:\0p  )h7h  )`7` A\xF8\0j! A\xF8\0j" \bG\r\0\v@ ,\0_A\0H@ (\\ (T\xF9\v ,\0SA\0H@ (P (H\xF9\v A\xF8\0j" \bG\r\0\v \0(!\v \0 \x076 \0  \0(\bA\xF8\0lj \x07kA\xF8\0m6\b A\x006\0 \0 (\x006  \x076\0 \0(\b! \0A\x006\b  6\0 \0(\f! \0 (\x006\f  6\0 \0 \0(6\0\v\x9B\r\v\x7F|#\0A k"\x07$\0 \0\x7F@ ($"\bE\r\0 \b\xB8D\0\0\0\0\0\0\xF0\xBF\xA0!D\0\0\0\0\0\0\xF8\x7F!|D\0\0\0\0\0\0\xF8\x7F  +\0"\xA2 (,\xB7"\xA3\x9C" b\r\0D\0\0\0\0\0\0\0\0  \x7F@ D\0\0\0\0\0\0\0\0b\r\0 D\0\0\0\0\0\0\0\0b\r\0 \xBDB?\x88\xA7\f\v  c\v\x1B"D\0\0\0\0\0\0\0\0a\r\0D\0\0\0\0\0\0\0\0  D\0\0\0\0\0\0\0\0c\x1B\v"\xFCA\0 \xBDB\x86B\x80\x80\x80\x80\x80\x80\x80pT\x1B!\b@  \xA2 \xA3\x9C" b\r\0D\0\0\0\0\0\0\0\0!  \x7F@ D\0\0\0\0\0\0\0\0b\r\0 D\0\0\0\0\0\0\0\0b\r\0 \xBDB?\x88\xA7\f\v  c\v\x1B"D\0\0\0\0\0\0\0\0a\r\0D\0\0\0\0\0\0\0\0  D\0\0\0\0\0\0\0\0c\x1B!\v \xFCA\0 \xBDB\x86B\x80\x80\x80\x80\x80\x80\x80pT\x1B"\r \bH\r\0D\0\0\0\0\0\0\xF8\x7F!|D\0\0\0\0\0\0\xF8\x7F  \xA2 \xA3\x9C" b\r\0D\0\0\0\0\0\0\0\0  \x7F@ D\0\0\0\0\0\0\0\0b\r\0 D\0\0\0\0\0\0\0\0b\r\0 \xBDB?\x88\xA7\f\v  c\v\x1B"D\0\0\0\0\0\0\0\0a\r\0D\0\0\0\0\0\0\0\0  D\0\0\0\0\0\0\0\0c\x1B\v"\xFCA\0 \xBDB\x86B\x80\x80\x80\x80\x80\x80\x80pT\x1B!@  \xA2 \xA3\x9C" b\r\0D\0\0\0\0\0\0\0\0!  \x7F@ D\0\0\0\0\0\0\0\0b\r\0 D\0\0\0\0\0\0\0\0b\r\0 \xBDB?\x88\xA7\f\v  c\v\x1B"D\0\0\0\0\0\0\0\0a\r\0D\0\0\0\0\0\0\0\0  D\0\0\0\0\0\0\0\0c\x1B!\v \x07B\x007\0 \x07A\x006\b@@@@@ \xFCA\0 \xBDB\x86B\x80\x80\x80\x80\x80\x80\x80pT\x1B"\f H@ \x07A\x006 \x07B\x007\f\v@@ ($ J@ (  Atj"	+\0D\x95\xD6&\xE8\v.>d@ \x07 \v \nAtj"\v6\f \x07(\b! \x07 	6 \x07 \x076 \x07 \x07A\fj6 \x07\x7F \n G@ \v 	+\x009\0 \vA\bj\f\vA\xA4\xEEA\x006\0A\xE3 \x07Aj\bA\xA4\xEE(\0!	A\xA4\xEEA\x006\0 	AF\r \x07(\f\v \x07(\0"\vkAu"\n6\v  \fF!	 Aj! 	E\r\v\v \x07A\x006 \x07B\x007 \nE\r \nA\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAF\r\0\vA\xA4\xEEA\x006\0A \nAt"\0!	A\xA4\xEE(\0!\fA\xA4\xEEA\x006\0 \fAF\r\0 \x07 \n6 \x07A\x006 \x07 	6 @ 	 \v \xFC\n\0\0\v \x07 \n6\f\v!\b\f\vA\xA4\xEEA\x006\0A\xE4 \x07AjD\0\0\0\0\0\xC0W@!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ \x07("@ \x07A\x006 \x07( \xF9\v \x07(\0"@ \x07A\x006 \x07(\b \xF9\v \b \rJ\r D\x9A\x99\x99\x99\x99\x99\xB9?\xA2! ( !\f \b \rG\rA\0!A\x7F!	A\x7F!\v\f\v!\b \x07("E\r\0 \x07A\x006 \x07( \xF9\v \x07(\0"@ \x07A\x006 \x07(\b \xF9\v \b\0\v \r \bkAj"Aq! A~q!A\x7F!\vA\x7F!	A\0!A\0!@@ \f \bAtj+\0 eE@A\x7F!\n\f\v \v \b 	 	A\0H\x1B"\n \b \nk"	 H\x1B!\v  	Aj"	  	J\x1B!\vA\x7F!	  \f \bAj"\rAtj+\0f@ \v \r \n \nA\0H\x1B"	 \r 	k"\n H\x1B!\v  \nAj"\n  \nJ\x1B!\v \bAj!\b Aj" G\r\0\v E\r\v \f \bAtj+\0 eE\r\0 \v \b 	 	A\0H\x1B"	 \b 	k"\b H\x1B!\v  \bAj"\b  \bJ\x1B!\v AH\r\0 \0 \v Ak\xB8D\0\0\0\0\0\0\xE0?\xA2\x9C\xFCj\xB7D\0\0\0\0\0\0\xE0?\xA0 (,\xB7\xA2 +\0\xA39\0A\f\v \0A\0:\0\0A\0\v:\0\b \x07A j$\0\v\x9D\x7F\x07|#\0A\xF0\0k"$\0 A\xD0\0j \xB6!	 A\x006L B\x007D@@@@ 	(AI\r\0 A jAr! A0jAr!A!@@\x7F@@@ !\fA\0!\vA\0!\n@ 	(\0" At"j"("E\r\0 A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v\v (\0!\bA\xA4\xEEA\x006\0A At"\r\0!\nA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r \rE\r\0 \n \b \r\xFC\n\0\0\v  -\0:\0\b  )7\0@  \fAt"\rj"("E\r\0 A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v\f\v (\0!A\xA4\xEEA\x006\0A At"\x07\0!\vA\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAF\r \x07E\r\0 \v  \x07\xFC\n\0\0\v  -\0:\0\b  )7\0D\0\0\0\0\0\0\0\0!D\0\0\0\0\0\0\0\0! @ (\0 \n AtjAk(\0Atj+\0!\v @ (\0 \v(\0Atj+\0!\vD\0\0\0\0\0\0\0\0!D\0\0\0\0\0\0\0\0! @ (\0 \n(\0Atj+\0!\v @ (\0 \v AtjAk(\0Atj+\0!\vA\xA4\xEEA\x006\0A\x89 Aj     %A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r@@ -\0AF@  (D (H"Atj"6\b (L!\r  A\xC4\0j6h  Aj6d  A\bj6` \x7F \r G@  +9\0 A\bj\f\vA\xA4\xEEA\x006\0A\xE3 A\xE0\0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\b\v (DkAu6H\f\vA\0!\b ($"\x07\x7F \x07\xB8D\0\0\0\0\0\0\xF0\xBF\xA0!D\0\0\0\0\0\0\xF8\x7F!|D\0\0\0\0\0\0\xF8\x7F  +\0"\xA2 (,\xB7"\x1B\xA3\x9C" b\r\0D\0\0\0\0\0\0\0\0  \x7F@ D\0\0\0\0\0\0\0\0b\r\0 D\0\0\0\0\0\0\0\0b\r\0 \xBDB?\x88\xA7\f\v  c\v\x1B"D\0\0\0\0\0\0\0\0a\r\0D\0\0\0\0\0\0\0\0  D\0\0\0\0\0\0\0\0c\x1B\v"\xBDB\x86B\x80\x80\x80\x80\x80\x80\x80pT!\x07 \xFC!@  \xA2 \x1B\xA3\x9C" b\r\0D\0\0\0\0\0\0\0\0!  \x7F@ D\0\0\0\0\0\0\0\0b\r\0 D\0\0\0\0\0\0\0\0b\r\0 \xBDB?\x88\xA7\f\v  c\v\x1B"D\0\0\0\0\0\0\0\0a\r\0D\0\0\0\0\0\0\0\0  D\0\0\0\0\0\0\0\0c\x1B!\v \xFCA\0 \xBDB\x86B\x80\x80\x80\x80\x80\x80\x80pT\x1B!\b A\0 \x07\x1BA\0\v! \x7F \b kAN@@  \bAk"J\r\0 ( !D\0\0\0\0\0\0\xF0\x7F! !\x07  \bkAqE@  Atj"\b+\0D\0\0\0\0\0\0\0\0\xA0  Aj"\x07Atj+\0\xA0 \b+\xA0"D\0\0\0\0\0\0\xF0\x7F D\0\0\0\0\0\0\xF0\x7Fc\x1B!\v  F\r\0@  \x07Aj"\bAtj"+\0"D\0\0\0\0\0\0\0\0\xA0  \x07Atj"+"\xA0 +\xA0" +\0D\0\0\0\0\0\0\0\0\xA0 \xA0 \xA0"   c"\x1B"  d"\x1B! \b \x07  \x1B \x1B! \x07Aj!\x07 \b G\r\0\v\v Aj\f\v \xB7 \b\xB7\xA0D\0\0\0\0\0\0\xE0?\xA2\x9C\xFC\v\xB7D\0\0\0\0\0\0\xE0?\xA0 (,\xB7\xA2 +\0\xA3"9\b  (D (H"\x07Atj"6\\ (L!\b  A\xC4\0j6h  A\bj6d  A\xDC\0j6` \x7F \x07 \bG@  9\0 A\bj\f\vA\xA4\xEEA\x006\0A\xD7 A\xE0\0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\\\v (DkAu6H 	(\0!A\xA4\xEEA\x006\0A\xEB  j" \n \n Atj A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r  -\0\b:\0  )\x007 	(\0" jA:\0A\xA4\xEEA\x006\0A\xEB  \rj" \v \v Atj A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  -\0\b:\0  )\x007 	(\0 \rjA:\0\v \v@ \v\xF9\v \n@ \n\xF9\v \f"Aj" 	(I\r\f\x07\v\v\f\v!\f\f\v\v!\f \vE\r \v\xF9\f\v!\f\v \nE\r \n\xF9\f\v \0B\x007 \0B\x007\b \0B\x007\0@ A\xC4\0j \0G@A\xA4\xEEA\x006\0A\xFE \0 (D"  (H"Atj A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0A\fj"\n 	F\r 	(\0! 	(!A\xA4\xEEA\x006\0A\x8A \n   Atj A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f \0\xBD\v (D"@ A\x006H (L \xF9\v 	\xBB \f\0\v (D"@ A\x006H (L \xF9\v 	(\0"\v@ 	 \v" 	("@  Atj!@ A k"(\0"\n@ AkA\x006\0 Ak(\0 \n\xF9\v \v "G\r\0\v 	(\0!\v kAu6 	(\b \xF9\v A\xF0\0j$\0\v\0\v\xF4\x7F \0(\b" O@ \0(\0! \0(" I@\x7F E@ !\x07A\0\f\v  Atj!\x07@  G@  (\0"  ("Atj \x9D\v  -\0:\0  )7 A j! A j" \x07G\r\0\v \0(\0! \0(\v!A\xA4\xEEA\x006\0A\x80 \0 \x07   Atj"!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@! \0  \0(\0kAu6 \0\v \0  \0(\0kAu6\v  F\x7F @  G@  (\0"  ("Atj \x9D\v  -\0:\0  )7 A j! A j" G\r\0\v \0(! \0(\0\v! \0   Atj" G\x7F@ A k"(\0"@ AkA\x006\0 Ak(\0 \xF9\v " G\r\0\v \0(\0 \vkAu6\v \0(\0"\x07@ \0 \x07" \0("@  Atj!@ A k"(\0"@ AkA\x006\0 Ak(\0 \xF9\v \x07 "G\r\0\v \0(\b \0(\0!\v kAu6 \xF9 \0A\x006\b \0B\x007\0A\0!\v@ A\x80\x80\x80\xC0\0O\r\0A\xFF\xFF\xFF? At"   I\x1B A\xFF\xFF\xFFO\x1B"A\x80\x80\x80\xC0\0O\r\0 At\x91! \0 6\b \0A\x006 \0 6\0A\xA4\xEEA\x006\0A\x80 \0   !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@! \0  \0(\0kAu6 \0\v \0  \0(\0kAu6\vO\0\v\xA6\n\v\x7F#\0A0k"$\0 \0A\x006\b \0B\x007\0 (!A\xA4\xEEA\x006\0A\x8B \0 \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@ ("@ (\0"\x07 A0lj!\f@  \x07)7  \x07)\b7\b  \x07)\x007\0 A\x006  B\x007A\0!@@@@@ \x07("@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\x8CA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v\v \x07(!A\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAF\r  6  A\x006  6 @   \xFC\n\0\0\v  6\v A\x006, B\x007$ \x07(("\r\f\v!\f\x07\v!\f\v A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xC8\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\x07! ($"E\r A\x006( (, \xF9\f\v \x07($!	A\xA4\xEEA\x006\0A At"\0!\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@  6, A\x006(  \b6$ @ \b 	 \xFC\n\0\0\v  6(\f\v!\v ("E\r A\x006 (  \xF9\f\vA\0! A\x006@@@@ \x07("\bE\r\0 \x07(" \bAtj!\b@@@ +\bD\0\0\0\0\0\0\0\0dE G@@ (  G@  Atj" )\b7\b  )\x007\0\f\v Aj"	A\xFF\xFF\xFF\xFF\0K\r@A\xFF\xFF\xFF\xFF\0 At" 	  	K\x1B A\xFF\xFF\xFF?O\x1B"\vE@A\0!\f\v \vA\xFF\xFF\xFF\xFF\0K\rA\xA4\xEEA\x006\0A \vAt\0!A\xA4\xEE(\0!\nA\xA4\xEEA\x006\0 \nAF\r\x07\v  At"\nj"\r )\b7\b \r )\x007\0 \n@   \n\xFC\n\0\0\v  \v6   	6  6 @ \xF9\v !\v   Atj ("kAjAu"6\v Aj" \bG\r\f\v\vA\xA4\xEEA\x006\0A\xE9A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r	\f\vA\xA4\xEEA\x006\0A\x8CA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\b\f\v \0(" \0(\bF@A\xA4\xEEA\x006\0A\x8D \0 \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v \0(\0!A\xA4\xEEA\x006\0A\x8E  A0lj" \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \0  \0(\0kA0m6 \x9A\f\v! \x9A\f\v A0j!\v \0  \0(\0kA0m6 ($"@ A\x006( (, \xF9\v ("@ A\x006 (  \xF9\v \x07A0j"\x07 \fG\r\0\v\v A0j$\0\v!\v  \x006\0 \x8E \0\v\0\v\xC7\x7F#\0Ak"$\0@@@  \0(\bM\r\0 A\xD6\xAA\xD5*O\r \0(! A0l\x91!  6\f A\x006\b  6\0A\xA4\xEEA\x006\0   A0lj6  \0 \0Aj \0A\bj\xA9A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r ("!\0   (\b"\x7F  A0lj!\0@ \0A\fk(\0"@ \0A\bkA\x006\0 \0Ak(\0 \xF9\v \0Ak(\0"@ \0AkA\x006\0 \0Ak(\0 \xF9\v  \0A0k"\0G\r\0\v ( \0\vkA0m6\b (\0"\0E\r\0 (\f \0\xF9\v Aj$\0\vO\0\v!\0 \xAA \0\0\v\xA8\x7F#\0Ak"$\0@ \0("Aj"A\xD6\xAA\xD5*I@A\xD5\xAA\xD5* \0(\b"At"   I\x1B A\xAA\xD5\xAAO\x1B"A\xD6\xAA\xD5*O\r A0l\x91!  6\f A\x006\b  6\0A\xA4\xEEA\x006\0   A0lj"6A\x8E  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AF\r\0A\xA4\xEEA\x006\0 A6\b  \0 \0Aj \0A\bj\xA9A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\0 ("!\0   (\b"\x7F  A0lj!\0@ \0A\fk(\0"@ \0A\bkA\x006\0 \0Ak(\0 \xF9\v \0Ak(\0"@ \0AkA\x006\0 \0Ak(\0 \xF9\v  \0A0k"\0G\r\0\v ( \0\vkA0m6\b (\0"\0@ (\f \0\xF9\v Aj$\0 A0j\v!\0 \xAA \0\0\vO\0\vf\0\v\xDA\x7F \0 )7 \0 )\b7\b \0 )\x007\0 \0A\x006  \0B\x007@@@@@@ ("@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\x8CA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\x07\v (!A\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6  \0A\x006 \0 6 @   \xFC\n\0\0\v \0 6\v \0A\x006, \0B\x007$ (("E\r A\x80\x80\x80\x80I\rA\xA4\xEEA\x006\0A\xC8\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!\f\v ($!A\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6, \0A\x006( \0 6$ @   \xFC\n\0\0\v \0 6(\v \0\v! \0($"E\r\0 \0A\x006( \0(, \xF9\v \0("@ \0A\x006 \0(  \xF9\v \0\v\0\v\xE9\x07\b\x7F|#\0Ak"$\0 \0B\x007\0 \0B\x007( \0B\x007\b \0B\x007 \0B\x007 \0A\x006 A\xA4\xEEA\x006\0A\x90  Aj A\xA4\xEE(\0!A\xA4\xEEA\x006\0\x7F@@@ AG@ \0\x9E \0 (\x006\0 \0 (6 \0 (\b6\b A\x006\b B\x007\0  6\f A\fj\x8EA\xA4\xEEA\x006\0A\x91  \0 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0A\fj! \0(\f"@ \0A\x006 \0( \xF9\v \0 (\x006\f \0 (6 \0 (\b6A\xA4\xEEA\x006\0A\x92  \0  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0Aj!\b \0("@ \0 " \0("@  A\flj!@ A\fk"(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v  "G\r\0\v \b(\0!\v kA\fm6 \0(  \xF9\v \0 (\x006 \0 (6 \0 (\b6 A\xA4\xEEA\x006\0A\xE8  \b \x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r@@@@ ("\x07AO@A!A\0! (\0!@ \x07AG@ \x07Ak"Aq!\f A~q!	A!@   Atj"(\0"\n Ak(\0Gj ( \nGj! Aj! \vAj"\v 	G\r\0\v \fE\r\v   Atj"(\0 Ak(\0Gj!\v \xB8!\f\v (\0! \x07E\r\v \b(\0!@@ \x07AF@A\0!\f\v \x07Aq!	 \x07A~q!\nA\0!A\0!@ \r  A\flj(\0  Atj(\0Atj(\0\xB7\xA0  Ar"\vA\flj(\0  \vAtj(\0Atj(\0\xB7\xA0!\r Aj! Aj" \nG\r\0\v 	E\r\v \r  A\flj(\0  Atj(\0Atj(\0\xB7\xA0!\r\v \0 \r  \xA2\xA19(\f\v \0D\0\0\0\0\0\0\0\0 D\0\0\0\0\0\0\0\0\xA2\xA19( E\r\v A\x006 (\b \xF9\v Aj$\0\v\f\v\f\v\f\v\v! \0\xC1 \0\v_\0\x7F -\0\fAF@A\0 ( ,\0\v"\0 \0A\0H\x1BA	G\r (\0  \0A\0H\x1B")\0\0B\xE9\xDC\xD9\xAB\xA6\x8E\xDD\xB4\xE4\0\x85 1\0\bB\xE1\0\x85\x84P\v +( \0+(d\v\v\xA8\x7F|#\0A\xF0\0k"$\0 \0 \xB6!\n A@k!\f A\xE0\0j!\rA\0!@@@@@@@@@@ Aj" \n(I@ \n(\0! A\x006X B\x007P@@@@  At"j"("\0@ \0A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v (\0!\vA\xA4\xEEA\x006\0A \0At"\x07\0!\bA\xA4\xEE(\0!	A\xA4\xEEA\x006\0 	AF\r  \x006X A\x006T  \b6P \x07@ \b \v \x07\xFC\n\0\0\v  \x006T\v \r -\0:\0\b \r )7\0 A\x0068 B\x0070  Atj"("\0\r\f\v!\f\f\v! (P"\0E\r\v A\x006T (X \0\xF9\f\v\v \0A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f! (0"\0E\r\n A\x0064 (8 \0\xF9\f\n\v (\0!	A\xA4\xEEA\x006\0A \0At"\0!\x07A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAG@  \x0068 A\x0064  \x0760 @ \x07 	 \xFC\n\0\0\v  \x0064\f\v!\f	\v \f -\0:\0\b \f )7\0A\xA4\xEEA\x006\0   A0j +@\xE6!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0   A\xD0\0j +`\xE6!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r|@ A0j A\xD0\0j  e"\x1B"("\bE@ \r \f \x1B!	D\0\0\0\0\0\0\0\0!\f\v (\0!\0A\0!\x07D\0\0\0\0\0\0\0\0!D\0\0\0\0\0\0\0\0! (\0"! \bAt"\vAk"AvAjAq"	@@  \0 (\0A0lj"\b+\xA0!  \b+\b\xA0! Aj! \x07Aj"\x07 	G\r\0\v\v  \vj!\x07 A\vK@@  \0 (\0A0lj"\b+\xA0 \0 (A0lj"	+\xA0 \0 (\bA0lj"\v+\xA0 \0 (\fA0lj"+\xA0!  \b+\b\xA0 	+\b\xA0 \v+\b\xA0 +\b\xA0! Aj" \x07G\r\0\v\vD\0\0\0\0\0\0\0\0!@  \xA2"D\0\0\0\0\0\0\0\0b@ +! \x9F!@ (\0! (\0!\0A\xA4\xEEA\x006\0  \0A0lj" \xE7!A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\v   +\b +\xA2\x9F\xA2\xA0! Aj" \x07G\r\0\v \r \f \x1B!	  \xA3! ("E\r (\0" Atj!\x07\f\v \r \f \x1B!	D\0\0\0\0\0\0\0\0!\v (\0!\b 	+\0!D\0\0\0\0\0\0\0\0!D\0\0\0\0\0\0\0\0! !@  \b (\0A0lj"\0+\xA0!  \0+\b\xA0! Aj" \x07G\r\0\vD\0\0\0\0\0\0\0\0"  \xA2"D\0\0\0\0\0\0\0\0a\r \x9F!@ (\0! (\0!\0A\xA4\xEEA\x006\0  \0A0lj" \xE7!A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r	   +\b +\xA2\x9F\xA2\xA0! Aj" \x07G\r\0\v  \xA3\f\vD\0\0\0\0\0\0\0\0\v!   \xA1\xA2D333333\xC3?f"\0E@A\0! A\x006, B\x007$ (T"@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xEAA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\r! ($"\0E\r\n A\x006( (, \0\xF9\f\n\v (P!\vA\xA4\xEEA\x006\0A At"\x07\0!A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAF\r  6, A\x006(  6$ \x07@  \v \x07\xFC\n\0\0\v  6(\vA\xA4\xEEA\x006\0A\xEF A$j  Atj (0"  (4"Atj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r 	+\0!A\xA4\xEEA\x006\0A\xEC   A$j !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\0:\0 B\x007 A\x006\b B\x007\0A\xA4\xEEA\x006\0A\xEB  ($"  (("Atj A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\0:\0  9 \n(\0!A\xA4\xEEA\x006\0 \n  j" A@k\xB8A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \n(\0!A\xA4\xEEA\x006\0A\xF1 \n  j A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\0"@ A\x006 (\b \xF9\v ($"@ A\x006( (, \xF9\vA!\v (0"@ A\x0064 (8 \xF9\v (P"@ A\x006T (X \xF9\v ! \0\r\v !\0A\0!A\0! \0\r\0\v A\xF0\0j$\0\v!\f\v!\f\v! (\0"\0E\r\0 A\x006 (\b \0\xF9\v ($"\0E\r A\x006( (, \0\xF9\f\v!\v (0"\0E\r\0 A\x0064 (8 \0\xF9\v (P"\0E\r\0 A\x006T (X \0\xF9\v \n\xBB \0\v\0\v\x95	\x7F|@ ("\x07E@\f\v \0(\0"\b \0("	At"\0j!\n \0Ak"AvAjAq! (\0! (\0!\0D\0\0\0\0\0\0\xF0\xFF!\r A\vK!\vA\0!@@ 	E@D\0\0\0\0\0\0\0\0!\f\f\vA\0!D\0\0\0\0\0\0\0\0!\f \b! @@ \f \0 (\0A\flj(\0 Atj(\0\xB7\xA0!\f Aj! Aj" G\r\0\v\v \vE\r\0@ \f At" \0 (\0A\flj(\0j(\0\xB7\xA0 \0 (A\flj(\0 j(\0\xB7\xA0 \0 (\bA\flj(\0 j(\0\xB7\xA0 \0 (\fA\flj(\0 j(\0\xB7\xA0!\f Aj" \nG\r\0\v\v@ \f \rdE@ \f \rb\r  Atj+\0"\x99"  Atj+\0"\x99"c  c  b\x1BAG\r\v \f!\r !\v Aj" \x07G\r\0\v\v \v\xBF\n\r\x7F|#\0A0k"\b$\0 \bA\x006 \bB\x007@@@@ ("\nE\r\0@@@  (\0 	Atj+\0"eE\r\0 \x07 dE\r\0 \b 	6 \b \f \rAtj"\n6 \b(!\v \b \bAj6( \b \bAj6$ \b \bAj6  \b\x7F \v \rG@ \n 	6\0 \nAj\f\vA\xA4\xEEA\x006\0A\xFA \bA j\bA\xA4\xEE(\0!\nA\xA4\xEEA\x006\0 \nAF\r \b(\v \b("\fkAu"\r6 (!\n\v \n 	Aj"	K\r\f\v\v!	\f\v \rAt! ("@ \f j! Ak"	AvAjAq! (\0! (\0!D\0\0\0\0\0\0\xF0\xFF! 	A\vK!A\0!\v@@ \rE@D\0\0\0\0\0\0\0\0!\f\vA\0!\nD\0\0\0\0\0\0\0\0! \f!	 @@   	(\0A\flj(\0 \vAtj(\0\xB7\xA0! 	Aj!	 \nAj"\n G\r\0\v\v E\r\0@  \vAt"\n  	(\0A\flj(\0j(\0\xB7\xA0  	(A\flj(\0 \nj(\0\xB7\xA0  	(\bA\flj(\0 \nj(\0\xB7\xA0  	(\fA\flj(\0 \nj(\0\xB7\xA0! 	Aj"	 G\r\0\v\v@  cE@  b\r  \vAtj+\0"\x07\x99"  Atj+\0"\x99"c \x07 c  b\x1BAG\r\v ! \v!\v \vAj"\v G\r\0\v\v \bA\x006\f \bB\x007 \rE@A\0!\n \0A\0:\0 \0B\x007 \0A\x006\b \0B\x007\0 \0Aj!	 \0Aj!\v \0Aj!\f\v \f j! At!A\0!A\0!\n@@@@ \b \f(\0"	6\0 (\0 	A\flj(\0 j(\0A\0J@ \b \n Atj"\n6 \b(\f!\v \b \bAj6( \b \b6$ \b \bAj6  \b\x7F  \vG@ \n 	6\0 \nAj\f\vA\xA4\xEEA\x006\0A\xD9\0 \bA j\bA\xA4\xEE(\0!	A\xA4\xEEA\x006\0 	AF\r \b(\v \b("\nkAu"6\b\v  \fAj"\fG\r\f\v\v!	\f\v \0A\0:\0 \0B\x007 \0A\x006\b \0B\x007\0 \0Aj!	 \0Aj!\v E@ \0Aj!\f\v (\0 Atj+\0!@ \bAj \0G@A\xA4\xEEA\x006\0A\xEB \0 \n \n Atj A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\xEC   \bAj !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 \b(!\n\f\v!	 \0(\0"E\r\0 \0A\x006 \0(\b \xF9\v \b("E\r\0 \bA\x006\b \b(\f \xF9\v \b("@ \bA\x006 \b( \xF9\v 	\0\v A\x006\0D\0\0\0\0\0\0\0\0!\v \v 9\0 	A\0:\0\0 \n@ \bA\x006\b \b(\f \n\xF9\v \b("	@ \bA\x006 \b( 	\xF9\v \bA0j$\0\v\x9A\x7F|#\0A k"\f$\0 A\xC8\0j!\b@@@@@ (L" ,\0S"	 	A\0H"\v\x1BAG\r\0 \b(\0" \b \v\x1B(\0\0A\xE1\xD8\xD1\x8BG\r\0 -\0`AG\r\v \0 A\xC8\0\xFC\n\0\0 \0A\xC8\0j!	@ \vE@ 	 \b(\b6\b 	 \b)\x007\0\f\v 	 \b(\0 \xAF\v \0A\xD4\0j!\b ,\0_A\0N@ \b A\xD4\0j"\v(\b6\b \b \v)\x007\0\f\v (X!\v (T!	A\xA4\xEEA\x006\0A\xE4\0 \b 	 \vA\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAG\r! \0,\0SA\0N\r \0(P \0(H\xF9\f\v A\xE0\0j!\v@\x7F !@ "\n(E\r\0 \n("("E\r\0 ("A~q! Aq! Ak! (\0!@D\0\0\0\0\0\0\0\0!@ E\r\0A\0!\nA\0! @@@   \nAtj+\0"\x1BeE\r\0 \x07 \x1BdE\r\0   \nA\flj(\0 \rAtj(\0\xB7\xA0!\v@   \nAr"Atj+\0"\x1BeE\r\0 \x07 \x1BdE\r\0   A\flj(\0 \rAtj(\0\xB7\xA0!\v \nAj!\n Aj" G\r\0\v E\r\v   \nAtj+\0"\x1BeE\r\0 \x07 \x1BdE\r\0   \nA\flj(\0 \rAtj(\0\xB7\xA0!\v    d\x1B! \rAj"\r G\r\0\vA\0 \xFC"A\0L\rD\0\0\0\0\0\0\0\0!@ (E\r\0 ("("E\r\0 A~q! Aq!D\0\0\0\0\0\0\0\0!A\0!\r@D\0\0\0\0\0\0\0\0!@ E\r\0A\0!\nA\0! @@@   \nAtj+\0"\x1BeE\r\0 \x07 \x1BdE\r\0   \nA\flj(\0 \rAtj(\0\xB7\xA0!\v@   \nAr"Atj+\0"\x1BeE\r\0 \x07 \x1BdE\r\0   A\flj(\0 \rAtj(\0\xB7\xA0!\v \nAj!\n Aj" G\r\0\v E\r\v   \nAtj+\0"\x1BeE\r\0 \x07 \x1BdE\r\0   \nA\flj(\0 \rAtj(\0\xB7\xA0!\v    d\x1B! \rAj"\r G\r\0\v \xFC\xB7D\0\0\0\0\0\0\xE8?\xA2!\v  \xB8e!\v \vE@ \0 A\xC8\0\xFC\n\0\0 \0A\xC8\0j!@ 	A\0N@  \b(\b6\b  \b)\x007\0\f\v   \xAF\v \0A\xD4\0j!\b ,\0_A\0N@ \b A\xD4\0j"(\b6\b \b )\x007\0\f\v (X!	 (T!A\xA4\xEEA\x006\0A\xE4\0 \b  	A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \0,\0SA\0N\r \0(P \0(H\xF9 \0\v \f   A\fj Aj   \x07\xDE \0 A\xC8\0\xFC\n\0\0 \0A\xC8\0j!	@@@@ ,\0SA\0N@ 	 \b(\b6\b 	 \b)\x007\0\f\v (L!\b (H!A\xA4\xEEA\x006\0A\xE4\0 	  \bA\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAF\r\v \0A\xD4\0j!\b ,\0_A\0N@ \b A\xD4\0j"(\b6\b \b )\x007\0\f\v (X! (T!A\xA4\xEEA\x006\0A\xE4\0 \b  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r! \0,\0SA\0N\r \0(P \0(H\xF9\f\v!\f\v \0 \v-\0:\0p \0 \v)\b7h \0 \v)\x007`@ \0,\0SA\0H@ \0A6L \0(H!	\f\v \0A:\0S\v 	A\0:\0 	A\xFF-\0\0:\0 	A\xFB(\0\x006\0\0A\xA4\xEEA\x006\0A\xEE\0 \bA\xCE\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ \f+!\x07 \0 \f("A\0G:\0p \0 \x07D\0\0\0\0\0\0\0\0 \x1B9h \f(\0"E\r \fA\x006 \f(\b \xF9\f\v! \0\xBE\v \f(\0"\0E\r \fA\x006 \f(\b \0\xF9 \0\v \0 \v-\0:\0p \0 \v)\b7h \0 \v)\x007`\f\v \0\v \0 -\0p:\0p \0 )h7h \0 )`7`\v \fA j$\0\vM\0 \0\x99"\0D\0\0\0\0\0\0@e@D\0\0\0\0\0\0\xF0?\v \0D\0\0\0\0\0\0(@f@D\0\0\0\0\0\0\0\0\vD\0\0\0\0\0\0(@ \0\xA1D\0\0\0\0\0\0\xC0?\xA2\v\xA0\x7F| \0("E@D\0\0\0\0\0\0\0\0\v \0(\0" Atj!@ A\x81H\r\0 !@ At\x92"\r Av"\r\0\vA\0!A\0!\vA\xA4\xEEA\x006\0     \xE2A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ @ \xF9\v D\0\0\0\0\0\0Y@\xA3 \0("\xB8D\0\0\0\0\0\0\xF0\xBF\xA0"\x07\xA2"\b\x9C" \x07fE\r \0(\0 AtjA\bk+\0\v! @ \xF9\v \0\v \0(\0 D\0\0\0\0\0\0\0\0 D\0\0\0\0\0\0\0\0d\x1B\xFCAtj"+\0"\x07 \b \xA1 +\b \x07\xA1\xA2\xA0\v\xE1\x7F|@@@ \0\v A\bk"+\0"	 \0+\0"\ncE\r \0 	9\0  \n9\0\v A\x80L@ \0 F\r \0A\bj" F\r \0!@ ! +\b"\n +\0"	c@  	9\b\x7F \0 \0 F\r\0@@ \n A\bk"+\0"	cE\r  	9\0 " \0G\r\0\v \0\f\v \v \n9\0\v "A\bj" G\r\0\v\f\v  Av"k!\x07 \0 At"\bj!@  L@ \0   \xEC   \x07  \bj"\xEC  Atj! !@  G@ \0 +\0"	 +\0"\n 	 \nc"\x1B9\0 \0A\bj!\0 A\bA\0 \x1Bj!  A\0A\b \x1Bj"G\r\f\v\v  F\r@ \0 +\x009\0 \0A\bj!\0 A\bj" G\r\0\v\f\v \0    \xE2   \x07  \xE2 \0    \x07  \xED\v  F\r\0@ \0 +\x009\0 \0A\bj!\0 A\bj" G\r\0\v\v\v\xE5\b\x7F|#\0A@j"$\0 \0A\x006\b \0B\x007\0@ ("@ (\0"\x07 Atj!\n Aj!\b@  \x07(\0"6\b (\0!A\0! A\0:\0  A0lj"("@ (" Atj!@@ +\0"\f \xA1\x99D\0\0\0\0\0\0(@d\r\0@ AqE\r\0 +\b\x99"\r +\x99"d\r\0A! \r b\r \f +cE\r\v \b )\b7\b \b )\x007\0A!\v Aj" G\r\0\v\v  :\0   \v 	Atj"6, \0(\b!  \x0068  A\bj64  A,j60 \0\x7F  	G@  ) 7  )7  )7\b  )\b7\0 A j\f\vA\xA4\xEEA\x006\0A\x96 A0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (,\v \0(\0"\vkAu"	6 \x07Aj"\x07 \nG\r\0\v\v A@k$\0\v! \0(\0"@ \0A\x006 \0(\b \xF9\v \0\v\xEE\b\x7F|#\0A0k"$\0 A\x006 B\x007@ ("E\r\0 (\0"\b Atj!\v@@@@ \0(\0 \b(\0"\nA0lj"("E\r\0 (" Atj!	A\0!D\0\0\0\0\0\0\0\0!@ +\0"\f \xA1\x99D\0\0\0\0\0\0(@dE@ +\b!\r|@ AqE\r\0 \r\x99" \x99"d\r\0 \r   a \f cq"\x1B! \f  \x1B\f\v \r! \f\v!A!\v Aj" 	G\r\0\v AqE\r\0  9\0  \x99 (\0 \nAtj+\0\xA29\b  \x07 Atj"6 (!  Aj6(  6$  Aj6  \x7F  G@  )\b7\b  )\x007\0 Aj\f\vA\xA4\xEEA\x006\0A\x97 A j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\v ("\x07kAu"6\v \v \bAj"\bG\r\f\v\v! ("@ A\x006 ( \xF9\v \0\v@ @ \x07 Atj!	@@ A\x81N@ !@ At\x92"\r Av"\r\0\v\v \x07 	 A\0A\0\xE5\f\v \x07 	   \xE5 \xF9\v ("\x07 ("At"j!\b@ @D\0\0\0\0\0\0\0\0!\f@ Ak"AvAjA\x07q"\nE@ \x07!\f\vA\0! \x07!@ "	Aj! \f 	+\b\xA0!\f Aj" \nG\r\0\v\v A\xEF\0K@@ \f +\b\xA0 +\xA0 +(\xA0 +8\xA0 +H\xA0 +X\xA0 +h\xA0 +x\xA0!\f A\x80j" \bG\r\0\v\v \fD\0\0\0\0\0\0\xE0?\xA2!\rD\0\0\0\0\0\0\0\0!\f \x07!@ \f +\b\xA0"\f \rf\r Aj" \bG\r\0\v\v \bAk+\0!\f\v +\0!\v \x07E\r\v A\x006 ( \x07\xF9\v A0j$\0 \v\xD2\x7F|@@@ \0\v Ak"+\0 \0+\0cE\r \0+\b!	 \0 )\b7\b \0+\0!\n \0 )\x007\0  	9\b  \n9\0\f\v A\x80L@ \0 F\r \0Aj" F\r \0!@ ! +"	 +\0c@ +!\n  )\b7\b  )\x007\0\x7F \0 \0 F\r\0@@ 	 Ak"+\0cE\r  )\b7\b  )\x007\0 " \0G\r\0\v \0\f\v \v" \n9\b  	9\0\v  "Aj"G\r\0\v\f\v  Av"k!\x07 \0 At"\bj!@  L@ \0   \xEE   \x07  \bj"\xEE  Atj! !@  F@  F\r@ \0 )\b7\b \0 )\x007\0 \0Aj!\0 Aj" G\r\0\v\f\v@ +\0 +\0c@ \0 )\b7\b \0 )\x007\0 Aj!\f\v \0 )\b7\b \0 )\x007\0 Aj!\v \0Aj!\0  G\r\0\v\f\v \0    \xE5   \x07  \xE5 \0    \x07  \xEF\v  F\r\0@ \0 )\b7\b \0 )\x007\0 \0Aj!\0 Aj" G\r\0\v\v\v\xEA\x07|\x7F ("\vE@D\0\0\0\0\0\0\0\0\v (\0"\f \vAtj!\r (\0! \0(\0!@@  \f(\0"\vA0lj"("E\r\0 (" Atj!\0A\0!D\0\0\0\0\0\0\0\0!@ +\0"\b \xA1\x99D\0\0\0\0\0\0(@dE@ +\b!|@ AqE\r\0 \x99"	 \x99"\nd\r\0   	 \na  \bdq"\x1B! \b  \x1B\f\v ! \b\v!A!\v Aj" \0G\r\0\v AqE\r\0 \x07 \x99  \vAtj+\0\xA2|D\0\0\0\0\0\0\xF0?  \xA1\x99"D\0\0\0\0\0\0@e\r\0D\0\0\0\0\0\0\0\0 D\0\0\0\0\0\0(@f\r\0D\0\0\0\0\0\0(@ \xA1D\0\0\0\0\0\0\xC0?\xA2\v\xA2\xA0!\x07\v \fAj"\f \rG\r\0\v \x07D\0\0\0\0\0\0\xE0?\xA2\vc|@  \0((\xB8"D\0\0\0\0\0\0\xF0\xBF\xA0D\0\0\0\0\0\0\xE0?\xA2\xA0"D\0\0\0\0\0\0\0\0c\r\0  f\r\0D\0\0\0\0\0\0\xF8\x7F! \x9D b\r\0 \0($ \xFCAtj*\0\xBB!\v \v\xED|\x07\x7F ("@ (\0" Atj! (\0! (\0!\x1B@ \x1B (\0"A0lj"+\b"\n +"\v\xA2\x9F!\f  Atj!|D\0\0\0\0\0\0\0\0  ((\xB8"	D\0\0\0\0\0\0\xF0\xBF\xA0D\0\0\0\0\0\0\xE0?\xA2\xA0"D\0\0\0\0\0\0\0\0c\r\0D\0\0\0\0\0\0\0\0  	f\r\0D\0\0\0\0\0\0\xF8\x7F \x9D b\r\0 ($ \xFCAtj*\0\xBB\v!\x07 +\0! \f \x07\xA2!\x07 -\0AF@   +\x99\xA2|D\0\0\0\0\0\0\xF0?  +\b\xA1\x99"	D\0\0\0\0\0\0@e\r\0D\0\0\0\0\0\0\0\0 	D\0\0\0\0\0\0(@f\r\0D\0\0\0\0\0\0(@ 	\xA1D\0\0\0\0\0\0\xC0?\xA2\v\xA2\xA0!\v \r \v\xA0!\r \b \n\xA0!\b  \xA0!  \x07\xA0! A j" G\r\0\v \b \r\xA2!\vD\0\0\0\0\0\0\0\0!\vD\0\0\0\0\0\0\0\0!\fD\0\0\0\0\0\0\0\0!\x07 ("@ (\0" Atj! (\0! (\0!\x1BD\0\0\0\0\0\0\0\0!	@ \x1B (\0"A0lj"+\b" +"\xA2\x9F!\r  Atj!|D\0\0\0\0\0\0\0\0  ((\xB8"\nD\0\0\0\0\0\0\xF0\xBF\xA0D\0\0\0\0\0\0\xE0?\xA2"\x07\xA0"\bD\0\0\0\0\0\0\0\0c\r\0D\0\0\0\0\0\0\0\0 \b \nf\r\0D\0\0\0\0\0\0\xF8\x7F \b\x9D \bb\r\0 ($ \b\xFCAtj*\0\xBB\v! +\0!D\0\0\0\0\0\0\0\0!\b \r \xA2!@ \x07D\0\0\0\0\0\0\0\0c\r\0 \x07 \nf\r\0D\0\0\0\0\0\0\xF8\x7F!\b \x07D\0\0\0\0\0\0\0\0\xA0"\n\x9D \x07b\r\0 ($ \n\xFCAtj*\0\xBB!\b\v \v \xA0!\v 	 \xA0!	  \xA0! \f \xA0!\f  \r \b\xA2\xA0! Aj" G\r\0\v  	\xA2!\x07\v \0 98 \0 \f90 \0 D\0\0\0\0\0\0\xE0?\xA29\0 \0  \v\xA3D\0\0\0\0\0\0\0\0 \vD\0\0\0\0\0\0\0\0d\x1B9 \0  \xA3D\0\0\0\0\0\0\0\0 D\0\0\0\0\0\0\0\0d\x1B9\b \0  \x9F\xA3D\0\0\0\0\0\0\0\0 D\0\0\0\0\0\0\0\0d\x1B9( \0 \f \x07\x9F"\xA3D\0\0\0\0\0\0\0\0 \x07D\0\0\0\0\0\0\0\0d"\x1B9  \0  \xA3D\0\0\0\0\0\0\0\0 \x1B9 \0D\0\0\0\0\0\0\0\0!D\0\0\0\0\0\0\0\0!\x07D\0\0\0\0\0\0\0\0!\bD\0\0\0\0\0\0\0\0!\n#\0A@j"\0$\0 \0A\x006( \0B\x007  \0A\x006 \0B\x007@ ("E@D\0\0\0\0\0\0\xF8\x7F!\f\v (\0" Atj!A\0!@\x7F@@@@ (\0 (\0A0lj"+\bD\0\0\0\0\0\0\0\0dE\r\0 +D\0\0\0\0\0\0\0\0dE\r\0 \0 +\b\xEE"9\b \0 \0(  \0($"Atj"6, \0((! \0 \0A j68 \0 \0A\bj64 \0 \0A,j60 \0\x7F  G@  9\0 A\bj\f\vA\xA4\xEEA\x006\0A\xD7 \0A0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0(,\v \0( kAu6$ \0 +\xEE"9\b \0 \0( \0("Atj"6, \0(! \0 \0Aj68 \0 \0A\bj64 \0 \0A,j60 \0\x7F  G@  9\0 A\bj\f\vA\xA4\xEEA\x006\0A\xD7 \0A0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0(,\v \0("kAu6\v  Aj"G\r\f\v\v\f\v\v! \0("@ \0A\x006 \0( \xF9\v \0( "@ \0A\x006$ \0(( \xF9\v \0\v@ \0($"AO@ \xB8!	 A|q! Aq!\x1BD\0\0\0\0\0\0\0\0!A\0! \0( !A\0!@   At"j+\0\xA0  A\br"j+\0\xA0  Ar"j+\0\xA0  Ar"j+\0\xA0!   j+\0\xA0  j+\0\xA0  j+\0\xA0  j+\0\xA0! Aj! Aj" G\r\0\v \x1B@A\0!@   At"j+\0\xA0!   j+\0\xA0! Aj! Aj" \x1BG\r\0\v\v A~q! Aq!  	\xA3!\v  	\xA3!\fA\0!A\0!@ \n  At"j+\0 \f\xA1"  j+\0 \v\xA1"\xA2\xA0  A\br"j+\0 \f\xA1"	  j+\0 \v\xA1"\r\xA2\xA0!\n \x07  \xA2\xA0 \r \r\xA2\xA0!\x07 \b  \xA2\xA0 	 	\xA2\xA0!\b Aj! Aj" G\r\0\v @ \n  At"j+\0 \f\xA1"  j+\0 \v\xA1"\xA2\xA0!\n \b  \xA2\xA0!\b \x07  \xA2\xA0!\x07\vD\0\0\0\0\0\0\xF8\x7F! \bD\0\0\0\0\0\0\0\0dE\r \x07D\0\0\0\0\0\0\0\0dE\r \n \b \x07\xA2\x9F\xA3!\f\vD\0\0\0\0\0\0\xF8\x7F! E\r\v \0A\x006 \0( \xF9\v \0( "@ \0A\x006$ \0(( \xF9\v \0A@k$\0 9@\v\xE2\x7F|#\0A\xF0\0k"\b$\0@ A\xE8\xC5\0 -\0`\x1B",\0\vA\0N@ \b (\b6 \b )\x007\b\f\v \bA\bj (\0 (\xAF\v \bAj AjA\xD0\0\xFC\n\0\0@@@@@@ E@ \0A:\0\v \0A\0:\0 \0A\xB8(\0\x006\0 \0A\xBC-\0\0:\0A\xA4\xEEA\x006\0AA\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0B\x91\x80\x80\x80\x80\x83\x80\x80\x80\x7F7 \0 6\f A\x9F-\0\0:\0 A\x97)\0\x007\0\b A\x8F)\0\x007\0\0 A\0:\0 \0A\0:\0 \0Aj! \r\f\v + "\v +"\n\xA1!	@ \r\0 \x99D\0\0\0\0\0\0\xF0?eE@ \n \b+HfE\r 	 \b+PcE\r\v \0A\0:\0 \0A\xE1\xD8\xD1\x8B6\0 \0A;\0\v \0A\x80;\0 \0Aj!\f\v +(" \b+@"\f\x9Ae@ \0A:\0\v \0A\0:\0 \0A\xFB(\0\x006\0 \0A\xFF-\0\0:\0A\xA4\xEEA\x006\0AA\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0B\x92\x80\x80\x80\x80\x83\x80\x80\x80\x7F7 \0 6\f A\xDE/\0\0;\0 A\xD6)\0\x007\0\b A\xCE)\0\x007\0\0 A\0:\0 \0A\0:\0 \0Aj! \r\f\v \vD\0\0\0\0\0\0\xD0?f +D\x9A\x99\x99\x99\x99\x99\xD9?fq! \b+P!\n@ D\0\0\0\0\0\0\0\0dE\r\0 E\r\0 \v \b+HfE\r\0 	 \nfE\r\0 \0A\0:\0 \0A\xE1\xD8\xD1\x8B6\0 \0A;\0\v \0A\0;\0 \0Aj! \r\f\v@ E\r\0 +\b \b+0fE\r\0 +\0 \b+8fE\r\0 	D\0\0\0\0\0\0\0\0fE\r\0  \ffE\r\0 \0A\0:\0 \0A\xE1\xD8\xD1\x8B6\0 \0A;\0\v \0A\0;\0 \0Aj! \r\f\v@ 	 \nfE@ +\b \b+XfE\r +\0 \b+`fE\r\v \0A:\0\v \0A\0:\0 \0A\xFB(\0\x006\0 \0A\xFF-\0\0:\0A\xA4\xEEA\x006\0A\x98 \0A\fj  	A \bA\bj&A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ \0A\0:\0 \0Aj! \r\f\v! \0,\0\vA\0N\r \0(\b \0(\0\xF9\f\v@@ \b(\f \b,\0" A\0H"\x1BA\x07F@ \b(\b \bA\bj \x1B"(\0\0A\xE4\xD2\x85\xE3s (\0A\xEC\xDE\x9D\xFBsrE\r\v \0A\fj!\f\v \0A\fj! +@D333333\xD3?cE\r\0A\xA4\xEEA\x006\0A\xCE\0 \0A\xB8 \bA\xEF\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xCE\0 A\x8F \bA\xEE\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@! ,\0\vA\0N\r\x07 (\b (\0\xF9\f\x07\v A\0:\0 Aj! E\r\f\vA\xA4\xEEA\x006\0A\xCE\0 \0A\xB8 \bA\xEF\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f\vA\xA4\xEEA\x006\0A\x98   	A\0 \bA\bj&A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ A\0:\0 Aj! \r\f\v! ,\0\vA\0N\r (\b (\0\xF9\f\v@ \0( \0,\0\v" A\0H"\x1BAG\r\0 \0(\0" \0 \x1B(\0\0A\xE1\xD8\xD1\x8BG\r\0@ A\0H@ \0A6\f\v \0A:\0\v \0!\v A\0:\0 A\xFF-\0\0:\0 A\xFB(\0\x006\0\0\v \0A\fj!@ \0,\0A\0N\r\0 \0(AG\r\0 (\0")\0\0B\xF3\xCA\xB5\x83\xE2\xAC\x98\xB6\xE1\0\x85 )\0\bB\xA0\xCA\xB5\x83\xB2\xEC\xDB\xB6\xF5\0\x85\x84 1\0B\xED\0\x85\x84P\r\vA\xA4\xEEA\x006\0A\xEE\0 A\x89\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v@ \x07E\r\0 -\0\0Aq\r\0 \0( \0,\0\v" A\0H"\x1BAG\r\0 \0(\0" \0 \x1B(\0\0A\xE1\xD8\xD1\x8BG\r\0@ A\0H@ \0A6\f\v \0A:\0\v \0!\v A\0:\0 A\xFF-\0\0:\0 A\xFB(\0\x006\0\0A\xA4\xEEA\x006\0A\xEE\0 \0A\fjA\xC0\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \b,\0A\0H@ \b( \b(\b\xF9\v \bA\xF0\0j$\0\v! \0\xCA\v \b,\0A\0H@ \b( \b(\b\xF9\v \0\v\x86\0 D\0\0\0\0\0\0\0\0c@A \x91! \0B\x9A\x80\x80\x80\x80\x84\x80\x80\x80\x7F7 \0 6\0 A\xE8/\0\0;\0 A\xE0)\0\x007\0 A\xD8)\0\x007\0\b A\xD0)\0\x007\0\0 A\0:\0\v@ E\r\0 +\0 +0cE\r\0A\x91! \0B\x93\x80\x80\x80\x80\x83\x80\x80\x80\x7F7 \0 6\0 A\xB0(\0\x006\0 A\xA9)\0\x007\0\b A\xA1)\0\x007\0\0 A\0:\0\vA\x91! \0B\x92\x80\x80\x80\x80\x83\x80\x80\x80\x7F7 \0 6\0 A\xB9/\0\0;\0 A\xB1)\0\x007\0\b A\xA9)\0\x007\0\0 A\0:\0\v\xB7\x7F|@ \0("AI\r\0 D\xFC\xA9\xF1\xD2Mb@?\xA2D\0\0\0\0\0\0\xE0?\xA0\x9C!\b \0(\0!\x07A!@ Aj \x07 Atj"\0+\0 \0A\bk+\0\xA1"D\0\0\0\0\0\0\0\0b \x99 \beq"\0 AA\x7FA\0 D\0\0\0\0\0\0\0\0c\x1B D\0\0\0\0\0\0\0\0d\x1B"F\x1B \0 \0\x1B"AJ"\r A\0 \0\x1B! Aj" G\r\0\v\v \v\xDE\x7F|@@@@ \0\v A\bk"+\0"\x07 \0+\0"\bc@  \x079\0  \0+\x009\b\v  \b9\0  +\x009\b\v A\bL@ \0 F\r  \0+\x009\0 \0A\bj" F\r !\0@ \0A\bj!@ +\0"\x07 \0+\0"\bc@ \0 \b9\b\x7F  \0 F\r\0@ \0 \0A\bk"+\0"\x07 +\0dE\r \0 \x079\0  "\0G\r\0\v \v +\x009\0\f\v  \x079\0\v !\0 A\bj" G\r\0\v\f\v \0 \0 Av"At"j"   \xE2    k"  j \xE2 !@@  F\r  +\0"\x07 \0+\0"\b \x07 \bc"\x1B9\0 A\bj! A\bA\0 \x1Bj! \0A\0A\b \x1Bj"\0 G\r\0\v  F\r@  +\x009\0 A\bj! A\bj" G\r\0\v\f\v \0 F\r@  \0+\x009\0 A\bj! \0A\bj"\0 G\r\0\v\f\v  \0+\x009\0\v\v\x9D\b\x7F|#\0Ak"$\0@ E\r\0@@@  L\r\0  L\r\0 E\r +\0!@  \0+\0"c\r \0A\bj!\0 Ak"\r\0\v\f\v@@  L@ \0 F\r ! \0!\x07@  \x07+\x009\0 A\bj! \x07A\bj"\x07 G\r\0\v\f\v  F\r ! !\x07@  \x07+\x009\0 A\bj! \x07A\bj"\x07 G\r\0\v\f\v@  G@ \0 +\0" +\0"  c"\x07\x1B9\0 \0A\bj!\0 A\bA\0 \x07\x1Bj!  A\0A\b \x07\x1Bj"G\r\f\v\v  k"E\r \0  \xFC\n\0\0\f\v@ \0 G@ A\bk" A\bk"	+\0" A\bk"\b+\0"  d"\x07\x1B9\0 	  \x07\x1B!   \b \x07\x1B"G\r\f\v\v@ A\bk" A\bk"+\x009\0  G\r\0\v\f\v@  H@  Am"\vAtj!	@ \0 F@ \0!\x07\f\v  \0kAu!\b 	+\0! \0!\x07@ \x07 \x07 \bAv"\fAtj"\nA\bj  \n+\0c"\n\x1B!\x07 \f \b \fA\x7Fsj \n\x1B"\b\r\0\v\v \x07 \0kAu!\r\f\v AF@ \0 9\0  9\0\f\v \0 Am"\rAtj!\x07@  F@ !	\f\v  kAu!\b \x07+\0! !	@ 	 \bAv"\fAtj"\nA\bj 	 \n+\0 c"\n\x1B!	 \b \fA\x7Fsj \f \n\x1B"\b\r\0\v\v 	 kAu!\v\v A\bj \x07  	\xCD (\b!\b\x7F \v \rj  \rk"  \vk"jH@ \0 \x07 \b \r \v  \xED \b!\0 	\f\v \b 	     \xED \v! \r! \b! \x07\v! \r\0\v\v Aj$\0\v\xEB\x7F@@@@@ \0\v Aj! Ak"+\0 \0+\0c@  )\b7\b  )\x007\0  \0)\b7\b  \0)\x007\0\v  \0)\b7\b  \0)\x007\0  )\b7\b  )\x007\0\v A\bL@ \0 F\r  \0)\b7\b  \0)\x007\0 \0Aj" F\r !@ "Aj"!\0@ +\0 +\0cE\r\0  )\b7\b  )\x007\0 "\0 F\r\0@ +\0 Ak"\0+\0cE@ !\0\f\v  \0)\b7\b  \0)\x007\0 \0! \0 G\r\0\v !\0\v \0 )\b7\b \0 )\x007\0 Aj" G\r\0\v\f\v \0 \0 Av"At"j"   \xE5    k"  j \xE5 !@  F@ \0 F\r@  \0)\b7\b  \0)\x007\0 Aj! \0Aj"\0 G\r\0\v\f\v@ +\0 \0+\0c@  )\b7\b  )\x007\0 Aj!\f\v  \0)\b7\b  \0)\x007\0 \0Aj!\0\v Aj! \0 G\r\0\v\f\v  \0)\b7\b  \0)\x007\0\f\v  F\r\0@  )\b7\b  )\x007\0 Aj! Aj" G\r\0\v\v\v\xB5\f\f\x7F|@ E\r\0@@@@  L\r\0  L\r\0 E\r +\0!@  \0+\0c\r \0Aj!\0 Ak"\r\0\v\f\v  J\r \0 F\r !\x07 \0!\b@ \x07 \b)\b7\b \x07 \b)\x007\0 \x07Aj!\x07 \bAj"\b G\r\0\v@  F@ \x07 k"\x07E\r \0  \x07\xFC\n\0\0\v@ +\0 +\0c@ \0 )\b7\b \0 )\x007\0 Aj!\f\v \0 )\b7\b \0 )\x007\0 Aj!\v \0Aj!\0  \x07G\r\0\v\f\v@  H@  Am"Atj!\v@ \0 F@ \0!	\f\v  \0kAu!\x07 \v+\0! \0!	@ 	 	 \x07Av"\bAtj"\nAj  \n+\0c"\n\x1B!	 \b \x07 \bA\x7Fsj \n\x1B"\x07\r\0\v\v 	 \0kAu!\f\v AF@ \0+\b! \0 )\b7\b \0+\0! \0 )\x007\0  9\b  9\0\v \0 Am"Atj!	@  F@ !\v\f\v  kAu!\x07 	+\0! !\v@ \v \x07Av"\bAtj"\nAj \v \n+\0 c"\n\x1B!\v \x07 \bA\x7Fsj \b \n\x1B"\x07\r\0\v\v \v kAu!\v  k!  k! \v!\x07@  	F\r\0 	!\x07  \vF\r\0  \x07Aj"\x07F@ 	+\0! 	+\b! \v k"\b@ 	 \x07 \b\xFC\n\0\0\v \b 	j"\x07 9\b \x07 9\0\f\v \v AjF@ \vAk"\x07+\0! \x07+\b! \v \x07 	k"\bk!\x07 \b@ \x07 	 \b\xFC\n\0\0\v 	 9\b 	 9\0\f\v 	!\n \v k"Au"\r  	kAu"\f \f \rJ\x1BA\0J@@\x7F \f \rL@ \fAt"Ak"Aq!@ \n"\x07 j!\n@ \fE\r\0 \x7F \n \x07+\b! \x07 \n)\b7\b \x07+\0! \x07 \n)\x007\0 \n 9\b \n 9\0 \x07Aj!\x07 \nAj\v!\b E\r\0@ \x07+\b! \x07 \b)\b7\b \x07+\0! \x07 \b)\x007\0 \b 9\0 \b 9\b \x07+! \x07 \b)7 \x07+! \x07 \b)7 \b 9 \b 9 \bA j!\b \x07A j"\x07 \nG\r\0\v\v \f \r \fk"\rL\r\0\v \r\f\v \rAq! \rA\xFF\xFF\xFF\xFF\0qAF!@ \f"\x07 \rk!\f@ \rE\r\0 \n \x07Atj! \n \fAtj!\x07 \x7F \x07+\b! \x07 )\b7\b \x07+\0! \x07 )\x007\0  9\b  9\0 \x07Aj!\x07 Aj \v!\b \r\0@ \x07+\b! \x07 \b)\b7\b \x07+\0! \x07 \b)\x007\0 \b 9\0 \b 9\b \x07+! \x07 \b)7 \x07+! \x07 \b)7 \b 9 \b 9 \bA j!\b \x07A j"\x07 G\r\0\v\v \f \rJ\r\0\v \f\vA\0J\r\0\v\v 	 j!\x07\v\x7F  j  jH@ \0 	 \x07    \xEF \x07!\0 \v\f\v \x07 \v     \xEF ! ! \x07! 	\v! \r\f\v\v  F\r\0 !\x07 !\b@ \x07 \b)\b7\b \x07 \b)\x007\0 \x07Aj!\x07 \bAj"\b G\r\0\v@ \0 G@ Ak" Ak"\b \x07Ak"\n \n+\0 \b+\0c"\f\x1B"\r)\b7\b  \r)\x007\0 \b  \f\x1B!  \x07 \n \f\x1B"\x07G\r\f\v\v@ Ak" \x07Ak"\x07)\b7\b  \x07)\x007\0  \x07G\r\0\v\v\v\xAB\x7F~|#\0A\xF0k"$\0 A\0:\0\x84 A\0:\0\xF8@@ -\0,AF@@ ,\0+A\0N@  A j"(\b6\x80  )\x007\xF8\f\v ($! ( !\x07A\xA4\xEEA\x006\0A\xE4\0 A\xF8j \x07 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A:\0\x84\vA\xA4\xEEA\x006\0A\x9D A\x88j A\xF8j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0\x7F@@@@@ AG@@ -\0\x84AG\r\0 ,\0\x83A\0N\r\0 (\x80 (\xF8\xF9\v  )\0"7` )\0!A\xA4\xEEA\x006\0  7X  7\b  7\0A\x99 A\xE8\0j A\bj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ A\x006T B\x007L -\0\x8C\r A\x006H B\x007@ (\x90! A\x006\xE8 Am!\n@@ A\x7FN@ \xB7!A\0!@ \x7F   \xB7\xA2 \xA3"\x1B +\x98fE\r\0  \x1B +\xA0eE\r\0  \b 	Atj"\x076\xEC (H!\b  A@k6  A\xE8j6  A\xECj6 \x7F \b 	G@ \x07 6\0 \x07Aj\f\vA\xA4\xEEA\x006\0A\xD9\0 Aj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xEC\v (@"\bkAu"	6D (\xE8\v"\x07Aj"6\xE8 \x07 \nH\r\0\v\v (\xEC"E\r (\xE8"\v Atj! A\xDCj! A\xD0j! A\xC4j! A\xB8j! A\xACj! A\xA0j!\f (\0! (\0!@@@ \v(\0!\n@@@@@@ -\0AG\r\0 ("E\r\0 (\0(!\x07A\xA4\xEEA\x006\0 \x07 \0!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \x07\r\v (\x90!\r (\xA4"A\0J@A\0! (\xAC! (\xA0! (\x94!@  At"\x07j \x07 j"	+\0   \njAt"\bj*\0\xBB\xA29\0  \x07j 	+\0 \b j*\0\xBB\xA29\0 Aj" G\r\0\v\vA\xA4\xEEA\x006\0A \f \r  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A  \r  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\x9A Aj \f \n A@k (\x90 +\xA8A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (P" (TG\rA\xA4\xEEA\x006\0A\x9B A\xCC\0j Aj\v!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AG\r! Aj\x9A\f	\vA\b\xC2!\x07A\xA4\xEEA\x006\0A\xDB\0 \x07A\xA7\v!A\xA4\xEE(\0!	A\xA4\xEEA\x006\0 	AF\r A\xC886\0A\xA4\xEEA\x006\0A\xD3\0 A\xD04A\xD4\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f\x07\v! \x07\xC3\f\v (L A0lj" ) 7  )7\b  )7\0 ((!\x07 A\x006(  \x076 (,!\x07 A\x006,  \x076 (0!\x07 A\x0060  \x076  (4!\x07 A\x0064  \x076$ (8!\x07 A\x0068  \x076( (<!\x07 A\x006<  \x076, A0j!\v   (LkA0m6P (4"@ A\x0068 (< \xF9\v (("@ A\x006, (0 \xF9\v  \vAj"\vG\r\f\x07\v\v!\f\v\0\v!\v (@"\x07E\r A\x006D (H \x07\xF9\f\v!\f\v! -\0\x84AG\r\x07 ,\0\x83A\0N\r\x07 A\xF8j\f\v (@!\b\v \bE\r\0 A\x006D (H \b\xF9\vA\xA4\xEEA\x006\0A\x9C \0  A\xE8\0j A\xCC\0j A\x80j A\x88j\'A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@  A\xCC\0j6 Aj\x8E (\xE8"@ A\x006\xEC (\xF0 \xF9\v -\0\xE0AF@ A\xA0j\xF4\v (\x94"@ A\x006\x98 (\x9C \xF9\v (\x80"@ A\x006\x84 (\x88 \xF9\v ,\0\x93A\0H@ (\x90 (\x88\xF9\v A\xF0j$\0\v!\v  A\xCC\0j6@ A@k\x8E A\xE8\0j\xF5\v ,\0\x93A\0N\r A\x88j\v"\x07(\0!\0 \x07(\b \0\xF9 \0\v! -\0\x84AG\r\0 ,\0\x83A\0N\r\0 (\x80 (\xF8\xF9\v \0\v\x91	\x7F|~#\0A\xC0k"$\0 \0A\x006  \0B\x007 \0B\x007 \0B\x007\b \0B\x007\0 \0A\x006\x88 \0B\x007\x80 \0A\0:\0\xF8 \0A:\0$ \0B\x007( \0B\x0070 \0A\0:\x008 (! (! \0 D\0\0\0\0\0\0\xE0?\xA2D\0\0\0\0\0\0\xE0?\xA0\x9C\xFC6\b \0    K\x1B"\b6\0 \0D\0\0\0\0\0\0\xF8\x7FD\0\0\0\0\0\0\xF0? D{\xAEG\xE1z\x94?\xA2D\0\0\0\0\0\0\xE0?\xA0\x9C" D\0\0\0\0\0\0\xF0?c\x1B  b\x1B\xFC"6\f\x7F@ \b\xB7" \xB8"\xA3\x9C\xFC"\x07\x7F \x07A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\v (\0!A\xA4\xEEA\x006\0A \x07At"	\0!\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r 	@ \nA\0 	\xFC\v\0\v A\xFC\xFF\xFF\xFF\x07q! Aq!\f AI!@D\0\0\0\0\0\0\0\0!@ E\r\0   \vlAtj!\rA\0!A\0!A\0!A\0! E@@  \r Atj"*\0\xBB" \xA2\xA0 *\xBB" \xA2\xA0 *\b\xBB" \xA2\xA0 *\f\xBB" \xA2\xA0! Aj! Aj" G\r\0\v ! \fE\r\v@  \r Atj*\0\xBB" \xA2\xA0! Aj! Aj" \fG\r\0\v\v \n \vAtj \xBDB\x86B\xFF\xFF\xFF\xFF\xFF\xFF\xFFoX|  \xA3\x9FD\0\0\0\0\0\0\0\0\v9\0 \vAj"\v \x07G\r\0\v 	AuA\0\v! \0 \x076  \0 6 \0 \n6A\xA4\xEEA\x006\0 M!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 \0 D\0\0\0\0\0\0\xE0?\xA0\x9C\xFC"6 \0 9@@@@  D\0\0\0\0\0\0\xD0?\xA2c@ \0A:\0$\f\v \0A\0:\0$ \0 \b   \bJ\x1B"6A\xA4\xEEA\x006\0  \xB7\xA0\xFC\xA5!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6(A\xA4\xEEA\x006\0A\xD4  \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r )\0! \0 (\b64 \0 7,A\xA4\xEEA\x006\0A\x9D    A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0A8j \xF7 \xF4 \0(\b! \0(! \0(\0!A\xA4\xEEA\x006\0A\xD0    A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0(\x80"@ \0A\x006\x84 \0(\x88 \xF9\v \0 (\x006\x80 \0 (6\x84 \0 (\b6\x88\v A\xC0j$\0\v\f\v\f\v\f\v\v! \0\xF5 \0\v\xE8\x1B\v\x7F	|#\0A@j"\x07$\0 (\0"	 ("\nAtj!\v (\xA0AkAm! \n@ (<!\f (0!\r ($! (! 	!\b@  \r \b(\0At"j+\0" \xA2  \fj+\0" \xA2\xA0\xA0!   j+\0" \xA2  j+\0" \xA2\xA0\xA0! \bAj"\b \vG\r\0\v\v \0B\x007( \0B\x007  \0B\x007 \0 6\0 \0D\0\0\0\0\0\0\0@ \xB7\xA3" \xA2"D\0\0\0\0\0\0\0\0 \xBDB\x86B\x80\x80\x80\x80\x80\x80\x80pT\x1B"9 \0  \xA2"D\0\0\0\0\0\0\0\0 \xBDB\x86B\x80\x80\x80\x80\x80\x80\x80pT\x1B"9\b@@@@@ D\0\0\0\0\0\0\0\0e D\0\0\0\0\0\0\0\0er@A\xA4\xEEA\x006\0 \x07A\x006A\xD1 \0A$j AtAr \x07AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!\f\v (H!\b@ (L"A\0L\r\0 At"E\r\0 \bA\0 \xFC\v\0\v (T!\f@ (X"A\0L\r\0 At"E\r\0 \fA\0 \xFC\v\0\v \n@ (<!\r (0! ($! (!\n@ \b 	(\0At"j  \nj+\0"  j+\0"\xA2  j+\0"  \rj+\0"\xA2\xA09\0  \fj  \xA2  \xA2\xA19\0 	Aj"	 \vG\r\0\v\v \x07A\x006 \x07B\x007@@@ @ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f	\vA\xA4\xEEA\x006\0A At"\0!	A\xA4\xEE(\0!\vA\xA4\xEEA\x006\0 \vAF\r \x07 6 \x07 	6 @ 	 \b \xFC\n\0\0\v \x07 6\v \x07A\x006$ \x07B\x007 E\r A\x80\x80\x80\x80I\rA\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\x07\f\v! \x07("\bE\r \x07A\x006 \x07( \b\xF9\f\vA\xA4\xEEA\x006\0A At"\0!\bA\xA4\xEE(\0!	A\xA4\xEEA\x006\0 	AF\r \x07 6$ \x07 \b6 @ \b \f \xFC\n\0\0\v \x07 6 \vA\xA4\xEEA\x006\0A\x9E \x07Aj  A\x84j"\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@ \x07("@ \x07A\x006  \x07($ \xF9\v \x07("@ \x07A\x006 \x07( \xF9\vD\0\0\0\0\0\0\0\0! D\0\0\0\0\0\0\0\0b\r ("\b@ (\0" \bAtj!	 (T!\v (H!\fA!\r@@ \f (\0At"\bj+\0" \xA2 \b \vj+\0" \xA2\xA0"D\0\0\0\0\0\0\0\0a@ \xBDB\0S D\0\0\0\0\0\0\0\0aqE@ D\0\0\0\0\0\0\0\0b\r \xBDB\0Y\r\vA\0!\r Aj" 	G\r\f\v  \x9F\xA0!\v Aj" 	G\r\0\v \rAqE\r\v   \xA29\xB8\f\v! \x07AjS\f\v (`!\r@ (d"A\0L\r\0 At"E\r\0 \rA\0 \xFC\v\0\v (l!@ (p"\nA\0L\r\0 \nAt"E\r\0 A\0 \xFC\v\0\v@ ("\bE@D\0\0\0\0\0\0\0\0!\f\v (\0" \bAtj!	D\0\0\0\0\0\0\xF0? \xA1! \x9A! (T!\v (H!\fD\0\0\0\0\0\0\0\0!@ \f (\0At"\bj+\0" \xA2 \b \vj+\0" \xA2\xA0"D\0\0\0\0\0\0\0\0b@ \b \rj  \x9F" \xF0"\xA29\0 \b j  \xA29\0   \xF0\xA0!\v Aj" 	G\r\0\v\v   \xA29\xB8 \x07A\x006 \x07B\x007@ @ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\b\f\vA\xA4\xEEA\x006\0A At"\0!\bA\xA4\xEE(\0!	A\xA4\xEEA\x006\0 	AF\r \x07 6 \x07 \b6 @ \b \r \xFC\n\0\0\v \x07 6\v \x07A\x006$ \x07B\x007@ \n@ \nA\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r	\f\vA\xA4\xEEA\x006\0A \nAt"\0!\bA\xA4\xEE(\0!	A\xA4\xEEA\x006\0 	AF\r \x07 \n6$ \x07 \b6 @ \b  \xFC\n\0\0\v \x07 \n6 \vA\xA4\xEEA\x006\0A\x9E \x07Aj  A\xF8\0j"\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ \x07("@ \x07A\x006  \x07($ \xF9\v \x07("E\r \x07A\x006 \x07( \xF9\f\v! \x07AjS\f\v! \x07("\b@ \x07A\x006  \x07($ \b\xF9\v \x07("\bE\r \x07A\x006 \x07( \b\xF9\f\v! \x07("\bE\r \x07A\x006 \x07( \b\xF9\f\v (\xA0"\bAkAm!\vA\0! \bA\0N@  \xA2"\x9F! \vAt"\bA\0 \bA\0J\x1B!\f (\x9C!\r (\x84! (\x90! \n(\0!\n@  \vk o j o!\b  At"	j +\xB8"D\0\0\0\0\0\0\0\0d| \n \bAtj+\0 \xA3D\0\0\0\0\0\0\0\0\v9\0 	 \rj D\0\0\0\0\0\0\0\0d|  \bAtj+\0 \xA3D\0\0\0\0\0\0\0\0\v9\0  \fG!\b Aj! \b\r\0\v\v (\x94"AkAm!\b@ (\xAC"A\0L\r\0 E\r\0 (\xA8A\0 \xFC\v\0\vA\0!\n \x07A\x006\f \x07B\x007@ A\0H@A\0!\f\v \b\xB7! \bAt"	A\0 	A\0J\x1B!\r AJ!A\0!A\0!@ (\xA8!\bD\0\0\0\0\0\0\xF0\xBF!A\0!A\x7F!A\0!\v @@  \bj-\0\0AG@ (\x90 Atj+\0\x99"   c"\f\x1B!   \f\x1B!\v \b Ar"\fj-\0\0AG@ (\x90 \fAtj+\0\x99"   c"\x1B! \f  \x1B!\v Aj! \vAj"\v \rG\r\0\v\v  \bj-\0\0AG@   (\x90 Atj+\0\x99 d\x1B!\v A\0H\r  \bjA:\0\0Ax!@@  j"\bA\0H\r\0 \b 	J\r\0 (\xA8 \bjA:\0\0\v A\bG@@ \bAj"\bA\0H\r\0 \b 	J\r\0 (\xA8 \bjA:\0\0\v Aj!\f\v\v \x07 \xB8 \xA19 \x07 (\x90 Atj+\x009 \x07 \x07( \x07(\b"\bAtj"6, \x07(\f! \x07 \x07Aj68 \x07 \x07Aj64 \x07 \x07A,j60@  \bG@  \x07)7\b  \x07)7\0 Aj!\f\vA\xA4\xEEA\x006\0A\x9F \x07A0j\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ \x07(,!\f\v! \x07("\bE\r \x07A\x006\b \x07(\f \b\xF9\f\v \x07  \x07("kAu"\n6\b Aj"AG\r\0\v\v \0("@ \0A\x006 \0(  \xF9 \x07(\b!\n \x07(!\v \0 \n6 \0 6 \0 \x07(\f6  (\xA0!@ \n\r\0 A\0L\r\0 At"\bE\r\0 (\x9CA\0 \b\xFC\v\0\vA\xA4\xEEA\x006\0A\xA0 \0A$j"\b \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xA0"	E\r\0 	Aq!\f \b(\0!\b (\x9C!A\0!A\0! 	AO@ 	A|q!\rA\0!	@ \b Atj  Atj+\0\xB68\0 \b Ar"\vAtj  \vAtj+\0\xB68\0 \b Ar"\vAtj  \vAtj+\0\xB68\0 \b Ar"\vAtj  \vAtj+\0\xB68\0 Aj! 	Aj"	 \rG\r\0\v \fE\r\v@ \b Atj  Atj+\0\xB68\0 Aj! Aj" \fG\r\0\v\v \x07A@k$\0\v!\f\v! \x07("\b@ \x07A\x006  \x07($ \b\xF9\v \x07("\bE\r\0 \x07A\x006 \x07( \b\xF9\v \0\x9A \0\v\0\v\xE8\x7F \0A\0:\0H \0A\0:\0@ \0A\0:\0< \0A\0:\x000 \0B\x007 \0B\x007 \0B\x007$ \0 9\0 \0 (\x006\b \0 (6\f \0 (\b6@  \0Aj"\x07G@ (\0! (!A\xA4\xEEA\x006\0A\xA1 \x07   A0lj A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v  \0A j"G@ (\0! (!A\xA4\xEEA\x006\0A\xFE    Atj A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0A0j! \0 (\f6,@ \0-\0<AF@  F\r ,\0\v! \0,\0;A\0H@ (\0! (!\x07A\xA4\xEEA\x006\0A\x80    A\0H"\x1B \x07  \x1BA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v A\0H@ (! (\0!A\xA4\xEEA\x006\0A\x81   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v  (\b6\b  )\x007\0\f\v@ ,\0\vA\0N@  (\b6\b  )\x007\0\f\v (! (\0!A\xA4\xEEA\x006\0A\xE4\0   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0A:\0<\v +! \0A:\0H \0 9@\v! \0\x8F \0\v\xB5\x7F \0(\xA8"@ \0A\x006\xAC \0(\xB0 \xF9\v \0(\x9C"@ \0A\x006\xA0 \0(\xA4 \xF9\v \0(\x90"@ \0A\x006\x94 \0(\x98 \xF9\v \0(\x84"@ \0A\x006\x88 \0(\x8C \xF9\v \0(x"@ \0A\x006| \0(\x80 \xF9\v \0(l"@ \0A\x006p \0(t \xF9\v \0(`"@ \0A\x006d \0(h \xF9\v \0(T"@ \0A\x006X \0(\\ \xF9\v \0(H"@ \0A\x006L \0(P \xF9\v \0(<"@ \0A\x006@ \0(D \xF9\v \0(0"@ \0A\x0064 \0(8 \xF9\v \0($"@ \0A\x006( \0(, \xF9\v \0("@ \0A\x006 \0(  \xF9\v \0(\f"@ \0A\x006 \0( \xF9\v \0(\0"@ \0A\x006 \0(\b \xF9\v\vo\x7F \0(\x80"@ \0A\x006\x84 \0(\x88 \xF9\v \0-\0\xF8AF@ \0A8j\xF4\v \0(,"@ \0A\x0060 \0(4 \xF9\v \0("@ \0A\x006 \0(  \xF9\v\v\x9E\b\x7F#\0Ak"$\0 \0B\x007\xB8 \0A\0A\xB4\xFC\v\0A\xA4\xEEA\x006\0 B\x007\bA \0  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 Am!\x7F@@@@@@@@@@@@@@ AG@A\xA4\xEEA\x006\0 B\x007\bA \0A\fj  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0 B\x007\bA \0Aj Aj" A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0 B\x007\bA \0A$j  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0 B\x007\bA \0A0j  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0 B\x007\bA \0A<j  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0 B\x007\bA \0A\xC8\0j  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0 B\x007\bA \0A\xD4\0j  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07A\xA4\xEEA\x006\0 B\x007\bA \0A\xE0\0j  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\bA\xA4\xEEA\x006\0 B\x007\bA \0A\xEC\0j  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	A\xA4\xEEA\x006\0 B\x007\bA \0A\xF8\0j  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\nA\xA4\xEEA\x006\0 B\x007\bA \0A\x84j  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0 B\x007\bA \0A\x90j  \xA0D\0\0\0\0\0\0\xF0?\xA0\xFC" A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\fA\xA4\xEEA\x006\0 B\x007\bA \0A\x9Cj  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\rA\xA4\xEEA\x006\0 A\0:\0\bA\xA2 \0A\xA8j  A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0B\x007\xB8 Aj$\0\v\f\v\f\r\v\f\f\v\f\v\v\f\n\v\f	\v\f\b\v\f\x07\v\f\v\f\v\f\v\f\v\f\v\f\v\v! \0\xF4 \0\v\xD2\x7F| \0-\0\xC0AF@ \0(\0"@ \0A\x006 \0(\b \xF9 \0A\x006\b \0B\x007\0\v \0 (\x006\0 \0 (6 \0 (\b6\b A\x006\b B\x007\0 \0(\f"@ \0A\x006 \0( \xF9 \0A\x006 \0B\x007\f\v \0 (\f6\f \0 (6 \0 (6 A\x006 B\x007\f \0("@ \0A\x006 \0(  \xF9 \0A\x006  \0B\x007\v \0 (6 \0 (6 \0 ( 6  A\x006  B\x007 \0($"@ \0A\x006( \0(, \xF9 \0A\x006, \0B\x007$\v \0 ($6$ \0 ((6( \0 (,6, A\x006, B\x007$ \0(0"@ \0A\x0064 \0(8 \xF9 \0A\x0068 \0B\x0070\v \0 (060 \0 (464 \0 (868 A\x0068 B\x0070 \0(<"@ \0A\x006@ \0(D \xF9 \0A\x006D \0B\x007<\v \0 (<6< \0 (@6@ \0 (D6D A\x006D B\x007< \0(H"@ \0A\x006L \0(P \xF9 \0A\x006P \0B\x007H\v \0 (H6H \0 (L6L \0 (P6P A\x006P B\x007H \0(T"@ \0A\x006X \0(\\ \xF9 \0A\x006\\ \0B\x007T\v \0 (T6T \0 (X6X \0 (\\6\\ A\x006\\ B\x007T \0(`"@ \0A\x006d \0(h \xF9 \0A\x006h \0B\x007`\v \0 (`6` \0 (d6d \0 (h6h A\x006h B\x007` \0(l"@ \0A\x006p \0(t \xF9 \0A\x006t \0B\x007l\v \0 (l6l \0 (p6p \0 (t6t A\x006t B\x007l \0(x"@ \0A\x006| \0(\x80 \xF9 \0A\x006\x80 \0B\x007x\v \0 (x6x \0 (|6| \0 (\x806\x80 A\x006\x80 B\x007x \0(\x84"@ \0A\x006\x88 \0(\x8C \xF9 \0A\x006\x8C \0B\x007\x84\v \0 (\x846\x84 \0 (\x886\x88 \0 (\x8C6\x8C A\x006\x8C B\x007\x84 \0(\x90"@ \0A\x006\x94 \0(\x98 \xF9 \0A\x006\x98 \0B\x007\x90\v \0 (\x906\x90 \0 (\x946\x94 \0 (\x986\x98 A\x006\x98 B\x007\x90 \0(\x9C"@ \0A\x006\xA0 \0(\xA4 \xF9 \0A\x006\xA4 \0B\x007\x9C\v \0 (\x9C6\x9C \0 (\xA06\xA0 \0 (\xA46\xA4 A\x006\xA4 B\x007\x9C \0(\xA8"@ \0A\x006\xAC \0(\xB0 \xF9 \0A\x006\xB0 \0B\x007\xA8\v \0 (\xA86\xA8 \0 (\xAC6\xAC \0 (\xB06\xB0 A\x006\xB0 B\x007\xA8 \0 +\xB89\xB8\v (\0! A\x006\0 \0 6\0 (! A\x006 \0 6 (\b! A\x006\b \0 6\b (\f! A\x006\f \0 6\f (! A\x006 \0 6 (! A\x006 \0 6 (! A\x006 \0 6 (! A\x006 \0 6 ( ! A\x006  \0 6  ($! A\x006$ \0 6$ ((! A\x006( \0 6( (,! A\x006, \0 6, (0! A\x0060 \0 60 (4! A\x0064 \0 64 (8! A\x0068 \0 68 (<! A\x006< \0 6< (@! A\x006@ \0 6@ (D! A\x006D \0 6D (H! A\x006H \0 6H (L! A\x006L \0 6L (P! A\x006P \0 6P (T! A\x006T \0 6T (X! A\x006X \0 6X (\\! A\x006\\ \0 6\\ (`! A\x006` \0 6` (d! A\x006d \0 6d (h! A\x006h \0 6h (l! A\x006l \0 6l (p! A\x006p \0 6p (t! A\x006t \0 6t (x! A\x006x \0 6x (|! A\x006| \0 6| (\x80! A\x006\x80 \0 6\x80 (\x84! A\x006\x84 \0 6\x84 (\x88! A\x006\x88 \0 6\x88 (\x8C! A\x006\x8C \0 6\x8C (\x90! A\x006\x90 \0 6\x90 (\x94! A\x006\x94 \0 6\x94 (\x98! A\x006\x98 \0 6\x98 (\x9C! A\x006\x9C \0 6\x9C (\xA0! A\x006\xA0 \0 6\xA0 (\xA4! A\x006\xA4 \0 6\xA4 (\xA8! A\x006\xA8 \0 6\xA8 (\xAC! A\x006\xAC \0 6\xAC (\xB0! A\x006\xB0 \0 6\xB0 +\xB8! \0A:\0\xC0 \0 9\xB8\v\xC1\x7F#\0A k"$\0\x7F@@ A\0L@A\b\xC2!A\xA4\xEEA\x006\0A\xDA A\xB3\v!A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\r!\0 \xC3 \0\0\v \0A\x006\b \0B\x007\0@@  H@A\x91! \0A6\b \0 6\0 A\x006\0 \0A6\f\v A\x006\b@   Atj"6\f \0(\b!\b  \x006  A\bj6  A\fj6 \0\x7F  \bG@  \x076\0 Aj\f\vA\xA4\xEEA\x006\0A\xD9\0 Aj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\f\v \0(\0"k"\bAu"6  (\b j"\x076\b  \x07j L\r\0\v    \bj"\x07Ak(\0jk\xB7 \xB8D\0\0\0\0\0\0\xE0?\xA2c\r\0   k"\b6\b  \x076\f \0(\b!  \x006  A\bj6  A\fj6 \0\x7F  G@ \x07 \b6\0 \x07Aj\f\vA\xA4\xEEA\x006\0A\xFA Aj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\f\v \0(\0kAu6\v A j$\0\v\f\v A\xD04A\xD4\0\f\0\v\v! \0(\0"@ \0A\x006 \0(\b \xF9\v \0\v\x84\x7F@@@ \0(" I@ \0(\b" O@  kAt"@ \0(\0 AtjA\0 \xFC\v\0\v \0 AtAu6\v A\x80\x80\x80\x80O\rA\xFF\xFF\xFF\xFF At"   I\x1B A\xFF\xFF\xFF\xFFO\x1B"A\x80\x80\x80\x80O\r At\x91! At!  kAt"@  jA\0 \xFC\v\0\v \0(\0! @   \xFC\n\0\0\v \0 6\b \0 AtAu6 \0 6\0 E\r \xF9\v  O\r\0 \0 6\v\vO\0\vf\0\v\xDB\x07\x7F#\0A k"$\0@@@ \0(\b O@ \0(\0! \0(" I@ \x7F E@ !A\0\f\v  A0lj!@  )7  )\b7\b  )\x007\0  G@ Aj ("  ("\x07Atj \x07\x83 A$j ($"  (("\x07Atj \x07\x9D\v A0j! A0j" G\r\0\v \0(\0! \0(\vA0l j"6  6 A\0:\0  \x006\b  Aj6  Aj6\f@@  F@ !\f\v !@A\xA4\xEEA\x006\0A\x8E  \vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (A0j"6 A0j" G\r\0\v \0(\0!\v \0  kA0m6\f\v! A\bj\x9B \0  \0(\0kA0m6 \0\v  F\x7F @  )7  )\b7\b  )\x007\0  G@ Aj ("  ("Atj \x83 A$j ($"  (("Atj \x9D\v A0j! A0j" G\r\0\v \0(! \0(\0\v! \0   A0lj" G\x7F@ A\fk(\0"@ A\bkA\x006\0 Ak(\0 \xF9\v Ak(\0"@ AkA\x006\0 Ak(\0 \xF9\v  A0k"G\r\0\v \0(\0 \vkA0m6\f\v \0\x9E A\xD6\xAA\xD5*O\rA\xD5\xAA\xD5* \0(\b"At"   I\x1B A\xAA\xD5\xAAO\x1B"A\xD6\xAA\xD5*O\r A0l\x91! \0 6\b \0A\x006 \0 6\0  6  6 A\0:\0  \x006\b  Aj6  Aj6\f@  F@ !\f\v !@A\xA4\xEEA\x006\0A\x8E  \vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (A0j"6 A0j" G\r\0\v \0(\0!\v \0  kA0m6\v A j$\0\vO\0\v! A\bj\x9B \0  \0(\0kA0m6 \0\v\xAD\x7F~|#\0A\xF0k"$\0 A\0:\0\x84 A\0:\0\xF8@@ -\0,AF@@ ,\0+A\0N@  A j"(\b6\x80  )\x007\xF8\f\v ($! ( !\x07A\xA4\xEEA\x006\0A\xE4\0 A\xF8j \x07 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A:\0\x84\vA\xA4\xEEA\x006\0A\x9D A\x88j A\xF8j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0\x7F@@@@@ AG@@ -\0\x84AG\r\0 ,\0\x83A\0N\r\0 (\x80 (\xF8\xF9\v  )\0"7` )\0!A\xA4\xEEA\x006\0  7X  7\b  7\0A\xA3 A\xE8\0j A\bj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ A\x006T B\x007L -\0\x8C\r A\x006H B\x007@ (\x90! A\x006\xE8 Am!\n@@ A\x7FN@ \xB7!A\0!@ \x7F   \xB7\xA2 \xA3"\x1B +\x98fE\r\0  \x1B +\xA0eE\r\0  \b 	Atj"\x076\xEC (H!\b  A@k6  A\xE8j6  A\xECj6 \x7F \b 	G@ \x07 6\0 \x07Aj\f\vA\xA4\xEEA\x006\0A\xD9\0 Aj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xEC\v (@"\bkAu"	6D (\xE8\v"\x07Aj"6\xE8 \x07 \nH\r\0\v\v (\xEC"E\r (\xE8"\v Atj! A\xDCj! A\xD0j! A\xC4j! A\xB8j! A\xACj! A\xA0j!\f (\0! (\0!@@@ \v(\0!\n@@@@@@ -\0AG\r\0 ("E\r\0 (\0(!\x07A\xA4\xEEA\x006\0 \x07 \0!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \x07\r\v (\x90!\r (\xA4"A\0J@A\0! (\xAC! (\xA0! (\x94!@  At"\x07j \x07 j"	+\0   \nj"\bAtj*\0\xBB\xA29\0  \x07j  \bAtj+\0 	+\0\xA29\0 Aj" G\r\0\v\vA\xA4\xEEA\x006\0A \f \r  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A  \r  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\x9A Aj \f \n A@k (\x90 +\xA8A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (P" (TG\rA\xA4\xEEA\x006\0A\x9B A\xCC\0j Aj\v!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AG\r! Aj\x9A\f	\vA\b\xC2!\x07A\xA4\xEEA\x006\0A\xDB\0 \x07A\xA7\v!A\xA4\xEE(\0!	A\xA4\xEEA\x006\0 	AF\r A\xC886\0A\xA4\xEEA\x006\0A\xD3\0 A\xD04A\xD4\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f\x07\v! \x07\xC3\f\v (L A0lj" ) 7  )7\b  )7\0 ((!\x07 A\x006(  \x076 (,!\x07 A\x006,  \x076 (0!\x07 A\x0060  \x076  (4!\x07 A\x0064  \x076$ (8!\x07 A\x0068  \x076( (<!\x07 A\x006<  \x076, A0j!\v   (LkA0m6P (4"@ A\x0068 (< \xF9\v (("@ A\x006, (0 \xF9\v  \vAj"\vG\r\f\x07\v\v!\f\v\0\v!\v (@"\x07E\r A\x006D (H \x07\xF9\f\v!\f\v! -\0\x84AG\r\x07 ,\0\x83A\0N\r\x07 A\xF8j\f\v (@!\b\v \bE\r\0 A\x006D (H \b\xF9\vA\xA4\xEEA\x006\0A\x9C \0  A\xE8\0j A\xCC\0j A\x80j A\x88j\'A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@  A\xCC\0j6 Aj\x8E (\xE8"@ A\x006\xEC (\xF0 \xF9\v -\0\xE0AF@ A\xA0j\xF4\v (\x94"@ A\x006\x98 (\x9C \xF9\v (\x80"@ A\x006\x84 (\x88 \xF9\v ,\0\x93A\0H@ (\x90 (\x88\xF9\v A\xF0j$\0\v!\v  A\xCC\0j6@ A@k\x8E A\xE8\0j\xF5\v ,\0\x93A\0N\r A\x88j\v"\x07(\0!\0 \x07(\b \0\xF9 \0\v! -\0\x84AG\r\0 ,\0\x83A\0N\r\0 (\x80 (\xF8\xF9\v \0\v\x8C	\x7F|~#\0A\xC0k"$\0 \0A\x006  \0B\x007 \0B\x007 \0B\x007\b \0B\x007\0 \0A\x006\x88 \0B\x007\x80 \0A\0:\0\xF8 \0A:\0$ \0B\x007( \0B\x0070 \0A\0:\x008 (! (! \0 D\0\0\0\0\0\0\xE0?\xA2D\0\0\0\0\0\0\xE0?\xA0\x9C\xFC6\b \0    K\x1B"\b6\0 \0D\0\0\0\0\0\0\xF8\x7FD\0\0\0\0\0\0\xF0? D{\xAEG\xE1z\x94?\xA2D\0\0\0\0\0\0\xE0?\xA0\x9C" D\0\0\0\0\0\0\xF0?c\x1B  b\x1B\xFC"6\f\x7F@ \b\xB7" \xB8"\xA3\x9C\xFC"\x07\x7F \x07A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\v (\0!A\xA4\xEEA\x006\0A \x07At"	\0!\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r 	@ \nA\0 	\xFC\v\0\v A\xFC\xFF\xFF\xFF\x07q! Aq!\f AI!@D\0\0\0\0\0\0\0\0!@ E\r\0   \vlAtj!\rA\0!A\0!A\0!A\0! E@@  \r Atj"+\0" \xA2\xA0 +\b" \xA2\xA0 +" \xA2\xA0 +" \xA2\xA0! Aj! Aj" G\r\0\v ! \fE\r\v@  \r Atj+\0" \xA2\xA0! Aj! Aj" \fG\r\0\v\v \n \vAtj \xBDB\x86B\xFF\xFF\xFF\xFF\xFF\xFF\xFFoX|  \xA3\x9FD\0\0\0\0\0\0\0\0\v9\0 \vAj"\v \x07G\r\0\v 	AuA\0\v! \0 \x076  \0 6 \0 \n6A\xA4\xEEA\x006\0 M!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 \0 D\0\0\0\0\0\0\xE0?\xA0\x9C\xFC"6 \0 9@@@@  D\0\0\0\0\0\0\xD0?\xA2c@ \0A:\0$\f\v \0A\0:\0$ \0 \b   \bJ\x1B"6A\xA4\xEEA\x006\0  \xB7\xA0\xFC\xA5!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6(A\xA4\xEEA\x006\0A\xD4  \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r )\0! \0 (\b64 \0 7,A\xA4\xEEA\x006\0A\x9D    A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0A8j \xF7 \xF4 \0(\b! \0(! \0(\0!A\xA4\xEEA\x006\0A\xD0    A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0(\x80"@ \0A\x006\x84 \0(\x88 \xF9\v \0 (\x006\x80 \0 (6\x84 \0 (\b6\x88\v A\xC0j$\0\v\f\v\f\v\f\v\v! \0\xF5 \0\v\xAD\x7F~|#\0A\xF0k"$\0 A\0:\0\x84 A\0:\0\xF8@@ -\0,AF@@ ,\0+A\0N@  A j"(\b6\x80  )\x007\xF8\f\v ($! ( !\x07A\xA4\xEEA\x006\0A\xE4\0 A\xF8j \x07 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A:\0\x84\vA\xA4\xEEA\x006\0A\x9D A\x88j A\xF8j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0\x7F@@@@@ AG@@ -\0\x84AG\r\0 ,\0\x83A\0N\r\0 (\x80 (\xF8\xF9\v  )\0"7` )\0!A\xA4\xEEA\x006\0  7X  7\b  7\0A\xA4 A\xE8\0j A\bj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ A\x006T B\x007L -\0\x8C\r A\x006H B\x007@ (\x90! A\x006\xE8 Am!\n@@ A\x7FN@ \xB7!A\0!@ \x7F   \xB7\xA2 \xA3"\x1B +\x98fE\r\0  \x1B +\xA0eE\r\0  \b 	Atj"\x076\xEC (H!\b  A@k6  A\xE8j6  A\xECj6 \x7F \b 	G@ \x07 6\0 \x07Aj\f\vA\xA4\xEEA\x006\0A\xD9\0 Aj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xEC\v (@"\bkAu"	6D (\xE8\v"\x07Aj"6\xE8 \x07 \nH\r\0\v\v (\xEC"E\r (\xE8"\v Atj! A\xDCj! A\xD0j! A\xC4j! A\xB8j! A\xACj! A\xA0j!\f (\0! (\0!@@@ \v(\0!\n@@@@@@ -\0AG\r\0 ("E\r\0 (\0(!\x07A\xA4\xEEA\x006\0 \x07 \0!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \x07\r\v (\x90!\r (\xA4"A\0J@A\0! (\xAC! (\xA0! (\x94!@  At"\x07j   \nj"	Atj+\0 \x07 j"\b+\0\xA29\0  \x07j \b+\0  	Atj*\0\xBB\xA29\0 Aj" G\r\0\v\vA\xA4\xEEA\x006\0A \f \r  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A  \r  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\x9A Aj \f \n A@k (\x90 +\xA8A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (P" (TG\rA\xA4\xEEA\x006\0A\x9B A\xCC\0j Aj\v!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AG\r! Aj\x9A\f	\vA\b\xC2!\x07A\xA4\xEEA\x006\0A\xDB\0 \x07A\xA7\v!A\xA4\xEE(\0!	A\xA4\xEEA\x006\0 	AF\r A\xC886\0A\xA4\xEEA\x006\0A\xD3\0 A\xD04A\xD4\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f\x07\v! \x07\xC3\f\v (L A0lj" ) 7  )7\b  )7\0 ((!\x07 A\x006(  \x076 (,!\x07 A\x006,  \x076 (0!\x07 A\x0060  \x076  (4!\x07 A\x0064  \x076$ (8!\x07 A\x0068  \x076( (<!\x07 A\x006<  \x076, A0j!\v   (LkA0m6P (4"@ A\x0068 (< \xF9\v (("@ A\x006, (0 \xF9\v  \vAj"\vG\r\f\x07\v\v!\f\v\0\v!\v (@"\x07E\r A\x006D (H \x07\xF9\f\v!\f\v! -\0\x84AG\r\x07 ,\0\x83A\0N\r\x07 A\xF8j\f\v (@!\b\v \bE\r\0 A\x006D (H \b\xF9\vA\xA4\xEEA\x006\0A\x9C \0  A\xE8\0j A\xCC\0j A\x80j A\x88j\'A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@  A\xCC\0j6 Aj\x8E (\xE8"@ A\x006\xEC (\xF0 \xF9\v -\0\xE0AF@ A\xA0j\xF4\v (\x94"@ A\x006\x98 (\x9C \xF9\v (\x80"@ A\x006\x84 (\x88 \xF9\v ,\0\x93A\0H@ (\x90 (\x88\xF9\v A\xF0j$\0\v!\v  A\xCC\0j6@ A@k\x8E A\xE8\0j\xF5\v ,\0\x93A\0N\r A\x88j\v"\x07(\0!\0 \x07(\b \0\xF9 \0\v! -\0\x84AG\r\0 ,\0\x83A\0N\r\0 (\x80 (\xF8\xF9\v \0\v\xA9\x7F~|#\0A\xF0k"$\0 A\0:\0\x84 A\0:\0\xF8@@ -\0,AF@@ ,\0+A\0N@  A j"(\b6\x80  )\x007\xF8\f\v ($! ( !\x07A\xA4\xEEA\x006\0A\xE4\0 A\xF8j \x07 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A:\0\x84\vA\xA4\xEEA\x006\0A\x9D A\x88j A\xF8j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0\x7F@@@@@ AG@@ -\0\x84AG\r\0 ,\0\x83A\0N\r\0 (\x80 (\xF8\xF9\v  )\0"7` )\0!A\xA4\xEEA\x006\0  7X  7\b  7\0A\xA5 A\xE8\0j A\bj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ A\x006T B\x007L -\0\x8C\r A\x006H B\x007@ (\x90! A\x006\xE8 Am!\n@@ A\x7FN@ \xB7!A\0!@ \x7F   \xB7\xA2 \xA3"\x1B +\x98fE\r\0  \x1B +\xA0eE\r\0  \b 	Atj"\x076\xEC (H!\b  A@k6  A\xE8j6  A\xECj6 \x7F \b 	G@ \x07 6\0 \x07Aj\f\vA\xA4\xEEA\x006\0A\xD9\0 Aj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xEC\v (@"\bkAu"	6D (\xE8\v"\x07Aj"6\xE8 \x07 \nH\r\0\v\v (\xEC"E\r (\xE8"\v Atj! A\xDCj! A\xD0j! A\xC4j! A\xB8j! A\xACj! A\xA0j!\f (\0! (\0!@@@ \v(\0!\n@@@@@@ -\0AG\r\0 ("E\r\0 (\0(!\x07A\xA4\xEEA\x006\0 \x07 \0!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \x07\r\v (\x90!\r (\xA4"A\0J@A\0! (\xAC! (\xA0! (\x94!@  At"\x07j   \njAt"	j+\0 \x07 j"\b+\0\xA29\0  \x07j 	 j+\0 \b+\0\xA29\0 Aj" G\r\0\v\vA\xA4\xEEA\x006\0A \f \r  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A  \r  A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\x9A Aj \f \n A@k (\x90 +\xA8A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (P" (TG\rA\xA4\xEEA\x006\0A\x9B A\xCC\0j Aj\v!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AG\r! Aj\x9A\f	\vA\b\xC2!\x07A\xA4\xEEA\x006\0A\xDB\0 \x07A\xA7\v!A\xA4\xEE(\0!	A\xA4\xEEA\x006\0 	AF\r A\xC886\0A\xA4\xEEA\x006\0A\xD3\0 A\xD04A\xD4\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f\x07\v! \x07\xC3\f\v (L A0lj" ) 7  )7\b  )7\0 ((!\x07 A\x006(  \x076 (,!\x07 A\x006,  \x076 (0!\x07 A\x0060  \x076  (4!\x07 A\x0064  \x076$ (8!\x07 A\x0068  \x076( (<!\x07 A\x006<  \x076, A0j!\v   (LkA0m6P (4"@ A\x0068 (< \xF9\v (("@ A\x006, (0 \xF9\v  \vAj"\vG\r\f\x07\v\v!\f\v\0\v!\v (@"\x07E\r A\x006D (H \x07\xF9\f\v!\f\v! -\0\x84AG\r\x07 ,\0\x83A\0N\r\x07 A\xF8j\f\v (@!\b\v \bE\r\0 A\x006D (H \b\xF9\vA\xA4\xEEA\x006\0A\x9C \0  A\xE8\0j A\xCC\0j A\x80j A\x88j\'A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@  A\xCC\0j6 Aj\x8E (\xE8"@ A\x006\xEC (\xF0 \xF9\v -\0\xE0AF@ A\xA0j\xF4\v (\x94"@ A\x006\x98 (\x9C \xF9\v (\x80"@ A\x006\x84 (\x88 \xF9\v ,\0\x93A\0H@ (\x90 (\x88\xF9\v A\xF0j$\0\v!\v  A\xCC\0j6@ A@k\x8E A\xE8\0j\xF5\v ,\0\x93A\0N\r A\x88j\v"\x07(\0!\0 \x07(\b \0\xF9 \0\v! -\0\x84AG\r\0 ,\0\x83A\0N\r\0 (\x80 (\xF8\xF9\v \0\v\xFF\x7F|~#\0A\x80k"$\0  )\0"\x1B7\xE0  )\0"7\xD8  \x1B7\b  7\0 A\xE8j A\bj  \xF1 A\x006\xD4 B\x007\xCC A\x006\xC8 B\x007\xC0@@@@@ -\0\x8C\r\0 A\x006 B\x007 (\x90!\x07 A\x006\xFC \x07Am!\v@@@@@@ \x07A~L@ A\x006\xBC B\x007\xB4\f\v \x07\xB7!A\0!\x07@ \x7F \x07  \x07\xB7\xA2 \xA3" +fE\r\0 \x07  +eE\r\0  \n 	Atj"\b6\xB4 (!\n  Aj6h  A\xFCj6d  A\xB4j6` \x7F 	 \nG@ \b \x076\0 \bAj\f\vA\xA4\xEEA\x006\0A\xD9\0 A\xE0\0j\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r (\xB4\v ("\nkAu"	6 (\xFC\v"\bAj"\x076\xFC \b \vH\r\0\v (\x90!\x07A\0!	 A\x006\xBC B\x007\xB4 A\x006\xF8 \x07Am!\v \x07A\x7FH\r\0 \x07\xB7!A\0!\nA\0!\x07@ \x7F \x07  \x07\xB7\xA2 \xA3" +pfE\r\0 \x07  +xeE\r\0  	 \nAtj"\b6\xFC (\xBC!	  A\xB4j6h  A\xF8j6d  A\xFCj6` \x7F 	 \nG@ \b \x076\0 \bAj\f\vA\xA4\xEEA\x006\0A\xD9\0 A\xE0\0j\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\n (\xFC\v (\xB4"	kAu"\n6\xB8 (\xF8\v"\bAj"\x076\xF8 \b \vH\r\0\v\v (\xEC"\x07E\r (\xE8"\f \x07Atj! A\xDCj! A\xD0j! A\xC4j! A\xB8j! A\xACj! A\xA0j!\r (\0! (\0!@ \f(\0!\n@@@@@ -\0AG\r\0 ("\x07E\r\0 \x07(\0(!\bA\xA4\xEEA\x006\0 \b \x07\0!\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\x07 \bE\r\0A\b\xC2!\bA\xA4\xEEA\x006\0A\xDB\0 \bA\xA7\v!\x07A\xA4\xEE(\0!\vA\xA4\xEEA\x006\0 \vAG\r!\x07 \b\xC3\f\b\v (\x90! (\xA4"A\0J@A\0!\x07 (\xAC! (\xA0! (\x94!@  \x07At"\bj \b j"\v+\0  \x07 \njAt"	j*\0\xBB\xA29\0  \bj \v+\0 	 j*\0\xBB\xA29\0 \x07Aj"\x07 G\r\0\v\vA\xA4\xEEA\x006\0A \r   A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\rA\xA4\xEEA\x006\0A    A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r + !A\xA4\xEEA\x006\0A\x9A A\xE0\0j \r \n Aj (\x90 A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r@ (\xD0"\x07 (\xD4F@A\xA4\xEEA\x006\0A\x9B A\xCCj A\xE0\0j\v!\x07A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAG\r!\x07 A\xE0\0j\x9A\f	\v (\xCC \x07A0lj"\x07 )p7 \x07 )h7\b \x07 )`7\0 (x!\b A\x006x \x07 \b6 (|!\b A\x006| \x07 \b6 (\x80!\b A\x006\x80 \x07 \b6  (\x84!\b A\x006\x84 \x07 \b6$ (\x88!\b A\x006\x88 \x07 \b6( (\x8C!\b A\x006\x8C \x07 \b6, \x07A0j!\x07\v  \x07 (\xCCkA0m6\xD0 (\x84"\x07@ A\x006\x88 (\x8C \x07\xF9\v (x"\x07@ A\x006| (\x80 \x07\xF9\v -\0AG\r ("\x07E\r \x07(\0(!\bA\xA4\xEEA\x006\0 \b \x07\0!\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r \bE\rA\b\xC2!\bA\xA4\xEEA\x006\0A\xDB\0 \bA\xA7\v!\x07A\xA4\xEE(\0!\vA\xA4\xEEA\x006\0 \vAF\r\v \x07A\xC886\0A\xA4\xEEA\x006\0A\xD3\0 \x07A\xD04A\xD4\0A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\0\v!\x07\f\v!\x07 \b\xC3\f\v +\x80!A\xA4\xEEA\x006\0A\x9A A\xE0\0j \r \n A\xB4j (\x90 A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AG@@ (\xC4"\x07 (\xC8F@A\xA4\xEEA\x006\0A\x9B A\xC0j A\xE0\0j\v!\x07A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAG\r!\x07 A\xE0\0j\x9A\f\v (\xC0 \x07A0lj"\x07 )p7 \x07 )h7\b \x07 )`7\0 (x!\b A\x006x \x07 \b6 (|!\b A\x006| \x07 \b6 (\x80!\b A\x006\x80 \x07 \b6  (\x84!\b A\x006\x84 \x07 \b6$ (\x88!\b A\x006\x88 \x07 \b6( (\x8C!\b A\x006\x8C \x07 \b6, \x07A0j!\x07\v  \x07 (\xC0kA0m6\xC4 (\x84"\x07@ A\x006\x88 (\x8C \x07\xF9\v (x"\x07@ A\x006| (\x80 \x07\xF9\v \fAj"\f F\r\f\v\v!\x07\f\v!\x07\f\x07\v!\x07\v (\xB4"\bE\r A\x006\xB8\f\v (\xB4!	\v 	@ A\x006\xB8 (\xBC 	\xF9\v ("\x07E\r\0 A\x006 ( \x07\xF9\vA\xA4\xEEA\x006\0A\x9C A\xE0\0j  A\xE8j A\xCCj A\x80j"\b \'A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0@ \x07AG@A\xA4\xEEA\x006\0A\x9C Aj  A\xE8j A\xC0j \b A\xE0\0j\'A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r \0 (p6 \0 )h7\b \0 )`7\0 (t!\x07 A\x006t \0 \x076 (x!\x07 A\x006x \0 \x076 (|!\x07 A\x006| \0 \x076 (\x80!\x07 A\x006\x80 \0 \x076  (\x84!\x07 A\x006\x84 \0 \x076$ (\x88!\x07 A\x006\x88 \0 \x076( (\x8C!\x07 \0A\0:\0< \0A\0:\x000 \0 \x076, -\0\x9CAF@ \0A0j"\x07 (\x986\b \x07 )\x907\0 B\x007\x90 A\x006\x98 \0A:\0<\v \0 )\xA87H \0 )\xA07@ \0 )7P \0 )7X \0 ( 6` ($!\x07 A\x006$ \0 \x076d ((!\x07 A\x006( \0 \x076h (,!\x07 A\x006, \0 \x076l (0!\x07 A\x0060 \0 \x076p (4!\x07 A\x0064 \0 \x076t (8!\x07 A\x0068 \0 \x076x (<!\x07 \0A\0:\0\x8C \0A\0:\0\x80 \0 \x076| A$j!\x07 -\0LAF@ \0A\x80j"\b (H6\b \b )@7\0 B\x007@ A\x006H \0A:\0\x8C\v \0 )X7\x98 \0 )P7\x90  \x076\xB4 A\xB4j\x8E@ -\0\x9CAG\r\0 ,\0\x9BA\0N\r\0 (\x98 (\x90\xF9\v A\xF4\0j!\x07 (\x80"\b@ A\x006\x84 (\x88 \b\xF9\v  \x076 Aj\x8E  A\xC0j6` A\xE0\0j\x8E  A\xCCj6` A\xE0\0j\x8E (\xE8"\x07@ A\x006\xEC (\xF0 \x07\xF9\v -\0\xE0AF@ A\xA0j\xF4\v (\x94"\x07@ A\x006\x98 (\x9C \x07\xF9\v (\x80"\x07@ A\x006\x84 (\x88 \x07\xF9\v A\x80j$\0\v!\x07\f\v!\x07 A\xE0\0j\x8F\f\v!\x07 (\xB4"\bE\r A\x006\xB8\v (\xBC \b\xF9\v ("\bE\r\0 A\x006 ( \b\xF9\v  A\xC0j6 Aj\x8E  A\xCCj6 Aj\x8E A\xE8j\xF5 \x07\0\v\x81\x1B\x7F|~#\0A\x80k"$\0  )\0"\x1B7\xE0  )\0"7\xD8  \x1B7\b  7\0 A\xE8j A\bj  \xFC A\x006\xD4 B\x007\xCC A\x006\xC8 B\x007\xC0@@@@@ -\0\x8C\r\0 A\x006 B\x007 (\x90!\x07 A\x006\xFC \x07Am!\v@@@@@@ \x07A~L@ A\x006\xBC B\x007\xB4\f\v \x07\xB7!A\0!\x07@ \x7F \x07  \x07\xB7\xA2 \xA3" +fE\r\0 \x07  +eE\r\0  \n 	Atj"\b6\xB4 (!\n  Aj6h  A\xFCj6d  A\xB4j6` \x7F 	 \nG@ \b \x076\0 \bAj\f\vA\xA4\xEEA\x006\0A\xD9\0 A\xE0\0j\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r (\xB4\v ("\nkAu"	6 (\xFC\v"\bAj"\x076\xFC \b \vH\r\0\v (\x90!\x07A\0!	 A\x006\xBC B\x007\xB4 A\x006\xF8 \x07Am!\v \x07A\x7FH\r\0 \x07\xB7!A\0!\nA\0!\x07@ \x7F \x07  \x07\xB7\xA2 \xA3" +pfE\r\0 \x07  +xeE\r\0  	 \nAtj"\b6\xFC (\xBC!	  A\xB4j6h  A\xF8j6d  A\xFCj6` \x7F 	 \nG@ \b \x076\0 \bAj\f\vA\xA4\xEEA\x006\0A\xD9\0 A\xE0\0j\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\n (\xFC\v (\xB4"	kAu"\n6\xB8 (\xF8\v"\bAj"\x076\xF8 \b \vH\r\0\v\v (\xEC"\x07E\r (\xE8"\f \x07Atj! A\xDCj! A\xD0j! A\xC4j! A\xB8j! A\xACj! A\xA0j!\r (\0! (\0!@ \f(\0!\n@@@@@ -\0AG\r\0 ("\x07E\r\0 \x07(\0(!\bA\xA4\xEEA\x006\0 \b \x07\0!\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\x07 \bE\r\0A\b\xC2!\bA\xA4\xEEA\x006\0A\xDB\0 \bA\xA7\v!\x07A\xA4\xEE(\0!\vA\xA4\xEEA\x006\0 \vAG\r!\x07 \b\xC3\f\b\v (\x90! (\xA4"A\0J@A\0!\x07 (\xAC! (\xA0! (\x94!@  \x07At"\bj \b j"\v+\0  \x07 \nj"	Atj*\0\xBB\xA29\0  \bj  	Atj+\0 \v+\0\xA29\0 \x07Aj"\x07 G\r\0\v\vA\xA4\xEEA\x006\0A \r   A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\rA\xA4\xEEA\x006\0A    A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r + !A\xA4\xEEA\x006\0A\x9A A\xE0\0j \r \n Aj (\x90 A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r@ (\xD0"\x07 (\xD4F@A\xA4\xEEA\x006\0A\x9B A\xCCj A\xE0\0j\v!\x07A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAG\r!\x07 A\xE0\0j\x9A\f	\v (\xCC \x07A0lj"\x07 )p7 \x07 )h7\b \x07 )`7\0 (x!\b A\x006x \x07 \b6 (|!\b A\x006| \x07 \b6 (\x80!\b A\x006\x80 \x07 \b6  (\x84!\b A\x006\x84 \x07 \b6$ (\x88!\b A\x006\x88 \x07 \b6( (\x8C!\b A\x006\x8C \x07 \b6, \x07A0j!\x07\v  \x07 (\xCCkA0m6\xD0 (\x84"\x07@ A\x006\x88 (\x8C \x07\xF9\v (x"\x07@ A\x006| (\x80 \x07\xF9\v -\0AG\r ("\x07E\r \x07(\0(!\bA\xA4\xEEA\x006\0 \b \x07\0!\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r \bE\rA\b\xC2!\bA\xA4\xEEA\x006\0A\xDB\0 \bA\xA7\v!\x07A\xA4\xEE(\0!\vA\xA4\xEEA\x006\0 \vAF\r\v \x07A\xC886\0A\xA4\xEEA\x006\0A\xD3\0 \x07A\xD04A\xD4\0A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\0\v!\x07\f\v!\x07 \b\xC3\f\v +\x80!A\xA4\xEEA\x006\0A\x9A A\xE0\0j \r \n A\xB4j (\x90 A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AG@@ (\xC4"\x07 (\xC8F@A\xA4\xEEA\x006\0A\x9B A\xC0j A\xE0\0j\v!\x07A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAG\r!\x07 A\xE0\0j\x9A\f\v (\xC0 \x07A0lj"\x07 )p7 \x07 )h7\b \x07 )`7\0 (x!\b A\x006x \x07 \b6 (|!\b A\x006| \x07 \b6 (\x80!\b A\x006\x80 \x07 \b6  (\x84!\b A\x006\x84 \x07 \b6$ (\x88!\b A\x006\x88 \x07 \b6( (\x8C!\b A\x006\x8C \x07 \b6, \x07A0j!\x07\v  \x07 (\xC0kA0m6\xC4 (\x84"\x07@ A\x006\x88 (\x8C \x07\xF9\v (x"\x07@ A\x006| (\x80 \x07\xF9\v \fAj"\f F\r\f\v\v!\x07\f\v!\x07\f\x07\v!\x07\v (\xB4"\bE\r A\x006\xB8\f\v (\xB4!	\v 	@ A\x006\xB8 (\xBC 	\xF9\v ("\x07E\r\0 A\x006 ( \x07\xF9\vA\xA4\xEEA\x006\0A\x9C A\xE0\0j  A\xE8j A\xCCj A\x80j"\b \'A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0@ \x07AG@A\xA4\xEEA\x006\0A\x9C Aj  A\xE8j A\xC0j \b A\xE0\0j\'A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r \0 (p6 \0 )h7\b \0 )`7\0 (t!\x07 A\x006t \0 \x076 (x!\x07 A\x006x \0 \x076 (|!\x07 A\x006| \0 \x076 (\x80!\x07 A\x006\x80 \0 \x076  (\x84!\x07 A\x006\x84 \0 \x076$ (\x88!\x07 A\x006\x88 \0 \x076( (\x8C!\x07 \0A\0:\0< \0A\0:\x000 \0 \x076, -\0\x9CAF@ \0A0j"\x07 (\x986\b \x07 )\x907\0 B\x007\x90 A\x006\x98 \0A:\0<\v \0 )\xA87H \0 )\xA07@ \0 )7P \0 )7X \0 ( 6` ($!\x07 A\x006$ \0 \x076d ((!\x07 A\x006( \0 \x076h (,!\x07 A\x006, \0 \x076l (0!\x07 A\x0060 \0 \x076p (4!\x07 A\x0064 \0 \x076t (8!\x07 A\x0068 \0 \x076x (<!\x07 \0A\0:\0\x8C \0A\0:\0\x80 \0 \x076| A$j!\x07 -\0LAF@ \0A\x80j"\b (H6\b \b )@7\0 B\x007@ A\x006H \0A:\0\x8C\v \0 )X7\x98 \0 )P7\x90  \x076\xB4 A\xB4j\x8E@ -\0\x9CAG\r\0 ,\0\x9BA\0N\r\0 (\x98 (\x90\xF9\v A\xF4\0j!\x07 (\x80"\b@ A\x006\x84 (\x88 \b\xF9\v  \x076 Aj\x8E  A\xC0j6` A\xE0\0j\x8E  A\xCCj6` A\xE0\0j\x8E (\xE8"\x07@ A\x006\xEC (\xF0 \x07\xF9\v -\0\xE0AF@ A\xA0j\xF4\v (\x94"\x07@ A\x006\x98 (\x9C \x07\xF9\v (\x80"\x07@ A\x006\x84 (\x88 \x07\xF9\v A\x80j$\0\v!\x07\f\v!\x07 A\xE0\0j\x8F\f\v!\x07 (\xB4"\bE\r A\x006\xB8\v (\xBC \b\xF9\v ("\bE\r\0 A\x006 ( \b\xF9\v  A\xC0j6 Aj\x8E  A\xCCj6 Aj\x8E A\xE8j\xF5 \x07\0\v\x81\x1B\x7F|~#\0A\x80k"$\0  )\0"\x1B7\xE0  )\0"7\xD8  \x1B7\b  7\0 A\xE8j A\bj  \xF1 A\x006\xD4 B\x007\xCC A\x006\xC8 B\x007\xC0@@@@@ -\0\x8C\r\0 A\x006 B\x007 (\x90!\x07 A\x006\xFC \x07Am!\v@@@@@@ \x07A~L@ A\x006\xBC B\x007\xB4\f\v \x07\xB7!A\0!\x07@ \x7F \x07  \x07\xB7\xA2 \xA3" +fE\r\0 \x07  +eE\r\0  \n 	Atj"\b6\xB4 (!\n  Aj6h  A\xFCj6d  A\xB4j6` \x7F 	 \nG@ \b \x076\0 \bAj\f\vA\xA4\xEEA\x006\0A\xD9\0 A\xE0\0j\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r (\xB4\v ("\nkAu"	6 (\xFC\v"\bAj"\x076\xFC \b \vH\r\0\v (\x90!\x07A\0!	 A\x006\xBC B\x007\xB4 A\x006\xF8 \x07Am!\v \x07A\x7FH\r\0 \x07\xB7!A\0!\nA\0!\x07@ \x7F \x07  \x07\xB7\xA2 \xA3" +pfE\r\0 \x07  +xeE\r\0  	 \nAtj"\b6\xFC (\xBC!	  A\xB4j6h  A\xF8j6d  A\xFCj6` \x7F 	 \nG@ \b \x076\0 \bAj\f\vA\xA4\xEEA\x006\0A\xD9\0 A\xE0\0j\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\n (\xFC\v (\xB4"	kAu"\n6\xB8 (\xF8\v"\bAj"\x076\xF8 \b \vH\r\0\v\v (\xEC"\x07E\r (\xE8"\f \x07Atj! A\xDCj! A\xD0j! A\xC4j! A\xB8j! A\xACj! A\xA0j!\r (\0! (\0!@ \f(\0!\n@@@@@ -\0AG\r\0 ("\x07E\r\0 \x07(\0(!\bA\xA4\xEEA\x006\0 \b \x07\0!\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\x07 \bE\r\0A\b\xC2!\bA\xA4\xEEA\x006\0A\xDB\0 \bA\xA7\v!\x07A\xA4\xEE(\0!\vA\xA4\xEEA\x006\0 \vAG\r!\x07 \b\xC3\f\b\v (\x90! (\xA4"A\0J@A\0!\x07 (\xAC! (\xA0! (\x94!@  \x07At"\bj  \x07 \nj"\vAtj+\0 \b j"	+\0\xA29\0  \bj 	+\0  \vAtj*\0\xBB\xA29\0 \x07Aj"\x07 G\r\0\v\vA\xA4\xEEA\x006\0A \r   A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\rA\xA4\xEEA\x006\0A    A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r + !A\xA4\xEEA\x006\0A\x9A A\xE0\0j \r \n Aj (\x90 A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r@ (\xD0"\x07 (\xD4F@A\xA4\xEEA\x006\0A\x9B A\xCCj A\xE0\0j\v!\x07A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAG\r!\x07 A\xE0\0j\x9A\f	\v (\xCC \x07A0lj"\x07 )p7 \x07 )h7\b \x07 )`7\0 (x!\b A\x006x \x07 \b6 (|!\b A\x006| \x07 \b6 (\x80!\b A\x006\x80 \x07 \b6  (\x84!\b A\x006\x84 \x07 \b6$ (\x88!\b A\x006\x88 \x07 \b6( (\x8C!\b A\x006\x8C \x07 \b6, \x07A0j!\x07\v  \x07 (\xCCkA0m6\xD0 (\x84"\x07@ A\x006\x88 (\x8C \x07\xF9\v (x"\x07@ A\x006| (\x80 \x07\xF9\v -\0AG\r ("\x07E\r \x07(\0(!\bA\xA4\xEEA\x006\0 \b \x07\0!\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r \bE\rA\b\xC2!\bA\xA4\xEEA\x006\0A\xDB\0 \bA\xA7\v!\x07A\xA4\xEE(\0!\vA\xA4\xEEA\x006\0 \vAF\r\v \x07A\xC886\0A\xA4\xEEA\x006\0A\xD3\0 \x07A\xD04A\xD4\0A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\0\v!\x07\f\v!\x07 \b\xC3\f\v +\x80!A\xA4\xEEA\x006\0A\x9A A\xE0\0j \r \n A\xB4j (\x90 A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AG@@ (\xC4"\x07 (\xC8F@A\xA4\xEEA\x006\0A\x9B A\xC0j A\xE0\0j\v!\x07A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAG\r!\x07 A\xE0\0j\x9A\f\v (\xC0 \x07A0lj"\x07 )p7 \x07 )h7\b \x07 )`7\0 (x!\b A\x006x \x07 \b6 (|!\b A\x006| \x07 \b6 (\x80!\b A\x006\x80 \x07 \b6  (\x84!\b A\x006\x84 \x07 \b6$ (\x88!\b A\x006\x88 \x07 \b6( (\x8C!\b A\x006\x8C \x07 \b6, \x07A0j!\x07\v  \x07 (\xC0kA0m6\xC4 (\x84"\x07@ A\x006\x88 (\x8C \x07\xF9\v (x"\x07@ A\x006| (\x80 \x07\xF9\v \fAj"\f F\r\f\v\v!\x07\f\v!\x07\f\x07\v!\x07\v (\xB4"\bE\r A\x006\xB8\f\v (\xB4!	\v 	@ A\x006\xB8 (\xBC 	\xF9\v ("\x07E\r\0 A\x006 ( \x07\xF9\vA\xA4\xEEA\x006\0A\x9C A\xE0\0j  A\xE8j A\xCCj A\x80j"\b \'A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0@ \x07AG@A\xA4\xEEA\x006\0A\x9C Aj  A\xE8j A\xC0j \b A\xE0\0j\'A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r \0 (p6 \0 )h7\b \0 )`7\0 (t!\x07 A\x006t \0 \x076 (x!\x07 A\x006x \0 \x076 (|!\x07 A\x006| \0 \x076 (\x80!\x07 A\x006\x80 \0 \x076  (\x84!\x07 A\x006\x84 \0 \x076$ (\x88!\x07 A\x006\x88 \0 \x076( (\x8C!\x07 \0A\0:\0< \0A\0:\x000 \0 \x076, -\0\x9CAF@ \0A0j"\x07 (\x986\b \x07 )\x907\0 B\x007\x90 A\x006\x98 \0A:\0<\v \0 )\xA87H \0 )\xA07@ \0 )7P \0 )7X \0 ( 6` ($!\x07 A\x006$ \0 \x076d ((!\x07 A\x006( \0 \x076h (,!\x07 A\x006, \0 \x076l (0!\x07 A\x0060 \0 \x076p (4!\x07 A\x0064 \0 \x076t (8!\x07 A\x0068 \0 \x076x (<!\x07 \0A\0:\0\x8C \0A\0:\0\x80 \0 \x076| A$j!\x07 -\0LAF@ \0A\x80j"\b (H6\b \b )@7\0 B\x007@ A\x006H \0A:\0\x8C\v \0 )X7\x98 \0 )P7\x90  \x076\xB4 A\xB4j\x8E@ -\0\x9CAG\r\0 ,\0\x9BA\0N\r\0 (\x98 (\x90\xF9\v A\xF4\0j!\x07 (\x80"\b@ A\x006\x84 (\x88 \b\xF9\v  \x076 Aj\x8E  A\xC0j6` A\xE0\0j\x8E  A\xCCj6` A\xE0\0j\x8E (\xE8"\x07@ A\x006\xEC (\xF0 \x07\xF9\v -\0\xE0AF@ A\xA0j\xF4\v (\x94"\x07@ A\x006\x98 (\x9C \x07\xF9\v (\x80"\x07@ A\x006\x84 (\x88 \x07\xF9\v A\x80j$\0\v!\x07\f\v!\x07 A\xE0\0j\x8F\f\v!\x07 (\xB4"\bE\r A\x006\xB8\v (\xBC \b\xF9\v ("\bE\r\0 A\x006 ( \b\xF9\v  A\xC0j6 Aj\x8E  A\xCCj6 Aj\x8E A\xE8j\xF5 \x07\0\v\xFD\x7F|~#\0A\x80k"$\0  )\0"\x1B7\xE0  )\0"7\xD8  \x1B7\b  7\0 A\xE8j A\bj  \xFC A\x006\xD4 B\x007\xCC A\x006\xC8 B\x007\xC0@@@@@ -\0\x8C\r\0 A\x006 B\x007 (\x90!\x07 A\x006\xFC \x07Am!\v@@@@@@ \x07A~L@ A\x006\xBC B\x007\xB4\f\v \x07\xB7!A\0!\x07@ \x7F \x07  \x07\xB7\xA2 \xA3" +fE\r\0 \x07  +eE\r\0  \n 	Atj"\b6\xB4 (!\n  Aj6h  A\xFCj6d  A\xB4j6` \x7F 	 \nG@ \b \x076\0 \bAj\f\vA\xA4\xEEA\x006\0A\xD9\0 A\xE0\0j\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r (\xB4\v ("\nkAu"	6 (\xFC\v"\bAj"\x076\xFC \b \vH\r\0\v (\x90!\x07A\0!	 A\x006\xBC B\x007\xB4 A\x006\xF8 \x07Am!\v \x07A\x7FH\r\0 \x07\xB7!A\0!\nA\0!\x07@ \x7F \x07  \x07\xB7\xA2 \xA3" +pfE\r\0 \x07  +xeE\r\0  	 \nAtj"\b6\xFC (\xBC!	  A\xB4j6h  A\xF8j6d  A\xFCj6` \x7F 	 \nG@ \b \x076\0 \bAj\f\vA\xA4\xEEA\x006\0A\xD9\0 A\xE0\0j\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\n (\xFC\v (\xB4"	kAu"\n6\xB8 (\xF8\v"\bAj"\x076\xF8 \b \vH\r\0\v\v (\xEC"\x07E\r (\xE8"\f \x07Atj! A\xDCj! A\xD0j! A\xC4j! A\xB8j! A\xACj! A\xA0j!\r (\0! (\0!@ \f(\0!\n@@@@@ -\0AG\r\0 ("\x07E\r\0 \x07(\0(!\bA\xA4\xEEA\x006\0 \b \x07\0!\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\x07 \bE\r\0A\b\xC2!\bA\xA4\xEEA\x006\0A\xDB\0 \bA\xA7\v!\x07A\xA4\xEE(\0!\vA\xA4\xEEA\x006\0 \vAG\r!\x07 \b\xC3\f\b\v (\x90! (\xA4"A\0J@A\0!\x07 (\xAC! (\xA0! (\x94!@  \x07At"\bj  \x07 \njAt"\vj+\0 \b j"	+\0\xA29\0  \bj \v j+\0 	+\0\xA29\0 \x07Aj"\x07 G\r\0\v\vA\xA4\xEEA\x006\0A \r   A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\rA\xA4\xEEA\x006\0A    A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r + !A\xA4\xEEA\x006\0A\x9A A\xE0\0j \r \n Aj (\x90 A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r@ (\xD0"\x07 (\xD4F@A\xA4\xEEA\x006\0A\x9B A\xCCj A\xE0\0j\v!\x07A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAG\r!\x07 A\xE0\0j\x9A\f	\v (\xCC \x07A0lj"\x07 )p7 \x07 )h7\b \x07 )`7\0 (x!\b A\x006x \x07 \b6 (|!\b A\x006| \x07 \b6 (\x80!\b A\x006\x80 \x07 \b6  (\x84!\b A\x006\x84 \x07 \b6$ (\x88!\b A\x006\x88 \x07 \b6( (\x8C!\b A\x006\x8C \x07 \b6, \x07A0j!\x07\v  \x07 (\xCCkA0m6\xD0 (\x84"\x07@ A\x006\x88 (\x8C \x07\xF9\v (x"\x07@ A\x006| (\x80 \x07\xF9\v -\0AG\r ("\x07E\r \x07(\0(!\bA\xA4\xEEA\x006\0 \b \x07\0!\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r \bE\rA\b\xC2!\bA\xA4\xEEA\x006\0A\xDB\0 \bA\xA7\v!\x07A\xA4\xEE(\0!\vA\xA4\xEEA\x006\0 \vAF\r\v \x07A\xC886\0A\xA4\xEEA\x006\0A\xD3\0 \x07A\xD04A\xD4\0A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\0\v!\x07\f\v!\x07 \b\xC3\f\v +\x80!A\xA4\xEEA\x006\0A\x9A A\xE0\0j \r \n A\xB4j (\x90 A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AG@@ (\xC4"\x07 (\xC8F@A\xA4\xEEA\x006\0A\x9B A\xC0j A\xE0\0j\v!\x07A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAG\r!\x07 A\xE0\0j\x9A\f\v (\xC0 \x07A0lj"\x07 )p7 \x07 )h7\b \x07 )`7\0 (x!\b A\x006x \x07 \b6 (|!\b A\x006| \x07 \b6 (\x80!\b A\x006\x80 \x07 \b6  (\x84!\b A\x006\x84 \x07 \b6$ (\x88!\b A\x006\x88 \x07 \b6( (\x8C!\b A\x006\x8C \x07 \b6, \x07A0j!\x07\v  \x07 (\xC0kA0m6\xC4 (\x84"\x07@ A\x006\x88 (\x8C \x07\xF9\v (x"\x07@ A\x006| (\x80 \x07\xF9\v \fAj"\f F\r\f\v\v!\x07\f\v!\x07\f\x07\v!\x07\v (\xB4"\bE\r A\x006\xB8\f\v (\xB4!	\v 	@ A\x006\xB8 (\xBC 	\xF9\v ("\x07E\r\0 A\x006 ( \x07\xF9\vA\xA4\xEEA\x006\0A\x9C A\xE0\0j  A\xE8j A\xCCj A\x80j"\b \'A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0@ \x07AG@A\xA4\xEEA\x006\0A\x9C Aj  A\xE8j A\xC0j \b A\xE0\0j\'A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r \0 (p6 \0 )h7\b \0 )`7\0 (t!\x07 A\x006t \0 \x076 (x!\x07 A\x006x \0 \x076 (|!\x07 A\x006| \0 \x076 (\x80!\x07 A\x006\x80 \0 \x076  (\x84!\x07 A\x006\x84 \0 \x076$ (\x88!\x07 A\x006\x88 \0 \x076( (\x8C!\x07 \0A\0:\0< \0A\0:\x000 \0 \x076, -\0\x9CAF@ \0A0j"\x07 (\x986\b \x07 )\x907\0 B\x007\x90 A\x006\x98 \0A:\0<\v \0 )\xA87H \0 )\xA07@ \0 )7P \0 )7X \0 ( 6` ($!\x07 A\x006$ \0 \x076d ((!\x07 A\x006( \0 \x076h (,!\x07 A\x006, \0 \x076l (0!\x07 A\x0060 \0 \x076p (4!\x07 A\x0064 \0 \x076t (8!\x07 A\x0068 \0 \x076x (<!\x07 \0A\0:\0\x8C \0A\0:\0\x80 \0 \x076| A$j!\x07 -\0LAF@ \0A\x80j"\b (H6\b \b )@7\0 B\x007@ A\x006H \0A:\0\x8C\v \0 )X7\x98 \0 )P7\x90  \x076\xB4 A\xB4j\x8E@ -\0\x9CAG\r\0 ,\0\x9BA\0N\r\0 (\x98 (\x90\xF9\v A\xF4\0j!\x07 (\x80"\b@ A\x006\x84 (\x88 \b\xF9\v  \x076 Aj\x8E  A\xC0j6` A\xE0\0j\x8E  A\xCCj6` A\xE0\0j\x8E (\xE8"\x07@ A\x006\xEC (\xF0 \x07\xF9\v -\0\xE0AF@ A\xA0j\xF4\v (\x94"\x07@ A\x006\x98 (\x9C \x07\xF9\v (\x80"\x07@ A\x006\x84 (\x88 \x07\xF9\v A\x80j$\0\v!\x07\f\v!\x07 A\xE0\0j\x8F\f\v!\x07 (\xB4"\bE\r A\x006\xB8\v (\xBC \b\xF9\v ("\bE\r\0 A\x006 ( \b\xF9\v  A\xC0j6 Aj\x8E  A\xCCj6 Aj\x8E A\xE8j\xF5 \x07\0\v\xC1\x7F \0(\b" O@ \0(\0! \0(" I@ At"@   \xFC\n\0\0\v \0(\0 \0(Atj!   j"k"@   \xFC\n\0\0\v \0  j \0(\0kAu6\v  k"@   \xFC\n\0\0\v \0  j \0(\0kAu6\v \0(\0"\x7F \0A\x006 \xF9 \0A\x006\b \0B\x007\0A\0 \v!@ A\x80\x80\x80\x80O\r\0A\xFF\xFF\xFF\xFF\0 At"   I\x1B A\xFF\xFF\xFF?O\x1B"A\x80\x80\x80\x80O\r\0 At\x91! \0 6\b \0A\x006 \0 6\0  k"@   \xFC\n\0\0\v \0 Au6\vO\0\v\x86\x7F@@ \0(\b" O@@ \0("   K\x1B"E\r\0 E\r\0 \0(\0 -\0\0 \xFC\v\0\v  M\r \0(\0 \0(j!  k"@  -\0\0 \xFC\v\0\v \0  j \0(\0k6\v \0(\0"\x7F \0A\x006 \xF9 \0A\x006\b \0B\x007\0A\0 \v! A\0H\rA\xFF\xFF\xFF\xFF\x07 At"   I\x1B A\xFF\xFF\xFF\xFFO\x1B"\x91! \0 6\b \0A\x006 \0 6\0 E\r\0  -\0\0 \xFC\v\0\v \0 6\vO\0\v\x1B\0A\xF2AA\xB0\xC7\0A\xA7\xC8\0A\xA6A\xA7A\0A\0(\v\x8F\x7F#\0A0k"$\0  6$  6@@@@@ (\0"A\xF7\xFF\xFF\xFF\x07O@A\xA4\xEEA\x006\0A\xA8A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\v@ A\nM@  :\0 A\fj!\f\vA\xA4\xEEA\x006\0A A\xF8\xFF\xFF\xFF\x07qA\bj"\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r  6  6\f  A\x80\x80\x80\x80xr6\v @  Aj \xFC\n\0\0\v  jA\0:\0\0 \xF9A\xA4\xEEA\x006\0 \0 A(j A j Aj  A\fjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (,! A\x006, ,\0A\0H@ ( (\f\xF9\v ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v ($"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A0j$\0 \v!\f\v! ,\0A\0N\r\0 ( (\f\xF9\v Aj\x8C A j\x8C \0\vA\0d\0\vA\0d\0\v\xE7\x7F~#\0A\x90k"$\0A\xA4\xEEA\x006\0A\xAA A\xF4j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@@@@@@@@@@@ AG@A\xA4\xEEA\x006\0A\xAA A\xE8j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\0:\0\xDC A\0:\0\xD0 A\0:\0\xCC A\0:\0\xC0 A\0:\0\xB8 A\0:\0\xB0 A\0:\0\xAC A\0:\0\xA0 A\0:\0\x98 A\0:\0\x80 A\x80;\xE0  )\xF4"\b7  (\xE86  (\xEC6A\xA4\xEEA\x006\0  )7\0  \b7\bA\xAB A j A\bj    A\x80jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xAC*!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6\x84@\x7F@ ($"@ ( " A\xF8\0lj!\x07@A\xA4\xEEA\x006\0A\xAD*!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6\x8CA\xAE A\x88jA\xF3\v A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AF\r\0A\xA4\xEEA\x006\0A\xAF A\x88jA\x86\f A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xAE A\x88jA\xB4\v AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xB0 A\x88jA\xB1 A\xE0\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xB1 A\x88jA\x9F A\xC8\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xB2 A\x88jA\xE7 A\xD4\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xAF A\x88jA\x9E A jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xB3 A\x88jA\xEB\v AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xB3 A\x88jA\xEF\n A(jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xAE A\x88jA\x8C\n A0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xB3 A\x88jA\xFC A8jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\vA\xC8\xE3A\0,!#! A\x88j\x8C\f\f\vA\xA4\xEEA\x006\0A\xB4 A\x83 A\x88jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\n (\x8C"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\n\v A\xF8\0j" \x07G\r\0\v\vA\xA4\xEEA\x006\0A\xAD*!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@ \0 6A\xA4\xEEA\x006\0A\xB5 \0A\x96 A\xE4jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xB6 \0A\xF2 A\xD0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xB7 \0A\x96 A\xF0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xB8 \0A\x87 A\xF8jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xB0 \0A\xFB\f A\xB0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0(!A\xA4\xEEA\x006\0A\xB9A\xFF	\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6\x8CA\xBA   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\rA\0d\0\vA\xC8\xE3A\0,!#! A\x88j\x8C \0\x8C\f\f\vA\xC8\xE3A\0,\f\vA\xC8\xE3A\0,!#! \0\x8C\f\n\v A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\rA\0d\0\vA\xC8\xE3A\0,\v!#!\f\x07\v ,\0\xEFA\0H@ (\xEC (\xE4\xF9\v@ (\xE0"\0E\r\0 \0 \0("Ak6 \r\0 \0 \0(\0(\b\0\0 \0\x90\v ,\0\xDBA\0H@ (\xD8 (\xD0\xF9\v@ -\0\xA8AG\r\0 ,\0\x8FA\0H@ (\x8C (\x84\xF9\v ,\0\x83A\0N\r\0 (\x80 (x\xF9\v  A j6\x88 A\x88j\x95@ -\0\xDCAG\r\0 ,\0\xDBA\0N\r\0 (\xD8 (\xD0\xF9\v@ -\0\xCCAG\r\0 (\xC0"\0E\r\0 A\x006\xC4 (\xC8 \0\xF9\v@ -\0\xACAG\r\0 ,\0\xABA\0N\r\0 (\xA8 (\xA0\xF9\v@ -\0\x98AG\r\0 (\x90"\0 A\x80jF\x7FA \0E\rA\v! \0 \0(\0 j(\0\0\0\v (\xE8"\0@ A\x006\xEC (\xF0 \0\xF9\v (\xF4"\0E\r\v A\x006\xF8 (\xFC \0\xF9\f\v\vA\xC8\xE3A\0,!#!\f	\vA\xC8\xE3A\0,!#!\f\x07\vA\xC8\xE3A\0,!#!\f\vA\xC8\xE3A\0,!#!\f\vA\0d\0\vA\xC8\xE3A\0,!#! A\x88j\x8C\v A\x80j\x8C\v A j\x98\v A\x80j\xF2 (\xE8"E\r\0 A\x006\xEC (\xF0 \xF9\v (\xF4"E\r\0 A\x006\xF8 (\xFC \xF9\vA\xC8\xE30! \n!@  F@  (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A j  A\x80j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xBB \0 \rA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\x07 ,\0\vA\0N\r (\b (\0\xF9\f\vA\xA4\xEEA\x006\0A\xCE\0 A jA\xA7\f A\x80j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xBB \0 \rA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r ,\0\vA\0N\r\0 (\b (\0\xF9\v\v A\x90j$\0\v!\f\v! ,\0\vA\0N\r\0 (\b (\0\xF9\vA\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\f\v!\f\v! ,\0\vA\0N\r\0 (\b (\0\xF9\vA\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\r\vA\0d\0\v \0\v\x96\x7F|#\0A k"$\0 (!A\xFC.!A\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6 A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v!\0 Aj\x8C \0\0\vA\xA4\xEEA\x006\0A\xBE A\0 A\fj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@ AG@ ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0A\x006\b \0B\x007\0A\xA4\xEEA\x006\0A\xA0 \0 \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0(\0!@A\x88\xE9-\0\0Aq@A\x84\xE9(\0!\f\vA\xA4\xEEA\x006\0A\xBFAA\xB8\xC8\0A!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\x88\xE9A:\0\0A\x84\xE9 6\0\v  6  6A\xA4\xEEA\x006\0 A\x006A\xC0 A\0A\0 Aj Aj4!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  \x07\xFC"6 ("@A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07\v (!A\xA4\xEEA\x006\0A\xC2  \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\b\v A j$\0\v!\0 A\fj\x8C \0\0\v!\f\v!\f\v! A\fj\x8C\v \0(\0"@ \0A\x006 \0(\b \xF9\v \0\vA\0d\0\vA\0d\0\vA\0d\0\v\xA6\x7F#\0Ak"$\0 \0(!  ."\x006\fA\xA4\xEEA\x006\0A\xC3  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@ AG@ (!A\xA4\xEEA\x006\0A\xBA  \0 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0A	O@A\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\v Aj$\0\v!\0\f\v!\0 \x8C\v A\bj\x8C \0\0\vA\0d\0\vA\0d\0\v\xA6\x7F#\0Ak"$\0 \0(!  ."\x006\fA\xA4\xEEA\x006\0A\xC4  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@ AG@ (!A\xA4\xEEA\x006\0A\xBA  \0 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0A	O@A\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\v Aj$\0\v!\0\f\v!\0 \x8C\v A\bj\x8C \0\0\vA\0d\0\vA\0d\0\v\xA4\x7F#\0Ak"$\0 \0(!  ."\x006\fA\xA4\xEEA\x006\0A\xC5 A\0A\0 A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@ AG@A\xA4\xEEA\x006\0A\xBA  \0 (A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0A	O@A\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\v Aj$\0\v!\0\f\v!\0 \x8C\v A\bj\x8C \0\0\vA\0d\0\vA\0d\0\vC\0@ \0("\0A	O@A\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\v\vA\0d\0\v\xB4\x7F#\0Ak"$\0A\x90\xE9-\0\0AqE@AA\xE8\xC8\0A2!A\x90\xE9A:\0\0A\x8C\xE9 6\0\v ("A	O@ 7\v  6\b A\x006A\x8C\xE9(\0 \0  Aj A\bj3@ ("E\r\0A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v Aj$\0\vF\0 \0+6A\xA4\xEEA\x006\0A\xC6 \0A\xEE A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@! \0\x8C \0\v\v\xBB\x7F|#\0Ak"$\0A\x80\xE9-\0\0AqE@AA\xB0\xC8\0A2!A\x80\xE9A:\0\0A\xFC\xE8 6\0\v ("A	O@ 7\v  6\b A\x006A\xFC\xE8(\0 \0  Aj A\bj3!@ ("E\r\0A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v Aj$\0 \xFC\v\xFE\x7F|#\0Ak"$\0A\xA0\xE9-\0\0AqE@AA\xF8\xC8\0A2!A\xA0\xE9A:\0\0A\x9C\xE9 6\0\v ( ,\0\v" A\0H\x1BAj\xF8" ( ,\0\v" A\0H"\x07\x1B"6\0 @ Aj (\0  \x07\x1B \xFC\n\0\0\v  6\b A\x006A\x9C\xE9(\0   Aj A\bj3!\b (! \0 \b\xFC6@ E\r\0A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v Aj$\0\v\xBE\x7F|#\0Ak"$\0@A\x98\xE9-\0\0Aq@A\x94\xE9(\0!\f\vAA\xF0\xC8\0A2!A\x98\xE9A:\0\0A\x94\xE9 6\0\v  +\x009\b A\x006 A\0A\0 Aj A\bj3! (! \0 \xFC6@ E\r\0A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v Aj$\0 \0\v\xBE\x7F|#\0Ak"$\0@A\xA8\xE9-\0\0Aq@A\xA4\xE9(\0!\f\vAA\x80\xC9\0A2!A\xA8\xE9A:\0\0A\xA4\xE9 6\0\v  -\0\x006\b A\x006 A\0A\0 Aj A\bj3! (! \0 \xFC6@ E\r\0A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v Aj$\0 \0\v\x9F\x7FA\x88\xC9\0A\xA8\xC9\0A\xD0\xC9\0A\0A\xF9\xC9\0A\xC8A\xFC\xC9\0A\0A\xFC\xC9\0A\0A\xC2\fA\xFE\xC9\0A\xC98A\x88\xC9\0AA\x84\xCA\0A\x88\xCA\0A\xCAA\xCB9A\b\x91"\0A\x006 \0A\xCC6\0A\x88\xC9\0A\x84\rAA\x90\xCA\0A\xA8\xCA\0A\xCD \0A\0A\0A\0:A\b\x91"\0A\x006 \0A\xCE6\0A\x88\xC9\0A\x85\vA\x07A\xC0\xCE\0A\xDC\xCE\0A\xCF \0A\0A\0A\0:A\b\x91"\0A\x006 \0A\xD06\0A\x88\xC9\0A\x8D\rAA\xF0\xCE\0A\x80\xCF\0A\xD1 \0A\0A\0A\0:A\b\x91"\0A\x006 \0A\xD26\0A\x88\xC9\0A\xA2\rAA\x90\xCA\0A\xA8\xCA\0A\xCD \0A\0A\0A\0:A\b\x91"\0A\x006 \0A\xD36\0A\x88\xC9\0A\xEF\fAA\x98\xCF\0A\xA4\xCF\0A\xD4 \0A\0A\0A\0:A\b\x91"\0A\x006 \0A\xD56\0A\x88\xC9\0A\xBD\vA\x07A\xB0\xD2\0A\xCC\xD2\0A\xD6 \0A\0A\0A\0:A\b\x91"\0A\x006 \0A\xD76\0A\x88\xC9\0A\xAFAA\xE0\xD2\0A\xF0\xD2\0A\xD8 \0A\0A\0A\0:A\b\x91"\0A\x006 \0A\xD96\0A\x88\xC9\0A\xC1AA\x98\xCF\0A\xA4\xCF\0A\xD4 \0A\0A\0A\0:A\b\x91"\0A\x006 \0A\xDA6\0A\x88\xC9\0A\xA4AA\x80\xD3\0A\x98\xD3\0A\xDB \0A\0A\0A\0:A\b\x91"\0A\x006 \0A\xDC6\0A\x88\xC9\0A\xC4\rAA\x98\xCF\0A\xA4\xCF\0A\xD4 \0A\0A\0A\0:A\b\x91"\0A\x006 \0A\xDD6\0A\x88\xC9\0A\xF0AA\xA0\xD3\0A\xAC\xD3\0A\xDE \0A\0A\0A\0:A\b\x91"\0A\x006 \0A\xDF6\0A\x88\xC9\0A\xF2A\x07A\xC0\xCE\0A\xDC\xCE\0A\xCF \0A\0A\0A\0:\v\0A\x88\xC9\0\v\f\0 \0@ \0\xF9\v\v\x07\0 \0\0\v\x07\0A\x91\v\x90\x7F#\0A\xF0k"$\0A\xA4\xEEA\x006\0A\xE0 A\xD8\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@@@@@@@ AG@A\xA4\xEEA\x006\0A\xE1 \0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0\x7F@ AF\r\0A\xA4\xEEA\x006\0A\xE1 \0!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0@ E\r\0 \x07E\r\0A\xA4\xEEA\x006\0A\xE2 A\xCC\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0A\xE2 A@k \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (L"6\x90  (P6\x94  (@"6\x88  (D6\x8CA\xA4\xEEA\x006\0  )\x907\b  )\x887\0A\xA5 A\x98j A\bj   A\xD8\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xE3 \0 A\x98j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07@ -\0\xD4AG\r\0 ,\0\xD3A\0N\r\0 (\xD0 (\xC8\xF9\v (\xB8"@ A\x006\xBC (\xC0 \xF9\v  A\xACj6\xEC A\xECj\x8E @ (H \xF9\v E\r (T \xF9\f\vA\xA84A\xD04A\xC8\xE3A\0;\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! (L!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\v @A\xA4\xEEA\x006\0A\xE2 A\xCC\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0A\xE4 A@k \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (L"6\x90  (P6\x94  (@"6\x88  (D6\x8CA\xA4\xEEA\x006\0  )\x907  )\x887A\xE5 A\x98j Aj Aj  A\xD8\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xE3 \0 A\x98j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b@ -\0\xD4AG\r\0 ,\0\xD3A\0N\r\0 (\xD0 (\xC8\xF9\v (\xB8"@ A\x006\xBC (\xC0 \xF9\v  A\xACj6\xEC A\xECj\x8E @ (H \xF9\v E\r (T \xF9\f\vA\xA84A\xD04A\xC8\xE3A\0;\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! (L!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\f\v \x07@A\xA4\xEEA\x006\0A\xE4 A\xCC\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0A\xE2 A@k \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (L"6\x90  (P6\x94  (@"6\x88  (D6\x8CA\xA4\xEEA\x006\0  )\x907(  )\x887 A\xE6 A\x98j A(j A j  A\xD8\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xE3 \0 A\x98j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	@ -\0\xD4AG\r\0 ,\0\xD3A\0N\r\0 (\xD0 (\xC8\xF9\v (\xB8"@ A\x006\xBC (\xC0 \xF9\v  A\xACj6\xEC A\xECj\x8E @ (H \xF9\v E\r (T \xF9\f\vA\xA84A\xD04A\xC8\xE3A\0;\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! (L!\f\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\n\vA\xA4\xEEA\x006\0A\xE4 A\xCC\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0A\xE4 A@k \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (L"6\x90  (P6\x94  (@"6\x88  (D6\x8CA\xA4\xEEA\x006\0  )\x9078  )\x8870A\xA1 A\x98j A8j A0j  A\xD8\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xE3 \0 A\x98j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	@ -\0\xD4AG\r\0 ,\0\xD3A\0N\r\0 (\xD0 (\xC8\xF9\v (\xB8"@ A\x006\xBC (\xC0 \xF9\v  A\xACj6\xEC A\xECj\x8E @ (H \xF9\v E\r (T \xF9\f\vA\xA84A\xD04A\xC8\xE3A\0;\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! (L!\f	\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\x07\vA\xA84A\xD04A\xC8\xE3A\0;\v!#!\f\r\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\r\vA\xA84A\xD04A\xC8\xE3A\0;!#! A\x98j\x8F\f	\vA\xA84A\xD04A\xC8\xE3A\0;!#! A\x98j\x8F\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! A\x98j\x8F\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! A\x98j\x8F\v E\r\0 (H \xF9\v E\r (T \xF9\f\v E\r\0 (H \xF9\v E\r (T \xF9\f\v E\r\0 (H \xF9\v E\r (T \xF9\f\v E\r\0 (H \xF9\v E\r\0 (T \xF9\v A\xD8\0j\x90\v@@@@@A\xA840 F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\xCC\0j  A@k!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC3 \xB1\0\v@A\xD040 F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\xCC\0j  A@k!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC0 \xB1\0\vA\xC8\xE30! \n!  F@  (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\xCC\0j  A@k!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xE9\f \xB1\0\vA\xA4\xEEA\x006\0A\xCE\0 A\xCC\0jA\xA7\f A@k!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\vA\0d\0\vA\xE9\f \xB1\0\v \0\v@ -\0\x84AG\r\0 ,\0\x83A\0N\r\0 (\x80 (x\xF9\v@ -\0pAG\r\0 (h" A\xD8\0jF\x7FA E\rA\v!  (\0 j(\0\0\0\v A\xF0j$\0\v\xFF\x7F#\0A k"$\0  \0("\x07Auj! \0(\0!\0 \x07Aq@ (\0 \0j(\0!\0\v  6  6\fA\xA4\xEEA\x006\0  6 \0 Aj  Aj A\bj  #A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0@@@ \0AG@ (!\0 A\x006 ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (\f"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A j$\0 \0\v!\0 \x8C A\bj\x8C Aj\x8C \0\0\vA\0d\0\vA\0d\0\vA\0d\0\v\x89.\x7F|#\0A\xB0k"$\0A\xA4\xEEA\x006\0A\xE0 A\xE8j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@@@@@@ AG@ (!\bA\xA4\xEEA\x006\0A\xB9A\xFC\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0@@@ \x07AG@A\xA4\xEEA\x006\0  6\x8CA\xBD \b \v!\x07A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAG@  \x076\xAC@ A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xAC!\x07\vA\xA4\xEEA\x006\0A\xE7 \x07A\0 A\xA8j!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\xAC"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b\v \x07AF\rA\xA4\xEEA\x006\0A\xCE\0 A\xA8jA\x93\v A\x88j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xE9\f \xB1\0\vA\0d\0\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07 A\x88j\x8C\f\r\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07\f\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07 A\xA8j\x8C\f\v\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07\f\n\v (!\x07@@@@@@@@@@@@@A\xD0\xE9-\0\0Aq@A\xCC\xE9(\0!\f\vA\xA4\xEEA\x006\0A\xBFAA\xD4\xCD\0A!A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAF\rA\xD0\xE9A:\0\0A\xCC\xE9 6\0\v A\x006hA\xA4\xEEA\x006\0 A\x006LA\xC0 A\0A\0 A\xCC\0j A\xE8\0j4!	A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0  	\xFC"6\\ (L"\b@A\xA4\xEEA\x006\0A\xC1 \b\bA\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAF\r\vA\xA4\xEEA\x006\0A\xBD \x07 \v!\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0@ \x07AG@  \b6\xA8 A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07 A\xD8\0j\x8C\f\vA\xA4\xEEA\x006\0A\xE8 A\x88j A\xA4j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (!@A\xD0\xE9-\0\0Aq@A\xCC\xE9(\0!\f\vA\xA4\xEEA\x006\0A\xBFAA\xD4\xCD\0A!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\rA\xD0\xE9A:\0\0A\xCC\xE9 6\0\vA\xA4\xEEA\x006\0 A6X A\x006\xACA\xC0 A\0A\0 A\xACj A\xD8\0j4!	A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  	\xFC"6P (\xAC"\x07@A\xA4\xEEA\x006\0A\xC1 \x07\bA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\vA\xA4\xEEA\x006\0A\xBD  \v!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  \x076\xA0 A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07 A\xCC\0j\x8C\f\vA\xA4\xEEA\x006\0A\xE8 A\xE8\0j A\x9Cj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (\x906\xB0  )\x887\xA8 B\x007\x88 A\x006\x90 A\xB8j A\x98jA\xD0\0\xFC\n\0\0  (p6\x90  )h7\x88 B\x007h A\x006p A\x98j A\xF8\0jA\xD0\0\xFC\n\0\0@ (\xA0"A\bM\r\0A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ,\0\x93A\0N\r\0 (\x90 (\x88\xF9\v (\xA8"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\xE1 \0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xE1 \0!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\x88jA\0A\xA0\xFC\v\0 E\r\v \x07E\r\vA\xA4\xEEA\x006\0A\xE2 A\xD8\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07A\xA4\xEEA\x006\0A\xE2 A\xCC\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b  (X"6\xA4  (\\6\xA8  (L"6\x9C  (P6\xA0A\xA4\xEEA\x006\0  )\xA47  )\x9C7\bA\xA4 A\xE8\0j Aj A\bj  A\xA8j A\xE8jA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r	 A\x88j A\xE8\0j\xB4 A\xD8j A\xB8j\xB4@ -\0\xF4AG\r\0 ,\0\xF3A\0N\r\0 (\xF0 (\xE8\xF9\v (\xD8"\x07@ A\x006\xDC (\xE0 \x07\xF9\v  A\xCCj6\xA4 A\xA4j\x8E@ -\0\xA4AG\r\0 ,\0\xA3A\0N\r\0 (\xA0 (\x98\xF9\v (\x88"\x07@ A\x006\x8C (\x90 \x07\xF9\v  A\xFC\0j6\xA4 A\xA4j\x8E @ (T \xF9\v E\r (` \xF9\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07 A\x9Cj\x8C\v ,\0\x93A\0N\r\0 (\x90 (\x88\xF9\v A\xA4j\x8C\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07\f\r\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07\f\v\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07 (X!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07 E\r\0 (T \xF9\v E\r\b (` \xF9\f\b\v @A\xA4\xEEA\x006\0A\xE2 A\xD8\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@ AG@A\xA4\xEEA\x006\0A\xE4 A\xCC\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (X"6\xA4  (\\6\xA8  (L"6\x9C  (P6\xA0A\xA4\xEEA\x006\0  )\xA47   )\x9C7A\xE9 A\xE8\0j A j Aj  A\xA8j A\xE8jA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r A\x88j A\xE8\0j\xB4 A\xD8j A\xB8j\xB4@ -\0\xF4AG\r\0 ,\0\xF3A\0N\r\0 (\xF0 (\xE8\xF9\v (\xD8"\x07@ A\x006\xDC (\xE0 \x07\xF9\v  A\xCCj6\xA4 A\xA4j\x8E@ -\0\xA4AG\r\0 ,\0\xA3A\0N\r\0 (\xA0 (\x98\xF9\v (\x88"\x07@ A\x006\x8C (\x90 \x07\xF9\v  A\xFC\0j6\xA4 A\xA4j\x8E @ (T \xF9\v E\r\v (` \xF9\f\v\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07\f\v\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07 (X!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07 E\r\0 (T \xF9\v E\r\b (` \xF9\f\b\v \x07@A\xA4\xEEA\x006\0A\xE4 A\xD8\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@ AG@A\xA4\xEEA\x006\0A\xE2 A\xCC\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (X"6\xA4  (\\6\xA8  (L"6\x9C  (P6\xA0A\xA4\xEEA\x006\0  )\xA470  )\x9C7(A\xEA A\xE8\0j A0j A(j  A\xA8j A\xE8jA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r A\x88j A\xE8\0j\xB4 A\xD8j A\xB8j\xB4@ -\0\xF4AG\r\0 ,\0\xF3A\0N\r\0 (\xF0 (\xE8\xF9\v (\xD8"\x07@ A\x006\xDC (\xE0 \x07\xF9\v  A\xCCj6\xA4 A\xA4j\x8E@ -\0\xA4AG\r\0 ,\0\xA3A\0N\r\0 (\xA0 (\x98\xF9\v (\x88"\x07@ A\x006\x8C (\x90 \x07\xF9\v  A\xFC\0j6\xA4 A\xA4j\x8E @ (T \xF9\v E\r\v (` \xF9\f\v\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07\f\v\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07 (X!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07 E\r\0 (T \xF9\v E\r\b (` \xF9\f\b\vA\xA4\xEEA\x006\0A\xE4 A\xD8\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@ AG@A\xA4\xEEA\x006\0A\xE4 A\xCC\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (X"6\xA4  (\\6\xA8  (L"6\x9C  (P6\xA0A\xA4\xEEA\x006\0  )\xA47@  )\x9C78A\x9E A\xE8\0j A@k A8j  A\xA8j A\xE8jA\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r A\x88j A\xE8\0j\xB4 A\xD8j A\xB8j\xB4@ -\0\xF4AG\r\0 ,\0\xF3A\0N\r\0 (\xF0 (\xE8\xF9\v (\xD8"\x07@ A\x006\xDC (\xE0 \x07\xF9\v  A\xCCj6\xA4 A\xA4j\x8E@ -\0\xA4AG\r\0 ,\0\xA3A\0N\r\0 (\xA0 (\x98\xF9\v (\x88"\x07@ A\x006\x8C (\x90 \x07\xF9\v  A\xFC\0j6\xA4 A\xA4j\x8E @ (T \xF9\v E\r\n (` \xF9\f\n\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07\f\n\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07 (X!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07 E\r\0 (T \xF9\v E\r\x07 (` \xF9\f\x07\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07\f	\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\xA4\xEEA\x006\0A\xAC*!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@ AG@ \0 6A\xA4\xEEA\x006\0A\xE3 A\xE8\0j A\x88j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xB4 A\x83 A\xE8\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (l"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v\vA\xA4\xEEA\x006\0A\xE3 A\xE8\0j A\xD8j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xB4 A\x83 A\xE8\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (l"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v@ -\0\x94AG\r\0 ,\0\x93A\0N\r\0 (\x90 (\x88\xF9\v (\xF8"@ A\x006\xFC (\x80 \xF9\v  A\xECj6h A\xE8\0j\x8E@ -\0\xC4AG\r\0 ,\0\xC3A\0N\r\0 (\xC0 (\xB8\xF9\v (\xA8"@ A\x006\xAC (\xB0 \xF9\v  A\x9Cj6h A\xE8\0j\x8E ,\0\x93A\0H@ (\x90 (\x88\xF9\v ,\0\xB3A\0H@ (\xB0 (\xA8\xF9\v@ -\0\x94AG\r\0 ,\0\x93A\0N\r\0 (\x90 (\x88\xF9\v@ -\0\x80AG\r\0 (\xF8" A\xE8jF\x7FA E\rA\v!  (\0 j(\0\0\0\v A\xB0j$\0\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07 A\xE8\0j\x8C\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\x07 A\xE8\0j\x8C\v \0\x8C\v A\x88j\xED\v A\xA8j\xEE\v A\xE8j\x90\v@@@A\xA840 \x07F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\xA8j  A\xCB\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC3 \xB1\0\v@A\xD040 \x07F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\xA8j  A\xCB\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC0 \xB1\0\vA\xC8\xE30! \n!  \x07F@  (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\xA8j  A\xCB\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xE9\f \xB1\0\vA\xA4\xEEA\x006\0A\xCE\0 A\xA8jA\xA7\f A\xCB\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\x07\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\vA\0d\0\vA\0d\0\vA\0d\0\vA\xE9\f \xB1\0\v \0\v\xD9\x7F#\0A0k"\x07$\0  \0("\bAuj! \0(\0!\0 \bAq@ (\0 \0j(\0!\0\v \x07 6$ \x07 6 \x07 6A\xA4\xEEA\x006\0 \x07 6\f \0 \x07A(j  \x07A j \x07Aj  \x07Aj \x07A\bj>A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0@@@@ \0AG@ \x07(,!\0 \x07A\x006, \x07(\f"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \x07("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \x07("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \x07($"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \x07A0j$\0 \0\v!\0 \x07A\bj\x8C \x07Aj\x8C \x07Aj\x8C \x07A j\x8C \0\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\v\x83	\0#\0A\xC0k"$\0A\xA4\xEEA\x006\0A\xEB A\xE8j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@A\xA4\xEEA\x006\0A\xEC A\bj \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@ AG@A\xA4\xEEA\x006\0A\xE3\0 A8j A\xE8j A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xED \0 A8j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r@ -\0\xC0AG\r\0 ,\0\xA7A\0H@ (\xA4 (\x9C\xF9\v ,\0\x9BA\0N\r\0 (\x98 (\x90\xF9\v  A8j6\xBC A\xBCj\x95@ -\x004AG\r\0 ,\x003A\0N\r\0 (0 ((\xF9\v@ -\0$AG\r\0 ("E\r\0 A\x006 (  \xF9\v@ -\0\xA4AG\r\0 ,\0\xA3A\0N\r\0 (\xA0 (\x98\xF9\v (\x88"@ A\x006\x8C (\x90 \xF9\v  A\xFCj68 A8j\x8E A\xC0j$\0\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! A8j\xBD\v A\bj\x97\v A\xE8j\x8F\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\v@@@@@A\xA840 F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A8j  A\bj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC3 \xB1\0\v@A\xD040 F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A8j  A\bj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC0 \xB1\0\vA\xC8\xE30!\0 \n! \0 F@  (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A8j  A\bj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xE9\f \xB1\0\vA\xA4\xEEA\x006\0A\xCE\0 A8jA\xA7\f A\bj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\vA\0d\0\vA\xE9\f \xB1\0\v \0\v\xAF\x7F#\0A k"$\0  \0("Auj! \0(\0!\0 Aq@ (\0 \0j(\0!\0\v  6A\xA4\xEEA\x006\0  6\f \0 Aj  Aj A\bjA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0@@ \0AG@ (!\0 A\x006 (\f"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A j$\0 \0\v!\0 A\bj\x8C Aj\x8C \0\0\vA\0d\0\vA\0d\0\v\xE6\x7F#\0A\x90k"$\0A\xA4\xEEA\x006\0A\xEE A\xE0\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@@@@@@@ AG@A\xA4\xEEA\x006\0A\xE1 \0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0\x7F@ AF\r\0A\xA4\xEEA\x006\0A\xE1 \0!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0@ E\r\0 \x07E\r\0A\xA4\xEEA\x006\0A\xE2 A\xD4\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0A\xE2 A\xC8\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (T"6\xD0  (X6\xD4  (H"6\xC8  (L6\xCCA\xA4\xEEA\x006\0  )\xD07  )\xC87\bA\xEF A\xD8j Aj A\bj  A\xE0\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xED \0 A\xD8j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07@ -\0\xE0AG\r\0 ,\0\xC7A\0H@ (\xC4 (\xBC\xF9\v ,\0\xBBA\0N\r\0 (\xB8 (\xB0\xF9\v  A\xD8j6\x8C A\x8Cj\x95 @ (P \xF9\v E\r (\\ \xF9\f\vA\xA84A\xD04A\xC8\xE3A\0;\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! (T!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\v @A\xA4\xEEA\x006\0A\xE2 A\xD4\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0A\xE4 A\xC8\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (T"6\xD0  (X6\xD4  (H"6\xC8  (L6\xCCA\xA4\xEEA\x006\0  )\xD07   )\xC87A\xF0 A\xD8j A j Aj  A\xE0\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xED \0 A\xD8j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b@ -\0\xE0AG\r\0 ,\0\xC7A\0H@ (\xC4 (\xBC\xF9\v ,\0\xBBA\0N\r\0 (\xB8 (\xB0\xF9\v  A\xD8j6\x8C A\x8Cj\x95 @ (P \xF9\v E\r (\\ \xF9\f\vA\xA84A\xD04A\xC8\xE3A\0;\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! (T!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\f\v \x07@A\xA4\xEEA\x006\0A\xE4 A\xD4\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0A\xE2 A\xC8\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (T"6\xD0  (X6\xD4  (H"6\xC8  (L6\xCCA\xA4\xEEA\x006\0  )\xD070  )\xC87(A\xF1 A\xD8j A0j A(j  A\xE0\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xED \0 A\xD8j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	@ -\0\xE0AG\r\0 ,\0\xC7A\0H@ (\xC4 (\xBC\xF9\v ,\0\xBBA\0N\r\0 (\xB8 (\xB0\xF9\v  A\xD8j6\x8C A\x8Cj\x95 @ (P \xF9\v E\r (\\ \xF9\f\vA\xA84A\xD04A\xC8\xE3A\0;\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! (T!\f\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\n\vA\xA4\xEEA\x006\0A\xE4 A\xD4\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0A\xE4 A\xC8\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (T"6\xD0  (X6\xD4  (H"6\xC8  (L6\xCCA\xA4\xEEA\x006\0  )\xD07@  )\xC878A\xF2 A\xD8j A@k A8j  A\xE0\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xED \0 A\xD8j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	@ -\0\xE0AG\r\0 ,\0\xC7A\0H@ (\xC4 (\xBC\xF9\v ,\0\xBBA\0N\r\0 (\xB8 (\xB0\xF9\v  A\xD8j6\x8C A\x8Cj\x95 @ (P \xF9\v E\r (\\ \xF9\f\vA\xA84A\xD04A\xC8\xE3A\0;\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! (T!\f	\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\x07\vA\xA84A\xD04A\xC8\xE3A\0;\v!#!\f\r\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\r\vA\xA84A\xD04A\xC8\xE3A\0;!#! A\xD8j\xBD\f	\vA\xA84A\xD04A\xC8\xE3A\0;!#! A\xD8j\xBD\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! A\xD8j\xBD\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! A\xD8j\xBD\v E\r\0 (P \xF9\v E\r (\\ \xF9\f\v E\r\0 (P \xF9\v E\r (\\ \xF9\f\v E\r\0 (P \xF9\v E\r (\\ \xF9\f\v E\r\0 (P \xF9\v E\r\0 (\\ \xF9\v A\xE0\0j\xF2\v@@@@@A\xA840 F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\xD4\0j  A\xC8\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC3 \xB1\0\v@A\xD040 F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\xD4\0j  A\xC8\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC0 \xB1\0\vA\xC8\xE30! \n!  F@  (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\xD4\0j  A\xC8\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xE9\f \xB1\0\vA\xA4\xEEA\x006\0A\xCE\0 A\xD4\0jA\xA7\f A\xC8\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\vA\0d\0\vA\xE9\f \xB1\0\v \0\v@ -\0\xBCAG\r\0 ,\0\xBBA\0N\r\0 (\xB8 (\xB0\xF9\v@ -\0\xACAG\r\0 (\xA0"E\r\0 A\x006\xA4 (\xA8 \xF9\v@ -\0\x8CAG\r\0 ,\0\x8BA\0N\r\0 (\x88 (\x80\xF9\v@ -\0xAG\r\0 (p" A\xE0\0jF\x7FA E\rA\v!  (\0 j(\0\0\0\v A\x90j$\0\v\xA8\b\x7F#\0A\xC0k"$\0A\xA4\xEEA\x006\0A\xF3 A\xE8j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@A\xA4\xEEA\x006\0A\xF4 A\bj A\xE8j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0A\xF5 \0 A\bj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ,\0\xD7A\0H@ (\xD4 (\xCC\xF9\v@ (\xC8"E\r\0  ("\0Ak6 \0\r\0  (\0(\b\0\0 \x90\v ,\0\xC3A\0H@ (\xC0 (\xB8\xF9\v@ -\0\x90AG\r\0 ,\0wA\0H@ (t (l\xF9\v ,\0kA\0N\r\0 (h (`\xF9\v  A\bj6\xBC A\xBCj\x95@ (\xB0" A\xA0jF\x7FA E\rA\v!\0  (\0 \0j(\0\0\0\v A\xE8j\x96 A\xC0j$\0\vA\xA84A\xD04A\xC8\xE3A\0;!\0#!\f\vA\xA84A\xD04A\xC8\xE3A\0;!\0#! A\bj\x98\v A\xE8j\x99\f\vA\xA84A\xD04A\xC8\xE3A\0;!\0#!\v@@@@@A\xA840 F@ \0\n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\bj  A\xBCj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC3 \xB1\0\v@A\xD040 F@ \0\n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\bj  A\xBCj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC0 \xB1\0\vA\xC8\xE30! \0\n!\0  F@ \0 \0(\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\bj  A\xBCj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xE9\f \xB1\0\vA\xA4\xEEA\x006\0A\xCE\0 A\bjA\xA7\f A\xBCj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\vA\0d\0\vA\xE9\f \xB1\0\v \0\v\xD5\x7F#\0Ak"$\0  \0("Auj! \0(\0!\0 Aq@ (\0 \0j(\0!\0\vA\xA4\xEEA\x006\0  6 \0 A\bj  A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0@ \0AG@ (\f!\0 A\x006\f ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v Aj$\0 \0\v!\0 \x8C \0\0\vA\0d\0\v\x97\x7F#\0A\x80k"$\0A\xA4\xEEA\x006\0A\xF3 A\xB0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@\x7F@@@@ AG@A\xA4\xEEA\x006\0 A:\0\xE4A\xF4 A\xD0\0j A\xB0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@@ AG@\x7F@@ ("Ak\0\0\v A\0:\0H A\xE1\xEA\xD1\xFB6D A:\0OA\f\vA\xA4\xEEA\x006\0A\xF6 A\xC4\0j A\0 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r -\0O\v!@@@ (H" A\xFFq"\x07 \xC0A\0H"\b\x1BAk\0\f\f\f\v (D A\xC4\0j \b\x1B(\0\0A\xE1\xEA\xD1\xFBF\r\f\v\v (D A\xC4\0j \b\x1B"\b(\0\0A\xE5\xDC\x95\x93\x07s \b(\0A\xF2\xCE\xA5\x8Bsr\r\n\vA\xA4\xEEA\x006\0A\x90 A<j A\xB0j A\xC4\0j A\xD0\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\n (<"E\r\x07A\xA4\xEEA\x006\0A\xE4 A0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xE4 A$j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (0"6  (46   ($"\x076  ((6A\xA4\xEEA\x006\0  )7\b  )7\0A\xF7 A\xD0\0j A\xB0j A<j A\bj  A\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAF\rA\xA4\xEEA\x006\0A\xF5 \0 A\xD0\0j\rA\xA4\xEE(\0!\bA\xA4\xEEA\x006\0 \bAF\r \x07@ (, \x07\xF9\v E\r\b (8 \xF9\f\b\vA\xA84A\xD04A\xC8\xE3A\0;!\0#!\f\vA\xA84A\xD04A\xC8\xE3A\0;!\0#!\f\vA\xA84A\xD04A\xC8\xE3A\0;!\0#!\f\vA\xA84A\xD04A\xC8\xE3A\0;!\0#! (0!\f\vA\xA84A\xD04A\xC8\xE3A\0;!\0#! \x07E\r\0 (, \x07\xF9\v E\r\0 (8 \xF9\v A<j\x94\f\f\v (\xF8! A\x006\xF8  A\xE8j F\x7FA E\rA\v (\0j(\0\0\0\v@ (@"E\r\0  ("\x07Ak6 \x07\r\0  (\0(\b\0\0 \x90\v \r (H! -\0O"!\x07\v@  \x07 \xC0"A\0H\x1BA\x07F@ (D A\xC4\0j A\0H\x1B"(\0\0A\xE4\xD2\x85\xE3s (\0A\xEC\xDE\x9D\xFBsrE\r (\xF8E\r\f\v (\xF8\r\vA\xA4\xEEA\x006\0A\x91 A\xD0\0j A\xB0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\vA\xA84A\xD04A\xC8\xE3A\0;!\0\f\x07\vA\xA84A\xD04A\xC8\xE3A\0;!\0#!\f\n\vA\xA4\xEEA\x006\0A\xF5 \0 A\xD0\0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v ,\0OA\0H@ (L (D\xF9\v ,\0\x9FA\0H@ (\x9C (\x94\xF9\v@ (\x90"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v ,\0\x8BA\0H@ (\x88 (\x80\xF9\v@ -\0\xD8AG\r\0 ,\0\xBFA\0H@ (\xBC (\xB4\xF9\v ,\0\xB3A\0N\r\0 (\xB0 (\xA8\xF9\v  A\xD0\0j6D A\xC4\0j\x95 (\xF8" A\xE8jG\rA\f\vA\xA84A\xD04A\xC8\xE3A\0;!\0\f\v E\rA\v!  (\0 j(\0\0\0\v A\xB0j\x96 A\x80j$\0\v#!\v ,\0OA\0N\r\0 (L (D\xF9\v A\xD0\0j\x98\v A\xB0j\x99\v@@@@@A\xA840 F@ \0\n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\xD0\0j  A\xC4\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC3 \xB1\0\v@A\xD040 F@ \0\n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\xD0\0j  A\xC4\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC0 \xB1\0\vA\xC8\xE30! \0\n!\0  F@ \0 \0(\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\xD0\0j  A\xC4\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xE9\f \xB1\0\vA\xA4\xEEA\x006\0A\xCE\0 A\xD0\0jA\xA7\f A\xC4\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\vA\0d\0\vA\xE9\f \xB1\0\v \0\v\xD9\x7F#\0A0k"\x07$\0  \0("\bAuj! \0(\0!\0 \bAq@ (\0 \0j(\0!\0\v \x07 6$ \x07 6 \x07 6A\xA4\xEEA\x006\0 \x07 6\f \0 \x07A(j  \x07A j \x07Aj \x07Aj  \x07A\bj@A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0@@@@ \0AG@ \x07(,!\0 \x07A\x006, \x07(\f"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \x07("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \x07("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \x07($"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \x07A0j$\0 \0\v!\0 \x07A\bj\x8C \x07Aj\x8C \x07Aj\x8C \x07A j\x8C \0\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\v\xE2	\x7F#\0A\xD0\0k"$\0A\xA4\xEEA\x006\0A\xE1 \0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@ AF\r\0 @A\xA4\xEEA\x006\0A\xE2 A@k \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (@"6  (D6A\xA4\xEEA\x006\0  )7\bA\x92 Aj A\bj \x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0A\xF8 \0 Aj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  A4j6L A\xCC\0j\x8E E\r (H \xF9\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!  A4j6L A\xCC\0j\x8E\v E\r (H \xF9\f\vA\xA4\xEEA\x006\0A\xE4 A@k \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0  (@"6  (D6A\xA4\xEEA\x006\0  )7\0A\x8F Aj  \x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0A\xF8 \0 Aj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  A4j6L A\xCC\0j\x8E E\r (H \xF9\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!  A4j6L A\xCC\0j\x8E\v E\r (H \xF9\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\v@@@@@A\xA840 F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 Aj  A\xCC\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC3 \xB1\0\v@A\xD040 F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 Aj  A\xCC\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC0 \xB1\0\vA\xC8\xE30! \n!  F@  (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 Aj  A\xCC\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xE9\f \xB1\0\vA\xA4\xEEA\x006\0A\xCE\0 AjA\xA7\f A\xCC\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\vA\0d\0\vA\xE9\f \xB1\0\v \0\v A\xD0\0j$\0\v\xD7\x7F#\0Ak"$\0  \0("Auj! \0(\0!\0 Aq@ (\0 \0j(\0!\0\vA\xA4\xEEA\x006\0  6 \0 A\bj   A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0@ \0AG@ (\f!\0 A\x006\f ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v Aj$\0 \0\v!\0 \x8C \0\0\vA\0d\0\v\xA7|\x7F#\0A@j"$\0A\xA4\xEEA\x006\0A\xF9 Aj \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@ AG@A\xA4\xEEA\x006\0 Aj\x9E!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@A\xA4\xEEA\x006\0  98A\xFA \0 A8j\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\vA\xA84A\xD04A\xC8\xE3A\0;!\0#!  A,j6 Aj\x8E\f\vA\xA84A\xD04A\xC8\xE3A\0;!\0#!\v@@@A\xA840 F@ \0\n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 Aj  Aj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC3 \xB1\0\v@A\xD040 F@ \0\n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 Aj  Aj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC0 \xB1\0\vA\xC8\xE30! \0\n!\0  F@ \0 \0(\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 Aj  Aj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xE9\f \xB1\0\vA\xA4\xEEA\x006\0A\xCE\0 AjA\xA7\f Aj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\vA\0d\0\v  A,j6 Aj\x8E A@k$\0\vA\xE9\f \xB1\0\v \0\v\xF2\b\x7F~|#\0A\x80k"$\0@@@@@@@ ("Ak\0\0\vA\xA4\xEEA\x006\0A\xFB A\0 !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \xADB\x80\x80\x80\x80\x84!\x07\v@@ ("Ak\0\0\vA\xA4\xEEA\x006\0A\xFB A\0 !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \xADB\x80\x80\x80\x80\x84!\b\vA\xA4\xEEA\x006\0A\xF9 A\xC8\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xF9 A j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  \b7  \x077A\xA4\xEEA\x006\0  \x077\b  \b7\0A\xF1\0 A\xC8\0j A j A\bj !	A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@A\xA4\xEEA\x006\0  	9pA\xFA \0 A\xF0\0j\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\vA\xA84A\xD04A\xC8\xE3A\0;!#!  A<j6| A\xFC\0j\x8E\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\v  A<j6| A\xFC\0j\x8E  A\xE4\0j6  A j\x8E A\x80j$\0\vA\xA84A\xD04A\xC8\xE3A\0;!#!\v  A\xE4\0j6  A j\x8E\v@@@@@A\xA840 F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A j  A\xFC\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC3 \xB1\0\v@A\xD040 F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A j  A\xFC\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC0 \xB1\0\vA\xC8\xE30! \n!  F@  (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A j  A\xFC\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xE9\f \xB1\0\vA\xA4\xEEA\x006\0A\xCE\0 A jA\xA7\f A\xFC\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\vA\0d\0\vA\xE9\f \xB1\0\v \0\v\xD7\x7F#\0A0k"$\0  \0("\x07Auj! \0(\0!\0 \x07Aq@ (\0 \0j(\0!\0\v  6$  6  6A\xA4\xEEA\x006\0  6\f \0 A(j  A j Aj Aj A\bjA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0@@@@ \0AG@ (,!\0 A\x006, (\f"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v ($"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A0j$\0 \0\v!\0 A\bj\x8C Aj\x8C Aj\x8C A j\x8C \0\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\v\xEE\x07\x7F|#\0A\xD0\0k"$\0 (!A\xA4\xEEA\x006\0A\xB9A\xFC\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@ AG@A\xA4\xEEA\x006\0  64A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07  6L A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\n (L!\vA\xA4\xEEA\x006\0A\xE7 A\0 A\xC8\0j!\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (L"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0 A\x0068 B\x0070A\xFC A0j \b\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r@@@@ \b@ A$j!	A\0!@ (!@A\x98\xEA-\0\0Aq@A\x94\xEA(\0!\f\vA\xA4\xEEA\x006\0A\xBFAA\x90\xCF\0A!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\x98\xEAA:\0\0A\x94\xEA 6\0\v  6HA\xA4\xEEA\x006\0 A\x006DA\xC0 A\0A\0 A\xC4\0j A\xC8\0j4!\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  \n\xFC"6@ (D"@A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	\vA\xA4\xEEA\x006\0A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6 A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\vA\xA84A\xD04A\xC8\xE3A\0;!#! A<j\x8C\f\f\vA\xA4\xEEA\x006\0A\xF9 A\bj \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r@ (4" (8F@A\xA4\xEEA\x006\0A\xFD A0j A\bj\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (0!\f\v (0" A(lj" ( 6  )7  )7\b  )\b7\0 ($!\x07 A\x006$  \x076 ((!\x07 A\x006(  \x076  (,!\x07 A\x006,  \x076$ A(j!\v   kA(m64  	6H A\xC8\0j\x8E A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\n\v Aj" \bG\r\0\v\vA\xA4\xEEA\x006\0A\xFE A\bj A0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\xA84A\xD04A\xC8\xE3A\0;!#!\f	\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\b\vA\xA84A\xD04A\xC8\xE3A\0;!#! \x8C\f\x07\vA\xA84A\xD04A\xC8\xE3A\0;!#!  	6H A\xC8\0j\x8E \x8C\f\vA\xA4\xEEA\x006\0A\xF8 \0 A\bj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@  A$j6H A\xC8\0j\x8E (0"@  " (4"@  A(lj!@  A\fk6\b A\bj\x8E  A(k"G\r\0\v (0!\v kA(m64 (8 \xF9\v A\xD0\0j$\0\vA\xA84A\xD04A\xC8\xE3A\0;!#!  A$j6H A\xC8\0j\x8E\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\x07\vA\0d\0\vA\0d\0\vA\0d\0\vA\xA84A\xD04A\xC8\xE3A\0;!#!\v#\0Ak"$\0 A0j"(\0"@  "\0 ("\x07@ \0 \x07A(lj!\0@  \0A\fk6\f A\fj\x8E  \0A(k"\0G\r\0\v (\0!\0\v \0kA(m6 (\b \0\xF9\v Aj$\0\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! A\xC8\0j\x8C\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! A0j\x8C\v@@@@@A\xA840 F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\bj  !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC3 \xB1\0\v@A\xD040 F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\bj  !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC0 \xB1\0\vA\xC8\xE30! \n!  F@  (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\bj  !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xE9\f \xB1\0\vA\xA4\xEEA\x006\0A\xCE\0 A\bjA\xA7\f !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\vA\0d\0\vA\xE9\f \xB1\0\v \0\vA\0d\0\v&\0#\0Ak"$\0  M9\b \0 A\bj\xBE Aj$\0\vU\x7F#\0Ak"$\0  \0("Auj! \0(\0!\0 A\bj   Aq\x7F (\0 \0j(\0 \0\v\r\0 (\f!\0 Aj$\0 \0\v\xDC\x7F#\0A\xC0k"$\0A\xA4\xEEA\x006\0A\xEE A\xD0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@@@\x7F@@@@@@@@@@@@ ("Ak\0\0\v A\0:\0\xC8 A\xE1\xEA\xD1\xFB6\xC4 A:\0\xCF\f\vA\xA4\xEEA\x006\0A\xF6 A\xC4j A\0 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\xE1 \0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\bA\xA4\xEEA\x006\0A\xE1 \0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r\b E\r\x07 E\r\x07A\xA4\xEEA\x006\0A\xE2 A\xB8j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xE2 A\xACj \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (\xB8"6@  (\xBC6D  (\xAC"68  (\xB06<A\xA4\xEEA\x006\0  )@7  )87\bA\xFF A\xC8\0j Aj A\bj  A\xC4j A\xD0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xF5 \0 A\xC8\0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ,\0\x97A\0H@ (\x94 (\x8C\xF9\v@ (\x88"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v ,\0\x83A\0H@ (\x80 (\xF8\xF9\v@ -\0\xD0AG\r\0 ,\0\xB7A\0H@ (\xB4 (\xAC\xF9\v ,\0\xABA\0N\r\0 (\xA8 (\xA0\xF9\v  A\xC8\0j6\xBC A\xBCj\x95 @ (\xB4 \xF9\v E\r (\xC0 \xF9\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\n\vA\xA84A\xD04A\xC8\xE3A\0;\f\x07\vA\xA84A\xD04A\xC8\xE3A\0;!#! (\xB8!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! A\xC8\0j\x98\v E\r\0 (\xB4 \xF9\v E\r (\xC0 \xF9\f\v  rE@A\xA4\xEEA\x006\0A\xE4 A\xB8j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@ AG@A\xA4\xEEA\x006\0A\xE4 A\xACj \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (\xB8"6@  (\xBC6D  (\xAC"68  (\xB06<A\xA4\xEEA\x006\0  )@7   )87A\xAB A\xC8\0j A j Aj  A\xC4j A\xD0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xF5 \0 A\xC8\0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ,\0\x97A\0H@ (\x94 (\x8C\xF9\v@ (\x88"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v ,\0\x83A\0H@ (\x80 (\xF8\xF9\v@ -\0\xD0AG\r\0 ,\0\xB7A\0H@ (\xB4 (\xAC\xF9\v ,\0\xABA\0N\r\0 (\xA8 (\xA0\xF9\v  A\xC8\0j6\xBC A\xBCj\x95 @ (\xB4 \xF9\v E\r\r (\xC0 \xF9\f\r\vA\xA84A\xD04A\xC8\xE3A\0;\f\x07\vA\xA84A\xD04A\xC8\xE3A\0;!#! (\xB8!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! A\xC8\0j\x98\v E\r\0 (\xB4 \xF9\v E\r (\xC0 \xF9\f\vA\xA4\xEEA\x006\0A\xE2 A\xB8j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@ AG@A\xA4\xEEA\x006\0A\xE2 A\xACj \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  (\xB8"6@  (\xBC6D  (\xAC"68  (\xB06<A\xA4\xEEA\x006\0  )@70  )87(A\xFF A\xC8\0j A0j A(j  A\xC4j A\xD0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xF5 \0 A\xC8\0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ,\0\x97A\0H@ (\x94 (\x8C\xF9\v@ (\x88"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v ,\0\x83A\0H@ (\x80 (\xF8\xF9\v@ -\0\xD0AG\r\0 ,\0\xB7A\0H@ (\xB4 (\xAC\xF9\v ,\0\xABA\0N\r\0 (\xA8 (\xA0\xF9\v  A\xC8\0j6\xBC A\xBCj\x95 @ (\xB4 \xF9\v E\r\f (\xC0 \xF9\f\f\vA\xA84A\xD04A\xC8\xE3A\0;\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! (\xB8!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\f\vA\xA84A\xD04A\xC8\xE3A\0;!#! A\xC8\0j\x98\v E\r\0 (\xB4 \xF9\v E\r (\xC0 \xF9\f\vA\xA84A\xD04A\xC8\xE3A\0;\v!#!\v ,\0\xCFA\0N\r\0 (\xCC (\xC4\xF9\v A\xD0j\xF2\f\vA\xA84A\xD04A\xC8\xE3A\0;!#!\v@@@@@A\xA840 F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\xC8\0j  A\xC4j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC3 \xB1\0\v@A\xD040 F@ \n" (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\xC8\0j  A\xC4j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC0 \xB1\0\vA\xC8\xE30! \n!  F@  (\0(\b\0!A\xA4\xEEA\x006\0A\xCE\0 A\xC8\0j  A\xC4j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xE9\f \xB1\0\vA\xA4\xEEA\x006\0A\xCE\0 A\xC8\0jA\xA7\f A\xC4j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v!A\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\vA\0d\0\vA\xE9\f \xB1\0\v \0\v ,\0\xCFA\0H@ (\xCC (\xC4\xF9\v@ -\0\xACAG\r\0 ,\0\xABA\0N\r\0 (\xA8 (\xA0\xF9\v@ -\0\x9CAG\r\0 (\x90"E\r\0 A\x006\x94 (\x98 \xF9\v@ -\0\xFCAG\r\0 ,\0\xFBA\0N\r\0 (\xF8 (\xF0\xF9\v@ -\0\xE8AG\r\0 (\xE0" A\xD0jF\x7FA E\rA\v!  (\0 j(\0\0\0\v A\xC0j$\0\v\xFE\b\x7F#\0A0k"$\0 \0A\0:\0, \0A\0:\0  \0A\0:\0 \0A\0:\0\0@@@@@@@ ("Ak\0\0\vA\xA4\xEEA\x006\0A\xB9A\xF2\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@ AG@A\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@  6 A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! Aj\x8C\f	\v (!\v@ Ak\0\0\vA\xA4\xEEA\x006\0A\xF6 Aj A\0 AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0A j! \0-\0,AG\r \0,\0+A\0H@ \0(( \0( \xF9\v  ( 6\b  )7\0\f\v!\f\v!\f\v  ( 6\b  )7\0 \0A:\0,\v (!A\xA4\xEEA\x006\0A\xB9A\x97\r\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@ AG@A\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6\f A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\n\v@@ Ak\0\0\vA\xA4\xEEA\x006\0AA\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6 B\x007 A\xC0\xCA\x006\0@ A	I\r\0A\xA4\xEEA\x006\0A\x80 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0! A\fj\x8C \xF9\f\v  (Aj6 A\fj!@ \0-\0AF@  6   6 A\xBC\xCB\x006  Aj6( Aj \0V (("\0 AjF\x7FA \0E\rA\v! \0 \0(\0 j(\0\0\0\f\v \0A:\0 \0 6\b \0 6 \0A\xBC\xCB\x006\0 \0 \x006\v  ("\0Ak6 \0E@  (\0(\b\0\0 \x90\v (\f!\v A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\rA\0d\0\v!\f\v!\v A\bj\x8C\f\v ("\0A	I\r\0A\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\v A0j$\0\v! Aj\x8C\v Aj\x8C\v \0\x90 \0\vA\0d\0\vA\0d\0\v\xC3\x7F#\0A k"$\0 \0(!\0A\xC8\f.!A\xA4\xEEA\x006\0  6\bA\xBD \0 \v!\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  \x006 A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v!\0 Aj\x8C \0\0\v@@\x7F@@ \0Ak\0\0\vA\xA4\xEEA\x006\0A\xB9A\xA9\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@ AG@A\xA4\xEEA\x006\0  6\bA\xBD \0 \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6 A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b\vA\0!@@ Ak\0\0\vA\xA4\xEEA\x006\0A\xF6 Aj A\0 AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r@@@ ,\0A\0N"\r\0 (\bA\fG\r\0 (")\0\0B\xC6\xD8\xBD\x8B\xC6\xCE\x8D\x9A\xC1\0\x85 5\0\bB\xF2\xE4\x85\xCB\x07\x85\x84P!\f\v \r\v (\f (\xF9\v (!\v A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v!\0\f\v!\0 Aj\x8C\f\v!\0 Aj\x8C\v Aj\x8C \0\0\vA \r\vA\0\v! \0A	O@A\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\v A j$\0 \vA\0d\0\vA\0d\0\v\x91\x7F|#\0A k"$\0 (!A\xFC.!A\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6 A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v!\0 Aj\x8C \0\0\vA\xA4\xEEA\x006\0A\xE7 A\0 A\fj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@@@ ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0A\x006\b \0B\x007\0@@@@ E\r\0 A\x80\x80\x80\x80O\r At"\x91! \0 6\b \0 6\0 @ A\0 \xFC\v\0\v \0 Au6@A\xF8\xE9-\0\0Aq@A\xF4\xE9(\0!\f\vA\xA4\xEEA\x006\0A\xBFAA\xA4\xCE\0A!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xF8\xE9A:\0\0A\xF4\xE9 6\0\v  6  6A\xA4\xEEA\x006\0 A\x006A\xC0 A\0A\0 Aj Aj4!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  \x07\xFC"6 ("@A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b\vA\xA4\xEEA\x006\0A\x81 A\xD0	 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A	I\r\0A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\b\v A j$\0\v!\f\v! A\fj\x8C\v \0A\x006 \xF9 \0\vA\0d\0\vO\0\v!\0 A\fj\x8C \0\0\vA\0d\0\vA\0d\0\v\x84	\x7F|#\0A0k"$\0 \0+6A\xA4\xEEA\x006\0A\x82 \0A\xBE A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@ AF\r\0A\xA4\xEEA\x006\0A\x83 \0A\x8D A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x83 \0A\xBC A\fjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x83 \0A\xC2 AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xAC*!\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@  \b6 ("E\r (" A0lj!\n@@@@@@@@@@@A\xA4\xEEA\x006\0A\xAD*!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@ AG@A\xA4\xEEA\x006\0  6 A\x84 AjA\x84 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\x85 AjA\xED A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\x85 AjA\x8C AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xAC*!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  \x076\f ("@ (" Atj!	@A\xA4\xEEA\x006\0A\xAD*!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6,A\x86 A(jA\xFB A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xAF A(jA\x9E A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xB4 \x07A\x83 A(jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (,"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v Aj" 	G\r\0\v\vA\xA4\xEEA\x006\0 ( !A\xB9A\xF9	\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6,A\xBA   \x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A(j\x8C\f\v\v!\f\v!\f\n\v!\f	\v!\f\x07\v! A(j\x8C\f\vA\xA4\xEEA\x006\0A\x87  A$j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0 ( !A\xB9A\x96\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6,A\xA4\xEEA\x006\0A\xBA   (A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A(j\x8C\f\v ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	\vA\xA4\xEEA\x006\0A\xB4 \bA\x83 AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 \x07A	O@A\xA4\xEEA\x006\0A\xA9 \x07\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\n\v ( "A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v\v A0j" \nG\r\f\r\v\v!\f\v!\f\v!\v \x8C\v A\bj\x8C\v Aj\x8C\f\x07\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\v!\f\v!\f\v \0(!A\xA4\xEEA\x006\0A\xB9A\xD0\v\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AF\r\0A\xA4\xEEA\x006\0  6,A\xBA   \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@ AG@@ A	I\r\0A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v@@@@@ ($E@A\xA4\xEEA\x006\0A\x88A\xA0\b\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6  A\x006  6\0 A\x006$A\xA4\xEEA\x006\0  A$j6,  6(A\x89 A\bj A(j AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! Aj\x8C\f\r\vA\xA4\xEEA\x006\0A\x88A\xA0\b\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6  ( ! ($!\x07@A\xE8\xE9-\0\0Aq@A\xE4\xE9(\0!\f\vA\xA4\xEEA\x006\0A\xBFAA\xEC\xCD\0A!A\xA4\xEE(\0!	A\xA4\xEEA\x006\0 	AF\r	A\xE8\xE9A:\0\0A\xE4\xE9 6\0\v  6,  \x076(A\xA4\xEEA\x006\0 A\x006\0A\xC0  A\0  A(j4!\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b  \v\xFC6\f (\0"@A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07\v A	I\r\0A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07\v \0(!A\xA4\xEEA\x006\0A\xB9A\xEB\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6,A\xA4\xEEA\x006\0A\xBA   (\fA\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A(j\x8C\f\v (\f"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	\vA\xA4\xEEA\x006\0A\x83 \0A\xE1\r A,jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\n -\0<AG\rA\xA4\xEEA\x006\0A\xB6 \0A\xF2 A0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\n\v!\f\n\v!\v A\bj\x8C\f\b\v -\0HAF@A\xA4\xEEA\x006\0A\xB3 \0A\xD4 A@kA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07\v ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A0j$\0\v! A(j\x8C\f\vA\0d\0\vA\0d\0\v! Aj\x8C\f\vA\0d\0\vA\0d\0\v!\v Aj\x8C\v \0\x8C \0\v\x91\x7F|#\0A k"$\0 (!A\xFC.!A\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6 A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v!\0 Aj\x8C \0\0\vA\xA4\xEEA\x006\0A\xE7 A\0 A\fj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@@@ ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0A\x006\b \0B\x007\0@@@@ E\r\0 A\x80\x80\x80\x80O\r At"\x91! \0 6\b \0 6\0 @ A\0 \xFC\v\0\v \0 Au6@A\x88\xE9-\0\0Aq@A\x84\xE9(\0!\f\vA\xA4\xEEA\x006\0A\xBFAA\xB8\xC8\0A!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\x88\xE9A:\0\0A\x84\xE9 6\0\v  6  6A\xA4\xEEA\x006\0 A\x006A\xC0 A\0A\0 Aj Aj4!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  \x07\xFC"6 ("@A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b\vA\xA4\xEEA\x006\0A\x81 A\xD0	 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A	I\r\0A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\b\v A j$\0\v!\f\v! A\fj\x8C\v \0A\x006 \xF9 \0\vA\0d\0\vO\0\v!\0 A\fj\x8C \0\0\vA\0d\0\vA\0d\0\vB\x7F#\0Ak"$\0 (\0! ,\0\v!  \x006    A\0H\x1B6\0A\xD4\xE6A\xB4\xCE\0 <\xE1\0\v\xBB\x7F|#\0Ak"$\0A\xF0\xE9-\0\0AqE@AA\x9C\xCE\0A2!A\xF0\xE9A:\0\0A\xEC\xE9 6\0\v ("A	O@ 7\v  6\b A\x006A\xEC\xE9(\0 \0  Aj A\bj3!@ ("E\r\0A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v Aj$\0 \xFC\v\xE3\f\x7F#\0A\xD0\0k"$\0@@@@ ("Ak\0\0\v A\0:\0, A\0:\0 A\xA4\xEEA\x006\0A\x9D \0 A j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ -\0,AG\r ,\0+A\0N\r (( ( \xF9\f\v! -\0,AG\r ,\0+A\0N\r (( ( \xF9\f\v ?@ A@k (A\0 \xBBA\xA4\xEEA\x006\0  (H6  )@7 B\x007@ A\x006H A:\0A\x9D \0 Aj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@@ -\0AG\r\0 ,\0\x1BA\0N\r\0 ( (\xF9\v ,\0KA\0N\r (H (@\xF9\f\v!@ -\0AG\r\0 ,\0\x1BA\0N\r\0 ( (\xF9\v ,\0KA\0N\r (H (@\xF9 \0\v (!A\xA4.!A\xA4\xEEA\x006\0  6DA\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@ AG@  6\f@ A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\f!\v Ak\vA\0d\0\v! A@k\x8C \0\v A\0:\0L A\0:\0@A\xA4\xEEA\x006\0A\x9D \0 A@k\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ -\0LAG\r ,\0KA\0N\r (H (@\xF9\f\v! -\0LAG\r ,\0KA\0N\r (H (@\xF9\f\vA\xA4\xEEA\x006\0A\xF6 A0j A\0 A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@  (86H  )07@ B\x0070 A\x0068A\xA4\xEEA\x006\0 A:\0LA\x9D \0 A@k\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@@ -\0LAG\r\0 ,\0KA\0N\r\0 (H (@\xF9\v ,\0;A\0N\r (8 (0\xF9\f\v!@ -\0LAG\r\0 ,\0KA\0N\r\0 (H (@\xF9\v ,\0;A\0N\r (8 (0\xF9\f\v!\v A\bj\x8C \0\v@ (\f"A	I\r\0A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\vA\xA4\xEEA\x006\0A\x8A A\x90\b \0AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AF\r\0A\xA4\xEEA\x006\0A\x8A A\x80\b \0AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x8A A\xFA \0A jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x8A A\x8D \0A(jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x8A A\xD8\v \0A0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x8A A\xD8\r \0A8jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x8A A\x87\n \0A@kA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x8A A\x8B \0A\xC8\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x8A A\x98 \0A\xD0\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x8A A\xE5\v \0A\xD8\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v! \0,\0\vA\0N\r\0 \0(\b \0(\0\xF9 \0\v \0\v A\xD0\0j$\0\v\x8B\x7F \0 (6 \0 )\b7\b \0 )\x007\0 \0Aj\x9E \0 (6 \0 (6 \0 (6 A\x006 B\x007 \0( "@ \0A\x006$ \0(( \xF9 \0A\x006( \0B\x007 \v \0 ( 6  \0 ($6$ \0 ((6( A\x006( B\x007  \0 (,6, A0j! \0A0j!@ \0-\0<" -\0<F@ E\r \0,\0;A\0H@ \0(8 \0(0\xF9 A\x006\b B\x007\0\v  (\b6\b  )\x007\0 A\0:\x000 A\0:\0;\f\v @ \0,\0;A\0H@ \0(8 \0(0\xF9\v \0A\0:\0<\f\v  (\b6\b  )\x007\0 B\x007\0 A\x006\b \0A:\0<\v \0 -\0H:\0H \0 )@7@\v\xCE>\x7F|#\0A\xF0\0k"$\0 \0A\0:\0H \0A\0:\0@ \0A\0:\0< \0A\0:\x000 \0B\x007 \0B\x007 \0B\x007$ (!A\xA4\xEEA\x006\0A\xB9A\xBE\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@ AG@A\xA4\xEEA\x006\0  6,A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@@@@@@@@@@@@@@@@@@@@@ AG@  6@ A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (!\vA\xA4\xEEA\x006\0A\x8B A\0 !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 9\0 ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (!A\xA4\xEEA\x006\0A\xB9A\x8D\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6,A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6 A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (!\vA\xA4\xEEA\x006\0A\xFB A\0 !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6\b ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (!A\xA4\xEEA\x006\0A\xB9A\xBC\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x1BA\xA4\xEEA\x006\0  6,A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6 A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (!\vA\xA4\xEEA\x006\0A\xFB A\0 !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6\f ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (!A\xA4\xEEA\x006\0A\xB9A\xC2\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6,A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07  6 A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07 (!\vA\xA4\xEEA\x006\0A\xFB A\0 !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6 ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (!A\xA4\xEEA\x006\0A\xB9A\xE1\r\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6,A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	  6 A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	 (!\vA\xA4\xEEA\x006\0A\xFB A\0 !A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6, ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\r\v (!A\xA4\xEEA\x006\0A\xB9A\xD0\v\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6,A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\n  6d A	I\r\vA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\vA\0d\0\vA\0d\0\v! A(j\x8C\f!\vA\0d\0\v! A(j\x8C\f\vA\0d\0\v! A(j\x8C\f\vA\0d\0\v! A(j\x8C\f\x1B\vA\0d\0\v! A(j\x8C\f\v! A(j\x8C\f\vA\xA4\xEEA\x006\0A\xB9A\xFC\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\bA\xA4\xEEA\x006\0  6,A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6 A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (!\vA\xA4\xEEA\x006\0A\xE7 A\0 !\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07@ ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\x8B \0Aj" \n\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07 \nE\r A@k!\v@@@@@@@@ (d!@@@@@@@A\x98\xEA-\0\0Aq@A\x94\xEA(\0!\f\vA\xA4\xEEA\x006\0A\xBFAA\x90\xCF\0A!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\x98\xEAA:\0\0A\x94\xEA 6\0\v  6(A\xA4\xEEA\x006\0 A\x006hA\xC0 A\0A\0 A\xE8\0j A(j4!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0  \xFC"6@@@@@@@@@@@@@@@@@@@@@ (h"@A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6\\ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! \x8C\f;\v \vB\x007 \vB\x007\b \vB\x007\0A\xA4\xEEA\x006\0A\xB9A\x84\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@ AG@  6l@ A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (l!\vA\xA4\xEEA\x006\0A\xFB A\0 A\xE8\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x1B  6( (l"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\n\vA\xA4\xEEA\x006\0A\xB9A\xED\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6l A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (l!\vA\xA4\xEEA\x006\0A\x8B A\0 A\xE8\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  90 (l"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v\vA\xA4\xEEA\x006\0A\xB9A\x8C\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6l A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (l!\vA\xA4\xEEA\x006\0A\x8B A\0 A\xE8\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  98 (l"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\vA\xA4\xEEA\x006\0A\xB9A\xF9	\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6$ A	I\r\x07A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\x07A\0d\0\vA\0d\0\v! \x8C\f%\vA\0d\0\v! \x8C\f#\vA\0d\0\v! \x8C\f!\v! \x8C\f \vA\xA4\xEEA\x006\0A\xB9A\xFC\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\rA\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@ AG@  6l@ A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (l!\vA\xA4\xEEA\x006\0A\xE7 A\0 A\xE8\0j!\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (l"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\n\v \b (HM\r \bA\x80\x80\x80\x80I\rA\xA4\xEEA\x006\0A\x8CA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\vA\0d\0\v! \x8C\f!\vA\xA4\xEEA\x006\0 (D!A \bAt\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (@! At"@   \xFC\n\0\0\v  \b6H  6@ E\r \xF9\f\v \bE\r\vA\0!@@@@@ ($!@A\x98\xEA-\0\0Aq@A\x94\xEA(\0!\f\vA\xA4\xEEA\x006\0A\xBFAA\x90\xCF\0A!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\x98\xEAA:\0\0A\x94\xEA 6\0\v  6\0A\xA4\xEEA\x006\0 A\x006A\xC0 A\0A\0 Aj 4!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0  \xFC"6l ("@A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v\vA\xA4\xEEA\x006\0A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6 A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A\xE8\0j\x8C\f$\vA\xA4\xEEA\x006\0A\xB9A\xFB\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0@@@ \x07AG@  6l@ A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (l!\vA\xA4\xEEA\x006\0A\x8B A\0 A\xE8\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\bA\xA4\xEEA\x006\0A\xB9A\x9E\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	A\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r  6 A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (!\vA\xA4\xEEA\x006\0A\x8B A\0 Aj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f\vA\0d\0\v! \x8C\f\vA\0d\0\v! \x8C\f\v (@!@ (D" (HG@  Atj"\x07 9\b \x07 9\0\f\v Aj"\fA\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\x8CA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r0\f\v@A\xFF\xFF\xFF\xFF\0 At"\x07 \f \x07 \fK\x1B A\xFF\xFF\xFF?O\x1B"\rE@A\0!\x07\f\v \rA\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\xE9A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r1\f\vA\xA4\xEEA\x006\0A \rAt\0!\x07A\xA4\xEE(\0!	A\xA4\xEEA\x006\0 	AF\r\v \x07 At"	j" 9\b  9\0 	@ \x07  	\xFC\n\0\0\v  \r6H  \f6D  \x076@ @ \xF9\v \x07!\v   Atj (@kAjAu6D ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v (l"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\r\v A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \b Aj"G\r\f\x1B\v\v!\f!\v!\f\r\v!\f\v\v!\f\n\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\v! Aj\x8C\v A\xE8\0j\x8C\v Aj\x8C\f\v! A\xE8\0j\x8C\f\v!\f\v!\f\v! A\xE8\0j\x8C\f\v!\f\v! A\xE8\0j\x8C\f\r\v!\f\f\v! A\xE8\0j\x8C\f\v\v!\f\n\v!\f$\v (\\!\vA\xA4\xEEA\x006\0A\xB9A\x96\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6lA\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6 A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A\xE8\0j\x8C\f\x07\vA\xA4\xEEA\x006\0A\xE4  Aj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (L"@ A\x006P (T \xF9\v  (\x006L  )7P ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	\v \0(" \0(G\rA\xA4\xEEA\x006\0A\x9B  A(j\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f\v (\0 A0lj" )87  )07\b  )(7\0 (@! A\x006@  6 (D! A\x006D  6 (H! A\x006H  6  (L! A\x006L  6$ (P! A\x006P  6( (T! A\x006T  6, A0j!\v \0  \0(kA0m6 ($"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07\v (L"@ A\x006P (T \xF9\v (@"@ A\x006D (H \xF9\v A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b\v Aj" \nG\r\f\v\v!\f\v! Aj\x8C\v A j\x8C\v A(j\x9A A\xD8\0j\x8C\f\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\v\0\v!\f\v! \x8C\f\v!\f\r\v!\f\r\v! \x8C\f\f\v!\f\v\v! \x8C\f\n\v!\f	\v! \x8C\f\b\v!\f\x07\v! \x8C\f\v!\f\v! \x8C\f\v!\f\v (!A\xA4\xEEA\x006\0A\xB9A\xEB\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@@ AG@A\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6l A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! \x8C\f\r\vA\xA4\xEEA\x006\0A\xE2 A(j A\xE8\0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0( "@ \0A\x006$ \0(( \xF9\v \0 ((6  \0 (,6$ \0 (06( (l"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b\v (!A\xA4\xEEA\x006\0A\xB9A\xF2\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6,A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@  6 A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A(j\x8C\f\v (!\v@ Ak\0\0\vA\xA4\xEEA\x006\0A\xF6 A(j A\0 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0A0j! \0-\0<AG\r \0,\0;A\0H@ \0(8 \0(0\xF9\v  (06\b  )(7\0\f\v!\f\v\v! A\xE8\0j\x8C\f\n\v!\f	\v!\f\v  (06\b  )(7\0 \0A:\0<\v (!A\xA4\xEEA\x006\0A\xB9A\xD4\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@ AG@A\xA4\xEEA\x006\0  6,A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6l A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	\v@@ Ak\0\0\vA\xA4\xEEA\x006\0A\x8B A\0 A\xE8\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0A:\0H \0 9@ (l!\v A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v!\f\v! A\xE8\0j\x8C\f\v ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (d"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A\xF0\0j$\0\v! A(j\x8C\v \x8C\f\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\v! A(j\x8C\v A\xE0\0j\x8C\v \0\x8F \0\vA\0d\0\v\xB8\x7F|#\0A\xD0\0k"$\0 \0A\0:\0, \0A\0:\0  \0A\0:\0 \0A\0:\0 \0A\0:\0\b \0A\0:\0\0@@@@@@@@@@ ("Ak\0\0\vA\xA4\xEEA\x006\0A\xB9A\x8C\f\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@ AG@A\xA4\xEEA\x006\0  6DA\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@  64 A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A@k\x8C\f\v (4!\v@@ Ak\0\0\vA\xA4\xEEA\x006\0A\x8B A\0 A0j!\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0A:\0\b \0 \b9\0\v (!A\xA4\xEEA\x006\0A\xB9A\x95\n\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6DA\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6, A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v!\f\v\v!\f	\v! A@k\x8C\f\b\v@ Ak\0\0\vA\xA4\xEEA\x006\0A\xB9A\xFC\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@A\xA4\xEEA\x006\0  6DA\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@ AG@  6 @ A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ( !\vA\xA4\xEEA\x006\0A\xE7 A\0 Aj!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	 ( "A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A\x006$ B\x007 \x07E\r\r \x07A\x80\x80\x80\x80I\rA\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\vA\0d\0\v! A@k\x8C\f\vA\xA4\xEEA\x006\0A \x07At\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0  \x076$  6A\0!@@ (,!@A\x98\xEA-\0\0Aq@A\x94\xEA(\0!\f\vA\xA4\xEEA\x006\0A\xBFAA\x90\xCF\0A!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\x98\xEAA:\0\0A\x94\xEA 6\0\v  6@A\xA4\xEEA\x006\0 A\x006LA\xC0 A\0A\0 A\xCC\0j A@k4!\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0  \b\xFC"6< (L"@A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6\f@ A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\f!\vA\xA4\xEEA\x006\0A\x8B A\0 A\bj!\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\f	\vA\0d\0\v! A8j\x8C\f\b\v  \b9  ( ( "Atj"68 ($!  Aj6H  Aj6D  A8j6@ \x7F  G@  \b9\0 A\bj\f\vA\xA4\xEEA\x006\0A\xD7 A@k\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07 (8\v (kAu6  (\f"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \x07 Aj"G\r\f\v\v\v!\f\v!\f\vA\0d\0\vA\0d\0\vA\0d\0\v! A\bj\x8C\v ("E\r\b A\x006  ($ \xF9\f\b\v! Aj\x8C\f\x07\v!\f\v!\f\v \0-\0AG\r\0 \0("@ \0( \xF9\v \0 (6 \0 ( 6 \0 ($6\f\v \0 (6 \0 ( 6 ($! \0A:\0 \0 6\v (!A\xA4\xEEA\x006\0A\xB9A\xB5\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@ AG@A\xA4\xEEA\x006\0  6DA\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6  A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v@ Ak\0\0\vA\xA4\xEEA\x006\0A\xF6 A@k A\0 AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0A j! \0-\0,AG\r \0,\0+A\0H@ \0(( \0( \xF9\v  (H6\b  )@7\0\f\v!\f\v! Aj\x8C\f\v  (H6\b  )@7\0 \0A:\0,\v ( !\v A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\v (,"\0A	O@A\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\x07\v (4"\0A	I\r\0A\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\x07\v A\xD0\0j$\0\v! A@k\x8C\v A(j\x8C\v A0j\x8C\v \0\x97 \0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\v\xB5	\x7F#\0A k"$\0 \0+6A\xA4\xEEA\x006\0A\xAC*!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@@@@@ AG@  6 ("@ (\0" A\xF8\0lj!@A\xA4\xEEA\x006\0A\x8C Aj \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xB4 A\x83 AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A\xF8\0j" G\r\0\v\v \0(!A\xA4\xEEA\x006\0A\xB9A\xFF	\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6A\xBA   A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v!\f	\v!\f\x07\v! Aj\x8C\f\v@ -\0\x88AF@A\xA4\xEEA\x006\0A\x8C A\bj Aj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!\f\x07\v A6\f\v \0(!A\xA4\xEEA\x006\0A\xB9A\xBA\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6A\xA4\xEEA\x006\0A\xBA   (\fA\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! Aj\x8C\f\v (\f"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	\vA\xA4\xEEA\x006\0A\xB0 \0A\xFB\f A\x90jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x8D \0A\xD0\v A\x94jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x84 \0A\xFE\n A\x98jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x8E \0A\xFC\v A\xA0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 -\0\xA9AG\r -\0\xA8AG\rA\xA4\xEEA\x006\0 A:\0A\x8F \0A\xB0 AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!\f\v!\f\v!\v A\bj\x8C\f\v A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A j$\0\v! Aj\x8C\v Aj\x8C\v \0\x8C \0\vA\0d\0\vA\0d\0\vA\0d\0\v\xC9\x07\x7F#\0A\xF0\0k"$\0 \0A\x81;` \0A\0:\0\\ \0A\0:\0P \0A\0:\0L \0A\0:\0@ \0A\0:\x008 \0A\0:\x000 \0A\0:\0, \0A\0:\0  \0A\0:\0 \0A\0:\0\0A\xA4\xEEA\x006\0A\xE0 A8j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@ AG@A\xA4\xEEA\x006\0A\x90 \0 A8j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\x91 \0A j A\xD8\0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xEC A\bj \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0A0j" -\0:\0\b  )\b7\0A\xA4\xEEA\x006\0A\x92 \0A@k Aj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\x91 \0A\xD0\0j A(j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\x93 \0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 :\0a@@@ ("Ak\0\0\vA\xA4\xEEA\x006\0A\xB9A\x81\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6lA\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A\xE8\0j\x8C\f\x07\v \0 AF:\0` A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\rA\0d\0\v \0A\0:\0`\v@ -\x004AG\r\0 ,\x003A\0N\r\0 (0 ((\xF9\v@ -\0$AG\r\0 ("\0E\r\0 A\x006 (  \0\xF9\v@ -\0dAG\r\0 ,\0cA\0N\r\0 (` (X\xF9\v@ -\0PAG\r\0 (H"\0 A8jF\x7FA \0E\rA\v! \0 \0(\0 j(\0\0\0\v A\xF0\0j$\0\v!\f\v!\f\v!\f\v!\v A\bj\x97\v A8j\x90\v \0\xF2 \0\v\xE0/\x7F|#\0A\xA0k"$\0 \0A\0:\x004 \0A\0:\0( \0A\0:\0$ \0A\0:\0 \0A\0:\0 \0B\x007\0 \0A\0:\0\b \0B\x007\x84 \0A\x006d \0B\x007\\ \0A:\x008 \0B\x007\x8C \0B\x007\x94 \0A\x006\x9C \0A:\0\xAB \0A\xAB\r/\0\0;\xA0 \0A\xAD\r-\0\0:\0\xA2 \0A\x006\xC8 \0A:\0\xB4 \0B\x007\xAC \0A\0:\0\xA3 (!A\xA4\xEEA\x006\0A\xB9A\xCE\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@ AG@A\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6D A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! Aj\x8C\f \vA\xA4\xEEA\x006\0A\xEB A\xC8\0j A@k\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0AA\xE0\0\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\xB036\0 B\x007  )H7  )P7  (X6  (\\! A\x006\\  6$ (`! A\x006`  6( (d! A\x006d  6, (h! A\x006h  60 (l! A\x006l  64 (p! A\x006p  68 (t! A\0:\0L A\0:\0@  6< Aj! -\0\x84AF@ A@k" (\x806\b  )x7\0 B\x007x A\x006\x80 A:\0L\v  )\x907X  )\x887P \0 6\0 \0(! \0 6@ E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v@ -\0\x84AG\r\0 ,\0\x83A\0N\r\0 (\x80 (x\xF9\v A\xDC\0j! (h"@ A\x006l (p \xF9\v  6 Aj\x8E (D"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r!\v (!A\xA4\xEEA\x006\0A\xB9A\xF7\n\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6LA\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6D A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A\xC8\0j\x8C\f \vA\xA4\xEEA\x006\0A\xEC Aj A@k\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  )7P  )7HA\xA4\xEEA\x006\0A\xED\0 A\xD8\0j A j\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\0:\0t A\0:\0h A\xE8\0j!@@@ -\0<AF@@ ,\0;A\0N@  A0j"(\b6\b  )\x007\0\f\vA\xA4\xEEA\x006\0A\xE4\0  (0 (4A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A:\0t\v A:\0x \0 -\0P:\0 \0 )H7\b \0-\0$" -\0dG\r E\r \0("@ \0A\x006 \0(  \xF9\v \0 (\x006 \0 (\\6 \0 (`6  A\x006\0 B\x007\\\f\v!@ -\0tAG\r\0 ,\0sA\0N\r\0 (p (h\xF9\v -\0dAG\r	 (\0"E\r	 A\x006\\ (` \xF9\f	\v @ \0("@ \0A\x006 \0(  \xF9\v \0A\0:\0$\f\v (\0! A\x006\0 \0 6 (\\! A\x006\\ \0 6 (`! A\x006` \0A:\0$ \0 6 \v \0A(j!@ \0-\x004" -\0tF@ E\r \0,\x003A\0H@ \0(0 \0((\xF9\v  (\b6\b  )\x007\0 A\0:\0h A\0:\0s\f\v @ \0,\x003A\0H@ \0(0 \0((\xF9\v \0A\0:\x004\f\v  (\b6\b  )\x007\0 B\x007\0 A\x006\b \0A:\x004\v \0 -\0x:\x008@ -\0tAG\r\0 ,\0sA\0N\r\0 (p (h\xF9\v@ -\0dAG\r\0 (\0"E\r\0 A\x006\\ (` \xF9\v@ -\0<AG\r\0 ,\0;A\0N\r\0 (8 (0\xF9\v@ -\0,AG\r\0 ( "E\r\0 A\x006$ (( \xF9\vA\xA4\xEEA\x006\0A\x93 A@k\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b \0 :\x008 (!A\xA4\xEEA\x006\0A\xB9A\x83\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	A\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6\f A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! Aj\x8C\f\vA\xA4\xEEA\x006\0A\xF9 A\xC8\0j A\bj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\n \0 (`6X \0 )X7P \0 )P7H \0 )H7@ \0A\xDC\0j\x9E \0 (d6\\ \0 (h6` \0 (l6d A\x006l B\x007d  A\xE4\0j6 Aj\x8E A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r"\v (!A\xA4\xEEA\x006\0A\xB9A\xE2\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6\f A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! Aj\x8C\f\vA\xA4\xEEA\x006\0A\xF9 A\xC8\0j A\bj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f \0 (`6\x80 \0 )X7x \0 )P7p \0 )H7h \0A\x84j\x9E \0 (d6\x84 \0 (h6\x88 \0 (l6\x8C A\x006l B\x007d  A\xE4\0j6 Aj\x8E A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r#\v (!A\xA4\xEEA\x006\0A\xB9A\xF3\v\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\rA\xA4\xEEA\x006\0  6LA\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@ AG@  6@ A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (!\vA\xA4\xEEA\x006\0A\x8B A\0 Aj!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 \x079\x90 ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r+\v (!A\xA4\xEEA\x006\0A\xB9A\x86\f\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6LA\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6 A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (!\vA\xA4\xEEA\x006\0A\x8B A\0 Aj!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 \x079\x98 ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r,\v (!A\xA4\xEEA\x006\0A\xB9A\xB0\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6LA\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6 A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\vA\0d\0\v! A\xC8\0j\x8C\f#\vA\0d\0\v! A\xC8\0j\x8C\f!\v! A\xC8\0j\x8C\f \v (!\v@@@ Ak\0\0\v A:\0S A\0:\0K A\xAB\r/\0\0;H A\xAD\r-\0\0:\0J\f\vA\xA4\xEEA\x006\0A\xF6 A\xC8\0j A\0 AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0A\xA0j! \0,\0\xABA\0H@ \0(\xA8 \0(\xA0\xF9\v  (P6\b  )H7\0 (!A\xA4\xEEA\x006\0A\xB9A\x81\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6LA\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A\xC8\0j\x8C\f\v \0 AF:\0\xB4 A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r&\v (!A\xA4\xEEA\x006\0A\xB9A\xAD\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6LA\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6\f A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A\xC8\0j\x8C\f\v@@ Ak\0\0\vA\xA4\xEEA\x006\0AA \0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r B\x007\f A\xB4\xCF\x006\0 B\x007 A\x006 B\x007 A6  6  A\fj"6\0  6L@ A	I\r\0A\xA4\xEEA\x006\0A\x80 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF@! A\xC8\0j\x8C \x94\f\v ("A	I\r\0A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r(\v  6  (Aj6  6P  6L A\xB4\xD0\x006H  A\xC8\0j6X A\xC8\0j \0A\xB8jV@ (X" A\xC8\0jF\x7FA E\rA\v!  (\0 j(\0\0\0\v  ("Ak6 \r\0  (\0(\b\0\0 \x90\v (!A\xA4\xEEA\x006\0A\xB9A\x81\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6LA\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x1B  6 A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v!\f\v!\f\v! A\xC8\0j\x8F\v A@k\x8C\f\x1B\v!\f\v!\f\v!\v Aj\x97\f\v!\f\v!\f\v! A\bj\x8C\f\v!\f\v! A\bj\x8C\f\v!\f\v! Aj\x8C\f\v!\f\v! Aj\x8C\f\r\v!\f\f\v!\f\n\v!\f	\v!\f\b\v!\f\v@@ Ak\0\0\vA\xA4\xEEA\x006\0A\xEB A\xC8\0j \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0AA\xE0\0\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\xB036\0 B\x007  )H7  )P7  (X6  (\\! A\x006\\  6$ (`! A\x006`  6( (d! A\x006d  6, (h! A\x006h  60 (l! A\x006l  64 (p! A\x006p  68 (t! A\0:\0L A\0:\0@  6< Aj! -\0\x84AF@ A@k" (\x806\b  )x7\0 B\x007x A\x006\x80 A:\0L\v  )\x907X  )\x887P \0 6\xAC \0(\xB0! \0 6\xB0@ E\r\0  ("\0Ak6 \0\r\0  (\0(\b\0\0 \x90\v@ -\0\x84AG\r\0 ,\0\x83A\0N\r\0 (\x80 (x\xF9\v A\xDC\0j!\0 (h"@ A\x006l (p \xF9\v  \x006\x9C A\x9Cj\x8E (!\v A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\rA\0d\0\v!\f\v! \x8C\f\v! A\xC8\0j\x8F \x8C\f\v (\f"\0A	O@A\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\r\v ("\0A	O@A\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\v (D"\0A	O@A\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\v A\xA0j$\0\v! A\xC8\0j\x8C\v A\bj\x8C\v Aj\x8C\v A@k\x8C\v \0\x99 \0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\v\xFD\x7F#\0Ak"$\0 \0+6A\xA4\xEEA\x006\0A\xED  \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@ AG@ \0(!A\xA4\xEEA\x006\0A\xB9A\x85\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@  6\fA\xA4\xEEA\x006\0A\xBA   (A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A\bj\x8C \x8C\f\v ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\xB6 \0A\xF2 A\xB0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AF\r\0@ (\xBC"@A\xA4\xEEA\x006\0A\xE3  \rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!\f\x07\v A6\v \0(!A\xA4\xEEA\x006\0A\xB9A\xCE\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6\fA\xA4\xEEA\x006\0A\xBA   (A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A\bj\x8C \x8C\f\v ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\b\vA\xA4\xEEA\x006\0A\xB5 \0A\x96 A\xC4jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xB3 \0A\xEF\n A\xD0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xAE \0A\x8C\n A\xD8jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\v!\f\v! \x8C\f\v! \x8C\f\v Aj$\0\v!\v \0\x8C \0\vA\0d\0\vA\0d\0\v\xD5\x7F|#\0Ak"$\0A\xB8\xE9-\0\0AqE@AA\xB0\xCA\0A2!A\xB8\xE9A:\0\0A\xB4\xE9 6\0\v ("A	O@ 7\v  6\b A\x006A\xB4\xE9(\0   Aj A\bj3!\b  ("6\0@@ \b\xFC"(\0"A\xF7\xFF\xFF\xFF\x07O@A\xA4\xEEA\x006\0A\xA8A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\v@ A\nM@ \0 :\0\v\f\vA\xA4\xEEA\x006\0A A\xF8\xFF\xFF\xFF\x07qA\bj"\0!A\xA4\xEE(\0!\x07A\xA4\xEEA\x006\0 \x07AF\r \0 6 \0 6\0 \0 A\x80\x80\x80\x80xr6\b !\0\v @ \0 Aj \xFC\n\0\0\v \0 jA\0:\0\0 \xF9 @A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v Aj$\0\v!@@ (\0"@A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v\f\vA\0d\0\v \0\vA\0d\0\v\x83\r\x7F#\0A k"$\0 \0+6A\xA4\xEEA\x006\0A\x82 \0A\xBE A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@ AF\r\0A\xA4\xEEA\x006\0A\x83 \0A\x8D A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x83 \0A\xBC A\fjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x83 \0A\xC2 AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x94 \0A\xCB	 AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x95 \0A\xF3 AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xAC*!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@  6 ( "E\r (" A0lj!\x07@@@@@@@@@@@@A\xA4\xEEA\x006\0A\xAD*!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0  6\fA\x84 A\bjA\x84 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xB3 A\bjA\xD0 A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\xB3 A\bjA\xF3 AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0A\x87  Aj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0 (\f!A\xB9A\xA1\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6A\xA4\xEEA\x006\0A\xBA   (A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! Aj\x8C \x8C\f	\v ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\n\vA\xA4\xEEA\x006\0A\x87  A$j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0 (\f!A\xB9A\xB5\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6A\xA4\xEEA\x006\0A\xBA   (A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! Aj\x8C\f\b\v ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v\vA\xA4\xEEA\x006\0A\xB4 A\x83 A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\f"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f\v A0j" \x07G\r\f\v\v!\f\r\v!\f\v!\f\v! \x8C\f\v!\f\v!\v \x8C\v A\bj\x8C\f\vA\0d\0\vA\0d\0\vA\0d\0\v!\f\v!\f\v \0(!A\xA4\xEEA\x006\0A\xB9A\xD0\v\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@A\xA4\xEEA\x006\0  6A\xBA   A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! Aj\x8C\f\v A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A j$\0\v!\v Aj\x8C\v \0\x8C \0\vA\0d\0\v\xC8)\b\x7F|#\0A\xE0\0k"$\0 \0A\x006$ \0B\x007 (!A\xA4\xEEA\x006\0A\xB9A\xBE\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 \0Aj!\x07@@@@@@ AG@A\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@ AG@  6@ A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (!\vA\xA4\xEEA\x006\0A\x8B A\0 A\fj!\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r* \0 \n9\0 ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (!A\xA4\xEEA\x006\0A\xB9A\x8D\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r)A\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6 A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (!\vA\xA4\xEEA\x006\0A\xFB A\0 A\fj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r( \0 6\b ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (!A\xA4\xEEA\x006\0A\xB9A\xBC\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\'A\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6 A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (!\vA\xA4\xEEA\x006\0A\xFB A\0 A\fj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r& \0 6\f ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (!A\xA4\xEEA\x006\0A\xB9A\xC2\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r%A\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07  6 A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07 (!\vA\xA4\xEEA\x006\0A\xFB A\0 A\fj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r$ \0 6 ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (!A\xA4\xEEA\x006\0A\xB9A\xCB	\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r#A\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	  6 A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	 (!\vA\xA4\xEEA\x006\0A\xFB A\0 A\fj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r" \0 6 ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (!A\xA4\xEEA\x006\0A\xB9A\xF3\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r!A\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v  6 A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (!\vA\xA4\xEEA\x006\0A\xFB A\0 A\fj!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  \0 6 ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (!A\xA4\xEEA\x006\0A\xB9A\xD0\v\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\f  6T A	I\r\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\rA\0d\0\vA\0d\0\v! Aj\x8C\f.\vA\0d\0\v! Aj\x8C\f,\vA\0d\0\v! Aj\x8C\f*\vA\0d\0\v! Aj\x8C\f(\vA\0d\0\v! Aj\x8C\f&\vA\0d\0\v! Aj\x8C\f$\v! Aj\x8C\f#\vA\xA4\xEEA\x006\0A\xB9A\xFC\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r   6 A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r$ (!\vA\xA4\xEEA\x006\0A\xE7 A\0 A\fj!\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07\vA\xA4\xEEA\x006\0A\x96 \x07 \b\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \bE\r A0j!@@@@@@@@@@@@@ (T!@A\x98\xEA-\0\0Aq@A\x94\xEA(\0!\f\vA\xA4\xEEA\x006\0A\xBFAA\x90\xCF\0A!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\x98\xEAA:\0\0A\x94\xEA 6\0\v  	6A\xA4\xEEA\x006\0 A\x006XA\xC0 A\0A\0 A\xD8\0j Aj4!\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0  \n\xFC"6 (X"@A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6L A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A\fj\x8C\f/\v B\x007 B\x007\b B\x007\0A\xA4\xEEA\x006\0A\xB9A\x84\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@@ AG@  6\\@ A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\\!\vA\xA4\xEEA\x006\0A\xFB A\0 A\xD8\0j!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v  6 (\\"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\xB9A\xD0\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\fA\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6\\ A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\\!\vA\xA4\xEEA\x006\0A\x8B A\0 A\xD8\0j!\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\r  \n9  (\\"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\xB9A\xF3\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6\\ A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (\\!\vA\xA4\xEEA\x006\0A\x8B A\0 A\xD8\0j!\nA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  \n9( (\\"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \vA\xA4\xEEA\x006\0A\xB9A\xA1\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6\\A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r  6\b A	I\r\x07A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\x07A\0d\0\vA\0d\0\v! A\fj\x8C\f\vA\0d\0\v! A\fj\x8C\f\vA\0d\0\v! A\fj\x8C\f\v! A\xD8\0j\x8C\f\r\vA\xA4\xEEA\x006\0A\xE4 A\fj Aj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r	 (0"@ A\x0064 (8 \xF9\v  (\f60  )74 (\b"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\xB9A\xB5\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\nA\xA4\xEEA\x006\0  6\\A\xBD  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  6\b A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A\xD8\0j\x8C\f\r\vA\xA4\xEEA\x006\0A\xE4 A\fj Aj\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v (<"@ A\x006@ (D \xF9\v  (\f6<  )7@ (\b"A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v@ \0( " \0($F@A\xA4\xEEA\x006\0A\xD2 \x07 Aj\v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r!\f\v \x07(\0 A0lj" )(7  ) 7\b  )7\0 (0! A\x0060  6 (4! A\x0064  6 (8! A\x0068  6  (<! A\x006<  6$ (@! A\x006@  6( (D! A\x006D  6, A0j!\v \0  \0(kA0m6  (<"@ A\x006@ (D \xF9\v (0"@ A\x0064 (8 \xF9\v A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x1B\v \b 	Aj"	G\r\f+\v\v!\f,\v!\f	\v! A\xD8\0j\x8C\f\b\v!\f\x07\v! A\xD8\0j\x8C\f\v!\f\v! A\xD8\0j\x8C\f\v!\f\v! Aj\x8C\f\v!\f\v! Aj\x8C\v Aj\x9A A\xC8\0j\x8C\f!\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\vA\0d\0\v!\f\v! A\fj\x8C\f\v!\f\v!\f\v! A\fj\x8C\f\v!\f\v! A\fj\x8C\f\r\v!\f\f\v! A\fj\x8C\f\v\v!\f\n\v! A\fj\x8C\f	\v!\f\b\v! A\fj\x8C\f\x07\v!\f\v! A\fj\x8C\f\v!\f\v (T!\v@ A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A\xE0\0j$\0\vA\0d\0\v! Aj\x8C\v A\xD0\0j\x8C\v  \x076P A\xD0\0j\x8E \0\vA\0d\0\v\xBE\x7F|#\0Ak"$\0@A\xA0\xEA-\0\0Aq@A\x9C\xEA(\0!\f\vAA\xF8\xD2\0A2!A\xA0\xEAA:\0\0A\x9C\xEA 6\0\v  +\x009\b A\x006 A\0A\0 Aj A\bj3! (! \0 \xFC6@ E\r\0A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v Aj$\0 \0\v\xBB\x7F|#\0Ak"$\0A\x90\xEA-\0\0AqE@AA\x88\xCF\0A2!A\x90\xEAA:\0\0A\x8C\xEA 6\0\v ("A	O@ 7\v  6\b A\x006A\x8C\xEA(\0 \0  Aj A\bj3!@ ("E\r\0A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v Aj$\0 \xFC\v\xA4\b\x7F#\0Ak"\x07$\0@@  \0(\bM\r\0 A\xE7\xCC\x993O\r \0(!\b A(l\x91!	 \0(\0! \b@ ! 	! \bA(l"A(k"A(nAqE@  (6  )7  )\b7\b  )\x007\0 (! A\x006  6 ( ! A\x006   6  ($! A\x006$  6$ A(j! A(j!\v  j! A(O@@  (6  )7  )\b7\b  )\x007\0 (! A\x006  6 ( ! A\x006   6  ($! A\x006$  6$  )(7(  )070  )878  (@6@ (D! A\x006D  6D (H! A\x006H  6H (L! A\x006L  6L A\xD0\0j! A\xD0\0j" G\r\0\v\v@ \x07 Aj6\f \x07A\fj\x8E A(j" G\r\0\v \0(\b \0(\0!\v \0 6\b \0 \b6 \0 	6\0 E\r\0 \xF9\v \x07Aj$\0\vO\0\v\xD9	\x7F#\0Ak"\x07$\0@ \0("Aj"A\xE7\xCC\x993I@A\xE6\xCC\x993 \0(\b"At"   I\x1B A\xB3\xE6\xCCO\x1B"\b\x7F \bA\xE7\xCC\x993O\r \bA(l\x91A\0\v A(lj" (6  )7  )\b7\b  )\x007\0 (! A\x006  6 ( ! A\x006   6  ($! A\x006$  6$  \0("AXl"\nj!	 \0(\0! @ ! 	! A(l"A(k"A(nAqE@  (6  )7  )\b7\b  )\x007\0 (! A\x006  6 ( ! A\x006   6  ($! A\x006$  6$ A(j! A(j!\v  j! A(O@@  (6  )7  )\b7\b  )\x007\0 (! A\x006  6 ( ! A\x006   6  ($! A\x006$  6$  )(7(  )070  )878  (@6@ (D! A\x006D  6D (H! A\x006H  6H (L! A\x006L  6L A\xD0\0j! A\xD0\0j" G\r\0\v\v@ \x07 Aj6\f \x07A\fj\x8E A(j" G\r\0\v \0(\0!\v \0 	6\0 \0(\b \0 \b6\b \0A( \nkA(m6 @ \xF9\v \x07Aj$\0 A(j\vO\0\vf\0\v\xB4\x7F#\0Ak"$\0A\x80\xEA-\0\0AqE@AA\xAC\xCE\0A2!A\x80\xEAA:\0\0A\xFC\xE9 6\0\v ("A	O@ 7\v  6\b A\x006A\xFC\xE9(\0 \0  Aj A\bj3@ ("E\r\0A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v Aj$\0\vA\0@ \0("\0A	I\r\0A\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\r\0A\0d\0\v\vA\x7F \0A\xBC\xCB\x006\0@ \0(\b"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0\vD\x7F \0A\xBC\xCB\x006\0@ \0(\b"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0\xF9\v<\x7FA\f\x91"A\xBC\xCB\x006\0  \0(6  \0(\b"\x006\b \0@ \0 \0(Aj6\v \v3\0 A\xBC\xCB\x006\0  \0(6  \0(\b"\x006\b \0@ \0 \0(Aj6\v\v\xB9\x7F#\0Ak"$\0 \0((!@A\xC0\xE9-\0\0Aq@A\xBC\xE9(\0!\0\f\vAA\xFC\xCC\0A\02!\0A\xC0\xE9A:\0\0A\xBC\xE9 \x006\0\v A\x006\f  \0 A\0 A\fjA\03\xFC"\x006\b@ (\f"@A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\vA\xA4\xEEA\x006\0A\x97 \0A\0 Aj!A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0@ \0AG@ (\b"\0A	I\rA\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\rA\0d\0\v!\0 Aj\x8C \0\0\v Aj$\0 \vA\0d\0\v\xC3\x7F|#\0Ak"$\0A\xC8\xE9-\0\0AqE@AA\x80\xCD\0A2!A\xC8\xE9A:\0\0A\xC4\xE9 6\0\v ("A	O@ 7\v  6\b A\x006A\xC4\xE9(\0 \0  Aj A\bj3!@ ("E\r\0A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v Aj$\0 D\0\0\0\0\0\0\0\0b\v\0 \0AjA\0 (A\x90\xCD\0F\x1B\v\0A\x88\xCD\0\v\xA6\x7F#\0Ak"$\0 \0(!  ."\x006\fA\xA4\xEEA\x006\0A\x98  \v!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@ AG@ (!A\xA4\xEEA\x006\0A\xBA  \0 A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r ("A	O@A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0A	O@A\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\v Aj$\0\v!\0\f\v!\0 \x8C\v A\bj\x8C \0\0\vA\0d\0\vA\0d\0\v\xB2\x7F|#\0A k"$\0@@@@@ (E@ A\xAD\b="6\f A\x006  6 A\x006A\xA4\xEEA\x006\0  Aj6  Aj6A\x89 \0 Aj AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v A\xAD\b="6\f (\0! (!@A\xE0\xE9-\0\0Aq@A\xDC\xE9(\0!\f\vA\xA4\xEEA\x006\0A\xBFAA\xE4\xCD\0A!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xE0\xE9A:\0\0A\xDC\xE9 6\0\v  6  6A\xA4\xEEA\x006\0 A\x006A\xC0  A\0 Aj Aj4!\x07A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r (! \0 \x07\xFC6 @A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A	I\r\0A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A j$\0\v! A\bj\x8C \0\vA\0d\0\vA\0d\0\v! A\bj\x8C \0\v\xD0\x7F|#\0Ak"$\0 ((\0! (\0(\0!@A\xD8\xE9-\0\0Aq@A\xD4\xE9(\0!\f\vAA\xDC\xCD\0A2!A\xD8\xE9A:\0\0A\xD4\xE9 6\0\v  (\x006\b A\x006    Aj A\bj3! (! \0 \xFC6@ E\r\0A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v Aj$\0\v\xBE\x7F|#\0Ak"$\0@A\xD0\xE9-\0\0Aq@A\xCC\xE9(\0!\f\vAA\xD4\xCD\0A2!A\xD0\xE9A:\0\0A\xCC\xE9 6\0\v  (\x006\b A\x006 A\0A\0 Aj A\bj3! (! \0 \xFC6@ E\r\0A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v Aj$\0 \0\v\xC3\x7F|#\0Ak"$\0 \0(!\0 .!A\xA4\xEEA\x006\0  6\fA\xBD \0 \v!\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@  \x006 A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v!\0 A\bj\x8C \0\0\v@@@@ \0Ak\0\0\vA\xA4\xEEA\x006\0A\x8B \0A\0 !A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r  9\0 (!\0\v \0A	I\rA\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\rA\0d\0\v!\0 \x8C \0\0\v Aj$\0\v\xB9\x7F|#\0Ak"$\0A\x88\xEA-\0\0AqE@AA\xE8\xCE\0A2!A\x88\xEAA:\0\0A\x84\xEA 6\0\v ("A	O@ 7\v  6\b A\x006A\x84\xEA(\0 \0  Aj A\bj3!@ ("E\r\0A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\r\0A\0d\0\v Aj$\0 \v\xBF\v\x7F|#\0A k"$\0 \0+6A\xA4\xEEA\x006\0A\xAE \0A\xF3\v A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@@@@ AF\r\0A\xA4\xEEA\x006\0A\xAF \0A\x86\f A\bjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x86 \0A\xF7\b AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xB3 \0A\xEB\v AjA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xAF \0A\x9E A jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xB3 \0A\xEF\n A(jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xAE \0A\x8C\n A0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xB3 \0A\xFC A8jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x8E \0A\xA3 A@kA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xB1 \0A\x9F A\xC8\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xB2 \0A\xE7 A\xD4\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\xB0 \0A\xB1 A\xE0\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0A\xA4\xEEA\x006\0A\x99 \0A\xFF A\xE1\0jA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0 -\0pAF@ +h!@@@@A\x98\xE9-\0\0Aq@A\x94\xE9(\0!\f\vA\xA4\xEEA\x006\0A\xBFAA\xF0\xC8\0A!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\x98\xE9A:\0\0A\x94\xE9 6\0\v  9A\xA4\xEEA\x006\0 A\x006A\xC0 A\0A\0 Aj Aj4!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0  \xFC"6 ("@A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\x07\v \0(!A\xA4\xEEA\x006\0A\xB9A\xAD\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xA4\xEEA\x006\0  6A\xBA   A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\rA\0d\0\v! Aj\x8C\f\v A	I\r\bA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\x07\f\b\v!\f\v!\v A\fj\x8C\f\v A6 \0(!A\xA4\xEEA\x006\0A\xB9A\xAD\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@A\xA4\xEEA\x006\0  6A\xBA  AA\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\rA\0d\0\v! Aj\x8C\f\v ("\0A	I\rA\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\rA\0d\0\v!\v A\fj\x8C\f\v!\v \0\x8C \0\vA\0d\0\vA\0d\0\v A j$\0\v\xC1\x7F#\0A k"$\0@ \0-\0" -\0F@ E\r@ ("E@ A\x006\f\v  F@  A\bj6  A\bj (\0(\f\0\f\v   (\0(\b\x006\v A\bj \0V ("\0 A\bjF\x7FA \0E\rA\v! \0 \0(\0 j(\0\0\0\f\v @@ \0 \0("F\x7FA E\rA\v!  (\0 j(\0\0\0\v \0A\0:\0\f\v@ ("E@ \0A\x006\f\v  F@ \0 \x006 (" \0 (\0(\f\0\f\v \0  (\0(\b\x006\v \0A:\0\v A j$\0\v\xC4\x7F@@ \0-\0\f" -\0\fF@ \0 F\r E\r \0 (\0"  ("Atj \xC9\v @ \0(\0"@ \0A\x006 \0(\b \xF9\v \0A\0:\0\f\v \0A\x006\b \0B\x007\0 ("@ A\x80\x80\x80\x80O@A\xA4\xEEA\x006\0A\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\v (\0!A\xA4\xEEA\x006\0A At"\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r \0 6\b \0A\x006 \0 6\0 @   \xFC\n\0\0\v \0 6\v \0A:\0\f\v\v! \0(\0"@ \0A\x006 \0(\b \xF9\v \0\v\xFC\x7F#\0Ak"$\0A!@@ \0("\0Ak\0\0\vA\xE2.!A\xA4\xEEA\x006\0  6\fA\xBD \0 \v!\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ A	I\rA\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG\rA\0d\0\v! A\bj\x8C \0\v \0A	I@ \0A\bG!\f\vA\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0A! \0AG\r\0A\0d\0\v Aj$\0 \vu\x7F@ \0("E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v@ \0("\0A	I\r\0A\xA4\xEEA\x006\0A\xA9 \0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\r\0A\0d\0\v\vA\x7F \0A\xB4\xD0\x006\0@ \0(\b"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0\vD\x7F \0A\xB4\xD0\x006\0@ \0(\b"E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v \0\xF9\v<\x7FA\f\x91"A\xB4\xD0\x006\0  \0(6  \0(\b"\x006\b \0@ \0 \0(Aj6\v \v3\0 A\xB4\xD0\x006\0  \0(6  \0(\b"\x006\b \0@ \0 \0(Aj6\v\v\xB5\x07\x7F#\0A\xE0\0k"$\0@@@ ("-\0\bAF@ \0 (\f6\0 \0 ("6 E\r  (Aj6\f\v A:\0\b (!@A\xC0\xE9-\0\0Aq@A\xBC\xE9(\0!\f\vAA\xFC\xCC\0A\02!A\xC0\xE9A:\0\0A\xBC\xE9 6\0\v A\x006\0   A\0 A\03\xFC"6X (\0"@A\xA4\xEEA\x006\0A\xC1 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v@@@ Ak\0\0\vA\xA4\xEEA\x006\0A\xEB  A\xD4\0j\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0AA\xE0\0\0!A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r A\xB036\0 B\x007  )\x007  )\b7  (6  (! A\x006  6$ (! A\x006  6( (! A\x006  6, ( ! A\x006   60 ($! A\x006$  64 ((! A\x006(  68 (,! A\0:\0L A\0:\0@  6< Aj! -\0<AF@ A@k" (86\b  )07\0 B\x0070 A\x0068 A:\0L\v  )H7X  )@7P (" 6\f (!  6@ E\r\0  ("Ak6 \r\0  (\0(\b\0\0 \x90\v@ -\0<AG\r\0 ,\0;A\0N\r\0 (8 (0\xF9\v Aj! ( "@ A\x006$ (( \xF9\v  6\\ A\xDC\0j\x8E \0 ("(\f6\0 \0 ("6 E\r  (Aj6\f\v!\f\v! \x8F\v A\xD4\0j\x8C \0\v \0B\x007\0\v (X"A	I\r\0A\xA4\xEEA\x006\0A\xA9 \bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v A\xE0\0j$\0\vA\0d\0\vA\0d\0\v\0 \0AjA\0 (A\xF4\xD1\0F\x1B\v\0A\xEC\xD1\0\v\'\x7F \0("\0\xF7Aj"\xF8"\x7F  \0 \xF6A\0\v\v\0 \0A\xA4\xEA(\x006A\xA4\xEA \x006\0\v\x8C\0A\xEC\xDFA\xDCAA\xFC\xDFA\xCBAA\0BA\x88\xE0A\xD3\rAA\x80\x7FA\xFF\0CA\xA0\xE0A\xCC\rAA\x80\x7FA\xFF\0CA\x94\xE0A\xCA\rAA\0A\xFFCA\xAC\xE0A\x84	AA\x80\x80~A\xFF\xFFCA\xB8\xE0A\xFB\bAA\0A\xFF\xFFCA\xC4\xE0A\x93	AA\x80\x80\x80\x80xA\xFF\xFF\xFF\xFF\x07CA\xD0\xE0A\x8A	AA\0A\x7FCA\xDC\xE0A\xA4AA\x80\x80\x80\x80xA\xFF\xFF\xFF\xFF\x07CA\xE8\xE0A\x9BAA\0A\x7FCA\xF4\xE0A\x91A\bB\x80\x80\x80\x80\x80\x80\x80\x80\x80\x7FB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0DA\x80\xE1A\x88A\bB\0B\x7FDA\x8C\xE1A\xD4	AEA\x98\xE1A\xAEA\bEA\xE0\xC7\0A\xC3FA\xB4\xD3\0AA\xA9GA\xFC\xD3\0AA\xCFGA\xC8\xD4\0AA\xDEGA\xC4\xC7\0HA\x94\xD5\0A\0A\xB2IA\xBC\xD5\0A\0A\xF7IA\xE4\xD5\0AA\xD0IA\x8C\xD6\0AA\xFFIA\xB4\xD6\0AA\x9EIA\xDC\xD6\0AA\xC6IA\x84\xD7\0AA\xE3IA\xAC\xD7\0AA\x9CIA\xD4\xD7\0AA\xBAIA\xBC\xD5\0A\0A\xC9\x1BIA\xE4\xD5\0AA\xA8\x1BIA\x8C\xD6\0AA\x8BIA\xB4\xD6\0AA\xE9\x1BIA\xDC\xD6\0AA\x91IA\x84\xD7\0AA\xEFIA\xFC\xD7\0A	A\xCEIA\xA4\xD8\0A\nA\xACIA\xC0\xC8\0AA\x89\x1BIA\xF4\xCD\0A\x07A\xE1IA\xCC\xD8\0A\bA\xD7\bI\v\0J\0\v\x92|D\0\0\0\0\0\0\xF0? \0 \0\xA2"D\0\0\0\0\0\0\xE0?\xA2"\xA1"D\0\0\0\0\0\0\xF0? \xA1 \xA1    D\x90\xCB\xA0\xFA>\xA2DwQ\xC1l\xC1V\xBF\xA0\xA2DLUUUUU\xA5?\xA0\xA2  \xA2" \xA2  D\xD48\x88\xBE\xE9\xFA\xA8\xBD\xA2D\xC4\xB1\xB4\xBD\x9E\xEE!>\xA0\xA2D\xADR\x9C\x80O~\x92\xBE\xA0\xA2\xA0\xA2 \0 \xA2\xA1\xA0\xA0\v\xFB\x7F|~#\0A0k"\b$\0@@@ \0\xBD"B \x88\xA7"A\xFF\xFF\xFF\xFF\x07q"\x07A\xFA\xD4\xBD\x80M@ A\xFF\xFF?qA\xFB\xC3$F\r \x07A\xFC\xB2\x8B\x80M@ B\0Y@  \0D\0\0@T\xFB!\xF9\xBF\xA0"\0D1cba\xB4\xD0\xBD\xA0"9\0  \0 \xA1D1cba\xB4\xD0\xBD\xA09\bA!\f\v  \0D\0\0@T\xFB!\xF9?\xA0"\0D1cba\xB4\xD0=\xA0"9\0  \0 \xA1D1cba\xB4\xD0=\xA09\bA\x7F!\f\v B\0Y@  \0D\0\0@T\xFB!	\xC0\xA0"\0D1cba\xB4\xE0\xBD\xA0"9\0  \0 \xA1D1cba\xB4\xE0\xBD\xA09\bA!\f\v  \0D\0\0@T\xFB!	@\xA0"\0D1cba\xB4\xE0=\xA0"9\0  \0 \xA1D1cba\xB4\xE0=\xA09\bA~!\f\v \x07A\xBB\x8C\xF1\x80M@ \x07A\xBC\xFB\xD7\x80M@ \x07A\xFC\xB2\xCB\x80F\r B\0Y@  \0D\0\x000\x7F|\xD9\xC0\xA0"\0D\xCA\x94\x93\xA7\x91\xE9\xBD\xA0"9\0  \0 \xA1D\xCA\x94\x93\xA7\x91\xE9\xBD\xA09\bA!\f\v  \0D\0\x000\x7F|\xD9@\xA0"\0D\xCA\x94\x93\xA7\x91\xE9=\xA0"9\0  \0 \xA1D\xCA\x94\x93\xA7\x91\xE9=\xA09\bA}!\f\v \x07A\xFB\xC3\xE4\x80F\r B\0Y@  \0D\0\0@T\xFB!\xC0\xA0"\0D1cba\xB4\xF0\xBD\xA0"9\0  \0 \xA1D1cba\xB4\xF0\xBD\xA09\bA!\f\v  \0D\0\0@T\xFB!@\xA0"\0D1cba\xB4\xF0=\xA0"9\0  \0 \xA1D1cba\xB4\xF0=\xA09\bA|!\f\v \x07A\xFA\xC3\xE4\x89K\r\v \0D\x83\xC8\xC9m0_\xE4?\xA2D\0\0\0\0\0\x008C\xA0D\0\0\0\0\0\x008\xC3\xA0"\xFC!@ \0 D\0\0@T\xFB!\xF9\xBF\xA2\xA0" D1cba\xB4\xD0=\xA2"\xA1"D-DT\xFB!\xE9\xBFc@ Ak! D\0\0\0\0\0\0\xF0\xBF\xA0"D1cba\xB4\xD0=\xA2! \0 D\0\0@T\xFB!\xF9\xBF\xA2\xA0!\f\v D-DT\xFB!\xE9?dE\r\0 Aj! D\0\0\0\0\0\0\xF0?\xA0"D1cba\xB4\xD0=\xA2! \0 D\0\0@T\xFB!\xF9\xBF\xA2\xA0!\v   \xA1"\x009\0@ \x07Av" \0\xBDB4\x88\xA7A\xFFqkAH\r\0   D\0\0`a\xB4\xD0=\xA2"\0\xA1" Dsp.\x8A\xA3;\xA2  \xA1 \0\xA1\xA1"\xA1"\x009\0  \0\xBDB4\x88\xA7A\xFFqkA2H@ !\f\v   D\0\0\0.\x8A\xA3;\xA2"\0\xA1" D\xC1I %\x9A\x83{9\xA2  \xA1 \0\xA1\xA1"\xA1"\x009\0\v   \0\xA1 \xA19\b\f\v \x07A\x80\x80\xC0\xFF\x07O@  \0 \0\xA1"\x009\0  \x009\bA\0!\f\v \bAjA\br! B\xFF\xFF\xFF\xFF\xFF\xFF\xFF\x07\x83B\x80\x80\x80\x80\x80\x80\x80\xB0\xC1\0\x84\xBF!\0 \bAj!A!@  \0\xFC\xB7"9\0 \0 \xA1D\0\0\0\0\0\0pA\xA2!\0 Aq!A\0! ! \r\0\v \b \x009 A!@ "Ak! \bAj Atj+\0D\0\0\0\0\0\0\0\0a\r\0\v \bAj!#\0A\xB0k"$\0 \x07AvA\x96\bk" AkAm"A\0 A\0J\x1B"\vAhlj!A\x84\xD9\0(\0"	 Aj"Ak"jA\0N@  	j! \v k!A\0!@ A\xC0j Atj A\0H|D\0\0\0\0\0\0\0\0 At(\x90Y\xB7\v9\0 Aj! Aj" G\r\0\v\v Ak!\nA\0! 	A\0 	A\0J\x1B!\x07 A\0L!\f@@ \f@D\0\0\0\0\0\0\0\0!\0\f\v  j!A\0!D\0\0\0\0\0\0\0\0!\0@  Atj+\0 A\xC0j  kAtj+\0\xA2 \0\xA0!\0 Aj" G\r\0\v\v  Atj \x009\0  \x07F! Aj! E\r\0\vA/ k!A0 k! \vAtA\x90\xD9\0j!\f 	!@@  Atj+\0!\0A\0! ! A\0J@@ A\xE0j Atj \0D\0\0\0\0\0\0p>\xA2\xFC\xB7"D\0\0\0\0\0\0p\xC1\xA2 \0\xA0\xFC6\0  AtjA\bk+\0 \xA0!\0 Ak! Aj" G\r\0\v\v \0 \n\xF4"\0 \0D\0\0\0\0\0\0\xC0?\xA2\x9CD\0\0\0\0\0\0 \xC0\xA2\xA0"\0 \0\xFC"\v\xB7\xA1!\0@@@\x7F \nA\0L"E@ At jA\xDCj" (\0"  u" tk"6\0  \vj!\v  u\f\v \n\r At j(\xDCAu\v"\rA\0L\r\f\vA!\r \0D\0\0\0\0\0\0\xE0?f\r\0A\0!\r\f\vA\0!A\0!\x07A! A\0J@@ A\xE0j Atj"(\0!\x7F@  \x07\x7FA\xFF\xFF\xFF\x07 E\rA\x80\x80\x80\b\v k6\0A\0!A\f\vA!A\0\v!\x07 Aj" G\r\0\v\v@ \r\0A\xFF\xFF\xFF!@@ \nAk\0\vA\xFF\xFF\xFF!\v At jA\xDCj"\x07 \x07(\0 q6\0\v \vAj!\v \rAG\r\0D\0\0\0\0\0\0\xF0? \0\xA1!\0A!\r \r\0 \0D\0\0\0\0\0\0\xF0? \n\xF4\xA1!\0\v \0D\0\0\0\0\0\0\0\0a@A\0!@ " 	L\r\0@ A\xE0j Ak"Atj(\0 r!  	J\r\0\v E\r\0@ \nAk!\n A\xE0j Ak"Atj(\0E\r\0\v\f\vA!@ "Aj! A\xE0j 	 kAtj(\0E\r\0\v  j!\x07@ A\xC0j  j"Atj \f Aj"Atj(\0\xB79\0A\0!D\0\0\0\0\0\0\0\0!\0 A\0J@@  Atj+\0 A\xC0j  kAtj+\0\xA2 \0\xA0!\0 Aj" G\r\0\v\v  Atj \x009\0  \x07H\r\0\v \x07!\f\v\v@ \0A k\xF4"\0D\0\0\0\0\0\0pAf@ A\xE0j Atj \0D\0\0\0\0\0\0p>\xA2\xFC"\xB7D\0\0\0\0\0\0p\xC1\xA2 \0\xA0\xFC6\0 Aj! !\n\f\v \0\xFC!\v A\xE0j Atj 6\0\vD\0\0\0\0\0\0\xF0? \n\xF4!\0 A\0N@ !@  "Atj \0 A\xE0j Atj(\0\xB7\xA29\0 Ak! \0D\0\0\0\0\0\0p>\xA2!\0 \r\0\v !\x07@@ 	  \x07k"\f 	 \fH\x1B"A\0H@D\0\0\0\0\0\0\0\0!\0\f\v  \x07Atj!A\0!D\0\0\0\0\0\0\0\0!\0@ At"+\xE0n  j+\0\xA2 \0\xA0!\0  G! Aj! \r\0\v\v A\xA0j \fAtj \x009\0 \x07A\0J! \x07Ak!\x07 \r\0\v\vD\0\0\0\0\0\0\0\0!\0 A\0N@ !@ "Ak! \0 A\xA0j Atj+\0\xA0!\0 \r\0\v\v \b \0\x9A \0 \r\x1B9\0 +\xA0 \0\xA1!\0A! A\0J@@ \0 A\xA0j Atj+\0\xA0!\0  G! Aj! \r\0\v\v \b \0\x9A \0 \r\x1B9\b A\xB0j$\0 \vA\x07q! \b+\0!\0 B\0S@  \0\x9A9\0  \b+\b\x9A9\bA\0 k!\f\v  \x009\0  \b+\b9\b\v \bA0j$\0 \v\x99| \0 \0\xA2"  \xA2\xA2 D|\xD5\xCFZ:\xD9\xE5=\xA2D\xEB\x9C+\x8A\xE6\xE5Z\xBE\xA0\xA2  D}\xFE\xB1W\xE3\xC7>\xA2D\xD5a\xC1\xA0*\xBF\xA0\xA2D\xA6\xF8\x81?\xA0\xA0! \0 \xA2! E@   \xA2DIUUUUU\xC5\xBF\xA0\xA2 \0\xA0\v \0  D\0\0\0\0\0\0\xE0?\xA2  \xA2\xA1\xA2 \xA1 DIUUUUU\xC5?\xA2\xA0\xA1\v\xC6|\x7F#\0Ak"$\0| \0\xBDB \x88\xA7A\xFF\xFF\xFF\xFF\x07q"A\xFB\xC3\xA4\xFFM@D\0\0\0\0\0\0\xF0? A\x9E\xC1\x9A\xF2I\r \0D\0\0\0\0\0\0\0\0\xE2\f\v \0 \0\xA1 A\x80\x80\xC0\xFF\x07O\r\0 \0 \xE3! +\b!\0 +\0!@@@@ AqAk\0\v  \0\xE2\f\v  \0A\xE4\x9A\f\v  \0\xE2\x9A\f\v  \0A\xE4\v! Aj$\0 \v\0  \x9A  \0\x1B\xE7\xA2\v\x7F#\0Ak" \x009\b +\b\v\0 \0D\0\0\0\0\0\0\0p\xE6\v\0 \0D\0\0\0\0\0\0\0\xE6\v	\0 \0\xBDB4\x88\xA7\v\f\0#\0Ak \x009\b\v	\0 \0\xF3\xFC\v\f\0 \0 \0\xA1"\0 \0\xA3\v\xC6|\x7F~ \0\xBDB0\x88\xA7!\x07| \0\xBD"\bB\x80\x80\x80\x80\x80\xA0\xC2\xF8?}B\x80\x80\x80\x80\x80\xE0\xBD~Z@D\0\0\0\0\0\0\0\0 \bB\x80\x80\x80\x80\x80\x80\x80\xF8?Q\r \0D\0\0\0\0\0\0\xF0\xBF\xA0"\0 \0 \0D\0\0\0\0\0\0\xA0A\xA2"\xA0 \xA1" \xA2A\xC8\x80+\0"\xA2"\xA0" \0 \0 \0\xA2"\xA2"   A\x98\x81+\0\xA2 A\x90\x81+\0\xA2 \0A\x88\x81+\0\xA2A\x80\x81+\0\xA0\xA0\xA0\xA2 A\xF8\x80+\0\xA2 \0A\xF0\x80+\0\xA2A\xE8\x80+\0\xA0\xA0\xA0\xA2 A\xE0\x80+\0\xA2 \0A\xD8\x80+\0\xA2A\xD0\x80+\0\xA0\xA0\xA0\xA2 \0 \xA1 \xA2 \0 \xA0\xA2  \0 \xA1\xA0\xA0\xA0\xA0\v \x07A\xF0\xFFkA\x9F\x80~M@ \0D\0\0\0\0\0\0\0\0a@D\0\0\0\0\0\0\xF0\xBF\xE7D\0\0\0\0\0\0\0\0\xA3\v \bB\x80\x80\x80\x80\x80\x80\x80\xF8\xFF\0Q@ \0\v \x07A\xF0\xFFqA\xF0\xFFG \x07A\xFF\xFFMqE@ \0\xED\v \0D\0\0\0\0\0\x000C\xA2\xBDB\x80\x80\x80\x80\x80\x80\x80\xA0}!\b\v \bB\x80\x80\x80\x80\x80\x80\x80\xF3?}"	B4\x87\xB9"A\x90\x80+\0\xA2 	B-\x88\xA7A\xFF\0qAt"\x07+\xA8\x81\xA0" \x07+\xA0\x81 \b 	B\x80\x80\x80\x80\x80\x80\x80x\x83}\xBF \x07+\xA0\x91\xA1 \x07+\xA8\x91\xA1\xA2"\0\xA0" \0 \0 \0\xA2"\xA2  \0A\xC0\x80+\0\xA2A\xB8\x80+\0\xA0\xA2 \0A\xB0\x80+\0\xA2A\xA8\x80+\0\xA0\xA0\xA2 A\xA0\x80+\0\xA2 A\x98\x80+\0\xA2 \0  \xA1\xA0\xA0\xA0\xA0\xA0\v\v\x81\x7F@@ AO@ \0 rAq\r@ \0(\0 (\0G\r Aj! \0Aj!\0 Ak"AK\r\0\v\v E\r\v@ \0-\0\0" -\0\0"F@ Aj! \0Aj!\0 Ak"\r\f\v\v  k\vA\0\v\xE3\n|~\x7F#\0Ak"\r$\0 \0\xEA!\n \xBD!\b \0\xBD!\x07@@ \xEA"\vA\xFFq"A\xBE\bk"A\xFF~K \nA\xFFkA\x82pOq\r\0 \b\xF1@D\0\0\0\0\0\0\xF0?! \x07B\x80\x80\x80\x80\x80\x80\x80\xF8?Q\r \bB\x86"	P\r \0 \xA0! \x07B\x86"\x07B\x80\x80\x80\x80\x80\x80\x80pV\r 	B\x80\x80\x80\x80\x80\x80\x80pV\rD\0\0\0\0\0\0\xF0?! \x07B\x80\x80\x80\x80\x80\x80\x80\xF0\xFF\0Q\rD\0\0\0\0\0\0\0\0  \xA2 \bB\0S \x07B\x80\x80\x80\x80\x80\x80\x80\xF0\xFF\0Ts\x1B!\f\v \x07\xF1@ \0 \0\xA2! \x07B\0S@ \x9A  \b\xF2AF\x1B!\v \bB\0Y\rD\0\0\0\0\0\0\xF0? \xA3\xE7!\f\v \x07B\0S@ \b\xF2"\fE@ \0\xED!\f\vA\x80\x80A\0 \fAF\x1B!\f \nA\xFFq!\n \0\xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83!\x07\v A\xFF~M@D\0\0\0\0\0\0\xF0?! \x07B\x80\x80\x80\x80\x80\x80\x80\xF8?Q\r A\xBD\x07M@  \x9A \x07B\x80\x80\x80\x80\x80\x80\x80\xF8?V\x1BD\0\0\0\0\0\0\xF0?\xA0!\f\v \vA\xFFK \x07B\x80\x80\x80\x80\x80\x80\x80\xF8?VG@A\0\xE8!\f\vA\0\xE9!\f\v \n\r\0 \0D\0\0\0\0\0\x000C\xA2\xBDB\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0\x83B\x80\x80\x80\x80\x80\x80\x80\xA0}!\x07\v| \bB\x80\x80\x80@\x83\xBF" \r \x07B\x80\x80\x80\x80\xD0\xAA\xA5\xF3?}"\bB4\x87\xB9"\0A\xA8\xA1+\0\xA2 \bB-\x88\xA7A\xFF\0qAt"\n+\x80\xA2\xA0 \x07 \bB\x80\x80\x80\x80\x80\x80\x80x\x83}"\x07B\x80\x80\x80\x80\b|B\x80\x80\x80\x80p\x83\xBF" \n+\xE8\xA1"\xA2D\0\0\0\0\0\0\xF0\xBF\xA0" \x07\xBF \xA1 \xA2"\xA0" \0A\xA0\xA1+\0\xA2 \n+\xF8\xA1\xA0"\0  \0\xA0"\0\xA1\xA0\xA0  A\xB0\xA1+\0"\xA2"  \xA2"\xA0\xA2\xA0  \xA2" \0 \0 \xA0"\xA1\xA0\xA0   \xA2"\0\xA2 \0 \0 A\xE0\xA1+\0\xA2A\xD8\xA1+\0\xA0\xA2 A\xD0\xA1+\0\xA2A\xC8\xA1+\0\xA0\xA0\xA2 A\xC0\xA1+\0\xA2A\xB8\xA1+\0\xA0\xA0\xA2\xA0"   \xA0"\xA1\xA09\b \xBDB\x80\x80\x80@\x83\xBF"\0\xA2!  \xA1 \0\xA2  \r+\b  \0\xA1\xA0\xA2\xA0!\0@ \xEAA\xFFq"\vD\0\0\0\0\0\0\x90<\xEA"\nkD\0\0\0\0\0\0\x80@\xEA \nkI\r\0 \n \vK@ D\0\0\0\0\0\0\xF0?\xA0"\x9A  \f\x1B\f\vD\0\0\0\0\0\0\x90@\xEA \vK!\nA\0!\v \n\r\0 \xBDB\0S@ \f\xE9\f\v \f\xE8\f\v \0 A\xA0\xEF\0+\0\xA2A\xA8\xEF\0+\0"\0\xA0" \0\xA1"\0A\xB8\xEF\0+\0\xA2 \0A\xB0\xEF\0+\0\xA2 \xA0\xA0\xA0" \xA2"\0 \0\xA2 A\xD8\xEF\0+\0\xA2A\xD0\xEF\0+\0\xA0\xA2 \0 A\xC8\xEF\0+\0\xA2A\xC0\xEF\0+\0\xA0\xA2 \xBD"\x07\xA7AtA\xF0q"\n+\x90p \xA0\xA0\xA0! \n)\x98p \x07 \f\xAD|B-\x86|!\b \vE@| \x07B\x80\x80\x80\x80\b\x83P@ \bB\x80\x80\x80\x80\x80\x80\x80\x88?}\xBF"\0 \xA2 \0\xA0D\0\0\0\0\0\0\0\x7F\xA2\f\v \bB\x80\x80\x80\x80\x80\x80\x80\xF0?|"\x07\xBF"\0 \xA2" \0\xA0"\x99D\0\0\0\0\0\0\xF0?c|D\0\0\0\0\0\0\0\xE7D\0\0\0\0\0\0\0\xA2\xEB \x07B\x80\x80\x80\x80\x80\x80\x80\x80\x80\x7F\x83\xBF D\0\0\0\0\0\0\xF0\xBFD\0\0\0\0\0\0\xF0? D\0\0\0\0\0\0\0\0c\x1B"\xA0"  \0 \xA1\xA0   \xA1\xA0\xA0\xA0 \xA1" D\0\0\0\0\0\0\0\0a\x1B \vD\0\0\0\0\0\0\0\xA2\v\f\v \b\xBF"\0 \xA2 \0\xA0\v!\v \rAj$\0 \v\x1B\0 \0B\x86B\x80\x80\x80\x80\x80\x80\x80|B\x81\x80\x80\x80\x80\x80\x80T\vN\x7F~\x7FA\0 \0B4\x88\xA7A\xFFq"A\xFF\x07I\r\0A A\xB3\bK\r\0A\0BA\xB3\b k\xAD\x86"B} \0\x83B\0R\r\0AA \0 \x83P\x1B\v\v\xA1|~\x7F \0\xBD"B4\x88\xA7A\xFFq"A\xB2\bM| A\xFD\x07M@ \0D\0\0\0\0\0\0\0\0\xA2\v| \0\x99"\0D\0\0\0\0\0\x000C\xA0D\0\0\0\0\0\x000\xC3\xA0 \0\xA1"D\0\0\0\0\0\0\xE0?d@ \0 \xA0D\0\0\0\0\0\0\xF0\xBF\xA0\f\v \0 \xA0"\0D\0\0\0\0\0\0\xF0?\xA0 \0 D\0\0\0\0\0\0\xE0\xBFe\x1B\v"\0\x9A \0 B\0S\x1B \0\v\v\xA8\0@ A\x80\bN@ \0D\0\0\0\0\0\0\xE0\x7F\xA2!\0 A\xFFI@ A\xFF\x07k!\f\v \0D\0\0\0\0\0\0\xE0\x7F\xA2!\0A\xFD  A\xFDO\x1BA\xFEk!\f\v A\x81xJ\r\0 \0D\0\0\0\0\0\0`\xA2!\0 A\xB8pK@ A\xC9\x07j!\f\v \0D\0\0\0\0\0\0`\xA2!\0A\xF0h  A\xF0hM\x1BA\x92j!\v \0 A\xFF\x07j\xADB4\x86\xBF\xA2\v\xCA\x7F|#\0Ak"$\0@ \0\xBDB \x88\xA7A\xFF\xFF\xFF\xFF\x07q"A\xFB\xC3\xA4\xFFM@ A\x80\x80\xC0\xF2I\r \0D\0\0\0\0\0\0\0\0A\0\xE4!\0\f\v A\x80\x80\xC0\xFF\x07O@ \0 \0\xA1!\0\f\v \0 \xE3! +\b!\0 +\0!@@@@ AqAk\0\v  \0A\xE4!\0\f\v  \0\xE2!\0\f\v  \0A\xE4\x9A!\0\f\v  \0\xE2\x9A!\0\v Aj$\0 \0\v\0 @ \0  \xFC\n\0\0\v \0\vl\x7F@ \0"Aq@@ -\0\0E\r Aj"Aq\r\0\v\v@ "Aj!A\x80\x82\x84\b (\0"k rA\x80\x81\x82\x84xqA\x80\x81\x82\x84xF\r\0\v@ "Aj! -\0\0\r\0\v\v  \0k\v\xEB(\v\x7F#\0Ak"\n$\0@@@@@@@@@@@@ \0A\xF4M@A\xB4\xEA(\0"A \0A\vjA\xF8q \0A\vI\x1B"Av"v"\0Aq@@ \0A\x7FsAq j"At"A\xDC\xEAj"\0 (\xE4\xEA"(\b"F@A\xB4\xEA A~ wq6\0\f\v  \x006\f \0 6\b\v A\bj!\0  Ar6  j" (Ar6\f\r\v A\xBC\xEA(\0"\bM\r \0@@ \0 tA t"\0A\0 \0krqh"At"A\xDC\xEAj" (\xE4\xEA"\0(\b"F@A\xB4\xEA A~ wq"6\0\f\v  6\f  6\b\v \0 Ar6 \0 j"  k"Ar6 \0 j 6\0 \b@ \bAxqA\xDC\xEAj!A\xC8\xEA(\0!\x7F A \bAvt"qE@A\xB4\xEA  r6\0 \f\v (\b\v!  6\b  6\f  6\f  6\b\v \0A\bj!\0A\xC8\xEA 6\0A\xBC\xEA 6\0\f\r\vA\xB8\xEA(\0"\vE\r \vhAt(\xE4\xEC"(Axq k! !@@ ("\0E@ ("\0E\r\v \0(Axq k"   K"\x1B! \0  \x1B! \0!\f\v\v (!	  (\f"\0G@ (\b" \x006\f \0 6\b\f\f\v ("\x7F Aj ("E\r Aj\v!@ !\x07 "\0Aj! \0("\r\0 \0Aj! \0("\r\0\v \x07A\x006\0\f\v\vA\x7F! \0A\xBF\x7FK\r\0 \0A\vj"Axq!A\xB8\xEA(\0"	E\r\0A!\b \0A\xF4\xFF\xFF\x07M@ A& A\bvg"\0kvAq \0AtkA>j!\b\vA\0 k!@@@ \bAt(\xE4\xEC"E@A\0!\0\f\vA\0!\0 A \bAvkA\0 \bAG\x1Bt!@@ (Axq k" O\r\0 ! "\r\0A\0! !\0\f\v \0 ("   AvAqj("\x07F\x1B \0 \x1B!\0 At! \x07"\r\0\v\v \0 rE@A\0!A \bt"\0A\0 \0kr 	q"\0E\r \0hAt(\xE4\xEC!\0\v \0E\r\v@ \0(Axq k" I!   \x1B! \0  \x1B! \0("\x7F  \0(\v"\0\r\0\v\v E\r\0 A\xBC\xEA(\0 kO\r\0 (!\x07  (\f"\0G@ (\b" \x006\f \0 6\b\f\n\v ("\x7F Aj ("E\r Aj\v!@ ! "\0Aj! \0("\r\0 \0Aj! \0("\r\0\v A\x006\0\f	\v A\xBC\xEA(\0"\0M@A\xC8\xEA(\0!@ \0 k"AO@  j" Ar6 \0 j 6\0  Ar6\f\v  \0Ar6 \0 j"\0 \0(Ar6A\0!A\0!\vA\xBC\xEA 6\0A\xC8\xEA 6\0 A\bj!\0\f\v\v A\xC0\xEA(\0"I@A\xC0\xEA  k"6\0A\xCC\xEAA\xCC\xEA(\0"\0 j"6\0  Ar6 \0 Ar6 \0A\bj!\0\f\v\vA\0!\0 A/j"\b\x7FA\x8C\xEE(\0@A\x94\xEE(\0\f\vA\x98\xEEB\x7F7\0A\x90\xEEB\x80\xA0\x80\x80\x80\x807\0A\x8C\xEE \nA\fjApqA\xD8\xAA\xD5\xAAs6\0A\xA0\xEEA\x006\0A\xF0\xEDA\x006\0A\x80 \v"j"A\0 k"\x07q" M\r\nA\xEC\xED(\0"@A\xE4\xED(\0" j"	 M\r\v  	I\r\v\vA\xF0\xED-\0\0Aq\r@@A\xCC\xEA(\0"@A\xF4\xED!\0@ \0(\0" M@   \0(jI\r\v \0(\b"\0\r\0\v\vA\0\xFB"A\x7FF\r !A\x90\xEE(\0"\0Ak" q@  k  jA\0 \0kqj!\v  O\rA\xEC\xED(\0"\0@A\xE4\xED(\0" j" M\r \0 I\r\v \xFB"\0 G\r\f\x07\v  k \x07q"\xFB" \0(\0 \0(jF\r !\0\v@ \0A\x7FF\r\0  A0jO\r\0A\x94\xEE(\0" \b kjA\0 kq"\xFBA\x7FF\r  j! \0!\f\v \0! \0A\x7FG\r\f\vA\0!\0\f\b\vA\0!\0\f\v A\x7FG\r\vA\xF0\xEDA\xF0\xED(\0Ar6\0\v \xFB!A\0\xFB!\0 A\x7FF\r \0A\x7FF\r \0 M\r \0 k" A(jM\r\vA\xE4\xEDA\xE4\xED(\0 j"\x006\0A\xE8\xED(\0 \0I@A\xE8\xED \x006\0\v@@@A\xCC\xEA(\0"@A\xF4\xED!\0@  \0(\0" \0("jF\r \0(\b"\0\r\0\v\f\vA\xC4\xEA(\0"\0A\0 \0 M\x1BE@A\xC4\xEA 6\0\vA\0!\0A\xF8\xED 6\0A\xF4\xED 6\0A\xD4\xEAA\x7F6\0A\xD8\xEAA\x8C\xEE(\x006\0A\x80\xEEA\x006\0@ \0At" A\xDC\xEAj"6\xE4\xEA  6\xE8\xEA \0Aj"\0A G\r\0\vA\xC0\xEA A(k"\0A\0 kA\x07q"k"6\0A\xCC\xEA  j"6\0  Ar6 \0 jA(6A\xD0\xEAA\x9C\xEE(\x006\0\f\v  O\r\0  I\r\0 \0(\fA\bq\r\0 \0  j6A\xCC\xEA A\0 kA\x07q"\0j"6\0A\xC0\xEAA\xC0\xEA(\0 j" \0k"\x006\0  \0Ar6  jA(6A\xD0\xEAA\x9C\xEE(\x006\0\f\vA\xC4\xEA(\0 K@A\xC4\xEA 6\0\v  j!A\xF4\xED!\0@@  \0(\0"G@ \0(\b"\0\r\f\v\v \0-\0\fA\bqE\r\vA\xF4\xED!\0@@ \0(\0" M@   \0(j"I\r\v \0(\b!\0\f\v\vA\xC0\xEA A(k"\0A\0 kA\x07q"k"\x076\0A\xCC\xEA  j"6\0  \x07Ar6 \0 jA(6A\xD0\xEAA\x9C\xEE(\x006\0  A\' kA\x07qjA/k"\0 \0 AjI\x1B"A\x1B6 A\xFC\xED)\x007 A\xF4\xED)\x007\bA\xF8\xED 6\0A\xFC\xED A\bj6\0A\xF4\xED 6\0A\x80\xEEA\x006\0 Aj!\0@ \0A\x076 \0A\bj! \0Aj!\0  I\r\0\v  F\r\0  (A~q6   k"Ar6  6\0\x7F A\xFFM@ A\xF8qA\xDC\xEAj!\0\x7FA\xB4\xEA(\0"A Avt"qE@A\xB4\xEA  r6\0 \0\f\v \0(\b\v! \0 6\b  6\fA\f!A\b\f\vA!\0 A\xFF\xFF\xFF\x07M@ A& A\bvg"\0kvAq \0AtrA>s!\0\v  \x006 B\x007 \0AtA\xE4\xECj!@@A\xB8\xEA(\0"A \0t"qE@A\xB8\xEA  r6\0  6\0  6\f\v A \0AvkA\0 \0AG\x1Bt!\0 (\0!@ "(Axq F\r \0Av! \0At!\0  Aqj"("\r\0\v  6  6\vA\b! ! !\0A\f\f\v (\b"\0 6\f  6\b  \x006\bA\0!\0A!A\f\v j 6\0  j \x006\0\vA\xC0\xEA(\0"\0 M\r\0A\xC0\xEA \0 k"6\0A\xCC\xEAA\xCC\xEA(\0"\0 j"6\0  Ar6 \0 Ar6 \0A\bj!\0\f\vA\xB0\xEAA06\0A\0!\0\f\v \0 6\0 \0 \0( j6 A\0 kA\x07qj"	 Ar6 A\0 kA\x07qj"  	j"k!@A\xCC\xEA(\0 F@A\xCC\xEA 6\0A\xC0\xEAA\xC0\xEA(\0 j"6\0  Ar6\f\vA\xC8\xEA(\0 F@A\xC8\xEA 6\0A\xBC\xEAA\xBC\xEA(\0 j"6\0  Ar6  j 6\0\f\v ("AqAF@ Axq!\b (\f!@ A\xFFM@ (\b"\0 F@A\xB4\xEAA\xB4\xEA(\0A~ Avwq6\0\f\v \0 6\f  \x006\b\f\v (!\x07@  G@ (\b" 6\f  6\b\f\v@ ("\x7F Aj ("E\r Aj\v!\0@ \0! "Aj!\0 ("\r\0 Aj!\0 ("\r\0\v A\x006\0\f\vA\0!\v \x07E\r\0@ ("\0At"(\xE4\xEC F@ A\xE4\xECj 6\0 \rA\xB8\xEAA\xB8\xEA(\0A~ \0wq6\0\f\v@  \x07(F@ \x07 6\f\v \x07 6\v E\r\v  \x076 ("@  6  6\v ("E\r\0  6  6\v  \bj"(!  \bj!\v  A~q6  Ar6  j 6\0 A\xFFM@ A\xF8qA\xDC\xEAj!\x7FA\xB4\xEA(\0"A Avt"qE@A\xB4\xEA  r6\0 \f\v (\b\v!  6\b  6\f  6\f  6\b\f\vA! A\xFF\xFF\xFF\x07M@ A& A\bvg"kvAq AtrA>s!\v  6 B\x007 AtA\xE4\xECj!@@A\xB8\xEA(\0"\0A t"qE@A\xB8\xEA \0 r6\0  6\0  6\f\v A AvkA\0 AG\x1Bt! (\0!\0@ \0"(Axq F\r Av!\0 At!  \0Aqj"("\0\r\0\v  6  6\v  6\f  6\b\f\v (\b" 6\f  6\b A\x006  6\f  6\b\v 	A\bj!\0\f\v@ \x07E\r\0@ ("At"(\xE4\xEC F@ A\xE4\xECj \x006\0 \0\rA\xB8\xEA 	A~ wq"	6\0\f\v@  \x07(F@ \x07 \x006\f\v \x07 \x006\v \0E\r\v \0 \x076 ("@ \0 6  \x006\v ("E\r\0 \0 6  \x006\v@ AM@   j"\0Ar6 \0 j"\0 \0(Ar6\f\v  Ar6  j" Ar6  j 6\0 A\xFFM@ A\xF8qA\xDC\xEAj!\0\x7FA\xB4\xEA(\0"A Avt"qE@A\xB4\xEA  r6\0 \0\f\v \0(\b\v! \0 6\b  6\f  \x006\f  6\b\f\vA!\0 A\xFF\xFF\xFF\x07M@ A& A\bvg"\0kvAq \0AtrA>s!\0\v  \x006 B\x007 \0AtA\xE4\xECj!@@ 	A \0t"qE@A\xB8\xEA  	r6\0  6\0  6\f\v A \0AvkA\0 \0AG\x1Bt!\0 (\0!@ "(Axq F\r \0Av! \0At!\0  Aqj"("\r\0\v  6  6\v  6\f  6\b\f\v (\b"\0 6\f  6\b A\x006  6\f  \x006\b\v A\bj!\0\f\v@ 	E\r\0@ ("At"(\xE4\xEC F@ A\xE4\xECj \x006\0 \0\rA\xB8\xEA \vA~ wq6\0\f\v@  	(F@ 	 \x006\f\v 	 \x006\v \0E\r\v \0 	6 ("@ \0 6  \x006\v ("E\r\0 \0 6  \x006\v@ AM@   j"\0Ar6 \0 j"\0 \0(Ar6\f\v  Ar6  j" Ar6  j 6\0 \b@ \bAxqA\xDC\xEAj!A\xC8\xEA(\0!\0\x7FA \bAvt" qE@A\xB4\xEA  r6\0 \f\v (\b\v!  \x006\b  \x006\f \0 6\f \0 6\b\vA\xC8\xEA 6\0A\xBC\xEA 6\0\v A\bj!\0\v \nAj$\0 \0\v\x84\f\b\x7F@ \0E\r\0 \0A\bk" \0Ak(\0"Axq"\0j!@ Aq\r\0 AqE\r  (\0"k"A\xC4\xEA(\0I\r \0 j!\0@@@A\xC8\xEA(\0 G@ (\f! A\xFFM@  (\b"G\rA\xB4\xEAA\xB4\xEA(\0A~ Avwq6\0\f\v (!  G@ (\b" 6\f  6\b\f\v ("\x7F Aj ("E\r Aj\v!@ !\b "Aj! ("\r\0 Aj! ("\r\0\v \bA\x006\0\f\v ("AqAG\rA\xBC\xEA \x006\0  A~q6  \0Ar6  \x006\0\v  6\f  6\b\f\vA\0!\v E\r\0@ ("At"(\xE4\xEC F@ A\xE4\xECj 6\0 \rA\xB8\xEAA\xB8\xEA(\0A~ wq6\0\f\v@  (F@  6\f\v  6\v E\r\v  6 ("@  6  6\v ("E\r\0  6  6\v  O\r\0 ("AqE\r\0@@@@ AqE@A\xCC\xEA(\0 F@A\xCC\xEA 6\0A\xC0\xEAA\xC0\xEA(\0 \0j"\x006\0  \0Ar6 A\xC8\xEA(\0G\rA\xBC\xEAA\x006\0A\xC8\xEAA\x006\0\vA\xC8\xEA(\0" F@A\xC8\xEA 6\0A\xBC\xEAA\xBC\xEA(\0 \0j"\x006\0  \0Ar6 \0 j \x006\0\v Axq \0j!\0 (\f! A\xFFM@ (\b" F@A\xB4\xEAA\xB4\xEA(\0A~ Avwq6\0\f\v  6\f  6\b\f\v (!\x07  G@ (\b" 6\f  6\b\f\v ("\x7F Aj ("E\r Aj\v!@ !\b "Aj! ("\r\0 Aj! ("\r\0\v \bA\x006\0\f\v  A~q6  \0Ar6 \0 j \x006\0\f\vA\0!\v \x07E\r\0@ ("At"(\xE4\xEC F@ A\xE4\xECj 6\0 \rA\xB8\xEAA\xB8\xEA(\0A~ wq6\0\f\v@  \x07(F@ \x07 6\f\v \x07 6\v E\r\v  \x076 ("@  6  6\v ("E\r\0  6  6\v  \0Ar6 \0 j \x006\0  G\r\0A\xBC\xEA \x006\0\v \0A\xFFM@ \0A\xF8qA\xDC\xEAj!\x7FA\xB4\xEA(\0"A \0Avt"\0qE@A\xB4\xEA \0 r6\0 \f\v (\b\v!\0  6\b \0 6\f  6\f  \x006\b\vA! \0A\xFF\xFF\xFF\x07M@ \0A& \0A\bvg"kvAq AtrA>s!\v  6 B\x007 AtA\xE4\xECj!\x7F@\x7FA\xB8\xEA(\0"A t"qE@A\xB8\xEA  r6\0  6\0A!A\b\f\v \0A AvkA\0 AG\x1Bt! (\0!@ "(Axq \0F\r Av! At!  Aqj"("\r\0\v  6A! !A\b\v!\0 ! \f\v (\b" 6\f  6\bA!\0A\b!A\0\v!  j 6\0  6\f \0 j 6\0A\xD4\xEAA\xD4\xEA(\0Ak"A\x7F \x1B6\0\v\v\xAD\v\x07\x7F \0 j!@@ \0("Aq\r\0 AqE\r \0(\0" j!@@@ \0 k"\0A\xC8\xEA(\0G@ \0(\f! A\xFFM@  \0(\b"G\rA\xB4\xEAA\xB4\xEA(\0A~ Avwq6\0\f\v \0(! \0 G@ \0(\b" 6\f  6\b\f\v \0("\x7F \0Aj \0("E\r \0Aj\v!@ !\b "Aj! ("\r\0 Aj! ("\r\0\v \bA\x006\0\f\v ("AqAG\rA\xBC\xEA 6\0  A~q6 \0 Ar6  6\0\v  6\f  6\b\f\vA\0!\v E\r\0@ \0("At"(\xE4\xEC \0F@ A\xE4\xECj 6\0 \rA\xB8\xEAA\xB8\xEA(\0A~ wq6\0\f\v@ \0 (F@  6\f\v  6\v E\r\v  6 \0("@  6  6\v \0("E\r\0  6  6\v@@@@ ("AqE@A\xCC\xEA(\0 F@A\xCC\xEA \x006\0A\xC0\xEAA\xC0\xEA(\0 j"6\0 \0 Ar6 \0A\xC8\xEA(\0G\rA\xBC\xEAA\x006\0A\xC8\xEAA\x006\0\vA\xC8\xEA(\0" F@A\xC8\xEA \x006\0A\xBC\xEAA\xBC\xEA(\0 j"6\0 \0 Ar6 \0 j 6\0\v Axq j! (\f! A\xFFM@ (\b" F@A\xB4\xEAA\xB4\xEA(\0A~ Avwq6\0\f\v  6\f  6\b\f\v (!\x07  G@ (\b" 6\f  6\b\f\v ("\x7F Aj ("E\r Aj\v!@ !\b "Aj! ("\r\0 Aj! ("\r\0\v \bA\x006\0\f\v  A~q6 \0 Ar6 \0 j 6\0\f\vA\0!\v \x07E\r\0@ ("At"(\xE4\xEC F@ A\xE4\xECj 6\0 \rA\xB8\xEAA\xB8\xEA(\0A~ wq6\0\f\v@  \x07(F@ \x07 6\f\v \x07 6\v E\r\v  \x076 ("@  6  6\v ("E\r\0  6  6\v \0 Ar6 \0 j 6\0 \0 G\r\0A\xBC\xEA 6\0\v A\xFFM@ A\xF8qA\xDC\xEAj!\x7FA\xB4\xEA(\0"A Avt"qE@A\xB4\xEA  r6\0 \f\v (\b\v!  \x006\b  \x006\f \0 6\f \0 6\b\vA! A\xFF\xFF\xFF\x07M@ A& A\bvg"kvAq AtrA>s!\v \0 6 \0B\x007 AtA\xE4\xECj!@@A\xB8\xEA(\0"A t"qE@A\xB8\xEA  r6\0  \x006\0 \0 6\f\v A AvkA\0 AG\x1Bt! (\0!@ "(Axq F\r Av! At!  Aqj"("\r\0\v  \x006 \0 6\v \0 \x006\f \0 \x006\b\v (\b" \x006\f  \x006\b \0A\x006 \0 6\f \0 6\b\v\vW\x7F~@ \0\xADB\x07|B\xF8\xFF\xFF\xFF\x83A\x88\xE6(\0"\0\xAD|"B\xFF\xFF\xFF\xFFX@ \xA7"?\0AtM\r K\r\vA\xB0\xEAA06\0A\x7F\vA\x88\xE6 6\0 \0\v\0A\xA4\xEE(\0E@A\xA8\xEE 6\0A\xA4\xEE \x006\0\v\v\0 \0$\v"\0 \0 G@ \0 A>  \0kAugAtkA\xFF\v\v\xD7\x7F|~#\0Ak"\r$\0@ Ak!\b Ak! A\bk!@@@@@@@  \0kAu"\v\0\v A\bk"+\0" \0+\0"cE\r \0 9\0  9\0\f\v \0 \0A\bj A\bk\x80\f\v \0 \0A\bj \0Aj A\bk\x81\f\v \0 \0A\bj \0Aj \0Aj A\bk\x82\f\v \vAL@ Aq@ \0" "F\r@ \0"A\bj"\0 F\r \0! +\b" +\0"cE\r\0@@  9\0  "F@ !\f\v  A\bk"+\0"c\r\v\v  9\0\f\0\v\0\v@ " \0F\r\0@ \0"A\bj"\0 F\r \0! +\b" +\0"cE\r\0@  9\0  "A\bk"+\0"c\r\0\v  9\0\f\0\v\0\v\f\v E@ \0 G@ \0" "G@  \0k"\0Au"AN@  \0AvAqjAk"AkAm!\0@ \0A\0H@   \x86 \0!\x07@ AH\r\0 AkAv"\n \0H\r\0  \0AtAr"\b  \bAtj+\0  \0Atj+cj"	Atj+\0"  \0Atj+\0"c\r\0@@  \x07Atj 9\0 \n 	"\bH\r\0  \b"\x07AtAr"	  	Atj+\0  \x07Atj+cj"	Atj+\0" cE\r\v\v  \bAtj 9\0\v \0Ak!\0\f\v\v\v  kAu!	 !\b@  \bG@ \b+\0" +\0"c@ \b 9\0  9\0A\0!@ 	AH\r\0 	AkAv!\nA! A\bj!\x07@ 	AL@ \x07+\0!\f\v +" \x07+\0"  d"\x07\x1B!AA \x07\x1B!\v  +\0"c\r\0@@  Atj 9\0 \n "\0H\r\0  \0At"Ar"Atj!\x07@ 	 Aj"L@ \x07+\0!\f\v  Atj+\0" \x07+\0"  d"\x07\x1B!   \x07\x1B!\v \0!  cE\r\v\v  \0Atj 9\0\v\v \bA\bj!\b\f\v\v  kAu!@ AJ@ !\bA\0!\x07 "AN@@ +\0! ! AkAm!\f@ \x07At"	Ar!\n  \x07Atj"\x07A\bj!\0\x7F  	Aj"	L@ \0+\0! \n\f\v \x07Aj"+\0" \0+\0"  d"\x07\x1B!  \0 \x07\x1B!\0 	 \n \x07\x1B\v!\x07  9\0 \0! \x07 \fL\r\0\v \0" \bA\bk"\bF@ \0 9\0\f\v  \b+\x009\0 \b 9\0  A\bj"  kAu\x86\v\v Ak! A\bk!\f\v\v\v\v\f\v \0 \vAtAxqj!@ \vA\x81O@ \0  \x80 \0A\bj A\bk"\v \x80 \0Aj A\bj" \b\x80 \v  \x80 \0+\0! \0 +\x009\0  9\0\f\v  \0 \x80\v Ak!@ Aq"\v\r\0 \0A\bk+\0 \0+\0c\r\0@ \0"+\0" "A\bk+\0c@@ \0"A\bj!\0  +\bcE\r\0\v\f\v@ \0A\bj"\0 O\r  \0+\0cE\r\0\v\v \0 I@@  A\bk"+\0c\r\0\v\v@ \0 I@ \0+\0! \0 +\x009\0  9\0@ \0"A\bj!\0  +\bcE\r\0\v@  A\bk"+\0c\r\0\v\f\v\v \0A\bk" G@  +\x009\0\v  9\0A\0!\f\v\v \rAj!B\0!B\0!#\0A0k"$\0  \0+\0"9 @ "A\bk+\0 d@ \0!@ "\bA\bj!  \b+\bcE\r\0\v\f\v \0!@ A\bj" O\r  +\0cE\r\0\v\v  6,  I@@  A\bk"+\0c\r\0\v\v  O"\bE@ +\0!  +\x009\0  9\0  A\bj"6,\v  A\bk"6 B\x007 B\x007\b@  kA\xF1\x07N@ P@B\0! Aj")\0! + !@ B\xC0\0Q@  7\0 +\0 cE\xAD \x86 \x84! B|! A\bj!\f\v\v )\b! (!\v P@ !B\0! A\bj"\x07)\0! + !@ B\xC0\0Q@ \x07 7\0 +\0 c\xAD \x86 \x84! B|! A\bk!\f\v\v\v (,"  Aj A\bj\x85  A\x80A\0 )"P\x1Bj"6,  A\x80|A\0 )\b"P\x1Bj"6\f\v\v A j! Aj"(\0"\n A,j"(\0"\fkAu!\x7F@ Aj")\0" A\bj")\0"\x84P@ Aj" Am"\x07k!\f\vA\xC0\0! A?k"\x07 B\0R\r\v !	 \x07A\0 \x07A\0J\x1B\xAD! +\0!B\0!B\0! \f!@  R@  +\0 cE\xAD \x86 \x84"7\0 B|! A\bj!\f\v\v )\0! \x07! 	\v!\x07B\0!@ B\0R\r\0 \x07A\0 \x07A\0J\x1B\xAD!B\0! \n!@  Q\r  +\0 +\0c\xAD \x86 \x84"7\0 B|! A\bk!\f\0\v\0\v \f \n  \x85  (\0 A\0 )\0P\x1BAtj6\0  (\0 \x07A\0 )\0P\x1BAtk6\0 A,j!\x07 Aj!	 A\bj!\n@ Aj"\f)\0"B\0R@@ B\0R@B\x7F y\xA7A?s"\xAD\x86B\x7F\x85! \x07(\0 Atj" 	(\0"G@ +\0!  +\x009\0  9\0\v  \x83! 	 A\bk6\0\f\v\v \fB\x007\0 \x07 	(\0A\bj6\0\f\v \n)\0"B\0R@@ B\0R@B\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\0 y"\x88! 	(\0 \xA7AtjA\xF8k" \x07(\0"G@ +\0!  +\x009\0  9\0\v  \x83! \x07 A\bj6\0\f\v\v \nB\x007\0\v\v (,A\bk" \0G@ \0 +\x009\0\v  + 9\0  \b:\0  6\0 A0j$\0 \r(!@ \r-\0\bAG\r\0 \0 \x83! A\bj"\b \x83@ ! E\r\f\v E\r\0 \b!\0\f\v \0   \v\xFF A\bj!\0A\0!\f\v\v \rAj$\0\v6|\x7F  +\0" +\0"  d"\x1B9\0    \x1B9\0 \0  \x84\v\xC3|\x7F  +\0" \0+\0"  d"\x1B9\0 \0   \x1B9\0  +\0" +\0"  d"\x1B9\0    \x1B"9\0   \0+\0"  d"\x1B9\0 \0   \x1B9\0  +\0" +\0"  d"\0\x1B9\0    \0\x1B"9\0   +\0"  d"\0\x1B9\0    \0\x1B9\0\v\x96|\x7F  +\0" \0+\0"  d"\x07\x1B9\0 \0   \x07\x1B9\0  +\0" +\0"  d"\x07\x1B9\0    \x07\x1B9\0   \x84  +\0" +\0"  d"\x07\x1B9\0    \x07\x1B9\0 \0  \x84   \x84\v\xAA\x7F|A!@@@@@@  \0kAu\0\v A\bk"+\0"\x07 \0+\0"\bcE\r \0 \x079\0  \b9\0A\v \0 \0A\bj \0Aj A\bk\x81A\v \0 \0A\bj \0Aj \0Aj A\bk\x82A\v \0 \0A\bj \0Aj"\x80 \0Aj!@ " F\r@ +\0"\b +\0"\x07cE\r\0@@  \x079\0 \0 "F@ \0!\f\v \b A\bk"+\0"\x07c\r\v\v  \b9\0 Aj"A\bG\r\0 A\bj F\v A\bj! !\f\0\v\0\v \0 \0A\bj A\bk\x80\v \vN|  \0+\0" +\0"  d"\x1B9\0 \0 \0+\0 +\0"   \x1B" c"\x1B9\0  +\0  \x1B9\0\vm~\x7F|@@ )\0"P\r\0 )\0P\r\0  B} \x837\0  )\0"B} \x837\0 \0 z\xA7Atj"+\0!\x07   z\xA7Atk"+\x009\0  \x079\0\f\v\v\vt\x7F|@ AH\r\0 \0 AkAv"Atj"+\0" A\bk"+\0"cE\r\0@@ !  9\0 E\r\0 ! \0 AkAv"Atj"+\0" c\r\v\v  9\0\v\v4\x7F \0 A\xE4\0n"At/\xA0\xC2;\0\0 \0  A\xE4\0lkAt/\xA0\xC2;\0 \0Aj\v,\x7F \0 A\x90\xCE\0n"At/\xA0\xC2;\0\0 \0Aj  A\x90\xCE\0lk\x87\v,\x7F \0 A\xC0\x84=n"At/\xA0\xC2;\0\0 \0Aj  A\xC0\x84=lk\x88\v\0A\0\vR\0 \0E@A\vA\0!@@ -\0\xB0\xEEAG\r Aj"A\x80G\r\0\vA\v A\xB0\xEEjA:\0\0 AtA\x006\xB0\xEF \0 6\0A\0\v1\x7FA!@ \0A\xFF\0K\r\0 \0-\0\xB0\xEEAG\r\0 \0At 6\xB0\xEFA\0!\v \v\0A\0\v-\0A\xA4\xEEA\x006\0A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG@\vA\0d\0\v\0A\xD0\v/\x7F@ \0(\b@ \0 \0(\b"Ak6\b \r\v \0 \0(\0(\0\0\v\vM\x7FA \0 \0AM\x1B!@@ \xF8"\0\rA\xE8\xF3(\0"\0@ \0\b\0\f\v\vA\xC2"\0A\xA8\xE36\0 \0A\x88\xE4A\f\0\v \0\vn\x7FA\xA4\xEEA\x006\0A \0\0!\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AF@A\0\nA\xA4\xEEA\x006\0A\xBCA\xA4\xEE(\0!A\xA4\xEEA\x006\0A\0!\0 AF\r\v \0\vA\0d\0\v\x89\0@@\x7F -\0AG@A?!A\xBA\f\v (\0A\xA4\xEEA\x006\0A\0!A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r E\rA\x89\v!\0A\xA4\xEEA\x006\0A\xBB  \0\rA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\0\v\vA\0d\0\v\0A\0"\0@ \0A\xA8\xC0\0\v\v\0 \0A\0A\xFC\0\xFC\v\0 \0\v\0 \0-\0AF@ \0(\0\x8E\v\v\x1B\0 \0\x94 \0A\x006x \0\x8E \0Aj\x8E\v\xEA\x7F#\0Ak"$\0 A:\0\f  \x006\b \0\x94 \0 \0(x"A\xFF\xFF\xFF\xFF\x07qAk" A\x80\x80\x80\x80xqr"6x@@\x7F A\0H@ \rA\xA4\xEEA\x006\0A\xBD A\bj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\xC8\0\f\v A\xFE\xFF\xFF\xFF\x07G\rA\xA4\xEEA\x006\0A\xBD A\bj\bA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\rA\v \0j\x8E\v A\bj\x96 Aj$\0\v!\0 A\bj\x96 \0\0\v#\0 \0-\0E@A?A\xE5\xC0\0\v \0(\0\x8E \0A\0:\0\vJ\x7F \xF7"A\rj\x91"A\x006\b  6  6\0 A\fj! Aj"@   \xFC\n\0\0\v \0 6\0 \0\vC\0 \0A\xAC\xE46\0A\xA4\xEEA\x006\0A\xBE \0Aj \vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ \0\v\0\v[\x7F \0A\xC0\xE46\0 (\0! ,\0\v!A\xA4\xEEA\x006\0A\xBE \0Aj   A\0H\x1B\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ \0\v\0\vC\0 \0A\xC0\xE46\0A\xA4\xEEA\x006\0A\xBE \0Aj \vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AG@ \0\v\0\vY\x7F \0 \0(H"Ak r6H \0(\0"A\bq@ \0 A r6\0A\x7F\v \0B\x007 \0 \0(,"6 \0 6 \0  \0(0j6A\0\v\xA2\0 \0E@A\0\v\x7F@ \0\x7F A\xFF\0M\r@A\x8C\xE6(\0(\0E@ A\x80\x7FqA\x80\xBFF\rA\xB0\xEAA6\0\f\v A\xFFM@ \0 A?qA\x80r:\0 \0 AvA\xC0r:\0\0A\f\v A\x80@qA\x80\xC0G A\x80\xB0OqE@ \0 A?qA\x80r:\0 \0 A\fvA\xE0r:\0\0 \0 AvA?qA\x80r:\0A\f\v A\x80\x80kA\xFF\xFF?M@ \0 A?qA\x80r:\0 \0 AvA\xF0r:\0\0 \0 AvA?qA\x80r:\0 \0 A\fvA?qA\x80r:\0A\f\vA\xB0\xEAA6\0\vA\x7FA\v\f\v \0 :\0\0A\v\v\x7F\x7F~ \0\xBD"B4\x88\xA7A\xFFq"A\xFFG| E@  \0D\0\0\0\0\0\0\0\0a\x7FA\0 \0D\0\0\0\0\0\0\xF0C\xA2 \xA0!\0 (\0A@j\v6\0 \0\v  A\xFE\x07k6\0 B\xFF\xFF\xFF\xFF\xFF\xFF\xFF\x87\x80\x7F\x83B\x80\x80\x80\x80\x80\x80\x80\xF0?\x84\xBF \0\v\v\xBC\x7F~#\0A@j"$\0 A\x856< A)j! A\'j! A(j!@@@@@A\0!@  \vA\xFF\xFF\xFF\xFF\x07sJ\r  \vj!\v (<"\n!@@@@ \n-\0\0"	@@@@ 	A\xFFq"	E@ !\x07\f\v 	A%G\r !	@ 	-\0A%G@ 	!\x07\f\v Aj! 	-\0! 	Aj"\x07!	 A%F\r\0\v\v  \x076<  \nk" \vA\xFF\xFF\xFF\xFF\x07s"	J\r	 \0@ \0 \n \xA2\v \r\x07 \x07Aj!A\x7F!@ \x07,\0A0k"A	K\r\0 \x07-\0A$G\r\0 \x07Aj!A! !\v  6<A\0!\f@ ,\0\0"A k"\x07AK@ !\f\v !A \x07t"\x07A\x89\xD1qE\r\0@  Aj"6< \x07 \fr!\f ,\0"A k"\x07A O\r !A \x07t"\x07A\x89\xD1q\r\0\v\v@ A*F@\x7F@ ,\0A0k"A	K\r\0 -\0A$G\r\0\x7F \0E@  AtjA\n6\0A\0\f\v  Atj(\0\v!\r Aj!A\f\v \r Aj! \0E@  6<A\0!A\0!\r\f\v  (\0"Aj6\0 (\0!\rA\0\v!  6< \rA\0N\rA\0 \rk!\r \fA\x80\xC0\0r!\f\f\v A<j\xA3"\rA\0H\r\n (<!\vA\0!A\x7F!\b\x7FA\0 -\0\0A.G\r\0 -\0A*F@\x7F@ ,\0A0k"\x07A	K\r\0 -\0A$G\r\0 Aj!\x7F \0E@  \x07AtjA\n6\0A\0\f\v  \x07Atj(\0\v\f\v \r Aj!A\0 \0E\r\0  (\0"\x07Aj6\0 \x07(\0\v!\b  6< \bA\0N\f\v  Aj6< A<j\xA3!\b (<!A\v!@ !\x07A! ",\0\0"A\xFB\0kAFI\r\v Aj! \x07A:l jA\xBF\xC4j-\0\0"AkA\xFFqA\bI\r\0\v  6<@ A\x1BG@ E\r\f A\0N@ \0E@  Atj 6\0\f\f\v   Atj)\x0070\f\v \0E\r\b A0j  \xA4\f\v A\0N\r\vA\0! \0E\r\b\v \0-\0\0A q\r\v \fA\xFF\xFF{q" \f \fA\x80\xC0\0q\x1B!A\0!\fA\xBA\b! !@@\x7F@@@@@@\x7F@@@@@@@ -\0\0"\xC0"ASq  AqAF\x1B  \x07\x1B"A\xD8\0k!	\n\0\v@ A\xC1\0k\x07\v\0\v A\xD3\0F\r\v\f\v )0!A\xBA\b\f\vA\0!@@@@@@@ \x07\b\0\v (0 \v6\0\f\x1B\v (0 \v6\0\f\v (0 \v\xAC7\0\f\v (0 \v;\0\f\v (0 \v:\0\0\f\v (0 \v6\0\f\v (0 \v\xAC7\0\f\vA\b \b \bA\bM\x1B!\b A\br!A\xF8\0!\v ! A q!\x07 )0""B\0R@@ Ak" \xA7Aq-\0\xD0\xC8 \x07r:\0\0 B\x88"B\0R\r\0\v\v !\n P\r A\bqE\r AvA\xBA\bj!A!\f\f\v ! )0""B\0R@@ Ak" \xA7A\x07qA0r:\0\0 B\x88"B\0R\r\0\v\v !\n A\bqE\r \b  k"  \bH\x1B!\b\f\v )0"B\0S@ B\0 }"70A!\fA\xBA\b\f\v A\x80q@A!\fA\xBB\b\f\vA\xBC\bA\xBA\b Aq"\f\x1B\v!  \xA5!\n\v  \bA\0Hq\r A\xFF\xFF{q  \x1B!@ B\0R\r\0 \b\r\0 !\nA\0!\b\f\v \b P  \nkj"  \bH\x1B!\b\f\r\v -\x000!\f\v\v\x7FA\xFF\xFF\xFF\xFF\x07 \b \bA\xFF\xFF\xFF\xFF\x07O\x1B""A\0G!\x07@@@ (0"A\xBB \x1B"\n"AqE\r\0 E\r\0@ -\0\0E\r Ak"A\0G!\x07 Aj"AqE\r \r\0\v\v \x07E\r@ -\0\0E\r\0 AI\r\0@A\x80\x82\x84\b (\0"\x07k \x07rA\x80\x81\x82\x84xqA\x80\x81\x82\x84xG\r Aj! Ak"AK\r\0\v\v E\r\v@  -\0\0E\r Aj! Ak"\r\0\v\vA\0\v" \nk  \x1B" \nj! \bA\0N@ ! !\b\f\f\v ! !\b -\0\0\r\f\v\v )0"B\0R\rA\0!\f	\v \b@ (0\f\vA\0! \0A  \rA\0 \xA6\f\v A\x006\f  >\b  A\bj60A\x7F!\b A\bj\v!	A\0!@@ 	(\0"\x07E\r\0 Aj \x07\x9F"\x07A\0H\r \x07 \b kK\r\0 	Aj!	  \x07j" \bI\r\v\vA=! A\0H\r\f \0A  \r  \xA6 E@A\0!\f\vA\0!\x07 (0!	@ 	(\0"\nE\r Aj \n\x9F"\n \x07j"\x07 K\r \0 Aj \n\xA2 	Aj!	  \x07K\r\0\v\v \0A  \r  A\x80\xC0\0s\xA6 \r   \rH\x1B!\f\b\v  \bA\0Hq\r	A=! \0 +0 \r \b   \x07\xA7"A\0N\r\x07\f\n\v -\0!	 Aj!\f\0\v\0\v \0\r	 E\rA!@  Atj(\0"	@  Atj 	 \xA4A!\v Aj"A\nG\r\f\v\v\v A\nO@A!\v\f\n\v@  Atj(\0\rA!\v Aj"A\nG\r\0\v\f	\vA!\f\v  :\0\'A!\b !\n !\v \b  \nk" \b J\x1B"\b \fA\xFF\xFF\xFF\xFF\x07sJ\rA=! \r \b \fj"\x07 \x07 \rH\x1B" 	K\r \0A   \x07 \xA6 \0  \f\xA2 \0A0  \x07 A\x80\x80s\xA6 \0A0 \b A\0\xA6 \0 \n \xA2 \0A   \x07 A\x80\xC0\0s\xA6\f\v\v\vA\0!\v\f\vA=!\vA\xB0\xEA 6\0\vA\x7F!\v\v A@k$\0 \v\v\xC3\x7F \0-\0\0A qE@@ \0("\x7F  \0\x9E\r \0(\v \0("k I@ \0   \0($\0\f\v@@ \0(PA\0H\r\0 E\r\0 !@  j"Ak-\0\0A\nG@ Ak"\r\f\v\v \0   \0($\0 I\r  k! \0(!\f\v !\v   \xF6 \0 \0( j6\v\v\vs\x7F \0(\0",\0\0A0k"A	K@A\0\v@A\x7F! A\xCC\x99\xB3\xE6\0M@A\x7F  A\nl"j  A\xFF\xFF\xFF\xFF\x07sK\x1B!\v \0 Aj"6\0 ,\0! ! ! A0k"A\nI\r\0\v \v\xB4\0@@@@@@@@@@@@@@@@@@@ A	k\0\x07\b	\n\v\f\r\v  (\0"Aj6\0 \0 (\x006\0\v  (\0"Aj6\0 \0 4\x007\0\v  (\0"Aj6\0 \0 5\x007\0\v  (\0"Aj6\0 \0 4\x007\0\v  (\0"Aj6\0 \0 5\x007\0\v  (\0A\x07jAxq"A\bj6\0 \0 )\x007\0\v  (\0"Aj6\0 \0 2\x007\0\v  (\0"Aj6\0 \0 3\x007\0\v  (\0"Aj6\0 \0 0\0\x007\0\v  (\0"Aj6\0 \0 1\0\x007\0\v  (\0A\x07jAxq"A\bj6\0 \0 )\x007\0\v  (\0"Aj6\0 \0 5\x007\0\v  (\0A\x07jAxq"A\bj6\0 \0 )\x007\0\v  (\0A\x07jAxq"A\bj6\0 \0 )\x007\0\v  (\0"Aj6\0 \0 4\x007\0\v  (\0"Aj6\0 \0 5\x007\0\v  (\0A\x07jAxq"A\bj6\0 \0 +\x009\0\v \0 \xA8\v\v\x88\x7F~ \0B\x80\x80\x80\x80Z@@ Ak" \0" \0B\n\x80"\0B\n~}\xA7A0r:\0\0 B\xFF\xFF\xFF\xFF\x9FV\r\0\v\v \0\xA7! \0B\nZ@@ Ak" " A\nn"A\nlkA0r:\0\0 A\xE3\0K\r\0\v\v @ Ak" A0r:\0\0\v \vt\x7F#\0A\x80k"$\0@  L\r\0 A\x80\xC0q\r\0  k"A\x80 A\x80I"\x1B"@   \xFC\v\0\v E@@ \0 A\x80\xA2 A\x80k"A\xFFK\r\0\v\v \0  \xA2\v A\x80j$\0\v\xE4\x7F|~#\0A\xB0k"\f$\0 \fA\x006\xAC@ \xBD"B\0S@ \x9A"\xBD!A!A\xC4\b!\f\v A\x80q@A!A\xC7\b!\f\vA\xCA\bA\xC5\b Aq"\x1B! E!\v@ B\x80\x80\x80\x80\x80\x80\x80\xF8\xFF\0\x83B\x80\x80\x80\x80\x80\x80\x80\xF8\xFF\0Q@ \0A   Aj" A\xFF\xFF{q\xA6 \0  \xA2 \0A\x8BA\xBE A q"\x07\x1BA\xFFA\xC4 \x07\x1B  b\x1BA\xA2 \0A    A\x80\xC0\0s\xA6    J\x1B!\n\f\v \fA\x90j!@\x7F@  \fA\xACj\xA0" \xA0"D\0\0\0\0\0\0\0\0b@ \f \f(\xAC"Ak6\xAC A r"A\xE1\0G\r\f\v A r"A\xE1\0F\r \f(\xAC!A  A\0H\x1B\f\v \f Ak"6\xAC D\0\0\0\0\0\0\xB0A\xA2!A  A\0H\x1B\v!\v \fA\xE8A\0 A\0N\x1Bj"!\x07@ \x07 \xFC"6\0 \x07Aj!\x07  \xB8\xA1D\0\0\0\0e\xCD\xCDA\xA2"D\0\0\0\0\0\0\0\0b\r\0\v@ A\0L@ !\b !	 \x07!\f\v !	 !\b@A \b \bAO\x1B!\b@ \x07Ak" 	I\r\0 \b\xAD!\x1BB\0!@  5\0 \x1B\x86 |" B\x80\x94\xEB\xDC\x80"B\x80\x94\xEB\xDC~}>\0 Ak" 	O\r\0\v B\x80\x94\xEB\xDCT\r\0 	Ak"	 >\0\v@ 	 \x07"I@ Ak"\x07(\0E\r\v\v \f \f(\xAC \bk"\b6\xAC !\x07 \bA\0J\r\0\v\v \bA\0H@ \vAjA	nAj! A\xE6\0F!@A	A\0 \bk"\x07 \x07A	O\x1B!\n@  	M@A\0A 	(\0\x1B!\x07\f\vA\x80\x94\xEB\xDC \nv!\rA\x7F \ntA\x7Fs!A\0!\b 	!\x07@ \x07 \x07(\0" \nv \bj6\0  q \rl!\b \x07Aj"\x07 I\r\0\vA\0A 	(\0\x1B!\x07 \bE\r\0  \b6\0 Aj!\v \f \f(\xAC \nj"\b6\xAC  \x07 	j"	 \x1B"\x07 Atj   \x07kAu J\x1B! \bA\0H\r\0\v\vA\0!\b@  	M\r\0  	kAuA	l!\bA\n!\x07 	(\0"A\nI\r\0@ \bAj!\b  \x07A\nl"\x07O\r\0\v\v \v \bA\0 A\xE6\0G\x1Bk A\xE7\0F \vA\0Gqk"\x07  kAuA	lA	kH@ \fA\x84`A\xECc A\0H\x1Bj \x07A\x80\xC8\0j"A	m"\rAtj!\nA\n!\x07  \rA	lk"A\x07L@@ \x07A\nl!\x07 Aj"A\bG\r\0\v\v@ \n(\0"  \x07n" \x07lk"\rE \nAj" Fq\r\0@ AqE@D\0\0\0\0\0\0@C! \x07A\x80\x94\xEB\xDCG\r 	 \nO\r \nAk-\0\0AqE\r\vD\0\0\0\0\0@C!\vD\0\0\0\0\0\0\xE0?D\0\0\0\0\0\0\xF0?D\0\0\0\0\0\0\xF8?  F\x1BD\0\0\0\0\0\0\xF8? \r \x07Av"F\x1B \r I\x1B!@ \r\0 -\0\0A-G\r\0 \x9A! \x9A!\v \n  \rk"6\0  \xA0 a\r\0 \n  \x07j"\x076\0 \x07A\x80\x94\xEB\xDCO@@ \nA\x006\0 	 \nAk"\nK@ 	Ak"	A\x006\0\v \n \n(\0Aj"\x076\0 \x07A\xFF\x93\xEB\xDCK\r\0\v\v  	kAuA	l!\bA\n!\x07 	(\0"A\nI\r\0@ \bAj!\b  \x07A\nl"\x07O\r\0\v\v \nAj"\x07   \x07K\x1B!\v@ "\x07 	M"E@ Ak"(\0E\r\v\v@ A\xE7\0G@ A\bq!\r\f\v \bA\x7FsA\x7F \vA \v\x1B" \bJ \bA{Jq"\n\x1B j!\vA\x7FA~ \n\x1B j! A\bq"\r\r\0Aw!@ \r\0 \x07Ak(\0"\nE\r\0A\n!A\0! \nA\np\r\0@ "\rAj! \n A\nl"pE\r\0\v \rA\x7Fs!\v \x07 kAuA	l! A_qA\xC6\0F@A\0!\r \v  jA	k"A\0 A\0J\x1B"  \vJ\x1B!\v\f\vA\0!\r \v  \bj jA	k"A\0 A\0J\x1B"  \vJ\x1B!\v\vA\x7F!\n \vA\xFD\xFF\xFF\xFF\x07A\xFE\xFF\xFF\xFF\x07 \v \rr"\x1BJ\r \v A\0GjAj!@ A_q"A\xC6\0F@ \b A\xFF\xFF\xFF\xFF\x07sJ\r \bA\0 \bA\0J\x1B!\f\v  \b \bAu"s k\xAD \xA5"kAL@@ Ak"A0:\0\0  kAH\r\0\v\v Ak" :\0\0 AkA-A+ \bA\0H\x1B:\0\0  k" A\xFF\xFF\xFF\xFF\x07sJ\r\v  j" A\xFF\xFF\xFF\xFF\x07sJ\r \0A    j" \xA6 \0  \xA2 \0A0   A\x80\x80s\xA6@@@ A\xC6\0F@ \fA\x90jA	r!\b  	 	 K\x1B"!	@ 	5\0 \b\xA5!@  	G@  \fA\x90jM\r@ Ak"A0:\0\0  \fA\x90jK\r\0\v\f\v  \bG\r\0 Ak"A0:\0\0\v \0  \b k\xA2 	Aj"	 M\r\0\v @ \0A\xB9A\xA2\v \x07 	M\r \vA\0L\r@ 	5\0 \b\xA5" \fA\x90jK@@ Ak"A0:\0\0  \fA\x90jK\r\0\v\v \0 A	 \v \vA	N\x1B\xA2 \vA	k! 	Aj"	 \x07O\r \vA	J! !\v \r\0\v\f\v@ \vA\0H\r\0 \x07 	Aj \x07 	K\x1B!\n \fA\x90jA	r!\b 	!\x07@ \b \x075\0 \b\xA5"F@ Ak"A0:\0\0\v@ \x07 	G@  \fA\x90jM\r@ Ak"A0:\0\0  \fA\x90jK\r\0\v\f\v \0 A\xA2 Aj! \v \rrE\r\0 \0A\xB9A\xA2\v \0  \b k" \v  \vH\x1B\xA2 \v k!\v \x07Aj"\x07 \nO\r \vA\0N\r\0\v\v \0A0 \vAjAA\0\xA6 \0   k\xA2\f\v \v!\v \0A0 A	jA	A\0\xA6\v \0A    A\x80\xC0\0s\xA6    J\x1B!\n\f\v  AtAuA	qj!@ A\fK\r\0D\0\0\0\0\0\0\xF0?A4 Atk\xF4! -\0\0A-F@  \x9A \xA1\xA0\x9A!\f\v  \xA0 \xA1!\v  \f(\xAC"\x07 \x07Au"s k\xAD \xA5"F@ Ak"A0:\0\0 \f(\xAC!\x07\v Ar! A q!	 Ak"\r Aj:\0\0 AkA-A+ \x07A\0H\x1B:\0\0 A\bqE A\0Lq!\b \fA\x90j!\x07@ \x07" \xFC"\x07A\xD0\xC8j-\0\0 	r:\0\0  \x07\xB7\xA1D\0\0\0\0\0\x000@\xA2!@ Aj"\x07 \fA\x90jkAG\r\0 D\0\0\0\0\0\0\0\0a \bq\r\0 A.:\0 Aj!\x07\v D\0\0\0\0\0\0\0\0b\r\0\vA\x7F!\n A\xFB\xFF\xFF\xFF\x07   \rk"	jkJ\r\0 \0A   Aj \x07 \fA\x90jk" Ak H\x1B  \x1B"\b 	 jj"\x07 \xA6 \0  \xA2 \0A0  \x07 A\x80\x80s\xA6 \0 \fA\x90j \xA2 \0A0 \b kA\0A\0\xA6 \0 \r 	\xA2 \0A   \x07 A\x80\xC0\0s\xA6  \x07  \x07J\x1B!\n\v \fA\xB0j$\0 \n\v\xB9~\x7F  (\0A\x07jAxq"Aj6\0 \0 )\0! )\b!#\0A k"	$\0 B\xFF\xFF\xFF\xFF\xFF\xFF?\x83!~ B0\x88B\xFF\xFF\x83"\xA7"\bA\x81\xF8\0kA\xFDM@ B\x86 B<\x88\x84! \bA\x80\xF8\0k\xAD!@ B\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\x83"B\x81\x80\x80\x80\x80\x80\x80\x80\bZ@ B|!\f\v B\x80\x80\x80\x80\x80\x80\x80\x80\bR\r\0 B\x83 |!\vB\0  B\xFF\xFF\xFF\xFF\xFF\xFF\xFF\x07V"\b\x1B! \b\xAD |\f\v@  \x84P\r\0 B\xFF\xFFR\r\0 B\x86 B<\x88\x84B\x80\x80\x80\x80\x80\x80\x80\x84!B\xFF\f\v \bA\xFE\x87K@B\0!B\xFF\f\vA\x80\xF8\0A\x81\xF8\0 P"\n\x1B"\0 \bk"A\xF0\0J@B\0!B\0\f\v  B\x80\x80\x80\x80\x80\x80\xC0\0\x84 \n\x1B!A\0!\n \0 \bG@ 	Aj!\n ! !@A\x80 k"\bA\xC0\0q@  \bA@j\xAD\x86!B\0!\f\v \bE\r\0  \b\xAD"\x07\x86 A\xC0\0 \bk\xAD\x88\x84!  \x07\x86!\v \n 7\0 \n 7\b 	) 	)\x84B\0R!\n\v@ A\xC0\0q@  A@j\xAD\x88!B\0!\f\v E\r\0 A\xC0\0 k\xAD\x86  \xAD"\x88\x84!  \x88!\v 	 7\0 	 7\b 	)\bB\x86 	)\0"B<\x88\x84!@ \n\xAD B\xFF\xFF\xFF\xFF\xFF\xFF\xFF\xFF\x83\x84"B\x81\x80\x80\x80\x80\x80\x80\x80\bZ@ B|!\f\v B\x80\x80\x80\x80\x80\x80\x80\x80\bR\r\0 B\x83 |!\v B\x80\x80\x80\x80\x80\x80\x80\b\x85  B\xFF\xFF\xFF\xFF\xFF\xFF\xFF\x07V"\b\x1B! \b\xAD\v! 	A j$\0 B\x80\x80\x80\x80\x80\x80\x80\x80\x80\x7F\x83 B4\x86\x84 \x84\xBF9\0\v\xAA\x7F \0(T"(\0! (" \0( \0("\x07k"  I\x1B"@  \x07 \xF6  (\0 j"6\0  ( k"6\v    K\x1B"@   \xF6  (\0 j"6\0  ( k6\v A\0:\0\0 \0 \0(,"6 \0 6 \v\x86\x7F#\0Ak"$\0 A\xF7\xFF\xFF\xFF\x07I@@ A\nM@ \0 :\0\v\f\v AxqA\bj"\x91! Aj" A\x80\x80\x80\x80xr6\b  6  6\0 \0 (\f6\b \0 )7\0 \0(\0!\0\v Aj$\0 \0\v\xA3\0\v2\x7F#\0A k"$\0  (6  )7\b \0 A\bj\xAC A j$\0\v/\0 \0,\0\vA\0H@ \0(\b \0(\0\xF9\v \0 (\b6\b \0 )\x007\0\v\xAE\x7F  \0(\bA\xFF\xFF\xFF\xFF\x07qAkA\n \0,\0\v"A\0H"\x1B" \0(  \x1B"kK@ \0   j k  A\0  \xAE \0\v @ \0(\0 \0 A\0H\x1B! @  j  \xFC\n\0\0\v  j!@ \0,\0\vA\0H@ \0 6\f\v \0 A\xFF\0q:\0\v\v  jA\0:\0\0\v \0\v\xB2\x7F#\0A k"\b$\0 \0!	  j"A\xF7\xFF\xFF\xFF\x07O@\xA3\0\vA\xF6\xFF\xFF\xFF\x07 A\n 	(\bA\xFF\xFF\xFF\xFF\x07qAk 	,\0\vA\0N\x1B"	At"  I\x1B 	A\xF3\xFF\xFF\xFFK\x1BAxqA\bj"\n\x91! \0(\0 \0 \0,\0\vA\0H\x1B!	@ E\r\0 E\r\0  	 \xFC\n\0\0\v@ E\r\0 E\r\0  j \x07 \xFC\n\0\0\v   j"\x07k!@  \x07F\r\0 E\r\0  j j  	j j \xFC\n\0\0\v   j j"jA\0:\0\0 \b 6 \b 6 \b \nA\x80\x80\x80\x80xr"6 \b 6 \b \b)7\b \0 \bA\bj\xAC \bA j$\0\v\0 \0 \xAA!\0 Aj"@ \0  \xFC\n\0\0\v\v\x9F\x7F\x7F \xF7" \0(\bA\xFF\xFF\xFF\xFF\x07qAkA\n \0,\0\v"A\0H"\x1B"M@ \0(\0 \0 \x1B! @   \xFC\n\0\0\v@ \0,\0\vA\0H@ \0 6\f\v \0 A\xFF\0q:\0\v\v  jA\0:\0\0 \0\f\v \0   k \0(  \x1B"A\0   \xAE \0\v\ve\x7F \0(\bA\xFF\xFF\xFF\xFF\x07q" M@ \0 Ak  kAj \0("A\0   \xAE \0\v \0 6 \0(\0! @   \xFC\n\0\0\v  jA\0:\0\0 \0\vP\x7F A\vO@ \0A\n A\nk \0-\0\vA\xFF\0q"A\0   \xAE \0\v \0 :\0\v @ \0  \xFC\n\0\0\v \0 jA\0:\0\0 \0\v\xCB\x7F#\0A0k"$\0  6$  \xF76( (\0!  ( ,\0\v" A\0H"\x1B6     \x1B6  )$7  )7\b \0 A\bj"(" Aj"("j\xAA \0(\0 \0 \0,\0\vA\0H\x1B!\0 @ \0 (\0 \xFC\n\0\0\v \0 j!\0 @ \0 (\0 \xFC\n\0\0\v \0 jA\0:\0\0 A0j$\0\v\xD4\x07\x7F#\0A k"$\0#\0Ak"$\0 A\bj!@ Aj" A j"F\r\0 A\0N\r\0 A-:\0\0A\0 k! Aj!\v "\x07\x7F " k"\bA	L@A= \bA  ArgkA\xD1	lA\fv"  At(\xF0\xC1IkAjH\r\v\x7F A\xBF\x84=M@ A\x8F\xCE\0M@ A\xE3\0M@ A	M@  A0r:\0\0 Aj\f\v  At/\xA0\xC2;\0\0 Aj\f\v A\xE7\x07M@  A\xFF\xFFqA\xE4\0n"A0r:\0\0   A\xE4\0lkA\xFF\xFFqAt/\xA0\xC2;\0 Aj\f\v  \x87\f\v A\x9F\x8DM@  A\x90\xCE\0n"A0j:\0\0 Aj  A\x90\xCE\0lk\x87\f\v  \x88\f\v A\xFF\xC1\xD7/M@ A\xFF\xAC\xE2M@  A\xC0\x84=n"A0j:\0\0 Aj  A\xC0\x84=lk\x88\f\v  \x89\f\v A\xFF\x93\xEB\xDCM@  A\x80\xC2\xD7/n"A0j:\0\0 Aj  A\x80\xC2\xD7/lk\x89\f\v  A\x80\xC2\xD7/n"At/\xA0\xC2;\0\0 Aj  A\x80\xC2\xD7/lk\x89\v!A\0\v6 \x07 6\0 A\fj" (\b6\0  (\f6 Aj$\0 \0! Aj"\0! (\f!#\0Ak"$\0   \0k\xAA!\0  6\b  k"@ \0  \xFC\n\0\0\v \0 jA\0:\0\0 A:\0\f@@ A\bj"-\0E@A\xA4\xEEA\x006\0 \xB6A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v\f\vA\0d\0\v Aj$\0 A j$\0\v\0 \0 \x9B"A\xA4\xE56\0 \v>\x7F#\0A k"$\0 \0(\0!\0 A\x006 B\x007 B\x007\0 A\x006\b \0 \xAC A j$\0\v\0 \0 6 \0 6\0\vO\x7F#\0Ak"$\0 A\bj \0  \0(\0(\f\0 (!\0 (\f! (\0! (\b! Aj$\0 \0 F  Fq\v\0 \0 (F (\0 Fq\v\0A\xA8\v\x81\x7F@#\0A\x90\bk"$\0A\xB0\xEA(\0!\x07 Aj!@@@@\x7F Aj!A\xDB\f!@ "A\x99K\r\0@ E@A\0!\f\v At/\xE0\xC8"E\r\v A\x94\xCBj!\v "\xF7"A\x80\bO@  A\xFF\x07\xF6 A\0:\0\xFF\x07A\xC4\0\f\v   Aj\xF6A\0\v"Aj\0\vA\xB0\xEA(\0!\v AG\rA\xFA !\v -\0\0E@  6\0#\0Ak"$\0  6\f#\0A\xA0k"$\0  Aj"6\x94 A\xFF\x076\x98 A\0A\x90\xFC\v\0 B\x7F7L A\xC16$  A\x94j6T  A\x9Fj6, A\0:\0\0A\0!#\0A\xD0k"$\0  6\xCC A\xA0jA\0A(\xFC\v\0  (\xCC6\xC8A\0 A\xC8j A\xD0\0j A\xA0j\xA1A\0N@  (\0"A_q6\0@@@ (0E@ A\xD0\x0060 A\x006 B\x007 (,!  6,\f\v (\r\v \x9E\r\v  A\xC8j A\xD0\0j A\xA0j\xA1\v A q! @ A\0A\0 ($\0 A\x0060  6, A\x006 ( B\x007\v  (\0 r6\0\v A\xD0j$\0 A\xA0j$\0 Aj$\0 Aj!\vA\xB0\xEA \x076\0 \0  Aj\xA8 A\x90\bj$\0\f\v\xE1\0\v\v\xD0\x7F#\0Ak"$\0@ (\0"@ ( ,\0\v" A\0H\x1B@ A\xF8 A\xF8 \xF7\xAD (\0!\v Aj ("  (\0(\0A\xA4\xEEA\x006\0A\xC4  Aj\vA\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r Aj\xAB\v \0 (\b6\b \0 )\x007\0 B\x007\0 A\x006\b Aj$\0\v! Aj\xAB \0\v\'\x7F \0 (\0  ,\0\v"\0A\0H"\x1B ( \0 \x1B\xAD\v\xCB\x7F#\0A k"$\0 A\bj  A\x07j\xA8!A\xA4\xEEA\x006\0A\xC5 Aj  A\xA4\xEE(\0!A\xA4\xEEA\x006\0@@ AG@A\xA4\xEEA\x006\0A\xD2\0 \0 Aj\v!A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r Aj\xAB \xAB A\x80\xDB6\0  )\x007\b A j$\0 \v!\f\v! Aj\xAB\v \xAB \0\v\x07\0 \0\xEB\v\x98\x7F~#\0Ak"$\0 A\x90\xE66\f  \x006\b  )\b7\0#\0Ak"\0$\0A\xC2! )\0!A\xA4\xEEA\x006\0 \0 7\b \0 7\0A\xC6  \0 !A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG@ A\x8C\xDBA\xC7\f\0\v!\0 \xC3 \0\0\v\x07\0 \0(\v_\x7FA\xA4\xEEA\x006\0A\xD2 \0A\x1BjA|q"\0!\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0@ AG@ \0E\r @ \0A\0 \xFC\v\0\v \0Aj\vA\0d\0\v\xCA\0\v5\0A\xA4\xEEA\x006\0 \0Ak\xCFA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG@\vA\0d\0\v\0 \0@ \0Ak"\0 \0(\0Aj6\0\v\vw\x7F@@ \0E\r\0 \0Ak" (\0"Ak6\0 AG\r\0 \0A\vk-\0\0\r\0 \0Ak(\0"@A\xA4\xEEA\x006\0  \0\0A\xA4\xEE(\0!A\xA4\xEEA\x006\0 AF\r\v \0\xC3\v\vA\0d\0\v\0\xE1\0\v<\x7F@ \0-\0\0\x7F  \0-\0"AG@ Aq\r \0A:\0\v AG\v\vA\xECA\0\xC6\0\v\n\0 \0A\x81;\0\0\v\v\0A\xAD\xE8A\0:\0\0\v\x9D\x7FA\x94\xE6(\0!\0A\xA4\xEEA\x006\0 \0A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0@ \0AG@A\xA4\xEEA\x006\0A\xD5A\xE1A\0\rA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\r\vA\0\nA\xA4\xEEA\x006\0A\xD5A\xD9A\0\rA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AG\r\0A\0d\v\0\v\xFE\x7F@@A\xEC\xF3-\0\0E@A\xA4\xEEA\x006\0A\xF0\xF3A\xD7\x8B!A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r @A\xA4\xEEA\x006\0A\xD5A\xC2A\0\rA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r\0\vA\xEC\xF3A:\0\0\vA\xED\xF3-\0\0E@A\xA4\xEEA\x006\0A\xF0\xF3(\0A\xF0\xF3\x8C!A\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF\r \rA\xED\xF3A:\0\0\vA\f\xF8"\0E\r \0A\x006 \0A\xDC\x006\0 \0A\xF4\xF3(\x006\bA\xF4\xF3 \x006\0\vA\0d\0\v\v:\0@A\xF4\xF3(\0"\0@A\xF4\xF3 \0(\b6\0 \0( \0(\0\0\0 \0\xF9\f\v\vA\xED\xF3A\0:\0\0\v3\0A\xA4\xEEA\x006\0A\xD7A\0\bA\xA4\xEE(\0!\0A\xA4\xEEA\x006\0 \0AF@A\0d\0\v\v\xBD	\x7F#\0Ak"\b$\0A \0 \0AM\x1B""\0 \0AjApq" \0 K\x1B"AqE@\x7F \bA\fj!A0 A\xB0\x7FK\r\0A0\x7F A\xB0\x7FO@A\xB0\xEAA06\0A\0\f\vA\0A A\vjAxq A\vI\x1B"Aj\xF8"E\r\0 A\bk!\0@ AqE@ \0!\f\v Ak"\x07(\0"	Axq AjApqA\bk"AA\0  \0kAM\x1Bj" \0k"k! 	AqE@ \0(\0!\0  6  \0 j6\0\f\v   (AqrAr6  j" (Ar6 \x07  \x07(\0AqrAr6\0 \0 j" (Ar6 \0 \xFA\v@ ("AqE\r\0 Axq"\0 AjM\r\0   AqrAr6  j" \0 k"Ar6 \0 j"\0 \0(Ar6  \xFA\v A\bj\v"E\r\0  6\0A\0\v!A\0 \b(\f \x1B!\v \bAj$\0 "\0\x7F \0\x7F !\0A\0!#\0A k"$\0A\xF8\xF3(\0"E@A\x8C\xF4A\x80\x81\xF46\0A\xF8\xF3A\x8C\xF46\0A\x8C\xF4!\v \0AjAv"\x07Aj!@@@@ "\0A\x80\xF8F@A\0!\f\v \0Aj"Aq\r \0/" kAqA\0  K\x1B j" I@ \0  k"; \0 A\xFF\xFFqAtj"\0 ; \0A\0;\0 \0Aj"AqE\r A\xFA 6\b A\xA76 A\xA36\0A\x9D\f \xC6\0\v  \x07M\r \0/\0!@ E@A\xF8\xF3 AtA\x80\xF4j6\0\f\v  ;\0\v \0A\0;\0\v A j$\0 \f\v A\xFA 6 A\x926 A\xA36A\x9D\f Aj\xC6\0\v \0/\0AtA\x80\xF4j! \0!\f\0\v\0\v\v\v\xEB\x7F@ \0A\x80\xF4I\r\0 \0A\x80\xF8O\r\0 \0Ak! \0Ak!A\xF8\xF3(\0"!@@@ "\0E\r\0 \0A\x80\xF8F\r\0  \0 \0/"AtjF@ \0 /\0 j;\f\v \0  /\0"AtjF@   j;\0 E@A\xF8\xF3 6\0  \0/\0;\0\f\v  A\x80\xF4kAv;\0\f \0/\0AtA\x80\xF4j! \0!\f\v\0\v\v  A\x80\xF4kAv;\0A\xF8\xF3 6\0\v\v \0\xF9\v\r\0 \0( (F\vt\x7F E@ \0( (F\v \0 F@A\v ("-\0\0!@ \0("-\0\0"\0E\r\0 \0 G\r\0@ -\0! -\0"\0E\r Aj! Aj! \0 F\r\0\v\v \0 F\v\xD2\x7F#\0A\xD0\0k"$\0@\x7FA \0( (F\r\0A\0 A\xEC\xDCA\x9C\xDD\xD3"E\r\0 (\0"E\r AjA\0A8\xFC\v\0 A:\0K A\x7F6   \x006  6 A6D  Aj A (\0(\0 (,"AF@  ($6\0\v AF\v! A\xD0\0j$\0 \v A\xC86\b A\xE66 A\xE3\r6\0A\x9D\f \xC6\0\v\x97\x7F#\0A@j"$\0 \0 \0(\0"A\bk(\0"\x07j!@ Ak(\0"( (F@A\0  \x07\x1B!\f\v  \0"L@ B\x007 A\x006  6\f  \x006\b  6 B\x007 B\x007$ B\x007, A\x006< B\x81\x80\x80\x80\x80\x80\x80\x8074  Aj  AA\0 (\0(	\0 (\r\v B\x007 A\x006  6\f  \x006\b  6 B\x007 B\x007$ B\x007, B\x007\x003 A\x006< A:\0;  Aj AA\0 (\0(\x07\0A\0!@@ ((\0\v (A\0 ($AF\x1BA\0 ( AF\x1BA\0 (,AF\x1B!\f\v (AG@ (,\r ( AG\r ($AG\r\v (!\v A@k$\0 \vv\x7F \0($"E@ \0 6 \0 6 \0A6$ \0 \0(86\v@@ \0( \0(8G\r\0 \0( G\r\0 \0(AG\r \0 6\v \0A:\x006 \0A6 \0 Aj6$\v\v\0 \0( (\b(F@   \xD4\v\v5\0 \0( (\b(F@   \xD4\v \0(\b"\0    \0(\0(\0\v{\x7F \0("Aq!\x7F -\x007AF@ A\bu" E\r (\0 j(\0\f\v A\bu E\r\0  \0(\0(68A\0!A\0\v! \0(\0"\0   j A Aq\x1B \0(\0(\0\vr\x7F \0( (\b(F@   \xD4\v \0(\f! \0Aj"   \xD7@ AI\r\0  Atj! \0Aj!\0@ \0   \xD7 -\x006\r \0A\bj"\0 I\r\0\v\v\v\xF7\x7F#\0A@j"$\0@@@ (A\xF6\xDFF@ A\x006\0\f\v@ \0  \0-\0\bAq\x7FA E\r A\xEC\xDCA\xCC\xDD\xD3"E\r -\0\bAqA\0G\v\xD1!\v @A! (\0"E\r  (\x006\0\f\v A\xEC\xDCA\xFC\xDD\xD3"E\r (\0"@  (\0"\x076\0\v (\b" \0(\b"A\x7FsqA\x07q\r A\x7Fs qA\xE0\0q\r \0(\f"\0(" (\f"(G\r\vA!\f\v A\xF4\xDFF@ A\xEC\xDCA\xAC\xDE\xD3E!\f\vA\0! \0A\xEC\xDCA\xFC\xDD\xD3"@ AqE\r\x7FA\0!@@A\0 E\r A\xEC\xDCA\xFC\xDD\xD3"E\r (\b (\b"A\x7Fsq\rA (\f"\0( (\f"(F\r AqE\r \0A\xEC\xDCA\xFC\xDD\xD3"\r\0\v \0A\xEC\xDCA\xE0\xDE\xD3"E\r\0  \xDA!\v \v!\f\v \0A\xEC\xDCA\xE0\xDE\xD3"@ AqE\r  \xDA!\f\v \0A\xEC\xDCA\x9C\xDD\xD3"\0E\r\0 A\xEC\xDCA\x9C\xDD\xD3"E\r\0 A\bjA\0A8\xFC\v\0  \x07A\0G:\0; A\x7F6  \x006\f  6 A64  Aj \x07A (\0(\0 ("AF@  (A\0 \x07\x1B6\0\v AF!\v A@k$\0 \vV\x7F@ E\r\0 A\xEC\xDCA\xE0\xDE\xD3"E\r\0 (\b \0(\bA\x7Fsq\r\0 \0(\f( (\f(G\r\0 \0(( ((F!\v \v\x9A\0 \0A:\x005@  \0(G\r\0 \0A:\x004@ \0("E@ \0A6$ \0 6 \0 6 AG\r \0(0AF\r\f\v  F@ \0("AF@ \0 6 !\v \0(0AG\r AF\r\f\v \0 \0($Aj6$\v \0A:\x006\v\v\xC2\x7F@ \0 (\b \xD1@  (G\r (AF\r  6\v@ \0 (\0 \xD1@@ ( G@  (G\r\v AG\r A6 \v  6  (,AF\r \0Aj" \0(\fAtj!@@@ \x7F@  M\r\0 A\0;4    A \xDD -\x006\r\0 -\x005AG\r -\x004AF@ (AF\rA!\x07A! \0-\0\bAqE\r\f\vA! \0-\0\bAq\rA\f\vAA Aq\x1B\v6, \x07\r\f\v A6,\f\v A\bj!\f\0\v\0\v \0(\f! \0Aj"    \xDE AI\r  Atj! \0Aj!@ \0(\b"\0AqE@ ($AG\r\v@ -\x006\r     \xDE A\bj" I\r\0\v\f\v \0AqE@@ -\x006\r ($AF\r     \xDE A\bj" I\r\0\f\v\0\v@ -\x006\r ($AF@ (AF\r\v     \xDE A\bj" I\r\0\v\f\v  6  ((Aj6( ($AG\r\0 (AG\r\0 A:\x006\v\vK\x7F \0("A\bu!\x07 \0(\0"\0   Aq\x7F (\0 \x07j(\0 \x07\v j A Aq\x1B  \0(\0(	\0\vI\x7F \0("A\bu! \0(\0"\0  Aq\x7F (\0 j(\0 \v j A Aq\x1B  \0(\0(\x07\0\v\x8A\0@ \0 (\b \xD1@  (G\r (AF\r  6\v \0 (\0 \xD1@@ ( G@  (G\r\v AG\r A6 \v  6 @ (,AF\r\0 A\0;4 \0(\b"\0   A  \0(\0(	\0 -\x005AF@ A6, -\x004E\r\f\v A6,\v  6  ((Aj6( ($AG\r (AG\r A:\x006\v \0(\b"\0     \0(\0(\x07\0\v\v\xA6\0@ \0 (\b \xD1@  (G\r (AF\r  6\v \0 (\0 \xD1E\r\0@ ( G@  (G\r\v AG\r A6 \v  6  6   ((Aj6(@ ($AG\r\0 (AG\r\0 A:\x006\v A6,\v\v\x9B\x7F \0 (\b \xD1@    \xDB\v -\x005!\x07 \0(\f! A\0:\x005 -\x004!\b A\0:\x004 \0Aj"	     \xDD \x07 -\x005"\nr!\x07 \b -\x004"\vr!\b@ AI\r\0 	 Atj!	 \0Aj!@ -\x006\r@ \vAq@ (AF\r \0-\0\bAq\r\f\v \nAqE\r\0 \0-\0\bAqE\r\v A\0;4      \xDD -\x005"\n \x07rAq!\x07 -\x004"\v \brAq!\b A\bj" 	I\r\0\v\v  \x07Aq:\x005  \bAq:\x004\v9\0 \0 (\b \xD1@    \xDB\v \0(\b"\0      \0(\0(	\0\v\0 \0 (\b \xD1@    \xDB\v\vC\x7F#\0Ak"$\0  (\x006\f \0  A\fj \0(\0(\0"\0@  (\f6\0\v Aj$\0 \0\v<\x7F@ \0Ak(\0"E\r\0 A\xF0\xE5A\xFC\xDD\xD3E\r\0 \0(\0\v \0A\bk(\0" \0Ak \x1B\v\0A\x99\v\0A\xEE\v\0 \0A\xAC\xE46\0 \0Aj\xE9 \0\v-\x7F \0(\0"Ak"\0 \0(\0Ak"\x006\0 \0A\0H@ A\fk\xF9\v\v\r\0 \0\xE8 \0\xF9\v\0 \0A\xC0\xE46\0 \0Aj\xE9 \0\v\r\0 \0\xEB \0\xF9\v\0 \0$\0\v\0#\0 \0kApq"\0$\0 \0\v\0#\0\v\v\xB8\xDA\x9B\0A\x80\b\v\xF4=banda_maxima_hz\0banda_minima_hz\0Float64Array\0Float32Array\0-+   0X0x\0-0X+0X 0X-0x+0x 0x\0emscripten::clamped_memory_view\0tau\0unsigned short\0unsigned int\0std::get: wrong alternative for variant\0right\0irfft\0nfft\0set\0float\0std::get: variant is valueless\0picos\0pedacos\0alta_r_depois\0cortes\0espectros do grave com grades diferentes\0espectros do grave com janelas diferentes\0r_antes\0opcoes\0ativas\0observar_duas\0observar_duas: sao duas receitas\0amostras\0sugerir_com_regras\0janelas\0alta_apoio_s\0media_apoio_s\0inicio_s\0duracao_s\0fim_s\0custo_da_troca_s\0%s:%d: %s\0erro desconhecido do motor\0Motor\0constructor\0vector\0Unknown error\0Error\0sugerir\0dir\0inverter\0observar\0segmentar\0deve_parar\0analisar_par\0nenhum espectro para somar\0unsigned char\0alta_r\0esq\0/emsdk/emscripten/system/lib/libcxxabi/src/private_typeinfo.cpp\0/emsdk/emscripten/system/lib/libcxxabi/src/fallback_malloc.cpp\0alvo\0motivo\0erro\0primeiro\0r_apoio\0inicio\0alta_ganho\0desfecho\0dialogo\0cancelado\0alinhado\0unico\0ErroDeMedicao\0observacao\0terminate_handler unexpectedly threw an exception\0nan\0sem fala em comum\0pouca fala em comum\0im\0receitas discordam\0bool\0std::bad_function_call\0normal\0bad_array_new_length\0push\0unsigned long long\0unsigned long\0std::wstring\0basic_string\0std::string\0std::u16string\0std::u32string\0eg\0alcance_do_lag\0inf\0ref\0r_depois_grave\0r_antes_grave\0r_do_grave\0espectro_do_grave\0parte_do_grave\0e_grave\0sem grave\0regras_da_ponte\0analisar_com_fonte\0analise\0alta_score\0media_score\0nome\0name\0double\0polaridade\0atraso no limite do alcance\0void\0terminate_handler unexpectedly returned\0condition_variable wait failed\0mutex lock failed\0condition_variable::wait: mutex not locked\0unique_lock::unlock: not locked\0Unknown error %d\0rc\0std::bad_alloc\0generic\0desliza\0baixa\0taxa\0ErroDeTaxa\0polaridade incerta\0direita\0troca de receita\0beta\0sem_pausa\0corte fora de pausa\0passa\0cobertura\0outra\0_inicios: o passo da janela precisa ser de pelo menos 1 amostra\0grave: o passo da janela precisa ser de pelo menos 1 amostra\0regra\0ajuste tira grave da soma\0ajuste n\xC3\xA3o melhora a soma\0energia\0e_cheia\0media\0testemunha\0ea\0invertida\0troca\0confianca\0correla\xC3\xA7\xC3\xA3o fraca\0W\0NAN\0H\0INF\0catching a class without an object?\0__cxa_guard_acquire detected recursive initialization: do you have a function-local static variable whose initialization depends on that function?\0emscripten::memory_view<short>\0emscripten::memory_view<unsigned short>\0emscripten::memory_view<int>\0emscripten::memory_view<unsigned int>\0emscripten::memory_view<float>\0emscripten::memory_view<uint8_t>\0emscripten::memory_view<int8_t>\0emscripten::memory_view<uint16_t>\0emscripten::memory_view<int16_t>\0emscripten::memory_view<uint64_t>\0emscripten::memory_view<int64_t>\0emscripten::memory_view<uint32_t>\0emscripten::memory_view<int32_t>\0emscripten::memory_view<char>\0emscripten::memory_view<unsigned char>\0emscripten::memory_view<signed char>\0emscripten::memory_view<long>\0emscripten::memory_view<unsigned long>\0emscripten::memory_view<double>\0regras_r3\0rfft_em: buffers de saida menores que N/2 + 1\0.\0(null)\0std::__libcpp_tls_create() failed in __cxa_thread_atexit()\0: o tamanho precisa ser potencia de dois, veio \0irfft_em: saida deve ter tamanho \0fonte desconhecida: \0receita desconhecida: \0\0\0\0\0\0\xA8\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\0\x1B\0\0\0\xD4p\0\0\xB4\0\0d\0\0NSt3__210__function6__funcIZN9phaseslip16ContadorDeBandas5Dados8prepararIffEEvNS_4spanIKT_Lm4294967295EEENS6_IKT0_Lm4294967295EEEdEUlvE_FNS_6vectorIdNS_9allocatorIdEEEEvEEE\0\0\0\0\xACp\0\0l\0\0NSt3__210__function6__baseIFNS_6vectorIdNS_9allocatorIdEEEEvEEE\0\xACp\0\0\xB4\0\0ZN9phaseslip16ContadorDeBandas5Dados8prepararIffEEvNSt3__24spanIKT_Lm4294967295EEENS4_IKT0_Lm4294967295EEEdEUlvE_\0\0\0\0\0\0\0T\0\0\0\0\0\0\0\0\0\0\0\0\0\0 \0\0\0!\0\0\0"\0\0\0#\0\0\0$\0\0\0\xD4p\0\0`\0\0\0\0NSt3__210__function6__funcIZN9phaseslip16ContadorDeBandas5Dados8prepararIffEEvNS_4spanIKT_Lm4294967295EEENS6_IKT0_Lm4294967295EEEdEUldbE_FNS_6vectorIdNS_9allocatorIdEEEEdbEEE\0\0\xACp\0\0\0\0NSt3__210__function6__baseIFNS_6vectorIdNS_9allocatorIdEEEEdbEEE\0\0\0\0\xACp\0\0d\0\0ZN9phaseslip16ContadorDeBandas5Dados8prepararIffEEvNSt3__24spanIKT_Lm4294967295EEENS4_IKT0_Lm4294967295EEEdEUldbE_\0\0\0\0\0\0\0\0%\0\0\0&\0\0\0\'\0\0\0(\0\0\0)\0\0\0*\0\0\0+\0\0\0,\0\0\0-\0\0\0\xD4p\0\0\0\0\xA0\0\0NSt3__210__function6__funcIZN9phaseslip16ContadorDeBandas5Dados8prepararIffEEvNS_4spanIKT_Lm4294967295EEENS6_IKT0_Lm4294967295EEEdEUlxE_FdxEEE\0\0\xACp\0\0\xA8\0\0NSt3__210__function6__baseIFdxEEE\0\0\0\xACp\0\0\xD4\0\0ZN9phaseslip16ContadorDeBandas5Dados8prepararIffEEvNSt3__24spanIKT_Lm4294967295EEENS4_IKT0_Lm4294967295EEEdEUlxE_\0\0\0\0\0\0\0t\0\0\0\0\0.\0\0\0/\0\0\x000\0\0\x001\0\0\x002\0\0\x003\0\0\x004\0\0\x005\0\0\0\xD4p\0\0\x80\0\0d\0\0NSt3__210__function6__funcIZN9phaseslip16ContadorDeBandas5Dados8prepararIddEEvNS_4spanIKT_Lm4294967295EEENS6_IKT0_Lm4294967295EEEdEUlvE_FNS_6vectorIdNS_9allocatorIdEEEEvEEE\0\0\0\0\xACp\0\x008\0\0ZN9phaseslip16ContadorDeBandas5Dados8prepararIddEEvNSt3__24spanIKT_Lm4294967295EEENS4_IKT0_Lm4294967295EEEdEUlvE_\0\0\0\0\0\0\0\xD8\0\0\0\0\x006\0\0\x007\0\0\x008\0\0\x009\0\0\0:\0\0\0;\0\0\0<\0\0\0=\0\0\0\xD4p\0\0\xE4\0\0\0\0NSt3__210__function6__funcIZN9phaseslip16ContadorDeBandas5Dados8prepararIddEEvNS_4spanIKT_Lm4294967295EEENS6_IKT0_Lm4294967295EEEdEUldbE_FNS_6vectorIdNS_9allocatorIdEEEEdbEEE\0\0\xACp\0\0\x9C\0\0ZN9phaseslip16ContadorDeBandas5Dados8prepararIddEEvNSt3__24spanIKT_Lm4294967295EEENS4_IKT0_Lm4294967295EEEdEUldbE_\0\0\0\0\0\0<\0\0%\0\0\0>\0\0\0?\0\0\0@\0\0\0A\0\0\0B\0\0\0C\0\0\0D\0\0\0E\0\0\0\xD4p\0\0H\0\0\xA0\0\0NSt3__210__function6__funcIZN9phaseslip16ContadorDeBandas5Dados8prepararIddEEvNS_4spanIKT_Lm4294967295EEENS6_IKT0_Lm4294967295EEEdEUlxE_FdxEEE\0\0\xACp\0\0\xE0\0\0ZN9phaseslip16ContadorDeBandas5Dados8prepararIddEEvNSt3__24spanIKT_Lm4294967295EEENS4_IKT0_Lm4294967295EEEdEUlxE_\0\0\0\xACp\0\0\\\0\0NSt3__210__function6__baseIFNS_10shared_ptrIKN9phaseslip10ObservacaoEEEvEEE\0\0\0\0\0\xC4\0\0I\0\0\0J\0\0\0K\0\0\0L\0\0\0M\0\0\0\xD4p\0\0\xD0\0\0Hb\0\0NSt3__220__shared_ptr_emplaceB9nqe230103IKN9phaseslip10ObservacaoENS_9allocatorIS2_EEEE\0\xD4p\0\x004\0\0P\0\0N9phaseslip10ErroDeTaxaE\0\0\0\0\xD4p\0\0\\\0\0\xD0r\0\0N9phaseslip13ErroDeMedicaoE\0\0\0\0\0\x94\0\0I\0\0\0^\0\0\0_\0\0\0L\0\0\0`\0\0\0\xD4p\0\0\xA0\0\0Hb\0\0NSt3__220__shared_ptr_emplaceB9nqe230103IKN9phaseslip12_GLOBAL__N_18PlanoFftENS_9allocatorIS3_EEEE\0\0\0\0\0\x000\x1B\0\0\x94\0\0\0\x95\0\0\0\x96\0\0\0\x97\0\0\0\x98\0\0\0\x99\0\0\0\x9A\0\0\0\x9B\0\0\0\x9C\0\0\0\xD4p\0\0<\x1B\0\0T\0\0NSt3__210__function6__funcIZN9phaseslip12_GLOBAL__N_116_outra_memoizadaERKNS_8functionIFNS_10shared_ptrIKNS2_10ObservacaoEEEvEEEE3$_0S9_EE\0\0\xACp\0\0\xD0\x1B\0\0ZN9phaseslip12_GLOBAL__N_116_outra_memoizadaERKNSt3__28functionIFNS1_10shared_ptrIKNS_10ObservacaoEEEvEEEE3$_0\0\0\0\0\0\0P\0\0T\0\0\0\xA9\0\0\0\xAA\0\0\0\0\0\0\0\x80\0\0\xAB\0\0\0\xAC\0\0\0\xAD\0\0\0\xAE\0\0\0\xAF\0\0\0\xB0\0\0\0\xB1\0\0\0\xB2\0\0\0\xB3\0\0\0\xD4p\0\0\x8C\0\0T\0\0NSt3__210__function6__funcIZN9phaseslip12_GLOBAL__N_113_decidir_autoERKNS_10shared_ptrIKNS2_10ObservacaoEEES9_RKNS2_15OpcoesTemporaisEE3$_0FS7_vEEE\0\xACp\0\0(\0\0ZN9phaseslip12_GLOBAL__N_113_decidir_autoERKNSt3__210shared_ptrIKNS_10ObservacaoEEES7_RKNS_15OpcoesTemporaisEE3$_0\0\0\0\0\0\0\xC8\0\0\xB4\0\0\0\xB5\0\0\0\xB6\0\0\0\xB7\0\0\0\xB8\0\0\0\xB9\0\0\0\xBA\0\0\0\xBB\0\0\0\xBC\0\0\0\xD4p\0\0\xD4\0\0T\0\0NSt3__210__function6__funcIZN9phaseslip12_GLOBAL__N_113_decidir_autoERKNS_10shared_ptrIKNS2_10ObservacaoEEES9_RKNS2_15OpcoesTemporaisEE3$_1FS7_vEEE\0\xACp\0\0p\0\0ZN9phaseslip12_GLOBAL__N_113_decidir_autoERKNSt3__210shared_ptrIKNS_10ObservacaoEEES7_RKNS_15OpcoesTemporaisEE3$_1\0\0\0\0\0\0\0\0\xBD\0\0\0\xBE\0\0\0\xBF\0\0\0\xC0\0\0\0\xC1\0\0\0\xC2\0\0\0\xC3\0\0\0\xC4\0\0\0\xC5\0\0\0\xD4p\0\0\0\0T\0\0NSt3__210__function6__funcIZN9phaseslip11medir_fonteIffEENS2_6MedidaENS_4spanIKT_Lm4294967295EEENS5_IKT0_Lm4294967295EEEdRKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERKNS2_15OpcoesTemporaisEEUlvE_FNS_10shared_ptrIKNS2_10ObservacaoEEEvEEE\0\0\0\0\xACp\0\0$ \0\0ZN9phaseslip11medir_fonteIffEENS_6MedidaENSt3__24spanIKT_Lm4294967295EEENS3_IKT0_Lm4294967295EEEdRKNS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEERKNS_15OpcoesTemporaisEEUlvE_\0\0\0\0\0\0\0!\0\0\xC6\0\0\0\xC7\0\0\0\xC8\0\0\0\xC9\0\0\0\xCA\0\0\0\xCB\0\0\0\xCC\0\0\0\xCD\0\0\0\xCE\0\0\0\xD4p\0\0!\0\0T\0\0NSt3__210__function6__funcIZN9phaseslip11medir_fonteIddEENS2_6MedidaENS_4spanIKT_Lm4294967295EEENS5_IKT0_Lm4294967295EEEdRKNS_12basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEERKNS2_15OpcoesTemporaisEEUlvE_FNS_10shared_ptrIKNS2_10ObservacaoEEEvEEE\0\0\0\0\xACp\0\0$"\0\0ZN9phaseslip11medir_fonteIddEENS_6MedidaENSt3__24spanIKT_Lm4294967295EEENS3_IKT0_Lm4294967295EEEdRKNS2_12basic_stringIcNS2_11char_traitsIcEENS2_9allocatorIcEEEERKNS_15OpcoesTemporaisEEUlvE_\0\0\0\0\0\0\0dialogo\0\0\0\0\x07\0A\xFD\xC5\0\vW\xC0b@\0\0\0\0\0\x88\xB3@ffffff\xE6?ffffff\xD6?333333\xE3?\0\0\0\0\0\0\xD0?333333\xD3?\x9A\x99\x99\x99\x99\x99\xB9?\x9A\x99\x99\x99\x99\x99\xC9?\0\0\0\0\0\0\xD0?energia\0\0\0\0\x07\0A\xDE\xC6\0\v\xD8\x07D@\0\0\0\0\0@\xCF@\0\0\0\0\0\0\0\0\xCD\xCC\xCC\xCC\xCC\xCC\xDC?333333\xE3?\0\0\0\0\0\0\xD0?\x9A\x99\x99\x99\x99\x99\xD9?\x9A\x99\x99\x99\x99\x99\xB9?\x9A\x99\x99\x99\x99\x99\xC9?\0\0\0\0\0\0\xD0?\0\0\0\0\0\0\0\0\xC4#\0\0\xC4#\0\0\xC4#\0\0\x98p\0\0\xE0#\0\0\xACp\0\0\xCC#\0\0N10emscripten3valE\0\0\xACp\0\0\xE8#\0\0NSt3__212basic_stringIcNS_11char_traitsIcEENS_9allocatorIcEEEE\0ppppdp\0\0\0hp\0\0\xC4#\0\0\xC4#\0\0@$\0\0\xACp\0\0H$\0\0N10emscripten11memory_viewIfEE\0\0\xECo\0\0\xC4#\0\0\xC4#\0\0\x98p\0\0\xC4#\0\0\xE0#\0\0\xC4#\0\0\xFCo\0\0\xACp\0\0\x90$\0\0N12_GLOBAL__N_15MotorE\0\0\x8Cq\0\0\xB8$\0\0\0\0\0\0\x88$\0\0PN12_GLOBAL__N_15MotorE\0\x8Cq\0\0\xE0$\0\0\0\0\0\x88$\0\0PKN12_GLOBAL__N_15MotorE\0pp\0v\0vp\0\0\0\0\xA8$\0\0pp\0\0\0\0\0\0\xC4#\0\0\xA8$\0\0\xC4#\0\0\xC4#\0\0\x98p\0\0\xC4#\0\0pppppdp\0\xE0#\0\0\xC4#\0\0\0\0\0\0T%\0\0I\0\0\0\x9B\0\0\x9C\0\0L\0\0\0\x9D\0\0\xD4p\0\0`%\0\0Hb\0\0NSt3__220__shared_ptr_emplaceB9nqe230103IN10emscripten3valENS_9allocatorIS2_EEEE\0\0\0\0\0\0\0\0\xE0%\0\0\x9E\0\0\x9F\0\0\xA0\0\0\xA1\0\0\xA2\0\0\xA3\0\0\xA4\0\0\xA5\0\0\xA6\0\0\xD4p\0\0\xEC%\0\0P&\0\0NSt3__210__function6__funcIZN12_GLOBAL__N_120opcoes_de_observacaoERKN10emscripten3valEE3$_0FbvEEE\0\0\0\xACp\0\0X&\0\0NSt3__210__function6__baseIFbvEEE\0\0\0\xC4#\0\0\xFCo\0\0\xC4#\0\0\xACp\0\0\x90&\0\0ZN12_GLOBAL__N_120opcoes_de_observacaoERKN10emscripten3valEE3$_0\0\0\0\0\xC4#\0\0Dp\0\0\xC4#\0\0Dp\0\0\xC4#\0\0@$\0\0\xC4#\0\0\xF4&\0\0\xACp\0\0\xFC&\0\0N10emscripten11memory_viewIdEE\0\0Pp\0\0\xC4#\0\0\xC4#\0\0\xF4&\0\0\xECo\0\0\xC4#\0\0pp\0A\xC0\xCE\0\v\x94\xC4#\0\0\xA8$\0\0\xC4#\0\0\xC4#\0\0\x98p\0\0\xC4#\0\0\xC4#\0\0pppppdpp\0\0\0\0\x98p\0\0\xC4#\0\0\xC4#\0\0\xA8$\0\0\xC4#\0\0\xC4#\0\0ppppp\0\0\0Dp\0\0\xC4#\0\0\xC4#\0\0Pp\0\0\xC4#\0\0\xA8$\0\0\xC4#\0\0pppp\0\0\0\0\0\0\0\0\xC8\'\0\0I\0\0\0\xA7\0\0\xA8\0\0L\0\0\0\xA9\0\0\xD4p\0\0\xD4\'\0\0Hb\0\0NSt3__220__shared_ptr_emplaceB9nqe230103IN12_GLOBAL__N_15OutraENS_9allocatorIS2_EEEE\0\0\0\0\0\0\0\0X(\0\0\xAA\0\0\xAB\0\0\xAC\0\0\xAD\0\0\xAE\0\0\xAF\0\0\xB0\0\0\xB1\0\0\xB2\0\0\xD4p\0\0d(\0\0T\0\0NSt3__210__function6__funcIZN12_GLOBAL__N_113entrada_de_jsERKN10emscripten3valEE3$_0FNS_10shared_ptrIKN9phaseslip10ObservacaoEEEvEEE\0\0\0\0\xACp\0\0\xF4(\0\0ZN12_GLOBAL__N_113entrada_de_jsERKN10emscripten3valEE3$_0\0\0\0\xC4#\0\0\xA8$\0\0\xC4#\0\0\xC4#\0\0\xC4#\0\0\x98p\0\0\xC4#\0\0ppppppdp\0A\xE0\xD2\0\v\x97\xC4#\0\0\xA8$\0\0\xC4#\0\0\x98p\0\0ppppd\0\0\0\xC4#\0\0\x98p\0\0\xC4#\0\0\xA8$\0\0\xC4#\0\0\xC4#\0\0\xC4#\0\0\xC4#\0\0ppppppp\0\xC4#\0\0\xA8$\0\0\x98p\0\0pppd\0\0\0\0\xACp\0\0\xBC)\0\0NSt3__212basic_stringIwNS_11char_traitsIwEENS_9allocatorIwEEEE\0\0\xACp\0\0*\0\0NSt3__212basic_stringIDsNS_11char_traitsIDsEENS_9allocatorIDsEEEE\0\0\0\xACp\0\0P*\0\0NSt3__212basic_stringIDiNS_11char_traitsIDiEENS_9allocatorIDiEEEE\0\0\0\xACp\0\0\x9C*\0\0N10emscripten11memory_viewIcEE\0\0\xACp\0\0\xC4*\0\0N10emscripten11memory_viewIaEE\0\0\xACp\0\0\xEC*\0\0N10emscripten11memory_viewIhEE\0\0\xACp\0\0+\0\0N10emscripten11memory_viewIsEE\0\0\xACp\0\0<+\0\0N10emscripten11memory_viewItEE\0\0\xACp\0\0d+\0\0N10emscripten11memory_viewIiEE\0\0\xACp\0\0\x8C+\0\0N10emscripten11memory_viewIjEE\0\0\xACp\0\0\xB4+\0\0N10emscripten11memory_viewIlEE\0\0\xACp\0\0\xDC+\0\0N10emscripten11memory_viewImEE\0\0\xACp\0\0,\0\0N10emscripten11memory_viewIxEE\0\0\xACp\0\0,,\0\0N10emscripten11memory_viewIyEE\0\0\xACp\0\0T,\0\0N10emscripten19clamped_memory_viewE\0A\x80\xD9\0\v\xD7\0\0\0\0\0\0\0\0\0\0\0\0\x83\xF9\xA2\0DNn\0\xFC)\0\xD1W\'\0\xDD4\xF5\0b\xDB\xC0\0<\x99\x95\0A\x90C\0cQ\xFE\0\xBB\xDE\xAB\0\xB7a\xC5\0:n$\0\xD2MB\0I\xE0\0	\xEA.\0\x92\xD1\0\xEB\xFE\0)\xB1\0\xE8>\xA7\0\xF55\x82\0D\xBB.\0\x9C\xE9\x84\0\xB4&p\0A~_\0\xD6\x919\0S\x839\0\x9C\xF49\0\x8B_\x84\0(\xF9\xBD\0\xF8;\0\xDE\xFF\x97\0\x98\0/\xEF\0\nZ\x8B\0mm\0\xCF~6\0	\xCB\'\0FO\xB7\0\x9Ef?\0-\xEA_\0\xBA\'u\0\xE5\xEB\xC7\0={\xF1\0\xF79\x07\0\x92R\x8A\0\xFBk\xEA\0\xB1_\0\b]\x8D\x000V\0{\xFCF\0\xF0\xABk\0 \xBC\xCF\x006\xF4\x9A\0\xE3\xA9\0^a\x91\0\b\x1B\xE6\0\x85\x99e\0\xA0_\0\x8D@h\0\x80\xD8\xFF\0\'sM\01\0\xCAV\0\xC9\xA8s\0{\xE2`\0k\x8C\xC0\0\xC4G\0\xCDg\xC3\0	\xE8\xDC\0Y\x83*\0\x8Bv\xC4\0\xA6\x96\0D\xAF\xDD\0W\xD1\0\xA5>\0\x07\xFF\x003~?\0\xC22\xE8\0\x98O\xDE\0\xBB}2\0&=\xC3\0k\xEF\0\x9F\xF8^\x005:\0\x7F\xF2\xCA\0\xF1\x87\0|\x90!\0j$|\0\xD5n\xFA\x000-w\0;C\0\xB5\xC6\0\xC3\x9D\0\xAD\xC4\xC2\0,MA\0\f\0]\0\x86}F\0\xE3q-\0\x9B\xC6\x9A\x003b\0\0\xB4\xD2|\0\xB4\xA7\x97\x007U\xD5\0\xD7>\xF6\0\xA3\0Mv\xFC\0d\x9D*\0p\xD7\xAB\0c|\xF8\0z\xB0W\0\xE7\0\xC0IV\0;\xD6\xD9\0\xA7\x848\0$#\xCB\0\xD6\x8Aw\0ZT#\0\0\xB9\0\xF1\n\x1B\0\xCE\xDF\0\x9F1\xFF\0fj\0\x99Wa\0\xAC\xFBG\0~\x7F\xD8\0"e\xB7\x002\xE8\x89\0\xE6\xBF`\0\xEF\xC4\xCD\0l6	\0]?\xD4\0\xDE\xD7\0X;\xDE\0\xDE\x9B\x92\0\xD2"(\0(\x86\xE8\0\xE2XM\0\xC6\xCA2\0\b\xE3\0\xE0}\xCB\0\xC0P\0\xF3\xA7\0\xE0[\0.4\0\x83b\0\x83H\0\xF5\x8E[\0\xAD\xB0\x7F\0\xE9\xF2\0HJC\0g\xD3\0\xAA\xDD\xD8\0\xAE_B\0ja\xCE\0\n(\xA4\0\xD3\x99\xB4\0\xA6\xF2\0\\w\x7F\0\xA3\xC2\x83\0a<\x88\0\x8Asx\0\xAF\x8CZ\0o\xD7\xBD\0-\xA6c\0\xF4\xBF\xCB\0\x8D\x81\xEF\0&\xC1g\0U\xCAE\0\xCA\xD96\0(\xA8\xD2\0\xC2a\x8D\0\xC9w\0&\0F\x9B\0\xC4Y\xC4\0\xC8\xC5D\0M\xB2\x91\0\0\xF3\0\xD4C\xAD\0)I\xE5\0\xFD\xD5\0\0\xBE\xFC\0\x94\xCC\0p\xCE\xEE\0>\xF5\0\xEC\xF1\x80\0\xB3\xE7\xC3\0\xC7\xF8(\0\x93\x94\0\xC1q>\0.	\xB3\0\vE\xF3\0\x88\x9C\0\xAB {\0.\xB5\x9F\0G\x92\xC2\0{2/\0\fUm\0r\xA7\x90\0k\xE7\x001\xCB\x96\0yJ\0Ay\xE2\0\xF4\xDF\x89\0\xE8\x94\x97\0\xE2\xE6\x84\0\x991\x97\0\x88\xEDk\0__6\0\xBB\xFD\0H\x9A\xB4\0g\xA4l\0qrB\0\x8D]2\0\x9F\xB8\0\xBC\xE5	\0\x8D1%\0\xF7t9\x000\0\r\f\0K\bh\0,\xEEX\0G\xAA\x90\0t\xE7\0\xBD\xD6$\0\xF7}\xA6\0nHr\0\x9F\xEF\0\x8E\x94\xA6\0\xB4\x91\xF6\0\xD1SQ\0\xCF\n\xF2\0 \x983\0\xF5K~\0\xB2ch\0\xDD>_\0@]\0\x85\x89\x7F\0UR)\x007d\xC0\0m\xD8\x002H2\0[Lu\0Nq\xD4\0ETn\0\v	\xC1\0*\xF5i\0f\xD5\0\'\x07\x9D\0]P\0\xB4;\xDB\0\xEAv\xC5\0\x87\xF9\0Ik}\0\'\xBA\0\x96i)\0\xC6\xCC\xAC\0\xADT\0\x90\xE2j\0\x88\xD9\x89\0,rP\0\xA4\xBE\0w\x07\x94\0\xF30p\0\0\xFC\'\0\xEAq\xA8\0f\xC2I\0d\xE0=\0\x97\xDD\x83\0\xA3?\x97\0C\x94\xFD\0\r\x86\x8C\x001A\xDE\0\x929\x9D\0\xDDp\x8C\0\xB7\xE7\0\b\xDF;\07+\0\\\x80\xA0\0Z\x80\x93\0\x92\0\xE8\xD8\0l\x80\xAF\0\xDB\xFFK\x008\x90\0Yv\0b\xA5\0a\xCB\xBB\0\xC7\x89\xB9\0@\xBD\0\xD2\xF2\0Iu\'\0\xEB\xB6\xF6\0\xDB"\xBB\0\n\xAA\0\x89&/\0d\x83v\0	;3\0\x94\0Q:\xAA\0\xA3\xC2\0\xAF\xED\xAE\0\\&\0m\xC2M\0-z\x9C\0\xC0V\x97\0?\x83\0	\xF0\xF6\0+@\x8C\0m1\x99\x009\xB4\x07\0\f \0\xD8\xC3[\0\xF5\x92\xC4\0\xC6\xADK\0N\xCA\xA5\0\xA77\xCD\0\xE6\xA96\0\xAB\x92\x94\0\xDDBh\0c\xDE\0v\x8C\xEF\0h\x8BR\0\xFC\xDB7\0\xAE\xA1\xAB\0\xDF1\0\0\xAE\xA1\0\f\xFB\xDA\0dMf\0\xED\xB7\0)e0\0WV\xBF\0G\xFF:\0j\xF9\xB9\0u\xBE\xF3\0(\x93\xDF\0\xAB\x800\0f\x8C\xF6\0\xCB\0\xFA"\0\xD9\xE4\0=\xB3\xA4\0W\x1B\x8F\x006\xCD	\0NB\xE9\0\xBE\xA4\x003#\xB5\0\xF0\xAA\0Oe\xA8\0\xD2\xC1\xA5\0\v?\0[x\xCD\0#\xF9v\0{\x8B\0\x89r\0\xC6\xA6S\0on\xE2\0\xEF\xEB\0\0\x9BJX\0\xC4\xDA\xB7\0\xAAf\xBA\0v\xCF\xCF\0\xD1\0\xB1\xF1-\0\x8C\x99\xC1\0\xC3\xADw\0\x86H\xDA\0\xF7]\xA0\0\xC6\x80\xF4\0\xAC\xF0/\0\xDD\xEC\x9A\0?\\\xBC\0\xD0\xDEm\0\x90\xC7\0*\xDB\xB6\0\xA3%:\0\0\xAF\x9A\0\xADS\x93\0\xB6W\0)-\xB4\0K\x80~\0\xDA\x07\xA7\0v\xAA\0{Y\xA1\0*\0\xDC\xB7-\0\xFA\xE5\xFD\0\x89\xDB\xFE\0\x89\xBE\xFD\0\xE4vl\0\xA9\xFC\0>\x80p\0\x85n\0\xFD\x87\xFF\0(>\x07\0ag3\0*\x86\0M\xBD\xEA\0\xB3\xE7\xAF\0\x8Fmn\0\x95g9\x001\xBF[\0\x84\xD7H\x000\xDF\0\xC7-C\0%a5\0\xC9p\xCE\x000\xCB\xB8\0\xBFl\xFD\0\xA4\0\xA2\0l\xE4\0Z\xDD\xA0\0!oG\0b\xD2\0\xB9\\\x84\0paI\0kV\xE0\0\x99R\0PU7\0\xD5\xB7\x003\xF1\xC4\0n_\0]0\xE4\0\x85.\xA9\0\xB2\xC3\0\xA126\0\b\xB7\xA4\0\xEA\xB1\xD4\0\xF7!\0\x8Fi\xE4\0\'\xFFw\0\f\x80\0\x8D@-\0O\xCD\xA0\0 \xA5\x99\0\xB3\xA2\xD3\0/]\n\0\xB4\xF9B\0\xDA\xCB\0}\xBE\xD0\0\x9B\xDB\xC1\0\xAB\xBD\0\xCA\xA2\x81\0\bj\\\0.U\0\'\0U\0\x7F\xF0\0\xE1\x07\x86\0\vd\0\x96A\x8D\0\x87\xBE\xDE\0\xDA\xFD*\0k%\xB6\0{\x894\0\xF3\xFE\0\xB9\xBF\x9E\0hjO\0J*\xA8\0O\xC4Z\0-\xF8\xBC\0\xD7Z\x98\0\xF4\xC7\x95\0\rM\x8D\0 :\xA6\0\xA4W_\0?\xB1\0\x808\x95\0\xCC \0q\xDD\x86\0\xC9\xDE\xB6\0\xBF`\xF5\0Me\0\x07k\0\x8C\xB0\xAC\0\xB2\xC0\xD0\0QUH\0\xFB\0\x95r\xC3\0\xA3;\0\xC0@5\0\xDC{\0\xE0E\xCC\0N)\xFA\0\xD6\xCA\xC8\0\xE8\xF3A\0|d\xDE\0\x9Bd\xD8\0\xD9\xBE1\0\xA4\x97\xC3\0wX\xD4\0i\xE3\xC5\0\xF0\xDA\0\xBA:<\0FF\0Uu_\0\xD2\xBD\xF5\0n\x92\xC6\0\xAC.]\0D\xED\0>B\0a\xC4\x87\0)\xFD\xE9\0\xE7\xD6\xF3\0"|\xCA\0o\x915\0\b\xE0\xC5\0\xFF\xD7\x8D\0nj\xE2\0\xB0\xFD\xC6\0\x93\b\xC1\0|]t\0k\xAD\xB2\0\xCDn\x9D\0>r{\0\xC6j\0\xF7\xCF\xA9\0)s\xDF\0\xB5\xC9\xBA\0\xB7\0Q\0\xE2\xB2\r\0t\xBA$\0\xE5}`\0t\xD8\x8A\0\r,\0\x81\f\0~f\x94\0)\0\x9Fzv\0\xFD\xFD\xBE\0VE\xEF\0\xD9~6\0\xEC\xD9\0\x8B\xBA\xB9\0\xC4\x97\xFC\x001\xA8\'\0\xF1n\xC3\0\x94\xC56\0\xD8\xA8V\0\xB4\xA8\xB5\0\xCF\xCC\0\x89-\0oW4\0,V\x89\0\x99\xCE\xE3\0\xD6 \xB9\0k^\xAA\0>*\x9C\0_\xCC\0\xFD\vJ\0\xE1\xF4\xFB\0\x8E;m\0\xE2\x86,\0\xE9\xD4\x84\0\xFC\xB4\xA9\0\xEF\xEE\xD1\0.5\xC9\0/9a\x008!D\0\x1B\xD9\xC8\0\x81\xFC\n\0\xFBJj\0/\xD8\0S\xB4\x84\0N\x99\x8C\0T"\xCC\0*U\xDC\0\xC0\xC6\xD6\0\v\x96\0p\xB8\0i\x95d\0&Z`\0?R\xEE\0\x7F\0\xF4\xB5\0\xFC\xCB\xF5\x004\xBC-\x004\xBC\xEE\0\xE8]\xCC\0\xDD^`\0g\x8E\x9B\0\x923\xEF\0\xC9\xB8\0aX\x9B\0\xE1W\xBC\0Q\x83\xC6\0\xD8>\0\xDDqH\0-\xDD\0\xAF\xA1\0!,F\0Y\xF3\xD7\0\xD9z\x98\0\x9ET\xC0\0O\x86\xFA\0V\xFC\0\xE5y\xAE\0\x89"6\x008\xAD"\0g\x93\xDC\0U\xE8\xAA\0\x82&8\0\xCA\xE7\x9B\0Q\r\xA4\0\x993\xB1\0\xA9\xD7\0iH\0e\xB2\xF0\0\x7F\x88\xA7\0\x88L\x97\0\xF9\xD16\0!\x92\xB3\0{\x82J\0\x98\xCF!\0@\x9F\xDC\0\xDCGU\0\xE1t:\0g\xEBB\0\xFE\x9D\xDF\0^\xD4_\0{g\xA4\0\xBA\xACz\0U\xF6\xA2\0+\x88#\0A\xBAU\0Yn\b\0!*\x86\x009G\x83\0\x89\xE3\xE6\0\xE5\x9E\xD4\0I\xFB@\0\xFFV\xE9\0\xCA\0\xC5Y\x8A\0\x94\xFA+\0\xD3\xC1\xC5\0\xC5\xCF\0\xDBZ\xAE\0G\xC5\x86\0\x85Cb\0!\x86;\0,y\x94\0a\x87\0*L{\0\x80,\0C\xBF\0\x88&\x90\0x<\x89\0\xA8\xC4\xE4\0\xE5\xDB{\0\xC4:\xC2\0&\xF4\xEA\0\xF7g\x8A\0\r\x92\xBF\0e\xA3+\0=\x93\xB1\0\xBD|\v\0\xA4Q\xDC\0\'\xDDc\0i\xE1\xDD\0\x9A\x94\0\xA8)\x95\0h\xCE(\0	\xED\xB4\0D\x9F \0N\x98\xCA\0p\x82c\0~|#\0\xB92\0\xA7\xF5\x8E\0V\xE7\0!\xF1\b\0\xB5\x9D*\0o~M\0\xA5Q\0\xB5\xF9\xAB\0\x82\xDF\xD6\0\x96\xDDa\06\0\xC4:\x9F\0\x83\xA2\xA1\0r\xEDm\x009\x8Dz\0\x82\xB8\xA9\0k2\\\0F\'[\0\x004\xED\0\xD2\0w\0\xFC\xF4U\0YM\0\xE0q\x80\0A\xE3\xEE\0\v\xAD@\xFB!\xF9?\0\0\0\0-Dt>\0\0\0\x80\x98F\xF8<\0\0\0`Q\xCCx;\0\0\0\x80\x83\x1B\xF09\0\0\0@ %z8\0\0\0\x80"\x82\xE36\0\0\0\0\xF3i5\xFE\x82+eGg@\0\0\0\0\0\x008C\0\0\xFA\xFEB.v\xBF:;\x9E\xBC\x9A\xF7\f\xBD\xBD\xFD\xFF\xFF\xFF\xFF\xDF?<TUUUU\xC5?\x91+\xCFUU\xA5?\xD0\xA4g\x81?\0\0\0\0\0\0\xC8B\xEF9\xFA\xFEB.\xE6?$\xC4\x82\xFF\xBD\xBF\xCE?\xB5\xF4\f\xD7\bk\xAC?\xCCPF\xD2\xAB\xB2\x83?\x84:N\x9B\xE0\xD7U?\0A\x9E\xF0\0\v\xD21\xF0?n\xBF\x88O;\x9B<53\xFB\xA9=\xF6\xEF?]\xDC\xD8\x9C`q\xBCa\x80w>\x9A\xEC\xEF?\xD1f\x87z^\x90\xBC\x85\x7Fn\xE8\xE3\xEF?\xF6g5R\xD2\x8C<t\x85\xD3\xB0\xD9\xEF?\xFA\x8E\xF9#\x80\xCE\x8B\xBC\xDE\xF6\xDD)k\xD0\xEF?a\xC8\xE6aN\xF7`<\xC8\x9BuE\xC7\xEF?\x99\xD33[\xE4\xA3\x90<\x83\xF3\xC6\xCA>\xBE\xEF?m{\x83]\xA6\x9A\x97<\x89\xF9lX\xB5\xEF?\xFC\xEF\xFD\x92\xB5\x8E<\xF7Gr+\x92\xAC\xEF?\xD1\x9C/p=\xBE><\xA2\xD1\xD32\xEC\xA3\xEF?\vn\x90\x894j\xBC\x1B\xD3\xFE\xAFf\x9B\xEF?\xBD/*RV\x95\xBCQ[\xD0\x93\xEF?U\xEAN\x8C\xEF\x80P\xBC\xCC1l\xC0\xBD\x8A\xEF?\xF4\xD5\xB9#\xC9\x91\xBC\xE0-\xA9\xAE\x9A\x82\xEF?\xAFU\\\xE9\xE3\xD3\x80<Q\x8E\xA5\xC8\x98z\xEF?H\x93\xA5\xEA\x1B\x80\xBC{Q}<\xB8r\xEF?=2\xDEU\xF0\x8F\xBC\xEA\x8D\x8C8\xF9j\xEF?\xBFS?\x8C\x89\x8B<u\xCBo\xEB[c\xEF?&\xEBv\x9C\xD9\x96\xBC\xD4\\\x84\xE0[\xEF?`/:>\xF7\xEC\x9A<\xAA\xB9h1\x87T\xEF?\x9D8\x86\xCB\x82\xE7\x8F\xBC\xD9\xFC"PM\xEF?\x8D\xC3\xA6DAo\x8A<\xD6\x8Cb\x88;F\xEF?}\xE4\xB0z\x80<\x96\xDC}\x91I?\xEF?\x94\xA8\xA8\xE3\xFD\x8E\x96<8bunz8\xEF?}Ht\xF2^\x87<?\xA6\xB2O\xCE1\xEF?\xF2\xE7\x98+G\x80<\xDD|\xE2eE+\xEF?^\bq?{\xB8\x96\xBC\x81c\xF5\xE1\xDF$\xEF?1\xAB	m\xE1\xF7\x82<\xE1\xDE\xF5\x9D\xEF?\xFA\xBFo\x9B!=\xBC\x90\xD9\xDA\xD0\x7F\xEF?\xB4\n\fr\x827\x8B<\v\xE4\xA6\x85\xEF?\x8F\xCB\xCE\x89\x92n<V/>\xA9\xAF\f\xEF?\xB6\xAB\xB0MuM\x83<\xB71\n\xFE\xEF?Lt\xAC\xE2B\x86<1\xD8L\xFCp\xEF?J\xF8\xD3]9\xDD\x8F<\xFFd\xB2\b\xFC\xEE?[\x8E;\x80\xA3\x86\xBC\xF1\x9F\x92_\xC5\xF6\xEE?hPK\xCC\xEDJ\x92\xBC\xCB\xA9:7\xA7\xF1\xEE?\x8E-Q\x1B\xF8\x07\x99\xBCf\xD8m\xAE\xEC\xEE?\xD26\x94>\xE8\xD1q\xBC\xF7\x9F\xE54\xDB\xE7\xEE?\x1B\xCE\xB3\x99\xBC\xE5\xA8\xC3-\xE3\xEE?mL*\xA7H\x9F\x85<"4L\xA6\xDE\xEE?\x8Ai(z`\x93\xBC\x80\xACE\xDA\xEE?[\x89H\x8F\xA7X\xBC*.\xF7!\n\xD6\xEE?\x1B\x9AIg\x9B,|\xBC\x97\xA8P\xD9\xF5\xD1\xEE?\xAC\xC2`\xEDcC<-\x89a`\b\xCE\xEE?\xEFd;	f\x96<W\0\xEDA\xCA\xEE?y\xA1\xDA\xE1\xCCn<\xD0<\xC1\xB5\xA2\xC6\xEE?0?\x8E\xFF\x93<\xDE\xD3\xD7\xF0*\xC3\xEE?\xB0\xAFz\xBB\xCE\x90v<\'*6\xD5\xDA\xBF\xEE?w\xE0T\xEB\xBD\x93<\r\xDD\xFD\x99\xB2\xBC\xEE?\x8E\xA3q\x004\x94\x8F\xBC\xA7,\x9Dv\xB2\xB9\xEE?I\xA3\x93\xDC\xCC\xDE\x87\xBCBf\xCF\xA2\xDA\xB6\xEE?_8\xBD\xC6\xDEx\xBC\x82O\x9DV+\xB4\xEE?\xF6\\{\xECF\x86\xBC\x92]\xCA\xA4\xB1\xEE?\x8E\xD7\xFD5\x93<\xDA\'\xB56G\xAF\xEE?\x9B\x8A/\xB7\x98{<\xFD\xC7\x97\xD4\xAD\xEE?	T\xE2\xE1c\x90<)TH\xDD\x07\xAB\xEE?\xEA\xC6P\x85\xC74<\xB7FY\x8A&\xA9\xEE?5\xC0d+\xE62\x94<H!\xADo\xA7\xEE?\x9Fv\x99aJ\xE4\x8C\xBC	\xDCv\xB9\xE1\xA5\xEE?\xA8M\xEF;\xC53\x8C\xBC\x85U:\xB0~\xA4\xEE?\xAE\xE9+\x89xS\x84\xBC \xC3\xCC4F\xA3\xEE?XXVx\xDD\xCE\x93\xBC%"U\x828\xA2\xEE?d~\x80\xAAW<s\xA9L\xD4U\xA1\xEE?("^\xBF\xEF\xB3\x93\xBC\xCD;\x7Ff\x9E\xA0\xEE?\x82\xB94\x87\xADj\xBC\xBF\xDA\vu\xA0\xEE?\xEE\xA9m\xB8\xEFgc\xBC/e<\xB2\x9F\xEE?Q\x88\xE0T=\xDC\x80\xBC\x84\x94Q\xF9}\x9F\xEE?\xCF>Z~dx\xBCt_\xEC\xE8u\x9F\xEE?\xB0}\x8B\xC0J\xEE\x86\xBCt\x81\xA5H\x9A\x9F\xEE?\x8A\xE6U2\x86\xBC\xC9gBV\xEB\x9F\xEE?\xD3\xD4	^\xCB\x9C\x90<?]\xDEOi\xA0\xEE?\xA5M\xB9\xDC2{\xBC\x87\xEBs\xA1\xEE?k\xC0gT\xFD\xEC\x94<2\xC10\xED\xA1\xEE?Ul\xD6\xAB\xE1\xEBe<bN\xCF6\xF3\xA2\xEE?B\xCF\xB3/\xC5\xA1\x88\xBC>T\'\xA4\xEE?47;\xF1\xB6i\x93\xBC\xCEL\x99\x89\xA5\xEE?\xFF:\x84^\x80\xBC\xAD\xC7#F\xA7\xEE?nWr\xD8P\xD4\x94\xBC\xED\x92D\x9B\xD9\xA8\xEE?\0\x8A[g\xAD\x90<\x99f\x8A\xD9\xC7\xAA\xEE?\xB4\xEA\xF0\xC1/\xB7\x8D<\xDB\xA0*B\xE5\xAC\xEE?\xFF\xE7\xC5\x9C`\xB6e\xBC\x8CD\xB52\xAF\xEE?D_\xF3Y\x83\xF6{<6w\x99\xAE\xB1\xEE?\x83=\xA7	\x93\xBC\xC6\xFF\x91\v[\xB4\xEE?)l\x8B\xB8\xA9]\xBC\xE5\xC5\xCD\xB07\xB7\xEE?Y\xB9\x90|\xF9#l\xBCR\xC8\xCBD\xBA\xEE?\xAA\xF9\xF4"CC\x92\xBCPN\xDE\x9F\x82\xBD\xEE?K\x8Ef\xD7l\xCA\x85\xBC\xBA\x07\xCAp\xF1\xC0\xEE?\'\xCE\x91+\xFC\xAFq<\x90\xF0\xA3\x82\x91\xC4\xEE?\xBBs\n\xE15\xD2m<##\xE3c\xC8\xEE?c"b"\xC5\x87\xBCe\xE5]{f\xCC\xEE?\xD51\xE2\xE3\x86\x8B<3-J\xEC\x9B\xD0\xEE?\xBB\xBC\xD3\xD1\xBB\x91\xBC]%>\xB2\xD5\xEE?\xD21\xEE\x9C1\xCC\x90<X\xB30\x9E\xD9\xEE?\xB3Zsn\x84i\x84<\xBF\xFDyUk\xDE\xEE?\xB4\x9D\x8E\x97\xCD\xDF\x82\xBCz\xF3\xD3\xBFk\xE3\xEE?\x873\xCB\x92w\x8C<\xAD\xD3Z\x99\x9F\xE8\xEE?\xFA\xD9\xD1J\x8F{\x90\xBCf\xB6\x8D)\x07\xEE\xEE?\xBA\xAE\xDCV\xD9\xC3U\xBC\xFBO\xB8\xA2\xF3\xEE?@\xF6\xA6=\xA4\x90\xBC:Y\xE5\x8Dr\xF9\xEE?4\x93\xAD8\xF4\xD6h\xBCG^\xFB\xF2v\xFF\xEE?5\x8AXk\xE2\xEE\x91\xBCJ\xA10\xB0\xEF?\xCD\xDD_\n\xD7\xFFt<\xD2\xC1K\x90\f\xEF?\xAC\x98\x92\xFA\xFB\xBD\x91\xBC	\xD7[\xC2\xEF?\xB3\f\xAF0\xAEns<\x9CR\x85\xDD\x9B\xEF?\x94\xFD\x9F\\2\xE3\x8E<z\xD0\xFF_\xAB \xEF?\xACY	\xD1\x8F\xE0\x84<K\xD1W.\xF1\'\xEF?gN8\xAF\xCDc<\xB5\xE7\x94m/\xEF?h\x92l,kg<i\x90\xEF\xDC 7\xEF?\xD2\xB5\xCC\x83\x8A\x80\xBC\xFA\xC3]U\v?\xEF?o\xFA\xFF?]\xAD\x8F\xBC|\x89\x07J-G\xEF?I\xA9u8\xAE\r\x90\xBC\xF2\x89\r\b\x87O\xEF?\xA7\x07=\xA6\x85\xA3t<\x87\xA4\xFB\xDCX\xEF?"@ \x9E\x91\x82\xBC\x98\x83\xC9\xE3`\xEF?\xAC\x92\xC1\xD5PZ\x8E<\x852\xDB\xE6i\xEF?Kk\xACY:\x84<`\xB4\xF3!s\xEF?>\xB4\x07!\xD5\x82\xBC_\x9B{3\x97|\xEF?\xC9\rG;\xB9*\x89\xBC)\xA1\xF5F\x86\xEF?\xD3\x88:`\xB6t<\xF6?\x8B\xE7.\x90\xEF?qr\x9DQ\xEC\xC5\x83<\x83L\xC7\xFBQ\x9A\xEF?\xF0\x91\xD3\x8F\xF7\x8F\xBC\xDA\x90\xA4\xA2\xAF\xA4\xEF?}t#\xE2\x98\xAE\x8D\xBC\xF1g\x8E-H\xAF\xEF?\b \xAAA\xBC\xC3\x8E<\'Za\xEE\x1B\xBA\xEF?2\xEB\xA9\xC3\x94+\x84<\x97\xBAk7+\xC5\xEF?\xEE\x85\xD11\xA9d\x8A<@En[v\xD0\xEF?\xED\xE3;\xE4\xBA7\x8E\xBC\xBE\x9C\xAD\xFD\xDB\xEF?\x9D\xCD\x91M;\x89w<\xD8\x90\x9E\x81\xC1\xE7\xEF?\x89\xCC`A\xC1S<\xF1q\x8F+\xC2\xF3\xEF?\x008\xFA\xFEB.\xE6?0g\xC7\x93W\xF3.=\0\0\0\0\0\xE0\xBF[0QUUU\xD5?\x90E\xEB\xFF\xFF\xFF\xCF\xBF\xF1$\xB3\x99\xC9?\x9F\xC8\xE5uU\xC5\xBF\0\0\0\0\0\0\xE0\xBFwUUUUU\xD5?\xCB\xFD\xFF\xFF\xFF\xFF\xCF\xBF\f\xDD\x95\x99\x99\x99\xC9?\xA7EgUUU\xC5\xBF0\xDED\xA3$I\xC2?e=B\xA4\xFF\xFF\xBF\xBF\xCA\xD6*(\x84q\xBC?\xFFh\xB0C\xEB\x99\xB9\xBF\x85\xD0\xAF\xF7\x82\x81\xB7?\xCDE\xD1uR\xB5\xBF\x9F\xDE\xE0\xC3\xF04\xF7?\0\x90\xE6y\x7F\xCC\xD7\xBF\xE9,jx\xF7?\0\0\r\xC2\xEEo\xD7\xBF\xA0\xB5\xFA\b`\xF2\xF6?\0\xE0Q\xE3\xD7\xBF}\x8C\xA6\xD1\xF6?\0x(8[\xB8\xD6\xBF\xD1\xB4\xC5\vI\xB1\xF6?\0x\x80\x90U]\xD6\xBF\xBA\f/3G\x91\xF6?\0\0v\xD0\xD6\xBF#B"\x9Fq\xF6?\0\x90\x90\x86\xCA\xA8\xD5\xBF\xD9\xA5\x99OR\xF6?\0PVCO\xD5\xBF\xC4$\x8F\xAAV3\xF6?\0@k\xC37\xF6\xD4\xBF\xDC\x9Dk\xB3\xF6?\0P\xA8\xFD\xA7\x9D\xD4\xBFL\\\xC6Rd\xF6\xF5?\0\xA8\x899\x92E\xD4\xBFO,\x91\xB5g\xD8\xF5?\0\xB8\xB09\xF4\xED\xD3\xBF\xDE\x90[\xCB\xBC\xBA\xF5?\0p\x8FD\xCE\x96\xD3\xBFx\xD9\xF2a\x9D\xF5?\0\xA0\xBD@\xD3\xBF\x87VFV\x80\xF5?\0\x80F\xEF\xE2\xE9\xD2\xBF\xD3k\xE7\xCE\x97c\xF5?\0\xE008\x1B\x94\xD2\xBF\x93\x7F\xA7\xE2%G\xF5?\0\x88\xDA\x8C\xC5>\xD2\xBF\x83EB\xFF*\xF5?\0\x90\')\xE1\xE9\xD1\xBF\xDF\xBD\xB2\xDB"\xF5?\0\xF8H+m\x95\xD1\xBF\xD7\xDE4G\x8F\xF3\xF4?\0\xF8\xB9\x9AgA\xD1\xBF@(\xDE\xCFC\xD8\xF4?\0\x98\xEF\x94\xD0\xED\xD0\xBF\xC8\xA3x\xC0>\xBD\xF4?\0\xDB\xA5\x9A\xD0\xBF\x8A%\xE0\xC3\x7F\xA2\xF4?\0\xB8cR\xE6G\xD0\xBF4\x84\xD4$\x88\xF4?\0\xF0\x86E"\xEB\xCF\xBF\v-\x1B\xCEm\xF4?\0\xB0uJG\xCF\xBFT9\xD3\xD9S\xF4?\x000=D\xA4\xCE\xBFZ\x84\xB4D\':\xF4?\0\xB0\xE9D\r\xCE\xBF\xFB\xF8A\xB5 \xF4?\0\xF0w)\xA2`\xCD\xBF\xB1\xF4>\xDA\x82\x07\xF4?\0\x90\x95\xC0\xCC\xBF\x8F\xFEW]\x8F\xEE\xF3?\0\x89V) \xCC\xBF\xE9L\v\xA0\xD9\xD5\xF3?\0\x81\x8D\x81\xCB\xBF+\xC1\xC0`\xBD\xF3?\0\xD0\xD3\xCC\xC9\xE2\xCA\xBF\xB8\xDAu+$\xA5\xF3?\0\x90.@E\xCA\xBF\xD0\x9F\xCD"\x8D\xF3?\0\xF0hw\xA8\xC9\xBFz\x84\xC5[u\xF3?\x000Him\f\xC9\xBF\xE26\xADI\xCE]\xF3?\0\xC0E\xA6 q\xC8\xBF@\xD4M\x98yF\xF3?\x000\xB4\x8F\xD6\xC7\xBF$\xCB\xFF\xCE\\/\xF3?\0pb<\xB8<\xC7\xBFI\r\xA1uw\xF3?\0`7\x9B\x9A\xA3\xC6\xBF\x909>7\xC8\xF3?\0\xA0\xB7T1\v\xC6\xBFA\xF8\x95\xBBN\xEB\xF2?\x000$v}s\xC5\xBF\xD1\xA9\n\xD5\xF2?\x000\xC2\x8F{\xDC\xC4\xBF*\xFD\xB7\xA8\xF9\xBE\xF2?\0\0\xD2Q,F\xC4\xBF\xAB\x1B\fz\xA9\xF2?\0\0\x83\xBC\x8A\xB0\xC3\xBF0\xB5`r\x93\xF2?\0\0Ik\x99\x1B\xC3\xBF\xF5\xA1WW\xFA}\xF2?\0@\xA4\x90T\x87\xC2\xBF\xBF;\x9B\xB3h\xF2?\0\xA0y\xF8\xB9\xF3\xC1\xBF\xBD\xF5\x8F\x83\x9DS\xF2?\0\xA0,%\xC8`\xC1\xBF;\b\xC9\xAA\xB7>\xF2?\0 \xF7W\x7F\xCE\xC0\xBF\xB6@\xA9+*\xF2?\0\xA0\xFEI\xDC<\xC0\xBF2A\xCC\x96y\xF2?\0\x80K\xBC\xBDW\xBF\xBF\x9B\xFC\xD2 \xF2?\0@@\x96\b7\xBE\xBF\vHMI\xF4\xEC\xF1?\0@\xF9>\x98\xBD\xBFie\x8FR\xF5\xD8\xF1?\0\xA0\xD8Ng\xF9\xBB\xBF|~W#\xC5\xF1?\0`/ y\xDC\xBA\xBF\xE9&\xCBt|\xB1\xF1?\0\x80(\xE7\xC3\xC0\xB9\xBF\xB6,\f\x9E\xF1?\0\xC0r\xB3F\xA6\xB8\xBF\xBDp\xB6{\xB0\x8A\xF1?\0\0\xAC\xB3\x8D\xB7\xBF\xB6\xBC\xEF%\x8Aw\xF1?\0\x008E\xF1t\xB6\xBF\xDA1L5\x8Dd\xF1?\0\x80\x87m^\xB5\xBF\xDD_\'\x90\xB9Q\xF1?\0\xE0\xA1\xDE\\H\xB4\xBFL\xD22\xA4?\xF1?\0\xA0jM\xD93\xB3\xBF\xDA\xF9r\x8B,\xF1?\0`\xC5\xF8y \xB2\xBF1\xB5\xEC(0\xF1?\0 b\x98F\xB1\xBF\xAF4\x84\xDA\xFB\x07\xF1?\0\0\xD2jl\xFA\xAF\xBF\xB3kN\xEE\xF5\xF0?\0@wJ\x8D\xDA\xAD\xBF\xCE\x9F*]\xE4\xF0?\0\0\x85\xE4\xEC\xBC\xAB\xBF!\xA5,cD\xD2\xF0?\0\xC0@\x89\xA1\xA9\xBF\x98\xE2|\xA7\xC0\xF0?\0\xC03X\x88\xA7\xBF\xD16\xC6\x83/\xAF\xF0?\0\x80\xD6g^q\xA5\xBF9\xA0\x98\xDB\x9D\xF0?\0\x80eI\x8A\\\xA3\xBF\xDF\xE7R\xAF\xAB\x8C\xF0?\0@d\xE3I\xA1\xBF\xFB(N/\x9F{\xF0?\0\x80\xEB\x82\xC0r\x9E\xBF\x8F5\x8C\xB5j\xF0?\0\x80RR\xF1U\x9A\xBF,\xF9\xEC\xA5\xEEY\xF0?\0\x80\x81\xCFb=\x96\xBF\x90,\xD1\xCDII\xF0?\0\0\xAA\x8C\xFB(\x92\xBF\xA9\xAD\xF0\xC6\xC68\xF0?\0\0\xF9 {1\x8C\xBF\xA92ye(\xF0?\0\0\xAA]5\x84\xBFHs\xEA\'$\xF0?\0\0\xEC\xC2x\xBF\x95\xB1\b\xF0?\0\0$y	`\xBF\xFA&\xF7\xE0\xEF?\0\0\x90\x84\xF3\xEFo?t\xEAa\xC2\xA1\xEF?\0\0=5A\xDC\x87?.\x99\x81\xB0c\xEF?\0\x80\xC2\xC4\xA3\xCE\x93?\xCD\xAD\xEE<\xF6%\xEF?\0\0\x89\xC1\x9F\x9B?\xE7\x91\xC8\xE9\xEE?\0\0\xCE\xD8\xB0\xA1?\xAB\xB1\xCBx\x80\xAE\xEE?\0\xC0\xD0[\x8A\xA5?\x9B\f\x9D\xA2t\xEE?\0\x80\xD8@\x83\\\xA9?\xB5\x99\n\x83\x91:\xEE?\0\x80W\xEFj\'\xAD?V\x9A`	\xE0\xEE?\0\xC0\x98\xE5\x98u\xB0?\x98\xBBw\xE5\xCA\xED?\0 \r\xE3\xF5S\xB2?\x91|\v\xF2\x92\xED?\0\x008\x8B\xDD.\xB4?\xCE\\\xFBf\xAC\\\xED?\0\xC0W\x87Y\xB6?\x9D\xDE^\xAA,\'\xED?\0\0j5v\xDA\xB7?\xCD,k>n\xF2\xEC?\0`NC\xAB\xB9?y\xA7\xA2m\xBE\xEC?\0`\r\xBB\xC7x\xBB?m\b7m&\x8B\xEC?\0 \xE72C\xBD?X]\xBD\x94X\xEC?\0`\xDEq1\n\xBF?\x8C\x9F\xBB3\xB5&\xEC?\0@\x91+g\xC0??\xE7\xEC\xEE\x83\xF5\xEB?\0\xB0\x92\x82\x85G\xC1?\xC1\x96\xDBu\xFD\xC4\xEB?\x000\xCA\xCDn&\xC2?(J\x86\f\x95\xEB?\0P\xC5\xA6\xD7\xC3?,>\xEF\xC5\xE2e\xEB?\03<\xC3\xDF\xC3?\x8B\x88\xC9gH7\xEB?\0\x80zk6\xBA\xC4?J0!K	\xEB?\0\xF0\xD1(9\x93\xC5?~\xEF\xF2\x85\xE8\xDB\xEA?\0\xF0$\xCDj\xC6?\xA2=`1\xAF\xEA?\0\x90f\xEC\xF8@\xC7?\xA7X\xD3?\xE6\x82\xEA?\0\xF0\xF5\xC0\xC8?\x8Bs	\xEF@W\xEA?\0\x80\xF6T)\xE9\xC8?\'K\xAB\x90*,\xEA?\0@\xF86\xBB\xC9?\xD1\xF2\x93\xA0\xEA?\0\0,\xED\x8B\xCA?\x1B<\xDB$\x9F\xD7\xE9?\0\xD0\\Q[\xCB?\x90\xB1\xC7%\xAE\xE9?\0\xC0\xBC\xCCg)\xCC?/\xCE\x97\xF2.\x85\xE9?\0`H\xD55\xF6\xCC?uK\xA4\xEE\xBA\\\xE9?\0\xC0F4\xBD\xC1\xCD?8H\xE7\x9D\xC64\xE9?\0\xE0\xCF\xB8\x8C\xCE?\xE6Rg/O\r\xE9?\0\x90\xC0	U\xCF?\x9D\xD7\xFF\x8ER\xE6\xE8?\0\xB8l\xD0?|\0\xCC\x9F\xCE\xBF\xE8?\0\xD0\x93\xB8q\xD0?\xC3\xBE\xDA\xC0\x99\xE8?\0p\x86\x9Ek\xD4\xD0?\xFB#\xAA\'t\xE8?\0\xD0K3\x876\xD1?\b\x9A\xB3\xAC\0O\xE8?\0H#g\r\x98\xD1?U>e\xE8I*\xE8?\0\x80\xCC\xE0\xFF\xF8\xD1?`\xF4\x95\xE8?\0hc\xD7_Y\xD2?)\xA3\xE0c%\xE2\xE7?\0\xA8	0\xB9\xD2?\xAD\xB5\xDCw\xB3\xBE\xE7?\0`Cr\xD3?\xC2%\x97g\xAA\x9B\xE7?\0\xECm&w\xD3?W\xF2\x07y\xE7?\x000\xAF\xFBO\xD5\xD3?\f\xD6\xDB\xCAV\xE7?\0\xE0/\xE3\xEE2\xD4?k\xB6O\0\xE6?<[B\x91l~<\x95\xB4M\x000\xE6?A]\0H\xEA\xBF\x8D<x\xD4\x94\r\0P\xE6?\xB7\xA5\xD6\x86\xA7\x7F\x8E<\xADoN\x07\0p\xE6?L%Tk\xEA\xFCa<\xAE\xDF\xFE\xFF\x8F\xE6?\xFDYL\'~|\xBC\xBC\xC5c\x07\0\xB0\xE6?\xDA\xDCHh\xC1\x8A\xBC\xF6\xC1\\\0\xD0\xE6?\x93I\x9D?\x83<>\xF6\xEB\xFF\xEF\xE6?S-\xE2\x80~\xBC\x80\x97\x86\0\xE7?Ry	qf\xFF{<\xE9g\xFC\xFF/\xE7?$\x87\xBD&\xE2\0\x8C<j\x81\xDF\xFFO\xE7?\xD2\xF1n\x91n\xBC\x90\x9Cg\0p\xE7?t\x9CT\xCDq\xFCg\xBC5\xC8~\xFA\xFF\x8F\xE7?\x83\xF5\x9E\xC1\xBE\x81<\xE6\xC2 \xFE\xFF\xAF\xE7?ed\xCC)~p\xBC\0\xC9?\xED\xFF\xCF\xE7?\x8B{\br\x80\x80\xBCv&\xE9\xFF\xEF\xE7?\xAE\xF9\x9Dm(\xC0\x8D<\xE8\xA3\x9C\0\xE8?3L\xE5Q\xD2\x7F\x89<\x8F,\x93\x000\xE8?\x81\xF30\xB6\xE9\xFE\x8A\xBC\x9Cs3\0P\xE8?\xBC5ek\xBF\xBF\x89<\xC6\x89B \0p\xE8?u{\xF3e\xBF\x8B\xBCy\xF5\xEB\xFF\x8F\xE8?W\xCB=\xA2n\0\x89\xBC\xDF\xBC"\0\xB0\xE8?\nK\xE08\xDF\0}\xBC\x8A\x1B\f\xE5\xFF\xCF\xE8?\x9F\xFFFq\0\x88\xBCC\x8E\x91\xFC\xFF\xEF\xE8?8pz\xD0{\x81\x83<\xC7_\xFA\0\xE9?\xB4\xDFv\x91>\x89<\xB9{F\x000\xE9?v\x98KN\x80\x7F<o\x07\xEE\xE6\xFFO\xE9?.b\xFF\xD9\xF0~\x8F\xBC\xD1<\xDE\xFFo\xE9?\xBA8&\x96\xAA\x82p\xBC\r\x8AE\xF4\xFF\x8F\xE9?\xEF\xA8d\x91\x1B\x80\x87\xBC>.\x98\xDD\xFF\xAF\xE9?7\x93Z\x8A\xE0@\x87\xBCf\xFBI\xED\xFF\xCF\xE9?\0\xE0\x9B\xC1\b\xCE?<Q\x9C\xF1 \0\xF0\xE9?\n[\x88\'\xAA?\x8A\xBC\xB0E\0\xEA?V\xDAX\x99H\xFFt<\xFA\xF6\xBB\x07\x000\xEA?m+\x8A\xAB\xBE\x8C<y\x97\0P\xEA?0yx\xDD\xCA\xFE\x88<H.\xF5\0p\xEA?\xDB\xAB\xD8=vA\x8F\xBCR3Y\0\x90\xEA?v\xC2\x84\xBF\x8E\xBCK>O*\0\xB0\xEA?_?\xFF<\xFDi\xBC\xD1\xAE\xD7\xFF\xCF\xEA?\xB4p\x90\xE7>\x82\xBCxQ\xEE\xFF\xEF\xEA?\xA3\xDE\xE0>j<[\re\xDB\xFF\xEB?\xB9\n8\xC8Z<W\xCA\xAA\xFE\xFF/\xEB?<#ty\xBC\xDC\xBA\x95\xD9\xFFO\xEB?\x9F*\x86h\xFFy\xBC\x9Ce\x9E$\0p\xEB?>O\x86\xD0E\xFF\x8A<@\x87\xF9\xFF\x8F\xEB?\xF9\xC3\xC2\x96w\xFE|<O\xCB\xD2\xFF\xAF\xEB?\xC4+\xF2\xEE\'\xFFc\xBCE\\A\xD2\xFF\xCF\xEB?!\xEA;\xEE\xB7\xFFl\xBC\xDF	c\xF8\xFF\xEF\xEB?\\\v.\x97A\x81\xBCSv\xB5\xE1\xFF\xEC?j\xB7\x94d\xC1\x8B<\xE3W\xFA\xF1\xFF/\xEC?\xED\xC60\x8D\xEF\xFEd\xBC$\xE4\xBF\xDC\xFFO\xEC?uG\xEC\xBCh?\x84\xBC\xF7\xB9T\xED\xFFo\xEC?\xEC\xE0S\xF0\xA3~\x84<\xD5\x8F\x99\xEB\xFF\x8F\xEC?\xF1\x92\xF9\x8D\x83s<\x9A!%!\0\xB0\xEC?d\x8E\xFDh\xBC\x9CF\x94\xDD\xFF\xCF\xEC?r\xEA\xC7\xBE~\x8E<v\xC4\xFD\xEA\xFF\xEF\xEC?\xFE\x88\x9F\xAD9\xBE\x8E<+\xF8\x9A\0\xED?qZ\xB9\xA8\x91}u<\xF7\r\x000\xED?\xDA\xC7pi\x90\xC1\x89<\xC4y\xEA\xFFO\xED?\f\xFEX\xC57X\xBC\xE5\x87\xDC.\0p\xED?D\xC1M\xD6\x80\x7F\xBC\xAA\x82\xDC!\0\x90\xED?\\\\\xFD\x94\x8F|t\xBC\x83k\xD8\xFF\xAF\xED?~a!\xC5\x7F\x8C<9Gl)\0\xD0\xED?S\xB1\xFF\xB2\x9E\x88<\xF5\x90D\xE5\xFF\xEF\xED?\x89\xCCR\xC6\xD2\0n<\x94\xF6\xAB\xCD\xFF\xEE?\xD2i- @\x83\x7F\xBC\xDD\xC8R\xDB\xFF/\xEE?d\b\x1B\xCA\xC1\0{<\xEFB\xF2\xFFO\xEE?Q\xAB\x94\xB0\xA8\xFFr<^\x8A\xE8\xFFo\xEE?Y\xBE\xEF\xB1s\xF6W\xBC\r\xFF\x9E\0\x90\xEE?\xC8\v^\x8D\x80\x84\xBCD\xA5\xDF\xFF\xAF\xEE?\xB5 C\xD5\0x<\xA1\x7F\0\xD0\xEE?\x92\\V`\xF8P\xBC\xC4\xBC\xBA\x07\0\xF0\xEE?\xE65]D@\x85\xBC\x8Dz\xF5\xFF\xEF?\x91\xEF91\xFBO\xBC\xC7\x8A\xE5\x000\xEF?Us\xF2\xAC\x81\x8A<\x944\x82\xF5\xFFO\xEF?C\xC7\xD7\xD4A?\x8A<kL\xA9\xFC\xFFo\xEF?ux\x98\xF4b\xBCA\xC4\xF9\xE1\xFF\x8F\xEF?K\xE7w\xF4\xD1}w<~\xE3\xE0\xD2\xFF\xAF\xEF?1\xA3|\x9Ao\xBC\x9E\xE4w\0\xD0\xEF?\xB1\xAC\xCEK\xEE\x81q<1\xC3\xE0\xF7\xFF\xEF\xEF?Z\x87p7n\xBCn`e\xF4\xFF\xF0?\xDA\nI\xAD~\x8A\xBCXz\x86\xF3\xFF/\xF0?\xE0\xB2\xFC\xC3i\x7F\x97\xBC\r\xFC\xFD\xFFO\xF0?[\x94\xCB4\xFE\xBF\x97<\x82M\xCD\0p\xF0?\xCBV\xE4\xC0\x83\0\x82<\xE8\xCB\xF2\xF9\xFF\x8F\xF0?u7\xBE\xDF\xFFm\xBCe\xDA\f\0\xB0\xF0?\xEB&\xE6\xAE\x7F?\x91\xBC8\xD3\xA4\0\xD0\xF0?\xF7\x9FHy\xFA}\x80<\xFD\xFD\xDA\xFA\xFF\xEF\xF0?\xC0k\xD6pw\xBC\x96\xFD\xBA\v\0\xF1?b\vm\x84\xD4\x80\x8E<]\xF4\xE5\xFA\xFF/\xF1?\xEF6\xFDd\xFA\xBF\x9D<\xD9\x9A\xD5\r\0P\xF1?\xAEPpw\0\x9A<\x9AU!\0p\xF1?\xEE\xDE\xE3\xE2\xF9\xFD\x8D<&T\'\xFC\xFF\x8F\xF1?sr;\xDC0\0\x91<Y<=\0\xB0\xF1?\x88\x80y\x7F\x99<\xB7\x9E)\xF8\xFF\xCF\xF1?g\x8C\x9F\xAB2\xF9e\xBC\0\xD4\x8A\xF4\xFF\xEF\xF1?\xEB[\xA7\x9D\xBF\x7F\x93<\xA4\x86\x8B\f\0\xF2?"[\xFD\x91k\x80\x9F<C\x85\x000\xF2?3\xBF\x9F\xEB\xC2\xFF\x93<\x84\xF6\xBC\xFF\xFFO\xF2?r..~\xE7v<\xD9!)\xF5\xFFo\xF2?a\f\x7Fv\xBB\xFC\x7F<<:\x93\0\x90\xF2?+A<\xCAr\xBCcU\0\xB0\xF2?\xF23\x82\x80\x92\xBC;R\xFE\xEB\xFF\xCF\xF2?\xF2\xDCO8~\xFF\x88\xBC\x96\xAD\xB8\v\0\xF0\xF2?\xC5A0PQ\xFF\x85\xBC\xAF\xE2z\xFB\xFF\xF3?\x9D(^\x88q\0\x81\xBC\x7F_\xAC\xFE\xFF/\xF3?\xB7\xB7?]\xFF\x91\xBCVg\xA6\f\0P\xF3?\xBD\x82\x8B"\x82\x7F\x95<!\xF7\xFB\0p\xF3?\xCC\xD5\r\xC4\xBA\0\x80<\xB9/Y\xF9\xFF\x8F\xF3?Q\xA7\xB2-\x9D?\x94\xBCB\xD2\xDD\0\xB0\xF3?\xE18vpk\x7F\x85<W\xC9\xB2\xF5\xFF\xCF\xF3?1\xBF:z<\xB4\xB0\xEA\xFF\xEF\xF3?\xB0R\xB1fm\x7F\x98<\xF4\xAF2\0\xF4?$\x85_7\xF8g<)\x8BG\x000\xF4?CQ\xDCr\xE6\x83<c\xB4\x95\xE7\xFFO\xF4?Z\x89\xB2\xB8i\xFF\x89<\xE0u\xE8\xFFo\xF4?T\xF2\xC2\x9B\xB1\xC0\x95\xBC\xE7\xC1o\xEF\xFF\x8F\xF4?r*:\xF2	@\x9B<\xA7\xBE\xE5\xFF\xAF\xF4?E}\r\xBF\xB7\xFF\x94\xBC\xDE\'\0\xD0\xF4?=j\xDCqd\xC0\x99\xBC\xE2>\xF0\0\xF0\xF4?S\x85\v\x89\x7F\x97<\xD1K\xDC\0\xF5?6\xA4fqe`<z\'\x000\xF5?	2#\xCE\xCE\xBF\x96\xBCLp\xDB\xEC\xFFO\xF5?\xD7\xA1r\x89\xBC\xA9T_\xEF\xFFo\xF5?d\xC9\xE6\xBF\x9B<\xE6\0\x90\xF5?\x90\xEF\xAF\x81\xC5~\x88<\x92>\xC9\0\xB0\xF5?\xC0\f\xBF\n\bA\x9F\xBC\xBCI\0\xD0\xF5?)G%\xFB*\x81\x98\xBC\x89z\xB8\xE7\xFF\xEF\xF5?i\xED\x80\xB7~\x94\xBC\x008\xFA\xFEB.\xE6?0g\xC7\x93W\xF3.=\0\0\0\0\0\0\xE0\xBF`UUUUU\xE5\xBF\0\0\0\0\0\xE0?NUY\x99\x99\x99\xE9?z\xA4)UUU\xE5\xBF\xE9EH\x9B[I\xF2\xBF\xC3?&\x8B+\0\xF0?\0\0\0\0\0\xA0\xF6?\0A\xF9\xA1\v\xC8\xB9\xF2\x82,\xD6\xBF\x80V7($\xB4\xFA<\0\0\0\0\0\x80\xF6?\0A\x99\xA2\v\bX\xBF\xBD\xD1\xD5\xBF \xF7\xE0\xD8\b\xA5\xBD\0\0\0\0\0`\xF6?\0A\xB9\xA2\vXEwv\xD5\xBFmP\xB6\xD5\xA4b#\xBD\0\0\0\0\0@\xF6?\0A\xD9\xA2\v\xF8-\x87\xAD\xD5\xBF\xD5g\xB0\x9E\xE4\x84\xE6\xBC\0\0\0\0\0 \xF6?\0A\xF9\xA2\vxw\x95_\xBE\xD4\xBF\xE0>)\x93i\x1B\xBD\0\0\0\0\0\0\xF6?\0A\x99\xA3\v`\xC2\x8Ba\xD4\xBF\xCC\x84LH/\xD8=\0\0\0\0\0\xE0\xF5?\0A\xB9\xA3\v\xA8\x86\x860\xD4\xBF:\v\x82\xED\xF3B\xDC<\0\0\0\0\0\xC0\xF5?\0A\xD9\xA3\vHiUL\xA6\xD3\xBF`\x94Q\x86\xC6\xB1 =\0\0\0\0\0\xA0\xF5?\0A\xF9\xA3\v\x80\x98\x9A\xDDG\xD3\xBF\x92\x80\xC5\xD4MY%=\0\0\0\0\0\x80\xF5?\0A\x99\xA4\v \xE1\xBA\xE2\xE8\xD2\xBF\xD8+\xB7\x99{&=\0\0\0\0\0`\xF5?\0A\xB9\xA4\v\x88\xDEZ\x89\xD2\xBF?\xB0\xCF\xB6\xCA=\0\0\0\0\0`\xF5?\0A\xD9\xA4\v\x88\xDEZ\x89\xD2\xBF?\xB0\xCF\xB6\xCA=\0\0\0\0\0@\xF5?\0A\xF9\xA4\vx\xCF\xFBA)\xD2\xBFv\xDAS($Z\xBD\0\0\0\0\0 \xF5?\0A\x99\xA5\v\x98i\xC1\x98\xC8\xD1\xBFT\xE7h\xBC\xAF\xBD\0\0\0\0\0\0\xF5?\0A\xB9\xA5\v\xA8\xAB\xAB\\g\xD1\xBF\xF0\xA8\x823\xC6=\0\0\0\0\0\xE0\xF4?\0A\xD9\xA5\vH\xAE\xF9\x8B\xD1\xBFfZ\xFD\xC4\xA8&\xBD\0\0\0\0\0\xC0\xF4?\0A\xF9\xA5\v\x90s\xE2$\xA3\xD0\xBF\xF4~\xEEk\f\xBD\0\0\0\0\0\xA0\xF4?\0A\x99\xA6\v\xD0\xB4\x94%@\xD0\xBF\x7F-\xF4\x9E\xB86\xF0\xBC\0\0\0\0\0\xA0\xF4?\0A\xB9\xA6\v\xD0\xB4\x94%@\xD0\xBF\x7F-\xF4\x9E\xB86\xF0\xBC\0\0\0\0\0\x80\xF4?\0A\xD9\xA6\v@^m\xB9\xCF\xBF\x87<\x99\xAB*W\r=\0\0\0\0\0`\xF4?\0A\xF9\xA6\v`\xDC\xCB\xAD\xF0\xCE\xBF$\xAF\x86\x9C\xB7&+=\0\0\0\0\0@\xF4?\0A\x99\xA7\v\xF0*n\x07\'\xCE\xBF\xFF?TO/\xBD\0\0\0\0\0 \xF4?\0A\xB9\xA7\v\xC0Ok!\\\xCD\xBF\x1Bh\xCA\xBB\x91\xBA!=\0\0\0\0\0\0\xF4?\0A\xD9\xA7\v\xA0\x9A\xC7\xF7\x8F\xCC\xBF4\x84\x9FhOy\'=\0\0\0\0\0\0\xF4?\0A\xF9\xA7\v\xA0\x9A\xC7\xF7\x8F\xCC\xBF4\x84\x9FhOy\'=\0\0\0\0\0\xE0\xF3?\0A\x99\xA8\v\x90-t\x86\xC2\xCB\xBF\x8F\xB7\x8B1\xB0N=\0\0\0\0\0\xC0\xF3?\0A\xB9\xA8\v\xC0\x80N\xC9\xF3\xCA\xBFf\x90\xCD?cN\xBA<\0\0\0\0\0\xA0\xF3?\0A\xD9\xA8\v\xB0\xE2\xBC#\xCA\xBF\xEA\xC1F\xDCd\x8C%\xBD\0\0\0\0\0\xA0\xF3?\0A\xF9\xA8\v\xB0\xE2\xBC#\xCA\xBF\xEA\xC1F\xDCd\x8C%\xBD\0\0\0\0\0\x80\xF3?\0A\x99\xA9\vP\xF4\x9CZR\xC9\xBF\xE3\xD4\xC1\xD9\xD1*\xBD\0\0\0\0\0`\xF3?\0A\xB9\xA9\v\xD0 e\xA0\x7F\xC8\xBF	\xFA\xDB\x7F\xBF\xBD+=\0\0\0\0\0@\xF3?\0A\xD9\xA9\v\xE0\x89\xAB\xC7\xBFXJSr\x90\xDB+=\0\0\0\0\0@\xF3?\0A\xF9\xA9\v\xE0\x89\xAB\xC7\xBFXJSr\x90\xDB+=\0\0\0\0\0 \xF3?\0A\x99\xAA\v\xD0\xE7\xD6\xC6\xBFf\xE2\xB2\xA3j\xE4\xBD\0\0\0\0\0\0\xF3?\0A\xB9\xAA\v\x90\xA7p0\xFF\xC5\xBF9P\x9FC\x9E\xBD\0\0\0\0\0\0\xF3?\0A\xD9\xAA\v\x90\xA7p0\xFF\xC5\xBF9P\x9FC\x9E\xBD\0\0\0\0\0\xE0\xF2?\0A\xF9\xAA\v\xB0\xA1\xE3\xE5&\xC5\xBF\x8F[\x07\x90\x8B\xDE \xBD\0\0\0\0\0\xC0\xF2?\0A\x99\xAB\v\x80\xCBl+M\xC4\xBF<x5a\xC1\f=\0\0\0\0\0\xC0\xF2?\0A\xB9\xAB\v\x80\xCBl+M\xC4\xBF<x5a\xC1\f=\0\0\0\0\0\xA0\xF2?\0A\xD9\xAB\v\x90 \xFCq\xC3\xBF:T\'M\x86x\xF1<\0\0\0\0\0\x80\xF2?\0A\xF9\xAB\v\xF0\xF8R\x95\xC2\xBF\b\xC4q0\x8D$\xBD\0\0\0\0\0`\xF2?\0A\x99\xAC\v`/\xD5*\xB7\xC1\xBF\x96\xA3\xA4\x80.\xBD\0\0\0\0\0`\xF2?\0A\xB9\xAC\v`/\xD5*\xB7\xC1\xBF\x96\xA3\xA4\x80.\xBD\0\0\0\0\0@\xF2?\0A\xD9\xAC\v\x90\xD0|~\xD7\xC0\xBF\xF4[\xE8\x88\x96i\n=\0\0\0\0\0@\xF2?\0A\xF9\xAC\v\x90\xD0|~\xD7\xC0\xBF\xF4[\xE8\x88\x96i\n=\0\0\0\0\0 \xF2?\0A\x99\xAD\v\xE0\xDB1\x91\xEC\xBF\xBF\xF23\xA3\\Tu%\xBD\0\0\0\0\0\0\xF2?\0A\xBA\xAD\v+n\x07\'\xBE\xBF<\0\xF0*,4*=\0\0\0\0\0\0\xF2?\0A\xDA\xAD\v+n\x07\'\xBE\xBF<\0\xF0*,4*=\0\0\0\0\0\xE0\xF1?\0A\xF9\xAD\v\xC0[\x8FT^\xBC\xBF\xBE_XW\f\xBD\0\0\0\0\0\xC0\xF1?\0A\x99\xAE\v\xE0J:m\x92\xBA\xBF\xC8\xAA[\xE859%=\0\0\0\0\0\xC0\xF1?\0A\xB9\xAE\v\xE0J:m\x92\xBA\xBF\xC8\xAA[\xE859%=\0\0\0\0\0\xA0\xF1?\0A\xD9\xAE\v\xA01\xD6E\xC3\xB8\xBFhV/M)|=\0\0\0\0\0\xA0\xF1?\0A\xF9\xAE\v\xA01\xD6E\xC3\xB8\xBFhV/M)|=\0\0\0\0\0\x80\xF1?\0A\x99\xAF\v`\xE5\x8A\xD2\xF0\xB6\xBF\xDAs3\xC97\x97&\xBD\0\0\0\0\0`\xF1?\0A\xB9\xAF\v ?\x07\x1B\xB5\xBFW^\xC6a[=\0\0\0\0\0`\xF1?\0A\xD9\xAF\v ?\x07\x1B\xB5\xBFW^\xC6a[=\0\0\0\0\0@\xF1?\0A\xF9\xAF\v\xE0\x1B\x96\xD7A\xB3\xBF\xDF\xF9\xCC\xDA^,=\0\0\0\0\0@\xF1?\0A\x99\xB0\v\xE0\x1B\x96\xD7A\xB3\xBF\xDF\xF9\xCC\xDA^,=\0\0\0\0\0 \xF1?\0A\xB9\xB0\v\x80\xA3\xEE6e\xB1\xBF	\xA3\x8Fv^|=\0\0\0\0\0\0\xF1?\0A\xD9\xB0\v\x80\xC00\n\xAF\xBF\x91\x8E6\x83\x9EY-=\0\0\0\0\0\0\xF1?\0A\xF9\xB0\v\x80\xC00\n\xAF\xBF\x91\x8E6\x83\x9EY-=\0\0\0\0\0\xE0\xF0?\0A\x99\xB1\v\x80q\xDDB\xAB\xBFLp\xD6\xE5z\x82=\0\0\0\0\0\xE0\xF0?\0A\xB9\xB1\v\x80q\xDDB\xAB\xBFLp\xD6\xE5z\x82=\0\0\0\0\0\xC0\xF0?\0A\xD9\xB1\v\xC02\xF6Xt\xA7\xBF\xEE\xA1\xF24F\xFC,\xBD\0\0\0\0\0\xC0\xF0?\0A\xF9\xB1\v\xC02\xF6Xt\xA7\xBF\xEE\xA1\xF24F\xFC,\xBD\0\0\0\0\0\xA0\xF0?\0A\x99\xB2\v\xC0\xFE\xB9\x87\x9E\xA3\xBF\xAA\xFE&\xF5\xB7\xF5<\0\0\0\0\0\xA0\xF0?\0A\xB9\xB2\v\xC0\xFE\xB9\x87\x9E\xA3\xBF\xAA\xFE&\xF5\xB7\xF5<\0\0\0\0\0\x80\xF0?\0A\xDA\xB2\vx\x9B\x82\x9F\xBF\xE4	~|&\x80)\xBD\0\0\0\0\0\x80\xF0?\0A\xFA\xB2\vx\x9B\x82\x9F\xBF\xE4	~|&\x80)\xBD\0\0\0\0\0`\xF0?\0A\x99\xB3\v\x80\xD5\x07\x1B\xB9\x97\xBF9\xA6\xFA\x93T\x8D(\xBD\0\0\0\0\0@\xF0?\0A\xBA\xB3\v\xFC\xB0\xA8\xC0\x8F\xBF\x9C\xA6\xD3\xF6|\xDF\xBC\0\0\0\0\0@\xF0?\0A\xDA\xB3\v\xFC\xB0\xA8\xC0\x8F\xBF\x9C\xA6\xD3\xF6|\xDF\xBC\0\0\0\0\0 \xF0?\0A\xFA\xB3\vk*\xE0\x7F\xBF\xE4@\xDA\r?\xE2\xBD\0\0\0\0\0 \xF0?\0A\x9A\xB4\vk*\xE0\x7F\xBF\xE4@\xDA\r?\xE2\xBD\0\0\0\0\0\0\xF0?\0A\xCE\xB4\v\xF0?\0A\xED\xB4\v\xC0\xEF?\0A\xFA\xB4\v\x89u\x80?\xE8+\x9D\x99k\xC7\xBD\0\0\0\0\0\x80\xEF?\0A\x99\xB5\v\x80\x93XV \x90?\xD2\xF7\xE2[\xDC#\xBD\0\0\0\0\0@\xEF?\0A\xBA\xB5\v\xC9(%I\x98?4\fZ2\xBA\xA0*\xBD\0\0\0\0\0\0\xEF?\0A\xD9\xB5\v@\xE7\x89]A\xA0?S\xD7\xF1\\\xC0=\0\0\0\0\0\xC0\xEE?\0A\xFA\xB5\v.\xD4\xAEf\xA4?(\xFD\xBDus,\xBD\0\0\0\0\0\x80\xEE?\0A\x99\xB6\v\xC0\x9F\xAA\x94\xA8?}&Z\xD0\x95y\xBD\0\0\0\0\0@\xEE?\0A\xB9\xB6\v\xC0\xDD\xCDs\xCB\xAC?\x07(\xD8G\xF2h\xBD\0\0\0\0\0 \xEE?\0A\xD9\xB6\v\xC0\xC01\xEA\xAE?{;\xC9O>\xBD\0\0\0\0\0\xE0\xED?\0A\xF9\xB6\v`F\xD1;\x97\xB1?\x9B\x9E\rV]2%\xBD\0\0\0\0\0\xA0\xED?\0A\x99\xB7\v\xE0\xD1\xA7\xF5\xBD\xB3?\xD7N\xDB\xA5^\xC8,=\0\0\0\0\0`\xED?\0A\xB9\xB7\v\xA0\x97MZ\xE9\xB5?]<i,\xBD\0\0\0\0\0@\xED?\0A\xD9\xB7\v\xC0\xEA\n\xD3\0\xB7?2\xED\x9D\xA9\x8D\xEC<\0\0\0\0\0\0\xED?\0A\xF9\xB7\v@Y]^3\xB9?\xDAG\xBD:\\#=\0\0\0\0\0\xC0\xEC?\0A\x99\xB8\v`\xAD\x8D\xC8j\xBB?\xE5h\xF7+\x80\x90\xBD\0\0\0\0\0\xA0\xEC?\0A\xB9\xB8\v@\xBCX\x88\xBC?\xD3\xACZ\xC6\xD1F&=\0\0\0\0\0`\xEC?\0A\xD9\xB8\v \n\x839\xC7\xBE?\xE0E\xE6\xAFh\xC0-\xBD\0\0\0\0\0@\xEC?\0A\xF9\xB8\v\xE0\xDB9\x91\xE8\xBF?\xFD\n\xA1O\xD64%\xBD\0\0\0\0\0\0\xEC?\0A\x99\xB9\v\xE0\'\x82\x8E\xC1?\xF2\x07-\xCEx\xEF!=\0\0\0\0\0\xE0\xEB?\0A\xB9\xB9\v\xF0#~+\xAA\xC1?4\x998D\x8E\xA7,=\0\0\0\0\0\xA0\xEB?\0A\xD9\xB9\v\x80\x86\fa\xD1\xC2?\xA1\xB4\x81\xCBl\x9D=\0\0\0\0\0\x80\xEB?\0A\xF9\xB9\v\x90\xB0\xFCe\xC3?\x89rK#\xA8/\xC6<\0\0\0\0\0@\xEB?\0A\x99\xBA\v\xB03\x83=\x91\xC4?x\xB6\xFDTy\x83%=\0\0\0\0\0 \xEB?\0A\xB9\xBA\v\xB0\xA1\xE4\xE5\'\xC5?\xC7}i\xE5\xE83&=\0\0\0\0\0\xE0\xEA?\0A\xD9\xBA\v\x8C\xBENW\xC6?x.<,\x8B\xCF=\0\0\0\0\0\xC0\xEA?\0A\xF9\xBA\vpu\x8B\xF0\xC6?\xE1!\x9C\xE5\x8D%\xBD\0\0\0\0\0\xA0\xEA?\0A\x99\xBB\vPD\x85\x8D\x89\xC7?C\x91pf\xBD\0\0\0\0\0`\xEA?\0A\xBA\xBB\v9\xEB\xAF\xBE\xC8?\xD1,\xE9\xAAT=\x07\xBD\0\0\0\0\0@\xEA?\0A\xDA\xBB\v\xF7\xDCZZ\xC9?o\xFF\xA0X(\xF2\x07=\0\0\0\0\0\0\xEA?\0A\xF9\xBB\v\xE0\x8A<\xED\x93\xCA?i!VPCr(\xBD\0\0\0\0\0\xE0\xE9?\0A\x99\xBC\v\xD0[W\xD81\xCB?\xAA\xE1\xACN\x8D5\f\xBD\0\0\0\0\0\xC0\xE9?\0A\xB9\xBC\v\xE0;8\x87\xD0\xCB?\xB6TY\xC4K-\xBD\0\0\0\0\0\xA0\xE9?\0A\xD9\xBC\v\xF0\xC6\xFBo\xCC?\xD2+\x96\xC5r\xEC\xF1\xBC\0\0\0\0\0`\xE9?\0A\xF9\xBC\v\x90\xD4\xB0=\xB1\xCD?5\xB0\xF7*\xFF*\xBD\0\0\0\0\0@\xE9?\0A\x99\xBD\v\xE7\xFFS\xCE?0\xF4A`\'\xC2<\0\0\0\0\0 \xE9?\0A\xBA\xBD\v\xDD\xE4\xAD\xF5\xCE?\x8E\xBBe!\xCA\xBC\0\0\0\0\0\0\xE9?\0A\xD9\xBD\v\xB0\xB3l\x99\xCF?0\xDF\f\xCA\xEC\xCB\x1B=\0\0\0\0\0\xC0\xE8?\0A\xF9\xBD\vXM`8q\xD0?\x91N\xED\xDB\x9C\xF8<\0\0\0\0\0\xA0\xE8?\0A\x99\xBE\v`ag-\xC4\xD0?\xE9\xEA<\x8B\'=\0\0\0\0\0\x80\xE8?\0A\xB9\xBE\v\xE8\'\x82\x8E\xD1?\xF0\xA5c!,\xBD\0\0\0\0\0`\xE8?\0A\xD9\xBE\v\xF8\xAC\xCB\\k\xD1?\x81\xA5\xF7\xCD\x9A+=\0\0\0\0\0@\xE8?\0A\xF9\xBE\vhZc\x99\xBF\xD1?\xB7\xBDGQ\xED\xA6,=\0\0\0\0\0 \xE8?\0A\x99\xBF\v\xB8mE\xD2?\xEA\xBAF\xBA\xDE\x87\n=\0\0\0\0\0\xE0\xE7?\0A\xB9\xBF\v\x90\xDC|\xF0\xBE\xD2?\xF4PJ\xFA\x9C*=\0\0\0\0\0\xC0\xE7?\0A\xD9\xBF\v`\xD3\xE1\xF1\xD3?\xB8<!\xD3z\xE2(\xBD\0\0\0\0\0\xA0\xE7?\0A\xF9\xBF\v\xBEvgk\xD3?\xC8w\xF1\xB0\xCDn=\0\0\0\0\0\x80\xE7?\0A\x99\xC0\v03wR\xC2\xD3?\\\xBD\xB6T;=\0\0\0\0\0`\xE7?\0A\xB9\xC0\v\xE8\xD5#\xB4\xD4?\x9D\xE0\x90\xEC6\xE4\b=\0\0\0\0\0@\xE7?\0A\xD9\xC0\v\xC8q\xC2\x8Dq\xD4?u\xD6g	\xCE\'/\xBD\0\0\0\0\0 \xE7?\0A\xF9\xC0\v0\x9E\xE0\xC9\xD4?\xA4\xD8\n\x1B\x89 .\xBD\0\0\0\0\0\0\xE7?\0A\x99\xC1\v\xA08\x07\xAE"\xD5?Y\xC7d\x81p\xBE.=\0\0\0\0\0\xE0\xE6?\0A\xB9\xC1\v\xD0\xC8S\xF7{\xD5?\xEF@]\xEE\xED\xAD=\0\0\0\0\0\xC0\xE6?\0A\xD9\xC1\v`Y\xDF\xBD\xD5\xD5?\xDCe\xA4\b*\v\n\xBD\0A\xF4\xC1\v\xCD\n\0\0\0d\0\0\0\xE8\0\0\'\0\0\xA0\x86\0@B\0\x80\x96\x98\0\0\xE1\xF5\0\xCA\x9A;\0\0\0\0\0\0\0\x0000010203040506070809101112131415161718192021222324252627282930313233343536373839404142434445464748495051525354555657585960616263646566676869707172737475767778798081828384858687888990919293949596979899\0\0\0\0\xFCa\0\0\f\0\0\0\xB5\0\0\xB6\0\0\xD4p\0\0\bb\0\0\xC8q\0\0NSt3__217bad_function_callE\0\xACp\0\0,b\0\0NSt3__214__shared_countE\0\0\0\x000q\0\0`b\0\0\0\0\0\0\0\0\0$b\0\0\0\0\0\0NSt3__219__shared_weak_countE\0\0\0\0\v\0\0\0\0\0\0\0\0\0\0\0	\0\0\0\0\v\0\0\0\0\0\0\0\0\0\n\n\n\x07\0\0	\v\0\0	\v\0\0\v\0\0\0\0\0A\xD1\xC5\v!\0\0\0\0\0\0\0\0\0\v\r\0\r\0\0\0	\0\0\0	\0\0\0\0A\x8B\xC6\v\f\0A\x97\xC6\v\0\0\0\0\0\0\0\0	\f\0\0\0\0\0\f\0\0\f\0A\xC5\xC6\v\0A\xD1\xC6\v\0\0\0\0\0\0\0	\0\0\0\0\0\0\0\0A\xFF\xC6\v\0A\x8B\xC7\v\0\0\0\0\0\0\0\0	\0\0\0\0\0\0\0\0\0\0\0\0\0A\xC2\xC7\v\0\0\0\0\0\0\0\0\0	\0A\xF3\xC7\v\0A\xFF\xC7\v\0\0\0\0\0\0\0\0	\0\0\0\0\0\0\0\0A\xAD\xC8\v\0A\xB9\xC8\v\xBF\0\0\0\0\0\0\0\0	\0\0\0\0\0\0\0\0\x000123456789ABCDEF\0\0\xA0N\0\xEB\xA7~ u\x86\xFA\0\xB9,\xFD\xB7\x8Az\xBC\0\xFA\xA2\0=I\xD7\0\b\0\x93\b\x8F*_\xB7\xFAX\xD9+\x07\xCA\xBD\xE1\xCD\xDC@x\0}ga\xEC\0\xE5\n\xD4\0\xCC>Ov\x98\xAF\0\0D\0\xAE\0\xAE`\0\xFAw!\xEB+\0`A\x92\0\xA9\xA3nN\0A\xA8\xCA\v\f\0\0\0\0\0\0\0\0*\0A\xC8\xCA\v\'9H\0A\xDE\xCA\v\x92\0A\xF2\xCA\v\x92\x1B8R`S\0\0\xCA\xBB\0\0\xD2\0\0\xE9	\x07\x07>\x07Y\x07i\x07~\x07Success\0Illegal byte sequence\0Domain error\0Result not representable\0Not a tty\0Permission denied\0Operation not permitted\0No such file or directory\0No such process\0File exists\0Value too large for defined data type\0No space left on device\0Out of memory\0Resource busy\0Interrupted system call\0Resource temporarily unavailable\0Invalid seek\0Cross-device link\0Read-only file system\0Directory not empty\0Connection reset by peer\0Operation timed out\0Connection refused\0Host is down\0Host is unreachable\0Address in use\0Broken pipe\0I/O error\0No such device or address\0Block device required\0No such device\0Not a directory\0Is a directory\0Text file busy\0Exec format error\0Invalid argument\0Argument list too long\0Symbolic link loop\0Filename too long\0Too many open files in system\0No file descriptors available\0Bad file descriptor\0No child process\0Bad address\0File too large\0Too many links\0No locks available\0Resource deadlock would occur\0State not recoverable\0Owner died\0Operation canceled\0Function not implemented\0No message of desired type\0Identifier removed\0Device not a stream\0No data available\0Device timeout\0Out of streams resources\0Link has been severed\0Protocol error\0Bad message\0File descriptor in bad state\0Not a socket\0Destination address required\0Message too large\0Protocol wrong type for socket\0Protocol not available\0Protocol not supported\0Socket type not supported\0Not supported\0Protocol family not supported\0Address family not supported by protocol\0Address not available\0Network is down\0Network unreachable\0Connection reset by network\0Connection aborted\0No buffer space available\0Socket is connected\0Socket not connected\0Cannot send after socket shutdown\0Operation already in progress\0Operation in progress\0Stale file handle\0Data consistency error\0Resource not available\0Remote I/O error\0Quota exceeded\0No medium found\0Wrong medium type\0Multihop attempted\0Required key not available\0Key has expired\0Key has been revoked\0Key was rejected by service\0\0\0\xACp\0\x008m\0\0NSt3__214error_categoryE\0\0\0\0\0\0\0\0\xD4m\0\0\xC8\0\0\xC9\0\0\xCA\0\0\xCB\0\0\xCC\0\0\xCD\0\0\xCE\0\0\0\0\0\0\x8Cm\0\0\xC7\0\0\xCF\0\0\xAA\0\0\0\xD4p\0\0\x98m\0\0\xD0r\0\0NSt3__212system_errorE\0\0\xD4p\0\0\xBCm\0\x000m\0\0NSt3__212__do_messageE\0\0\xD4p\0\0\xE0m\0\0\xB0m\0\0NSt3__224__generic_error_categoryE\0\0\xD4p\0\0n\0\0\xC8q\0\0St18bad_variant_access\0\0\0\0\0\0<n\0\0\0\0\0\xD0\0\0\xD1\0\0\xD4p\0\0Hn\0\0n\0\0St29__bad_variant_access_with_msg\0\0\0\xD4p\0\0xn\0\0\xF0r\0\0N10__cxxabiv116__shim_type_infoE\0\0\0\0\xD4p\0\0\xA8n\0\0ln\0\0N10__cxxabiv117__class_type_infoE\0\0\0\xD4p\0\0\xD8n\0\0ln\0\0N10__cxxabiv117__pbase_type_infoE\0\0\0\xD4p\0\0\bo\0\0\xCCn\0\0N10__cxxabiv119__pointer_type_infoE\0\xD4p\0\x008o\0\0ln\0\0N10__cxxabiv120__function_type_infoE\0\0\0\0\xD4p\0\0lo\0\0\xCCn\0\0N10__cxxabiv129__pointer_to_member_type_infoE\0\0\0\0\0\0\0\xB8o\0\0\xDA\0\0\xDB\0\0\xDC\0\0\xDD\0\0\xDE\0\0\xD4p\0\0\xC4o\0\0ln\0\0N10__cxxabiv123__fundamental_type_infoE\0\xA4o\0\0\xF4o\0\0v\0Dn\0\0\0\0\xA4o\0\0p\0\0b\0\0\0\xA4o\0\0p\0\0c\0\0\0\xA4o\0\0p\0\0h\0\0\0\xA4o\0\0(p\0\0a\0\0\0\xA4o\0\x004p\0\0s\0\0\0\xA4o\0\0@p\0\0t\0\0\0\xA4o\0\0Lp\0\0i\0\0\0\xA4o\0\0Xp\0\0j\0\0\0\xA4o\0\0dp\0\0l\0\0\0\xA4o\0\0pp\0\0m\0\0\0\xA4o\0\0|p\0\0x\0\0\0\xA4o\0\0\x88p\0\0y\0\0\0\xA4o\0\0\x94p\0\0f\0\0\0\xA4o\0\0\xA0p\0\0d\0\0\0\0\0\0\0\x9Cn\0\0\xDA\0\0\xDF\0\0\xDC\0\0\xDD\0\0\xE0\0\0\xE1\0\0\xE2\0\0\xE3\0\0\0\0\0\0\xF4p\0\0\xDA\0\0\xE4\0\0\xDC\0\0\xDD\0\0\xE0\0\0\xE5\0\0\xE6\0\0\xE7\0\0\xD4p\0\0\0q\0\0\x9Cn\0\0N10__cxxabiv120__si_class_type_infoE\0\0\0\0\0\0\0\0Pq\0\0\xDA\0\0\xE8\0\0\xDC\0\0\xDD\0\0\xE0\0\0\xE9\0\0\xEA\0\0\xEB\0\0\xD4p\0\0\\q\0\0\x9Cn\0\0N10__cxxabiv121__vmi_class_type_infoE\0\0\0\0\0\0\0\xFCn\0\0\xDA\0\0\xEC\0\0\xDC\0\0\xDD\0\0\xED\0\0\0\0\0\0\br\0\0\0\0\0\xEE\0\0\xEF\0\0\0\0\0\0\xE0q\0\0\0\0\0\xF0\0\0\xF1\0\0\xACp\0\0\xD0q\0\0St9exception\0\0\0\0\xD4p\0\0\xECq\0\0\br\0\0St20bad_array_new_length\0\0\0\0\xD4p\0\0r\0\0\xC8q\0\0St9bad_alloc\0\0\0\0\0\0\0\0Lr\0\0\0\0\0\xF2\0\0\xF3\0\0\0\0\0\0\xD0r\0\0T\0\0\0\xF4\0\0\xAA\0\0\0\xD4p\0\0Xr\0\0\xC8q\0\0St11logic_error\0\0\0\0\0|r\0\0\0\0\0\xF5\0\0\xF3\0\0\xD4p\0\0\x88r\0\0Lr\0\0St12length_error\0\0\0\0\0\0\0\0\xB0r\0\0\0\0\0\xF6\0\0\xF3\0\0\xD4p\0\0\xBCr\0\0Lr\0\0St12out_of_range\0\0\0\0\xD4p\0\0\xDCr\0\0\xC8q\0\0St13runtime_error\0\0\0\xACp\0\0\xF8r\0\0St9type_info\0A\x89\xE6\v\r|\0\xD0y\0\0\\m\0\0\xD4\0A\x98\xE6\v;ftf04\0v3t01\0v1f01\0ftf00\0ttf04\0v0t00\0v2t01\0ttf05\0ttf02\0ttf01');
    }
    function getBinarySync(file) {
      return file;
    }
    async function getWasmBinary(binaryFile) {
      return getBinarySync(binaryFile);
    }
    async function instantiateArrayBuffer(binaryFile, imports) {
      try {
        var binary = await getWasmBinary(binaryFile);
        var instance = await WebAssembly.instantiate(binary, imports);
        return instance;
      } catch (reason) {
        err(`failed to asynchronously prepare wasm: ${reason}`);
        abort(reason);
      }
    }
    async function instantiateAsync(binary, binaryFile, imports) {
      return instantiateArrayBuffer(binaryFile, imports);
    }
    function getWasmImports() {
      var imports = { env: wasmImports, wasi_snapshot_preview1: wasmImports };
      return imports;
    }
    var HEAP8;
    var callRuntimeCallbacks = (callbacks) => {
      while (callbacks.length > 0) callbacks.shift()(Module);
    };
    var onPostRuns = [];
    var onPreRuns = [];
    var stackRestore = (val) => __emscripten_stack_restore(val);
    var stackSave = () => _emscripten_stack_get_current();
    var HEAPU32;
    class ExceptionInfo {
      constructor(excPtr) {
        this.excPtr = excPtr;
        this.ptr = excPtr - 24;
      }
      set_type(type) {
        HEAPU32[this.ptr + 4 >>> 2 >>> 0] = type;
      }
      get_type() {
        return HEAPU32[this.ptr + 4 >>> 2 >>> 0];
      }
      set_destructor(destructor) {
        HEAPU32[this.ptr + 8 >>> 2 >>> 0] = destructor;
      }
      get_destructor() {
        return HEAPU32[this.ptr + 8 >>> 2 >>> 0];
      }
      set_caught(caught) {
        caught = caught ? 1 : 0;
        HEAP8[this.ptr + 12 >>> 0] = caught;
      }
      get_caught() {
        return HEAP8[this.ptr + 12 >>> 0] != 0;
      }
      set_rethrown(rethrown) {
        rethrown = rethrown ? 1 : 0;
        HEAP8[this.ptr + 13 >>> 0] = rethrown;
      }
      get_rethrown() {
        return HEAP8[this.ptr + 13 >>> 0] != 0;
      }
      init(type, destructor) {
        this.set_adjusted_ptr(0);
        this.set_type(type);
        this.set_destructor(destructor);
      }
      set_adjusted_ptr(adjustedPtr) {
        HEAPU32[this.ptr + 16 >>> 2 >>> 0] = adjustedPtr;
      }
      get_adjusted_ptr() {
        return HEAPU32[this.ptr + 16 >>> 2 >>> 0];
      }
    }
    var exceptionCaught = [];
    var uncaughtExceptionCount = 0;
    var exceptionLast = null;
    var setTempRet0 = (val) => __emscripten_tempret_set(val);
    var findMatchingCatch = (args) => {
      var thrown = exceptionLast?.excPtr;
      if (!thrown) {
        setTempRet0(0);
        return 0;
      }
      var info = new ExceptionInfo(thrown);
      info.set_adjusted_ptr(thrown);
      var thrownType = info.get_type();
      if (!thrownType) {
        setTempRet0(0);
        return thrown;
      }
      for (var caughtType of args) {
        if (!caughtType || caughtType === thrownType) break;
        var adjusted_ptr_addr = info.ptr + 16;
        if (___cxa_can_catch(caughtType, thrownType, adjusted_ptr_addr)) {
          setTempRet0(caughtType);
          return thrown;
        }
      }
      setTempRet0(thrownType);
      return thrown;
    };
    var __Unwind_RaiseException = (ex) => {
      throw ex;
    };
    var __Unwind_Resume = (ex) => {
      throw ex;
    };
    var AsciiToString_cache = {};
    var HEAPU8;
    var AsciiToString = (ptr) => {
      ptr >>>= 0;
      var origPtr = ptr;
      var useCache = ptr >= 1024 && ptr < 29445;
      if (useCache) {
        var rtn = AsciiToString_cache[origPtr];
        if (rtn != null) return rtn;
      }
      var str = "";
      while (1) {
        var ch = HEAPU8[ptr++ >>> 0];
        if (!ch) break;
        str += String.fromCharCode(ch);
      }
      if (useCache) AsciiToString_cache[origPtr] = str;
      return str;
    };
    var HEAP16;
    var HEAP32;
    var HEAP64;
    var HEAPU16;
    var HEAPU64;
    var integerReadValueFromPointer = (name, width, signed) => {
      switch (width) {
        case 1:
          return signed ? (pointer) => HEAP8[pointer >>> 0] : (pointer) => HEAPU8[pointer >>> 0];
        case 2:
          return signed ? (pointer) => HEAP16[pointer >>> 1 >>> 0] : (pointer) => HEAPU16[pointer >>> 1 >>> 0];
        case 4:
          return signed ? (pointer) => HEAP32[pointer >>> 2 >>> 0] : (pointer) => HEAPU32[pointer >>> 2 >>> 0];
        case 8:
          return signed ? (pointer) => HEAP64[pointer >>> 3 >>> 0] : (pointer) => HEAPU64[pointer >>> 3 >>> 0];
        default:
          throw new TypeError(`invalid integer width (${width}): ${name}`);
      }
    };
    var awaitingDependencies = {};
    var registeredTypes = {};
    class BindingError extends Error {
      constructor(message) {
        super(message);
        this.name = "BindingError";
      }
    }
    var throwBindingError = (message) => {
      throw new BindingError(message);
    };
    var typeDependencies = {};
    function sharedRegisterType(typeID, registeredInstance, options = {}) {
      var name = registeredInstance.name;
      if (!typeID) throwBindingError(`type "${name}" must have a positive integer typeid pointer`);
      if (registeredTypes[typeID]) if (options.ignoreDuplicateRegistrations) return;
      else throwBindingError(`Cannot register type '${name}' twice`);
      registeredTypes[typeID] = registeredInstance;
      delete typeDependencies[typeID];
      if (awaitingDependencies[typeID]) {
        var callbacks = awaitingDependencies[typeID];
        delete awaitingDependencies[typeID];
        callbacks.forEach((cb) => cb());
      }
    }
    function registerType(typeID, registeredInstance, options = {}) {
      return sharedRegisterType(typeID, registeredInstance, options);
    }
    var finalizationRegistry = false;
    var detachFinalizer = () => {
    };
    var runDestructor = ($$) => {
      if ($$.smartPtr) $$.smartPtrType.rawDestructor($$.smartPtr);
      else $$.ptrType.registeredClass.rawDestructor($$.ptr);
    };
    var releaseClassHandle = ($$) => {
      $$.count.value -= 1;
      var toDelete = 0 === $$.count.value;
      if (toDelete) runDestructor($$);
    };
    var attachFinalizer = (handle) => {
      if (!globalThis.FinalizationRegistry) {
        attachFinalizer = (handle2) => handle2;
        return handle;
      }
      finalizationRegistry = new FinalizationRegistry((info) => {
        releaseClassHandle(info.$$);
      });
      attachFinalizer = (handle2) => {
        var $$ = handle2.$$;
        var hasSmartPtr = !!$$.smartPtr;
        if (hasSmartPtr) {
          var info = { $$ };
          finalizationRegistry.register(handle2, info, handle2);
        }
        return handle2;
      };
      detachFinalizer = (handle2) => finalizationRegistry.unregister(handle2);
      return attachFinalizer(handle);
    };
    var deletionQueue = [];
    var flushPendingDeletes = () => {
      while (deletionQueue.length) {
        var obj = deletionQueue.pop();
        obj.$$.deleteScheduled = false;
        obj["delete"]();
      }
    };
    var shallowCopyInternalPointer = (o) => ({ count: o.count, deleteScheduled: o.deleteScheduled, preservePointerOnDelete: o.preservePointerOnDelete, ptr: o.ptr, ptrType: o.ptrType, smartPtr: o.smartPtr, smartPtrType: o.smartPtrType });
    var throwInstanceAlreadyDeleted = (obj) => {
      throwBindingError((function(handle) {
        return handle.$$.ptrType.registeredClass.name;
      })(obj) + " instance already deleted");
    };
    function ClassHandle() {
    }
    function RegisteredClass(name, constructor, instancePrototype, rawDestructor, baseClass, getActualType, upcast, downcast) {
      this.name = name;
      this.constructor = constructor;
      this.instancePrototype = instancePrototype;
      this.rawDestructor = rawDestructor;
      this.baseClass = baseClass;
      this.getActualType = getActualType;
      this.upcast = upcast;
      this.downcast = downcast;
      this.pureVirtualFunctions = [];
    }
    var embindRepr = (v) => {
      if (v === null) return "null";
      var t = typeof v;
      if (t === "object" || t === "array" || t === "function") return v.toString();
      else return "" + v;
    };
    var upcastPointer = (ptr, ptrClass, desiredClass) => {
      while (ptrClass !== desiredClass) {
        if (!ptrClass.upcast) throwBindingError(`Expected null or instance of ${desiredClass.name}, got an instance of ${ptrClass.name}`);
        ptr = ptrClass.upcast(ptr);
        ptrClass = ptrClass.baseClass;
      }
      return ptr;
    };
    function constNoSmartPtrRawPointerToWireType(destructors, handle) {
      if (handle === null) {
        if (this.isReference) throwBindingError(`null is not a valid ${this.name}`);
        return 0;
      }
      if (!handle.$$) throwBindingError(`Cannot pass "${embindRepr(handle)}" as a ${this.name}`);
      if (!handle.$$.ptr) throwBindingError(`Cannot pass deleted object as a pointer of type ${this.name}`);
      var handleClass = handle.$$.ptrType.registeredClass;
      var ptr = upcastPointer(handle.$$.ptr, handleClass, this.registeredClass);
      return ptr;
    }
    var emval_freelist = [];
    var emval_handles = [0, 1, , 1, null, 1, true, 1, false, 1];
    var Emval = { toValue: (handle) => {
      if (!handle) throwBindingError(`Cannot use deleted val. handle = ${handle}`);
      return emval_handles[handle];
    }, toHandle: (value) => {
      switch (value) {
        case void 0:
          return 2;
        case null:
          return 4;
        case true:
          return 6;
        case false:
          return 8;
        default: {
          const handle = emval_freelist.pop() || emval_handles.length;
          emval_handles[handle] = value;
          emval_handles[handle + 1] = 1;
          return handle;
        }
      }
    } };
    function genericPointerToWireType(destructors, handle) {
      var ptr;
      if (handle === null) {
        if (this.isReference) throwBindingError(`null is not a valid ${this.name}`);
        if (this.isSmartPointer) {
          ptr = this.rawConstructor();
          if (destructors !== null) destructors.push(this.rawDestructor, ptr);
          return ptr;
        } else return 0;
      }
      if (!handle || !handle.$$) throwBindingError(`Cannot pass "${embindRepr(handle)}" as a ${this.name}`);
      if (!handle.$$.ptr) throwBindingError(`Cannot pass deleted object as a pointer of type ${this.name}`);
      if (!this.isConst && handle.$$.ptrType.isConst) throwBindingError(`Cannot convert argument of type ${handle.$$.smartPtrType ? handle.$$.smartPtrType.name : handle.$$.ptrType.name} to parameter type ${this.name}`);
      var handleClass = handle.$$.ptrType.registeredClass;
      ptr = upcastPointer(handle.$$.ptr, handleClass, this.registeredClass);
      if (this.isSmartPointer) {
        if (void 0 === handle.$$.smartPtr) throwBindingError("Passing raw pointer to smart pointer is illegal");
        switch (this.sharingPolicy) {
          case 0:
            if (handle.$$.smartPtrType === this) ptr = handle.$$.smartPtr;
            else throwBindingError(`Cannot convert argument of type ${handle.$$.smartPtrType ? handle.$$.smartPtrType.name : handle.$$.ptrType.name} to parameter type ${this.name}`);
            break;
          case 1:
            ptr = handle.$$.smartPtr;
            break;
          case 2:
            if (handle.$$.smartPtrType === this) ptr = handle.$$.smartPtr;
            else {
              var clonedHandle = handle["clone"]();
              ptr = this.rawShare(ptr, Emval.toHandle(() => clonedHandle["delete"]()));
              if (destructors !== null) destructors.push(this.rawDestructor, ptr);
            }
            break;
          default:
            throwBindingError("Unsupported sharing policy");
        }
      }
      return ptr;
    }
    var downcastPointer = (ptr, ptrClass, desiredClass) => {
      if (ptrClass === desiredClass) return ptr;
      if (void 0 === desiredClass.baseClass) return null;
      var rv = downcastPointer(ptr, ptrClass, desiredClass.baseClass);
      if (rv === null) return null;
      return desiredClass.downcast(rv);
    };
    var getBasestPointer = (class_, ptr) => {
      if (ptr === void 0) throwBindingError("ptr should not be undefined");
      while (class_.baseClass) {
        ptr = class_.upcast(ptr);
        class_ = class_.baseClass;
      }
      return ptr;
    };
    var registeredInstances = /* @__PURE__ */ new Map();
    var getInheritedInstance = (class_, ptr) => {
      ptr = getBasestPointer(class_, ptr);
      return registeredInstances.get(ptr);
    };
    class InternalError extends Error {
      constructor(message) {
        super(message);
        this.name = "InternalError";
      }
    }
    var throwInternalError = (message) => {
      throw new InternalError(message);
    };
    var makeClassHandle = (prototype, record) => {
      if (!record.ptrType || !record.ptr) throwInternalError("makeClassHandle requires ptr and ptrType");
      var hasSmartPtrType = !!record.smartPtrType;
      var hasSmartPtr = !!record.smartPtr;
      if (hasSmartPtrType !== hasSmartPtr) throwInternalError("Both smartPtrType and smartPtr must be specified");
      record.count = { value: 1 };
      return attachFinalizer(Object.create(prototype, { $$: { value: record, writable: true } }));
    };
    var registeredPointers = {};
    function RegisteredPointer_fromWireType(ptr) {
      var rawPointer = this.getPointee(ptr);
      if (!rawPointer) {
        this.destructor(ptr);
        return null;
      }
      var registeredInstance = getInheritedInstance(this.registeredClass, rawPointer);
      if (void 0 !== registeredInstance) if (0 === registeredInstance.$$.count.value) {
        registeredInstance.$$.ptr = rawPointer;
        registeredInstance.$$.smartPtr = ptr;
        return registeredInstance["clone"]();
      } else {
        var rv = registeredInstance["clone"]();
        this.destructor(ptr);
        return rv;
      }
      function makeDefaultHandle() {
        if (this.isSmartPointer) return makeClassHandle(this.registeredClass.instancePrototype, { ptrType: this.pointeeType, ptr: rawPointer, smartPtrType: this, smartPtr: ptr });
        else return makeClassHandle(this.registeredClass.instancePrototype, { ptrType: this, ptr });
      }
      var actualType = this.registeredClass.getActualType(rawPointer);
      var registeredPointerRecord = registeredPointers[actualType];
      if (!registeredPointerRecord) return makeDefaultHandle.call(this);
      var toType;
      if (this.isConst) toType = registeredPointerRecord.constPointerType;
      else toType = registeredPointerRecord.pointerType;
      var dp = downcastPointer(rawPointer, this.registeredClass, toType.registeredClass);
      if (dp === null) return makeDefaultHandle.call(this);
      if (this.isSmartPointer) return makeClassHandle(toType.registeredClass.instancePrototype, { ptrType: toType, ptr: dp, smartPtrType: this, smartPtr: ptr });
      else return makeClassHandle(toType.registeredClass.instancePrototype, { ptrType: toType, ptr: dp });
    }
    function readPointer(pointer) {
      return this.fromWireType(HEAPU32[pointer >>> 2 >>> 0]);
    }
    function nonConstNoSmartPtrRawPointerToWireType(destructors, handle) {
      if (handle === null) {
        if (this.isReference) throwBindingError(`null is not a valid ${this.name}`);
        return 0;
      }
      if (!handle.$$) throwBindingError(`Cannot pass "${embindRepr(handle)}" as a ${this.name}`);
      if (!handle.$$.ptr) throwBindingError(`Cannot pass deleted object as a pointer of type ${this.name}`);
      if (handle.$$.ptrType.isConst) throwBindingError(`Cannot convert argument of type ${handle.$$.ptrType.name} to parameter type ${this.name}`);
      var handleClass = handle.$$.ptrType.registeredClass;
      var ptr = upcastPointer(handle.$$.ptr, handleClass, this.registeredClass);
      return ptr;
    }
    function RegisteredPointer(name, registeredClass, isReference, isConst, isSmartPointer, pointeeType, sharingPolicy, rawGetPointee, rawConstructor, rawShare, rawDestructor) {
      this.name = name;
      this.registeredClass = registeredClass;
      this.isReference = isReference;
      this.isConst = isConst;
      this.isSmartPointer = isSmartPointer;
      this.pointeeType = pointeeType;
      this.sharingPolicy = sharingPolicy;
      this.rawGetPointee = rawGetPointee;
      this.rawConstructor = rawConstructor;
      this.rawShare = rawShare;
      this.rawDestructor = rawDestructor;
      if (!isSmartPointer && registeredClass.baseClass === void 0) if (isConst) this.toWireType = constNoSmartPtrRawPointerToWireType;
      else this.toWireType = nonConstNoSmartPtrRawPointerToWireType;
      else {
        this.toWireType = genericPointerToWireType;
        if (isSmartPointer) this.usesDestructor = true;
      }
    }
    var createNamedFunction = (name, func) => Object.defineProperty(func, "name", { value: name });
    var wasmTableMirror = [];
    var getWasmTableEntry = (funcPtr) => {
      var func = wasmTableMirror[funcPtr];
      if (!func) wasmTableMirror[funcPtr] = func = wasmTable.get(funcPtr);
      return func;
    };
    var dynCall = (sig, ptr, args = []) => {
      var func = getWasmTableEntry(ptr);
      var rtn = func(...args);
      return (function(rtn2) {
        return sig[0] == "p" ? rtn2 >>> 0 : rtn2;
      })(rtn);
    };
    var getDynCaller = (sig, ptr) => (...args) => dynCall(sig, ptr, args);
    var embind__requireFunction = (signature, rawFunction) => {
      signature = AsciiToString(signature);
      var fp = (function() {
        if (signature.includes("p")) return getDynCaller(signature, rawFunction);
        var rtn = getWasmTableEntry(rawFunction);
        return rtn;
      })();
      if (typeof fp !== "function") throwBindingError(`unknown function pointer with signature ${signature}: ${rawFunction}`);
      return fp;
    };
    var ensureOverloadTable = (proto, methodName, humanName) => {
      if (void 0 === proto[methodName].overloadTable) {
        var prevFunc = proto[methodName];
        proto[methodName] = function(...args) {
          if (!proto[methodName].overloadTable[args.length]) throwBindingError(`Function '${humanName}' called with an invalid number of arguments (${args.length}) - expects one of (${proto[methodName].overloadTable})!`);
          return proto[methodName].overloadTable[args.length].apply(this, args);
        };
        proto[methodName].overloadTable = [];
        proto[methodName].overloadTable[prevFunc.argCount] = prevFunc;
      }
    };
    var hasOwn = Object.hasOwn;
    var exposePublicSymbol = (name, value, numArguments) => {
      if (hasOwn(Module, name)) {
        if (void 0 === numArguments || void 0 !== Module[name].overloadTable && void 0 !== Module[name].overloadTable[numArguments]) throwBindingError(`Cannot register public name '${name}' twice`);
        ensureOverloadTable(Module, name, name);
        if (Module[name].overloadTable[numArguments]) throwBindingError(`Cannot register multiple overloads of a function with the same number of arguments (${numArguments})!`);
        Module[name].overloadTable[numArguments] = value;
      } else {
        Module[name] = value;
        Module[name].argCount = numArguments;
      }
    };
    var makeLegalFunctionName = (name) => {
      name = name.replace(/[^a-zA-Z0-9_]/g, "$");
      var f = name.charCodeAt(0);
      if (f >= 48 && f <= 57) return `_${name}`;
      return name;
    };
    var replacePublicSymbol = (name, value, numArguments) => {
      if (!hasOwn(Module, name)) throwInternalError("Replacing nonexistent public symbol");
      if (void 0 !== Module[name].overloadTable && void 0 !== numArguments) Module[name].overloadTable[numArguments] = value;
      else {
        Module[name] = value;
        Module[name].argCount = numArguments;
      }
    };
    class UnboundTypeError extends Error {
    }
    var getTypeName = (typeID) => {
      var ptr = ___getTypeName(typeID);
      var rv = AsciiToString(ptr);
      _free(ptr);
      return rv;
    };
    var throwUnboundTypeError = (message, types) => {
      var unboundTypes = [];
      var seen = {};
      types.forEach(function visit(type) {
        if (seen[type]) return;
        if (registeredTypes[type]) return;
        if (typeDependencies[type]) {
          typeDependencies[type].forEach(visit);
          return;
        }
        unboundTypes.push(type);
        seen[type] = true;
      });
      throw new UnboundTypeError(`${message}: ` + unboundTypes.map(getTypeName).join([", "]));
    };
    var whenDependentTypesAreResolved = (myTypes, dependentTypes, getTypeConverters) => {
      myTypes.forEach((type) => typeDependencies[type] = dependentTypes);
      function onComplete(typeConverters2) {
        var myTypeConverters = getTypeConverters(typeConverters2);
        if (myTypeConverters.length !== myTypes.length) throwInternalError("Mismatched type converter count");
        for (var i = 0; i < myTypes.length; ++i) registerType(myTypes[i], myTypeConverters[i]);
      }
      var typeConverters = new Array(dependentTypes.length);
      var unregisteredTypes = [];
      var registered = 0;
      for (let [i, dt] of dependentTypes.entries()) if (registeredTypes[dt]) typeConverters[i] = registeredTypes[dt];
      else {
        unregisteredTypes.push(dt);
        (awaitingDependencies[dt] ??= []).push(() => {
          typeConverters[i] = registeredTypes[dt];
          ++registered;
          if (registered === unregisteredTypes.length) onComplete(typeConverters);
        });
      }
      if (0 === unregisteredTypes.length) onComplete(typeConverters);
    };
    function argsUseStackAlloc(argTypes) {
      for (var i = 1; i < argTypes.length; ++i) if (argTypes[i] !== null && argTypes[i].argStackAlloc) return true;
      return false;
    }
    var runDestructors = (destructors) => {
      while (destructors.length) {
        var ptr = destructors.pop();
        var del = destructors.pop();
        del(ptr);
      }
    };
    var invokerFunctions = { ftfn0: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire) {
      return function() {
        var rv = invoker(fn);
        var ret = fromRetWire(rv);
        return ret;
      };
    }, ftfn4: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire, toArg1Wire, toArg2Wire, toArg3Wire) {
      return function(arg0, arg1, arg2, arg3) {
        var arg0Wired = toArg0Wire(null, arg0);
        var arg1Wired = toArg1Wire(null, arg1);
        var arg2Wired = toArg2Wire(null, arg2);
        var arg3Wired = toArg3Wire(null, arg3);
        var rv = invoker(fn, arg0Wired, arg1Wired, arg2Wired, arg3Wired);
        var ret = fromRetWire(rv);
        return ret;
      };
    }, ttfn1: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire) {
      return function(arg0) {
        var thisWired = toClassParamWire(null, this);
        var arg0Wired = toArg0Wire(null, arg0);
        var rv = invoker(fn, thisWired, arg0Wired);
        var ret = fromRetWire(rv);
        return ret;
      };
    }, ttfn2: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire, toArg1Wire) {
      return function(arg0, arg1) {
        var thisWired = toClassParamWire(null, this);
        var arg0Wired = toArg0Wire(null, arg0);
        var arg1Wired = toArg1Wire(null, arg1);
        var rv = invoker(fn, thisWired, arg0Wired, arg1Wired);
        var ret = fromRetWire(rv);
        return ret;
      };
    }, ttfn4: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire, toArg1Wire, toArg2Wire, toArg3Wire) {
      return function(arg0, arg1, arg2, arg3) {
        var thisWired = toClassParamWire(null, this);
        var arg0Wired = toArg0Wire(null, arg0);
        var arg1Wired = toArg1Wire(null, arg1);
        var arg2Wired = toArg2Wire(null, arg2);
        var arg3Wired = toArg3Wire(null, arg3);
        var rv = invoker(fn, thisWired, arg0Wired, arg1Wired, arg2Wired, arg3Wired);
        var ret = fromRetWire(rv);
        return ret;
      };
    }, ttfn5: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire, toArg1Wire, toArg2Wire, toArg3Wire, toArg4Wire) {
      return function(arg0, arg1, arg2, arg3, arg4) {
        var thisWired = toClassParamWire(null, this);
        var arg0Wired = toArg0Wire(null, arg0);
        var arg1Wired = toArg1Wire(null, arg1);
        var arg2Wired = toArg2Wire(null, arg2);
        var arg3Wired = toArg3Wire(null, arg3);
        var arg4Wired = toArg4Wire(null, arg4);
        var rv = invoker(fn, thisWired, arg0Wired, arg1Wired, arg2Wired, arg3Wired, arg4Wired);
        var ret = fromRetWire(rv);
        return ret;
      };
    } };
    function usesDestructorStack(argTypes) {
      for (var i = 1; i < argTypes.length; ++i) if (argTypes[i]?.usesDestructor) return true;
      return false;
    }
    function craftInvokerFunction(humanName, argTypes, classType, cppInvokerFunc, cppTargetFunc, isAsync) {
      var argCount = argTypes.length;
      if (argCount < 2) throwBindingError("argTypes array size mismatch! Must at least get return value and receiver (this) types!");
      var isClassMethodFunc = argTypes[1] !== null && classType !== null;
      var needsDestructorStack = usesDestructorStack(argTypes);
      var argsNeedStack = argsUseStackAlloc(argTypes);
      var useStackFrame = argsNeedStack && !isAsync && !needsDestructorStack;
      if (argsNeedStack && !useStackFrame) needsDestructorStack = true;
      var returns = !argTypes[0].isVoid;
      var expectedArgCount = argCount - 2;
      var retType = argTypes[0];
      var instType = argTypes[1];
      var closureArgs = [humanName, throwBindingError, cppInvokerFunc, cppTargetFunc, runDestructors, retType.fromWireType.bind(retType), instType?.toWireType.bind(instType)];
      if (useStackFrame) closureArgs.push(stackSave, stackRestore);
      for (var i = 2; i < argCount; ++i) {
        var argType = argTypes[i];
        closureArgs.push(argType.toWireType.bind(argType));
      }
      var cleanupMode = useStackFrame ? "s" : needsDestructorStack ? "d" : "n";
      var signature = `${isClassMethodFunc ? "t" : "f"}${returns ? "t" : "f"}${isAsync ? "t" : "f"}${cleanupMode}${expectedArgCount}`;
      var invokerFactory = invokerFunctions[signature];
      var invokerFn = invokerFactory(...closureArgs);
      return createNamedFunction(humanName, invokerFn);
    }
    var heap32VectorToArray = (count, firstElement) => {
      var array = [];
      for (var i = 0; i < count; i++) array.push(HEAPU32[firstElement + i * 4 >>> 2 >>> 0]);
      return array;
    };
    var getFunctionName = (signature) => {
      signature = signature.trim();
      const argsIndex = signature.indexOf("(");
      if (argsIndex === -1) return signature;
      return signature.slice(0, argsIndex);
    };
    var emval_exception_decrefs = [];
    function __emval_decref(handle) {
      handle >>>= 0;
      if (handle > 9 && 0 === --emval_handles[handle + 1]) {
        var value = emval_handles[handle];
        emval_handles[handle] = void 0;
        var destructor = emval_exception_decrefs[handle];
        if (destructor) {
          emval_exception_decrefs[handle] = void 0;
          destructor(value);
        }
        emval_freelist.push(handle);
      }
    }
    var EmValType = { name: "emscripten::val", fromWireType: (handle) => {
      var rv = Emval.toValue(handle);
      __emval_decref(handle);
      return rv;
    }, toWireType: (destructors, value) => Emval.toHandle(value), readValueFromPointer: readPointer };
    var HEAPF32;
    var HEAPF64;
    var floatReadValueFromPointer = (name, width) => {
      switch (width) {
        case 4:
          return function(pointer) {
            return this.fromWireType(HEAPF32[pointer >>> 2 >>> 0]);
          };
        case 8:
          return function(pointer) {
            return this.fromWireType(HEAPF64[pointer >>> 3 >>> 0]);
          };
        default:
          throw new TypeError(`invalid float width (${width}): ${name}`);
      }
    };
    var UTF8Decoder = globalThis.TextDecoder && new TextDecoder();
    var findStringEnd = (heapOrArray, idx, maxBytesToRead, ignoreNul) => {
      var maxIdx = idx + maxBytesToRead;
      if (ignoreNul) return maxIdx;
      while (heapOrArray[idx] && !(idx >= maxIdx)) ++idx;
      return idx;
    };
    var UTF8ArrayToString = (heapOrArray, idx = 0, maxBytesToRead, ignoreNul) => {
      idx >>>= 0;
      var endPtr = findStringEnd(heapOrArray, idx, maxBytesToRead, ignoreNul);
      if (endPtr - idx > 16 && heapOrArray.buffer && UTF8Decoder) return UTF8Decoder.decode(heapOrArray.subarray(idx, endPtr));
      var str = "";
      while (idx < endPtr) {
        var u0 = heapOrArray[idx++];
        if (!(u0 & 128)) {
          str += String.fromCharCode(u0);
          continue;
        }
        var u1 = heapOrArray[idx++] & 63;
        if ((u0 & 224) == 192) {
          str += String.fromCharCode((u0 & 31) << 6 | u1);
          continue;
        }
        var u2 = heapOrArray[idx++] & 63;
        if ((u0 & 240) == 224) u0 = (u0 & 15) << 12 | u1 << 6 | u2;
        else u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | heapOrArray[idx++] & 63;
        if (u0 < 65536) str += String.fromCharCode(u0);
        else {
          var ch = u0 - 65536;
          str += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
        }
      }
      return str;
    };
    var UTF8ToString_cache = {};
    var UTF8ToString = (ptr, maxBytesToRead, ignoreNul) => {
      ptr >>>= 0;
      var useCache = maxBytesToRead == null && ptr >= 1024 && ptr < 29445;
      if (useCache) {
        var rtn = UTF8ToString_cache[ptr];
        if (rtn != null) return rtn;
      }
      rtn = ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead, ignoreNul) : "";
      if (useCache) UTF8ToString_cache[ptr] = rtn;
      return rtn;
    };
    var lengthBytesUTF8 = (str) => {
      var len = 0;
      for (var i = 0; i < str.length; ++i) {
        var u = str.codePointAt(i);
        if (u <= 127) len++;
        else if (u <= 2047) len += 2;
        else if (u <= 65535) len += 3;
        else {
          len += 4;
          i++;
        }
      }
      return len;
    };
    var stringToUTF8Array = (str, heap, outIdx, maxBytesToWrite) => {
      outIdx >>>= 0;
      if (!(maxBytesToWrite > 0)) return 0;
      var startIdx = outIdx;
      var endIdx = outIdx + maxBytesToWrite - 1;
      for (var i = 0; i < str.length; ++i) {
        var u = str.codePointAt(i);
        if (u <= 127) {
          if (outIdx >= endIdx) break;
          heap[outIdx++ >>> 0] = u;
        } else if (u <= 2047) {
          if (outIdx + 1 >= endIdx) break;
          heap[outIdx++ >>> 0] = 192 | u >> 6;
          heap[outIdx++ >>> 0] = 128 | u & 63;
        } else if (u <= 65535) {
          if (outIdx + 2 >= endIdx) break;
          heap[outIdx++ >>> 0] = 224 | u >> 12;
          heap[outIdx++ >>> 0] = 128 | u >> 6 & 63;
          heap[outIdx++ >>> 0] = 128 | u & 63;
        } else {
          if (outIdx + 3 >= endIdx) break;
          heap[outIdx++ >>> 0] = 240 | u >> 18;
          heap[outIdx++ >>> 0] = 128 | u >> 12 & 63;
          heap[outIdx++ >>> 0] = 128 | u >> 6 & 63;
          heap[outIdx++ >>> 0] = 128 | u & 63;
          i++;
        }
      }
      heap[outIdx >>> 0] = 0;
      return outIdx - startIdx;
    };
    var stringToUTF8 = (str, outPtr, maxBytesToWrite) => stringToUTF8Array(str, HEAPU8, outPtr, maxBytesToWrite);
    var UTF16Decoder = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0;
    var UTF16ToString = (ptr, maxBytesToRead, ignoreNul) => {
      var idx = ptr >>> 1;
      var endIdx = findStringEnd(HEAPU16, idx, maxBytesToRead / 2, ignoreNul);
      if (endIdx - idx > 16 && UTF16Decoder) return UTF16Decoder.decode(HEAPU16.subarray(idx >>> 0, endIdx >>> 0));
      var str = "";
      for (var i = idx; i < endIdx; ++i) {
        var codeUnit = HEAPU16[i >>> 0];
        str += String.fromCharCode(codeUnit);
      }
      return str;
    };
    var UTF32ToString = (ptr, maxBytesToRead, ignoreNul) => {
      var str = "";
      var startIdx = ptr >>> 2;
      for (var i = 0; !(i >= maxBytesToRead / 4); i++) {
        var utf32 = HEAPU32[startIdx + i >>> 0];
        if (!utf32 && !ignoreNul) break;
        str += String.fromCodePoint(utf32);
      }
      return str;
    };
    var lengthBytesUTF16 = (str) => str.length * 2;
    var lengthBytesUTF32 = (str) => {
      var len = 0;
      for (var i = 0; i < str.length; ++i) {
        var codePoint = str.codePointAt(i);
        if (codePoint > 65535) i++;
        len += 4;
      }
      return len;
    };
    var stringToUTF16 = (str, outPtr, maxBytesToWrite = 2147483647) => {
      if (maxBytesToWrite < 2) return 0;
      maxBytesToWrite -= 2;
      var startPtr = outPtr;
      var numCharsToWrite = maxBytesToWrite < str.length * 2 ? maxBytesToWrite / 2 : str.length;
      for (var i = 0; i < numCharsToWrite; ++i) {
        var codeUnit = str.charCodeAt(i);
        HEAP16[outPtr >>> 1 >>> 0] = codeUnit;
        outPtr += 2;
      }
      HEAP16[outPtr >>> 1 >>> 0] = 0;
      return outPtr - startPtr;
    };
    var stringToUTF32 = (str, outPtr, maxBytesToWrite = 2147483647) => {
      outPtr >>>= 0;
      if (maxBytesToWrite < 4) return 0;
      var startPtr = outPtr;
      var endPtr = startPtr + maxBytesToWrite - 4;
      for (var i = 0; i < str.length; ++i) {
        var codePoint = str.codePointAt(i);
        if (codePoint > 65535) i++;
        HEAP32[outPtr >>> 2 >>> 0] = codePoint;
        outPtr += 4;
        if (outPtr + 4 > endPtr) break;
      }
      HEAP32[outPtr >>> 2 >>> 0] = 0;
      return outPtr - startPtr;
    };
    var emval_methodCallers = [];
    var emval_addMethodCaller = (caller) => {
      var id = emval_methodCallers.length;
      emval_methodCallers.push(caller);
      return id;
    };
    var emval_returnValue = (toReturnWire, destructorsRef, handle) => {
      var destructors = [];
      var result = toReturnWire(destructors, handle);
      if (destructors.length) HEAPU32[destructorsRef >>> 2 >>> 0] = Emval.toHandle(destructors);
      return result;
    };
    var emval_symbols = {};
    var getStringOrSymbol = (address) => {
      var symbol = emval_symbols[address];
      if (symbol === void 0) return AsciiToString(address);
      return symbol;
    };
    var emval_invokerFunctions = { "0t0": (toReturnWire) => (handle, methodName, destructorsRef) => emval_returnValue(toReturnWire, destructorsRef, Emval.toValue(handle)()), "1f1": (argFromPtr0) => (handle, methodName, destructorsRef, args) => {
      Emval.toValue(handle)[getStringOrSymbol(methodName)](argFromPtr0(args));
    }, "2t1": (toReturnWire, argFromPtr0) => (handle, methodName, destructorsRef, args) => emval_returnValue(toReturnWire, destructorsRef, new (Emval.toValue(handle))(argFromPtr0(args))), "3t1": (toReturnWire, argFromPtr0) => (handle, methodName, destructorsRef, args) => emval_returnValue(toReturnWire, destructorsRef, argFromPtr0(args)) };
    var requireRegisteredType = (typeID, humanName) => {
      var impl = registeredTypes[typeID];
      if (void 0 === impl) throwBindingError(`${humanName} has unknown type ${getTypeName(typeID)}`);
      return impl;
    };
    var emval_lookupTypes = (argCount, argTypes) => {
      var a = new Array(argCount);
      for (var i = 0; i < argCount; ++i) a[i] = requireRegisteredType(HEAPU32[argTypes + i * 4 >>> 2 >>> 0], `parameter ${i}`);
      return a;
    };
    var readEmAsmArgsArray = [];
    var readEmAsmArgs = (sigPtr, buf) => {
      readEmAsmArgsArray.length = 0;
      var ch;
      while (ch = HEAPU8[sigPtr++ >>> 0]) {
        var wide = ch != 105;
        wide &= ch != 112;
        buf += wide && buf % 8 ? 4 : 0;
        readEmAsmArgsArray.push(ch == 112 ? HEAPU32[buf >>> 2 >>> 0] : ch == 106 ? HEAP64[buf >>> 3 >>> 0] : ch == 105 ? HEAP32[buf >>> 2 >>> 0] : HEAPF64[buf >>> 3 >>> 0]);
        buf += wide ? 8 : 4;
      }
      return readEmAsmArgsArray;
    };
    var runEmAsmFunction = (code, sigPtr, argbuf) => {
      var args = readEmAsmArgs(sigPtr, argbuf);
      return ASM_CONSTS[code](...args);
    };
    var alignMemory = (size, alignment) => Math.ceil(size / alignment) * alignment;
    var getHeapMax = () => 4294901760;
    var growMemory = (size) => {
      var oldHeapSize = wasmMemory.buffer.byteLength;
      var pages = (size - oldHeapSize + 65535) / 65536 | 0;
      try {
        wasmMemory.grow(pages);
        updateMemoryViews();
        return 1;
      } catch (e) {
      }
    };
    (() => {
      let proto = ClassHandle.prototype;
      Object.assign(proto, { isAliasOf(other) {
        if (!(this instanceof ClassHandle)) return false;
        if (!(other instanceof ClassHandle)) return false;
        var leftClass = this.$$.ptrType.registeredClass;
        var left = this.$$.ptr;
        other.$$ = other.$$;
        var rightClass = other.$$.ptrType.registeredClass;
        var right = other.$$.ptr;
        while (leftClass.baseClass) {
          left = leftClass.upcast(left);
          leftClass = leftClass.baseClass;
        }
        while (rightClass.baseClass) {
          right = rightClass.upcast(right);
          rightClass = rightClass.baseClass;
        }
        return leftClass === rightClass && left === right;
      }, clone() {
        if (!this.$$.ptr) throwInstanceAlreadyDeleted(this);
        if (this.$$.preservePointerOnDelete) {
          this.$$.count.value += 1;
          return this;
        } else {
          var clone = attachFinalizer(Object.create(Object.getPrototypeOf(this), { $$: { value: shallowCopyInternalPointer(this.$$) } }));
          clone.$$.count.value += 1;
          clone.$$.deleteScheduled = false;
          return clone;
        }
      }, delete() {
        if (!this.$$.ptr) throwInstanceAlreadyDeleted(this);
        if (this.$$.deleteScheduled && !this.$$.preservePointerOnDelete) throwBindingError("Object already scheduled for deletion");
        detachFinalizer(this);
        releaseClassHandle(this.$$);
        if (!this.$$.preservePointerOnDelete) {
          this.$$.smartPtr = void 0;
          this.$$.ptr = void 0;
        }
      }, isDeleted() {
        return !this.$$.ptr;
      }, deleteLater() {
        if (!this.$$.ptr) throwInstanceAlreadyDeleted(this);
        if (this.$$.deleteScheduled && !this.$$.preservePointerOnDelete) throwBindingError("Object already scheduled for deletion");
        deletionQueue.push(this);
        if (deletionQueue.length === 1 && void 0) (void 0)(flushPendingDeletes);
        this.$$.deleteScheduled = true;
        return this;
      } });
      const symbolDispose = Symbol.dispose;
      if (symbolDispose) proto[symbolDispose] = proto["delete"];
    })();
    (() => {
      Object.assign(RegisteredPointer.prototype, { getPointee(ptr) {
        if (this.rawGetPointee) ptr = this.rawGetPointee(ptr);
        return ptr;
      }, destructor(ptr) {
        this.rawDestructor?.(ptr);
      }, readValueFromPointer: readPointer, fromWireType: RegisteredPointer_fromWireType });
    })();
    if (Module["noExitRuntime"]) Module["noExitRuntime"];
    if (Module["print"]) Module["print"];
    if (Module["printErr"]) err = Module["printErr"];
    if (Module["arguments"]) Module["arguments"];
    if (Module["thisProgram"]) Module["thisProgram"];
    var preInit = Module["preInit"];
    if (preInit) {
      if (typeof preInit === "function") Module["preInit"] = preInit = [preInit];
      while (preInit.length > 0) preInit.shift()();
    }
    var ASM_CONSTS = { 29524: ($0, $1) => {
      var erro = new Error(UTF8ToString($0));
      erro.name = UTF8ToString($1);
      throw erro;
    } };
    var _free, _malloc, ___getTypeName, _setThrew, __emscripten_tempret_set, __emscripten_stack_restore, _emscripten_stack_get_current, ___cxa_decrement_exception_refcount, ___cxa_increment_exception_refcount, ___cxa_can_catch, ___cxa_get_exception_ptr, wasmMemory, wasmTable;
    function assignWasmExports(wasmExports2) {
      _free = wasmExports2["free"];
      _malloc = wasmExports2["malloc"];
      ___getTypeName = wasmExports2["__getTypeName"];
      _setThrew = wasmExports2["setThrew"];
      __emscripten_tempret_set = wasmExports2["_emscripten_tempret_set"];
      __emscripten_stack_restore = wasmExports2["_emscripten_stack_restore"];
      wasmExports2["_emscripten_stack_alloc"];
      _emscripten_stack_get_current = wasmExports2["emscripten_stack_get_current"];
      ___cxa_decrement_exception_refcount = wasmExports2["__cxa_decrement_exception_refcount"];
      ___cxa_increment_exception_refcount = wasmExports2["__cxa_increment_exception_refcount"];
      ___cxa_can_catch = wasmExports2["__cxa_can_catch"];
      ___cxa_get_exception_ptr = wasmExports2["__cxa_get_exception_ptr"];
      wasmMemory = wasmExports2["memory"];
      wasmTable = wasmExports2["__indirect_function_table"];
    }
    var wasmImports = { __cxa_begin_catch: function(ptr) {
      ptr >>>= 0;
      var info = new ExceptionInfo(ptr);
      if (!info.get_caught()) {
        info.set_caught(true);
        uncaughtExceptionCount--;
      }
      info.set_rethrown(false);
      exceptionCaught.push(info);
      return ___cxa_get_exception_ptr(ptr);
    }, __cxa_end_catch: () => {
      _setThrew(0, 0);
      var info = exceptionCaught.pop();
      ___cxa_decrement_exception_refcount(info.excPtr);
      exceptionLast = null;
    }, __cxa_find_matching_catch_2: function() {
      return findMatchingCatch([]);
    }, __cxa_find_matching_catch_3: function(arg0) {
      arg0 >>>= 0;
      return findMatchingCatch([arg0]);
    }, __cxa_find_matching_catch_4: function(arg0, arg1) {
      arg0 >>>= 0;
      arg1 >>>= 0;
      return findMatchingCatch([arg0, arg1]);
    }, __cxa_find_matching_catch_6: function(arg0, arg1, arg2, arg3) {
      arg0 >>>= 0;
      arg1 >>>= 0;
      arg2 >>>= 0;
      arg3 >>>= 0;
      return findMatchingCatch([arg0, arg1, arg2, arg3]);
    }, __cxa_throw: function(ptr, type, destructor) {
      ptr >>>= 0;
      type >>>= 0;
      destructor >>>= 0;
      var info = new ExceptionInfo(ptr);
      info.init(type, destructor);
      ___cxa_increment_exception_refcount(ptr);
      ptr = exceptionLast = new CppException(ptr);
      uncaughtExceptionCount++;
      __Unwind_RaiseException(ptr);
    }, __resumeException: function(ptr) {
      ptr >>>= 0;
      ptr = exceptionLast ??= new CppException(ptr);
      __Unwind_Resume(ptr);
    }, _abort_js: () => abort(""), _embind_register_bigint: function(typeID, name, size, minRange, maxRange) {
      typeID >>>= 0;
      name >>>= 0;
      size >>>= 0;
      name = AsciiToString(name);
      const isUnsignedType = minRange === 0n;
      let fromWireType = (value) => value;
      if (isUnsignedType) {
        const bitSize = size * 8;
        fromWireType = (value) => BigInt.asUintN(bitSize, value);
        maxRange = fromWireType(maxRange);
      }
      registerType(typeID, { name, fromWireType, toWireType: (destructors, value) => {
        if (typeof value === "number") value = BigInt(value);
        return value;
      }, readValueFromPointer: integerReadValueFromPointer(name, size, !isUnsignedType) });
    }, _embind_register_bool: function(typeID, name, trueValue, falseValue) {
      typeID >>>= 0;
      name >>>= 0;
      name = AsciiToString(name);
      registerType(typeID, { name, fromWireType: function(wt) {
        return !!wt;
      }, toWireType: function(destructors, o) {
        return o ? trueValue : falseValue;
      }, readValueFromPointer: function(pointer) {
        return this.fromWireType(HEAPU8[pointer >>> 0]);
      } });
    }, _embind_register_class: function(typeID, pointerTypeID, constPointerTypeID, baseClassTypeID, getActualTypeSignature, getActualType, upcastSignature, upcast, downcastSignature, downcast, name, destructorSignature, rawDestructor) {
      typeID >>>= 0;
      pointerTypeID >>>= 0;
      constPointerTypeID >>>= 0;
      baseClassTypeID >>>= 0;
      getActualTypeSignature >>>= 0;
      getActualType >>>= 0;
      upcastSignature >>>= 0;
      upcast >>>= 0;
      downcastSignature >>>= 0;
      downcast >>>= 0;
      name >>>= 0;
      destructorSignature >>>= 0;
      rawDestructor >>>= 0;
      name = AsciiToString(name);
      getActualType = embind__requireFunction(getActualTypeSignature, getActualType);
      upcast &&= embind__requireFunction(upcastSignature, upcast);
      downcast &&= embind__requireFunction(downcastSignature, downcast);
      rawDestructor = embind__requireFunction(destructorSignature, rawDestructor);
      var legalFunctionName = makeLegalFunctionName(name);
      exposePublicSymbol(legalFunctionName, function() {
        throwUnboundTypeError(`Cannot construct ${name} due to unbound types`, [baseClassTypeID]);
      });
      whenDependentTypesAreResolved([typeID, pointerTypeID, constPointerTypeID], baseClassTypeID ? [baseClassTypeID] : [], (base) => {
        base = base[0];
        var baseClass;
        var basePrototype;
        if (baseClassTypeID) {
          baseClass = base.registeredClass;
          basePrototype = baseClass.instancePrototype;
        } else basePrototype = ClassHandle.prototype;
        var constructor = createNamedFunction(name, function(...args) {
          if (Object.getPrototypeOf(this) !== instancePrototype) throw new BindingError(`Use 'new' to construct ${name}`);
          if (void 0 === registeredClass.constructor_body) throw new BindingError(`${name} has no accessible constructor`);
          var body = registeredClass.constructor_body[args.length];
          if (void 0 === body) throw new BindingError(`Tried to invoke ctor of ${name} with invalid number of parameters (${args.length}) - expected (${Object.keys(registeredClass.constructor_body).toString()}) parameters instead!`);
          return body.apply(this, args);
        });
        var instancePrototype = Object.create(basePrototype, { constructor: { value: constructor } });
        constructor.prototype = instancePrototype;
        var registeredClass = new RegisteredClass(name, constructor, instancePrototype, rawDestructor, baseClass, getActualType, upcast, downcast);
        if (registeredClass.baseClass) {
          registeredClass.baseClass.__derivedClasses ??= [];
          registeredClass.baseClass.__derivedClasses.push(registeredClass);
        }
        var referenceConverter = new RegisteredPointer(name, registeredClass, true, false, false);
        var pointerConverter = new RegisteredPointer(name + "*", registeredClass, false, false, false);
        var constPointerConverter = new RegisteredPointer(name + " const*", registeredClass, false, true, false);
        registeredPointers[typeID] = { pointerType: pointerConverter, constPointerType: constPointerConverter };
        replacePublicSymbol(legalFunctionName, constructor);
        return [referenceConverter, pointerConverter, constPointerConverter];
      });
    }, _embind_register_class_constructor: function(classTypeID, argCount, rawArgTypesAddr, invokerSignature, invoker, rawConstructor) {
      classTypeID >>>= 0;
      rawArgTypesAddr >>>= 0;
      invokerSignature >>>= 0;
      invoker >>>= 0;
      rawConstructor >>>= 0;
      var argTypeIDs = heap32VectorToArray(argCount, rawArgTypesAddr);
      invoker = embind__requireFunction(invokerSignature, invoker);
      whenDependentTypesAreResolved([], [classTypeID], (classType) => {
        classType = classType[0];
        var humanName = `constructor ${classType.name}`;
        if (void 0 === classType.registeredClass.constructor_body) classType.registeredClass.constructor_body = [];
        if (void 0 !== classType.registeredClass.constructor_body[argCount - 1]) throw new BindingError(`Cannot register multiple constructors with identical number of parameters (${argCount - 1}) for class '${classType.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
        classType.registeredClass.constructor_body[argCount - 1] = () => {
          throwUnboundTypeError(`Cannot construct ${classType.name} due to unbound types`, argTypeIDs);
        };
        whenDependentTypesAreResolved([], argTypeIDs, (argTypes) => {
          argTypes.splice(1, 0, null);
          classType.registeredClass.constructor_body[argCount - 1] = craftInvokerFunction(humanName, argTypes, null, invoker, rawConstructor);
          return [];
        });
        return [];
      });
    }, _embind_register_class_function: function(classTypeID, methodName, argCount, rawArgTypesAddr, invokerSignature, rawInvoker, context, isPureVirtual, isAsync) {
      classTypeID >>>= 0;
      methodName >>>= 0;
      rawArgTypesAddr >>>= 0;
      invokerSignature >>>= 0;
      rawInvoker >>>= 0;
      context >>>= 0;
      var argTypeIDs = heap32VectorToArray(argCount, rawArgTypesAddr);
      methodName = AsciiToString(methodName);
      methodName = getFunctionName(methodName);
      rawInvoker = embind__requireFunction(invokerSignature, rawInvoker);
      whenDependentTypesAreResolved([], [classTypeID], (classType) => {
        classType = classType[0];
        var humanName = `${classType.name}.${methodName}`;
        if (methodName.startsWith("@@")) methodName = Symbol[methodName.substring(2)];
        if (isPureVirtual) classType.registeredClass.pureVirtualFunctions.push(methodName);
        function unboundTypesHandler() {
          throwUnboundTypeError(`Cannot call ${humanName} due to unbound types`, argTypeIDs);
        }
        var proto = classType.registeredClass.instancePrototype;
        var method = proto[methodName];
        if (void 0 === method || void 0 === method.overloadTable && method.className !== classType.name && method.argCount === argCount - 2) {
          unboundTypesHandler.argCount = argCount - 2;
          unboundTypesHandler.className = classType.name;
          proto[methodName] = unboundTypesHandler;
        } else {
          ensureOverloadTable(proto, methodName, humanName);
          proto[methodName].overloadTable[argCount - 2] = unboundTypesHandler;
        }
        whenDependentTypesAreResolved([], argTypeIDs, (argTypes) => {
          var memberFunction = craftInvokerFunction(humanName, argTypes, classType, rawInvoker, context, isAsync);
          if (void 0 === proto[methodName].overloadTable) {
            memberFunction.argCount = argCount - 2;
            proto[methodName] = memberFunction;
          } else proto[methodName].overloadTable[argCount - 2] = memberFunction;
          return [];
        });
        return [];
      });
    }, _embind_register_emval: function(typeID) {
      typeID >>>= 0;
      return registerType(typeID, EmValType);
    }, _embind_register_float: function(typeID, name, size) {
      typeID >>>= 0;
      name >>>= 0;
      size >>>= 0;
      name = AsciiToString(name);
      registerType(typeID, { name, fromWireType: (value) => value, toWireType: (destructors, value) => value, readValueFromPointer: floatReadValueFromPointer(name, size) });
    }, _embind_register_function: function(name, argCount, rawArgTypesAddr, signature, rawInvoker, fn, isAsync) {
      name >>>= 0;
      rawArgTypesAddr >>>= 0;
      signature >>>= 0;
      rawInvoker >>>= 0;
      fn >>>= 0;
      var argTypeIDs = heap32VectorToArray(argCount, rawArgTypesAddr);
      name = AsciiToString(name);
      name = getFunctionName(name);
      rawInvoker = embind__requireFunction(signature, rawInvoker);
      exposePublicSymbol(name, function() {
        throwUnboundTypeError(`Cannot call ${name} due to unbound types`, argTypeIDs);
      }, argCount - 1);
      whenDependentTypesAreResolved([], argTypeIDs, (argTypes) => {
        var invokerArgsArray = [argTypes[0], null].concat(argTypes.slice(1));
        replacePublicSymbol(name, craftInvokerFunction(name, invokerArgsArray, null, rawInvoker, fn, isAsync), argCount - 1);
        return [];
      });
    }, _embind_register_integer: function(typeID, name, size, minRange, maxRange) {
      typeID >>>= 0;
      name >>>= 0;
      size >>>= 0;
      name = AsciiToString(name);
      const isUnsignedType = minRange === 0;
      let fromWireType = (value) => value;
      if (isUnsignedType) {
        var bitshift = 32 - 8 * size;
        fromWireType = (value) => value << bitshift >>> bitshift;
        maxRange = fromWireType(maxRange);
      }
      registerType(typeID, { name, fromWireType, toWireType: (destructors, value) => value, readValueFromPointer: integerReadValueFromPointer(name, size, minRange !== 0) });
    }, _embind_register_memory_view: function(typeID, dataTypeIndex, name) {
      typeID >>>= 0;
      name >>>= 0;
      var typeMapping = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array, Uint8ClampedArray, BigInt64Array, BigUint64Array];
      var TA = typeMapping[dataTypeIndex];
      function decodeMemoryView(handle) {
        var size = HEAPU32[handle >>> 2 >>> 0];
        var data = HEAPU32[handle + 4 >>> 2 >>> 0];
        return new TA(HEAP8.buffer, data, size);
      }
      name = AsciiToString(name);
      registerType(typeID, { name, fromWireType: decodeMemoryView, readValueFromPointer: decodeMemoryView }, { ignoreDuplicateRegistrations: true });
    }, _embind_register_std_string: function(typeID, name) {
      typeID >>>= 0;
      name >>>= 0;
      name = AsciiToString(name);
      registerType(typeID, { name, fromWireType(value) {
        var length = HEAPU32[value >>> 2 >>> 0];
        var payload = value + 4;
        var str;
        if (true) str = UTF8ToString(payload, length, true);
        else {
          str = "";
          for (var i = 0; i < length; ++i) str += String.fromCharCode(HEAPU8[payload + i >>> 0]);
        }
        _free(value);
        return str;
      }, toWireType(destructors, value) {
        if (value instanceof ArrayBuffer) value = new Uint8Array(value);
        var length;
        var valueIsOfTypeString = typeof value === "string";
        if (!(valueIsOfTypeString || ArrayBuffer.isView(value) && value.BYTES_PER_ELEMENT == 1)) throwBindingError("Cannot pass non-string to std::string");
        if (true, valueIsOfTypeString) length = lengthBytesUTF8(value);
        else length = value.length;
        var base = _malloc(4 + length + 1);
        var ptr = base + 4;
        HEAPU32[base >>> 2 >>> 0] = length;
        if (valueIsOfTypeString) if (true) stringToUTF8(value, ptr, length + 1);
        else for (var i = 0; i < length; ++i) {
          var charCode = value.charCodeAt(i);
          if (charCode > 255) {
            _free(base);
            throwBindingError("String has UTF-16 code units that do not fit in 8 bits");
          }
          HEAPU8[ptr + i >>> 0] = charCode;
        }
        else HEAPU8.set(value, ptr >>> 0);
        return base;
      }, readValueFromPointer: readPointer });
    }, _embind_register_std_wstring: function(typeID, charSize, name) {
      typeID >>>= 0;
      charSize >>>= 0;
      name >>>= 0;
      name = AsciiToString(name);
      var decodeString, encodeString, lengthBytesUTF;
      if (charSize === 2) {
        decodeString = UTF16ToString;
        encodeString = stringToUTF16;
        lengthBytesUTF = lengthBytesUTF16;
      } else {
        decodeString = UTF32ToString;
        encodeString = stringToUTF32;
        lengthBytesUTF = lengthBytesUTF32;
      }
      registerType(typeID, { name, fromWireType: (value) => {
        var length = HEAPU32[value >>> 2 >>> 0];
        var str = decodeString(value + 4, length * charSize, true);
        _free(value);
        return str;
      }, toWireType: (destructors, value) => {
        if (!(typeof value === "string")) throwBindingError(`Cannot pass non-string to C++ string type ${name}`);
        var length = lengthBytesUTF(value);
        var ptr = _malloc(4 + length + charSize);
        HEAPU32[ptr >>> 2 >>> 0] = length / charSize;
        encodeString(value, ptr + 4, length + charSize);
        return ptr;
      }, readValueFromPointer: readPointer });
    }, _embind_register_void: function(typeID, name) {
      typeID >>>= 0;
      name >>>= 0;
      name = AsciiToString(name);
      registerType(typeID, { isVoid: true, name, fromWireType: () => {
      }, toWireType: () => {
      } });
    }, _emval_array_to_memory_view: function(dst, src) {
      dst >>>= 0;
      src >>>= 0;
      dst = Emval.toValue(dst);
      src = Emval.toValue(src);
      dst.set(src);
    }, _emval_create_invoker: function(argCount, argTypesPtr, kind) {
      argTypesPtr >>>= 0;
      var [retType, ...argTypes] = emval_lookupTypes(argCount, argTypesPtr);
      var argFromPtr = argTypes.map((type) => type.readValueFromPointer.bind(type));
      argCount--;
      var signature = `${kind}${retType.isVoid ? "f" : "t"}${argCount}`;
      var invokerFactory = emval_invokerFunctions[signature];
      var closureArgs = retType.isVoid ? argFromPtr : [retType.toWireType.bind(retType), ...argFromPtr];
      var invokerFunction = invokerFactory(...closureArgs);
      var functionName = `methodCaller<(${argTypes.map((t) => t.name)}) => ${retType.name}>`;
      return emval_addMethodCaller(createNamedFunction(functionName, invokerFunction));
    }, _emval_decref: __emval_decref, _emval_get_global: function(name) {
      name >>>= 0;
      if (!name) return Emval.toHandle(globalThis);
      name = getStringOrSymbol(name);
      return Emval.toHandle(globalThis[name]);
    }, _emval_get_property: function(handle, key) {
      handle >>>= 0;
      key >>>= 0;
      handle = Emval.toValue(handle);
      key = Emval.toValue(key);
      return Emval.toHandle(handle[key]);
    }, _emval_incref: function(handle) {
      handle >>>= 0;
      if (handle > 9) emval_handles[handle + 1] += 1;
    }, _emval_invoke: function(caller, handle, methodName, destructorsRef, args) {
      caller >>>= 0;
      handle >>>= 0;
      methodName >>>= 0;
      destructorsRef >>>= 0;
      args >>>= 0;
      return emval_methodCallers[caller](handle, methodName, destructorsRef, args);
    }, _emval_is_string: function(handle) {
      handle >>>= 0;
      handle = Emval.toValue(handle);
      return typeof handle === "string";
    }, _emval_new_array: function() {
      return Emval.toHandle([]);
    }, _emval_new_cstring: function(v) {
      v >>>= 0;
      return Emval.toHandle(getStringOrSymbol(v));
    }, _emval_new_object: function() {
      return Emval.toHandle({});
    }, _emval_run_destructors: function(handle) {
      handle >>>= 0;
      var destructors = Emval.toValue(handle);
      runDestructors(destructors);
      __emval_decref(handle);
    }, _emval_set_property: function(handle, key, value) {
      handle >>>= 0;
      key >>>= 0;
      value >>>= 0;
      handle = Emval.toValue(handle);
      key = Emval.toValue(key);
      value = Emval.toValue(value);
      handle[key] = value;
    }, emscripten_asm_const_int: function(code, sigPtr, argbuf) {
      code >>>= 0;
      sigPtr >>>= 0;
      argbuf >>>= 0;
      return runEmAsmFunction(code, sigPtr, argbuf);
    }, emscripten_resize_heap: function(requestedSize) {
      requestedSize >>>= 0;
      var oldSize = HEAPU8.length;
      var maxHeapSize = getHeapMax();
      if (requestedSize > maxHeapSize) return false;
      for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
        var overGrownHeapSize = oldSize * (1 + 0.2 / cutDown);
        overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296);
        var newSize = Math.min(maxHeapSize, alignMemory(Math.max(requestedSize, overGrownHeapSize), 65536));
        var replacement = growMemory(newSize);
        if (replacement) return true;
      }
      return false;
    }, invoke_dd: function(index, a1) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_di: function(index, a1) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_did: function(index, a1, a2) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_dii: function(index, a1, a2) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_diii: function(index, a1, a2, a3) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2, a3);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_diiid: function(index, a1, a2, a3, a4) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2, a3, a4);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_diiii: function(index, a1, a2, a3, a4) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2, a3, a4);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_diiiii: function(index, a1, a2, a3, a4, a5) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2, a3, a4, a5);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_i: function(index) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)();
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_ii: function(index, a1) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_iid: function(index, a1, a2) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_iidi: function(index, a1, a2, a3) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2, a3);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_iii: function(index, a1, a2) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_iiii: function(index, a1, a2, a3) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2, a3);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_iiiid: function(index, a1, a2, a3, a4) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2, a3, a4);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_iiiii: function(index, a1, a2, a3, a4) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2, a3, a4);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_iiiiii: function(index, a1, a2, a3, a4, a5) {
      var sp = stackSave();
      try {
        return getWasmTableEntry(index)(a1, a2, a3, a4, a5);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_v: function(index) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)();
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_vi: function(index, a1) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_vidi: function(index, a1, a2, a3) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_vidiiii: function(index, a1, a2, a3, a4, a5, a6) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_vii: function(index, a1, a2) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viid: function(index, a1, a2, a3) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viidd: function(index, a1, a2, a3, a4) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viidddd: function(index, a1, a2, a3, a4, a5, a6) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viidii: function(index, a1, a2, a3, a4, a5) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viii: function(index, a1, a2, a3) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viiid: function(index, a1, a2, a3, a4) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viiidi: function(index, a1, a2, a3, a4, a5) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viiidii: function(index, a1, a2, a3, a4, a5, a6) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viiidiid: function(index, a1, a2, a3, a4, a5, a6, a7) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viiidiiii: function(index, a1, a2, a3, a4, a5, a6, a7, a8) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viiii: function(index, a1, a2, a3, a4) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viiiid: function(index, a1, a2, a3, a4, a5) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viiiidi: function(index, a1, a2, a3, a4, a5, a6) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viiiidii: function(index, a1, a2, a3, a4, a5, a6, a7) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viiiii: function(index, a1, a2, a3, a4, a5) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viiiiid: function(index, a1, a2, a3, a4, a5, a6) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viiiiidi: function(index, a1, a2, a3, a4, a5, a6, a7) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viiiiii: function(index, a1, a2, a3, a4, a5, a6) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viiiiiid: function(index, a1, a2, a3, a4, a5, a6, a7) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, invoke_viiiiiidd: function(index, a1, a2, a3, a4, a5, a6, a7, a8) {
      var sp = stackSave();
      try {
        getWasmTableEntry(index)(a1, a2, a3, a4, a5, a6, a7, a8);
      } catch (e) {
        stackRestore(sp);
        if (!(e instanceof EmscriptenEH)) throw e;
        _setThrew(1, 0);
      }
    }, llvm_eh_typeid_for: function(type) {
      type >>>= 0;
      return type;
    } };
    function applySignatureConversions(wasmExports2) {
      var makeWrapper_pp = (f) => (a0) => f(a0) >>> 0;
      var origExports = wasmExports2;
      wasmExports2 = {};
      wasmExports2["malloc"] = makeWrapper_pp(origExports["malloc"]);
      wasmExports2["__getTypeName"] = makeWrapper_pp(origExports["__getTypeName"]);
      wasmExports2["_emscripten_stack_alloc"] = makeWrapper_pp(origExports["_emscripten_stack_alloc"]);
      wasmExports2["emscripten_stack_get_current"] = /* @__PURE__ */ ((f) => () => f() >>> 0)(origExports["emscripten_stack_get_current"]);
      wasmExports2["__cxa_get_exception_ptr"] = makeWrapper_pp(origExports["__cxa_get_exception_ptr"]);
      Object.setPrototypeOf(wasmExports2, origExports);
      return wasmExports2;
    }
    var wasmExports;
    wasmExports = await (async function() {
      function receiveInstance(instance) {
        wasmExports = instance.exports;
        wasmExports = applySignatureConversions(wasmExports);
        assignWasmExports(wasmExports);
        updateMemoryViews();
        return wasmExports;
      }
      var info = getWasmImports();
      var instantiateWasm = Module["instantiateWasm"];
      if (instantiateWasm) return new Promise((resolve) => {
        instantiateWasm(info, (inst) => resolve(receiveInstance(inst)));
      });
      wasmBinaryFile ??= findWasmBinary();
      var result = await instantiateAsync(0, wasmBinaryFile, info);
      var exports = (function(result2) {
        return receiveInstance(result2["instance"]);
      })(result);
      return exports;
    })();
    await (async function() {
      preRun();
      var setStatus = Module["setStatus"];
      if (setStatus) {
        setStatus("Running...");
        await new Promise((resolve) => setTimeout(resolve, 1));
        setTimeout(setStatus, 1, "");
      }
      if (ABORT) return;
      initRuntime();
      Module["onRuntimeInitialized"]?.();
      postRun();
    })();
    ;
    return Module;
  }
  var phaseslip_default;
  var init_phaseslip = __esm({
    "vendor/phaseslip-motor/phaseslip.mjs"() {
      "use strict";
      phaseslip_default = criarMotor;
    }
  });

  // core/fft.ts
  function potencia_de_dois(n) {
    let tamanho = 1;
    while (tamanho < n) {
      tamanho *= 2;
    }
    return tamanho;
  }
  function _exige_potencia(n, nome) {
    if (n < 1 || (n & n - 1) !== 0) {
      throw new Error(`${nome}: o tamanho precisa ser potencia de dois, veio ${n}`);
    }
  }
  var _planos = /* @__PURE__ */ new Map();
  function _tabela(n) {
    const bins = Math.floor(n / 2) + 1;
    const re = new Float64Array(bins);
    const im = new Float64Array(bins);
    for (let k = 0; k < bins; k++) {
      const ang = 2 * Math.PI * k / n;
      re[k] = Math.cos(ang);
      im[k] = Math.sin(ang);
    }
    return { re, im };
  }
  function _pares_de_reversao(n) {
    const pares = [];
    for (let i = 1, j = 0; i < n; i++) {
      let bit = n >> 1;
      while (j & bit) {
        j ^= bit;
        bit >>= 1;
      }
      j ^= bit;
      if (i < j) pares.push(i, j);
    }
    return Int32Array.from(pares);
  }
  function _plano(n) {
    const guardado = _planos.get(n);
    if (guardado !== void 0) return guardado;
    const plano = {
      tabela: _tabela(n),
      pares: _pares_de_reversao(n),
      re: new Float64Array(n),
      im: new Float64Array(n)
    };
    _planos.set(n, plano);
    return plano;
  }
  function _reversao(re, im, pares) {
    for (let idx = 0; idx < pares.length; idx += 2) {
      const i = pares[idx];
      const j = pares[idx + 1];
      const troca_re = re[i];
      re[i] = re[j];
      re[j] = troca_re;
      const troca_im = im[i];
      im[i] = im[j];
      im[j] = troca_im;
    }
  }
  function _etapa_dos_pares(re, im) {
    for (let a = 0; a < re.length; a += 2) {
      const ur = re[a];
      const ui = im[a];
      const vr = re[a + 1];
      const vi = im[a + 1];
      re[a] = ur + vr;
      im[a] = ui + vi;
      re[a + 1] = ur - vr;
      im[a + 1] = ui - vi;
    }
  }
  function _nucleo(re, im, tabela, inverso, ate = re.length) {
    const n = re.length;
    const cos = tabela.re;
    const sen = tabela.im;
    const sinal = inverso ? 1 : -1;
    let metade = 1;
    if ((31 - Math.clz32(ate)) % 2 === 1) {
      _etapa_dos_pares(re, im);
      metade = 2;
    }
    for (; metade < ate; metade *= 4) {
      const passo = n / (4 * metade);
      for (let inicio = 0; inicio < n; inicio += 4 * metade) {
        for (let r = 0; r < metade; r++) {
          const a = inicio + r;
          const b = a + metade;
          const c = b + metade;
          const d = c + metade;
          const k = r * passo;
          const w1r = cos[2 * k];
          const w1i = sinal * sen[2 * k];
          const br = re[b];
          const bi = im[b];
          const v1r = br * w1r - bi * w1i;
          const v1i = br * w1i + bi * w1r;
          const ar = re[a] + v1r;
          const ai = im[a] + v1i;
          const br1 = re[a] - v1r;
          const bi1 = im[a] - v1i;
          const dr = re[d];
          const di = im[d];
          const v2r = dr * w1r - di * w1i;
          const v2i = dr * w1i + di * w1r;
          const cr = re[c] + v2r;
          const ci = im[c] + v2i;
          const dr1 = re[c] - v2r;
          const di1 = im[c] - v2i;
          const w2r = cos[k];
          const w2i = sinal * sen[k];
          const v3r = cr * w2r - ci * w2i;
          const v3i = cr * w2i + ci * w2r;
          re[a] = ar + v3r;
          im[a] = ai + v3i;
          re[c] = ar - v3r;
          im[c] = ai - v3i;
          const w3r = cos[k + metade * passo];
          const w3i = sinal * sen[k + metade * passo];
          const v4r = dr1 * w3r - di1 * w3i;
          const v4i = dr1 * w3i + di1 * w3r;
          re[b] = br1 + v4r;
          im[b] = bi1 + v4i;
          re[d] = br1 - v4r;
          im[d] = bi1 - v4i;
        }
      }
    }
  }
  function _executar_ifft(re, im, plano) {
    const n = re.length;
    if (n <= 1) return;
    _reversao(re, im, plano.pares);
    _nucleo(re, im, plano.tabela, true);
    for (let i = 0; i < n; i++) {
      re[i] = re[i] / n;
      im[i] = im[i] / n;
    }
  }
  function rfft_em(x, n, saida_re, saida_im) {
    _exige_potencia(n, "rfft");
    const bins = Math.floor(n / 2) + 1;
    if (saida_re.length < bins || saida_im.length < bins) {
      throw new Error("rfft_em: buffers de saida menores que N/2 + 1");
    }
    const plano = _plano(n);
    const re = plano.re;
    const im = plano.im;
    const copiar = Math.min(x.length, n);
    re.set(x.subarray(0, copiar));
    if (copiar < n) re.fill(0, copiar);
    im.fill(0);
    if (n > 1) {
      _reversao(re, im, plano.pares);
      _nucleo(re, im, plano.tabela, false);
    }
    saida_re.set(re.subarray(0, bins));
    saida_im.set(im.subarray(0, bins));
  }
  function irfft_em(espectro, n, saida) {
    _exige_potencia(n, "irfft");
    if (saida.length !== n) {
      throw new Error(`irfft_em: saida deve ter tamanho ${n}, veio ${saida.length}`);
    }
    const plano = _plano(n);
    const re = saida;
    const im = plano.im;
    const bins = Math.floor(n / 2) + 1;
    for (let k = 0; k < bins; k++) {
      re[k] = espectro.re[k] ?? 0;
      im[k] = espectro.im[k] ?? 0;
    }
    for (let k = bins; k < n; k++) {
      re[k] = re[n - k];
      im[k] = -im[n - k];
    }
    _executar_ifft(re, im, plano);
    return re;
  }

  // core/correlate.ts
  var ErroDeMedicao = class extends Error {
    constructor(mensagem) {
      super(mensagem);
      this.name = new.target.name;
    }
  };
  function _hann(n) {
    const janela = new Float64Array(n);
    if (n < 3) return janela.fill(1);
    for (let i = 0; i < n; i++) janela[i] = 0.5 - 0.5 * Math.cos(2 * Math.PI * i / (n - 1));
    return janela;
  }

  // core/limiares.ts
  var T_ALINHADO = 1;
  var JANELA_LAG = 2048;
  var SOBREPOSICAO_MINIMA_AMOSTRAS = 48e3;
  var JANELA_TEMPORAL_S = 1;
  var PASSO_TEMPORAL_S = 0.5;
  var ENVELOPE_SEM_FALA = 0.3;
  var ENVELOPE_JANELAS_MINIMAS = 4;
  var BETA_TEMPORAL = 0.7;
  var BANDA_MINIMA_HZ = 150;
  var BANDA_MAXIMA_HZ = 5e3;
  var BANDA_MINIMA_ENERGIA_HZ = 40;
  var BANDA_MAXIMA_ENERGIA_HZ = 16e3;
  var BETA_ENERGIA = 0;
  var GRAVE_MINIMA_HZ = 20;
  var GRAVE_MAXIMA_HZ = 200;
  var CHEIA_MAXIMA_HZ = 2e4;
  var MARGEM_DO_GRAVE = 0.05;
  var PARTE_MINIMA_DO_GRAVE = 0.02;
  var EMPATE_DE_RECEITA = 0.01;
  var PICOS_POR_JANELA = 5;
  var SEPARACAO_DE_PICOS = 8;
  var ESTADOS_POR_JANELA = 3;
  var FUSAO_DE_ESTADOS = 2;
  var NUCLEO_PLANO = 4;
  var NUCLEO_ZERO = 12;
  var GRADE_DE_EMISSAO = 1e4;
  var PERCENTIL_DE_PESO = 75;
  var PISO_ATIVA = 1e-3;
  var PISO_ABSOLUTO = 1e-9;
  var CUSTO_DA_TROCA_S = 0.8;
  var QUADRO_DE_ENERGIA_S = 0.02;
  var PERCENTIL_DE_FALA = 95;
  var FOLGA_DE_PAUSA_DB = 20;
  var PAUSA_MINIMA_QUADROS = 3;
  var DURACAO_MINIMA_S = 0.25;
  var CONFIANCA_ALTA_SCORE = 0.35;
  var CONFIANCA_ALTA_APOIO_S = 0.6;
  var CONFIANCA_ALTA_R = 0.25;
  var CONFIANCA_ALTA_R_DEPOIS = 0.3;
  var CONFIANCA_ALTA_GANHO = 0.1;
  var CONFIANCA_MEDIA_SCORE = 0.2;
  var CONFIANCA_MEDIA_APOIO_S = 0.25;
  var CONFIANCA_ALTA_SCORE_ENERGIA = 0.45;
  var CONFIANCA_ALTA_R_DEPOIS_ENERGIA = 0.4;
  var GANHO_MINIMO_DO_CORTE = 0.15;
  var EMPATE_DE_POLARIDADE = 0.75;
  var TAXA_DO_ALCANCE_HZ = 48e3;
  var PAR_ATRASO_MAXIMO_S = 2e-3;
  var PAR_GRAVE_MINIMO = 0.5;
  var CONFIANCA_ALTA_R_MINIMO = 0.25;
  var CONFIANCA_ALTA_COBERTURA = 0.4;
  var DEGRAU_DO_DESLIZE_S = 5e-4;
  var DEGRAUS_DO_DESLIZE = 2;

  // core/alcance.ts
  function alcance_do_lag(taxa) {
    if (taxa <= TAXA_DO_ALCANCE_HZ) return JANELA_LAG;
    return Math.round(JANELA_LAG * taxa / TAXA_DO_ALCANCE_HZ);
  }

  // core/receitas.ts
  var DIALOGO = {
    nome: "dialogo",
    banda_minima_hz: BANDA_MINIMA_HZ,
    banda_maxima_hz: BANDA_MAXIMA_HZ,
    beta: BETA_TEMPORAL,
    alta_score: CONFIANCA_ALTA_SCORE,
    alta_apoio_s: CONFIANCA_ALTA_APOIO_S,
    alta_r: CONFIANCA_ALTA_R,
    alta_r_depois: CONFIANCA_ALTA_R_DEPOIS,
    alta_ganho: CONFIANCA_ALTA_GANHO,
    media_score: CONFIANCA_MEDIA_SCORE,
    media_apoio_s: CONFIANCA_MEDIA_APOIO_S
  };
  var ENERGIA = {
    nome: "energia",
    banda_minima_hz: BANDA_MINIMA_ENERGIA_HZ,
    banda_maxima_hz: BANDA_MAXIMA_ENERGIA_HZ,
    beta: BETA_ENERGIA,
    alta_score: CONFIANCA_ALTA_SCORE_ENERGIA,
    alta_apoio_s: CONFIANCA_ALTA_APOIO_S,
    alta_r: CONFIANCA_ALTA_R,
    alta_r_depois: CONFIANCA_ALTA_R_DEPOIS_ENERGIA,
    alta_ganho: CONFIANCA_ALTA_GANHO,
    media_score: CONFIANCA_MEDIA_SCORE,
    media_apoio_s: CONFIANCA_MEDIA_APOIO_S
  };
  function receita_de(nome) {
    if (nome === void 0 || nome === null) return DIALOGO;
    if (nome === "dialogo") return DIALOGO;
    if (nome === "energia") return ENERGIA;
    throw new ErroDeMedicao(`receita desconhecida: ${nome}`);
  }

  // core/temporal-observar.ts
  function _inicios(n, W, H) {
    if (n < W) return [0];
    const inicios = [];
    for (let inicio = 0; inicio + W <= n; inicio += H) inicios.push(inicio);
    const ultimo = inicios[inicios.length - 1];
    if (n - (ultimo + W) >= H / 2) inicios.push(n - W);
    return inicios;
  }
  function _banda(nfft, taxa, receita) {
    const bins = [];
    for (let k = 0; k <= nfft / 2; k++) {
      const hz = k * taxa / nfft;
      if (hz >= receita.banda_minima_hz && hz <= receita.banda_maxima_hz) bins.push(k);
    }
    return bins;
  }
  function _espaco(W, nfft, L) {
    const bins = nfft / 2 + 1;
    const lags = 2 * L + 1;
    return {
      gw: new Float64Array(W),
      aw: new Float64Array(W),
      gre: new Float64Array(bins),
      gim: new Float64Array(bins),
      are: new Float64Array(bins),
      aim: new Float64Array(bins),
      re: new Float64Array(bins),
      im: new Float64Array(bins),
      bre: new Float64Array(bins),
      bim: new Float64Array(bins),
      c: new Float64Array(nfft),
      r: new Float64Array(nfft),
      curva: new Float64Array(lags),
      rc: new Float64Array(lags),
      ocupado: new Uint8Array(lags),
      norma: 0
    };
  }
  function _picos(espaco) {
    const { curva, ocupado } = espaco;
    const L = (curva.length - 1) / 2;
    ocupado.fill(0);
    const picos = [];
    for (let p = 0; p < PICOS_POR_JANELA; p++) {
      let melhor = -1;
      let maior = -1;
      for (let i = 0; i <= 2 * L; i++) {
        if (ocupado[i] === 1) continue;
        const valor = Math.abs(curva[i]);
        if (valor > maior) {
          maior = valor;
          melhor = i;
        }
      }
      if (melhor < 0) break;
      ocupado[melhor] = 1;
      for (let d = -SEPARACAO_DE_PICOS; d <= SEPARACAO_DE_PICOS; d++) {
        const i = melhor + d;
        if (i >= 0 && i <= 2 * L) ocupado[i] = 1;
      }
      picos.push({ lag: melhor - L, score: curva[melhor] });
    }
    return picos;
  }
  function _preencher_curvas(espaco, c, r, nfft, denom) {
    const { curva, rc, norma } = espaco;
    const L = (rc.length - 1) / 2;
    for (let i = 0; i <= 2 * L; i++) {
      const j = ((i - L) % nfft + nfft) % nfft;
      curva[i] = norma > 0 ? c[j] / norma : 0;
      rc[i] = denom > 0 ? r[j] / denom : 0;
    }
  }
  function _norma_beta_zero(espaco, banda, nfft) {
    const { re, im } = espaco;
    let norma = 0;
    let exato = true;
    for (const k of banda) {
      const magnitude = Math.sqrt(re[k] * re[k] + im[k] * im[k]);
      if (magnitude <= 0) {
        if (Object.is(re[k], -0) || Object.is(im[k], -0)) exato = false;
        continue;
      }
      norma += magnitude;
    }
    if (!exato) return false;
    espaco.norma = 2 / nfft * norma;
    return true;
  }
  function _espectros_da_janela(guia, alvo, inicio, espaco, hann, nfft) {
    const { gw, aw, gre, gim, are, aim } = espaco;
    const W = gw.length;
    for (let i = 0; i < W; i++) {
      gw[i] = guia[inicio + i] * hann[i];
      aw[i] = alvo[inicio + i] * hann[i];
    }
    rfft_em(gw, nfft, gre, gim);
    rfft_em(aw, nfft, are, aim);
  }
  function _medir_banda_da_janela(espaco, inicio, banda, nfft, beta) {
    const { gre, gim, are, aim, re, im, bre, bim, c, r, rc } = espaco;
    const L = (rc.length - 1) / 2;
    let eg = 0;
    let ea = 0;
    for (const k of banda) {
      const gr = gre[k], gi = gim[k], ar = are[k], ai = aim[k];
      eg += gr * gr + gi * gi;
      ea += ar * ar + ai * ai;
    }
    eg *= 2 / nfft;
    ea *= 2 / nfft;
    if (!Number.isFinite(eg)) eg = 0;
    if (!Number.isFinite(ea)) ea = 0;
    if (eg <= 0 || ea <= 0) return { inicio, eg, ea, picos: [], rc: new Float32Array(2 * L + 1) };
    re.fill(0);
    im.fill(0);
    for (const k of banda) {
      const gr = gre[k], gi = gim[k], ar = are[k], ai = aim[k];
      re[k] = gr * ar + gi * ai;
      im[k] = gr * ai - gi * ar;
    }
    irfft_em({ re, im }, nfft, r);
    let curva_tempo = r;
    if (beta !== 0 || !_norma_beta_zero(espaco, banda, nfft)) {
      _curva_beta(espaco, banda, nfft, beta);
      curva_tempo = irfft_em({ re: bre, im: bim }, nfft, c);
    }
    _preencher_curvas(espaco, curva_tempo, r, nfft, Math.sqrt(eg * ea));
    const picos = _picos(espaco);
    if (picos.length === 0) rc.fill(0);
    return { inicio, eg, ea, picos, rc: Float32Array.from(rc) };
  }
  function _curva_beta(espaco, banda, nfft, beta) {
    const { re, im, bre, bim } = espaco;
    bre.fill(0);
    bim.fill(0);
    let norma = 0;
    for (const k of banda) {
      const magnitude = Math.sqrt(re[k] * re[k] + im[k] * im[k]);
      if (magnitude <= 0) continue;
      const peso = magnitude ** -beta;
      bre[k] = re[k] * peso;
      bim[k] = im[k] * peso;
      norma += magnitude ** (1 - beta);
    }
    espaco.norma = 2 / nfft * norma;
  }
  function _energia_quadros(alvo, n, q) {
    const quadros = Math.floor(n / q);
    const energia = new Float64Array(quadros);
    for (let k = 0; k < quadros; k++) {
      let soma = 0;
      const base = k * q;
      for (let i = 0; i < q; i++) {
        const valor = alvo[base + i];
        soma += valor * valor;
      }
      energia[k] = Number.isFinite(soma) ? Math.sqrt(soma / q) : 0;
    }
    return energia;
  }
  function _preparar_observacao(guia, alvo, taxa) {
    const n = Math.min(guia.length, alvo.length);
    const H = Math.round(PASSO_TEMPORAL_S * taxa);
    const nominal = Math.round(JANELA_TEMPORAL_S * taxa);
    const q = Math.max(1, Math.round(QUADRO_DE_ENERGIA_S * taxa));
    const energia = _energia_quadros(alvo, n, q);
    const L = alcance_do_lag(taxa);
    if (n < DURACAO_MINIMA_S * taxa) {
      return { n, W: nominal, H, q, L, energia, curta: true, nfft: 0, hann: null, espaco: null, inicios: [] };
    }
    const W = n < nominal ? n : nominal;
    const nfft = potencia_de_dois(W + L);
    return {
      n,
      W,
      H,
      q,
      L,
      energia,
      curta: false,
      nfft,
      hann: _hann(W),
      espaco: _espaco(W, nfft, L),
      inicios: _inicios(n, W, H)
    };
  }
  function _montar_observacao(taxa, preparo, janelas, energia, receita) {
    return {
      taxa,
      n: preparo.n,
      W: preparo.W,
      H: preparo.H,
      janelas,
      energia,
      q: preparo.q,
      receita,
      alcance: preparo.L
    };
  }
  function observar(guia, alvo, taxa, opcoes = {}) {
    const receita = receita_de(opcoes.receita);
    const preparo = _preparar_observacao(guia, alvo, taxa);
    const janelas = [];
    if (!preparo.curta) {
      const banda = _banda(preparo.nfft, taxa, receita);
      for (const inicio of preparo.inicios) {
        if (opcoes.deve_parar?.()) throw new ErroDeMedicao("cancelado");
        _espectros_da_janela(guia, alvo, inicio, preparo.espaco, preparo.hann, preparo.nfft);
        janelas.push(_medir_banda_da_janela(preparo.espaco, inicio, banda, preparo.nfft, receita.beta));
      }
    }
    return _montar_observacao(taxa, preparo, janelas, preparo.energia, receita.nome);
  }
  async function observar_assincrono(guia, alvo, taxa, ceder2, opcoes = {}) {
    const receita = receita_de(opcoes.receita);
    const preparo = _preparar_observacao(guia, alvo, taxa);
    const janelas = [];
    if (!preparo.curta) {
      await ceder2();
      const banda = _banda(preparo.nfft, taxa, receita);
      for (const inicio of preparo.inicios) {
        if (opcoes.deve_parar?.()) throw new ErroDeMedicao("cancelado");
        _espectros_da_janela(guia, alvo, inicio, preparo.espaco, preparo.hann, preparo.nfft);
        janelas.push(_medir_banda_da_janela(preparo.espaco, inicio, banda, preparo.nfft, receita.beta));
        await ceder2();
      }
    }
    return _montar_observacao(taxa, preparo, janelas, preparo.energia, receita.nome);
  }
  function observar_duas(guia, alvo, taxa, receitas, opcoes = {}) {
    const preparo = _preparar_observacao(guia, alvo, taxa);
    const j0 = [];
    const j1 = [];
    if (!preparo.curta) {
      const [b0, b1] = [_banda(preparo.nfft, taxa, receitas[0]), _banda(preparo.nfft, taxa, receitas[1])];
      for (const inicio of preparo.inicios) {
        if (opcoes.deve_parar?.()) throw new ErroDeMedicao("cancelado");
        _espectros_da_janela(guia, alvo, inicio, preparo.espaco, preparo.hann, preparo.nfft);
        j0.push(_medir_banda_da_janela(preparo.espaco, inicio, b0, preparo.nfft, receitas[0].beta));
        if (opcoes.deve_parar?.()) throw new ErroDeMedicao("cancelado");
        j1.push(_medir_banda_da_janela(preparo.espaco, inicio, b1, preparo.nfft, receitas[1].beta));
      }
    }
    return [
      _montar_observacao(taxa, preparo, j0, preparo.energia, receitas[0].nome),
      _montar_observacao(taxa, preparo, j1, preparo.energia.slice(), receitas[1].nome)
    ];
  }
  async function observar_duas_assincrono(guia, alvo, taxa, receitas, ceder2, opcoes = {}) {
    const preparo = _preparar_observacao(guia, alvo, taxa);
    const j0 = [];
    const j1 = [];
    if (!preparo.curta) {
      await ceder2();
      const [b0, b1] = [_banda(preparo.nfft, taxa, receitas[0]), _banda(preparo.nfft, taxa, receitas[1])];
      for (const inicio of preparo.inicios) {
        if (opcoes.deve_parar?.()) throw new ErroDeMedicao("cancelado");
        _espectros_da_janela(guia, alvo, inicio, preparo.espaco, preparo.hann, preparo.nfft);
        j0.push(_medir_banda_da_janela(preparo.espaco, inicio, b0, preparo.nfft, receitas[0].beta));
        if (opcoes.deve_parar?.()) throw new ErroDeMedicao("cancelado");
        j1.push(_medir_banda_da_janela(preparo.espaco, inicio, b1, preparo.nfft, receitas[1].beta));
        await ceder2();
      }
    }
    return [
      _montar_observacao(taxa, preparo, j0, preparo.energia, receitas[0].nome),
      _montar_observacao(taxa, preparo, j1, preparo.energia.slice(), receitas[1].nome)
    ];
  }

  // core/grave.ts
  function _espaco_do_grave(grade) {
    const bins = Math.floor(grade.nfft / 2) + 1;
    return {
      hann: _hann(grade.W),
      trecho: new Float64Array(grade.W),
      spec_re: new Float64Array(bins),
      spec_im: new Float64Array(bins)
    };
  }
  function _grade(n, taxa) {
    const W = Math.min(Math.round(JANELA_TEMPORAL_S * taxa), n);
    const H = Math.round(PASSO_TEMPORAL_S * taxa);
    const nfft = potencia_de_dois(W + alcance_do_lag(taxa));
    const grave = [];
    const cheia = [];
    for (let k = 0; k <= nfft / 2; k++) {
      const hz = k * taxa / nfft;
      if (hz >= GRAVE_MINIMA_HZ && hz <= GRAVE_MAXIMA_HZ) grave.push(k);
      if (hz >= GRAVE_MINIMA_HZ && hz <= CHEIA_MAXIMA_HZ) cheia.push(k);
    }
    return { W, H, nfft, primeiro: grave[0] ?? 0, grave, cheia };
  }
  function _janela_do_grave(sinal, inicio, grade, espaco) {
    const { hann, trecho, spec_re, spec_im } = espaco;
    for (let i = 0; i < grade.W; i++) trecho[i] = sinal[inicio + i] * hann[i];
    rfft_em(trecho, grade.nfft, spec_re, spec_im);
    let e_grave = 0;
    for (const k of grade.grave) {
      const re2 = spec_re[k], im2 = spec_im[k];
      e_grave += re2 * re2 + im2 * im2;
    }
    e_grave *= 2 / grade.nfft;
    let e_cheia = 0;
    for (const k of grade.cheia) {
      const re2 = spec_re[k], im2 = spec_im[k];
      e_cheia += re2 * re2 + im2 * im2;
    }
    e_cheia *= 2 / grade.nfft;
    const re = new Float32Array(grade.grave.length);
    const im = new Float32Array(grade.grave.length);
    for (let p = 0; p < grade.grave.length; p++) {
      const k = grade.grave[p];
      re[p] = spec_re[k];
      im[p] = spec_im[k];
    }
    return { inicio, e_grave, e_cheia, re, im };
  }
  function espectro_do_grave(sinal, taxa) {
    const n = sinal.length;
    const grade = _grade(n, taxa);
    const janelas = [];
    if (n >= DURACAO_MINIMA_S * taxa) {
      const espaco = _espaco_do_grave(grade);
      for (const inicio of _inicios(n, grade.W, grade.H)) {
        janelas.push(_janela_do_grave(sinal, inicio, grade, espaco));
      }
    }
    return {
      taxa,
      n,
      W: grade.W,
      H: grade.H,
      nfft: grade.nfft,
      primeiro: grade.primeiro,
      janelas
    };
  }
  async function espectro_do_grave_assincrono(sinal, taxa, ceder2) {
    const n = sinal.length;
    const grade = _grade(n, taxa);
    const janelas = [];
    if (n >= DURACAO_MINIMA_S * taxa) {
      const espaco = _espaco_do_grave(grade);
      for (const inicio of _inicios(n, grade.W, grade.H)) {
        janelas.push(_janela_do_grave(sinal, inicio, grade, espaco));
        await ceder2();
      }
    }
    return {
      taxa,
      n,
      W: grade.W,
      H: grade.H,
      nfft: grade.nfft,
      primeiro: grade.primeiro,
      janelas
    };
  }
  function parte_do_grave(espectro) {
    let graves = 0;
    let cheias = 0;
    for (const janela of espectro.janelas) {
      graves += janela.e_grave;
      cheias += janela.e_cheia;
    }
    if (cheias <= 0) return 0;
    return graves / cheias;
  }
  function _campos_do_pedaco(pedaco) {
    if ("inicio_s" in pedaco) return [pedaco.inicio_s, pedaco.fim_s, pedaco.tau];
    return pedaco;
  }
  function _tau_do_pedaco(pedacos, centro, inicio_s) {
    for (const pedaco of pedacos) {
      const [p_inicio, p_fim, p_tau] = _campos_do_pedaco(pedaco);
      if (inicio_s + p_inicio <= centro && centro < inicio_s + p_fim) return Math.trunc(p_tau);
    }
    return 0;
  }
  function taus_das_janelas(espectro, pedacos, inicio_s) {
    const taus = [];
    for (const janela of espectro.janelas) {
      const centro = (janela.inicio + espectro.W / 2) / espectro.taxa;
      taus.push(_tau_do_pedaco(pedacos, centro, inicio_s));
    }
    return taus;
  }
  function _taus_por_janela(taus, quantidade) {
    if (typeof taus === "number") return new Array(quantidade).fill(Math.trunc(taus));
    return Array.from(taus, (tau) => Math.trunc(tau));
  }
  function _inversores_por_janela(inverter, quantidade) {
    if (typeof inverter === "boolean") return new Array(quantidade).fill(inverter);
    return Array.from(inverter, (valor) => Boolean(valor));
  }
  function deslocado(espectro, taus, inverter) {
    const janela_taus = _taus_por_janela(taus, espectro.janelas.length);
    const inversoes = _inversores_por_janela(inverter, espectro.janelas.length);
    const janelas = espectro.janelas.map((janela, indice) => {
      const tau = janela_taus[indice] ?? 0;
      const sinal = inversoes[indice] ? -1 : 1;
      const re = new Float32Array(janela.re.length);
      const im = new Float32Array(janela.im.length);
      for (let p = 0; p < re.length; p++) {
        const k = espectro.primeiro + p;
        const angulo = 2 * Math.PI * k * tau / espectro.nfft;
        const cos = Math.cos(angulo), sen = Math.sin(angulo);
        const br = janela.re[p], bi = janela.im[p];
        re[p] = sinal * (br * cos - bi * sen);
        im[p] = sinal * (br * sen + bi * cos);
      }
      return { inicio: janela.inicio, e_grave: janela.e_grave, e_cheia: janela.e_cheia, re, im };
    });
    return { ...espectro, janelas };
  }
  function _conferir_compatibilidade(base, outro) {
    const iguais = base.taxa === outro.taxa && base.W === outro.W && base.H === outro.H && base.nfft === outro.nfft && base.primeiro === outro.primeiro && base.janelas.length === outro.janelas.length;
    if (!iguais) throw new ErroDeMedicao("espectros do grave com grades diferentes");
  }
  function somar(espectros) {
    if (espectros.length === 0) throw new ErroDeMedicao("nenhum espectro para somar");
    const base = espectros[0];
    for (const espectro of espectros.slice(1)) _conferir_compatibilidade(base, espectro);
    const janelas = base.janelas.map((janela, indice) => {
      const re = new Float32Array(janela.re.length);
      const im = new Float32Array(janela.im.length);
      let e_cheia = 0;
      for (const espectro of espectros) {
        const outra = espectro.janelas[indice];
        for (let p = 0; p < re.length; p++) {
          re[p] = re[p] + outra.re[p];
          im[p] = im[p] + outra.im[p];
        }
        e_cheia += outra.e_cheia;
      }
      let e_grave = 0;
      for (let p = 0; p < re.length; p++) e_grave += re[p] * re[p] + im[p] * im[p];
      e_grave *= 2 / base.nfft;
      return { inicio: janela.inicio, e_grave, e_cheia, re, im };
    });
    return { ...base, janelas };
  }
  function _janelas_do_rango(ref, alvo, primeira, ultima) {
    if (ref.janelas.length !== alvo.janelas.length) {
      throw new ErroDeMedicao("espectros do grave com janelas diferentes");
    }
    const inicio = primeira === void 0 ? 0 : Math.max(0, Math.trunc(primeira));
    const fim = ultima === void 0 ? ref.janelas.length - 1 : Math.trunc(ultima);
    if (fim < inicio) return [[], []];
    return [ref.janelas.slice(inicio, fim + 1), alvo.janelas.slice(inicio, fim + 1)];
  }
  function r_do_grave(ref, alvo, primeira, ultima) {
    const [janelas_ref, janelas_alvo] = _janelas_do_rango(ref, alvo, primeira, ultima);
    let num = 0;
    for (let i = 0; i < janelas_ref.length; i++) {
      const janelas = janelas_ref[i], outra = janelas_alvo[i];
      for (let p = 0; p < janelas.re.length; p++) {
        num += janelas.re[p] * outra.re[p] + janelas.im[p] * outra.im[p];
      }
    }
    num *= 2 / ref.nfft;
    let graves_ref = 0;
    let graves_alvo = 0;
    for (const janela of janelas_ref) graves_ref += janela.e_grave;
    for (const janela of janelas_alvo) graves_alvo += janela.e_grave;
    const den = Math.sqrt(graves_ref * graves_alvo);
    if (den <= 0) return 0;
    return num / den;
  }
  function janelas_do_intervalo(espectro, a_s, b_s) {
    let primeira = -1;
    let ultima = -1;
    for (let indice = 0; indice < espectro.janelas.length; indice++) {
      const centro = (espectro.janelas[indice].inicio + espectro.W / 2) / espectro.taxa;
      if (a_s <= centro && centro < b_s) {
        if (primeira < 0) primeira = indice;
        ultima = indice;
      }
    }
    return primeira < 0 ? null : [primeira, ultima];
  }

  // core/temporal-numeros.ts
  var MOTIVO_SEM_FALA = "sem fala em comum";
  var MOTIVO_POUCA_FALA = "pouca fala em comum";
  var MOTIVO_CORRELACAO = "correla\xE7\xE3o fraca";
  var MOTIVO_POLARIDADE = "polaridade incerta";
  var MOTIVO_AJUSTE = "ajuste n\xE3o melhora a soma";
  var MOTIVO_SEM_PAUSA = "corte fora de pausa";
  var MOTIVO_BORDA = "atraso no limite do alcance";
  function nucleo(distancia) {
    const d = Math.abs(distancia);
    if (d <= NUCLEO_PLANO) return 1;
    if (d >= NUCLEO_ZERO) return 0;
    return (NUCLEO_ZERO - d) / (NUCLEO_ZERO - NUCLEO_PLANO);
  }
  function percentil(valores, p) {
    if (valores.length === 0) return 0;
    const v = [...valores].sort((a, b) => a - b);
    const pos = p / 100 * (v.length - 1);
    const baixo = Math.floor(pos);
    if (baixo >= v.length - 1) return v[v.length - 1];
    return v[baixo] + (pos - baixo) * (v[baixo + 1] - v[baixo]);
  }
  function par_do_tau(janela, tau) {
    let melhor = null;
    for (const pico of janela.picos) {
      if (Math.abs(pico.lag - tau) > NUCLEO_ZERO) continue;
      if (melhor === null || Math.abs(pico.score) > Math.abs(melhor.score) || Math.abs(pico.score) === Math.abs(melhor.score) && pico.lag < melhor.lag) {
        melhor = pico;
      }
    }
    return melhor;
  }
  function pares_do_tau(janelas, apoios, tau) {
    const pares = [];
    for (const indice of apoios) pares.push({ indice, pico: par_do_tau(janelas[indice], tau) });
    return pares;
  }
  function tau_ponderado(janelas, w, apoios, referencia) {
    const pares = [];
    for (const indice of apoios) {
      const pico = par_do_tau(janelas[indice], referencia);
      if (pico === null) continue;
      pares.push({ lag: pico.lag, peso: w[indice] * Math.abs(pico.score) });
    }
    if (pares.length === 0) return referencia;
    pares.sort((a, b) => a.lag - b.lag);
    const total = pares.reduce((soma, par) => soma + par.peso, 0);
    let acumulado = 0;
    for (const par of pares) {
      acumulado += par.peso;
      if (acumulado >= total / 2) return par.lag;
    }
    return pares[pares.length - 1].lag;
  }
  function apoio_s(janelas, w, apoios, tau) {
    let soma = 0;
    for (const indice of apoios) {
      const pico = par_do_tau(janelas[indice], tau);
      if (pico === null) continue;
      soma += w[indice] * Math.abs(pico.score) * nucleo(tau - pico.lag);
    }
    return PASSO_TEMPORAL_S * soma;
  }
  function rc_no_lag(janela, lag) {
    const indice = lag + (janela.rc.length - 1) / 2;
    if (indice < 0 || indice >= janela.rc.length) return 0;
    return janela.rc[indice];
  }
  function numeros(janelas, w, apoios, tau, janelas_do_pedaco) {
    let soma_w = 0;
    let soma_m = 0;
    let bruto = 0;
    let antes = 0;
    let bruto_apoio = 0;
    let soma_eg = 0;
    let soma_ea = 0;
    let soma_eg_apoio = 0;
    let soma_ea_apoio = 0;
    let soma_w_pedaco = 0;
    for (const apoio of apoios) {
      const janela = janelas[apoio.indice];
      const x = Math.sqrt(janela.eg * janela.ea);
      soma_w += w[apoio.indice];
      soma_eg_apoio += janela.eg;
      soma_ea_apoio += janela.ea;
      bruto_apoio += rc_no_lag(janela, tau) * x;
      if (apoio.pico === null) continue;
      soma_m += w[apoio.indice] * Math.abs(apoio.pico.score) * nucleo(tau - apoio.pico.lag);
    }
    for (const indice of janelas_do_pedaco) {
      const janela = janelas[indice];
      const x = Math.sqrt(janela.eg * janela.ea);
      soma_eg += janela.eg;
      soma_ea += janela.ea;
      soma_w_pedaco += w[indice];
      bruto += rc_no_lag(janela, tau) * x;
      antes += rc_no_lag(janela, 0) * x;
    }
    const den = Math.sqrt(soma_eg * soma_ea);
    const den_apoio = Math.sqrt(soma_eg_apoio * soma_ea_apoio);
    return {
      apoio_s: PASSO_TEMPORAL_S * soma_m,
      score: soma_w > 0 ? soma_m / soma_w : 0,
      cobertura: soma_w_pedaco > 0 ? soma_w / soma_w_pedaco : 0,
      r_antes: den > 0 ? antes / den : 0,
      r_depois: den > 0 ? bruto / den : 0,
      r_apoio: den_apoio > 0 ? bruto_apoio / den_apoio : 0,
      bruto,
      bruto_apoio,
      r_envelope: r_envelope(janelas, janelas_do_pedaco)
    };
  }
  function r_envelope(janelas, indices) {
    const g = [];
    const a = [];
    for (const indice of indices) {
      const janela = janelas[indice];
      if (!(janela.eg > 0) || !(janela.ea > 0)) continue;
      g.push(Math.log(janela.eg));
      a.push(Math.log(janela.ea));
    }
    const n = g.length;
    if (n < ENVELOPE_JANELAS_MINIMAS) return Number.NaN;
    let media_g = 0;
    let media_a = 0;
    for (let i = 0; i < n; i++) {
      media_g += g[i];
      media_a += a[i];
    }
    media_g /= n;
    media_a /= n;
    let gg = 0;
    let aa = 0;
    let ga = 0;
    for (let i = 0; i < n; i++) {
      const dg = g[i] - media_g;
      const da = a[i] - media_a;
      gg += dg * dg;
      aa += da * da;
      ga += dg * da;
    }
    return gg > 0 && aa > 0 ? ga / Math.sqrt(gg * aa) : Number.NaN;
  }
  function confianca(medido, tem_apoio, tau, inverter, sem_pausa, receita, na_borda = false) {
    const lim = receita ?? DIALOGO;
    const resposta = _regras(medido, tem_apoio, tau, inverter, lim);
    if (sem_pausa && !resposta.alinhado) {
      if (resposta.confianca === "alta") resposta.confianca = "media";
      if (resposta.motivo !== MOTIVO_SEM_FALA) resposta.motivo = MOTIVO_SEM_PAUSA;
    }
    if (na_borda && !resposta.alinhado && resposta.confianca === "alta") {
      resposta.confianca = "media";
      resposta.motivo = MOTIVO_BORDA;
    }
    return resposta;
  }
  function _passa_dos_pisos(medido) {
    return medido.r_depois >= CONFIANCA_ALTA_R_MINIMO && medido.cobertura >= CONFIANCA_ALTA_COBERTURA;
  }
  function desliza(taus, taxa) {
    const maximo = Math.round(DEGRAU_DO_DESLIZE_S * taxa);
    let seguidos = 0;
    let sentido = 0;
    for (let i = 1; i < taus.length; i++) {
      const degrau = taus[i] - taus[i - 1];
      const pequeno = degrau !== 0 && Math.abs(degrau) <= maximo;
      seguidos = pequeno && Math.sign(degrau) === sentido ? seguidos + 1 : pequeno ? 1 : 0;
      sentido = pequeno ? Math.sign(degrau) : 0;
      if (seguidos >= DEGRAUS_DO_DESLIZE) return true;
    }
    return false;
  }
  function _regras(medido, tem_apoio, tau, inverter, lim) {
    if (!tem_apoio) return { confianca: "baixa", motivo: MOTIVO_SEM_FALA, alinhado: false };
    const ganho = medido.r_depois - medido.r_antes;
    if (_ja_em_fase(medido, ganho, tau, inverter, lim)) return { confianca: "alta", motivo: "", alinhado: true };
    if (_polaridade_incerta(medido, lim)) return { confianca: "media", motivo: MOTIVO_POLARIDADE, alinhado: false };
    if (_alta_pela_forma(medido, ganho, lim)) return { confianca: "alta", motivo: "", alinhado: false };
    if (_alta_pela_phat(medido, ganho, lim)) return { confianca: "alta", motivo: "", alinhado: false };
    if (_tem_evidence(medido, ganho, lim)) {
      return { confianca: "media", motivo: _motivo(medido, ganho, true, lim), alinhado: false };
    }
    if (_sem_fala_pelo_envelope(medido, lim)) return { confianca: "baixa", motivo: MOTIVO_SEM_FALA, alinhado: false };
    return { confianca: "baixa", motivo: _motivo(medido, ganho, false, lim), alinhado: false };
  }
  function _sem_fala_pelo_envelope(medido, lim) {
    return lim.nome === "dialogo" && medido.r_envelope < ENVELOPE_SEM_FALA;
  }
  function _ja_em_fase(medido, ganho, tau, inverter, lim) {
    if (inverter) return false;
    if (Math.abs(tau) <= T_ALINHADO) return true;
    return medido.r_antes >= lim.alta_r_depois && ganho < lim.alta_ganho;
  }
  function _polaridade_incerta(medido, lim) {
    return medido.r_apoio <= -lim.alta_r;
  }
  function _alta_pela_forma(medido, ganho, lim) {
    return _passa_dos_pisos(medido) && medido.r_depois >= lim.alta_r_depois && ganho >= lim.alta_ganho && medido.r_apoio > 0;
  }
  function _alta_pela_phat(medido, ganho, lim) {
    return _passa_dos_pisos(medido) && medido.score >= lim.alta_score && medido.apoio_s >= lim.alta_apoio_s && medido.r_apoio >= lim.alta_r && ganho >= 0;
  }
  function _tem_evidence(medido, ganho, lim) {
    return ganho >= lim.alta_ganho || medido.score >= lim.media_score && medido.apoio_s >= lim.media_apoio_s;
  }
  function _motivo(medido, ganho, com_pouca_fala, lim) {
    if (ganho < 0) return MOTIVO_AJUSTE;
    if (com_pouca_fala && medido.apoio_s < lim.alta_apoio_s) return MOTIVO_POUCA_FALA;
    return MOTIVO_CORRELACAO;
  }

  // core/temporal-cortes.ts
  function _quadro(observacao, t) {
    const { energia, q, taxa } = observacao;
    if (energia.length === 0) return 0;
    return Math.max(0, Math.min(Math.floor(t * taxa / q), energia.length - 1));
  }
  function _fala_local(observacao, i0, i1) {
    const valores = [];
    const energia = observacao.energia;
    for (let k = i0; k <= i1 && k < energia.length; k++) {
      if (energia[k] > PISO_ABSOLUTO) valores.push(energia[k]);
    }
    return percentil(valores, PERCENTIL_DE_FALA);
  }
  function pausa(observacao, t_a, t_b, t_inicio, t_fim) {
    const { energia, q, taxa } = observacao;
    if (energia.length === 0) return null;
    const i0 = _quadro(observacao, t_a);
    const i1 = _quadro(observacao, t_b);
    if (i1 < i0) return null;
    const limiar = _fala_local(observacao, _quadro(observacao, t_inicio), _quadro(observacao, t_fim)) * 10 ** (-FOLGA_DE_PAUSA_DB / 20);
    let melhor_inicio = -1;
    let melhor_comprimento = 0;
    let inicio = -1;
    for (let k = i0; k <= i1; k++) {
      if (energia[k] <= limiar) {
        if (inicio < 0) inicio = k;
        const comprimento = k - inicio + 1;
        if (comprimento > melhor_comprimento) {
          melhor_comprimento = comprimento;
          melhor_inicio = inicio;
        }
      } else {
        inicio = -1;
      }
    }
    if (melhor_comprimento < PAUSA_MINIMA_QUADROS) return null;
    const indice = melhor_inicio + Math.floor((melhor_comprimento - 1) / 2);
    return (indice + 0.5) * q / taxa;
  }
  function ponto_mais_quieto(observacao, t_a, t_b) {
    const { energia, q, taxa } = observacao;
    const a = _quadro(observacao, t_a);
    const b = _quadro(observacao, t_b);
    const n = PAUSA_MINIMA_QUADROS;
    let indice;
    if (b - a + 1 < n) {
      indice = Math.floor((a + b) / 2);
    } else {
      let melhor = Infinity;
      let onde = a;
      for (let k = a; k <= b - n + 1; k++) {
        let soma = 0;
        for (let j = k; j < k + n; j++) soma += energia[j];
        if (soma < melhor) {
          melhor = soma;
          onde = k;
        }
      }
      indice = onde + Math.floor((n - 1) / 2);
    }
    return (indice + 0.5) * q / taxa;
  }
  function cortar(observacao, pecas, centros) {
    const atual = [...pecas];
    const cortes = [];
    for (let i = 0; i + 1 < atual.length; i++) {
      const a = atual[i];
      const b = atual[i + 1];
      const t_a = centros[a.apoios[a.apoios.length - 1]];
      const t_b = centros[b.apoios[0]];
      const instante = pausa(
        observacao,
        t_a,
        t_b,
        centros[a.apoios[0]],
        centros[b.apoios[b.apoios.length - 1]]
      );
      if (instante !== null) {
        cortes.push(instante);
        continue;
      }
      cortes.push(ponto_mais_quieto(observacao, t_a, t_b));
      atual[i] = { ...a, sem_pausa: true };
      atual[i + 1] = { ...b, sem_pausa: true };
    }
    return { cortes, pecas: atual };
  }

  // core/temporal-leituras.ts
  function filtra(janelas, positivo) {
    return janelas.map((janela) => ({
      ...janela,
      picos: janela.picos.filter((pico) => pico.score > 0 === positivo)
    }));
  }
  function valor_do_caminho(emissao, caminho, lam) {
    let trocas = 0;
    for (let i = 1; i < caminho.length; i++) if (caminho[i] !== caminho[i - 1]) trocas += 1;
    let soma = 0;
    for (let i = 0; i < caminho.length; i++) soma += emissao[i][caminho[i]];
    return soma - lam * trocas;
  }
  function leitura(observacao, pesos, lam, positivo) {
    const janelas = filtra(observacao.janelas, positivo);
    const estados = _estados(janelas, pesos);
    const emissao = _emissoes(janelas, pesos, estados);
    const caminho = _caminho(emissao, lam);
    return { janelas, estados, emissao, valor: valor_do_caminho(emissao, caminho, lam) };
  }
  function polaridade(positiva, negativa, opcao) {
    if (opcao !== void 0) return opcao === "invertida";
    return negativa.valor > positiva.valor;
  }
  function r_nos_apoios(janelas, apoios, lag) {
    let soma_eg = 0;
    let soma_ea = 0;
    for (const indice of apoios) {
      soma_eg += janelas[indice].eg;
      soma_ea += janelas[indice].ea;
    }
    const den = Math.sqrt(soma_eg * soma_ea);
    if (den <= 0) return 0;
    let bruto = 0;
    for (const indice of apoios) {
      const janela = janelas[indice];
      bruto += rc_no_lag(janela, lag) * Math.sqrt(janela.eg * janela.ea);
    }
    return bruto / den;
  }
  function so_o_que_compensa(pecas, janelas, pesos, sinal) {
    const atual = [...pecas];
    let mudou = true;
    while (mudou) {
      mudou = false;
      for (let k = 0; k + 1 < atual.length; k++) {
        const a = atual[k];
        const b = atual[k + 1];
        const b_fraca = apoio_s(janelas, pesos, b.apoios, b.tau) <= apoio_s(janelas, pesos, a.apoios, a.tau);
        const fraca = b_fraca ? b : a;
        const forte = b_fraca ? a : b;
        const proprio = r_nos_apoios(janelas, fraca.apoios, fraca.tau);
        const perda = sinal * (proprio - r_nos_apoios(janelas, fraca.apoios, forte.tau));
        if (perda >= GANHO_MINIMO_DO_CORTE) continue;
        const apoios = [...a.apoios, ...b.apoios];
        const tau = tau_ponderado(janelas, pesos, apoios, forte.tau);
        atual.splice(k, 2, { apoios, tau, sem_pausa: false });
        mudou = true;
        break;
      }
    }
    return atual;
  }
  function evidencia(emissao, centros, inicio, fim) {
    const estados = emissao[0]?.length ?? 0;
    let maior = 0;
    for (let s = 0; s < estados; s++) {
      let soma = 0;
      for (let i = 0; i < centros.length; i++) {
        const centro = centros[i];
        if (inicio <= centro && centro < fim) soma += emissao[i][s];
      }
      if (soma > maior) maior = soma;
    }
    return maior;
  }
  function estado_de_maior_soma(indices, emissao, estados) {
    let melhor = 0;
    let maior = -Infinity;
    for (let s = 0; s < estados.length; s++) {
      let soma = 0;
      for (const i of indices) soma += emissao[i][s];
      if (soma > maior || soma === maior && _estado_ganha(estados[s], estados[melhor])) {
        maior = soma;
        melhor = s;
      }
    }
    return melhor;
  }
  function _estado_ganha(candidato, atual) {
    if (Math.abs(candidato) !== Math.abs(atual)) return Math.abs(candidato) < Math.abs(atual);
    return candidato < atual;
  }
  function peca_do_intervalo(janelas, pesos, estados, emissao, centros, inicio, fim) {
    const do_intervalo = [];
    for (let i = 0; i < centros.length; i++) {
      const centro = centros[i];
      if (inicio <= centro && centro < fim) do_intervalo.push(i);
    }
    const estado2 = estado_de_maior_soma(do_intervalo, emissao, estados);
    const apoios = do_intervalo.filter((i) => emissao[i][estado2] > 0);
    if (apoios.length === 0) return { apoios: [], tau: 0, sem_pausa: false };
    const referencia = estados[estado2];
    return { apoios, tau: tau_ponderado(janelas, pesos, apoios, referencia), sem_pausa: false };
  }
  function ha_empate(escolhida, rival, centros, inicio, fim) {
    const contraria = evidencia(rival.emissao, centros, inicio, fim);
    if (contraria <= 0) return false;
    const propria = evidencia(escolhida.emissao, centros, inicio, fim);
    return contraria >= EMPATE_DE_POLARIDADE * propria;
  }
  function aplica_empate(pedaco, escolhida, rival, centros, pesos, inicio, fim) {
    if (pedaco.confianca !== "alta" || pedaco.alinhado) return pedaco;
    if (!ha_empate(escolhida, rival, centros, inicio, fim)) return pedaco;
    const peca = peca_do_intervalo(rival.janelas, pesos, rival.estados, rival.emissao, centros, inicio, fim);
    const outra = peca.apoios.length > 0 ? peca.tau : null;
    return { ...pedaco, confianca: "media", motivo: MOTIVO_POLARIDADE, outra };
  }

  // core/temporal.ts
  function _ativa(janela, topo_g, topo_a) {
    return janela.ea > PISO_ATIVA * topo_a && janela.eg > PISO_ATIVA * topo_g && janela.ea > PISO_ABSOLUTO && janela.eg > PISO_ABSOLUTO && janela.picos.length > 0;
  }
  function _pesos(janelas) {
    const w = new Float64Array(janelas.length);
    if (janelas.length === 0) return { w, ativas: 0 };
    const eg = janelas.map((janela) => janela.eg);
    const ea = janelas.map((janela) => janela.ea);
    const topo_g = percentil(eg, 95);
    const topo_a = percentil(ea, 95);
    const ref_g = percentil(eg, PERCENTIL_DE_PESO);
    const ref_a = percentil(ea, PERCENTIL_DE_PESO);
    let ativas = 0;
    for (let i = 0; i < janelas.length; i++) {
      const janela = janelas[i];
      if (!_ativa(janela, topo_g, topo_a)) continue;
      ativas += 1;
      w[i] = Math.min(1, janela.ea / ref_a) * Math.min(1, Math.sqrt(janela.eg / ref_g));
    }
    return { w, ativas };
  }
  function _estados(janelas, w) {
    const lags = /* @__PURE__ */ new Set();
    for (let i = 0; i < janelas.length; i++) {
      if (w[i] <= 0) continue;
      const picos = janelas[i].picos;
      for (let p = 0; p < Math.min(ESTADOS_POR_JANELA, picos.length); p++) lags.add(picos[p].lag);
    }
    const estados = [];
    for (const lag of [...lags].sort((a, b) => a - b)) {
      if (estados.length > 0 && lag - estados[estados.length - 1] <= FUSAO_DE_ESTADOS) continue;
      estados.push(lag);
    }
    return estados.length > 0 ? estados : [0];
  }
  function _emissoes(janelas, w, estados) {
    const E = [];
    for (let i = 0; i < janelas.length; i++) {
      const linha = new Int32Array(estados.length);
      const peso = w[i];
      if (peso > 0) {
        for (let s = 0; s < estados.length; s++) {
          let melhor = 0;
          for (const pico of janelas[i].picos) {
            const valor = peso * Math.abs(pico.score) * nucleo(estados[s] - pico.lag);
            if (valor > melhor) melhor = valor;
          }
          linha[s] = Math.floor(GRADE_DE_EMISSAO * melhor + 0.5);
        }
      }
      E.push(linha);
    }
    return E;
  }
  function _primeiro_maximo(valores) {
    let indice = 0;
    let maior = valores[0] ?? 0;
    for (let i = 1; i < valores.length; i++) {
      if (valores[i] > maior) {
        maior = valores[i];
        indice = i;
      }
    }
    return indice;
  }
  function _caminho(E, lam) {
    const n = E.length;
    if (n === 0) return [];
    const s = E[0].length;
    let custo = Float64Array.from(E[0]);
    const volta = [];
    for (let i = 1; i < n; i++) {
      const melhor = _primeiro_maximo(custo);
      const troca = custo[melhor] - lam;
      const anterior = new Int32Array(s);
      const proximo = new Float64Array(s);
      for (let k = 0; k < s; k++) {
        const fica = custo[k] >= troca;
        anterior[k] = fica ? k : melhor;
        proximo[k] = (fica ? custo[k] : troca) + E[i][k];
      }
      volta.push(anterior);
      custo = proximo;
    }
    const caminho = new Array(n);
    caminho[n - 1] = _primeiro_maximo(custo);
    for (let i = n - 1; i > 0; i--) caminho[i - 1] = volta[i - 1][caminho[i]];
    return caminho;
  }
  function _corridas(caminho, E, janelas, w, estados) {
    const brutas = [];
    let inicio = 0;
    while (inicio < caminho.length) {
      let fim = inicio;
      while (fim + 1 < caminho.length && caminho[fim + 1] === caminho[inicio]) fim += 1;
      const estado2 = caminho[inicio];
      const apoios = [];
      for (let i = inicio; i <= fim; i++) if (E[i][estado2] > 0) apoios.push(i);
      if (apoios.length > 0) {
        const referencia = estados[estado2];
        brutas.push({ apoios, tau: tau_ponderado(janelas, w, apoios, referencia), sem_pausa: false });
      }
      inicio = fim + 1;
    }
    return brutas;
  }
  function _juntar(brutas, janelas, w) {
    const atual = [...brutas];
    let mudou = true;
    while (mudou) {
      mudou = false;
      for (let i = 0; i + 1 < atual.length; i++) {
        const a = atual[i];
        const b = atual[i + 1];
        if (Math.abs(a.tau - b.tau) > NUCLEO_PLANO) continue;
        const apoios = [...a.apoios, ...b.apoios];
        const tau = tau_ponderado(janelas, w, apoios, a.tau);
        atual.splice(i, 2, { apoios, tau, sem_pausa: a.sem_pausa || b.sem_pausa });
        mudou = true;
        break;
      }
    }
    return atual;
  }
  function _pedacos_do_caminho(observacao, escolhida, w, lam, centros, sinal) {
    const janelas = escolhida.janelas;
    const brutas = _juntar(
      _corridas(_caminho(escolhida.emissao, lam), escolhida.emissao, janelas, w, escolhida.estados),
      janelas,
      w
    );
    const justas = so_o_que_compensa(brutas, janelas, w, sinal);
    const { cortes, pecas } = cortar(observacao, justas, centros);
    const duracao_s = observacao.n / observacao.taxa;
    const pedacos = [];
    for (let k = 0; k < pecas.length; k++) {
      const peca = pecas[k];
      pedacos.push({
        inicio_s: k === 0 ? 0 : cortes[k - 1],
        fim_s: k === pecas.length - 1 ? duracao_s : cortes[k],
        apoios: peca.apoios,
        tau: peca.tau,
        sem_pausa: peca.sem_pausa
      });
    }
    return pedacos;
  }
  function _pedacos_com_cortes(observacao, escolhida, w, centros, cortes) {
    const duracao_s = observacao.n / observacao.taxa;
    const limites = [0];
    for (const corte of [...cortes].sort((a, b) => a - b)) {
      if (corte > 0 && corte < duracao_s) limites.push(corte);
    }
    limites.push(duracao_s);
    const pedacos = [];
    for (let k = 0; k + 1 < limites.length; k++) {
      const inicio = limites[k];
      const fim = limites[k + 1];
      const peca = peca_do_intervalo(
        escolhida.janelas,
        w,
        escolhida.estados,
        escolhida.emissao,
        centros,
        inicio,
        fim
      );
      pedacos.push({ inicio_s: inicio, fim_s: fim, apoios: peca.apoios, tau: peca.tau, sem_pausa: false });
    }
    return pedacos;
  }
  function _medir(janelas, w, pedaco, centros) {
    const do_pedaco = [];
    for (let i = 0; i < janelas.length; i++) {
      if (w[i] <= 0) continue;
      const centro = centros[i];
      if (centro < pedaco.inicio_s || centro >= pedaco.fim_s) continue;
      do_pedaco.push(i);
    }
    const apoios = pares_do_tau(janelas, pedaco.apoios, pedaco.tau);
    return numeros(janelas, w, apoios, pedaco.tau, do_pedaco);
  }
  function _peca(pedaco, medido, sinal, inverter, receita, alcance) {
    const com_sinal = {
      ...medido,
      r_depois: sinal * medido.r_depois,
      r_apoio: sinal * medido.r_apoio
    };
    const resposta = confianca(
      com_sinal,
      pedaco.apoios.length > 0,
      pedaco.tau,
      inverter,
      pedaco.sem_pausa,
      receita,
      Math.abs(pedaco.tau) >= alcance
    );
    return {
      inicio_s: pedaco.inicio_s,
      fim_s: pedaco.fim_s,
      tau: pedaco.tau,
      apoio_s: com_sinal.apoio_s,
      score: com_sinal.score,
      r_antes: com_sinal.r_antes,
      r_depois: com_sinal.r_depois,
      r_apoio: com_sinal.r_apoio,
      cobertura: com_sinal.cobertura,
      confianca: resposta.confianca,
      motivo: resposta.motivo,
      alinhado: resposta.alinhado,
      sem_pausa: pedaco.sem_pausa,
      outra: null
    };
  }
  function _unico(observacao, escolhida, w, centros, sinal, inverter, receita) {
    const janelas = escolhida.janelas;
    const indices = [];
    for (let i = 0; i < janelas.length; i++) if (w[i] > 0) indices.push(i);
    const estado2 = estado_de_maior_soma(indices, escolhida.emissao, escolhida.estados);
    const apoios = indices.filter((i) => escolhida.emissao[i][estado2] > 0);
    const referencia = escolhida.estados[estado2];
    const tau = tau_ponderado(janelas, w, apoios, referencia);
    const pedaco = {
      inicio_s: 0,
      fim_s: observacao.n / observacao.taxa,
      apoios,
      tau,
      sem_pausa: false
    };
    const alcance = observacao.alcance ?? JANELA_LAG;
    return _peca(pedaco, _medir(janelas, w, pedaco, centros), sinal, inverter, receita, alcance);
  }
  function _custo_da_troca(custo_da_troca_s) {
    return Math.floor(GRADE_DE_EMISSAO * custo_da_troca_s / PASSO_TEMPORAL_S + 0.5);
  }
  function _centros(observacao) {
    return observacao.janelas.map((janela) => (janela.inicio + observacao.W / 2) / observacao.taxa);
  }
  function segmentar(observacao, opcoes = {}) {
    const janelas = observacao.janelas;
    const duracao_s = observacao.n / observacao.taxa;
    const { w, ativas } = _pesos(janelas);
    if (ativas === 0) {
      return { pedacos: [], unico: null, inverter: false, janelas: janelas.length, ativas, duracao_s };
    }
    const lam = _custo_da_troca(opcoes.custo_da_troca_s ?? CUSTO_DA_TROCA_S);
    const centros = _centros(observacao);
    const receita = receita_de(observacao.receita);
    const positiva = leitura(observacao, w, lam, true);
    const negativa = leitura(observacao, w, lam, false);
    const inverter = polaridade(positiva, negativa, opcoes.polaridade);
    const escolhida = inverter ? negativa : positiva;
    const rival = inverter ? positiva : negativa;
    const sinal = inverter ? -1 : 1;
    const cortes = opcoes.cortes;
    const pedacos = cortes === void 0 ? _pedacos_do_caminho(observacao, escolhida, w, lam, centros, sinal) : _pedacos_com_cortes(observacao, escolhida, w, centros, cortes);
    const alcance = observacao.alcance ?? JANELA_LAG;
    const saidas = pedacos.map((pedaco) => {
      const medido = _medir(escolhida.janelas, w, pedaco, centros);
      const peca = _peca(pedaco, medido, sinal, inverter, receita, alcance);
      return aplica_empate(peca, escolhida, rival, centros, w, pedaco.inicio_s, pedaco.fim_s);
    });
    const unico = _unico(observacao, escolhida, w, centros, sinal, inverter, receita);
    const analise = {
      pedacos: saidas,
      unico: aplica_empate(unico, escolhida, rival, centros, w, 0, duracao_s),
      inverter,
      janelas: janelas.length,
      ativas,
      duracao_s
    };
    if (desliza(saidas.map((peca) => peca.tau), observacao.taxa)) analise.desliza = true;
    return analise;
  }
  function analisar_par(guia, alvo, taxa, opcoes = {}) {
    return segmentar(observar(guia, alvo, taxa, opcoes), opcoes);
  }

  // core/fonte-medida.ts
  function _tau_do_pedaco2(pedacos, centro) {
    for (const pedaco of pedacos) {
      if (pedaco.inicio_s <= centro && centro < pedaco.fim_s) {
        return pedaco.alinhado ? 0 : pedaco.tau;
      }
    }
    return 0;
  }
  function soma_da_analise(observacao, analise) {
    if (analise.pedacos.length === 0) return 0;
    let num = 0;
    let soma_eg = 0;
    let soma_ea = 0;
    for (const janela of observacao.janelas) {
      const centro = (janela.inicio + observacao.W / 2) / observacao.taxa;
      const tau = _tau_do_pedaco2(analise.pedacos, centro);
      num += rc_no_lag(janela, tau) * Math.sqrt(janela.eg * janela.ea);
      soma_eg += janela.eg;
      soma_ea += janela.ea;
    }
    const den = Math.sqrt(soma_eg * soma_ea);
    if (den === 0) return 0;
    const sinal = analise.inverter ? -1 : 1;
    return sinal * num / den;
  }
  function escolher_receita(obs_dialogo, obs_energia, opcoes) {
    const o = opcoes?.custo_da_troca_s === void 0 ? {} : { custo_da_troca_s: opcoes.custo_da_troca_s };
    const a_d = segmentar(obs_dialogo, o);
    const a_e = segmentar(obs_energia, o);
    if (a_e.pedacos.length === 0) return "dialogo";
    if (a_d.pedacos.length === 0) return "energia";
    const s_d = soma_da_analise(obs_energia, a_d);
    const s_e = soma_da_analise(obs_energia, a_e);
    if (s_e > s_d + EMPATE_DE_RECEITA) return "energia";
    return "dialogo";
  }
  function _vizinho(outra, pedaco) {
    const meio = (pedaco.inicio_s + pedaco.fim_s) / 2;
    return outra.pedacos.find((o) => o.inicio_s <= meio && meio < o.fim_s);
  }
  function _leitura_que_vale(vizinho) {
    return vizinho.confianca !== "baixa" && vizinho.r_depois >= CONFIANCA_ALTA_R_MINIMO;
  }
  function _em_duvida(analise, outra, pedaco) {
    const vizinho = _vizinho(outra, pedaco);
    if (vizinho === void 0) return false;
    if (vizinho.motivo === MOTIVO_POLARIDADE) return true;
    return outra.inverter !== analise.inverter && _leitura_que_vale(vizinho);
  }
  function conferir_polaridade(analise, outra) {
    if (outra.pedacos.length === 0) return analise;
    const conferido = (pedaco) => {
      if (pedaco.confianca !== "alta" || pedaco.alinhado) return pedaco;
      if (!_em_duvida(analise, outra, pedaco)) return pedaco;
      return { ...pedaco, confianca: "media", motivo: MOTIVO_POLARIDADE };
    };
    return {
      ...analise,
      pedacos: analise.pedacos.map(conferido),
      unico: analise.unico === null ? null : conferido(analise.unico)
    };
  }
  var _RECEITAS_AUTO = [receita_de("dialogo"), receita_de("energia")];
  function _decidir_auto(obs_dialogo, obs_energia, opcoes) {
    const receita = escolher_receita(obs_dialogo, obs_energia, opcoes);
    if (receita === "energia") {
      return { observacao: obs_energia, receita, outra: () => obs_dialogo, testemunha: obs_dialogo };
    }
    return { observacao: obs_dialogo, receita, outra: () => obs_energia, testemunha: obs_energia };
  }
  function _medir_auto(guia, alvo, taxa, opcoes) {
    const [obs_dialogo, obs_energia] = observar_duas(guia, alvo, taxa, _RECEITAS_AUTO, opcoes);
    return _decidir_auto(obs_dialogo, obs_energia, opcoes);
  }
  function medir_fonte(guia, alvo, taxa, fonte = "auto", opcoes = {}) {
    if (fonte === "auto") return _medir_auto(guia, alvo, taxa, opcoes);
    if (fonte !== "dialogo" && fonte !== "energia") {
      throw new ErroDeMedicao(`fonte desconhecida: ${fonte}`);
    }
    const observacao = observar(guia, alvo, taxa, { ...opcoes, receita: fonte });
    const outra_receita2 = fonte === "dialogo" ? "energia" : "dialogo";
    return {
      observacao,
      receita: fonte,
      outra: () => observar(guia, alvo, taxa, { ...opcoes, receita: outra_receita2 })
    };
  }
  async function medir_fonte_assincrono(guia, alvo, taxa, ceder2, fonte = "auto", opcoes = {}) {
    if (fonte === "auto") {
      const [obs_dialogo, obs_energia] = await observar_duas_assincrono(
        guia,
        alvo,
        taxa,
        _RECEITAS_AUTO,
        ceder2,
        opcoes
      );
      return _decidir_auto(obs_dialogo, obs_energia, opcoes);
    }
    if (fonte !== "dialogo" && fonte !== "energia") {
      throw new ErroDeMedicao(`fonte desconhecida: ${fonte}`);
    }
    const observacao = await observar_assincrono(guia, alvo, taxa, ceder2, { ...opcoes, receita: fonte });
    const outra_receita2 = fonte === "dialogo" ? "energia" : "dialogo";
    return {
      observacao,
      receita: fonte,
      outra: () => observar(guia, alvo, taxa, { ...opcoes, receita: outra_receita2 })
    };
  }

  // core/fonte.ts
  var MOTIVO_DO_GRAVE = "ajuste tira grave da soma";
  var MOTIVO_TROCA_DE_RECEITA = "troca de receita";
  var MOTIVO_RECEITAS_DISCORDAM = "receitas discordam";
  var MOTIVO_POLARIDADE2 = "polaridade incerta";
  var MOTIVO_SEM_FALA2 = "sem fala em comum";
  var MOTIVO_CORTE_FORA = "corte fora de pausa";
  var REGRA_GRUPO = "grupo";
  var PASSA = "passa";
  var TROCA = "troca";
  var FICA = "fica";
  var SEM_GRAVE = "sem grave";
  var DIALOGO2 = "dialogo";
  var ENERGIA2 = "energia";
  var TOLERANCIA_DE_TAU = 2;
  function _receita(observacao) {
    return observacao.receita ?? "dialogo";
  }
  function _sem_grave(entrada, base) {
    return {
      analise: base,
      receita: _receita(entrada.observacao),
      observacao: entrada.observacao,
      desfecho: SEM_GRAVE,
      r_antes: 0,
      r_depois: 0
    };
  }
  function _parte(espectro, primeira, ultima) {
    const trecho = { ...espectro, janelas: espectro.janelas.slice(primeira, ultima + 1) };
    return parte_do_grave(trecho);
  }
  function _tem_grave(entrada, primeira, ultima) {
    if (entrada.regra === REGRA_GRUPO) {
      return _parte(entrada.alvo, primeira, ultima) >= PARTE_MINIMA_DO_GRAVE;
    }
    const do_ref = _parte(entrada.ref, primeira, ultima);
    const do_alvo = _parte(entrada.alvo, primeira, ultima);
    return do_ref >= PARTE_MINIMA_DO_GRAVE && do_alvo >= PARTE_MINIMA_DO_GRAVE;
  }
  function _pedacos(analise) {
    const pedacos = [];
    for (const pedaco of analise.pedacos) {
      pedacos.push([pedaco.inicio_s, pedaco.fim_s, pedaco.alinhado ? 0 : pedaco.tau]);
    }
    return pedacos;
  }
  function _r_do_candidato(entrada, analise, primeira, ultima) {
    const taus = taus_das_janelas(entrada.alvo, _pedacos(analise), entrada.inicio_s);
    const movido = deslocado(entrada.alvo, taus, analise.inverter);
    return r_do_grave(entrada.ref, movido, primeira, ultima);
  }
  function _motivo_invertido(motivo) {
    if (motivo === MOTIVO_SEM_FALA2 || motivo === MOTIVO_CORTE_FORA) return motivo;
    return MOTIVO_POLARIDADE2;
  }
  function _pedaco_invertido(pedaco) {
    return {
      ...pedaco,
      r_depois: -pedaco.r_depois,
      r_apoio: -pedaco.r_apoio,
      outra: null,
      confianca: pedaco.confianca === "alta" ? "media" : pedaco.confianca,
      motivo: _motivo_invertido(pedaco.motivo)
    };
  }
  function _candidato_invertido(analise) {
    const unico = analise.unico;
    if (unico === null || unico.r_depois >= 0) return null;
    if (analise.pedacos.some((pedaco) => pedaco.alinhado)) return null;
    const pedacos = analise.pedacos.map((pedaco) => _pedaco_invertido(pedaco));
    return { ...analise, pedacos, unico: _pedaco_invertido(unico), inverter: !analise.inverter };
  }
  function _empatou(base) {
    return base.pedacos.some((pedaco) => pedaco.motivo === MOTIVO_POLARIDADE2 && pedaco.outra !== null);
  }
  function _empate(entrada, base, primeira, ultima) {
    if (!_empatou(base)) return base;
    const opcoes = {
      ...entrada.opcoes,
      polaridade: base.inverter ? "normal" : "invertida"
    };
    const contraria = segmentar(entrada.observacao, opcoes);
    if (contraria.pedacos.length === 0) return base;
    const r_contraria = _r_do_candidato(entrada, contraria, primeira, ultima);
    const r_base = _r_do_candidato(entrada, base, primeira, ultima);
    if (r_contraria > r_base) return contraria;
    return base;
  }
  function _candidatos_da_analise(analise, observacao, base_indice) {
    const receita = _receita(observacao);
    const lista = [{ analise, receita, observacao, indice: base_indice }];
    const invertido = _candidato_invertido(analise);
    if (invertido !== null) {
      lista.push({ analise: invertido, receita, observacao, indice: base_indice + 1 });
    }
    return lista;
  }
  function _testar_candidatos(entrada, ctx, lista) {
    for (const candidato of lista) {
      const r = _r_do_candidato(entrada, candidato.analise, ctx.primeira, ctx.ultima);
      if (r >= ctx.r_antes - MARGEM_DO_GRAVE) return _sugestao(candidato, ctx.r_antes, r);
    }
    return null;
  }
  function _preparar_sugestao(entrada, base) {
    const janelas = janelas_do_intervalo(entrada.alvo, entrada.inicio_s, entrada.fim_s);
    if (base.pedacos.length === 0 || janelas === null) return _sem_grave(entrada, base);
    const [primeira, ultima] = janelas;
    if (!_tem_grave(entrada, primeira, ultima)) return _sem_grave(entrada, base);
    const escolhida = _empate(entrada, base, primeira, ultima);
    const r_antes = r_do_grave(entrada.ref, entrada.alvo, primeira, ultima);
    return { escolhida, primeira, ultima, r_antes };
  }
  function _finalizar_com_outra(entrada, ctx, outra) {
    if (outra === null) return _fica(entrada, ctx.escolhida, ctx.r_antes);
    const analise = segmentar(outra, entrada.opcoes);
    if (analise.pedacos.length === 0) return _fica(entrada, ctx.escolhida, ctx.r_antes);
    const secundarios = _candidatos_da_analise(analise, outra, 2);
    return _testar_candidatos(entrada, ctx, secundarios) ?? _fica(entrada, ctx.escolhida, ctx.r_antes);
  }
  function _sugestao(candidato, r_antes, r) {
    return {
      analise: candidato.analise,
      receita: candidato.receita,
      observacao: candidato.observacao,
      desfecho: candidato.indice === 0 ? PASSA : TROCA,
      r_antes,
      r_depois: r
    };
  }
  function _fica(entrada, base, r_antes) {
    const origem = base.unico ?? base.pedacos[0];
    const pedaco = {
      ...origem,
      inicio_s: 0,
      fim_s: base.duracao_s,
      // Alta vira media: a sessao so marca para aplicar o pedaco de confianca
      // alta, e este vai para revisao.
      confianca: origem.confianca === "alta" ? "media" : origem.confianca,
      motivo: MOTIVO_DO_GRAVE,
      alinhado: false,
      sem_pausa: false,
      outra: null,
      r_depois: r_antes
    };
    return {
      analise: { ...base, pedacos: [pedaco], unico: pedaco, inverter: false },
      receita: _receita(entrada.observacao),
      observacao: entrada.observacao,
      desfecho: FICA,
      r_antes,
      r_depois: r_antes
    };
  }
  function regras_da_ponte(sugestao, receita_base, dialogo) {
    if (sugestao.desfecho === TROCA && sugestao.receita !== receita_base) {
      return _rebaixar(sugestao, MOTIVO_TROCA_DE_RECEITA);
    }
    if (!_e_energia_a_medir(sugestao)) return sugestao;
    if (dialogo === null) return _rebaixar(sugestao, MOTIVO_RECEITAS_DISCORDAM);
    const do_dialogo = _primeiro_desalinhado(dialogo);
    const do_ajuste = _primeiro_desalinhado(sugestao.analise);
    if (do_dialogo === null || do_ajuste === null) return _rebaixar(sugestao, MOTIVO_RECEITAS_DISCORDAM);
    const longe = Math.abs(do_dialogo.tau - do_ajuste.tau) > TOLERANCIA_DE_TAU;
    if (longe || dialogo.inverter !== sugestao.analise.inverter) {
      return _rebaixar(sugestao, MOTIVO_RECEITAS_DISCORDAM);
    }
    return sugestao;
  }
  function _rebaixar(sugestao, motivo) {
    const rebaixar = (pedaco) => pedaco.confianca === "alta" ? { ...pedaco, confianca: "media", motivo } : pedaco;
    const unico = sugestao.analise.unico === null ? null : rebaixar(sugestao.analise.unico);
    const pedacos = sugestao.analise.pedacos.map(rebaixar);
    return { ...sugestao, analise: { ...sugestao.analise, pedacos, unico } };
  }
  function _primeiro_desalinhado(analise) {
    for (const pedaco of analise.pedacos) {
      if (!pedaco.alinhado) return pedaco;
    }
    return null;
  }
  function _e_energia_a_medir(sugestao) {
    if (sugestao.receita !== ENERGIA2) return false;
    if (sugestao.desfecho !== PASSA && sugestao.desfecho !== SEM_GRAVE) return false;
    return sugestao.analise.pedacos.some((pedaco) => !pedaco.alinhado && pedaco.confianca === "alta");
  }
  function _dialogo_da_entrada(entrada) {
    if (_receita(entrada.observacao) === DIALOGO2) return entrada.observacao;
    const testemunha = entrada.testemunha;
    if (testemunha !== void 0 && _receita(testemunha) === DIALOGO2) return testemunha;
    return null;
  }
  function _outra_do_dialogo(medida) {
    if (medida === null) return null;
    return _receita(medida) === DIALOGO2 ? medida : null;
  }
  function _analise_do_dialogo(entrada, outra) {
    const observacao = _dialogo_da_entrada(entrada) ?? _outra_do_dialogo(outra());
    if (observacao === null) return null;
    return segmentar(observacao, entrada.opcoes);
  }
  async function _analise_do_dialogo_async(entrada, outra) {
    const observacao = _dialogo_da_entrada(entrada) ?? _outra_do_dialogo(await outra());
    if (observacao === null) return null;
    return segmentar(observacao, entrada.opcoes);
  }
  function _outra_memoizada(outra) {
    let medido = null;
    return () => {
      if (medido === null) medido = { valor: outra() };
      return medido.valor;
    };
  }
  function _outra_memoizada_assincrona(outra) {
    let promessa = null;
    return () => {
      promessa ??= outra();
      return promessa;
    };
  }
  function _regras_ligadas(entrada) {
    return entrada.opcoes.regras_da_ponte !== false;
  }
  function _com_regras_da_ponte(entrada, sugestao, outra) {
    if (!_regras_ligadas(entrada)) return sugestao;
    const dialogo = _e_energia_a_medir(sugestao) ? _analise_do_dialogo(entrada, outra) : null;
    return regras_da_ponte(sugestao, _receita(entrada.observacao), dialogo);
  }
  async function _com_regras_da_ponte_assincrono(entrada, sugestao, outra) {
    if (!_regras_ligadas(entrada)) return sugestao;
    const dialogo = _e_energia_a_medir(sugestao) ? await _analise_do_dialogo_async(entrada, outra) : null;
    return regras_da_ponte(sugestao, _receita(entrada.observacao), dialogo);
  }
  function sugerir(entrada) {
    const outra = _outra_memoizada(entrada.outra);
    const sugestao = _decidir(entrada, outra);
    return _com_regras_da_ponte(entrada, sugestao, outra);
  }
  function _decidir(entrada, outra) {
    const base = segmentar(entrada.observacao, entrada.opcoes);
    const ctx = _preparar_sugestao(entrada, base);
    if ("desfecho" in ctx) return _com_testemunha(entrada, ctx);
    const iniciais = _candidatos_da_analise(ctx.escolhida, entrada.observacao, 0);
    const achou = _testar_candidatos(entrada, ctx, iniciais);
    if (achou !== null) return _com_testemunha(entrada, achou);
    return _com_testemunha(entrada, _finalizar_com_outra(entrada, ctx, outra()));
  }
  function _com_testemunha(entrada, sugestao) {
    if (entrada.testemunha === void 0 || entrada.opcoes.polaridade !== void 0) return sugestao;
    const outra = sugestao.observacao === entrada.observacao ? entrada.testemunha : entrada.observacao;
    const analise = conferir_polaridade(sugestao.analise, segmentar(outra, entrada.opcoes));
    return { ...sugestao, analise };
  }
  async function sugerir_assincrono(entrada) {
    const outra = _outra_memoizada_assincrona(entrada.outra);
    const sugestao = await _decidir_assincrono(entrada, outra);
    return _com_regras_da_ponte_assincrono(entrada, sugestao, outra);
  }
  async function _decidir_assincrono(entrada, outra) {
    const base = segmentar(entrada.observacao, entrada.opcoes);
    const ctx = _preparar_sugestao(entrada, base);
    if ("desfecho" in ctx) return _com_testemunha(entrada, ctx);
    const iniciais = _candidatos_da_analise(ctx.escolhida, entrada.observacao, 0);
    const achou = _testar_candidatos(entrada, ctx, iniciais);
    if (achou !== null) return _com_testemunha(entrada, achou);
    return _com_testemunha(entrada, _finalizar_com_outra(entrada, ctx, await outra()));
  }

  // ara/motor-cpp.ts
  async function carregar_regras_novas(criar, reserva) {
    const modulo = await criar();
    const motor = new modulo.Motor();
    return (entrada, guia, alvo, taxa, fonte) => {
      let erro;
      try {
        const resposta = motor.sugerir_com_regras(entrada, guia, alvo, taxa, fonte);
        if (!("erro" in resposta)) return resposta;
        erro = resposta.erro;
      } catch (excecao) {
        erro = excecao;
      }
      console.error("PhaseSlip: o motor C++ falhou no clip; fica o motor TS", erro);
      return reserva(entrada);
    };
  }
  var motor_pendente;
  function motor_cpp_dos_apps() {
    if (motor_pendente !== void 0) return motor_pendente;
    motor_pendente = (async () => {
      try {
        const modulo = await Promise.resolve().then(() => (init_phaseslip(), phaseslip_exports));
        const criar = modulo.default;
        return await carregar_regras_novas(criar, sugerir);
      } catch (erro) {
        console.error(`PhaseSlip: o motor C++ nao carregou (${erro}); o app fica no motor TS`);
        return void 0;
      }
    })();
    return motor_pendente;
  }

  // live/textos-host.ts
  var EN = {
    "menu": "Align phase",
    "menu.phaseslip": "PhaseSlip",
    "menu.lote": "Align phase in batch",
    "menu.relato": "PhaseSlip: Report a problem",
    "janela.titulo": "PHASESLIP",
    "janela.ok": "OK",
    "progresso.preparando": "Preparing the panel",
    "progresso.aplicando": "Applying the alignment to the clips...",
    "progresso.calculando": "Calculating: long clips can take a while, please wait",
    "progresso.calculando_clip": "Calculating clip {i} of {n}: about {tempo} left",
    "progresso.atualizando": "Updating the tracks",
    "progresso.andamento": "Checking the tempo of the passage",
    "progresso.lendo": "Preparing the panel: reading {faixa}, {i} of {n}",
    "progresso.lendo_juntas": "Preparing the panel: reading {n} tracks in one pass",
    "progresso.renderizando": "Rendering {faixa}",
    "progresso.espera": "Live is still preparing the audio (wait for its loading bar): {valor}",
    "progresso.reiniciar": "Live has refused the audio for {valor}. If its loading bar is gone, save the Set and restart Live",
    "aviso.sessao_unica": "A PhaseSlip panel is already open: close it before starting another.",
    "aviso.nada_aplicado": "Nothing was applied: {motivo}.",
    "aviso.set_mudado": "The Set was already changed: check the clips and use Undo in Live. The failure was: {motivo}.",
    "aviso.aplicado_sem_atualizar": "Applied in the Set, but the panel could not refresh the tracks: {motivo}. The waveforms still show the audio from before Apply.",
    "aviso.aplicado_atualizacao_cancelada": "Applied in the Set. The refresh of the tracks was cancelled: the waveforms still show the audio from before Apply.",
    "aviso.mais_falhas": "and {n} more clips were not changed.",
    "aviso.nomes_e_mais": "{nome} and {n} more",
    "restauracao.nao_restaurado": "not restored: {propriedades}",
    "propriedade.gain": "gain",
    "propriedade.cor": "color",
    "propriedade.mudo": "mute",
    "propriedade.nome": "name",
    "propriedade.regiao": "loop region",
    "aviso.conferencia_um": "1 segment left unchanged because it could not be reliably aligned",
    "aviso.conferencia": "{n} segments left unchanged because they could not be reliably aligned",
    "erro.conferencia": "final check failed",
    "recusa.duas_tracks": "Select the passage on at least two tracks.",
    "recusa.andamento": "The tempo of the Set is not available.",
    "recusa.vazio": "The selected passage is empty: the start does not come before the end.",
    "recusa.quinze_minutos": "Select up to 15 minutes.",
    "recusa.remote_script": "The PhaseSlip Remote Script does not answer: the panel measures, but does not apply.",
    "recusa.remote_script_lote": "The PhaseSlip Remote Script does not answer: the batch needs it to apply.",
    "recusa.taxas": "The tracks of the passage have different sample rates.",
    "recusa.andamento_muda": "The tempo changes inside the passage: the panel only measures a constant tempo.",
    "erro.render": "Live did not release the render of track {faixa}{motivo}. If the loading bar is still running, wait for it to finish and try again",
    "erro.render_cancelado": "render cancelled",
    "erro.aplicacao": "the apply failed: {motivo}",
    "erro.nao_audio": "track {n} is not an audio track",
    "erro.sem_motivo": "Live refused without giving a reason",
    "preparo.remote_script_corrigir": "To fix: run the kit installer, choose PhaseSlip in Preferences > Link, Tempo & MIDI > Control Surface, and restart Live.",
    "preparo.warp_um": "1 clip has Warp on ({faixas}): PhaseSlip does not align warped clips. Turning Warp off plays a stretched clip at its original speed.",
    "preparo.warp": "{n} clips have Warp on ({faixas}): PhaseSlip does not align warped clips. Turning Warp off plays a stretched clip at its original speed.",
    "preparo.loop_um": "1 clip has Loop on ({faixas}): PhaseSlip does not align looped clips. Turning Loop off plays the clip once, without repeating; Warp is turned off too if it is on.",
    "preparo.loop": "{n} clips have Loop on ({faixas}): PhaseSlip does not align looped clips. Turning Loop off plays each clip once, without repeating; Warp is turned off too if it is on.",
    "preparo.desligar_loop": "Turn Loop off and continue",
    "preparo.desligar_warp": "Turn Warp off and continue",
    "preparo.continuar_sem": "Continue without them",
    "preparo.so_medir": "Measure only",
    "preparo.cancelar": "Cancel"
  };
  var PT = {
    "menu": "Alinhar fase",
    "menu.phaseslip": "PhaseSlip",
    "menu.lote": "Alinhar fase em lote",
    "menu.relato": "PhaseSlip: Relatar um problema",
    "janela.titulo": "PHASESLIP",
    "janela.ok": "OK",
    "progresso.preparando": "Preparando o painel",
    "progresso.aplicando": "Aplicando o alinhamento nos clips...",
    "progresso.calculando": "Calculando: clip longo pode demorar, aguarde",
    "progresso.calculando_clip": "Calculando clip {i} de {n}: faltam uns {tempo}",
    "progresso.atualizando": "Atualizando as tracks",
    "progresso.andamento": "Conferindo o andamento do trecho",
    "progresso.lendo": "Preparando o painel: lendo {faixa}, {i} de {n}",
    "progresso.lendo_juntas": "Preparando o painel: lendo {n} tracks de uma vez",
    "progresso.renderizando": "Renderizando {faixa}",
    "progresso.espera": "O Live ainda prepara o \xE1udio (espere a barra de carregamento dele): {valor}",
    "progresso.reiniciar": "O Live recusa o \xE1udio h\xE1 {valor}. Se a barra de carregamento dele j\xE1 sumiu, salve o Set e reinicie o Live",
    "aviso.sessao_unica": "J\xE1 h\xE1 um painel do PhaseSlip aberto: feche-o antes de come\xE7ar outro.",
    "aviso.nada_aplicado": "Nada foi aplicado: {motivo}.",
    "aviso.set_mudado": "O Set j\xE1 foi mudado: olhe os clips e use o Undo do Live. A falha foi: {motivo}.",
    "aviso.aplicado_sem_atualizar": "Aplicado no Set, mas o painel n\xE3o conseguiu atualizar as tracks: {motivo}. As formas de onda ainda mostram o \xE1udio de antes do Apply.",
    "aviso.aplicado_atualizacao_cancelada": "Aplicado no Set. A atualiza\xE7\xE3o das tracks foi cancelada: as formas de onda ainda mostram o \xE1udio de antes do Apply.",
    "aviso.mais_falhas": "e mais {n} clips n\xE3o foram mudados.",
    "aviso.nomes_e_mais": "{nome} e mais {n}",
    "restauracao.nao_restaurado": "n\xE3o restaurado: {propriedades}",
    "propriedade.gain": "ganho",
    "propriedade.cor": "cor",
    "propriedade.mudo": "mudo",
    "propriedade.nome": "nome",
    "propriedade.regiao": "regi\xE3o do loop",
    "aviso.conferencia_um": "1 segmento sem alinhamento confi\xE1vel, mantido",
    "aviso.conferencia": "{n} segmentos sem alinhamento confi\xE1vel, mantidos",
    "erro.conferencia": "falha na confer\xEAncia final",
    "recusa.duas_tracks": "Selecione o trecho em pelo menos duas tracks.",
    "recusa.andamento": "O andamento do Set n\xE3o est\xE1 dispon\xEDvel.",
    "recusa.vazio": "O trecho da sele\xE7\xE3o est\xE1 vazio: o in\xEDcio n\xE3o vem antes do fim.",
    "recusa.quinze_minutos": "Selecione at\xE9 15 minutos.",
    "recusa.remote_script": "O Remote Script PhaseSlip n\xE3o responde: o painel mede, mas n\xE3o aplica.",
    "recusa.remote_script_lote": "O Remote Script PhaseSlip n\xE3o responde: o lote precisa dele para aplicar.",
    "recusa.taxas": "As faixas do trecho t\xEAm taxas de amostragem diferentes.",
    "recusa.andamento_muda": "O trecho muda de andamento: o painel s\xF3 mede andamento constante.",
    "erro.render": "o Live n\xE3o liberou o render da faixa {faixa}{motivo}. Se a barra de carregamento ainda corre, espere ela terminar e tente de novo",
    "erro.render_cancelado": "render cancelado",
    "erro.aplicacao": "a aplica\xE7\xE3o falhou: {motivo}",
    "erro.nao_audio": "a faixa {n} n\xE3o \xE9 uma faixa de \xE1udio",
    "erro.sem_motivo": "o Live recusou sem dizer o motivo",
    "preparo.remote_script_corrigir": "Para corrigir: rode o instalador do kit, escolha PhaseSlip em Prefer\xEAncias > Link, Tempo & MIDI > Control Surface e reinicie o Live.",
    "preparo.warp_um": "1 clip est\xE1 com Warp ligado ({faixas}): o PhaseSlip n\xE3o alinha clips com Warp. Desligar o Warp toca o clip esticado na velocidade original.",
    "preparo.warp": "{n} clips est\xE3o com Warp ligado ({faixas}): o PhaseSlip n\xE3o alinha clips com Warp. Desligar o Warp toca o clip esticado na velocidade original.",
    "preparo.loop_um": "1 clip est\xE1 com Loop ligado ({faixas}): o PhaseSlip n\xE3o alinha clips em loop. Desligar o Loop toca o clip uma vez, sem repetir; o Warp tamb\xE9m \xE9 desligado, se estiver ligado.",
    "preparo.loop": "{n} clips est\xE3o com Loop ligado ({faixas}): o PhaseSlip n\xE3o alinha clips em loop. Desligar o Loop toca cada clip uma vez, sem repetir; o Warp tamb\xE9m \xE9 desligado, se estiver ligado.",
    "preparo.desligar_loop": "Desligar Loop e continuar",
    "preparo.desligar_warp": "Desligar Warp e continuar",
    "preparo.continuar_sem": "Continuar sem eles",
    "preparo.so_medir": "S\xF3 medir",
    "preparo.cancelar": "Cancelar"
  };
  var CHAVES = Object.keys(EN);
  var LUGAR = /\{([a-z_]+)\}/g;
  function th(idioma2, chave, valores) {
    const base = idioma2 === "pt" ? PT[chave] : EN[chave];
    if (valores === void 0) return base;
    return base.replace(LUGAR, (achado, nome) => {
      const valor = valores[nome];
      return valor === void 0 ? achado : String(valor);
    });
  }

  // live/andamento.ts
  var FOLGA_RENDER_S = 0.05;
  var FOLGA_RENDER_FRACAO = 1e-3;
  function folga_do_render(segundos) {
    return FOLGA_RENDER_S + segundos * FOLGA_RENDER_FRACAO;
  }

  // live/motivos-remoto.ts
  function inteiro(codigo, en, pt) {
    return { codigo, inteiro: true, en, pt };
  }
  function comeco(codigo, en, pt) {
    return { codigo, inteiro: false, en, pt };
  }
  var MOTIVOS_DO_LOTE_REMOTO = [
    comeco("o Live recusou a regiao do clip", "Live refused the region of the clip", "o Live recusou a regi\xE3o do clip"),
    inteiro("sem os campos de regiao no clip", "the clip does not expose its region fields", "o clip n\xE3o tem os campos de regi\xE3o"),
    inteiro("a regiao gravada nao foi confirmada", "the written region was not confirmed", "a regi\xE3o gravada n\xE3o foi confirmada"),
    comeco("o Live recusou a leitura do nome", "Live refused to read the name", "o Live recusou a leitura do nome"),
    comeco("o Live recusou o nome do clip", "Live refused the name of the clip", "o Live recusou o nome do clip"),
    comeco("o clip nao expoe o nome", "the clip does not expose its name", "o clip n\xE3o exp\xF5e o nome"),
    inteiro(
      "a cor informada nao e um inteiro valido",
      "the color sent is not a valid integer",
      "a cor informada n\xE3o \xE9 um inteiro v\xE1lido"
    ),
    inteiro("a cor gravada nao foi confirmada", "the written color was not confirmed", "a cor gravada n\xE3o foi confirmada"),
    comeco("o Live recusou a cor", "Live refused the color", "o Live recusou a cor"),
    inteiro("o mute gravado nao foi confirmado", "the written mute was not confirmed", "o mute gravado n\xE3o foi confirmado"),
    comeco("o Live recusou o mute", "Live refused the mute", "o Live recusou o mute"),
    comeco("o Live recusou o gain", "Live refused the gain", "o Live recusou o gain"),
    inteiro("o gain gravado nao foi confirmado", "the written gain was not confirmed", "o gain gravado n\xE3o foi confirmado"),
    comeco("item invalido", "invalid item", "item inv\xE1lido"),
    inteiro(
      "lista de itens ausente ou vazia na mensagem",
      "the message has no list of items",
      "a mensagem n\xE3o tem a lista de itens"
    )
  ];
  var MOTIVOS_DA_RECEITA = [
    inteiro(
      "o Remote Script instalado e de versao antiga: atualize e reinicie o Live",
      "the installed Remote Script is an old version: update it and restart Live",
      "o Remote Script instalado \xE9 de vers\xE3o antiga: atualize e reinicie o Live"
    ),
    inteiro(
      "o Remote Script nao devolveu o arquivo recortado",
      "the Remote Script did not return the trimmed file",
      "o Remote Script n\xE3o devolveu o arquivo recortado"
    ),
    inteiro(
      "em warped, loop_start e beat e nao segundo",
      "in Warp mode the clip region is in beats, not seconds",
      "em warp, a regi\xE3o do clip \xE9 em beats e n\xE3o em segundos"
    ),
    inteiro(
      "o slip nao pode mexer nos limites do loop",
      "the slip cannot move the loop limits",
      "o slip n\xE3o pode mexer nos limites do loop"
    ),
    inteiro("clip com duracao invalida", "the clip has an invalid length", "clip com dura\xE7\xE3o inv\xE1lida"),
    inteiro("taxa de amostragem invalida", "invalid sample rate", "taxa de amostragem inv\xE1lida"),
    inteiro("andamento invalido", "invalid tempo", "andamento inv\xE1lido"),
    inteiro("deslocamento de amostras invalido", "invalid sample offset", "deslocamento de amostras inv\xE1lido")
  ];
  var MOTIVO_INVERSAO_SO_WAV = "inversao recusada: a midia do clip nao e WAV";
  var MOTIVOS_DO_REMOTO = [
    inteiro("sem o campo", "the clip does not expose this field", "o clip n\xE3o tem esse campo"),
    inteiro("mensagem JSON invalida", "invalid JSON message", "mensagem JSON inv\xE1lida"),
    inteiro(
      "faixa ou start_time do clip ausente na mensagem",
      "the message lacks the track or the clip start",
      "falta a faixa ou o in\xEDcio do clip na mensagem"
    ),
    comeco("clip nao encontrado na faixa", "clip not found on track", "clip n\xE3o encontrado na faixa"),
    inteiro("via 2 sem fator de beat", "path 2 without a beat factor", "via 2 sem fator de beat"),
    comeco("o recorte falhou", "the trim failed", "o recorte falhou"),
    comeco("erro de arquivo no recorte", "file error in the trim", "erro de arquivo no recorte"),
    comeco(
      "nao foi possivel ler ou gravar o arquivo",
      "could not read or write the file",
      "n\xE3o foi poss\xEDvel ler ou gravar o arquivo"
    ),
    comeco(
      "nao foi possivel apagar o arquivo invertido",
      "could not delete the inverted file",
      "n\xE3o foi poss\xEDvel apagar o arquivo invertido"
    ),
    comeco("formato de audio nao suportado", "audio format not supported", "formato de \xE1udio n\xE3o suportado"),
    inteiro("arquivo de origem inexistente", "the source file does not exist", "o arquivo de origem n\xE3o existe"),
    inteiro(
      "arquivo RF64: esse container nao e lido aqui",
      "RF64 file: this container is not read here",
      "arquivo RF64: esse container n\xE3o \xE9 lido aqui"
    ),
    inteiro("arquivo nao e um RIFF/WAVE", "the file is not RIFF/WAVE", "o arquivo n\xE3o \xE9 RIFF/WAVE"),
    inteiro(
      MOTIVO_INVERSAO_SO_WAV,
      "not changed: the polarity must be inverted, and PhaseSlip inverts only WAV files. Convert the file to WAV, or use a copy with the polarity already inverted, and analyze again",
      "n\xE3o alterado: a polaridade precisa ser invertida, e o PhaseSlip s\xF3 inverte arquivos WAV. Converta o arquivo para WAV, ou use uma c\xF3pia j\xE1 com a polaridade invertida, e analise de novo"
    ),
    inteiro("chunk truncado no arquivo", "truncated chunk in the file", "chunk truncado no arquivo"),
    inteiro(
      "o arquivo de origem encolheu durante a inversao",
      "the source file shrank during the inversion",
      "o arquivo de origem encolheu durante a invers\xE3o"
    ),
    inteiro(
      "o arquivo de origem encolheu durante o recorte",
      "the source file shrank during the trim",
      "o arquivo de origem encolheu durante o recorte"
    ),
    inteiro(
      "intervalo de recorte vazio ou fora do arquivo",
      "the trim range is empty or outside the file",
      "intervalo de recorte vazio ou fora do arquivo"
    ),
    comeco("chunk fmt truncado", "truncated fmt chunk", "chunk fmt truncado"),
    comeco("chunk fmt ausente", "missing fmt chunk", "chunk fmt ausente"),
    inteiro("chunk data ausente no arquivo", "the file has no data chunk", "o arquivo n\xE3o tem chunk data"),
    inteiro("chunk data duplicado no arquivo", "the file has two data chunks", "o arquivo tem dois chunks data"),
    inteiro("chunk data ausente", "the file has no data chunk", "o arquivo n\xE3o tem chunk data"),
    inteiro("chunk data duplicado", "the file has two data chunks", "o arquivo tem dois chunks data"),
    inteiro(
      "chunk data com quadro incompleto",
      "the data chunk ends in an incomplete frame",
      "o chunk data termina num quadro incompleto"
    ),
    inteiro(
      "o arquivo recortado passa do limite RIFF",
      "the trimmed file would exceed the RIFF size limit",
      "o arquivo recortado passa do limite RIFF"
    ),
    inteiro(
      "arquivo de origem ausente na mensagem",
      "the message lacks the source file",
      "falta o arquivo de origem na mensagem"
    ),
    comeco("intervalo de recorte invalido", "invalid trim range", "intervalo de recorte inv\xE1lido"),
    inteiro("cabecalho fmt inconsistente", "inconsistent fmt header", "cabe\xE7alho fmt inconsistente"),
    inteiro("folga negativa nao permitida", "negative handle not allowed", "folga negativa n\xE3o permitida"),
    ...MOTIVOS_DO_LOTE_REMOTO,
    ...MOTIVOS_DA_RECEITA
  ];

  // live/motivos.ts
  var MOTIVO_POLARIDADE_NAO_INVERTIDA = "polaridade nao invertida: o PhaseSlip so inverte midia WAV";
  var MOTIVO_FORMATO_DO_LUNA = "formato_nao_inverte";
  function inversao_recusada(motivo) {
    return motivo === MOTIVO_INVERSAO_SO_WAV || motivo === MOTIVO_FORMATO_DO_LUNA;
  }
  var MOTIVOS_DO_PAINEL = [
    {
      codigo: "sem fala em comum",
      inteiro: true,
      en: "no common signal",
      pt: "sem sinal em comum"
    },
    {
      codigo: "warp ligado: desligue no clip e abra o painel de novo",
      inteiro: true,
      en: "Warp is on: turn it off on the clip and open the panel again",
      pt: "warp ligado: desligue no clip e abra o painel de novo"
    },
    {
      codigo: "loop ligado: desligue no clip e abra o painel de novo",
      inteiro: true,
      en: "Loop is on: turn it off on the clip and open the panel again",
      pt: "loop ligado: desligue no clip e abra o painel de novo"
    },
    {
      codigo: "warp ligado na l\xEDder",
      inteiro: true,
      en: "Warp is on in the reference",
      pt: "warp ligado na refer\xEAncia"
    },
    {
      codigo: "clip desativado",
      inteiro: true,
      en: "clip deactivated",
      pt: "clip desativado"
    },
    {
      codigo: "clip desconhecido",
      inteiro: true,
      en: "unknown clip",
      pt: "clip desconhecido"
    },
    {
      codigo: "clip ja aplicado",
      inteiro: true,
      en: "clip already applied",
      pt: "clip j\xE1 aplicado"
    },
    {
      codigo: "clip com warp ligado",
      inteiro: false,
      en: "clip with Warp on",
      pt: "clip com warp ligado"
    },
    {
      codigo: "clip com loop ligado",
      inteiro: false,
      en: "clip with Loop on",
      pt: "clip com loop ligado"
    },
    {
      codigo: "clip nao e de audio",
      inteiro: true,
      en: "not an audio clip",
      pt: "o clip n\xE3o \xE9 de \xE1udio"
    },
    {
      codigo: "a faixa nao e de audio",
      inteiro: true,
      en: "the track is not an audio track",
      pt: "a faixa n\xE3o \xE9 de \xE1udio"
    },
    {
      codigo: "o deslocamento e maior que o clip",
      inteiro: true,
      en: "the slip is longer than the clip",
      pt: "o deslocamento \xE9 maior que o clip"
    },
    {
      codigo: "o clip sumiu do Set",
      inteiro: false,
      en: "the clip is gone from the Set",
      pt: "o clip sumiu do Set"
    },
    {
      codigo: "clip restaurado sem fades, com passos de desfazer a mais",
      inteiro: false,
      en: "not applied: the clip was put back without its fades, and Undo may take extra steps",
      pt: "clip restaurado sem fades, com passos de desfazer a mais"
    },
    {
      codigo: "clip restaurado sem fades",
      inteiro: false,
      en: "not applied: the clip was put back without its fades",
      pt: "clip restaurado sem fades"
    },
    {
      codigo: "clip restaurado",
      inteiro: false,
      en: "not applied: the clip was put back as it was",
      pt: "clip restaurado"
    },
    {
      codigo: "clip recortado, mas o lote final nao voltou",
      inteiro: false,
      en: "clip rebuilt, but the final batch did not come back",
      pt: "clip recortado, mas o lote final n\xE3o voltou"
    },
    {
      codigo: "sem handle: o conteudo comecaria antes do inicio do arquivo",
      inteiro: true,
      en: "no handle: the content would start before the beginning of the file",
      pt: "sem handle: o conte\xFAdo come\xE7aria antes do in\xEDcio do arquivo"
    },
    {
      codigo: "sem handle: o conteudo passaria do fim do arquivo",
      inteiro: true,
      en: "no handle: the content would pass the end of the file",
      pt: "sem handle: o conte\xFAdo passaria do fim do arquivo"
    },
    {
      codigo: "o Live recusou o valor",
      inteiro: false,
      en: "Live refused the value",
      pt: "o Live recusou o valor"
    },
    {
      codigo: "o valor gravado nao foi confirmado; clip restaurado",
      inteiro: true,
      en: "the written value was not confirmed; clip restored",
      pt: "o valor gravado n\xE3o foi confirmado; clip restaurado"
    },
    {
      codigo: "o nome gravado nao foi confirmado",
      inteiro: true,
      en: "the written name was not confirmed",
      pt: "o nome gravado n\xE3o foi confirmado"
    },
    {
      codigo: "a regiao do clip trocado nao foi restaurada",
      inteiro: true,
      en: "the region of the swapped clip was not restored",
      pt: "a regi\xE3o do clip trocado n\xE3o foi restaurada"
    },
    {
      codigo: "o Remote Script nao devolveu o resultado do item",
      inteiro: true,
      en: "the Remote Script did not return the result of the item",
      pt: "o Remote Script n\xE3o devolveu o resultado do item"
    },
    {
      codigo: "o Remote Script nao devolveu o resultado de todos os itens do lote",
      inteiro: true,
      en: "the Remote Script did not return the result of every item of the batch",
      pt: "o Remote Script n\xE3o devolveu o resultado de todos os itens do lote"
    },
    {
      codigo: "o Remote Script nao devolveu o resultado do lote",
      inteiro: true,
      en: "the Remote Script did not return the result of the batch",
      pt: "o Remote Script n\xE3o devolveu o resultado do lote"
    },
    {
      codigo: "o clip mudou desde a analise",
      inteiro: true,
      en: "the clip changed after the analysis; analyze again",
      pt: "o clip mudou depois da an\xE1lise; analise de novo"
    },
    {
      codigo: "o Remote Script nao devolveu o arquivo invertido",
      inteiro: true,
      en: "the Remote Script did not return the inverted file",
      pt: "o Remote Script n\xE3o devolveu o arquivo invertido"
    },
    {
      codigo: "o slip falhou",
      inteiro: true,
      en: "the slip failed",
      pt: "o slip falhou"
    },
    {
      codigo: "a inversao falhou",
      inteiro: false,
      en: "the inversion failed",
      pt: "a invers\xE3o falhou"
    },
    {
      codigo: "a sondagem falhou",
      inteiro: true,
      en: "the probe failed",
      pt: "a sondagem falhou"
    },
    {
      codigo: "inversao cancelada; nada ficou na pasta",
      inteiro: true,
      en: "inversion cancelled; nothing was left in the folder",
      pt: "invers\xE3o cancelada; nada ficou na pasta"
    },
    {
      codigo: "erro na operacao",
      inteiro: false,
      en: "error in the operation",
      pt: "erro na opera\xE7\xE3o"
    },
    {
      codigo: "o render foi cancelado no Live: nada foi escrito",
      inteiro: true,
      en: "the render was canceled in Live: nothing was written",
      pt: "o render foi cancelado no Live: nada foi escrito"
    },
    {
      codigo: "o andamento muda no trecho: nada foi escrito",
      inteiro: true,
      en: "the tempo changes inside the passage: nothing was written; select a part with a constant tempo",
      pt: "o andamento muda no trecho: nada foi escrito; selecione uma parte com andamento constante"
    },
    {
      codigo: "o trecho muda de andamento: a divisao e recusada",
      inteiro: true,
      en: "the tempo changes inside the passage: the split is refused",
      pt: "o trecho muda de andamento: a divis\xE3o \xE9 recusada"
    },
    {
      codigo: "o atraso nao muda dentro do clip: nao ha corte",
      inteiro: true,
      en: "the delay does not change inside the clip: there is no cut",
      pt: "o atraso n\xE3o muda dentro do clip: n\xE3o h\xE1 corte"
    },
    {
      codigo: "os cortes estao fora do clip: nao ha corte",
      inteiro: true,
      en: "the cuts are outside the clip: there is no cut",
      pt: "os cortes est\xE3o fora do clip: n\xE3o h\xE1 corte"
    },
    {
      codigo: "a divisao falhou",
      inteiro: true,
      en: "the split failed",
      pt: "a divis\xE3o falhou"
    },
    {
      codigo: "o Live nao devolveu os pedacos",
      inteiro: true,
      en: "Live did not return the parts",
      pt: "o Live n\xE3o devolveu os peda\xE7os"
    },
    {
      codigo: "a troca por invertido falhou",
      inteiro: true,
      en: "the swap for the inverted copy failed",
      pt: "a troca por invertido falhou"
    },
    {
      codigo: "sem resposta",
      inteiro: true,
      en: "no answer",
      pt: "sem resposta"
    },
    {
      codigo: "sem resposta do Remote Script em",
      inteiro: false,
      en: "no answer from the Remote Script in",
      pt: "sem resposta do Remote Script em"
    },
    {
      codigo: "o cancelamento voltou sem motivo",
      inteiro: true,
      en: "the cancellation came back without a reason",
      pt: "o cancelamento voltou sem motivo"
    },
    {
      codigo: "o cancelamento foi enviado, sem resposta",
      inteiro: true,
      en: "the cancellation was sent, with no answer",
      pt: "o cancelamento foi enviado, sem resposta"
    },
    {
      codigo: "restauracao incompleta",
      inteiro: true,
      en: "restore incomplete",
      pt: "restaura\xE7\xE3o incompleta"
    },
    {
      codigo: "corte fora de pausa",
      inteiro: true,
      en: "cut outside a pause",
      pt: "corte fora de pausa"
    },
    {
      codigo: "pouca fala em comum",
      inteiro: true,
      en: "little in common",
      pt: "pouco em comum"
    },
    {
      codigo: "correla\xE7\xE3o fraca",
      inteiro: true,
      en: "weak correlation",
      pt: "correla\xE7\xE3o fraca"
    },
    {
      codigo: "ajuste n\xE3o melhora a soma",
      inteiro: true,
      en: "the slip does not improve the sum",
      pt: "o ajuste n\xE3o melhora a soma"
    },
    {
      codigo: "ajuste tira grave da soma",
      inteiro: true,
      en: "Left as is: a slip here would take low end out of the sum.",
      pt: "Fica como est\xE1: um ajuste aqui tiraria grave da soma."
    },
    {
      codigo: "troca de receita",
      inteiro: true,
      en: "Only the second measurement found this slip: check it in Review.",
      pt: "S\xF3 a segunda medida achou este ajuste: confira na revis\xE3o."
    },
    {
      codigo: "receitas discordam",
      inteiro: true,
      en: "The two measurements disagree: check it in Review.",
      pt: "As duas medidas discordam: confira na revis\xE3o."
    },
    {
      codigo: "faz par com a referencia",
      inteiro: true,
      en: "Pairs with the reference: it stays as is.",
      pt: "Faz par com a refer\xEAncia: fica como est\xE1."
    },
    {
      codigo: "par em duvida",
      inteiro: true,
      en: "Pair? Answer in Review.",
      pt: "Par? Responda na revis\xE3o."
    },
    {
      codigo: "polaridade incerta",
      inteiro: true,
      en: "uncertain polarity",
      pt: "polaridade incerta"
    },
    {
      codigo: "o atraso muda no clip",
      inteiro: true,
      en: "the delay changes inside the clip",
      pt: "o atraso muda no clip"
    },
    {
      codigo: "o atraso desliza no clip",
      inteiro: true,
      en: "the delay slides inside the clip: corrected in steps",
      pt: "o atraso desliza no clip: corrigido em degraus"
    },
    {
      codigo: "atraso no limite do alcance",
      inteiro: true,
      en: "delay at the edge of the range",
      pt: "atraso no limite do alcance"
    },
    {
      codigo: "sem correla\xE7\xE3o",
      inteiro: true,
      en: "no correlation",
      pt: "sem correla\xE7\xE3o"
    },
    {
      codigo: MOTIVO_POLARIDADE_NAO_INVERTIDA,
      inteiro: true,
      en: "not changed: this clip needs its polarity inverted and PhaseSlip inverts only WAV media",
      pt: "n\xE3o alterado: este clip precisa da polaridade invertida e o PhaseSlip s\xF3 inverte m\xEDdia WAV"
    }
  ];
  var MOTIVOS = [...MOTIVOS_DO_PAINEL, ...MOTIVOS_DO_REMOTO];
  var MOTIVOS_DO_LUNA = [
    {
      codigo: "coberto",
      inteiro: true,
      en: "Another clip covers part of this one.",
      pt: "Outro clip cobre parte deste."
    },
    {
      codigo: "coberto_na_referencia",
      inteiro: true,
      en: "Another clip covers part of the reference clip.",
      pt: "Outro clip cobre parte do clip da refer\xEAncia."
    },
    {
      codigo: "encurtado",
      inteiro: true,
      en: "Shortened to fit its file.",
      pt: "Encurtado para caber no arquivo."
    },
    {
      codigo: MOTIVO_FORMATO_DO_LUNA,
      inteiro: true,
      en: "Not changed: the polarity must be inverted, and PhaseSlip cannot invert this file format. Convert the file to 24-bit WAV and analyze again.",
      pt: "N\xE3o alterado: a polaridade precisa ser invertida, e o PhaseSlip n\xE3o inverte este formato de arquivo. Converta o arquivo para WAV de 24 bits e analise de novo."
    },
    {
      codigo: "fonte_grande",
      inteiro: true,
      en: "The file is too large to invert here (over 500 MB).",
      pt: "O arquivo \xE9 grande demais para inverter aqui (mais de 500 MB)."
    },
    {
      codigo: "nao_confirmado",
      inteiro: true,
      en: "LUNA did not keep this change. Analyze again to check it.",
      pt: "O LUNA n\xE3o manteve esta mudan\xE7a. Analise de novo para conferir."
    },
    {
      codigo: "sessao_mudou",
      inteiro: true,
      en: "The session changed since the analysis. Go back (\u2715) and analyze again.",
      pt: "A sess\xE3o mudou depois da an\xE1lise. Volte (\u2715) e analise de novo."
    },
    {
      codigo: "lote_descartado",
      inteiro: true,
      en: "LUNA did not take this change. Check the clips, then analyze again.",
      pt: "O LUNA n\xE3o aceitou esta mudan\xE7a. Confira os clips e analise de novo."
    },
    {
      codigo: "esticado",
      inteiro: true,
      en: "The clip is stretched: PhaseSlip aligns only clips at their original speed.",
      pt: "O clip est\xE1 esticado: o PhaseSlip s\xF3 alinha clips na velocidade original."
    },
    {
      codigo: "esticado_na_referencia",
      inteiro: true,
      en: "The reference clip is stretched: PhaseSlip aligns only clips at their original speed.",
      pt: "O clip da refer\xEAncia est\xE1 esticado: o PhaseSlip s\xF3 alinha clips na velocidade original."
    },
    {
      codigo: "por_cima",
      inteiro: true,
      en: "This clip lies over another one; trimming it would let the clip below play.",
      pt: "Este clip est\xE1 sobre outro; encurt\xE1-lo deixaria tocar o de baixo."
    }
  ];
  function frase_do_motivo(codigo, idioma2) {
    const frase = frase_achada(codigo, idioma2);
    return frase === null ? null : limpar_nome_do_recorte(frase);
  }
  function limpar_nome_do_recorte(texto2) {
    return texto2.replace(/(?:_(?:rec|inv)_[0-9a-f]{16})+(?:-\d+)?/gi, "");
  }
  var FAIXA_COM_OUTRO_NOME = /^a faixa (\d+) e (.+), nao (.+)$/s;
  function frase_achada(codigo, idioma2) {
    if (codigo === "") return null;
    const outra = FAIXA_COM_OUTRO_NOME.exec(codigo);
    if (outra !== null) {
      const [, n, lido, esperado] = outra;
      return idioma2 === "pt" ? `a faixa ${n} agora se chama \u201C${lido}\u201D, e n\xE3o \u201C${esperado}\u201D` : `track ${n} is now named \u201C${lido}\u201D instead of \u201C${esperado}\u201D`;
    }
    const exato = MOTIVOS.find((motivo) => motivo.codigo === codigo) ?? MOTIVOS_DO_LUNA.find((motivo) => motivo.codigo === codigo);
    if (exato !== void 0) return frase_de(exato, idioma2);
    const comeco2 = maior_comeco(codigo);
    if (comeco2 === null) return frase_composta(codigo, idioma2);
    const frase = frase_de(comeco2, idioma2);
    const resto = codigo.slice(comeco2.codigo.length);
    if (!resto.startsWith(": ")) return `${frase}${resto}`;
    const parte2 = resto.slice(2);
    const achada = frase_achada(parte2, idioma2);
    return `${frase}: ${achada ?? parte2}`;
  }
  function frase_composta(codigo, idioma2) {
    if (!codigo.includes("; ")) return null;
    const partes = codigo.split("; ").map((parte2) => ({ parte: parte2, frase: frase_achada(parte2, idioma2) }));
    if (partes.every((item) => item.frase === null)) return null;
    return partes.map((item) => item.frase ?? item.parte).join("; ");
  }
  function maior_comeco(codigo) {
    let achado = null;
    for (const motivo of MOTIVOS) {
      if (motivo.inteiro) continue;
      if (!codigo.startsWith(motivo.codigo)) continue;
      if (achado === null || motivo.codigo.length > achado.codigo.length) achado = motivo;
    }
    return achado;
  }
  function frase_de(motivo, idioma2) {
    return idioma2 === "pt" ? motivo.pt : motivo.en;
  }

  // live/aviso-falhas.ts
  var MAXIMO_DE_NOMES = 3;
  function linhas_das_falhas(falhas) {
    const linhas = [];
    for (const falha of falhas) {
      const nome = limpar_nome_do_recorte(falha.nome);
      const junta = falha.motivo === MOTIVO_INVERSAO_SO_WAV ? linhas.find((linha) => linha.motivo === falha.motivo) : void 0;
      if (junta === void 0) linhas.push({ nomes: [nome], motivo: falha.motivo });
      else junta.nomes.push(nome);
    }
    return linhas;
  }
  function nomes_da_linha(nomes, idioma2) {
    const visiveis = [...new Set(nomes)].slice(0, MAXIMO_DE_NOMES);
    const texto2 = visiveis.join(", ");
    const n = nomes.length - visiveis.length;
    return n === 0 ? texto2 : th(idioma2, "aviso.nomes_e_mais", { nome: texto2, n });
  }
  function texto_das_falhas(falhas, idioma2) {
    const linhas = linhas_das_falhas(falhas);
    const textos = linhas.map(({ nomes, motivo }) => `${nomes_da_linha(nomes, idioma2)}: ${frase_do_motivo(motivo, idioma2) ?? limpar_nome_do_recorte(motivo)}`);
    if (linhas.length <= 2) return textos.join("\n");
    return [textos[0], th(idioma2, "aviso.mais_falhas", { n: falhas.length - linhas[0].nomes.length })].join("\n");
  }
  function sugestao_recusada(sugestao, motivo) {
    if (sugestao.pedacos === void 0) return sugestao;
    return {
      ...sugestao,
      marcada: false,
      pedacos: sugestao.pedacos.map((pedaco) => pedaco.marcada ? { ...pedaco, marcada: false, motivo } : pedaco)
    };
  }

  // live/codec/wav.ts
  var ErroCodec = class extends Error {
    constructor(mensagem) {
      super(mensagem);
      this.name = "ErroCodec";
    }
  };
  var FORMATO_PCM = 1;
  var FORMATO_FLOAT = 3;
  var FORMATO_EXTENSIBLE = 65534;
  var GUID_CAUDA = "00001000800000aa00389b71";
  var GUID_DEPOIS_DA_TAG = `0000${GUID_CAUDA}`;
  function ler_ascii(bytes, inicio, tamanho) {
    let texto2 = "";
    for (let i = 0; i < tamanho; i += 1) texto2 += String.fromCharCode(bytes[inicio + i] ?? 0);
    return texto2;
  }
  function ler_u16le(bytes, inicio) {
    return (bytes[inicio] | bytes[inicio + 1] << 8) & 65535;
  }
  function ler_u32le(bytes, inicio) {
    const bruto = bytes[inicio] | bytes[inicio + 1] << 8 | bytes[inicio + 2] << 16 | bytes[inicio + 3] << 24;
    return bruto >>> 0;
  }
  function ler_u32be(bytes, inicio) {
    const bruto = bytes[inicio] << 24 | bytes[inicio + 1] << 16 | bytes[inicio + 2] << 8 | bytes[inicio + 3];
    return bruto >>> 0;
  }
  function varrer_chunks(bytes, fim, rotulo, grande_endian) {
    const chunks = [];
    let pos = 12;
    while (pos + 8 <= fim) {
      const nome = ler_ascii(bytes, pos, 4);
      const tamanho = grande_endian ? ler_u32be(bytes, pos + 4) : ler_u32le(bytes, pos + 4);
      const inicio = pos + 8;
      if (inicio + tamanho > fim) {
        const restam = fim - inicio;
        throw new ErroCodec(
          `${rotulo}: chunk '${nome}' truncado: ${tamanho} bytes declarados, restam ${restam}`
        );
      }
      chunks.push({ nome, inicio, tamanho });
      pos = inicio + tamanho + tamanho % 2;
    }
    return chunks;
  }
  function ler_extensible(bytes, inicio, tamanho, bits) {
    if (tamanho < 40) {
      throw new ErroCodec(`WAV: WAVE_FORMAT_EXTENSIBLE incompleto (${tamanho} bytes)`);
    }
    if (ler_u16le(bytes, inicio + 16) < 22) {
      throw new ErroCodec("WAV: WAVE_FORMAT_EXTENSIBLE sem cbSize valido");
    }
    const validos = ler_u16le(bytes, inicio + 18);
    if (validos !== bits) {
      throw new ErroCodec(`WAV: valid bits (${validos}) difere do container (${bits})`);
    }
    const tag = ler_u16le(bytes, inicio + 24);
    if (!guid_conhecido(bytes, inicio)) throw new ErroCodec("WAV: subformat GUID nao suportado");
    return tag;
  }
  function hex(bytes, inicio, tamanho) {
    let texto2 = "";
    for (let i = 0; i < tamanho; i += 1) texto2 += (bytes[inicio + i] ?? 0).toString(16).padStart(2, "0");
    return texto2;
  }
  function guid_conhecido(bytes, inicio) {
    if (hex(bytes, inicio + 26, 14) === GUID_DEPOIS_DA_TAG) return true;
    return hex(bytes, inicio + 26, 12) === GUID_CAUDA;
  }
  function validar_formato(tag, bits) {
    if (tag === FORMATO_PCM) {
      if (bits !== 8 && bits !== 16 && bits !== 24 && bits !== 32) {
        throw new ErroCodec(`WAV: PCM de ${bits} bits nao suportado`);
      }
      return;
    }
    if (tag === FORMATO_FLOAT) {
      if (bits !== 32 && bits !== 64) {
        throw new ErroCodec(`WAV: float de ${bits} bits nao suportado`);
      }
      return;
    }
    throw new ErroCodec(`WAV: formato nao suportado (tag ${tag})`);
  }
  function ler_fmt(bytes, inicio, tamanho) {
    if (tamanho < 16) throw new ErroCodec(`WAV: chunk 'fmt ' curto (${tamanho} bytes)`);
    let tag = ler_u16le(bytes, inicio);
    const canais = ler_u16le(bytes, inicio + 2);
    const taxa = ler_u32le(bytes, inicio + 4);
    const alinhamento = ler_u16le(bytes, inicio + 12);
    const bits = ler_u16le(bytes, inicio + 14);
    if (tag === FORMATO_EXTENSIBLE) tag = ler_extensible(bytes, inicio, tamanho, bits);
    validar_formato(tag, bits);
    if (canais < 1) throw new ErroCodec("WAV: fmt sem canais");
    if (taxa < 1) throw new ErroCodec("WAV: fmt sem taxa de amostragem");
    if (alinhamento !== (bits >> 3) * canais) {
      throw new ErroCodec(
        `WAV: block align (${alinhamento}) inconsistente com ${canais} canais de ${bits} bits`
      );
    }
    return { tag, canais, taxa, bits };
  }
  function ler_i24(vista, inicio, little) {
    const b0 = vista.getUint8(inicio);
    const b1 = vista.getUint8(inicio + 1);
    const b2 = vista.getUint8(inicio + 2);
    const bruto = little ? b0 | b1 << 8 | b2 << 16 : b0 << 16 | b1 << 8 | b2;
    return bruto >= 8388608 ? bruto - 16777216 : bruto;
  }
  function ler_amostra(vista, inicio, tag, bits) {
    if (tag === FORMATO_FLOAT) {
      return bits === 32 ? vista.getFloat32(inicio, true) : vista.getFloat64(inicio, true);
    }
    if (bits === 8) return (vista.getUint8(inicio) - 128) / 128;
    if (bits === 16) return vista.getInt16(inicio, true) / 32768;
    if (bits === 24) return ler_i24(vista, inicio, true) / 8388608;
    return vista.getInt32(inicio, true) / 2147483648;
  }
  function misturar_mono(fonte) {
    const saida = new Float32Array(fonte.quadros);
    const canais = fonte.canais;
    for (let quadro2 = 0; quadro2 < fonte.quadros; quadro2 += 1) {
      for (let canal = 0; canal < canais; canal += 1) {
        saida[quadro2] = saida[quadro2] + fonte.amostra(quadro2, canal) / canais;
      }
    }
    return saida;
  }
  function estrutura_wav(bytes) {
    if (bytes.byteLength < 12) throw new ErroCodec("WAV: buffer curto demais para o cabecalho RIFF");
    if (ler_ascii(bytes, 0, 4) !== "RIFF") throw new ErroCodec("WAV: assinatura RIFF ausente");
    if (ler_ascii(bytes, 8, 4) !== "WAVE") throw new ErroCodec("WAV: tipo WAVE ausente");
    const fim = 8 + ler_u32le(bytes, 4);
    if (fim > bytes.byteLength) {
      throw new ErroCodec(
        `WAV: arquivo truncado: RIFF declara ${fim} bytes e o buffer tem ${bytes.byteLength}`
      );
    }
    const chunks = varrer_chunks(bytes, fim, "WAV", false);
    let formato;
    let dados;
    for (const chunk of chunks) {
      if (chunk.nome === "fmt ") {
        if (formato) throw new ErroCodec("WAV: chunk 'fmt ' duplicado");
        formato = ler_fmt(bytes, chunk.inicio, chunk.tamanho);
      } else if (chunk.nome === "data") {
        if (dados) throw new ErroCodec("WAV: chunk 'data' duplicado");
        dados = chunk;
      }
    }
    if (!formato) throw new ErroCodec("WAV: chunk 'fmt ' ausente");
    if (!dados) throw new ErroCodec("WAV: chunk 'data' ausente");
    const tamanho_frame = (formato.bits >> 3) * formato.canais;
    if (dados.tamanho % tamanho_frame !== 0) {
      throw new ErroCodec(`WAV: chunk 'data' com frame incompleto (${dados.tamanho} bytes)`);
    }
    return { formato, dados, quadros: dados.tamanho / tamanho_frame };
  }
  function abrir_wav(bytes) {
    const { formato: resolvido, dados, quadros } = estrutura_wav(bytes);
    const largura = resolvido.bits >> 3;
    const vista = new DataView(bytes.buffer, bytes.byteOffset + dados.inicio, dados.tamanho);
    return {
      canais: resolvido.canais,
      quadros,
      bits: resolvido.bits,
      taxa: resolvido.taxa,
      amostra: (quadro2, canal) => ler_amostra(vista, (quadro2 * resolvido.canais + canal) * largura, resolvido.tag, resolvido.bits)
    };
  }

  // live/codec/aiff.ts
  function ler_u16be(bytes, inicio) {
    return (bytes[inicio] << 8 | bytes[inicio + 1]) & 65535;
  }
  function arredondar_mantissa(mantissa) {
    const base = mantissa >> 11n;
    const resto = mantissa & 0x7ffn;
    if (resto > 0x400n || resto === 0x400n && (base & 1n) === 1n) return base + 1n;
    return base;
  }
  function ler_float80(bytes, inicio) {
    const primeiro = bytes[inicio] ?? 0;
    const sinal = primeiro & 128 ? -1 : 1;
    const expoente = (primeiro & 127) << 8 | (bytes[inicio + 1] ?? 0);
    let mantissa = 0n;
    for (let i = 2; i < 10; i += 1) mantissa = mantissa << 8n | BigInt(bytes[inicio + i] ?? 0);
    if (expoente === 32767) {
      return mantissa === 0n ? sinal * Number.POSITIVE_INFINITY : Number.NaN;
    }
    if (expoente === 0) return sinal * Number(mantissa) * 2 ** (-16382 - 63);
    return sinal * Number(arredondar_mantissa(mantissa)) * 2 ** (expoente - 16383 - 52);
  }
  function validar_pcm(bits, codigo) {
    if (bits !== 8 && bits !== 16 && bits !== 24 && bits !== 32) {
      throw new ErroCodec(`AIFF: ${codigo} de ${bits} bits nao suportado`);
    }
  }
  function montar_formato(codigo, bits, canais, quadros, taxa) {
    if (codigo === "none" || codigo === "twos") {
      validar_pcm(bits, codigo);
      return { canais, quadros, bits, taxa, endian: "big", float: false };
    }
    if (codigo === "sowt") {
      validar_pcm(bits, codigo);
      return { canais, quadros, bits, taxa, endian: "little", float: false };
    }
    if (codigo === "fl32") return { canais, quadros, bits: 32, taxa, endian: "big", float: true };
    if (codigo === "fl64") return { canais, quadros, bits: 64, taxa, endian: "big", float: true };
    throw new ErroCodec(`AIFF: compressao nao suportada: '${codigo}'`);
  }
  function ler_comm(bytes, inicio, tamanho, aifc) {
    if (tamanho < 18) throw new ErroCodec(`AIFF: chunk 'COMM' curto (${tamanho} bytes)`);
    const canais = ler_u16be(bytes, inicio);
    const quadros = ler_u32be(bytes, inicio + 2);
    const bits = ler_u16be(bytes, inicio + 6);
    const taxa = ler_float80(bytes, inicio + 8);
    if (canais < 1) throw new ErroCodec("AIFF: COMM sem canais");
    if (!Number.isFinite(taxa) || taxa < 1) throw new ErroCodec("AIFF: COMM com taxa invalida");
    let codigo = "none";
    if (aifc) {
      if (tamanho < 22) throw new ErroCodec("AIFC: chunk 'COMM' sem tipo de compressao");
      codigo = ler_ascii(bytes, inicio + 18, 4).toLowerCase();
    }
    return montar_formato(codigo, bits, canais, quadros, taxa);
  }
  function ler_ssnd(bytes, ssnd, formato) {
    if (ssnd.tamanho < 8) throw new ErroCodec(`AIFF: chunk 'SSND' curto (${ssnd.tamanho} bytes)`);
    const deslocamento = ler_u32be(bytes, ssnd.inicio);
    const inicio = ssnd.inicio + 8 + deslocamento;
    const fim = ssnd.inicio + ssnd.tamanho;
    if (inicio > fim) throw new ErroCodec("AIFF: chunk 'SSND' com deslocamento fora do chunk");
    const disponivel = fim - inicio;
    const tamanho_frame = (formato.bits >> 3) * formato.canais;
    const quadros = formato.quadros > 0 ? formato.quadros : Math.floor(disponivel / tamanho_frame);
    const tamanho = quadros * tamanho_frame;
    if (tamanho > disponivel) {
      throw new ErroCodec(
        `AIFF: dados de audio truncados: ${disponivel} bytes para ${quadros} quadros`
      );
    }
    return { inicio, tamanho, quadros };
  }
  function ler_i242(vista, inicio, little) {
    const b0 = vista.getUint8(inicio);
    const b1 = vista.getUint8(inicio + 1);
    const b2 = vista.getUint8(inicio + 2);
    const bruto = little ? b0 | b1 << 8 | b2 << 16 : b0 << 16 | b1 << 8 | b2;
    return bruto >= 8388608 ? bruto - 16777216 : bruto;
  }
  function ler_amostra2(vista, inicio, formato) {
    if (formato.float) {
      return formato.bits === 32 ? vista.getFloat32(inicio, false) : vista.getFloat64(inicio, false);
    }
    const little = formato.endian === "little";
    if (formato.bits === 8) return vista.getInt8(inicio) / 128;
    if (formato.bits === 16) return vista.getInt16(inicio, little) / 32768;
    if (formato.bits === 24) return ler_i242(vista, inicio, little) / 8388608;
    return vista.getInt32(inicio, little) / 2147483648;
  }
  function abrir_aiff(bytes) {
    if (bytes.byteLength < 12) throw new ErroCodec("AIFF: buffer curto demais para o cabecalho FORM");
    if (ler_ascii(bytes, 0, 4) !== "FORM") throw new ErroCodec("AIFF: assinatura FORM ausente");
    const tipo = ler_ascii(bytes, 8, 4);
    if (tipo !== "AIFF" && tipo !== "AIFC") {
      throw new ErroCodec(`AIFF: tipo FORM '${tipo}' desconhecido`);
    }
    const fim = 8 + ler_u32be(bytes, 4);
    if (fim > bytes.byteLength) {
      throw new ErroCodec(
        `AIFF: arquivo truncado: FORM declara ${fim} bytes e o buffer tem ${bytes.byteLength}`
      );
    }
    const chunks = varrer_chunks(bytes, fim, "AIFF", true);
    let formato;
    let ssnd;
    for (const chunk of chunks) {
      if (chunk.nome === "COMM") {
        if (formato) throw new ErroCodec("AIFF: chunk 'COMM' duplicado");
        formato = ler_comm(bytes, chunk.inicio, chunk.tamanho, tipo === "AIFC");
      } else if (chunk.nome === "SSND") {
        if (ssnd) throw new ErroCodec("AIFF: chunk 'SSND' duplicado");
        ssnd = chunk;
      }
    }
    if (!formato) throw new ErroCodec("AIFF: chunk 'COMM' ausente");
    if (!ssnd) throw new ErroCodec("AIFF: chunk 'SSND' ausente");
    const dados = ler_ssnd(bytes, ssnd, formato);
    const resolvido = formato;
    const largura = resolvido.bits >> 3;
    const vista = new DataView(bytes.buffer, bytes.byteOffset + dados.inicio, dados.tamanho);
    return {
      canais: resolvido.canais,
      quadros: dados.quadros,
      bits: resolvido.bits,
      taxa: resolvido.taxa,
      amostra: (quadro2, canal) => ler_amostra2(vista, (quadro2 * resolvido.canais + canal) * largura, resolvido)
    };
  }
  function abrir_audio(bytes) {
    if (bytes.byteLength < 4) {
      throw new ErroCodec("audio: buffer curto demais para identificar o formato");
    }
    const assinatura = ler_ascii(bytes, 0, 4);
    if (assinatura === "RIFF") return abrir_wav(bytes);
    if (assinatura === "FORM") return abrir_aiff(bytes);
    throw new ErroCodec(`audio: formato desconhecido (assinatura '${assinatura}')`);
  }
  function decodificar_mono(bytes) {
    const fonte = abrir_audio(bytes);
    return { sample_rate: fonte.taxa, mono: misturar_mono(fonte) };
  }

  // live/pares.ts
  function parear(seguidora, clips_lider, segundos_minimos, bloqueados = /* @__PURE__ */ new Set()) {
    if (seguidora.desativado) return { achou: false, motivo: "clip desativado" };
    const livres = clips_lider.filter((lider) => !bloqueados.has(lider.id));
    const pelos_livres = parear_entre(seguidora, livres, segundos_minimos);
    if (pelos_livres.achou || pelos_livres.motivo !== "sem clip na l\xEDder" || livres.length === clips_lider.length) {
      return pelos_livres;
    }
    return parear_entre(seguidora, clips_lider, segundos_minimos);
  }
  function parear_entre(seguidora, clips_lider, segundos_minimos) {
    let escolhido = null;
    let trecho = null;
    for (const lider of clips_lider) {
      if (lider.desativado) continue;
      const inicio_s = Math.max(seguidora.inicio_s, lider.inicio_s);
      const fim_s = Math.min(seguidora.fim_s, lider.fim_s);
      const duracao_s = fim_s - inicio_s;
      if (duracao_s <= 0) continue;
      if (trecho === null || duracao_s > trecho.duracao_s) {
        escolhido = lider;
        trecho = { inicio_s, fim_s, duracao_s };
      }
    }
    if (escolhido === null || trecho === null) return { achou: false, motivo: "sem clip na l\xEDder" };
    if (trecho.duracao_s < segundos_minimos) return { achou: false, motivo: "sobreposi\xE7\xE3o curta" };
    return { achou: true, clip: escolhido, trecho };
  }

  // live/painel/logica.ts
  var MOTIVO_WARP = "warp ligado: desligue no clip e abra o painel de novo";
  var MOTIVO_LOOP = "loop ligado: desligue no clip e abra o painel de novo";

  // live/divisao.ts
  function limites_do_clip(clip_inicio, clip_fim, trecho_inicio, segundos_por_beat) {
    return {
      inicio_s: (clip_inicio - trecho_inicio) * segundos_por_beat,
      fim_s: (clip_fim - trecho_inicio) * segundos_por_beat
    };
  }

  // live/temporal-sessao.ts
  var MOTIVO_ATRASO_MUDA = "o atraso muda no clip";
  var MOTIVO_ATRASO_DESLIZA = "o atraso desliza no clip";
  var MOTIVO_SEM_FALA3 = "sem fala em comum";
  var ORDEM_DA_CONFIANCA = { baixa: 0, media: 1, alta: 2 };
  function pedaco_da_peca(peca, inicio_s) {
    return {
      inicio_s: inicio_s + peca.inicio_s,
      fim_s: inicio_s + peca.fim_s,
      amostras: peca.alinhado ? 0 : peca.tau,
      confianca: peca.confianca,
      motivo: peca.motivo,
      alinhado: peca.alinhado,
      sem_pausa: peca.sem_pausa,
      r_antes: peca.r_antes,
      r_depois: peca.r_depois,
      marcada: peca.confianca === "alta" && !peca.alinhado,
      outra: peca.outra
    };
  }
  function pedacos_da_analise(analise, inicio_s) {
    return analise.pedacos.map((peca) => pedaco_da_peca(peca, inicio_s));
  }
  function pior_confianca(pedacos) {
    let pior = "alta";
    for (const pedaco of pedacos) {
      const peso = ORDEM_DA_CONFIANCA[pedaco.confianca] ?? 0;
      if (peso < (ORDEM_DA_CONFIANCA[pior] ?? 0)) pior = pedaco.confianca;
    }
    return pior;
  }
  function resumo(pedacos, unico, desliza2 = false) {
    if (pedacos.length === 0) {
      return { amostras: 0, confianca: "baixa", motivo: MOTIVO_SEM_FALA3, marcada: false };
    }
    if (pedacos.length === 1) {
      const pedaco = pedacos[0];
      return {
        amostras: pedaco.amostras,
        confianca: pedaco.confianca,
        motivo: pedaco.motivo,
        marcada: pedaco.marcada
      };
    }
    return {
      amostras: unico?.amostras ?? 0,
      confianca: pior_confianca(pedacos),
      motivo: desliza2 ? MOTIVO_ATRASO_DESLIZA : MOTIVO_ATRASO_MUDA,
      marcada: false,
      partes: pedacos.length
    };
  }
  function sugestao_da_analise(clip, analise, inicio_s) {
    const pedacos = pedacos_da_analise(analise, inicio_s);
    const unico = analise.unico === null ? null : pedaco_da_peca(analise.unico, inicio_s);
    return {
      clip,
      ...resumo(pedacos, unico, analise.desliza === true),
      inverter: analise.inverter,
      pedacos,
      unico
    };
  }
  function herdar_sugestao(clip, sugestao, inicio_s, fim_s) {
    const pedacos = recorte_dos_pedacos(sugestao.pedacos ?? [], inicio_s, fim_s);
    const unico = unico_herdado(pedacos, sugestao.unico ?? null, inicio_s, fim_s);
    return {
      clip,
      ...resumo(pedacos, unico, sugestao.motivo === MOTIVO_ATRASO_DESLIZA),
      inverter: sugestao.inverter,
      pedacos,
      unico
    };
  }
  function recorte_dos_pedacos(pedacos, inicio_s, fim_s) {
    const saida = [];
    for (const pedaco of pedacos) {
      const inicio = Math.max(pedaco.inicio_s, inicio_s);
      const fim = Math.min(pedaco.fim_s, fim_s);
      if (fim <= inicio) continue;
      saida.push({ ...pedaco, inicio_s: inicio, fim_s: fim });
    }
    return saida;
  }
  function unico_herdado(pedacos, unico, inicio_s, fim_s) {
    if (pedacos.length === 1) return pedacos[0] ?? null;
    if (unico === null) return null;
    const inicio = Math.max(unico.inicio_s, inicio_s);
    const fim = Math.min(unico.fim_s, fim_s);
    if (fim <= inicio) return null;
    return { ...unico, inicio_s: inicio, fim_s: fim };
  }
  function pedacos_do_clip(pedacos, inicio_s, fim_s) {
    const duracao = Math.max(0, fim_s - inicio_s);
    const saida = [];
    let comeco2 = 0;
    let amostras = pedacos[0]?.amostras ?? 0;
    for (let i = 0; i < pedacos.length; i += 1) {
      const pedaco = pedacos[i];
      if (i === pedacos.length - 1) {
        if (duracao > comeco2) saida.push({ inicio_s: comeco2, fim_s: duracao, amostras });
        break;
      }
      const corte = pedaco.fim_s - inicio_s;
      if (corte <= comeco2 || corte >= duracao) continue;
      saida.push({ inicio_s: comeco2, fim_s: corte, amostras });
      comeco2 = corte;
      amostras = pedacos[i + 1].amostras;
    }
    return juntar_vizinhos(saida);
  }
  function juntar_vizinhos(pedacos) {
    const saida = [];
    for (const pedaco of pedacos) {
      const anterior = saida[saida.length - 1];
      if (anterior !== void 0 && anterior.amostras === pedaco.amostras) {
        saida[saida.length - 1] = { ...anterior, fim_s: pedaco.fim_s };
      } else {
        saida.push(pedaco);
      }
    }
    return saida;
  }
  function sugestoes_da_divisao(ids, pedacos, sugestoes, clip, inicio_s, inverter) {
    const antiga = sugestoes.find((sugestao) => sugestao.clip === clip);
    const fora = sugestoes.filter((sugestao) => sugestao.clip !== clip);
    if (antiga === void 0 || antiga.pedacos === void 0) return fora;
    return [...fora, ...sugestoes_herdadas(ids, pedacos, antiga, inicio_s, inverter)];
  }
  function sugestoes_herdadas(ids, pedacos, sugestao, inicio_s, inverter) {
    const saida = [];
    for (let i = 0; i < pedacos.length; i += 1) {
      const pedaco = pedacos[i];
      if (pedaco.amostras !== 0 || inverter) continue;
      const id = ids[i];
      if (id === void 0) continue;
      saida.push(herdar_sugestao(id, sugestao, inicio_s + pedaco.inicio_s, inicio_s + pedaco.fim_s));
    }
    return saida;
  }
  function fatiar(audio, trecho, taxa) {
    const inicio = Math.max(0, Math.floor(trecho.inicio_s * taxa));
    const fim = Math.min(audio.length, Math.ceil(trecho.fim_s * taxa));
    return audio.subarray(inicio, Math.max(inicio, fim));
  }
  function itens_dos_pedacos(ids, pedacos, inverter) {
    const itens = [];
    for (let i = 0; i < pedacos.length; i += 1) {
      const amostras = pedacos[i].amostras;
      if (amostras === 0 && !inverter) continue;
      itens.push({ clip: ids[i], amostras, inverter });
    }
    return itens;
  }

  // live/pedidos.ts
  var MOTIVO_SEM_CORRELACAO = "sem correla\xE7\xE3o";
  var MOTIVO_WARP_LIDER = "warp ligado na l\xEDder";
  var MOTIVO_LADO_DA_REFERENCIA = "faz par com a referencia";
  var MOTIVO_PAR_EM_DUVIDA = "par em duvida";
  var MOTIVO_COBERTO_NA_REFERENCIA = "coberto_na_referencia";
  var MOTIVO_ESTICADO_NA_REFERENCIA = "esticado_na_referencia";
  function criar_pedidos() {
    return { por_clip: /* @__PURE__ */ new Map(), modo: "sugeridos" };
  }
  function pedido_de(pedidos, clip) {
    return pedidos.por_clip.get(clip);
  }
  function pedir_cortes(pedidos, clip, cortes) {
    if (cortes === null) {
      pedidos.por_clip.delete(clip);
      return;
    }
    const atual = pedidos.por_clip.get(clip);
    pedidos.por_clip.set(clip, { cortes: [...cortes], polaridade: atual?.polaridade ?? null });
  }
  function pedir_polaridade(pedidos, clip, polaridade2) {
    const atual = pedidos.por_clip.get(clip);
    pedidos.por_clip.set(clip, { cortes: atual?.cortes ?? null, polaridade: polaridade2 });
  }
  function esquecer(pedidos, clip) {
    pedidos.por_clip.delete(clip);
  }
  function mudar_o_modo(pedidos, novo) {
    pedidos.modo = novo;
    for (const [clip, pedido] of pedidos.por_clip) {
      pedidos.por_clip.set(clip, { cortes: novo === "unico" ? [] : null, polaridade: pedido.polaridade });
    }
  }
  function cortes_do_pedido(pedidos, clip) {
    const pedido = pedidos.por_clip.get(clip);
    if (pedido !== void 0 && pedido.cortes !== null) return pedido.cortes;
    return pedidos.modo === "unico" ? [] : null;
  }
  function segmentar_com_o_pedido(pedidos, observacao, inicio_s, clip, testemunha) {
    const cortes = cortes_do_pedido(pedidos, clip);
    const opcoes = {};
    if (cortes !== null) opcoes.cortes = cortes.map((corte) => corte - inicio_s);
    const polaridade2 = pedido_de(pedidos, clip)?.polaridade ?? null;
    if (polaridade2 !== null) opcoes.polaridade = polaridade2;
    const analise = segmentar(observacao, opcoes);
    if (testemunha === void 0 || polaridade2 !== null) return analise;
    return conferir_polaridade(analise, segmentar(testemunha, opcoes));
  }
  function sugestao_com_o_pedido(pedidos, observacao, inicio_s, clip, testemunha) {
    const analise = segmentar_com_o_pedido(pedidos, observacao, inicio_s, clip, testemunha);
    return sugestao_da_analise(clip, analise, inicio_s);
  }
  function sugestao_do_pareamento(clip, motivo) {
    return { clip: clip.id, amostras: 0, inverter: false, confianca: "", motivo, marcada: false };
  }
  function _montar_medido(contexto, par, clip, medida) {
    const observacao = medida.observacao;
    const outra = (contexto.fonte ?? "auto") === "auto" ? medida.outra() : null;
    const analise = segmentar_com_o_pedido(
      contexto.pedidos,
      observacao,
      par.inicio_s,
      clip,
      outra ?? void 0
    );
    const sugestao = sugestao_da_analise(clip, analise, par.inicio_s);
    return outra === null ? { observacao, sugestao, inicio_s: par.inicio_s, receita: medida.receita } : { observacao, sugestao, inicio_s: par.inicio_s, receita: medida.receita, outra, testemunha: outra };
  }
  function medir_par(contexto, faixa_lider, faixa, par, clip) {
    const guia = contexto.audios.get(faixa_lider);
    const alvo = contexto.audios.get(faixa);
    if (guia === void 0 || alvo === void 0) return null;
    const medida = medir_fonte(
      fatiar(guia, par, contexto.taxa),
      fatiar(alvo, par, contexto.taxa),
      contexto.taxa,
      contexto.fonte
    );
    return _montar_medido(contexto, par, clip, medida);
  }
  async function medir_par_assincrono(contexto, faixa_lider, faixa, par, clip, ceder2) {
    const guia = contexto.audios.get(faixa_lider);
    const alvo = contexto.audios.get(faixa);
    if (guia === void 0 || alvo === void 0) return null;
    const medida = await medir_fonte_assincrono(
      fatiar(guia, par, contexto.taxa),
      fatiar(alvo, par, contexto.taxa),
      contexto.taxa,
      ceder2,
      contexto.fonte
    );
    return _montar_medido(contexto, par, clip, medida);
  }
  function observar_com_a_receita(contexto, faixa_lider, faixa, par, receita) {
    const guia = contexto.audios.get(faixa_lider);
    const alvo = contexto.audios.get(faixa);
    if (guia === void 0 || alvo === void 0) return null;
    try {
      return observar(
        fatiar(guia, par, contexto.taxa),
        fatiar(alvo, par, contexto.taxa),
        contexto.taxa,
        { receita }
      );
    } catch {
      return null;
    }
  }
  async function observar_com_a_receita_assincrono(contexto, faixa_lider, faixa, par, receita, ceder2) {
    const guia = contexto.audios.get(faixa_lider);
    const alvo = contexto.audios.get(faixa);
    if (guia === void 0 || alvo === void 0) return null;
    try {
      return await observar_assincrono(
        fatiar(guia, par, contexto.taxa),
        fatiar(alvo, par, contexto.taxa),
        contexto.taxa,
        ceder2,
        { receita }
      );
    } catch {
      return null;
    }
  }
  function recusa_do_clip(contexto, clip, par_da_lider) {
    if (clip.warping) return MOTIVO_WARP;
    if (clip.looping === true) return MOTIVO_LOOP;
    if (clip.bloqueio !== void 0) return clip.bloqueio;
    const da_lider = contexto.clip_de.get(par_da_lider);
    if (da_lider?.warping) return MOTIVO_WARP_LIDER;
    if (da_lider?.bloqueio === "esticado") return MOTIVO_ESTICADO_NA_REFERENCIA;
    if (da_lider?.bloqueio !== void 0) return MOTIVO_COBERTO_NA_REFERENCIA;
    return null;
  }
  function _recusa_inicial(contexto, par, clip, lider, minimos) {
    const bloqueados = new Set(
      lider.filter((item) => contexto.clip_de.get(item.id)?.bloqueio !== void 0).map((item) => item.id)
    );
    const pareado = parear(par, lider, minimos, bloqueados);
    if (!pareado.achou) return sugestao_do_pareamento(clip, pareado.motivo);
    const recusa = recusa_do_clip(contexto, clip, pareado.clip.id);
    if (recusa !== null) return sugestao_do_pareamento(clip, recusa);
    return null;
  }
  function _registrar_medido(contexto, clip, medido) {
    if (medido === null) return sugestao_do_pareamento(clip, MOTIVO_SEM_CORRELACAO);
    const entrada = medido.outra === void 0 ? { observacao: medido.observacao, inicio_s: medido.inicio_s, receita: medido.receita } : {
      observacao: medido.observacao,
      inicio_s: medido.inicio_s,
      receita: medido.receita,
      outra: medido.outra,
      testemunha: medido.testemunha
    };
    contexto.observacoes.set(clip.id, entrada);
    return medido.sugestao;
  }
  async function medir_o_clip_assincrono(contexto, par, faixa_lider, faixa, clip, lider, minimos, ceder2) {
    const recusa = _recusa_inicial(contexto, par, clip, lider, minimos);
    if (recusa !== null) return recusa;
    try {
      const medido = await medir_par_assincrono(contexto, faixa_lider, faixa, par, clip.id, ceder2);
      return _registrar_medido(contexto, clip, medido);
    } catch {
      return sugestao_do_pareamento(clip, MOTIVO_SEM_CORRELACAO);
    }
  }

  // live/par-estereo.ts
  var SEPARADORES = /* @__PURE__ */ new Set([" ", "-", "_", ".", "(", ")", "[", "]"]);
  var LADOS_DA_ESQUERDA = /* @__PURE__ */ new Set(["l", "left", "e", "esq", "esquerda"]);
  var LADOS_DA_DIREITA = /* @__PURE__ */ new Set(["r", "right", "d", "dir", "direita"]);
  var TOLERANCIA_DE_LIMITES_S = 1e-3;
  function _tokens(nome) {
    const tokens = [];
    let atual = "";
    for (const caractere of nome) {
      if (!SEPARADORES.has(caractere)) {
        atual += caractere;
        continue;
      }
      if (atual !== "") tokens.push(atual);
      atual = "";
    }
    if (atual !== "") tokens.push(atual);
    return tokens;
  }
  function _lado_do_token(token) {
    const minusculo = token.toLowerCase();
    if (LADOS_DA_ESQUERDA.has(minusculo)) return "e";
    if (LADOS_DA_DIREITA.has(minusculo)) return "d";
    return null;
  }
  function marca_de_lado(nome) {
    const tokens = _tokens(nome);
    let indice = -1;
    let lado = null;
    for (let i = 0; i < tokens.length; i++) {
      const do_token = _lado_do_token(tokens[i]);
      if (do_token === null) continue;
      if (indice >= 0) return null;
      indice = i;
      lado = do_token;
    }
    if (lado === null) return null;
    if (indice !== 0 && indice !== tokens.length - 1) return null;
    const raiz = tokens.filter((_token, i) => i !== indice).map((token) => token.toLowerCase()).join(" ");
    return { raiz, lado };
  }
  function nomes_de_par(a, b) {
    const marca_a = marca_de_lado(a);
    const marca_b = marca_de_lado(b);
    if (marca_a === null || marca_b === null) return false;
    return marca_a.raiz === marca_b.raiz && marca_a.lado !== marca_b.lado;
  }
  function limites_iguais(clips_a, clips_b) {
    if (clips_a.length !== clips_b.length) return false;
    for (let i = 0; i < clips_a.length; i++) {
      const a = clips_a[i], b = clips_b[i];
      if (Math.abs(a.inicio_s - b.inicio_s) > TOLERANCIA_DE_LIMITES_S) return false;
      if (Math.abs(a.fim_s - b.fim_s) > TOLERANCIA_DE_LIMITES_S) return false;
    }
    return true;
  }
  function _grave_do_par(audio_a, audio_b, taxa) {
    const n = Math.min(audio_a.length, audio_b.length);
    const espectro_a = espectro_do_grave(audio_a.subarray(0, n), taxa);
    const espectro_b = espectro_do_grave(audio_b.subarray(0, n), taxa);
    if (parte_do_grave(espectro_a) < PARTE_MINIMA_DO_GRAVE) return null;
    if (parte_do_grave(espectro_b) < PARTE_MINIMA_DO_GRAVE) return null;
    return r_do_grave(espectro_a, espectro_b);
  }
  function som_de_par(audio_a, audio_b, taxa) {
    const analise = analisar_par(audio_a, audio_b, taxa, { receita: "energia" });
    const unico = analise.unico;
    if (unico === null) return { confirma: false, atraso: null, grave: null };
    const atraso = unico.alinhado ? 0 : unico.tau;
    const grave = _grave_do_par(audio_a, audio_b, taxa);
    const confirma = !analise.inverter && Math.abs(atraso) <= PAR_ATRASO_MAXIMO_S * taxa && (grave === null || grave >= PAR_GRAVE_MINIMO);
    return { confirma, atraso, grave };
  }
  function _candidato(a, b, audios, taxa) {
    if (!nomes_de_par(a.nome, b.nome)) return null;
    if (!limites_iguais(a.clips, b.clips)) return null;
    const audio_a = audios.get(a.id);
    const audio_b = audios.get(b.id);
    if (audio_a === void 0 || audio_b === void 0) return null;
    const som = som_de_par(audio_a, audio_b, taxa);
    if (!som.confirma) return null;
    const marca_a = marca_de_lado(a.nome);
    const esquerda = marca_a !== null && marca_a.lado === "e" ? a : b;
    const direita = esquerda === a ? b : a;
    return { esquerda: esquerda.id, direita: direita.id, atraso: som.atraso, grave: som.grave };
  }
  function pares_do_conjunto(faixas, audios, taxa) {
    const usados = /* @__PURE__ */ new Set();
    const pares = [];
    for (let i = 0; i < faixas.length; i++) {
      for (let j = i + 1; j < faixas.length; j++) {
        const a = faixas[i], b = faixas[j];
        if (usados.has(a.id) || usados.has(b.id)) continue;
        const par = _candidato(a, b, audios, taxa);
        if (par === null) continue;
        pares.push(par);
        usados.add(a.id);
        usados.add(b.id);
      }
    }
    return pares;
  }
  function media_do_par(audio_a, audio_b) {
    const n = Math.min(audio_a.length, audio_b.length);
    const media = new Float32Array(n);
    for (let i = 0; i < n; i++) media[i] = (audio_a[i] + audio_b[i]) / 2;
    return media;
  }

  // live/unidades.ts
  function unidades_do_conjunto(lider, seguidoras, audios, taxa, pares) {
    const conjunto = [lider, ...seguidoras];
    const os_pares = pares ?? pares_do_conjunto(conjunto, audios, taxa);
    const medias = new Map(audios);
    for (const par of os_pares) {
      const esquerda = audios.get(par.esquerda);
      const direita = audios.get(par.direita);
      if (esquerda === void 0 || direita === void 0) continue;
      const media = media_do_par(esquerda, direita);
      medias.set(par.esquerda, media);
      medias.set(par.direita, media);
    }
    return {
      pares: os_pares,
      audios: medias,
      lado_da_referencia: outro_lado_da_lider(lider, os_pares),
      copia: copia_do_conjunto(conjunto, os_pares, lider)
    };
  }
  function outro_lado_da_lider(lider, pares) {
    for (const par of pares) {
      if (par.esquerda === lider.id) return par.direita;
      if (par.direita === lider.id) return par.esquerda;
    }
    return null;
  }
  function copia_do_conjunto(conjunto, pares, lider) {
    const copia = /* @__PURE__ */ new Map();
    for (const par of pares) {
      if (par.esquerda === lider.id || par.direita === lider.id) continue;
      const primeiro = primeiro_no_ordem(conjunto, par);
      copia.set(primeiro === par.esquerda ? par.direita : par.esquerda, primeiro);
    }
    return copia;
  }
  function primeiro_no_ordem(conjunto, par) {
    const lugar = (id) => conjunto.findIndex((faixa) => faixa.id === id);
    return lugar(par.esquerda) <= lugar(par.direita) ? par.esquerda : par.direita;
  }
  function clip_correspondente(clips_origem, clips_destino, clip_id) {
    const indice = clips_origem.findIndex((clip) => clip.id === clip_id);
    if (indice < 0) return null;
    const destino = clips_destino[indice];
    if (destino === void 0) return null;
    return destino.id;
  }
  function copiar_sugestao(sugestao, clip) {
    if (sugestao.pedacos === void 0) return { ...sugestao, clip };
    return { ...sugestao, clip, pedacos: [...sugestao.pedacos] };
  }

  // live/conferencia.ts
  function espectro_da_faixa(contexto, faixa) {
    const guardado = contexto.graves.get(faixa);
    if (guardado !== void 0) return guardado;
    const audio = contexto.audios.get(faixa);
    if (audio === void 0) return null;
    const espectro = espectro_do_grave(audio, contexto.taxa);
    contexto.graves.set(faixa, espectro);
    return espectro;
  }
  async function espectro_da_faixa_assincrono(contexto, faixa, ceder2) {
    const guardado = contexto.graves.get(faixa);
    if (guardado !== void 0) return guardado;
    const audio = contexto.audios.get(faixa);
    if (audio === void 0) return null;
    const espectro = await espectro_do_grave_assincrono(audio, contexto.taxa, ceder2);
    contexto.graves.set(faixa, espectro);
    return espectro;
  }
  async function preparar_graves(contexto, faixas, ceder2) {
    for (const faixa of faixas) {
      if (contexto.graves.has(faixa)) continue;
      const audio = contexto.audios.get(faixa);
      if (audio === void 0) continue;
      contexto.graves.set(faixa, await espectro_do_grave_assincrono(audio, contexto.taxa, ceder2));
      await ceder2();
    }
  }
  function tem_pedido(pedidos, clip) {
    const pedido = pedidos.por_clip.get(clip);
    if (pedido === void 0) return false;
    if (pedido.polaridade !== null) return true;
    if (pedido.cortes === null) return false;
    if (pedido.cortes.length === 0 && pedidos.modo === "unico") return false;
    return true;
  }
  function conferir_conjunto(contexto, conjunto) {
    const ref = espectro_da_faixa(contexto, conjunto.lider);
    if (ref === null) return [...conjunto.sugestoes];
    const estado2 = { contexto, conjunto, sugestoes: [...conjunto.sugestoes] };
    const seguidoras = seguidoras_da_conferencia(conjunto);
    const regra = seguidoras.length >= 2 ? "grupo" : "par";
    let acc = grave_inicial(conjunto.unidades, ref);
    for (const faixa of ordem_pelo_grave(contexto, seguidoras)) {
      const espectro = espectro_da_faixa(contexto, faixa);
      if (espectro === null) continue;
      conferir_os_clips(estado2, faixa, espectro, acc, regra);
      acc = acumular_grave(estado2, conjunto.unidades, faixa, espectro, acc);
    }
    copiar_as_sugestoes(estado2);
    return estado2.sugestoes;
  }
  async function conferir_conjunto_assincrono(contexto, conjunto, ceder2) {
    const ref = await espectro_da_faixa_assincrono(contexto, conjunto.lider, ceder2);
    if (ref === null) return [...conjunto.sugestoes];
    const estado2 = { contexto, conjunto, sugestoes: [...conjunto.sugestoes] };
    const seguidoras = seguidoras_da_conferencia(conjunto);
    await preparar_graves(contexto, seguidoras, ceder2);
    const regra = seguidoras.length >= 2 ? "grupo" : "par";
    let acc = grave_inicial(conjunto.unidades, ref);
    for (const faixa of ordem_pelo_grave(contexto, seguidoras)) {
      const espectro = espectro_da_faixa(contexto, faixa);
      if (espectro === null) continue;
      await conferir_os_clips_assincrono(estado2, faixa, espectro, acc, regra, ceder2);
      acc = acumular_grave(estado2, conjunto.unidades, faixa, espectro, acc);
      await ceder2();
    }
    copiar_as_sugestoes(estado2);
    return estado2.sugestoes;
  }
  function acumular_grave(estado2, unidades, faixa, espectro, acc) {
    const { taus, inversores } = deslocamento_dos_pedacos(estado2, faixa, espectro);
    const d = deslocado(espectro, taus, inversores);
    return e_primeiro_lado(unidades, faixa) ? somar([acc, d, d]) : somar([acc, d]);
  }
  function seguidoras_da_conferencia(conjunto) {
    const unidades = conjunto.unidades;
    if (unidades === void 0) return [...conjunto.seguidoras];
    const fora = new Set(unidades.copia.keys());
    if (unidades.lado_da_referencia !== null) fora.add(unidades.lado_da_referencia);
    return conjunto.seguidoras.filter((faixa) => !fora.has(faixa));
  }
  function grave_inicial(unidades, ref) {
    if (unidades === void 0 || unidades.lado_da_referencia === null) return ref;
    return somar([ref, ref]);
  }
  function e_primeiro_lado(unidades, faixa) {
    if (unidades === void 0) return false;
    for (const primeiro of unidades.copia.values()) {
      if (primeiro === faixa) return true;
    }
    return false;
  }
  function copiar_as_sugestoes(estado2) {
    const unidades = estado2.conjunto.unidades;
    if (unidades === void 0) return;
    for (const [segundo, primeiro] of unidades.copia) {
      const clips_do_segundo = estado2.conjunto.clips_da_faixa(segundo);
      const clips_do_primeiro = estado2.conjunto.clips_da_faixa(primeiro);
      for (const clip of clips_do_segundo) {
        const id_do_primeiro = clip_correspondente(clips_do_segundo, clips_do_primeiro, clip.id);
        if (id_do_primeiro === null) continue;
        const original = estado2.sugestoes.find((item) => item.clip === id_do_primeiro);
        if (original === void 0 || original.pedacos === void 0) continue;
        const copia = copiar_sugestao(original, clip.id);
        estado2.sugestoes = estado2.sugestoes.map((item) => item.clip === clip.id ? copia : item);
      }
    }
  }
  function guardada_para_conferir(estado2, clip_id) {
    const sugestao = estado2.sugestoes.find((item) => item.clip === clip_id);
    if (sugestao === void 0 || sugestao.pedacos === void 0) return null;
    const guardada = estado2.contexto.observacoes.get(clip_id);
    if (guardada === void 0) return null;
    if (tem_pedido(estado2.contexto.pedidos, clip_id)) return null;
    return guardada;
  }
  function aplicar_sugestao_conferida(estado2, clip, guardada, s) {
    const sugestao = sugestao_da_analise(clip.id, s.analise, guardada.inicio_s);
    estado2.sugestoes = estado2.sugestoes.map((item) => item.clip === clip.id ? sugestao : item);
    if (s.receita !== guardada.receita) {
      estado2.contexto.observacoes.set(clip.id, {
        observacao: s.observacao,
        inicio_s: guardada.inicio_s,
        receita: s.receita,
        outra: guardada.observacao,
        // A testemunha e sempre a receita que nao deu a sugestao, e so existe na fonte automatica.
        testemunha: guardada.testemunha === void 0 ? void 0 : guardada.observacao
      });
    }
  }
  function conferir_os_clips(estado2, faixa, espectro, acc, regra) {
    for (const clip of estado2.conjunto.clips_da_faixa(faixa)) {
      const guardada = guardada_para_conferir(estado2, clip.id);
      if (guardada === null) continue;
      conferir_o_clip(estado2, faixa, clip, espectro, acc, regra, guardada);
    }
  }
  async function conferir_os_clips_assincrono(estado2, faixa, espectro, acc, regra, ceder2) {
    for (const clip of estado2.conjunto.clips_da_faixa(faixa)) {
      const guardada = guardada_para_conferir(estado2, clip.id);
      if (guardada === null) continue;
      await conferir_o_clip_assincrono(estado2, faixa, clip, espectro, acc, regra, guardada, ceder2);
      await ceder2();
    }
  }
  function decidir(estado2, faixa, clip, entrada, outra) {
    const regras = estado2.contexto.regras_novas;
    const guia = estado2.contexto.audios.get(estado2.conjunto.lider);
    const alvo = estado2.contexto.audios.get(faixa);
    if (regras === void 0 || guia === void 0 || alvo === void 0) return sugerir({ ...entrada, outra });
    const taxa = estado2.contexto.taxa;
    return regras({ ...entrada, outra }, fatiar(guia, clip, taxa), fatiar(alvo, clip, taxa), taxa, estado2.contexto.fonte ?? "auto");
  }
  function entrada_do_clip(estado2, clip, espectro, acc, regra, guardada) {
    return {
      observacao: guardada.observacao,
      opcoes: opcoes_dos_cortes(estado2.contexto.pedidos, clip.id, guardada.inicio_s),
      ref: acc,
      alvo: espectro,
      inicio_s: clip.inicio_s,
      fim_s: clip.fim_s,
      regra,
      testemunha: testemunha_do_clip(estado2.contexto.pedidos, clip.id, guardada)
    };
  }
  function conferir_o_clip(estado2, faixa, clip, espectro, acc, regra, guardada) {
    const s = decidir(
      estado2,
      faixa,
      clip,
      entrada_do_clip(estado2, clip, espectro, acc, regra, guardada),
      () => guardada.outra ?? observar_com_a_receita(
        estado2.contexto,
        estado2.conjunto.lider,
        faixa,
        clip,
        outra_receita(guardada)
      )
    );
    aplicar_sugestao_conferida(estado2, clip, guardada, s);
  }
  async function conferir_o_clip_assincrono(estado2, faixa, clip, espectro, acc, regra, guardada, ceder2) {
    const entrada = entrada_do_clip(estado2, clip, espectro, acc, regra, guardada);
    const outra_assincrona = async () => guardada.outra ?? await observar_com_a_receita_assincrono(
      estado2.contexto,
      estado2.conjunto.lider,
      faixa,
      clip,
      outra_receita(guardada),
      ceder2
    );
    if (estado2.contexto.regras_novas !== void 0) {
      const outra = await outra_assincrona();
      aplicar_sugestao_conferida(estado2, clip, guardada, decidir(estado2, faixa, clip, entrada, () => outra));
      return;
    }
    const s = await sugerir_assincrono({ ...entrada, outra: outra_assincrona });
    aplicar_sugestao_conferida(estado2, clip, guardada, s);
  }
  function testemunha_do_clip(pedidos, clip, guardada) {
    if ((pedido_de(pedidos, clip)?.polaridade ?? null) !== null) return void 0;
    return guardada.testemunha;
  }
  function opcoes_dos_cortes(pedidos, clip, inicio_s) {
    const cortes = cortes_do_pedido(pedidos, clip);
    if (cortes === null) return {};
    return { cortes: cortes.map((corte) => corte - inicio_s) };
  }
  function outra_receita(guardada) {
    return (guardada.receita ?? "dialogo") === "dialogo" ? "energia" : "dialogo";
  }
  function ordem_pelo_grave(contexto, seguidoras) {
    const com_grave = [];
    for (const [lugar, faixa] of seguidoras.entries()) {
      const espectro = espectro_da_faixa(contexto, faixa);
      if (espectro === null) continue;
      com_grave.push({ faixa, energia: energia_do_grave(espectro), lugar });
    }
    return com_grave.sort((a, b) => b.energia - a.energia || a.lugar - b.lugar).map((item) => item.faixa);
  }
  function energia_do_grave(espectro) {
    let soma = 0;
    for (const janela of espectro.janelas) soma += janela.e_grave;
    return soma;
  }
  function deslocamento_dos_pedacos(estado2, faixa, espectro) {
    const sugestoes = sugestoes_da_faixa(estado2, faixa);
    const taus = [];
    const inversores = [];
    for (const janela of espectro.janelas) {
      const centro = (janela.inicio + espectro.W / 2) / espectro.taxa;
      const pedaco = pedaco_da_janela(sugestoes, centro);
      taus.push(pedaco === null ? 0 : pedaco.amostras);
      inversores.push(pedaco === null ? false : pedaco.inverter);
    }
    return { taus, inversores };
  }
  function sugestoes_da_faixa(estado2, faixa) {
    const ids = new Set(estado2.conjunto.clips_da_faixa(faixa).map((clip) => clip.id));
    return estado2.sugestoes.filter((sugestao) => ids.has(sugestao.clip));
  }
  function pedaco_da_janela(sugestoes, centro) {
    for (const sugestao of sugestoes) {
      for (const pedaco of sugestao.pedacos ?? []) {
        if (pedaco.inicio_s <= centro && centro < pedaco.fim_s) {
          return { amostras: pedaco.amostras, inverter: sugestao.inverter };
        }
      }
    }
    return null;
  }

  // live/conjuntos.ts
  var ID_SELECAO = "selecao";
  var NOME_SELECAO = "Sele\xE7\xE3o";
  var ID_SEM_GRUPO = "sem-grupo";
  var NOME_SEM_GRUPO = "Sem grupo";
  function conjuntos_das_faixas(faixas) {
    if (faixas.every((faixa) => faixa.grupo === void 0)) {
      return [{ id: ID_SELECAO, nome: NOME_SELECAO, faixas: faixas.map((faixa) => faixa.id) }];
    }
    const grupos = /* @__PURE__ */ new Map();
    const soltas = [];
    for (const faixa of faixas) {
      const grupo = faixa.grupo;
      if (grupo === void 0) {
        soltas.push(faixa.id);
        continue;
      }
      const existente = grupos.get(grupo.id);
      if (existente === void 0) grupos.set(grupo.id, { nome: grupo.nome, faixas: [faixa.id] });
      else existente.faixas.push(faixa.id);
    }
    const saida = [];
    for (const [id, grupo] of grupos) saida.push({ id, nome: grupo.nome, faixas: [...grupo.faixas] });
    if (soltas.length > 0) saida.push({ id: ID_SEM_GRUPO, nome: NOME_SEM_GRUPO, faixas: soltas });
    return saida;
  }

  // core/fracionario.ts
  var BETA = 8;
  var PASSOS_JANELA = 4096;
  function _i0(x) {
    const metade = x * x / 4;
    let termo = 1;
    let soma = 1;
    for (let k = 1; k < 64; k++) {
      termo *= metade / (k * k);
      soma += termo;
      if (termo <= soma * 1e-17) break;
    }
    return soma;
  }
  var JANELA = (() => {
    const norma = _i0(BETA);
    const tabela = new Float64Array(PASSOS_JANELA + 1);
    for (let i = 0; i <= PASSOS_JANELA; i++) {
      const u = i / PASSOS_JANELA;
      const raiz = Math.sqrt(Math.max(0, 1 - u * u));
      tabela[i] = _i0(BETA * raiz) / norma;
    }
    return tabela;
  })();
  var DEGRAUS = JANELA.map((valor, i) => (JANELA[i + 1] ?? valor) - valor);

  // live/recusa-da-copia.ts
  var RECUSAS = /* @__PURE__ */ new WeakMap();
  function recusa_do_par(par) {
    return par === void 0 ? void 0 : RECUSAS.get(par);
  }
  function recusa_do_pedido(pedido) {
    return pedido.a_mao === true ? "a_mao" : recusa_do_par(pedido.processamento);
  }

  // live/processamento.ts
  function so_o_clip(par, taxa) {
    const primeira = par.pecas[0];
    const ultima = par.pecas.at(-1);
    if (primeira === void 0 || ultima === void 0) return par;
    const inicio = Math.max(0, Math.round(primeira.inicio_s * taxa));
    const fim = Math.max(inicio, Math.round(ultima.fim_s * taxa));
    const desloca = inicio / taxa;
    return {
      guia: par.guia.subarray(inicio, fim),
      alvo: par.alvo.subarray(inicio, fim),
      inicio_clip_s: par.inicio_clip_s - desloca,
      pecas: par.pecas.map((p) => ({ ...p, inicio_s: p.inicio_s - desloca, fim_s: p.fim_s - desloca }))
    };
  }
  var MAX_QUADROS = 15 * 60 * 96e3;
  var MAX_QUADROS_DA_COPIA = 2 * MAX_QUADROS + 2 * 192e3;
  var MAX_BYTES_RECORTE = 1024 * 1024 * 1024;
  function longo_para_a_copia(inicio_s, fim_s, taxa) {
    return Math.round(fim_s * taxa) - Math.round(inicio_s * taxa) > MAX_QUADROS;
  }

  // live/reuniao.ts
  function peca_no_trecho(peca, trecho_inicio_beats, segundos_por_beat, taxa) {
    const escala = segundos_por_beat * taxa;
    return {
      inicio: Math.round((peca.inicio - trecho_inicio_beats) * escala),
      fim: Math.round((peca.fim - trecho_inicio_beats) * escala),
      amostras: peca.amostras
    };
  }
  function distancia_ate(peca, x) {
    const inicio = peca.inicio + peca.amostras;
    const fim = peca.fim + peca.amostras;
    if (x < inicio) return inicio - x;
    if (x >= fim) return x - fim + 1;
    return 0;
  }
  function mais_proxima(pecas, x) {
    let melhor = pecas[0];
    let distancia = Number.POSITIVE_INFINITY;
    for (const peca of pecas) {
      const d = distancia_ate(peca, x);
      if (d < distancia) {
        distancia = d;
        melhor = peca;
      }
    }
    return melhor;
  }
  function preencher_frestas(saida, audio, pecas, comecar, terminar, sinal) {
    const cobertas = pecas.map((peca) => [peca.inicio + peca.amostras, peca.fim + peca.amostras]).sort((a, b) => a[0] - b[0]);
    const limites = [Math.max(0, comecar), Math.min(audio.length, terminar)];
    let cursor = comecar;
    for (const [inicio, fim] of cobertas) {
      if (inicio > cursor) {
        preencher_fresta(saida, audio, pecas, cursor, Math.min(inicio, terminar), sinal, limites);
      }
      cursor = Math.max(cursor, fim);
    }
    preencher_fresta(saida, audio, pecas, cursor, terminar, sinal, limites);
  }
  function preencher_fresta(saida, audio, pecas, inicio, fim, sinal, limites) {
    for (let x = inicio; x < fim; x += 1) {
      const y = x - mais_proxima(pecas, x).amostras;
      saida[x] = y >= limites[0] && y < limites[1] ? sinal * audio[y] : 0;
    }
  }
  function alvo_da_divisao(audio, divisao, trecho_inicio_beats, segundos_por_beat, taxa) {
    const saida = new Float32Array(audio.length);
    const pecas = divisao.pecas.map((peca) => peca_no_trecho(peca, trecho_inicio_beats, segundos_por_beat, taxa));
    if (pecas.length === 0) return saida;
    const comecar = Math.min(...pecas.map((peca) => peca.inicio));
    const terminar = Math.max(...pecas.map((peca) => peca.fim));
    const sinal = divisao.inverter ? -1 : 1;
    for (const peca of pecas) {
      for (let x = peca.inicio + peca.amostras; x < peca.fim + peca.amostras; x += 1) {
        if (x < comecar || x >= terminar) continue;
        const y = x - peca.amostras;
        if (y < 0 || y >= audio.length) continue;
        saida[x] = sinal * audio[y];
      }
    }
    preencher_frestas(saida, audio, pecas, comecar, terminar, sinal);
    return saida;
  }

  // live/reuniao-sessao.ts
  var FALTA_MAXIMA_S = 0.25;
  function trechos_da_parte(parte2, relogio) {
    const { peca, amostras, pedacos } = parte2;
    const segundos = (beats) => (beats - relogio.trecho.inicio) * relogio.segundos_por_beat;
    const inicio_s = segundos(peca.inicio);
    const fim_s = segundos(peca.fim);
    const tau = peca.amostras + amostras;
    if (pedacos === void 0) return [{ inicio_s, fim_s, tau }];
    return pedacos.map((p, i) => ({
      inicio_s: inicio_s + p.inicio_s,
      fim_s: i === pedacos.length - 1 ? fim_s : inicio_s + p.fim_s,
      tau: tau + p.amostras
    }));
  }
  function par_da_reuniao(divisao, partes, guia, agora, relogio) {
    if (partes.length < 2 || partes.some((parte2) => parte2.inverter !== partes[0].inverter)) return null;
    const trechos = partes.flatMap((parte2) => trechos_da_parte(parte2, relogio));
    const inicio_clip_s = trechos[0].inicio_s;
    if (inicio_clip_s < -FALTA_MAXIMA_S || trechos.at(-1).fim_s > relogio.duracao_s + FALTA_MAXIMA_S) return null;
    const pecas = trechos.map((p) => ({ ...p, inicio_s: Math.max(0, p.inicio_s), fim_s: Math.min(relogio.duracao_s, p.fim_s) })).filter((p) => p.fim_s > p.inicio_s);
    if (pecas.length === 0) return null;
    const alvo = alvo_da_divisao(agora, divisao, relogio.trecho.inicio, relogio.segundos_por_beat, relogio.taxa);
    return so_o_clip({ guia, alvo, inicio_clip_s, pecas }, relogio.taxa);
  }

  // live/duvidas-par.ts
  function chave_do_par(a, b) {
    return [a, b].sort().join("|");
  }
  function criar_escolhas() {
    return { respostas: /* @__PURE__ */ new Map(), marcas: /* @__PURE__ */ new Map() };
  }
  var SEM_MEASURE = { confirma: false, atraso: null, grave: null };
  function _som(a, b, audios, taxa) {
    const audio_a = audios.get(a);
    const audio_b = audios.get(b);
    if (audio_a === void 0 || audio_b === void 0) return SEM_MEASURE;
    return som_de_par(audio_a, audio_b, taxa);
  }
  function _de_fora(reconhecidos, escolhas) {
    const fora = /* @__PURE__ */ new Set();
    for (const par of reconhecidos) {
      fora.add(par.esquerda);
      fora.add(par.direita);
    }
    for (const id of escolhas.marcas.keys()) fora.add(id);
    for (const chave of escolhas.respostas.keys()) {
      for (const id of chave.split("|")) fora.add(id);
    }
    return fora;
  }
  function _duvida_de_nome(a, b, audios, taxa) {
    if (!nomes_de_par(a.nome, b.nome)) return false;
    if (!limites_iguais(a.clips, b.clips)) return false;
    return !_som(a.id, b.id, audios, taxa).confirma;
  }
  function _duvida_de_som(a, b, audios, taxa) {
    if (nomes_de_par(a.nome, b.nome)) return false;
    if (!limites_iguais(a.clips, b.clips)) return false;
    const som = _som(a.id, b.id, audios, taxa);
    if (!som.confirma) return false;
    return som.atraso !== null && Math.abs(som.atraso) > T_ALINHADO;
  }
  function _duvidas_de_nome(faixas, ocupadas, audios, taxa) {
    const duvidas = [];
    for (let i = 0; i < faixas.length; i++) {
      for (let j = i + 1; j < faixas.length; j++) {
        const a = faixas[i], b = faixas[j];
        if (ocupadas.has(a.id) || ocupadas.has(b.id)) continue;
        if (!_duvida_de_nome(a, b, audios, taxa)) continue;
        duvidas.push({ a: a.id, b: b.id, tipo: "nome" });
        ocupadas.add(a.id);
        ocupadas.add(b.id);
      }
    }
    return duvidas;
  }
  function _duvidas_de_som(faixas, ocupadas, audios, taxa) {
    const duvidas = [];
    for (let i = 0; i + 1 < faixas.length; i++) {
      const a = faixas[i], b = faixas[i + 1];
      if (ocupadas.has(a.id) || ocupadas.has(b.id)) continue;
      if (!_duvida_de_som(a, b, audios, taxa)) continue;
      duvidas.push({ a: a.id, b: b.id, tipo: "som" });
      ocupadas.add(a.id);
      ocupadas.add(b.id);
    }
    return duvidas;
  }
  function duvidas_do_conjunto(faixas, audios, taxa, reconhecidos, escolhas) {
    const ocupadas = _de_fora(reconhecidos, escolhas);
    const duvidas = _duvidas_de_nome(faixas, ocupadas, audios, taxa);
    if (faixas.length < 3) return duvidas;
    for (const duvida of _duvidas_de_som(faixas, ocupadas, audios, taxa)) duvidas.push(duvida);
    return duvidas;
  }
  function _par(faixas, a, b, audios, taxa) {
    const lugar_a = faixas.findIndex((faixa) => faixa.id === a);
    const lugar_b = faixas.findIndex((faixa) => faixa.id === b);
    if (lugar_a < 0 || lugar_b < 0) return null;
    const esquerda = lugar_a <= lugar_b ? a : b;
    const direita = lugar_a <= lugar_b ? b : a;
    const som = _som(esquerda, direita, audios, taxa);
    return { esquerda, direita, atraso: som.atraso, grave: som.grave };
  }
  function _marca_valida(escolhas, x, y) {
    if (!escolhas.marcas.has(y)) return true;
    return escolhas.marcas.get(y) === x;
  }
  function _par_da_marca(contexto, x, y) {
    const faixa_x = contexto.faixas.find((faixa) => faixa.id === x);
    const faixa_y = contexto.faixas.find((faixa) => faixa.id === y);
    if (faixa_x === void 0 || faixa_y === void 0) return null;
    if (!limites_iguais(faixa_x.clips, faixa_y.clips)) return null;
    if (contexto.ocupadas.has(x) || contexto.ocupadas.has(y)) return null;
    return _par(contexto.faixas, x, y, contexto.audios, contexto.taxa);
  }
  function _pares_da_mao(contexto) {
    for (const [x, y] of contexto.escolhas.marcas) {
      if (y === null) continue;
      if (!_marca_valida(contexto.escolhas, x, y)) continue;
      const par = _par_da_marca(contexto, x, y);
      if (par === null) continue;
      contexto.pares.push(par);
      contexto.ocupadas.add(par.esquerda);
      contexto.ocupadas.add(par.direita);
    }
  }
  function _par_da_resposta(contexto, chave) {
    const ids = chave.split("|");
    if (ids.length !== 2) return null;
    const a = ids[0];
    const b = ids[1];
    if (contexto.escolhas.marcas.has(a) || contexto.escolhas.marcas.has(b)) return null;
    if (contexto.ocupadas.has(a) || contexto.ocupadas.has(b)) return null;
    return _par(contexto.faixas, a, b, contexto.audios, contexto.taxa);
  }
  function _pares_das_respostas(contexto) {
    for (const [chave, resposta] of contexto.escolhas.respostas) {
      if (resposta !== "juntas") continue;
      const par = _par_da_resposta(contexto, chave);
      if (par === null) continue;
      contexto.pares.push(par);
      contexto.ocupadas.add(par.esquerda);
      contexto.ocupadas.add(par.direita);
    }
  }
  function _par_sobra(contexto, par) {
    const marcas = contexto.escolhas.marcas;
    if (marcas.has(par.esquerda) || marcas.has(par.direita)) return false;
    const chave = chave_do_par(par.esquerda, par.direita);
    if (contexto.escolhas.respostas.get(chave) === "separadas") return false;
    if (contexto.ocupadas.has(par.esquerda) || contexto.ocupadas.has(par.direita)) return false;
    return true;
  }
  function _pares_reconhecidos(contexto, reconhecidos) {
    for (const par of reconhecidos) {
      if (!_par_sobra(contexto, par)) continue;
      const inteiro2 = _par(
        contexto.faixas,
        par.esquerda,
        par.direita,
        contexto.audios,
        contexto.taxa
      );
      if (inteiro2 === null) continue;
      contexto.pares.push(inteiro2);
      contexto.ocupadas.add(inteiro2.esquerda);
      contexto.ocupadas.add(inteiro2.direita);
    }
  }
  function pares_efetivos(faixas, audios, taxa, reconhecidos, escolhas) {
    const contexto = {
      faixas,
      audios,
      taxa,
      escolhas,
      ocupadas: /* @__PURE__ */ new Set(),
      pares: []
    };
    _pares_da_mao(contexto);
    _pares_das_respostas(contexto);
    _pares_reconhecidos(contexto, reconhecidos);
    return contexto.pares;
  }
  function faixas_em_duvida(duvidas) {
    const ids = /* @__PURE__ */ new Set();
    for (const duvida of duvidas) {
      ids.add(duvida.a);
      ids.add(duvida.b);
    }
    return ids;
  }

  // live/escolhas-par.ts
  function guardar_resposta(escolhas, a, b, resposta) {
    if (resposta !== "juntas" && resposta !== "separadas") return;
    escolhas.respostas.set(chave_do_par(a, b), resposta);
  }
  function guardar_marca(escolhas, faixa, com) {
    if (com === null) {
      const antigo = escolhas.marcas.get(faixa);
      if (typeof antigo === "string") escolhas.marcas.set(antigo, null);
      escolhas.marcas.set(faixa, null);
      return;
    }
    escolhas.marcas.set(faixa, com);
    escolhas.marcas.set(com, faixa);
  }
  function pares_e_duvidas(faixas, audios, taxa, escolhas) {
    const reconhecidos = pares_do_conjunto(faixas, audios, taxa);
    return {
      pares: pares_efetivos(faixas, audios, taxa, reconhecidos, escolhas),
      duvidas: duvidas_do_conjunto(faixas, audios, taxa, reconhecidos, escolhas)
    };
  }

  // live/memoria-par.ts
  var VERSAO_MEMORIA_PAR = 1;
  var MAXIMO_PARES = 200;
  function nomes_ordenados(a, b) {
    return a <= b ? [a, b] : [b, a];
  }
  function chave_nomes(a, b) {
    const [primeiro, segundo] = nomes_ordenados(a, b);
    return JSON.stringify([primeiro, segundo]);
  }
  function entrada_valida(item) {
    if (typeof item !== "object" || item === null) return null;
    const reg = item;
    if (typeof reg.a !== "string" || typeof reg.b !== "string" || reg.a === reg.b) return null;
    if (reg.escolha !== "juntas" && reg.escolha !== "separadas" && reg.escolha !== "marca") return null;
    const [a, b] = nomes_ordenados(reg.a, reg.b);
    return { a, b, escolha: reg.escolha };
  }
  function ler_entradas_memoria(json2) {
    if (json2 === null) return [];
    let bruto;
    try {
      bruto = JSON.parse(json2);
    } catch {
      return [];
    }
    if (typeof bruto !== "object" || bruto === null) return [];
    const doc = bruto;
    if (doc.versao !== VERSAO_MEMORIA_PAR || !Array.isArray(doc.pares)) return [];
    const mapa = /* @__PURE__ */ new Map();
    for (const item of doc.pares) {
      const entrada = entrada_valida(item);
      if (entrada === null) continue;
      const chave = chave_nomes(entrada.a, entrada.b);
      mapa.delete(chave);
      mapa.set(chave, entrada);
    }
    return [...mapa.values()];
  }
  function atualizar_entrada(mapa, nome_a, nome_b, escolha) {
    if (nome_a === nome_b) return;
    const [a, b] = nomes_ordenados(nome_a, nome_b);
    const chave = chave_nomes(a, b);
    mapa.delete(chave);
    mapa.set(chave, { a, b, escolha });
  }
  function remover_marcas_de(mapa, nome, excecao) {
    for (const [chave, entrada] of mapa) {
      if (chave === excecao || entrada.escolha !== "marca") continue;
      if (entrada.a === nome || entrada.b === nome) mapa.delete(chave);
    }
  }
  function procurar_chave_nas_faixas(chave, faixas) {
    for (const fa of faixas) {
      for (const fb of faixas) {
        if (fa.id < fb.id && chave_do_par(fa.id, fb.id) === chave && fa.nome !== fb.nome) {
          return [fa.nome, fb.nome];
        }
      }
    }
    return null;
  }
  function nomes_da_chave(chave, nomes_por_id, faixas) {
    const separador = chave.indexOf("|");
    if (separador >= 0 && chave.indexOf("|", separador + 1) < 0) {
      const na = nomes_por_id.get(chave.slice(0, separador));
      const nb = nomes_por_id.get(chave.slice(separador + 1));
      if (na === void 0 || nb === void 0 || na === nb) return null;
      return [na, nb];
    }
    return procurar_chave_nas_faixas(chave, faixas);
  }
  function aplicar_marcas_nulas(mapa, escolhas, nomes_por_id) {
    for (const [id, com] of escolhas.marcas) {
      if (com !== null) continue;
      const nome = nomes_por_id.get(id);
      if (nome !== void 0) remover_marcas_de(mapa, nome, null);
    }
  }
  function aplicar_respostas(mapa, escolhas, nomes_por_id, faixas) {
    for (const [chave, resposta] of escolhas.respostas) {
      const par = nomes_da_chave(chave, nomes_por_id, faixas);
      if (par !== null) atualizar_entrada(mapa, par[0], par[1], resposta);
    }
  }
  function aplicar_marcas_ativas(mapa, escolhas, nomes_por_id) {
    for (const [id, com] of escolhas.marcas) {
      if (com === null) continue;
      const volta = escolhas.marcas.get(com);
      if (volta !== void 0 && volta !== id) continue;
      const na = nomes_por_id.get(id);
      const nb = nomes_por_id.get(com);
      if (na === void 0 || nb === void 0 || na === nb) continue;
      const chave = chave_nomes(na, nb);
      remover_marcas_de(mapa, na, chave);
      remover_marcas_de(mapa, nb, chave);
      atualizar_entrada(mapa, na, nb, "marca");
    }
  }
  function serializar_escolhas_par(escolhas, faixas, anterior = null, limite = MAXIMO_PARES) {
    const mapa = /* @__PURE__ */ new Map();
    for (const entrada of ler_entradas_memoria(anterior)) mapa.set(chave_nomes(entrada.a, entrada.b), entrada);
    const nomes_por_id = new Map(faixas.map((f) => [f.id, f.nome]));
    aplicar_marcas_nulas(mapa, escolhas, nomes_por_id);
    aplicar_respostas(mapa, escolhas, nomes_por_id, faixas);
    aplicar_marcas_ativas(mapa, escolhas, nomes_por_id);
    const teto = Math.max(0, limite);
    const todas = [...mapa.values()];
    const pares = todas.length > teto ? todas.slice(todas.length - teto) : todas;
    return JSON.stringify({ versao: VERSAO_MEMORIA_PAR, pares });
  }
  function restaurar_escolhas_par(json2, faixas) {
    const escolhas = criar_escolhas();
    const repetidos = new Set(faixas.map((f) => f.nome).filter((nome, i, todos) => todos.indexOf(nome) !== i));
    const ids_por_nome = new Map(faixas.filter((f) => !repetidos.has(f.nome)).map((f) => [f.nome, f.id]));
    for (const entrada of ler_entradas_memoria(json2)) {
      const id_a = ids_por_nome.get(entrada.a);
      const id_b = ids_por_nome.get(entrada.b);
      if (id_a === void 0 || id_b === void 0 || id_a === id_b) continue;
      if (entrada.escolha === "marca") guardar_marca(escolhas, id_a, id_b);
      else guardar_resposta(escolhas, id_a, id_b, entrada.escolha);
    }
    return escolhas;
  }
  async function carregar_memoria_par(armazem, escolhas, faixas) {
    if (armazem.ler_memoria_par === void 0) return;
    let json2 = null;
    try {
      json2 = await armazem.ler_memoria_par();
    } catch {
      return;
    }
    const restauradas = restaurar_escolhas_par(json2, faixas);
    for (const [chave, resposta] of restauradas.respostas) escolhas.respostas.set(chave, resposta);
    for (const [faixa, com] of restauradas.marcas) escolhas.marcas.set(faixa, com);
  }
  async function salvar_memoria_par(armazem, escolhas, faixas) {
    if (armazem.guardar_memoria_par === void 0) return;
    let anterior = null;
    if (armazem.ler_memoria_par !== void 0) {
      try {
        anterior = await armazem.ler_memoria_par();
      } catch {
        anterior = null;
      }
    }
    const json2 = serializar_escolhas_par(escolhas, faixas, anterior);
    try {
      await armazem.guardar_memoria_par(json2);
    } catch {
    }
  }
  function guardar_separacao_par(escolhas, pares, faixa, com) {
    if (com !== null) {
      escolhas.respostas.delete(chave_do_par(faixa, com));
      return;
    }
    const par = pares.find((item) => item.esquerda === faixa || item.direita === faixa);
    if (par !== void 0) guardar_resposta(escolhas, par.esquerda, par.direita, "separadas");
  }

  // live/licenca/textos.ts
  var MSG_ACTIVATED = "PhaseSlip is activated on this computer";
  var MSG_EMPTY = "enter the license key";
  var MSG_NO_PRODUCT = "product not configured";
  var MSG_LUNA_CRYPTO = "this LUNA version cannot check the license; update LUNA";
  var MSG_NO_SERVER = "license server not configured";
  var MSG_CONNECT_VERIFY = "connect to the internet to verify the license";
  var MSG_TRIAL_ENDED_SERVER = "your trial has ended; buy a license at {buy}";
  var MSG_INVALID = "this license key is not valid for PhaseSlip";
  var MSG_OFFLINE = "activation needs internet once; try again";
  var MSG_MACHINE_ID = "the id of this computer could not be read; try again in a minute";
  var MSG_MACHINE_ID_SUPORTE = "PhaseSlip could not identify this computer, so the key cannot be activated here. Write to {email} and say this message appeared.";
  var MSG_CANCELLED = "this purchase was refunded or disputed; the key no longer activates PhaseSlip";
  var MSG_UNEXPECTED = "the license server gave an unexpected answer; try again";
  var MSG_CLOCK_WRONG = "the date and time of this computer look wrong; correct them and try again";
  var MSG_IN_USE = "this key is already active on another computer or in another Windows account of this computer; {support} to reset it";
  var MSG_SAVE_FAILED = "the activation could not save the license file: {erro}";
  var MSG_TRIAL_ACTIVATED = "PhaseSlip is activated on this computer; the {days}-day trial ends on {date}";
  var MSG_TRIAL_USED = "this computer already used its trial; buy a license at {buy}";
  var MSG_TRIAL_KEY_USED = "this trial key was already used; buy a license at {buy}";
  var MSG_TRIAL_ENDED = "your {days}-day trial ended on {date}; buy a license at {buy}";
  var MSG_PAID_ACTIVE = "PhaseSlip is already activated on this computer with a paid license";
  var MSG_PAID_DEACTIVATED = "this computer has a paid license; reactivate it with the paid key";
  var MSG_TRIAL_SAVE_FAILED = "the trial could not save the license file: {erro}; the trial key was already counted, so {support} to finish the activation";
  var MSG_DEACTIVATED = "PhaseSlip is no longer activated on this computer";
  var MSG_NOT_ACTIVE = "PhaseSlip was not activated on this computer";
  var MSG_REMOVE_FAILED = "the activation could not be removed: {erro}";
  var MSG_TRIAL_NO_MOVE = "a trial cannot be moved; it ends on {date}";
  var UNKNOWN_DATE = "an unknown date";
  var MSG_LOCK_ALIGN = "Activate PhaseSlip to apply alignment.";
  var MSG_LOCK_SPLIT = "Activate PhaseSlip to split clips.";
  var MSG_LOCK_POLARITY = "Activate PhaseSlip to change polarity.";
  var MSG_LOCK_DEFAULT = "Activate PhaseSlip to apply changes.";
  var MENSAGENS_REDE = {
    no_connection: "PhaseSlip could not reach the license server. Check the internet connection and try again.",
    server_busy: "The license server is busy. Wait a minute and try again.",
    server_error: "The license server is having trouble. Try again later.",
    proxy_error: "A proxy is blocking the connection to the license server. Check the proxy settings or try another network.",
    tls_error: "The secure connection to the license server was refused by this computer (often an antivirus or a company network). Allow PhaseSlip or try another network."
  };
  function formatar(modelo, valores) {
    let saida = modelo;
    for (const [chave, valor] of Object.entries(valores)) {
      saida = saida.replaceAll(`{${chave}}`, String(valor));
    }
    return saida;
  }
  var EM_PORTUGUES = {
    [MSG_ACTIVATED]: "O PhaseSlip est\xE1 ativado neste computador",
    [MSG_EMPTY]: "digite a chave de licen\xE7a",
    [MSG_NO_PRODUCT]: "produto n\xE3o configurado",
    [MSG_INVALID]: "esta chave de licen\xE7a n\xE3o vale para o PhaseSlip",
    [MSG_OFFLINE]: "a ativa\xE7\xE3o precisa de internet uma vez; tente de novo",
    [MSG_MACHINE_ID]: "n\xE3o deu para ler a identidade deste computador; tente de novo em um minuto",
    [MSG_MACHINE_ID_SUPORTE]: "O PhaseSlip n\xE3o conseguiu identificar este computador, ent\xE3o a chave n\xE3o pode ser ativada aqui. Escreva para {email} e diga que esta mensagem apareceu.",
    [MSG_CANCELLED]: "esta compra foi reembolsada ou contestada; a chave n\xE3o ativa mais o PhaseSlip",
    [MSG_UNEXPECTED]: "o servidor de licen\xE7as deu uma resposta inesperada; tente de novo",
    [MSG_CLOCK_WRONG]: "a data e a hora deste computador parecem erradas; corrija-as e tente de novo",
    [MSG_IN_USE]: "esta chave j\xE1 est\xE1 ativa em outro computador ou em outra conta do Windows deste computador; {support} para liber\xE1-la",
    [MSG_SAVE_FAILED]: "a ativa\xE7\xE3o n\xE3o conseguiu gravar o arquivo de licen\xE7a: {erro}",
    [MSG_TRIAL_ACTIVATED]: "O PhaseSlip est\xE1 ativado neste computador; o trial de {days} dias termina em {date}",
    [MSG_TRIAL_USED]: "este computador j\xE1 usou o trial; compre uma licen\xE7a em {buy}",
    [MSG_TRIAL_KEY_USED]: "esta chave de trial j\xE1 foi usada; compre uma licen\xE7a em {buy}",
    [MSG_TRIAL_ENDED]: "seu trial de {days} dias terminou em {date}; compre uma licen\xE7a em {buy}",
    [MSG_PAID_ACTIVE]: "O PhaseSlip j\xE1 est\xE1 ativado neste computador com uma licen\xE7a paga",
    [MSG_PAID_DEACTIVATED]: "este computador tem uma licen\xE7a paga; reative com a chave paga",
    [MSG_TRIAL_SAVE_FAILED]: "o trial n\xE3o conseguiu gravar o arquivo de licen\xE7a: {erro}; a chave de trial j\xE1 foi contada, ent\xE3o {support} para terminar a ativa\xE7\xE3o",
    [MSG_DEACTIVATED]: "O PhaseSlip n\xE3o est\xE1 mais ativado neste computador",
    [MSG_NOT_ACTIVE]: "O PhaseSlip n\xE3o estava ativado neste computador",
    [MSG_REMOVE_FAILED]: "n\xE3o foi poss\xEDvel remover a ativa\xE7\xE3o: {erro}",
    [MSG_TRIAL_NO_MOVE]: "um trial n\xE3o pode ser movido; ele termina em {date}",
    [MENSAGENS_REDE.no_connection]: "O PhaseSlip n\xE3o conseguiu falar com o servidor de licen\xE7as. Confira a conex\xE3o com a internet e tente de novo.",
    [MENSAGENS_REDE.server_busy]: "O servidor de licen\xE7as est\xE1 ocupado. Espere um minuto e tente de novo.",
    [MENSAGENS_REDE.server_error]: "O servidor de licen\xE7as est\xE1 com problemas. Tente mais tarde.",
    [MENSAGENS_REDE.proxy_error]: "Um proxy est\xE1 bloqueando a conex\xE3o com o servidor de licen\xE7as. Confira as configura\xE7\xF5es do proxy ou tente outra rede.",
    [MENSAGENS_REDE.tls_error]: "A conex\xE3o segura com o servidor de licen\xE7as foi recusada por este computador (muitas vezes um antiv\xEDrus ou a rede de uma empresa). Libere o PhaseSlip ou tente outra rede.",
    [MSG_LOCK_ALIGN]: "Ative o PhaseSlip para aplicar o alinhamento.",
    [MSG_LOCK_SPLIT]: "Ative o PhaseSlip para dividir clips.",
    [MSG_LOCK_POLARITY]: "Ative o PhaseSlip para trocar a polaridade.",
    [MSG_LOCK_DEFAULT]: "Ative o PhaseSlip para aplicar mudan\xE7as.",
    [MSG_LUNA_CRYPTO]: "esta vers\xE3o do LUNA n\xE3o consegue verificar a licen\xE7a; atualize o LUNA",
    [MSG_NO_SERVER]: "servidor de licen\xE7as n\xE3o configurado",
    [MSG_CONNECT_VERIFY]: "conecte-se \xE0 internet para verificar a licen\xE7a",
    [MSG_TRIAL_ENDED_SERVER]: "seu trial terminou; compre uma licen\xE7a em {buy}"
  };
  var VALORES_EM_PORTUGUES = {
    "contact the seller": "fale com o vendedor",
    "the seller": "o vendedor",
    "the PhaseSlip store": "a loja do PhaseSlip",
    [UNKNOWN_DATE]: "uma data desconhecida"
  };
  var MARCADOR = /\{([a-z]+)\}/g;
  function valor_em_portugues(valor) {
    const fixo = VALORES_EM_PORTUGUES[valor];
    if (fixo !== void 0) return fixo;
    return valor.startsWith("email ") ? `escreva para ${valor.slice(6)}` : valor;
  }
  function valores_do_modelo(modelo, texto2) {
    const nomes = [];
    const partes = modelo.split(MARCADOR);
    let desenho = "^";
    partes.forEach((parte2, i) => {
      if (i % 2 === 1) {
        nomes.push(parte2);
        desenho += "(.+?)";
        return;
      }
      desenho += parte2.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    });
    const achado = new RegExp(`${desenho}$`).exec(texto2);
    if (achado === null) return null;
    const valores = {};
    nomes.forEach((nome, i) => {
      valores[nome] = valor_em_portugues(achado[i + 1] ?? "");
    });
    return valores;
  }
  function mensagem_na_lingua(texto2, idioma2) {
    if (idioma2 !== "pt" || texto2 === "") return texto2;
    for (const [modelo, frase] of Object.entries(EM_PORTUGUES)) {
      const valores = valores_do_modelo(modelo, texto2);
      if (valores !== null) return formatar(frase, valores);
    }
    return texto2;
  }

  // live/preparo.ts
  function clips_do_filtro(faixas, filtro) {
    const clips = [];
    const nomes = [];
    const vistas = /* @__PURE__ */ new Set();
    for (const faixa of faixas) {
      for (const clip of faixa.clips) {
        if (!filtro(clip)) continue;
        clips.push(clip.id);
        if (!vistas.has(faixa.nome)) {
          vistas.add(faixa.nome);
          nomes.push(faixa.nome);
        }
      }
    }
    return { clips, nomes };
  }
  function resumo_warp(faixas) {
    const { clips, nomes } = clips_do_filtro(faixas, (clip) => clip.warping);
    if (clips.length === 0) return null;
    return { tipo: "warp", quantidade: clips.length, faixas: nomes, clips };
  }
  function resumo_loop(faixas) {
    const { clips, nomes } = clips_do_filtro(faixas, (clip) => clip.looping === true);
    if (clips.length === 0) return null;
    return { tipo: "loop", quantidade: clips.length, faixas: nomes, clips };
  }
  function diagnosticar_preparo(selecao2, remoto_ok, faixas = selecao2.tipo === "aceita" ? selecao2.faixas : []) {
    const problemas = [];
    if (selecao2.tipo === "recusa") {
      problemas.push({ tipo: "selecao", chave: selecao2.chave });
    }
    if (!remoto_ok) {
      problemas.push({ tipo: "remoto" });
    }
    const warp = resumo_warp(faixas);
    if (warp !== null) {
      problemas.push(warp);
    }
    const loop = resumo_loop(faixas);
    if (loop !== null) {
      problemas.push(loop);
    }
    return problemas;
  }

  // live/sessao.ts
  var MAXIMO_SEGUNDOS = 15 * 60;
  var MOTIVO_ANDAMENTO = "o trecho muda de andamento: a divisao e recusada";
  var MOTIVO_SEM_CORTE = "o atraso nao muda dentro do clip: nao ha corte";
  var MOTIVO_CORTE_FORA2 = "os cortes estao fora do clip: nao ha corte";
  var RECUSA_QUE_NAO_PASSA_S = 30;
  function texto_de_espera(segundos, idioma2) {
    const minutos = Math.floor(segundos / 60);
    const tempo = minutos > 0 ? `${minutos} min ${segundos % 60} s` : `${segundos} s`;
    return th(idioma2, segundos >= RECUSA_QUE_NAO_PASSA_S ? "progresso.reiniciar" : "progresso.espera", { valor: tempo });
  }
  var mapa_das_observacoes = /* @__PURE__ */ new Map();
  function trecho_da_selecao(faixas, selecao2) {
    let inicio = Number.POSITIVE_INFINITY;
    let fim = Number.NEGATIVE_INFINITY;
    for (const faixa of faixas) {
      for (const clip of faixa.clips) {
        if (clip.inicio < inicio) inicio = clip.inicio;
        if (clip.fim > fim) fim = clip.fim;
      }
    }
    if (!(selecao2.fim > selecao2.inicio)) return { inicio, fim };
    return { inicio: Math.max(inicio, selecao2.inicio), fim: Math.min(fim, selecao2.fim) };
  }
  async function renderizar_juntas(host, faixas, trecho, sinal, atualizar) {
    const renderizar_varias = host.renderizar_varias;
    if (renderizar_varias === void 0 || faixas.length < 2) return void 0;
    if (sinal.aborted) return "cancelado";
    atualizar(th(host.idioma, "progresso.lendo_juntas", { n: faixas.length }), 0);
    try {
      const bytes = await renderizar_varias.call(
        host,
        faixas.map((faixa) => faixa.indice),
        trecho.inicio,
        trecho.fim,
        sinal,
        (segundos) => {
          atualizar(texto_de_espera(segundos, host.idioma), 0);
        }
      );
      return sinal.aborted ? "cancelado" : bytes;
    } catch (erro) {
      if (sinal.aborted) return "cancelado";
      throw erro;
    }
  }
  function decodificar_juntas(faixas, juntas) {
    const audios = /* @__PURE__ */ new Map();
    let taxa = 0;
    for (const [indice, faixa] of faixas.entries()) {
      const decodificado = decodificar_mono(juntas[indice]);
      if (taxa !== 0 && decodificado.sample_rate !== taxa) return { tipo: "taxas" };
      taxa = decodificado.sample_rate;
      audios.set(faixa.id, decodificado.mono);
    }
    return { tipo: "pronto", audios, taxa };
  }
  async function renderizar(host, faixas, trecho) {
    const audios = /* @__PURE__ */ new Map();
    let taxa = 0;
    const resultado = await host.progresso(th(host.idioma, "progresso.preparando"), async (atualizar, sinal) => {
      const juntas = await renderizar_juntas(host, faixas, trecho, sinal, atualizar);
      if (juntas === "cancelado") return { tipo: "cancelado" };
      if (juntas !== void 0) return decodificar_juntas(faixas, juntas);
      for (const [indice, faixa] of faixas.entries()) {
        if (sinal.aborted) return { tipo: "cancelado" };
        const feito = indice * 100 / faixas.length;
        atualizar(th(host.idioma, "progresso.lendo", { faixa: faixa.nome, i: indice + 1, n: faixas.length }), feito);
        let bytes;
        try {
          bytes = await host.renderizar(faixa.indice, trecho.inicio, trecho.fim, sinal, (segundos) => {
            atualizar(texto_de_espera(segundos, host.idioma), feito);
          });
        } catch (erro) {
          if (sinal.aborted) return { tipo: "cancelado" };
          throw erro;
        }
        const decodificado = decodificar_mono(bytes);
        if (taxa !== 0 && decodificado.sample_rate !== taxa) return { tipo: "taxas" };
        taxa = decodificado.sample_rate;
        audios.set(faixa.id, decodificado.mono);
      }
      return { tipo: "pronto", audios, taxa };
    });
    return resultado ?? { tipo: "cancelado" };
  }
  function andamento_variou(render, duracao_s) {
    const folga = folga_do_render(duracao_s);
    for (const audio of render.audios.values()) {
      if (Math.abs(audio.length / render.taxa - duracao_s) > folga) return true;
    }
    return false;
  }
  function mapas_das_faixas(faixas) {
    const clip_de = /* @__PURE__ */ new Map();
    const faixa_de = /* @__PURE__ */ new Map();
    for (const faixa of faixas) {
      for (const clip of faixa.clips) {
        clip_de.set(clip.id, clip);
        faixa_de.set(clip.id, faixa);
      }
    }
    return { clip_de, faixa_de };
  }
  function conjuntos_vivos(faixas) {
    const mapa = /* @__PURE__ */ new Map();
    for (const conjunto of conjuntos_das_faixas(faixas)) {
      mapa.set(conjunto.id, {
        id: conjunto.id,
        nome: conjunto.nome,
        faixas: [...conjunto.faixas],
        lider: null,
        sugestoes: [],
        pares: [],
        duvidas: []
      });
    }
    return mapa;
  }
  function criar_sessao(host, ceder2, faixas, trecho, segundos_por_beat, render) {
    const { clip_de, faixa_de } = mapas_das_faixas(faixas);
    const observacoes = /* @__PURE__ */ new Map();
    mapa_das_observacoes = observacoes;
    return {
      host,
      ceder: ceder2,
      faixas,
      trecho,
      segundos_por_beat,
      regua: host.regua(trecho.inicio),
      taxa: render.taxa,
      duracao_s: (trecho.fim - trecho.inicio) * segundos_por_beat,
      audios: render.audios,
      clip_de,
      faixa_de,
      // A sessao nova: a fonte da medicao e a `auto`, e o cache do grave nasce
      // vazio (o grave e medido no fim da leitura).
      fonte: "auto",
      graves: /* @__PURE__ */ new Map(),
      regras_novas: host.regras_novas,
      conjuntos: conjuntos_vivos(faixas),
      conjunto_ativo: null,
      // As escolhas do operador: as respostas e as marcas do par. Elas valem
      // para as leituras seguintes, ate o painel fechar.
      escolhas: criar_escolhas(),
      observacoes,
      // A sessao nova: os pedidos do operador somem e o modo dos cortes volta a
      // `sugeridos`.
      pedidos: criar_pedidos(),
      andamento_variou: andamento_variou(render, (trecho.fim - trecho.inicio) * segundos_por_beat),
      aplicados: { ...host.aplicados_iniciais?.() ?? {} },
      invertidos: /* @__PURE__ */ new Set(),
      recusas: /* @__PURE__ */ new Map(),
      a_mao: /* @__PURE__ */ new Set(),
      render_atual: true,
      leitura: { ativa: false, feitos: 0, total: 0 },
      // A resposta do par que chega com a leitura em curso espera a leitura
      // acabar: ela entra e o conjunto e medido de novo.
      resposta_pendente: false
    };
  }
  function clip_do_painel(sessao, clip) {
    const pareado = clip_pareado(sessao, clip);
    const longo = sessao.host.processar_copias === true && longo_para_a_copia(pareado.inicio_s, pareado.fim_s, sessao.taxa);
    return { ...pareado, warp: clip.warping, ...longo ? { so_atraso: true } : {} };
  }
  function faixas_do_painel(sessao) {
    const lider = sessao.conjunto_ativo === null ? null : sessao.conjuntos.get(sessao.conjunto_ativo)?.lider ?? null;
    const topo = lider === null ? [] : sessao.faixas.filter((faixa) => faixa.id === lider);
    const resto = lider === null ? sessao.faixas : sessao.faixas.filter((faixa) => faixa.id !== lider);
    return [...topo, ...resto].map((faixa) => ({
      id: faixa.id,
      nome: faixa.nome,
      ...faixa.grupo === void 0 ? {} : { grupo: { id: faixa.grupo.id, nome: faixa.grupo.nome } },
      clips: faixa.clips.map((clip) => clip_do_painel(sessao, clip))
    }));
  }
  function estado_do_painel(sessao) {
    const ativo = sessao.conjunto_ativo === null ? null : sessao.conjuntos.get(sessao.conjunto_ativo) ?? null;
    return {
      taxa: sessao.taxa,
      duracao_s: sessao.duracao_s,
      regua: sessao.regua,
      faixas: faixas_do_painel(sessao),
      // Os campos legados sao o espelho do conjunto ativo, nao um estado a parte.
      lider: ativo?.lider ?? null,
      leitura: {
        ativa: sessao.leitura.ativa,
        feitos: sessao.leitura.feitos,
        total: sessao.leitura.total
      },
      sugestoes: (ativo?.sugestoes ?? []).map((sugestao) => ({ ...sugestao })),
      aplicados: { ...sessao.aplicados },
      modo_de_cortes: sessao.pedidos.modo,
      fonte: sessao.fonte,
      conjuntos: [...sessao.conjuntos.values()].map((conjunto) => ({
        id: conjunto.id,
        nome: conjunto.nome,
        faixas: [...conjunto.faixas],
        lider: conjunto.lider,
        sugestoes: conjunto.sugestoes.map((sugestao) => ({ ...sugestao })),
        pares: conjunto.pares.map((par) => ({ esquerda: par.esquerda, direita: par.direita })),
        duvidas: conjunto.duvidas.map((duvida) => ({ a: duvida.a, b: duvida.b, tipo: duvida.tipo }))
      })),
      // A lingua da sessao: a da extensao, e nao a do navegador.
      idioma: sessao.host.idioma,
      ...sessao.host.no_live ? { host: "live" } : {}
    };
  }
  function clip_pareado(sessao, clip) {
    return {
      id: clip.id,
      nome: clip.nome,
      inicio_s: Math.max(0, (clip.inicio - sessao.trecho.inicio) * sessao.segundos_por_beat),
      fim_s: Math.min(sessao.duracao_s, (clip.fim - sessao.trecho.inicio) * sessao.segundos_por_beat),
      desativado: clip.muted
    };
  }
  function conjunto_da_conferencia(sessao, conjunto, unidades) {
    const lider = conjunto.lider;
    if (lider === null) return null;
    const do_conjunto = unidades === null ? void 0 : {
      lado_da_referencia: unidades.lado_da_referencia,
      copia: unidades.copia
    };
    const em_duvida = faixas_em_duvida(conjunto.duvidas);
    return {
      lider,
      seguidoras: conjunto.faixas.filter((faixa) => faixa !== lider && !em_duvida.has(faixa)),
      clips_da_faixa: (faixa) => clips_pareados(sessao, faixa),
      sugestoes: conjunto.sugestoes,
      unidades: do_conjunto
    };
  }
  function contexto_com_unidades(sessao, unidades) {
    if (unidades === null) return sessao;
    const contexto = { ...sessao, audios: unidades.audios };
    return contexto;
  }
  function clips_pareados(sessao, faixa) {
    const alvo = sessao.faixas.find((item) => item.id === faixa);
    if (alvo === void 0) return [];
    return alvo.clips.map((clip) => clip_pareado(sessao, clip));
  }
  async function conferir_o_grave(sessao, conjunto, unidades) {
    const alvo = conjunto_da_conferencia(sessao, conjunto, unidades);
    if (alvo === null) return;
    const contexto = contexto_com_unidades(sessao, unidades);
    await preparar_graves(contexto, [alvo.lider, ...alvo.seguidoras], sessao.ceder);
    conjunto.sugestoes = await conferir_conjunto_assincrono(contexto, alvo, sessao.ceder);
  }
  function conferir_o_grave_guardado(sessao, conjunto, unidades) {
    const alvo = conjunto_da_conferencia(sessao, conjunto, unidades);
    if (alvo === null) return;
    for (const faixa of [alvo.lider, ...alvo.seguidoras]) {
      if (!sessao.graves.has(faixa)) return;
    }
    conjunto.sugestoes = conferir_conjunto(contexto_com_unidades(sessao, unidades), alvo);
  }
  function faixa_do_conjunto(sessao, faixa) {
    return {
      id: faixa.id,
      nome: faixa.nome,
      clips: faixa.clips.map((clip) => clip_pareado(sessao, clip))
    };
  }
  function faixas_do_conjunto(sessao, conjunto, lider) {
    const faixas = conjunto.faixas.map((id) => sessao.faixas.find((faixa) => faixa.id === id)).filter((faixa) => faixa !== void 0);
    return [
      faixa_do_conjunto(sessao, lider),
      ...faixas.filter((faixa) => faixa.id !== lider.id).map((faixa) => faixa_do_conjunto(sessao, faixa))
    ];
  }
  function unidades_do_conjunto_vivo(sessao, conjunto, lider, pares) {
    const faixas = faixas_do_conjunto(sessao, conjunto, lider);
    return unidades_do_conjunto(faixas[0], faixas.slice(1), sessao.audios, sessao.taxa, pares);
  }
  function unidades_do_conjunto_com_par(sessao, conjunto) {
    const id_da_lider = conjunto.lider;
    if (conjunto.pares.length === 0 || id_da_lider === null) return null;
    const lider = sessao.faixas.find((faixa) => faixa.id === id_da_lider);
    if (lider === void 0) return null;
    return unidades_do_conjunto_vivo(sessao, conjunto, lider, conjunto.pares);
  }
  async function medir_pares(sessao, faixa_lider, pares, conjunto) {
    const lider = faixa_lider.clips.map((clip) => clip_pareado(sessao, clip));
    const minimos = SOBREPOSICAO_MINIMA_AMOSTRAS / sessao.taxa;
    try {
      const faixas = faixas_do_conjunto(sessao, conjunto, faixa_lider);
      const com_escolhas = pares_e_duvidas(faixas, sessao.audios, sessao.taxa, sessao.escolhas);
      conjunto.duvidas = [...com_escolhas.duvidas];
      const unidades = unidades_do_conjunto_vivo(sessao, conjunto, faixa_lider, com_escolhas.pares);
      const mudaram = [...conjunto.pares, ...unidades.pares];
      conjunto.pares = unidades.pares;
      for (const par of mudaram) {
        sessao.graves.delete(par.esquerda);
        sessao.graves.delete(par.direita);
      }
      const contexto = contexto_com_unidades(sessao, unidades);
      if (sessao.host.processar_copias) conjunto.audios_medidos = contexto.audios;
      const em_duvida = faixas_em_duvida(com_escolhas.duvidas);
      for (const { faixa, clip } of pares) {
        esquecer(sessao.pedidos, clip.id);
        sessao.host.mediu_o_clip?.(clip.id);
        let sugestao;
        if (em_duvida.has(faixa.id)) {
          sugestao = sugestao_do_pareamento(clip, MOTIVO_PAR_EM_DUVIDA);
        } else if (unidades.lado_da_referencia === faixa.id) {
          sugestao = sugestao_do_pareamento(clip, MOTIVO_LADO_DA_REFERENCIA);
        } else {
          sugestao = await medir_o_clip_assincrono(
            contexto,
            clip_pareado(sessao, clip),
            faixa_lider.id,
            faixa.id,
            clip,
            lider,
            minimos,
            sessao.ceder
          );
        }
        conjunto.sugestoes.push(sugestao);
        sessao.leitura.feitos += 1;
        await sessao.ceder();
      }
      await conferir_o_grave(sessao, conjunto, unidades);
    } finally {
      await aplicar_resposta_pendente(sessao);
      sessao.leitura.ativa = false;
    }
  }
  function pares_a_medir(sessao, faixa_lider, conjunto) {
    const saida = [];
    for (const faixa of sessao.faixas) {
      if (faixa.id === faixa_lider.id) continue;
      if (!conjunto.faixas.includes(faixa.id)) continue;
      for (const clip of faixa.clips) {
        if (sessao.aplicados[clip.id] === void 0) saida.push({ faixa, clip });
      }
    }
    return saida;
  }
  function sugestao_medida(sessao, clip_id) {
    for (const conjunto of sessao.conjuntos.values()) {
      const sugestao = conjunto.sugestoes.find((item) => item.clip === clip_id);
      if (sugestao !== void 0 && sugestao.pedacos !== void 0) {
        return { conjunto, sugestao, pedacos: sugestao.pedacos };
      }
    }
    return null;
  }
  function sugerir_do_clip(sessao, clip_id) {
    const medida = sugestao_medida(sessao, clip_id);
    if (medida === null) return null;
    const guardado = observacao_do_clip(sessao, medida.conjunto, clip_id);
    if (guardado === null) return null;
    const sugestao = sugestao_com_o_pedido(
      sessao.pedidos,
      guardado.observacao,
      guardado.inicio_s,
      clip_id,
      guardado.testemunha
    );
    medida.conjunto.sugestoes = medida.conjunto.sugestoes.map((item) => item.clip === clip_id ? sugestao : item);
    return sugestao;
  }
  function cortar_clip(sessao, clip_id, cortes) {
    if (sugestao_medida(sessao, clip_id) === null) return null;
    pedir_cortes(sessao.pedidos, clip_id, cortes);
    return sugerir_do_clip(sessao, clip_id);
  }
  function polarizar_clip(sessao, clip_id, polaridade2) {
    if (sugestao_medida(sessao, clip_id) === null) return null;
    pedir_polaridade(sessao.pedidos, clip_id, polaridade2);
    return sugerir_do_clip(sessao, clip_id);
  }
  function mudar_modo(sessao, modo) {
    mudar_o_modo(sessao.pedidos, modo);
    for (const conjunto of sessao.conjuntos.values()) {
      for (const sugestao of [...conjunto.sugestoes]) {
        if (sugestao.pedacos === void 0) continue;
        sugerir_do_clip(sessao, sugestao.clip);
      }
      conferir_o_grave_guardado(sessao, conjunto, unidades_do_conjunto_com_par(sessao, conjunto));
    }
    return estado_do_painel(sessao);
  }
  function conjunto_ativo(sessao) {
    const id = sessao.conjunto_ativo;
    if (id === null) return null;
    return sessao.conjuntos.get(id) ?? null;
  }
  function lider_do_conjunto(sessao, conjunto) {
    const id = conjunto.lider;
    if (id === null) return null;
    return sessao.faixas.find((faixa) => faixa.id === id) ?? null;
  }
  async function reler_o_conjunto_ativo(sessao) {
    const conjunto = conjunto_ativo(sessao);
    if (conjunto === null) return;
    const lider = lider_do_conjunto(sessao, conjunto);
    if (lider === null) return;
    const pares = pares_a_medir(sessao, lider, conjunto);
    conjunto.sugestoes = [];
    sessao.leitura = { ativa: true, feitos: 0, total: pares.length };
    await medir_pares(sessao, lider, pares, conjunto);
  }
  async function responder_par(sessao, a, b, resposta) {
    guardar_resposta(sessao.escolhas, a, b, resposta);
    await salvar_memoria_par(sessao.host, sessao.escolhas, sessao.faixas);
    if (sessao.leitura.ativa) {
      sessao.resposta_pendente = true;
      return estado_do_painel(sessao);
    }
    await reler_o_conjunto_ativo(sessao);
    return estado_do_painel(sessao);
  }
  async function aplicar_resposta_pendente(sessao) {
    if (!sessao.resposta_pendente) return;
    sessao.resposta_pendente = false;
    await reler_o_conjunto_ativo(sessao);
  }
  async function marcar_par(sessao, faixa, com) {
    guardar_separacao_par(sessao.escolhas, conjunto_ativo(sessao)?.pares ?? [], faixa, com);
    guardar_marca(sessao.escolhas, faixa, com);
    await salvar_memoria_par(sessao.host, sessao.escolhas, sessao.faixas);
    await reler_o_conjunto_ativo(sessao);
    return estado_do_painel(sessao);
  }
  function observacao_do_clip(sessao, conjunto, clip_id) {
    const guardado = sessao.observacoes.get(clip_id);
    if (guardado !== void 0) return guardado;
    const clip = sessao.clip_de.get(clip_id);
    const faixa = sessao.faixa_de.get(clip_id);
    const lider = conjunto.lider === null ? void 0 : sessao.faixas.find((item) => item.id === conjunto.lider);
    if (clip === void 0 || faixa === void 0 || lider === void 0) return null;
    const medido = medir_par(sessao, lider.id, faixa.id, clip_pareado(sessao, clip), clip_id);
    if (medido === null) return null;
    const observacao = {
      observacao: medido.observacao,
      inicio_s: medido.inicio_s,
      receita: medido.receita,
      testemunha: medido.testemunha
    };
    sessao.observacoes.set(clip_id, observacao);
    return observacao;
  }
  function conjunto_da_leitura(sessao, lider, conjunto) {
    if (conjunto !== void 0) {
      const alvo = sessao.conjuntos.get(conjunto);
      if (alvo === void 0) return null;
      if (!alvo.faixas.includes(lider)) return null;
      return alvo;
    }
    for (const alvo of sessao.conjuntos.values()) {
      if (alvo.faixas.includes(lider)) return alvo;
    }
    return null;
  }
  function alvos_no_conjunto(sessao, conjunto, alvos) {
    for (const clip of alvos) {
      const faixa = sessao.faixa_de.get(clip);
      if (faixa === void 0) return false;
      if (!conjunto.faixas.includes(faixa.id)) return false;
    }
    return true;
  }
  function iniciar_leitura(sessao, lider, clips, conjunto) {
    if (sessao.leitura.ativa) return false;
    const alvo = conjunto_da_leitura(sessao, lider, conjunto);
    if (alvo === null) return false;
    const faixa = sessao.faixas.find((item) => item.id === lider);
    if (faixa === void 0) return false;
    const alvos = clips === void 0 ? null : new Set(clips);
    if (alvos !== null && !alvos_no_conjunto(sessao, alvo, alvos)) return false;
    const pares = pares_a_medir(sessao, faixa, alvo).filter(({ clip }) => alvos === null || alvos.has(clip.id));
    const fica = alvos !== null && alvo.lider === lider;
    alvo.sugestoes = fica ? alvo.sugestoes.filter((sugestao) => !alvos.has(sugestao.clip)) : [];
    alvo.lider = lider;
    sessao.conjunto_ativo = alvo.id;
    sessao.leitura = { ativa: true, feitos: 0, total: pares.length };
    void sessao.ceder().then(() => medir_pares(sessao, faixa, pares, alvo)).catch((erro) => {
      registrar(`a leitura falhou: ${erro instanceof Error ? erro.message : String(erro)}`);
      sessao.leitura.ativa = false;
    });
    return true;
  }
  function registrar(texto2) {
    console.log(`[PhaseSlip] ${texto2}`);
  }
  function registrar_aplicado(sessao, item, copia) {
    sessao.aplicados[item.clip] = {
      amostras: item.amostras,
      inverter: item.inverter,
      ...copia !== void 0 ? { copia } : {}
    };
    sessao.observacoes.delete(item.clip);
    esquecer(sessao.pedidos, item.clip);
    for (const conjunto of sessao.conjuntos.values()) {
      conjunto.sugestoes = conjunto.sugestoes.filter((sugestao) => sugestao.clip !== item.clip);
    }
  }
  function preparar_item_unitario(sessao, item) {
    const clip = sessao.clip_de.get(item.clip);
    const nome = clip?.nome ?? item.clip;
    if (clip === void 0) {
      return { tipo: "falha", falha: { clip: item.clip, nome, motivo: "clip desconhecido" } };
    }
    const bloqueio = motivo_do_bloqueio(clip);
    if (bloqueio !== void 0) {
      return { tipo: "falha", falha: { clip: item.clip, nome, motivo: bloqueio } };
    }
    if (sessao.aplicados[item.clip] !== void 0) {
      return { tipo: "falha", falha: { clip: item.clip, nome, motivo: "clip ja aplicado" } };
    }
    const precisa_trocar = item.inverter !== sessao.invertidos.has(item.clip);
    if (item.amostras === 0 && !precisa_trocar) {
      return { tipo: "vazio" };
    }
    return {
      tipo: "alvo",
      alvo: {
        tipo: "unico",
        item: { clip: item.clip, amostras: item.amostras, inverter: item.inverter },
        nome,
        pedido_host: {
          clip: item.clip,
          amostras: item.amostras,
          inverter: item.inverter,
          taxa: sessao.taxa
        }
      }
    };
  }
  function com_as_prontas(pedacos, medidos, inicio_s, lote) {
    return pedacos.map((pedaco) => {
      if (pedaco.amostras !== 0) return pedaco;
      const tocam = medidos.filter((m) => m.fim_s > inicio_s + pedaco.inicio_s + 1e-6 && m.inicio_s < inicio_s + pedaco.fim_s - 1e-6);
      const pronta = tocam.length > 0 && tocam.every((m) => m.alinhado || lote && m.marcada);
      return pronta ? { ...pedaco, pronta } : pedaco;
    });
  }
  function preparar_item_com_pedacos(sessao, item, pedido, lote) {
    const nome = nome_do_clip(sessao, item.clip);
    const escolhido = clip_para_dividir(sessao, item);
    if ("motivo" in escolhido) {
      return { tipo: "falha", falha: { clip: item.clip, nome, motivo: escolhido.motivo } };
    }
    const clip = escolhido.clip;
    const limites = limites_do_clip(clip.inicio, clip.fim, sessao.trecho.inicio, sessao.segundos_por_beat);
    const pedacos = com_as_prontas(
      pedacos_do_clip(pedido, limites.inicio_s, limites.fim_s),
      medicao_para_aplicar(sessao, item.clip, lote).pedacos ?? [],
      limites.inicio_s,
      lote !== void 0
    );
    if (pedacos.length === 0) {
      return { tipo: "falha", falha: { clip: item.clip, nome, motivo: MOTIVO_CORTE_FORA2 } };
    }
    if (pedacos.length === 1) {
      const unico = pedacos[0];
      return preparar_item_unitario(sessao, {
        clip: item.clip,
        amostras: unico.amostras,
        inverter: item.inverter
      });
    }
    return {
      tipo: "alvo",
      alvo: {
        tipo: "divisao",
        clip_id: clip.id,
        nome: clip.nome,
        inverter: item.inverter,
        inicio_s: limites.inicio_s,
        pedacos,
        pedido_host: {
          clip: clip.id,
          amostras: item.amostras,
          inverter: item.inverter,
          taxa: sessao.taxa,
          pedacos
        }
      }
    };
  }
  function concluir_alvo_unico(sessao, alvo, resposta, falhas, aplicados) {
    if (!resposta.ok) {
      falhas.push({ clip: alvo.item.clip, nome: alvo.nome, motivo: resposta.motivo ?? "o slip falhou" });
      return;
    }
    if (alvo.item.inverter) sessao.invertidos.add(alvo.item.clip);
    else sessao.invertidos.delete(alvo.item.clip);
    registrar_aplicado(sessao, alvo.item, resposta.copia);
    aplicados.push(alvo.item);
    if (resposta.motivo !== void 0) {
      falhas.push({ clip: alvo.item.clip, nome: alvo.nome, motivo: resposta.motivo });
    }
  }
  function herdar_a_mao(sessao, clip, pecas) {
    if (!sessao.a_mao.has(clip)) return;
    for (const id of pecas) sessao.a_mao.add(id);
  }
  function concluir_alvo_divisao(sessao, alvo, resposta, falhas, aplicados) {
    if (!resposta.ok) {
      falhas.push({ clip: alvo.clip_id, nome: alvo.nome, motivo: resposta.motivo ?? "a divisao falhou" });
      return;
    }
    const ids = resposta.ids ?? [];
    if (ids.length !== alvo.pedacos.length) {
      falhas.push({ clip: alvo.clip_id, nome: alvo.nome, motivo: "o Live nao devolveu os pedacos" });
      return;
    }
    reler_faixas(sessao, { removidos: [alvo.clip_id], novos: ids });
    sessao.observacoes.delete(alvo.clip_id);
    esquecer(sessao.pedidos, alvo.clip_id);
    sessao.invertidos.delete(alvo.clip_id);
    herdar_a_mao(sessao, alvo.clip_id, ids);
    for (const id of ids) {
      if (alvo.inverter) sessao.invertidos.add(id);
      else sessao.invertidos.delete(id);
    }
    for (const conjunto of sessao.conjuntos.values()) {
      conjunto.sugestoes = sugestoes_da_divisao(
        ids,
        alvo.pedacos,
        conjunto.sugestoes,
        alvo.clip_id,
        alvo.inicio_s,
        alvo.inverter
      );
    }
    for (const item_pedaco of itens_dos_pedacos(ids, alvo.pedacos, alvo.inverter)) {
      registrar_aplicado(sessao, item_pedaco);
      aplicados.push(item_pedaco);
    }
    if (resposta.motivo !== void 0) {
      falhas.push({ clip: alvo.clip_id, nome: alvo.nome, motivo: resposta.motivo });
    }
  }
  async function chamar_host_aplicar(host, alvos, falhas, andou) {
    try {
      return await host.aplicar(alvos.map((alvo) => alvo.pedido_host), andou);
    } catch (erro) {
      const motivo = th(host.idioma, "erro.aplicacao", {
        motivo: erro instanceof Error ? erro.message : String(erro)
      });
      for (const alvo of alvos) falhas.push({ ...clip_do_alvo(alvo), motivo });
      return null;
    }
  }
  function pecas_prontas(item, medidos, lote) {
    if (!medidos.length || medidos.length !== (item.pedacos?.length ?? 1)) return false;
    if (lote) return medidos.every((p) => p.marcada);
    return item.pedacos === void 0 || item.pedacos.every((p) => "marcada" in p ? p.marcada === true : p.amostras !== 0);
  }
  function medicao_para_aplicar(sessao, clip, lote) {
    if (lote) {
      const pedacos = lote.sugestoes.find((s) => s.clip === clip)?.pedacos;
      return { lider: lote.lider, pedacos, audios: sessao.audios };
    }
    const medida = sugestao_medida(sessao, clip);
    return {
      lider: medida?.conjunto.lider,
      pedacos: medida?.pedacos,
      audios: medida?.conjunto.audios_medidos ?? sessao.audios
    };
  }
  function valor_a_mao(sessao, item) {
    const medidos = sugestao_medida(sessao, item.clip)?.pedacos;
    if (medidos === void 0) return false;
    if (item.pedacos === void 0) return item.amostras !== medidos[0]?.amostras;
    return item.pedacos.some((p, i) => p.amostras !== 0 && p.amostras !== medidos[i]?.amostras);
  }
  function par_para_aplicar(sessao, item, lote) {
    const { lider, pedacos: medidos, audios } = medicao_para_aplicar(sessao, item.clip, lote);
    if (!lider || !medidos || !pecas_prontas(item, medidos, lote !== void 0)) return void 0;
    const guia = audios.get(lider);
    const alvo = audios.get(sessao.faixa_de.get(item.clip).id);
    const clip = sessao.clip_de.get(item.clip);
    if (!guia || !alvo || clip.muted) return void 0;
    const pedacos = item.pedacos ?? [{ ...medidos[0], amostras: item.amostras }];
    return so_o_clip({
      guia,
      alvo,
      inicio_clip_s: (clip.inicio - sessao.trecho.inicio) * sessao.segundos_por_beat,
      pecas: pedacos.map(({ inicio_s, fim_s, amostras }) => ({ inicio_s, fim_s, tau: amostras }))
    }, sessao.taxa);
  }
  function alvo_com_processamento(sessao, item, alvo, lote) {
    if (!sessao.host.processar_copias) return alvo;
    if (sessao.a_mao.has(item.clip)) return { ...alvo, pedido_host: { ...alvo.pedido_host, a_mao: true } };
    const processamento = par_para_aplicar(sessao, item, lote);
    if (!processamento) return alvo;
    return { ...alvo, pedido_host: { ...alvo.pedido_host, processamento } };
  }
  function medido_em_fase(sessao, clip) {
    const medidos = sugestao_medida(sessao, clip)?.pedacos ?? [];
    return medidos.length > 0 && medidos.every((p) => p.alinhado);
  }
  function parte_da_reuniao(sessao, peca, alvo) {
    if (sessao.a_mao.has(peca.clip)) return null;
    if (alvo === void 0) {
      return peca.pronta || medido_em_fase(sessao, peca.clip) ? { peca, amostras: 0, inverter: false } : null;
    }
    const { inverter } = alvo.pedido_host;
    if (alvo.tipo === "divisao") {
      const { pedacos } = alvo;
      return pedacos.every((p) => p.amostras !== 0 || p.pronta) ? { peca, amostras: 0, inverter, pedacos } : null;
    }
    return { peca, amostras: alvo.item.amostras, inverter };
  }
  function partes_da_reuniao(sessao, divisao, alvos) {
    const partes = [];
    for (const peca of divisao.pecas) {
      if (sessao.clip_de.get(peca.clip)?.muted !== false) return null;
      const parte2 = parte_da_reuniao(sessao, peca, alvos.find((alvo) => alvo.pedido_host.clip === peca.clip));
      if (parte2 === null) return null;
      partes.push(parte2);
    }
    return partes;
  }
  function audios_da_reuniao(sessao, divisao, clip) {
    if (!sessao.render_atual || divisao.taxa !== sessao.taxa) return null;
    const faixa = sessao.faixa_de.get(clip)?.id ?? "";
    const lider = [...sessao.conjuntos.values()].find((c) => c.faixas.includes(faixa))?.lider ?? "";
    const guia = sessao.audios.get(lider);
    const agora = sessao.audios.get(faixa);
    return guia === void 0 || agora === void 0 ? null : { guia, agora };
  }
  function alvo_da_reuniao(sessao, divisao, alvos) {
    const clip = divisao.pecas[0]?.clip;
    if (clip === void 0 || alvos.length === 0) return null;
    const audios = audios_da_reuniao(sessao, divisao, clip);
    const partes = partes_da_reuniao(sessao, divisao, alvos);
    if (audios === null || partes === null) return null;
    const processamento = par_da_reuniao(divisao, partes, audios.guia, audios.agora, sessao);
    if (processamento === null) return null;
    return {
      tipo: "reuniao",
      nome: nome_do_clip(sessao, clip),
      partes: alvos,
      pedido_host: {
        clip,
        amostras: 0,
        inverter: divisao.inverter !== partes[0].inverter,
        taxa: sessao.taxa,
        processamento,
        juntar: { ids: divisao.pecas.map((peca) => peca.clip), separados: alvos.map((alvo) => alvo.pedido_host) }
      }
    };
  }
  function sem_copia(alvo, a_mao) {
    const { processamento: _par2, ...pedido_host } = alvo.pedido_host;
    return { ...alvo, pedido_host: a_mao ? { ...pedido_host, a_mao } : pedido_host };
  }
  function com_as_reunioes(sessao, separados) {
    let alvos = [...separados];
    if (!sessao.host.processar_copias) return alvos;
    for (const divisao of sessao.host.divisoes?.() ?? []) {
      const ids = new Set(divisao.pecas.map((peca) => peca.clip));
      const partes = separados.filter((alvo) => ids.has(alvo.pedido_host.clip));
      if (partes_da_reuniao(sessao, divisao, partes) === null) {
        const a_mao = [...ids].some((id) => sessao.a_mao.has(id));
        alvos = alvos.map((alvo) => ids.has(alvo.pedido_host.clip) ? sem_copia(alvo, a_mao) : alvo);
        continue;
      }
      const reuniao = alvo_da_reuniao(sessao, divisao, partes);
      if (reuniao === null) continue;
      const onde = alvos.indexOf(partes[0]);
      alvos = alvos.map((alvo, i) => i === onde ? reuniao : alvo).filter((alvo) => alvo.tipo === "reuniao" || !partes.includes(alvo));
    }
    return alvos;
  }
  function concluir_reuniao(sessao, alvo, resposta, falhas, aplicados) {
    const { clip, inverter, juntar: juntar2 } = alvo.pedido_host;
    const unico = { nome: alvo.nome, item: { clip, amostras: 0, inverter } };
    if (resposta.ok) {
      const removidos = juntar2.ids.slice(1);
      reler_faixas(sessao, { removidos, novos: [] });
      for (const id of removidos) {
        sessao.observacoes.delete(id);
        esquecer(sessao.pedidos, id);
        sessao.invertidos.delete(id);
        delete sessao.aplicados[id];
      }
      const fora = new Set(removidos);
      for (const conjunto of sessao.conjuntos.values()) {
        conjunto.sugestoes = conjunto.sugestoes.filter((sugestao) => !fora.has(sugestao.clip));
      }
    }
    concluir_alvo_unico(sessao, unico, resposta, falhas, aplicados);
  }
  async function aplicar_itens(host, sessao, itens, lote, andou) {
    const falhas = [];
    const separados = [];
    for (const item of itens) {
      if (lote === void 0 && valor_a_mao(sessao, item)) sessao.a_mao.add(item.clip);
      else sessao.a_mao.delete(item.clip);
      const preparo = item.pedacos === void 0 ? preparar_item_unitario(sessao, item) : preparar_item_com_pedacos(sessao, item, item.pedacos, lote);
      if (preparo.tipo === "falha") falhas.push(preparo.falha);
      else if (preparo.tipo === "alvo") separados.push(alvo_com_processamento(sessao, item, preparo.alvo, lote));
    }
    const alvos = lote === void 0 ? com_as_reunioes(sessao, separados) : separados;
    if (alvos.length === 0) return { falhas, itens: [] };
    const respostas = await chamar_host_aplicar(host, alvos, falhas, andou);
    if (respostas === null) return { falhas, itens: [] };
    return concluir_aplicacao(sessao, alvos, respostas, falhas);
  }
  function concluir_aplicacao(sessao, alvos, respostas, falhas) {
    const aplicados = [];
    for (let i = 0; i < alvos.length; i += 1) {
      concluir_alvo(sessao, alvos[i], respostas[i] ?? { ok: false, motivo: "o slip falhou" }, falhas, aplicados);
    }
    return { falhas, itens: aplicados };
  }
  function tirar_dos_prontos(sessao, clip, { ok, motivo }) {
    if (ok || !inversao_recusada(motivo)) return;
    for (const conjunto of sessao.conjuntos.values()) {
      conjunto.sugestoes = conjunto.sugestoes.map((s) => s.clip === clip ? sugestao_recusada(s, motivo) : s);
    }
  }
  function concluir_alvo(sessao, alvo, resposta, falhas, aplicados) {
    if (alvo.tipo === "reuniao") {
      const { separados } = resposta;
      if (separados === void 0) concluir_reuniao(sessao, alvo, resposta, falhas, aplicados);
      else {
        for (const [i, parte2] of alvo.partes.entries()) {
          concluir_alvo(sessao, parte2, separados[i] ?? { ok: false, motivo: "o slip falhou" }, falhas, aplicados);
        }
      }
      return;
    }
    const recusa = resposta.ok && !resposta.processado ? recusa_do_pedido(alvo.pedido_host) : void 0;
    if (recusa === void 0) sessao.recusas.delete(alvo.pedido_host.clip);
    else sessao.recusas.set(alvo.pedido_host.clip, recusa);
    tirar_dos_prontos(sessao, alvo.pedido_host.clip, resposta);
    if (resposta.processado) {
      const { clip, inverter } = alvo.pedido_host;
      const unico = { nome: alvo.nome, item: { clip, amostras: 0, inverter } };
      concluir_alvo_unico(sessao, unico, resposta, falhas, aplicados);
    } else if (alvo.tipo === "unico") concluir_alvo_unico(sessao, alvo, resposta, falhas, aplicados);
    else concluir_alvo_divisao(sessao, alvo, resposta, falhas, aplicados);
  }
  function clip_do_alvo(alvo) {
    return { clip: alvo.pedido_host.clip, nome: alvo.nome };
  }
  function clip_para_dividir(sessao, item) {
    const clip = sessao.clip_de.get(item.clip);
    if (clip === void 0) return { motivo: "clip desconhecido" };
    const variou = sessao.andamento_variou || andamento_variou({ audios: sessao.taxa > 0 ? sessao.audios : sessao.audios, taxa: sessao.taxa }, sessao.duracao_s);
    if (variou) return { motivo: MOTIVO_ANDAMENTO };
    if (sessao.aplicados[item.clip] !== void 0) return { motivo: "clip ja aplicado" };
    const bloqueio = motivo_do_bloqueio(clip);
    if (bloqueio !== void 0) return { motivo: bloqueio };
    return { clip };
  }
  function motivo_do_bloqueio(clip) {
    if (clip.warping) return MOTIVO_WARP;
    if (clip.looping === true) return MOTIVO_LOOP;
    return clip.bloqueio;
  }
  function nome_do_clip(sessao, clip_id) {
    return sessao.clip_de.get(clip_id)?.nome ?? clip_id;
  }
  async function dividir_clip(host, sessao, clip_id, andou) {
    const nome = nome_do_clip(sessao, clip_id);
    const escolhido = clip_para_dividir(sessao, { clip: clip_id, amostras: 0, inverter: false });
    if ("motivo" in escolhido) {
      return { falhas: [{ clip: clip_id, nome, motivo: escolhido.motivo }], itens: [] };
    }
    const medida = sugestao_medida(sessao, clip_id);
    if (medida === null || medida.pedacos.length < 2) {
      return { falhas: [{ clip: clip_id, nome, motivo: MOTIVO_SEM_CORTE }], itens: [] };
    }
    const item = {
      clip: clip_id,
      amostras: medida.sugestao.amostras,
      inverter: medida.sugestao.inverter,
      pedacos: medida.pedacos
    };
    return aplicar_itens(host, sessao, [item], void 0, andou);
  }
  async function avisar_recusa_de_licenca(host, servidor) {
    const recusa = servidor.recusa_de_licenca?.() ?? null;
    if (recusa !== null) await host.avisar(mensagem_na_lingua(recusa, host.idioma));
  }
  function texto_do_apply(host) {
    return th(host.idioma, host.calculo_demorado ? "progresso.calculando" : "progresso.aplicando");
  }
  async function ciclo_do_painel(host, sessao, servidor) {
    for (; ; ) {
      const resposta = await host.abrir_painel(servidor.url());
      if (resposta === "reler") return true;
      if (resposta !== "aplicar" && resposta !== "dividir") return false;
      const alvo_divisao = resposta === "dividir" ? servidor.divisao() : null;
      let ultima = 0;
      let ultimo_percent = -1;
      let progresso;
      const andou = (fracao) => {
        if (progresso === void 0 || host.calculo_demorado) return;
        if (fracao < ultima) return;
        ultima = fracao;
        const percent = Math.round(fracao * 100);
        if (percent === ultimo_percent) return;
        ultimo_percent = percent;
        progresso(texto_do_apply(host) + " " + percent + "%", percent);
      };
      const trabalho = resposta === "aplicar" ? aplicar_itens(host, sessao, servidor.itens(), void 0, andou) : alvo_divisao !== null ? dividir_clip(host, sessao, alvo_divisao, andou) : Promise.resolve({ falhas: [], itens: [] });
      void trabalho.catch(() => {
      });
      let feito;
      try {
        await host.progresso(texto_do_apply(host), async (atualizar) => {
          progresso = atualizar;
          await trabalho;
        });
      } finally {
        feito = await trabalho;
      }
      await avisar_recusa_de_licenca(host, servidor);
      if (feito.falhas.length > 0) {
        await host.avisar(texto_das_falhas(feito.falhas, host.idioma));
      }
      reler_faixas(sessao);
      const atualizacao = await renderizar_de_novo(host, sessao, feito.itens);
      await avisar_atualizacao(host, sessao, atualizacao);
    }
  }
  async function avisar_atualizacao(host, sessao, atualizacao) {
    if (atualizacao.estado !== "ok") sessao.render_atual = false;
    if (atualizacao.estado === "falhou") {
      await host.avisar(th(host.idioma, "aviso.aplicado_sem_atualizar", { motivo: atualizacao.motivo }));
    } else if (atualizacao.estado === "cancelada") {
      await host.avisar(th(host.idioma, "aviso.aplicado_atualizacao_cancelada"));
    }
  }
  function pares_de_antes(antes) {
    return antes === void 0 ? [] : antes.pares;
  }
  function duvidas_de_antes(antes) {
    return antes === void 0 ? [] : antes.duvidas;
  }
  function reler_faixas(sessao, trocas) {
    const lidos = /* @__PURE__ */ new Map();
    const faixa_dos = /* @__PURE__ */ new Map();
    try {
      for (const faixa of sessao.host.faixas()) {
        for (const clip of faixa.clips) {
          lidos.set(clip.id, clip);
          faixa_dos.set(clip.id, faixa.id);
        }
      }
    } catch {
      return;
    }
    sessao.faixas = sessao.faixas.map((faixa) => ({
      ...faixa,
      clips: clips_da_faixa(faixa, lidos, faixa_dos, trocas)
    }));
    const { clip_de, faixa_de } = mapas_das_faixas(sessao.faixas);
    sessao.clip_de = clip_de;
    sessao.faixa_de = faixa_de;
    const antigos = sessao.conjuntos;
    const novos_conjuntos = /* @__PURE__ */ new Map();
    for (const conjunto of conjuntos_das_faixas(sessao.faixas)) {
      const antes = antigos.get(conjunto.id);
      novos_conjuntos.set(conjunto.id, {
        id: conjunto.id,
        nome: conjunto.nome,
        faixas: [...conjunto.faixas],
        lider: antes?.lider ?? null,
        sugestoes: antes?.sugestoes ?? [],
        pares: pares_de_antes(antes),
        audios_medidos: antes?.audios_medidos,
        duvidas: duvidas_de_antes(antes)
      });
    }
    sessao.conjuntos = novos_conjuntos;
  }
  function clips_da_faixa(faixa, lidos, faixa_dos, trocas) {
    const removidos = new Set(trocas?.removidos);
    const antigos = faixa.clips.filter((clip) => !removidos.has(clip.id)).map((clip) => lidos.get(clip.id) ?? clip);
    const acrescentados = (trocas?.novos ?? []).map((id) => lidos.get(id)).filter((clip) => clip !== void 0 && faixa_dos.get(clip.id) === faixa.id);
    return [...antigos, ...acrescentados];
  }
  async function renderizar_de_novo(host, sessao, itens) {
    const ids = new Set(itens.map((item) => sessao.faixa_de.get(item.clip)?.id));
    const faixas = sessao.faixas.filter((faixa) => ids.has(faixa.id));
    try {
      const fim = await host.progresso(th(host.idioma, "progresso.atualizando"), async (atualizar, sinal) => {
        const juntas = await renderizar_juntas(host, faixas, sessao.trecho, sinal, atualizar);
        if (juntas === "cancelado") return "cancelada";
        if (juntas !== void 0) {
          for (const [indice, faixa] of faixas.entries()) {
            sessao.audios.set(faixa.id, decodificar_mono(juntas[indice]).mono);
            sessao.graves.delete(faixa.id);
          }
          return "ok";
        }
        for (const faixa of faixas) {
          atualizar(th(host.idioma, "progresso.renderizando", { faixa: faixa.nome }));
          let bytes;
          try {
            bytes = await host.renderizar(faixa.indice, sessao.trecho.inicio, sessao.trecho.fim, sinal, (segundos) => {
              atualizar(texto_de_espera(segundos, host.idioma));
            });
          } catch (erro) {
            if (sinal.aborted) return "cancelada";
            throw erro;
          }
          sessao.audios.set(faixa.id, decodificar_mono(bytes).mono);
          sessao.graves.delete(faixa.id);
        }
        return "ok";
      });
      return { estado: fim ?? "cancelada" };
    } catch (erro) {
      return { estado: "falhou", motivo: erro instanceof Error ? erro.message : String(erro) };
    }
  }
  function ler_selecao(fonte) {
    const faixas = fonte.faixas();
    const com_clips = faixas.filter((faixa) => faixa.clips.length > 0);
    if (com_clips.length < 2) return { tipo: "recusa", chave: "recusa.duas_tracks" };
    const tempo = fonte.tempo();
    if (!(tempo > 0)) return { tipo: "recusa", chave: "recusa.andamento" };
    const segundos_por_beat = 60 / tempo;
    const trecho = trecho_da_selecao(com_clips, fonte.selecao());
    if (!(trecho.fim > trecho.inicio)) return { tipo: "recusa", chave: "recusa.vazio" };
    const duracao_s = (trecho.fim - trecho.inicio) * segundos_por_beat;
    if (duracao_s > MAXIMO_SEGUNDOS) return { tipo: "recusa", chave: "recusa.quinze_minutos" };
    return { tipo: "aceita", faixas, com_clips, trecho, segundos_por_beat, duracao_s };
  }
  async function rodar(host, criar_servidor, ceder2) {
    for (; ; ) {
      const reler = await rodar_uma_vez(host, criar_servidor, ceder2);
      if (!reler) return;
      if (host.recomecar !== void 0 && !await host.recomecar()) return;
    }
  }
  async function preparar_sem_triagem(host, selecao2, voltar) {
    if (selecao2.tipo === "recusa") {
      await host.avisar(th(host.idioma, selecao2.chave));
      return null;
    }
    if (!await remoto_da_rodada(host, voltar)) await host.avisar(th(host.idioma, "recusa.remote_script"));
    return selecao2;
  }
  async function remoto_da_rodada(host, voltar) {
    const responde = await host.remoto_ok();
    if (!responde) voltar?.();
    return responde;
  }
  async function preparar_rodada(host) {
    const voltar = host.guardar_a_rodada?.();
    host.nova_rodada?.();
    const selecao2 = ler_selecao(host);
    if (host.preparo === void 0) return preparar_sem_triagem(host, selecao2, voltar);
    const remoto = await remoto_da_rodada(host, voltar);
    if (selecao2.tipo === "recusa") {
      await host.preparo(diagnosticar_preparo(selecao2, remoto, host.faixas()));
      return null;
    }
    const problemas = diagnosticar_preparo(selecao2, remoto, selecao2.faixas);
    if (problemas.length === 0) return selecao2;
    const decisao = await host.preparo(problemas);
    if (decisao === "cancelar") return null;
    if (decisao !== "desligar_warp" && decisao !== "desligar_loop") return selecao2;
    const relida = ler_selecao(host);
    if (relida.tipo === "aceita") return relida;
    await host.avisar(th(host.idioma, relida.chave));
    return null;
  }
  async function andamento_do_trecho(host, indice, trecho, segundos_por_beat) {
    if (host.andamento_constante === void 0) return true;
    const constante = await host.progresso(th(host.idioma, "progresso.andamento"), async (_atualizar, sinal) => {
      const resposta = await host.andamento_constante(indice, trecho, segundos_por_beat, sinal);
      return sinal.aborted ? null : resposta;
    });
    return constante ?? null;
  }
  async function rodar_uma_vez(host, criar_servidor, ceder2) {
    const selecao2 = await preparar_rodada(host);
    if (selecao2 === null) return false;
    const { faixas, com_clips, trecho, segundos_por_beat } = selecao2;
    const render = await renderizar(host, com_clips, trecho);
    if (render.tipo === "cancelado") return false;
    if (render.tipo === "taxas") {
      await host.avisar(th(host.idioma, "recusa.taxas"));
      return false;
    }
    const sessao = criar_sessao(host, ceder2, faixas, trecho, segundos_por_beat, render);
    for (const clip of com_clips.flatMap((faixa) => faixa.clips)) host.mediu_o_clip?.(clip.id);
    const constante = !sessao.andamento_variou && await andamento_do_trecho(host, com_clips[0].indice, trecho, segundos_por_beat);
    if (constante === null) return false;
    if (!constante) {
      await host.avisar(th(host.idioma, "recusa.andamento_muda"));
      return false;
    }
    await carregar_memoria_par(host, sessao.escolhas, sessao.faixas);
    const servidor = await criar_servidor();
    try {
      servidor.ligar({
        estado: () => estado_do_painel(sessao),
        audio: (faixa) => sessao.audios.get(faixa) ?? null,
        ler: (lider, clips, conjunto) => iniciar_leitura(sessao, lider, clips, conjunto),
        cortar: (clip, cortes) => cortar_clip(sessao, clip, cortes),
        polarizar: (clip, polaridade2) => polarizar_clip(sessao, clip, polaridade2),
        mudar_modo: (modo) => mudar_modo(sessao, modo),
        mudar_fonte: (fonte) => {
          sessao.fonte = fonte;
        },
        responder_par: (a, b, resposta) => responder_par(sessao, a, b, resposta),
        marcar_par: (faixa, com) => marcar_par(sessao, faixa, com)
      });
      return await ciclo_do_painel(host, sessao, servidor);
    } finally {
      await servidor.fechar();
    }
  }

  // live/rotas-par.ts
  function e_resposta(bruto) {
    return bruto === "juntas" || bruto === "separadas";
  }
  async function atender_par(caminho, contexto, pedido) {
    if (caminho === "/par-resposta") return atender_par_resposta(contexto, pedido);
    return atender_par_marca(contexto, pedido);
  }
  async function atender_par_resposta(contexto, pedido) {
    const corpo = pedido;
    const a = corpo?.a;
    const b = corpo?.b;
    const resposta = corpo?.resposta;
    if (typeof a !== "string" || typeof b !== "string" || !e_resposta(resposta)) {
      return recusar_formato("resposta invalida");
    }
    const estado2 = await contexto.painel?.responder_par(a, b, resposta) ?? null;
    return json(estado2);
  }
  async function atender_par_marca(contexto, pedido) {
    const corpo = pedido;
    const faixa = corpo?.faixa;
    const com = corpo?.com;
    if (typeof faixa !== "string" || com !== null && typeof com !== "string") {
      return recusar_formato("marca invalida");
    }
    const ocupado = recusa_da_leitura_em_curso(contexto);
    if (ocupado !== null) return ocupado;
    const estado2 = await contexto.painel?.marcar_par(faixa, com) ?? null;
    return json(estado2);
  }

  // live/rotas.ts
  var licenca_por_painel = /* @__PURE__ */ new WeakMap();
  function texto(codigo, corpo) {
    return { codigo, texto: corpo };
  }
  function json(corpo) {
    return { codigo: 200, json: corpo };
  }
  function recusar_formato(campo) {
    return texto(400, `formato invalido: ${campo}`);
  }
  function recusa_da_leitura_em_curso(contexto) {
    if (contexto.painel?.estado().leitura.ativa !== true) return null;
    return texto(409, "leitura em curso");
  }
  function partes_do_pedido(bruto) {
    const semHash = (bruto ?? "/").split("#", 1)[0] ?? "/";
    const interrogacao = semHash.indexOf("?");
    const caminho = interrogacao === -1 ? semHash : semHash.slice(0, interrogacao);
    const consulta = interrogacao === -1 ? "" : semHash.slice(interrogacao + 1);
    const parametros2 = /* @__PURE__ */ new Map();
    for (const par of consulta.split("&")) {
      if (par === "") continue;
      const igual = par.indexOf("=");
      const chave = igual === -1 ? par : par.slice(0, igual);
      if (!parametros2.has(chave)) {
        parametros2.set(chave, igual === -1 ? "" : decodificar(par.slice(igual + 1)));
      }
    }
    return { caminho: decodificar(caminho), parametros: parametros2 };
  }
  function decodificar(bruto) {
    try {
      return decodeURIComponent(bruto);
    } catch {
      return bruto;
    }
  }
  function e_objeto(bruto) {
    return bruto !== null && typeof bruto === "object" && !Array.isArray(bruto);
  }
  function numero_finito(bruto) {
    return typeof bruto === "number" && Number.isFinite(bruto);
  }
  function motivo_do_item(bruto) {
    if (!e_objeto(bruto)) return "item invalido";
    const item = bruto;
    const motivo = motivo_do_clip_e_amostras(item);
    if (motivo !== null) return motivo;
    if (item.inverter !== void 0 && typeof item.inverter !== "boolean") return "inverter invalido";
    if (item.pedacos !== void 0 && motivo_dos_pedacos(item.pedacos) !== null) return "pedacos invalidos";
    return null;
  }
  function motivo_do_clip_e_amostras(item) {
    if (typeof item.clip !== "string" || item.clip.trim() === "") return "clip invalido";
    if (typeof item.amostras !== "number" || !Number.isFinite(item.amostras)) return "amostras invalidas";
    return null;
  }
  var MAXIMO_DE_PEDACOS = 4096;
  function motivo_dos_pedacos(bruto) {
    if (!Array.isArray(bruto)) return "pedacos invalidos";
    if (bruto.length > MAXIMO_DE_PEDACOS) return "pedacos invalidos";
    let fim_anterior = Number.NEGATIVE_INFINITY;
    for (const pedaco of bruto) {
      if (!pedaco_valido(pedaco)) return "pedacos invalidos";
      const peca = pedaco;
      if (peca.inicio_s < fim_anterior) return "pedacos invalidos";
      fim_anterior = peca.fim_s;
    }
    return null;
  }
  function pedaco_valido(bruto) {
    if (!e_objeto(bruto)) return false;
    const pedaco = bruto;
    if (!numero_finito(pedaco.inicio_s) || !numero_finito(pedaco.fim_s)) return false;
    if (!numero_finito(pedaco.amostras) || !Number.isInteger(pedaco.amostras)) return false;
    return pedaco.fim_s > pedaco.inicio_s;
  }
  function pedacos_confirmados(bruto) {
    const lista = bruto;
    return lista.map((pedaco) => ({
      inicio_s: pedaco.inicio_s,
      fim_s: pedaco.fim_s,
      amostras: pedaco.amostras
    }));
  }
  function validar_itens(bruto) {
    if (!Array.isArray(bruto)) return { itens: [], motivo: "itens ausentes" };
    const lista = bruto;
    const itens = [];
    const vistos = /* @__PURE__ */ new Set();
    for (let i = 0; i < lista.length; i += 1) {
      const bruto_item = lista[i];
      const motivo = motivo_do_item(bruto_item);
      if (motivo !== null) return { itens: [], motivo: `formato invalido: item ${i + 1}: ${motivo}` };
      const item = bruto_item;
      if (vistos.has(item.clip)) continue;
      vistos.add(item.clip);
      itens.push({
        clip: item.clip,
        amostras: item.amostras,
        inverter: item.inverter === true,
        ...item.pedacos === void 0 ? {} : { pedacos: pedacos_confirmados(item.pedacos) }
      });
    }
    return { itens, motivo: null };
  }
  var MAXIMO_DE_CORTES = MAXIMO_DE_PEDACOS - 1;
  function cortes_do_pedido2(bruto) {
    const cortes = bruto?.cortes;
    if (cortes === null) return { cortes: null };
    if (!Array.isArray(cortes)) return { motivo: "formato invalido: cortes invalidos" };
    if (cortes.length > MAXIMO_DE_CORTES) return { motivo: "formato invalido: cortes invalidos" };
    const lista = [];
    for (const corte of cortes) {
      if (typeof corte !== "number" || !Number.isFinite(corte)) {
        return { motivo: "formato invalido: cortes invalidos" };
      }
      lista.push(corte);
    }
    return { cortes: lista };
  }
  function clip_do_pedido(pedido) {
    const clip = pedido?.clip;
    if (typeof clip !== "string" || clip.trim() === "") return null;
    return clip;
  }
  function e_polaridade(bruto) {
    return bruto === null || bruto === "normal" || bruto === "invertida";
  }
  function e_modo_de_cortes(bruto) {
    return bruto === "sugeridos" || bruto === "unico";
  }
  function e_fonte(bruto) {
    return bruto === "auto" || bruto === "dialogo" || bruto === "energia";
  }
  function rota_estado(contexto) {
    return json(contexto.painel?.estado() ?? null);
  }
  function rota_audio(contexto, faixa) {
    const audio = contexto.painel?.audio(faixa) ?? null;
    if (audio === null) return texto(404, "faixa desconhecida");
    return { codigo: 200, bytes: new Uint8Array(audio.buffer, audio.byteOffset, audio.byteLength) };
  }
  function rota_cortes(contexto, pedido) {
    const clip = clip_do_pedido(pedido);
    if (clip === null) return recusar_formato("clip invalido");
    const pedido_cortes = cortes_do_pedido2(pedido);
    if ("motivo" in pedido_cortes) return texto(400, pedido_cortes.motivo);
    const ocupado = recusa_da_leitura_em_curso(contexto);
    if (ocupado !== null) return ocupado;
    const sugestao = contexto.painel?.cortar(clip, pedido_cortes.cortes) ?? null;
    if (sugestao === null) return texto(404, "clip desconhecido");
    return json(sugestao);
  }
  function rota_polaridade(contexto, pedido) {
    const clip = clip_do_pedido(pedido);
    if (clip === null) return recusar_formato("clip invalido");
    const polaridade2 = pedido?.polaridade;
    if (!e_polaridade(polaridade2)) return recusar_formato("polaridade invalida");
    const ocupado = recusa_da_leitura_em_curso(contexto);
    if (ocupado !== null) return ocupado;
    const sugestao = contexto.painel?.polarizar(clip, polaridade2) ?? null;
    if (sugestao === null) return texto(404, "clip desconhecido");
    return json(sugestao);
  }
  function rota_modo_cortes(contexto, pedido) {
    const modo = pedido?.modo;
    if (!e_modo_de_cortes(modo)) return recusar_formato("modo invalido");
    const ocupado = recusa_da_leitura_em_curso(contexto);
    if (ocupado !== null) return ocupado;
    return json(contexto.painel?.mudar_modo(modo) ?? null);
  }
  function rota_fonte(contexto, pedido) {
    const fonte = pedido?.fonte;
    if (!e_fonte(fonte)) return recusar_formato("fonte invalida");
    const ocupado = recusa_da_leitura_em_curso(contexto);
    if (ocupado !== null) return ocupado;
    contexto.painel?.mudar_fonte(fonte);
    return json({ fonte });
  }
  function rota_dividir(contexto, pedido) {
    const clip = pedido?.clip;
    if (typeof clip !== "string" || clip.trim() === "") return recusar_formato("clip invalido");
    contexto.divisao = clip;
    return texto(202, "divisao pedida");
  }
  function rota_ler(contexto, pedido) {
    const { lider, clips, conjunto } = pedido ?? {};
    if (typeof lider !== "string") return texto(400, "lider ausente");
    const alvos = Array.isArray(clips) ? clips.map(String) : void 0;
    const grupo = typeof conjunto === "string" ? conjunto : void 0;
    if (contexto.painel?.ler(lider, alvos, grupo) === false) {
      return texto(409, "leitura recusada: outra em curso, lider desconhecida ou conjunto invalido");
    }
    return texto(202, "leitura disparada");
  }
  function rota_aplicar(contexto, pedido) {
    const ocupado = recusa_da_leitura_em_curso(contexto);
    if (ocupado !== null) return ocupado;
    const conferidos = validar_itens(pedido?.itens);
    if (conferidos.motivo !== null) return texto(400, conferidos.motivo);
    contexto.itens = conferidos.itens;
    return texto(200, "pedido guardado");
  }
  var ROTAS_POST = /* @__PURE__ */ new Map([
    ["/ler", rota_ler],
    ["/aplicar", rota_aplicar],
    ["/dividir", rota_dividir],
    ["/cortes", rota_cortes],
    ["/polaridade", rota_polaridade],
    ["/modo-cortes", rota_modo_cortes],
    ["/fonte", rota_fonte],
    ["/par-resposta", (contexto, pedido) => atender_par("/par-resposta", contexto, pedido)],
    ["/par-marca", (contexto, pedido) => atender_par("/par-marca", contexto, pedido)]
  ]);
  var ROTAS_TRAVADAS = /* @__PURE__ */ new Set([
    "/aplicar",
    "/dividir",
    "/polaridade"
  ]);
  function json_do_corpo(corpo) {
    if (corpo !== void 0 && "json" in corpo) return { pedido: corpo.json };
    try {
      return { pedido: JSON.parse(corpo?.texto ?? "") };
    } catch {
      return null;
    }
  }
  function licenca_do_contexto(contexto) {
    if (contexto.licenca !== void 0) return contexto.licenca;
    if (contexto.painel === null) return null;
    return licenca_por_painel.get(contexto.painel) ?? null;
  }
  function recusa_da_licenca(contexto, caminho) {
    if (!ROTAS_TRAVADAS.has(caminho)) return null;
    const trava = contexto.trava_licenca ?? licenca_do_contexto(contexto)?.trava;
    if (trava === void 0) return null;
    const recusa = trava(caminho);
    if (recusa === null) return null;
    return { codigo: 402, json: recusa };
  }
  function rota_licenca_get(contexto) {
    const licenca = licenca_do_contexto(contexto);
    if (licenca === null) return texto(404, "rota desconhecida");
    return json(licenca.estado());
  }
  async function rota_licenca_ativar(contexto, corpo) {
    const licenca = licenca_do_contexto(contexto);
    if (licenca === null) return texto(404, "rota desconhecida");
    const lido = json_do_corpo(corpo);
    if (lido === null) return texto(400, "corpo nao e JSON");
    if (!e_objeto(lido.pedido)) return recusar_formato("key invalida");
    const resultado = await licenca.ativar(lido.pedido["key"]);
    return json({ ok: resultado.ok, message: resultado.message });
  }
  function rota_relato_get(contexto) {
    const relato = contexto.relato;
    if (relato === void 0) return texto(404, "rota desconhecida");
    const dados = relato.dados();
    const base = e_objeto(dados) ? dados : {};
    return json({
      ...base,
      auto: relato.auto?.() ?? false,
      auto_disponivel: relato.auto_disponivel?.() ?? true
    });
  }
  function rota_relato_auto(contexto, corpo) {
    const relato = contexto.relato;
    if (relato === void 0) return texto(404, "rota desconhecida");
    const lido = json_do_corpo(corpo);
    if (lido === null) return texto(400, "corpo nao e JSON");
    if (!e_objeto(lido.pedido) || typeof lido.pedido["ligado"] !== "boolean") {
      return recusar_formato("ligado invalido");
    }
    const ligado = lido.pedido["ligado"];
    return json({ auto: relato.definir_auto?.(ligado) ?? false });
  }
  async function rota_relato_post(contexto, corpo, enviar) {
    const relato = contexto.relato;
    if (relato === void 0) return texto(404, "rota desconhecida");
    const lido = json_do_corpo(corpo);
    if (lido === null) return texto(400, "corpo nao e JSON");
    if (!e_objeto(lido.pedido) || typeof lido.pedido["descricao"] !== "string") return recusar_formato("descricao invalida");
    const descricao = lido.pedido["descricao"].slice(0, 2e4);
    if (enviar) return json(await relato.enviar(descricao));
    return json({ texto: relato.previa(descricao) });
  }
  async function rota_atualizacao(contexto) {
    const host = contexto.atualizacao;
    if (host === void 0) return texto(404, "rota desconhecida");
    let nova = null;
    try {
      nova = await host.consultar();
    } catch {
      nova = null;
    }
    if (nova === null) return json({});
    return json({ version: nova.version, notes: { pt: nova.notes.pt, en: nova.notes.en } });
  }
  function rota_lote_get(caminho, contexto) {
    const lote = contexto.lote;
    if (lote === void 0) return texto(404, "rota desconhecida");
    if (caminho === "/lote/pedido") return json({ html: lote.pedido() });
    if (caminho === "/lote/andamento") return lote.andamento === void 0 ? texto(404, "rota desconhecida") : json(lote.andamento());
    const html = caminho === "/lote/relatorio" ? lote.relatorio?.() ?? null : null;
    return html === null ? texto(404, "rota desconhecida") : json({ html });
  }
  function rota_lote_rodar(contexto, corpo) {
    const rodar2 = contexto.lote?.rodar;
    if (rodar2 === void 0) return texto(404, "rota desconhecida");
    const lido = json_do_corpo(corpo);
    if (lido === null) return texto(400, "corpo nao e JSON");
    if (!e_objeto(lido.pedido) || typeof lido.pedido["valor"] !== "string") return recusar_formato("valor invalido");
    return json({ ok: rodar2(lido.pedido["valor"].slice(0, 1e5)) });
  }
  async function atender_get(caminho, contexto) {
    if (caminho === "/estado") return rota_estado(contexto);
    if (caminho === "/licenca") return rota_licenca_get(contexto);
    if (caminho === "/relato") return rota_relato_get(contexto);
    if (caminho.startsWith("/lote/")) return rota_lote_get(caminho, contexto);
    if (caminho === "/atualizacao") return await rota_atualizacao(contexto);
    if (caminho.startsWith("/audio/")) {
      return rota_audio(contexto, caminho.slice("/audio/".length));
    }
    return texto(404, "rota desconhecida");
  }
  async function atender_post(caminho, corpo, contexto) {
    if (caminho === "/licenca/ativar") return await rota_licenca_ativar(contexto, corpo);
    if (caminho === "/lote/rodar") return rota_lote_rodar(contexto, corpo);
    if (caminho === "/relato/previa") return await rota_relato_post(contexto, corpo, false);
    if (caminho === "/relato/enviar") return await rota_relato_post(contexto, corpo, true);
    if (caminho === "/relato/auto") return rota_relato_auto(contexto, corpo);
    const rota = ROTAS_POST.get(caminho);
    if (rota === void 0) return texto(404, "rota desconhecida");
    const bloqueio = recusa_da_licenca(contexto, caminho);
    if (bloqueio !== null) return bloqueio;
    const lido = json_do_corpo(corpo);
    if (lido === null) return texto(400, "corpo nao e JSON");
    return await rota(contexto, lido.pedido);
  }
  async function atender_rota(pedido, contexto) {
    const { caminho } = partes_do_pedido(pedido.caminho);
    if (pedido.metodo === "GET") return await atender_get(caminho, contexto);
    if (pedido.metodo === "POST") return await atender_post(caminho, pedido.corpo, contexto);
    return texto(404, "rota desconhecida");
  }

  // luna/ponte.ts
  function url_externa(valor) {
    if (typeof valor !== "string") return null;
    try {
      const url = new URL(valor);
      return url.protocol === "https:" && url.hostname !== "" ? url.href : null;
    } catch {
      return null;
    }
  }
  function pedido_da_mensagem(dados) {
    const bruto = dados;
    if (bruto?.tipo !== "rota" || typeof bruto.n !== "number" || typeof bruto.v !== "number") return null;
    if (typeof bruto.metodo !== "string" || typeof bruto.caminho !== "string") return null;
    return {
      tipo: "rota",
      n: bruto.n,
      v: bruto.v,
      metodo: bruto.metodo,
      caminho: bruto.caminho,
      ...typeof bruto.corpo === "string" ? { corpo: bruto.corpo } : {}
    };
  }
  function fecho_da_mensagem(dados) {
    const bruto = dados;
    return bruto?.tipo === "fechar" && typeof bruto.acao === "string" ? bruto.acao : null;
  }
  function link_da_mensagem(dados) {
    const bruto = dados;
    return bruto?.tipo === "abrir_url" ? url_externa(bruto.url) : null;
  }
  function contexto_vazio() {
    return { painel: null, itens: [], divisao: null };
  }
  async function resposta_da_rota(pedido, porta) {
    if (pedido.metodo !== "GET" && !porta.esperando()) return { codigo: 409, texto: "o PhaseSlip aplica no LUNA" };
    const corpo = pedido.corpo === void 0 ? void 0 : { texto: pedido.corpo };
    try {
      return await atender_rota({ metodo: pedido.metodo, caminho: pedido.caminho, corpo }, porta.contexto() ?? contexto_vazio());
    } catch (erro) {
      return { codigo: 500, texto: String(erro) };
    }
  }
  function para_a_ponte(n, v, resposta) {
    if ("bytes" in resposta) {
      const copia = resposta.bytes.slice().buffer;
      return { resposta: { n, v, codigo: resposta.codigo, bytes: copia }, transferir: [copia] };
    }
    if ("texto" in resposta) return { resposta: { n, v, codigo: resposta.codigo, texto: resposta.texto }, transferir: [] };
    return { resposta: { n, v, codigo: resposta.codigo, json: resposta.json }, transferir: [] };
  }
  function responder(porta, pedido, resposta) {
    const saida = para_a_ponte(pedido.n, pedido.v, resposta);
    try {
      porta.responder(saida.resposta, saida.transferir);
      return;
    } catch (erro) {
      console.error(`PhaseSlip: a resposta de ${pedido.caminho} nao passou pela ponte`, erro);
    }
    try {
      porta.responder({ n: pedido.n, v: pedido.v, codigo: 500, texto: "a resposta nao passou pela ponte" }, []);
    } catch (erro) {
      console.error("PhaseSlip: a ponte nao respondeu ao painel", erro);
    }
  }
  async function atender_mensagem(dados, porta) {
    const url = link_da_mensagem(dados);
    if (url !== null) {
      porta.abrir_url?.(url);
      return;
    }
    const acao = fecho_da_mensagem(dados);
    if (acao !== null) {
      if (porta.esperando()) porta.fechar(acao);
      return;
    }
    const pedido = pedido_da_mensagem(dados);
    if (pedido === null || pedido.v !== porta.carga()) return;
    responder(porta, pedido, await resposta_da_rota(pedido, porta));
  }
  function servidor_da_ponte(token, embrulhar) {
    const contexto = contexto_vazio();
    const servidor = {
      ligar: (painel) => {
        contexto.painel = embrulhar(painel);
      },
      url: () => `painel.html?t=${encodeURIComponent(token)}`,
      token: () => token,
      itens: () => contexto.itens,
      divisao: () => {
        const clip = contexto.divisao;
        contexto.divisao = null;
        return clip;
      },
      fechar: () => {
        contexto.painel = null;
        return Promise.resolve();
      }
    };
    return { servidor, contexto };
  }

  // luna/textos.ts
  var TEXTOS = {
    en: {
      comeco: "Select clips on two or more tracks in LUNA",
      resumo: "{n} tracks \xB7 {tempo} selected",
      analisar: "Analyze selection",
      sem_sessao: "Open a session in LUNA.",
      cancelar: "Cancel",
      cancelando: "Canceled. Waiting for LUNA to finish\u2026",
      aplicando: "Applying\u2026",
      renderizar_falhou: "LUNA could not render {faixa}, so nothing was measured or changed. Try again.",
      analise_falhou: "The analysis stopped because of an error in LUNA. Nothing was changed. Try again.",
      salvar: "Save session",
      modo_selecao: "Selection",
      modo_lote: "Batch",
      lote_tudo: "All tracks",
      lote_sel: "Selected in LUNA",
      lote_atualizar: "Refresh",
      lote_sem_faixas: "No audio tracks with clips in this session.",
      lote_voltar: "Start a new batch",
      lote_fim: "Batch finished at {hora}. {n} clips checked against {ref}.",
      lote_fim_um: "Batch finished at {hora}. 1 clip checked against {ref}.",
      lote_nada_movido: "Nothing was moved automatically.",
      lote_frase_alinhados: "{n} clips were moved and applied; Undo in LUNA reverts one Apply at a time.",
      lote_frase_alinhados_um: "1 clip was moved and applied; Undo in LUNA reverts it.",
      lote_frase_em_fase: "{n} were already in phase and stay as they were.",
      lote_frase_em_fase_um: "1 was already in phase and stays as it was.",
      lote_frase_revisar: "{n} were not moved because PhaseSlip was not sure. Open Review on each one to listen and decide.",
      lote_frase_revisar_um: "1 was not moved because PhaseSlip was not sure. Open Review to listen and decide.",
      lote_frase_sem_fala: "{n} had no common signal to measure and stay as they were.",
      lote_frase_sem_fala_um: "1 had no common signal to measure and stays as it was.",
      lote_frase_revisados: "Reviewed so far: {r} of {n}.",
      lote_fraca: "Weak match: the mic hears the source very differently from {ref} (a sub kick, a bottom snare or a room against an overhead), so PhaseSlip does not move it on its own. In Review, play and switch Original / Aligned, then Accept only if it sounds tighter. A closer reference also helps: run a new batch of the kick mics against a kick mic.",
      lote_aba_tudo: "All {n}",
      lote_aba_revisar: "Needs review {n}",
      lote_aba_sem_fala: "No common signal {n}",
      lote_coluna_resultado: "Result",
      lote_coluna_motivo: "Why",
      lote_res_aplicado: "Applied {valor}",
      lote_res_em_fase: "In phase, not changed",
      lote_res_sem_fala: "No common signal, not changed",
      lote_res_sem_medida: "Not measured, not changed",
      lote_encurtado: "trimmed to fit its file",
      lote_ref_vazia: "{ref} has no clip. Choose a reference track with audio.",
      lote_frase_sem_medida: "{n} could not be measured because the reference has no clip there.",
      lote_frase_sem_revisao: "{n} were not processed and stay as they were.",
      lote_frase_sem_revisao_um: "1 was not processed and stays as it was.",
      lote_frase_sem_medida_um: "1 could not be measured because the reference has no clip there.",
      lote_res_revisar: "Not changed: suggests {valor}",
      lote_res_revisar_sem_valor: "Not changed",
      lote_res_revisado_aplicado: "Applied in Review",
      lote_res_revisado_valor: "Applied in Review: {valor}",
      lote_res_revisado_mantido: "Reviewed, not changed",
      lote_motivo_fraca: "Weak match with {ref}",
      lote_copiado: "Copied",
      lote_descartado_aviso: "LUNA discarded the last change. Refresh tracks before reviewing again.",
      lote_clip_indisponivel: "This clip is no longer available in the session. Refresh tracks.",
      lote_lendo: "Reading session tracks\u2026",
      lote_pasta: "Folder\u2026",
      lote_clips_um: "1 clip",
      lote_clips: "{n} clips",
      lote_sala: "room: left as is",
      lote_alinhar_um: "Align 1 clip",
      lote_alinhar: "Align {n} clips",
      lote_aplicar_todas: "Apply all {n} suggestions",
      lote_aplicar_todas_um: "Apply the suggestion",
      lote_aplicando_todas: "Applying {i} of {n}: {faixa}",
      lote_espera_titulo: "Aligning {n} tracks to {ref}",
      lote_espera_render: "LUNA is rendering all the tracks in one pass",
      lote_espera_render_parte: "LUNA is rendering the tracks, part {b} of {n}",
      lote_espera_medindo: "Measuring {faixa}, {i} of {n}",
      lote_espera_nota: "Keep this window open. This takes a couple of minutes.",
      lote_espera_todas: "Applying {n} suggestions",
      lote_espera_todas_um: "Applying 1 suggestion",
      lote_espera_revisao: "Opening Review: {faixa}",
      lote_usar_selecao_poucas: "Select clips on two or more of these tracks in LUNA first.",
      lote_poucas_faixas: "Choose two or more tracks: the session changed and fewer are left.",
      lote_sem_referencia: "The reference track is gone. Choose a reference and run again.",
      lote_sem_alvos: "No clip to align: the other tracks have no clip where {ref} plays.",
      lote_todas_ficaram: "Not applied, open Review on these: {clips}.",
      lote_todas_canceladas: "Canceled: {n} left as they were.",
      lote_review_falhou: "The Apply in Review did not go through; the row stays as it was. Open Review again.",
      lote_review_parcial: "Part of this clip went in and part did not; the row stays as it was. Undo in LUNA reverts the part that went in, or open Review again.",
      lote_relatorio_velho: "The session changed after this batch (an edit or an Undo in LUNA). The Result column may be out of date; Review measures again."
    },
    pt: {
      comeco: "Selecione clips em duas ou mais faixas no LUNA",
      resumo: "{n} faixas \xB7 {tempo} selecionados",
      analisar: "Analisar sele\xE7\xE3o",
      sem_sessao: "Abra uma sess\xE3o no LUNA.",
      cancelar: "Cancelar",
      cancelando: "Cancelado. Esperando o LUNA terminar\u2026",
      aplicando: "Aplicando\u2026",
      renderizar_falhou: "O LUNA n\xE3o conseguiu renderizar {faixa}, ent\xE3o nada foi medido nem mudado. Tente de novo.",
      analise_falhou: "A an\xE1lise parou por um erro no LUNA. Nada foi mudado. Tente de novo.",
      salvar: "Salvar sess\xE3o",
      modo_selecao: "Sele\xE7\xE3o",
      modo_lote: "Lote",
      lote_tudo: "Todas as faixas",
      lote_sel: "Selecionadas no LUNA",
      lote_atualizar: "Atualizar",
      lote_sem_faixas: "Nenhuma faixa de \xE1udio com clips nesta sess\xE3o.",
      lote_voltar: "Come\xE7ar outro lote",
      lote_fim: "Lote terminado \xE0s {hora}. {n} clips conferidos contra {ref}.",
      lote_fim_um: "Lote terminado \xE0s {hora}. 1 clip conferido contra {ref}.",
      lote_nada_movido: "Nada foi movido automaticamente.",
      lote_frase_alinhados: "{n} clips foram movidos e aplicados; um Desfazer no LUNA volta um Apply por vez.",
      lote_frase_alinhados_um: "1 clip foi movido e aplicado; o Desfazer no LUNA o reverte.",
      lote_frase_em_fase: "{n} j\xE1 estavam em fase e ficam como estavam.",
      lote_frase_em_fase_um: "1 j\xE1 estava em fase e fica como estava.",
      lote_frase_revisar: "{n} n\xE3o foram movidos porque o PhaseSlip n\xE3o teve certeza. Abra o Revisar em cada um para ouvir e decidir.",
      lote_frase_revisar_um: "1 n\xE3o foi movido porque o PhaseSlip n\xE3o teve certeza. Abra o Revisar para ouvir e decidir.",
      lote_frase_sem_fala: "{n} n\xE3o tinham sinal em comum para medir e ficam como estavam.",
      lote_frase_sem_fala_um: "1 n\xE3o tinha sinal em comum para medir e fica como estava.",
      lote_frase_revisados: "Revisados at\xE9 agora: {r} de {n}.",
      lote_fraca: "Correla\xE7\xE3o fraca: o microfone ouve a fonte de um jeito muito diferente de {ref} (um kick sub, uma caixa de baixo ou um room contra um overhead), ent\xE3o o PhaseSlip n\xE3o o move sozinho. No Revisar, d\xEA play e troque Original / Alinhado, e aceite s\xF3 se soar mais junto. Uma refer\xEAncia mais pr\xF3xima tamb\xE9m ajuda: rode um lote novo dos microfones de bumbo contra um microfone de bumbo.",
      lote_aba_tudo: "Todos {n}",
      lote_aba_revisar: "A revisar {n}",
      lote_aba_sem_fala: "Sem sinal em comum {n}",
      lote_coluna_resultado: "Resultado",
      lote_coluna_motivo: "Por qu\xEA",
      lote_res_aplicado: "Aplicado {valor}",
      lote_res_em_fase: "Em fase, sem mudan\xE7a",
      lote_res_sem_fala: "Sem sinal em comum, sem mudan\xE7a",
      lote_res_sem_medida: "Sem medida, sem mudan\xE7a",
      lote_encurtado: "aparado para caber no arquivo",
      lote_ref_vazia: "{ref} n\xE3o tem clip. Escolha uma faixa de refer\xEAncia com \xE1udio.",
      lote_frase_sem_medida: "{n} n\xE3o puderam ser medidos porque a refer\xEAncia n\xE3o tem clip ali.",
      lote_frase_sem_revisao: "{n} n\xE3o foram processados e ficam como estavam.",
      lote_frase_sem_revisao_um: "1 n\xE3o foi processado e fica como estava.",
      lote_frase_sem_medida_um: "1 n\xE3o p\xF4de ser medido porque a refer\xEAncia n\xE3o tem clip ali.",
      lote_res_revisar: "Sem mudan\xE7a: sugere {valor}",
      lote_res_revisar_sem_valor: "Sem mudan\xE7a",
      lote_res_revisado_aplicado: "Aplicado no Revisar",
      lote_res_revisado_valor: "Aplicado no Revisar: {valor}",
      lote_res_revisado_mantido: "Revisado, sem mudan\xE7a",
      lote_motivo_fraca: "Correla\xE7\xE3o fraca com {ref}",
      lote_copiado: "Copiado",
      lote_descartado_aviso: "O LUNA descartou a \xFAltima altera\xE7\xE3o. Atualize as faixas antes de revisar novamente.",
      lote_clip_indisponivel: "Este clip n\xE3o est\xE1 mais dispon\xEDvel na sess\xE3o. Atualize as faixas.",
      lote_lendo: "Lendo as faixas da sess\xE3o\u2026",
      lote_pasta: "Pasta\u2026",
      lote_clips_um: "1 clip",
      lote_clips: "{n} clips",
      lote_sala: "sala: fica como est\xE1",
      lote_alinhar_um: "Alinhar 1 clip",
      lote_alinhar: "Alinhar {n} clips",
      lote_aplicar_todas: "Aplicar as {n} sugest\xF5es",
      lote_aplicar_todas_um: "Aplicar a sugest\xE3o",
      lote_aplicando_todas: "Aplicando {i} de {n}: {faixa}",
      lote_espera_titulo: "Alinhando {n} faixas a {ref}",
      lote_espera_render: "O LUNA est\xE1 renderizando todas as faixas de uma vez",
      lote_espera_render_parte: "O LUNA est\xE1 renderizando as faixas, parte {b} de {n}",
      lote_espera_medindo: "Medindo {faixa}, {i} de {n}",
      lote_espera_nota: "Mantenha esta janela aberta. Isso leva alguns minutos.",
      lote_espera_todas: "Aplicando {n} sugest\xF5es",
      lote_espera_todas_um: "Aplicando 1 sugest\xE3o",
      lote_espera_revisao: "Abrindo o Revisar: {faixa}",
      lote_usar_selecao_poucas: "Selecione antes clips em duas ou mais destas faixas no LUNA.",
      lote_poucas_faixas: "Escolha duas ou mais faixas: a sess\xE3o mudou e sobraram menos.",
      lote_sem_referencia: "A faixa de refer\xEAncia sumiu. Escolha uma refer\xEAncia e rode de novo.",
      lote_sem_alvos: "Nenhum clip para alinhar: as outras faixas n\xE3o t\xEAm clip onde {ref} toca.",
      lote_todas_ficaram: "N\xE3o aplicados, abra o Revisar nestes: {clips}.",
      lote_todas_canceladas: "Cancelado: {n} ficaram como estavam.",
      lote_review_falhou: "O Aplicar do Revisar n\xE3o entrou; a linha fica como estava. Abra o Revisar de novo.",
      lote_review_parcial: "Parte do clip entrou e parte n\xE3o; a linha fica como estava. O Undo no LUNA desfaz a parte que entrou, ou abra o Revisar de novo.",
      lote_relatorio_velho: "A sess\xE3o mudou depois deste lote (uma edi\xE7\xE3o ou um Undo no LUNA). A coluna Resultado pode estar desatualizada; o Revisar mede de novo."
    }
  };
  function tj(idioma2, chave, valores = {}) {
    return TEXTOS[idioma2][chave].replace(/\{(\w+)\}/g, (inteiro2, nome) => {
      const valor = valores[nome];
      return valor === void 0 ? inteiro2 : String(valor);
    });
  }
  function dois(valor) {
    return String(valor).padStart(2, "0");
  }
  function duracao_hms(segundos) {
    const total = Math.max(0, Math.round(segundos));
    const horas = Math.floor(total / 3600);
    const minutos = Math.floor(total % 3600 / 60);
    return `${dois(horas)}:${dois(minutos)}:${dois(total % 60)}`;
  }

  // docs/demo/src/cena-host.ts
  function wav_float2(amostras, taxa) {
    const n = amostras.length * 4;
    const saida = new Uint8Array(44 + n);
    const v = new DataView(saida.buffer);
    const ascii = (pos, texto2) => {
      for (let i = 0; i < texto2.length; i += 1) v.setUint8(pos + i, texto2.charCodeAt(i));
    };
    ascii(0, "RIFF");
    v.setUint32(4, 36 + n, true);
    ascii(8, "WAVEfmt ");
    v.setUint32(16, 16, true);
    v.setUint16(20, 3, true);
    v.setUint16(22, 1, true);
    v.setUint32(24, taxa, true);
    v.setUint32(28, taxa * 4, true);
    v.setUint16(32, 4, true);
    v.setUint16(34, 32, true);
    ascii(36, "data");
    v.setUint32(40, n, true);
    new Float32Array(saida.buffer, 44, amostras.length).set(amostras);
    return saida;
  }
  function criar_host(cena, idioma2, pagina2, regras_novas) {
    const faixas = cena.faixas.map((faixa, indice) => ({
      id: faixa.id,
      indice,
      nome: faixa.nome,
      ...faixa.grupo ? { grupo: faixa.grupo } : {},
      audio: faixa.audio.slice(),
      clips: faixa.clips.map((clip) => ({ ...clip, muted: false, warping: false }))
    }));
    const achar = (id) => {
      for (const faixa of faixas) {
        const clip = faixa.clips.find((c) => c.id === id);
        if (clip !== void 0) return { faixa, clip };
      }
      return null;
    };
    const deslizar = (faixa, de, ate, amostras, inverter) => {
      const antes = faixa.audio.slice(de, ate);
      const sinal = inverter ? -1 : 1;
      for (let i = 0; i < antes.length; i += 1) {
        const j = i + amostras;
        faixa.audio[de + i] = j >= 0 && j < antes.length ? sinal * antes[j] : 0;
      }
    };
    const aplicar_um = (pedido) => {
      const achado = achar(pedido.clip);
      if (achado === null) return { ok: false, motivo: "clip desconhecido" };
      const { faixa, clip } = achado;
      const i0 = Math.round(clip.inicio * cena.taxa);
      const pedacos = pedido.pedacos;
      if (pedacos === void 0 || pedacos.length < 2) {
        deslizar(faixa, i0, Math.round(clip.fim * cena.taxa), pedido.amostras, pedido.inverter);
        return { ok: true };
      }
      const novos = pedacos.map((pedaco, k) => {
        const de = i0 + Math.round(pedaco.inicio_s * cena.taxa);
        const ate = i0 + Math.round(pedaco.fim_s * cena.taxa);
        deslizar(faixa, de, ate, pedaco.amostras, pedido.inverter);
        return {
          id: `${clip.id}.${k + 1}`,
          nome: clip.nome,
          inicio: clip.inicio + pedaco.inicio_s,
          fim: clip.inicio + pedaco.fim_s,
          muted: false,
          warping: false
        };
      });
      faixa.clips = faixa.clips.flatMap((c) => c.id === clip.id ? novos : [c]);
      return { ok: true, ids: novos.map((c) => c.id) };
    };
    return {
      idioma: idioma2,
      faixas: () => faixas.map(({ audio: _audio, ...resto }) => resto),
      selecao: () => ({ inicio: 0, fim: 0 }),
      tempo: () => 60,
      regua: (inicio) => ({ cue_s: cena.cue_s - inicio, cue_rotulo: cena.cue_rotulo, fps: cena.fps }),
      renderizar: (indice, inicio, fim) => {
        const faixa = faixas[indice];
        if (faixa === void 0) return Promise.reject(new Error("faixa desconhecida"));
        const fatia = faixa.audio.slice(Math.round(inicio * cena.taxa), Math.round(fim * cena.taxa));
        return Promise.resolve(wav_float2(fatia, cena.taxa));
      },
      remoto_ok: () => Promise.resolve(true),
      abrir_painel: (url) => pagina2.abrir_painel(url),
      progresso: async (texto2, fn) => {
        pagina2.progresso(texto2);
        try {
          return await fn((t, porcento) => pagina2.progresso(t, porcento), new AbortController().signal);
        } finally {
          pagina2.fim_do_progresso();
        }
      },
      avisar: (texto2) => pagina2.avisar(texto2),
      aplicar: (itens) => {
        const respostas = itens.map(aplicar_um);
        pagina2.aplicado?.(itens);
        return Promise.resolve(respostas);
      },
      ...regras_novas ? { regras_novas } : {}
    };
  }

  // docs/demo/src/receita.js
  function atrasar(x, d, g = 1) {
    const y = new Float32Array(x.length);
    for (let i = 0; i < x.length; i += 1) {
      const j = i - d;
      y[i] = j >= 0 && j < x.length ? g * x[j] : 0;
    }
    return y;
  }
  function passa_baixas(x, hz, taxa) {
    const a = 1 - Math.exp(-2 * Math.PI * hz / taxa), y = new Float32Array(x.length);
    for (let i = 1; i < x.length; i += 1) y[i] = y[i - 1] + a * (x[i] - y[i - 1]);
    return y;
  }
  function ruido(n, nivel, semente) {
    let s = semente;
    const y = new Float32Array(n);
    for (let i = 0; i < n; i += 1) {
      s = s * 16807 % 2147483647;
      y[i] = (s / 2147483647 * 2 - 1) * nivel;
    }
    return y;
  }
  var somar2 = (a, b) => a.map((v, i) => v + b[i]);
  var juntar = (...partes) => {
    const y = new Float32Array(partes.reduce((n, p) => n + p.length, 0));
    let pos = 0;
    for (const p of partes) {
      y.set(p, pos);
      pos += p.length;
    }
    return y;
  };
  function montar_cenas({ taxa, ab, al, db, dl }) {
    const faixa = (id, nome, audio, grupo) => ({
      id,
      nome,
      audio,
      ...grupo ? { grupo } : {},
      clips: [{ id: `${id}:0`, nome, inicio: 0, fim: audio.length / taxa }]
    });
    const base = { taxa, cue_s: 0, fps: 24 };
    const boom = juntar(ab, db);
    const lapela = juntar(al, dl);
    const n = boom.length;
    const lav2 = somar2(atrasar(boom, 61, 0.8), ruido(n, 4e-3, 7));
    const meio = ab.length;
    const lav3 = juntar(
      somar2(atrasar(ab, -43, 0.7), ruido(meio, 4e-3, 11)),
      somar2(atrasar(db, 88, 0.7), ruido(db.length, 4e-3, 13))
    );
    const tomada = {
      ...base,
      cue_rotulo: "01:16:08:00",
      faixas: [faixa("boom", "BOOM", boom), faixa("lav1", "LAV ANA", lapela), faixa("lav2", "LAV JOAO", lav2), faixa("lav3", "LAV RITA", lav3)]
    };
    const g1 = { id: "g-dx", nome: "DX" }, g2 = { id: "g-gtr", nome: "GTR" };
    const amp = db;
    const conjuntos = {
      ...base,
      cue_rotulo: "01:00:00:00",
      faixas: [
        faixa("dx-boom", "BOOM", ab, g1),
        faixa("dx-lav", "LAV ANA", al, g1),
        faixa("gt-57", "AMP 57", juntar(amp, new Float32Array(ab.length - amp.length)), g2),
        faixa("gt-121", "AMP 121", juntar(somar2(passa_baixas(atrasar(amp, 29, -0.9), 6e3, taxa), ruido(amp.length, 3e-3, 17)), new Float32Array(ab.length - amp.length)), g2),
        faixa("gt-room", "ROOM", juntar(somar2(passa_baixas(atrasar(amp, 412, 0.5), 3500, taxa), ruido(amp.length, 6e-3, 19)), new Float32Array(ab.length - amp.length)), g2)
      ]
    };
    return { tomada, conjuntos };
  }

  // docs/demo/src/palco.ts
  var parametros = new URLSearchParams(location.search);
  var idioma = parametros.get("lang") === "pt" ? "pt" : "en";
  document.documentElement.lang = idioma === "pt" ? "pt-BR" : "en";
  var nome_da_cena = parametros.get("cena") ?? "tomada";
  var quadro = document.getElementById("painel");
  var faixa_do_host = document.getElementById("host");
  var texto_do_host = document.getElementById("host-texto");
  var barra_do_host = document.getElementById("host-barra");
  function decodificar2(base64) {
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
    const pcm = new Int16Array(bytes.buffer);
    const saida = new Float32Array(pcm.length);
    for (let i = 0; i < pcm.length; i += 1) saida[i] = pcm[i] / 32768;
    return saida;
  }
  function ler_cena() {
    const cruas = window.PHASESLIP_FONTES;
    const cenas = montar_cenas({
      taxa: cruas.taxa,
      ab: decodificar2(cruas.ab),
      al: decodificar2(cruas.al),
      db: decodificar2(cruas.db),
      dl: decodificar2(cruas.dl)
    });
    return cenas[nome_da_cena] ?? cenas["tomada"];
  }
  var selecao = {
    retangulo: null,
    pegos: /* @__PURE__ */ new Set(),
    clips: []
  };
  var chave_do_clip = (c) => `${c.faixa}:${c.clip}`;
  function desenhar_a_sessao() {
    const tela = document.getElementById("sessao");
    const W = tela.clientWidth, H = tela.clientHeight, dpr = window.devicePixelRatio || 1;
    if (W === 0 || H === 0) return;
    tela.width = Math.round(W * dpr);
    tela.height = Math.round(H * dpr);
    const c = tela.getContext("2d");
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cena = ler_cena();
    const CALHA = 204, REGUA = 28, MARGEM = 26;
    const n = cena.faixas.length, hl = Math.min(110, (H - REGUA - MARGEM) / n);
    const duracao = Math.max(...cena.faixas.map((f) => f.audio.length)) / cena.taxa;
    const x0 = CALHA + 28, largura = W - x0 - 28;
    selecao.clips = [];
    c.fillStyle = "#171717";
    c.fillRect(0, 0, W, H);
    c.fillStyle = "#191919";
    c.fillRect(0, 0, W, REGUA);
    c.fillStyle = "#292929";
    c.fillRect(0, REGUA, CALHA, H - REGUA);
    c.font = "500 13px 'IBM Plex Sans', system-ui, sans-serif";
    c.textBaseline = "middle";
    cena.faixas.forEach((faixa, i) => {
      const y = REGUA + i * hl;
      c.fillStyle = "rgba(120,120,120,.35)";
      c.fillRect(0, y + hl - 1, W, 1);
      c.fillStyle = "#eeeeee";
      c.fillText(faixa.nome, 12, y + hl / 2);
      faixa.clips.forEach((clip, k) => {
        const cx = x0 + clip.inicio / duracao * largura, cw = (clip.fim - clip.inicio) / duracao * largura;
        const desenhado = { faixa: i, clip: k, x: cx, y: y + 8, w: cw, h: hl - 17 };
        selecao.clips.push(desenhado);
        const pego = selecao.pegos.has(chave_do_clip(desenhado));
        c.fillStyle = pego ? "#34455a" : "#2b2b2b";
        c.fillRect(cx, y + 8, cw, hl - 17);
        if (pego) {
          c.strokeStyle = "#e6f0fb";
          c.lineWidth = 1;
          c.strokeRect(cx + 0.5, y + 8.5, cw - 1, hl - 18);
        }
        c.fillStyle = pego ? "#e6f0fb" : "#bcbcbc";
        const i0 = Math.round(clip.inicio * cena.taxa), passo = (clip.fim - clip.inicio) * cena.taxa / cw;
        for (let x = 0; x < cw; x += 1) {
          let pico = 0;
          const de = Math.floor(i0 + x * passo), ate = Math.min(faixa.audio.length, Math.floor(de + passo));
          for (let k2 = de; k2 < ate; k2 += 4) {
            const v = Math.abs(faixa.audio[k2]);
            if (v > pico) pico = v;
          }
          const a = Math.max(0.5, pico * (hl - 25) / 2);
          c.fillRect(cx + x, y + hl / 2 - a, 1, a * 2);
        }
      });
    });
    c.fillStyle = "#787878";
    c.fillRect(CALHA, 0, 1, H);
    const r = selecao.retangulo;
    if (r !== null) {
      const rx = Math.min(r.x0, r.x1), ry = Math.min(r.y0, r.y1), rw = Math.abs(r.x1 - r.x0), rh = Math.abs(r.y1 - r.y0);
      c.fillStyle = "rgba(230,240,251,.10)";
      c.fillRect(rx, ry, rw, rh);
      c.strokeStyle = "#e6f0fb";
      c.lineWidth = 1;
      c.setLineDash([4, 3]);
      c.strokeRect(rx + 0.5, ry + 0.5, rw, rh);
      c.setLineDash([]);
    }
    if (r === null && estado.fase === "parado") avisar_a_landing();
  }
  function pegar_clips() {
    const r = selecao.retangulo;
    selecao.pegos = /* @__PURE__ */ new Set();
    if (r !== null) {
      const rx = Math.min(r.x0, r.x1), ry = Math.min(r.y0, r.y1), rx2 = Math.max(r.x0, r.x1), ry2 = Math.max(r.y0, r.y1);
      for (const clip of selecao.clips) {
        if (clip.x < rx2 && clip.x + clip.w > rx && clip.y < ry2 && clip.y + clip.h > ry) selecao.pegos.add(chave_do_clip(clip));
      }
    }
    atualizar_a_barra();
    desenhar_a_sessao();
  }
  function atualizar_a_barra() {
    const cena = ler_cena();
    const faixas = new Set([...selecao.pegos].map((k) => k.split(":")[0]));
    const pode = faixas.size >= 2;
    let tempo = 0;
    for (const k of selecao.pegos) {
      const [f, c] = k.split(":").map(Number);
      const clip = cena.faixas[f].clips[c];
      tempo = Math.max(tempo, clip.fim - clip.inicio);
    }
    document.getElementById("barra-texto").textContent = pode ? tj(idioma, "resumo", { n: faixas.size, tempo: duracao_hms(tempo) }) : tj(idioma, "comeco");
    const botao = document.getElementById("analisar");
    botao.disabled = !pode;
    botao.className = pode ? "b pri" : "b off";
    botao.textContent = tj(idioma, "analisar");
  }
  var estado = {
    fase: "parado",
    contexto: null,
    esperando: null,
    carga: 0,
    painel: null,
    aplicados: 0,
    rodando: false
  };
  function avisar_a_landing() {
    window.parent.postMessage({
      palco: "estado",
      cena: nome_da_cena,
      fase: estado.fase,
      painel: estado.painel,
      aplicados: estado.aplicados,
      selecionados: selecao.pegos.size,
      geom: selecao.clips
    }, "*");
  }
  function mudar_fase(fase) {
    estado.fase = fase;
    document.body.dataset["fase"] = fase;
    if (fase === "parado") requestAnimationFrame(desenhar_a_sessao);
    avisar_a_landing();
  }
  function mostrar_no_host(texto2, porcento) {
    faixa_do_host.hidden = false;
    texto_do_host.textContent = texto2;
    barra_do_host.style.width = porcento === void 0 ? "100%" : `${Math.max(0, Math.min(100, porcento))}%`;
    barra_do_host.classList.toggle("corre", porcento === void 0);
  }
  var pagina = {
    abrir_painel: (url) => {
      estado.carga += 1;
      estado.painel = null;
      quadro.src = `${url}&v=${estado.carga}`;
      mudar_fase("painel");
      return new Promise((resolver) => {
        estado.esperando = (acao) => {
          estado.esperando = null;
          if (acao === "aplicar") mudar_fase("aplicando");
          resolver(acao);
        };
      });
    },
    progresso: (texto2, porcento) => mostrar_no_host(texto2, porcento),
    fim_do_progresso: () => {
      faixa_do_host.hidden = true;
    },
    avisar: (texto2) => {
      mostrar_no_host(texto2, 100);
      setTimeout(() => {
        faixa_do_host.hidden = true;
      }, 4e3);
    },
    aplicado: (itens) => {
      estado.aplicados += itens.length;
    }
  };
  function ceder() {
    return new Promise((resolver) => {
      const canal = new MessageChannel();
      canal.port1.onmessage = () => resolver();
      canal.port2.postMessage(null);
    });
  }
  async function alinhar() {
    if (estado.rodando) return;
    estado.rodando = true;
    estado.aplicados = 0;
    mudar_fase("lendo");
    mostrar_no_host(th(idioma, "progresso.preparando"));
    const token = `demo${Date.now().toString(36)}`;
    try {
      const host = criar_host(ler_cena(), idioma, pagina, await motor_cpp_dos_apps());
      await rodar(host, () => {
        const feito = servidor_da_ponte(token, (painel) => painel);
        estado.contexto = feito.contexto;
        return Promise.resolve(feito.servidor);
      }, ceder);
    } finally {
      estado.rodando = false;
      estado.contexto = null;
      quadro.src = "about:blank";
      mudar_fase("parado");
    }
  }
  window.addEventListener("message", (ev) => {
    const dados = ev.data;
    if (ev.source === quadro.contentWindow) {
      if (dados?.["demo"] === "visto") {
        estado.painel = dados["painel"];
        avisar_a_landing();
        return;
      }
      void atender_mensagem(dados, {
        contexto: () => estado.contexto,
        esperando: () => estado.esperando !== null,
        carga: () => estado.carga,
        fechar: (acao) => estado.esperando?.(acao),
        responder: (resposta, transferir) => quadro.contentWindow?.postMessage(resposta, "*", transferir),
        abrir_url: () => void 0
      });
      return;
    }
    if (ev.source !== window.parent || dados === null) return;
    if (dados["palco"] === "alinhar") void alinhar();
    else if (dados["palco"] === "clicar") quadro.contentWindow?.postMessage({ demo: "clicar", id: dados["id"] }, "*");
    else if (dados["palco"] === "fechar") estado.esperando?.("fechar");
    else if (dados["palco"] === "arrastar") {
      const de = dados["de"], ate = dados["ate"];
      selecao.retangulo = { x0: de.x, y0: de.y, x1: ate.x, y1: ate.y };
      pegar_clips();
      avisar_a_landing();
    } else if (dados["palco"] === "soltar") {
      selecao.retangulo = null;
      desenhar_a_sessao();
      avisar_a_landing();
    } else if (dados["palco"] === "apertar") document.querySelector(String(dados["seletor"]))?.click();
    else if (dados["palco"] === "ver") avisar_a_landing();
  });
  window.addEventListener("resize", () => {
    if (estado.fase === "parado") desenhar_a_sessao();
  });
  void document.fonts?.ready.then(() => {
    if (estado.fase === "parado") desenhar_a_sessao();
  });
  document.getElementById("analisar").addEventListener("click", () => {
    if (selecao.pegos.size > 0) void alinhar();
  });
  atualizar_a_barra();
  mudar_fase("parado");
  if (parametros.get("auto") === "1") {
    requestAnimationFrame(() => {
      desenhar_a_sessao();
      for (const c of selecao.clips) selecao.pegos.add(chave_do_clip(c));
      void alinhar();
    });
  }
})();
