import we from "react";
var ee = { exports: {} }, N = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Pe;
function vr() {
  if (Pe)
    return N;
  Pe = 1;
  var u = we, p = Symbol.for("react.element"), R = Symbol.for("react.fragment"), d = Object.prototype.hasOwnProperty, m = u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, x = { key: !0, ref: !0, __self: !0, __source: !0 };
  function b(y, v, I) {
    var E, _ = {}, O = null, M = null;
    I !== void 0 && (O = "" + I), v.key !== void 0 && (O = "" + v.key), v.ref !== void 0 && (M = v.ref);
    for (E in v)
      d.call(v, E) && !x.hasOwnProperty(E) && (_[E] = v[E]);
    if (y && y.defaultProps)
      for (E in v = y.defaultProps, v)
        _[E] === void 0 && (_[E] = v[E]);
    return { $$typeof: p, type: y, key: O, ref: M, props: _, _owner: m.current };
  }
  return N.Fragment = R, N.jsx = b, N.jsxs = b, N;
}
var W = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Oe;
function gr() {
  return Oe || (Oe = 1, process.env.NODE_ENV !== "production" && function() {
    var u = we, p = Symbol.for("react.element"), R = Symbol.for("react.portal"), d = Symbol.for("react.fragment"), m = Symbol.for("react.strict_mode"), x = Symbol.for("react.profiler"), b = Symbol.for("react.provider"), y = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), I = Symbol.for("react.suspense"), E = Symbol.for("react.suspense_list"), _ = Symbol.for("react.memo"), O = Symbol.for("react.lazy"), M = Symbol.for("react.offscreen"), te = Symbol.iterator, Ie = "@@iterator";
    function ke(e) {
      if (e === null || typeof e != "object")
        return null;
      var r = te && e[te] || e[Ie];
      return typeof r == "function" ? r : null;
    }
    var k = u.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function g(e) {
      {
        for (var r = arguments.length, t = new Array(r > 1 ? r - 1 : 0), n = 1; n < r; n++)
          t[n - 1] = arguments[n];
        Ae("error", e, t);
      }
    }
    function Ae(e, r, t) {
      {
        var n = k.ReactDebugCurrentFrame, i = n.getStackAddendum();
        i !== "" && (r += "%s", t = t.concat([i]));
        var s = t.map(function(o) {
          return String(o);
        });
        s.unshift("Warning: " + r), Function.prototype.apply.call(console[e], console, s);
      }
    }
    var Fe = !1, je = !1, Le = !1, De = !1, Ne = !1, ne;
    ne = Symbol.for("react.module.reference");
    function We(e) {
      return !!(typeof e == "string" || typeof e == "function" || e === d || e === x || Ne || e === m || e === I || e === E || De || e === M || Fe || je || Le || typeof e == "object" && e !== null && (e.$$typeof === O || e.$$typeof === _ || e.$$typeof === b || e.$$typeof === y || e.$$typeof === v || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      e.$$typeof === ne || e.getModuleId !== void 0));
    }
    function Me(e, r, t) {
      var n = e.displayName;
      if (n)
        return n;
      var i = r.displayName || r.name || "";
      return i !== "" ? t + "(" + i + ")" : t;
    }
    function ae(e) {
      return e.displayName || "Context";
    }
    function C(e) {
      if (e == null)
        return null;
      if (typeof e.tag == "number" && g("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof e == "function")
        return e.displayName || e.name || null;
      if (typeof e == "string")
        return e;
      switch (e) {
        case d:
          return "Fragment";
        case R:
          return "Portal";
        case x:
          return "Profiler";
        case m:
          return "StrictMode";
        case I:
          return "Suspense";
        case E:
          return "SuspenseList";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case y:
            var r = e;
            return ae(r) + ".Consumer";
          case b:
            var t = e;
            return ae(t._context) + ".Provider";
          case v:
            return Me(e, e.render, "ForwardRef");
          case _:
            var n = e.displayName || null;
            return n !== null ? n : C(e.type) || "Memo";
          case O: {
            var i = e, s = i._payload, o = i._init;
            try {
              return C(o(s));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var w = Object.assign, j = 0, oe, ie, se, le, ue, ce, fe;
    function de() {
    }
    de.__reactDisabledLog = !0;
    function Ge() {
      {
        if (j === 0) {
          oe = console.log, ie = console.info, se = console.warn, le = console.error, ue = console.group, ce = console.groupCollapsed, fe = console.groupEnd;
          var e = {
            configurable: !0,
            enumerable: !0,
            value: de,
            writable: !0
          };
          Object.defineProperties(console, {
            info: e,
            log: e,
            warn: e,
            error: e,
            group: e,
            groupCollapsed: e,
            groupEnd: e
          });
        }
        j++;
      }
    }
    function ze() {
      {
        if (j--, j === 0) {
          var e = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: w({}, e, {
              value: oe
            }),
            info: w({}, e, {
              value: ie
            }),
            warn: w({}, e, {
              value: se
            }),
            error: w({}, e, {
              value: le
            }),
            group: w({}, e, {
              value: ue
            }),
            groupCollapsed: w({}, e, {
              value: ce
            }),
            groupEnd: w({}, e, {
              value: fe
            })
          });
        }
        j < 0 && g("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var U = k.ReactCurrentDispatcher, V;
    function G(e, r, t) {
      {
        if (V === void 0)
          try {
            throw Error();
          } catch (i) {
            var n = i.stack.trim().match(/\n( *(at )?)/);
            V = n && n[1] || "";
          }
        return `
` + V + e;
      }
    }
    var X = !1, z;
    {
      var Be = typeof WeakMap == "function" ? WeakMap : Map;
      z = new Be();
    }
    function pe(e, r) {
      if (!e || X)
        return "";
      {
        var t = z.get(e);
        if (t !== void 0)
          return t;
      }
      var n;
      X = !0;
      var i = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var s;
      s = U.current, U.current = null, Ge();
      try {
        if (r) {
          var o = function() {
            throw Error();
          };
          if (Object.defineProperty(o.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(o, []);
            } catch (S) {
              n = S;
            }
            Reflect.construct(e, [], o);
          } else {
            try {
              o.call();
            } catch (S) {
              n = S;
            }
            e.call(o.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (S) {
            n = S;
          }
          e();
        }
      } catch (S) {
        if (S && n && typeof S.stack == "string") {
          for (var a = S.stack.split(`
`), h = n.stack.split(`
`), c = a.length - 1, f = h.length - 1; c >= 1 && f >= 0 && a[c] !== h[f]; )
            f--;
          for (; c >= 1 && f >= 0; c--, f--)
            if (a[c] !== h[f]) {
              if (c !== 1 || f !== 1)
                do
                  if (c--, f--, f < 0 || a[c] !== h[f]) {
                    var $ = `
` + a[c].replace(" at new ", " at ");
                    return e.displayName && $.includes("<anonymous>") && ($ = $.replace("<anonymous>", e.displayName)), typeof e == "function" && z.set(e, $), $;
                  }
                while (c >= 1 && f >= 0);
              break;
            }
        }
      } finally {
        X = !1, U.current = s, ze(), Error.prepareStackTrace = i;
      }
      var F = e ? e.displayName || e.name : "", T = F ? G(F) : "";
      return typeof e == "function" && z.set(e, T), T;
    }
    function Ye(e, r, t) {
      return pe(e, !1);
    }
    function Ue(e) {
      var r = e.prototype;
      return !!(r && r.isReactComponent);
    }
    function B(e, r, t) {
      if (e == null)
        return "";
      if (typeof e == "function")
        return pe(e, Ue(e));
      if (typeof e == "string")
        return G(e);
      switch (e) {
        case I:
          return G("Suspense");
        case E:
          return G("SuspenseList");
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case v:
            return Ye(e.render);
          case _:
            return B(e.type, r, t);
          case O: {
            var n = e, i = n._payload, s = n._init;
            try {
              return B(s(i), r, t);
            } catch {
            }
          }
        }
      return "";
    }
    var L = Object.prototype.hasOwnProperty, ve = {}, ge = k.ReactDebugCurrentFrame;
    function Y(e) {
      if (e) {
        var r = e._owner, t = B(e.type, e._source, r ? r.type : null);
        ge.setExtraStackFrame(t);
      } else
        ge.setExtraStackFrame(null);
    }
    function Ve(e, r, t, n, i) {
      {
        var s = Function.call.bind(L);
        for (var o in e)
          if (s(e, o)) {
            var a = void 0;
            try {
              if (typeof e[o] != "function") {
                var h = Error((n || "React class") + ": " + t + " type `" + o + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof e[o] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw h.name = "Invariant Violation", h;
              }
              a = e[o](r, o, n, t, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (c) {
              a = c;
            }
            a && !(a instanceof Error) && (Y(i), g("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", n || "React class", t, o, typeof a), Y(null)), a instanceof Error && !(a.message in ve) && (ve[a.message] = !0, Y(i), g("Failed %s type: %s", t, a.message), Y(null));
          }
      }
    }
    var Xe = Array.isArray;
    function J(e) {
      return Xe(e);
    }
    function Je(e) {
      {
        var r = typeof Symbol == "function" && Symbol.toStringTag, t = r && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return t;
      }
    }
    function qe(e) {
      try {
        return be(e), !1;
      } catch {
        return !0;
      }
    }
    function be(e) {
      return "" + e;
    }
    function ye(e) {
      if (qe(e))
        return g("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", Je(e)), be(e);
    }
    var D = k.ReactCurrentOwner, Ke = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, he, Re, q;
    q = {};
    function He(e) {
      if (L.call(e, "ref")) {
        var r = Object.getOwnPropertyDescriptor(e, "ref").get;
        if (r && r.isReactWarning)
          return !1;
      }
      return e.ref !== void 0;
    }
    function Ze(e) {
      if (L.call(e, "key")) {
        var r = Object.getOwnPropertyDescriptor(e, "key").get;
        if (r && r.isReactWarning)
          return !1;
      }
      return e.key !== void 0;
    }
    function Qe(e, r) {
      if (typeof e.ref == "string" && D.current && r && D.current.stateNode !== r) {
        var t = C(D.current.type);
        q[t] || (g('Component "%s" contains the string ref "%s". Support for string refs will be removed in a future major release. This case cannot be automatically converted to an arrow function. We ask you to manually fix this case by using useRef() or createRef() instead. Learn more about using refs safely here: https://reactjs.org/link/strict-mode-string-ref', C(D.current.type), e.ref), q[t] = !0);
      }
    }
    function er(e, r) {
      {
        var t = function() {
          he || (he = !0, g("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", r));
        };
        t.isReactWarning = !0, Object.defineProperty(e, "key", {
          get: t,
          configurable: !0
        });
      }
    }
    function rr(e, r) {
      {
        var t = function() {
          Re || (Re = !0, g("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", r));
        };
        t.isReactWarning = !0, Object.defineProperty(e, "ref", {
          get: t,
          configurable: !0
        });
      }
    }
    var tr = function(e, r, t, n, i, s, o) {
      var a = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: p,
        // Built-in properties that belong on the element
        type: e,
        key: r,
        ref: t,
        props: o,
        // Record the component responsible for creating this element.
        _owner: s
      };
      return a._store = {}, Object.defineProperty(a._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(a, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: n
      }), Object.defineProperty(a, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: i
      }), Object.freeze && (Object.freeze(a.props), Object.freeze(a)), a;
    };
    function nr(e, r, t, n, i) {
      {
        var s, o = {}, a = null, h = null;
        t !== void 0 && (ye(t), a = "" + t), Ze(r) && (ye(r.key), a = "" + r.key), He(r) && (h = r.ref, Qe(r, i));
        for (s in r)
          L.call(r, s) && !Ke.hasOwnProperty(s) && (o[s] = r[s]);
        if (e && e.defaultProps) {
          var c = e.defaultProps;
          for (s in c)
            o[s] === void 0 && (o[s] = c[s]);
        }
        if (a || h) {
          var f = typeof e == "function" ? e.displayName || e.name || "Unknown" : e;
          a && er(o, f), h && rr(o, f);
        }
        return tr(e, a, h, i, n, D.current, o);
      }
    }
    var K = k.ReactCurrentOwner, me = k.ReactDebugCurrentFrame;
    function A(e) {
      if (e) {
        var r = e._owner, t = B(e.type, e._source, r ? r.type : null);
        me.setExtraStackFrame(t);
      } else
        me.setExtraStackFrame(null);
    }
    var H;
    H = !1;
    function Z(e) {
      return typeof e == "object" && e !== null && e.$$typeof === p;
    }
    function Se() {
      {
        if (K.current) {
          var e = C(K.current.type);
          if (e)
            return `

Check the render method of \`` + e + "`.";
        }
        return "";
      }
    }
    function ar(e) {
      {
        if (e !== void 0) {
          var r = e.fileName.replace(/^.*[\\\/]/, ""), t = e.lineNumber;
          return `

Check your code at ` + r + ":" + t + ".";
        }
        return "";
      }
    }
    var Ee = {};
    function or(e) {
      {
        var r = Se();
        if (!r) {
          var t = typeof e == "string" ? e : e.displayName || e.name;
          t && (r = `

Check the top-level render call using <` + t + ">.");
        }
        return r;
      }
    }
    function xe(e, r) {
      {
        if (!e._store || e._store.validated || e.key != null)
          return;
        e._store.validated = !0;
        var t = or(r);
        if (Ee[t])
          return;
        Ee[t] = !0;
        var n = "";
        e && e._owner && e._owner !== K.current && (n = " It was passed a child from " + C(e._owner.type) + "."), A(e), g('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', t, n), A(null);
      }
    }
    function $e(e, r) {
      {
        if (typeof e != "object")
          return;
        if (J(e))
          for (var t = 0; t < e.length; t++) {
            var n = e[t];
            Z(n) && xe(n, r);
          }
        else if (Z(e))
          e._store && (e._store.validated = !0);
        else if (e) {
          var i = ke(e);
          if (typeof i == "function" && i !== e.entries)
            for (var s = i.call(e), o; !(o = s.next()).done; )
              Z(o.value) && xe(o.value, r);
        }
      }
    }
    function ir(e) {
      {
        var r = e.type;
        if (r == null || typeof r == "string")
          return;
        var t;
        if (typeof r == "function")
          t = r.propTypes;
        else if (typeof r == "object" && (r.$$typeof === v || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        r.$$typeof === _))
          t = r.propTypes;
        else
          return;
        if (t) {
          var n = C(r);
          Ve(t, e.props, "prop", n, e);
        } else if (r.PropTypes !== void 0 && !H) {
          H = !0;
          var i = C(r);
          g("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", i || "Unknown");
        }
        typeof r.getDefaultProps == "function" && !r.getDefaultProps.isReactClassApproved && g("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function sr(e) {
      {
        for (var r = Object.keys(e.props), t = 0; t < r.length; t++) {
          var n = r[t];
          if (n !== "children" && n !== "key") {
            A(e), g("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", n), A(null);
            break;
          }
        }
        e.ref !== null && (A(e), g("Invalid attribute `ref` supplied to `React.Fragment`."), A(null));
      }
    }
    var Ce = {};
    function _e(e, r, t, n, i, s) {
      {
        var o = We(e);
        if (!o) {
          var a = "";
          (e === void 0 || typeof e == "object" && e !== null && Object.keys(e).length === 0) && (a += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var h = ar(i);
          h ? a += h : a += Se();
          var c;
          e === null ? c = "null" : J(e) ? c = "array" : e !== void 0 && e.$$typeof === p ? (c = "<" + (C(e.type) || "Unknown") + " />", a = " Did you accidentally export a JSX literal instead of a component?") : c = typeof e, g("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", c, a);
        }
        var f = nr(e, r, t, i, s);
        if (f == null)
          return f;
        if (o) {
          var $ = r.children;
          if ($ !== void 0)
            if (n)
              if (J($)) {
                for (var F = 0; F < $.length; F++)
                  $e($[F], e);
                Object.freeze && Object.freeze($);
              } else
                g("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              $e($, e);
        }
        if (L.call(r, "key")) {
          var T = C(e), S = Object.keys(r).filter(function(pr) {
            return pr !== "key";
          }), Q = S.length > 0 ? "{key: someKey, " + S.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!Ce[T + Q]) {
            var dr = S.length > 0 ? "{" + S.join(": ..., ") + ": ...}" : "{}";
            g(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, Q, T, dr, T), Ce[T + Q] = !0;
          }
        }
        return e === d ? sr(f) : ir(f), f;
      }
    }
    function lr(e, r, t) {
      return _e(e, r, t, !0);
    }
    function ur(e, r, t) {
      return _e(e, r, t, !1);
    }
    var cr = ur, fr = lr;
    W.Fragment = d, W.jsx = cr, W.jsxs = fr;
  }()), W;
}
process.env.NODE_ENV === "production" ? ee.exports = vr() : ee.exports = gr();
var P = ee.exports;
const br = [
  {
    间距: {
      modes: {
        "Mode 1": {
          0: {
            $scopes: [
              "GAP"
            ],
            $type: "float",
            $value: 0
          },
          2: {
            $scopes: [
              "GAP"
            ],
            $description: "慎用",
            $type: "float",
            $value: 2
          },
          4: {
            $scopes: [
              "GAP"
            ],
            $description: "标签间距",
            $type: "float",
            $value: 4
          },
          6: {
            $scopes: [
              "GAP"
            ],
            $description: "标题与正文间距、标签icon边距",
            $type: "float",
            $value: 6
          },
          8: {
            $scopes: [
              "GAP"
            ],
            $description: "卡片内间距",
            $type: "float",
            $value: 8
          },
          12: {
            $scopes: [
              "GAP"
            ],
            $description: "卡片间距、按钮边距",
            $type: "float",
            $value: 12
          },
          16: {
            $scopes: [
              "GAP"
            ],
            $description: "卡片内边距",
            $type: "float",
            $value: 16
          },
          20: {
            $scopes: [
              "GAP",
              "OPACITY"
            ],
            $description: "页边距、模块上下间距",
            $type: "float",
            $value: 20
          },
          24: {
            $scopes: [
              "GAP"
            ],
            $description: "最大上下间距",
            $type: "float",
            $value: 24
          },
          28: {
            $scopes: [
              "GAP"
            ],
            $description: "最大上下间距",
            $type: "float",
            $value: 28
          },
          32: {
            $scopes: [
              "GAP"
            ],
            $description: "最大上下间距",
            $type: "float",
            $value: 32
          }
        }
      }
    }
  },
  {
    圆角: {
      modes: {
        "Mode 1": {
          2: {
            $scopes: [
              "CORNER_RADIUS"
            ],
            $description: "icon",
            $type: "float",
            $value: 2
          },
          4: {
            $scopes: [
              "CORNER_RADIUS"
            ],
            $description: "图标",
            $type: "float",
            $value: 4
          },
          8: {
            $scopes: [
              "CORNER_RADIUS"
            ],
            $description: "非卡片元素",
            $type: "float",
            $value: 8
          },
          12: {
            $scopes: [
              "ALL_SCOPES"
            ],
            $type: "float",
            $value: 12
          },
          16: {
            $scopes: [
              "CORNER_RADIUS"
            ],
            $description: "二级卡片 文本框",
            $type: "float",
            $value: 16
          },
          24: {
            $scopes: [
              "CORNER_RADIUS"
            ],
            $description: "一级卡片、图片",
            $type: "float",
            $value: 24
          },
          32: {
            $scopes: [
              "CORNER_RADIUS"
            ],
            $description: "半屏弹窗",
            $type: "float",
            $value: 32
          }
        }
      }
    }
  },
  {
    "Variable collection": {
      modes: {
        "Mode 1": {
          高亮色: {
            $scopes: [
              "ALL_SCOPES"
            ],
            $hiddenFromPublishing: !0,
            $type: "color",
            $value: "#fffbf2"
          },
          高亮色1: {
            $scopes: [
              "ALL_SCOPES"
            ],
            $hiddenFromPublishing: !0,
            $type: "color",
            $value: "#b0803e"
          }
        }
      }
    }
  }
], yr = "rgb(0 0 0 / 0.10000000149011612)", hr = {
  stroke: yr,
  "blue-10": "rgb(96 121 245 / 0.10000000149011612)",
  "white-white": "rgb(255 255 255)",
  "white-w-90": "rgb(255 255 255 / 0.8999999761581421)",
  "white-w-80": "rgb(255 255 255 / 0.800000011920929)",
  "white-w-60": "rgb(255 255 255 / 0.6000000238418579)",
  "white-w-40": "rgb(255 255 255 / 0.4000000059604645)",
  "white-white-30": "rgb(255 255 255 / 0.30000001192092896)",
  "white-w-20": "rgb(255 255 255 / 0.20000000298023224)",
  "white-w-10": "rgb(255 255 255 / 0.10000000149011612)",
  "chong-dian-se-warming": "rgb(227 191 72)",
  "chong-dian-se-sussess": "rgb(38 195 90)",
  "chong-dian-se-error": "rgb(241 90 90)",
  "chong-dian-se-blue-100": "rgb(96 121 245)",
  "text-t1": "rgb(0 0 0)",
  "text-t2": "rgb(91 91 91)",
  "text-t3": "rgb(153 153 153)",
  "text-t4": "rgb(204 204 204)",
  "bg-bg-chun-se-jian-bian": "rgb(96 121 245 / 0.20000000298023224)",
  "black-b-60": "rgb(0 0 0 / 0.6000000238418579)",
  "black-b-50": "rgb(0 0 0 / 0.5)",
  "black-b-30": "rgb(0 0 0 / 0.30000001192092896)",
  "black-b-20": "rgb(0 0 0 / 0.20000000298023224)",
  "black-b-10": "rgb(0 0 0 / 0.10000000149011612)",
  "black-b-05": "rgb(0 0 0 / 0.05000000074505806)"
}, Rr = "dctest", mr = [
  {
    name: "Body/17M",
    fontFamily: "PingFang SC",
    fontWeight: "Medium",
    fontSize: 17,
    letterSpacing: {
      unit: "PIXELS",
      value: 0
    },
    textCase: "ORIGINAL"
  },
  {
    name: "Body/17R",
    fontFamily: "PingFang SC",
    fontWeight: "Regular",
    fontSize: 17,
    letterSpacing: {
      unit: "PIXELS",
      value: 0
    },
    textCase: "ORIGINAL"
  },
  {
    name: "Body/15M",
    fontFamily: "PingFang SC",
    fontWeight: "Medium",
    fontSize: 15,
    letterSpacing: {
      unit: "PERCENT",
      value: 0
    },
    textCase: "ORIGINAL"
  },
  {
    name: "Body/15R",
    fontFamily: "PingFang SC",
    fontWeight: "Regular",
    fontSize: 15,
    letterSpacing: {
      unit: "PERCENT",
      value: 0
    },
    textCase: "ORIGINAL"
  },
  {
    name: "Body/14M",
    fontFamily: "PingFang SC",
    fontWeight: "Medium",
    fontSize: 14,
    letterSpacing: {
      unit: "PIXELS",
      value: 0
    },
    textCase: "ORIGINAL"
  },
  {
    name: "Body/14R",
    fontFamily: "PingFang SC",
    fontWeight: "Regular",
    fontSize: 14,
    letterSpacing: {
      unit: "PIXELS",
      value: 0
    },
    textCase: "ORIGINAL"
  },
  {
    name: "Body/12M",
    fontFamily: "PingFang SC",
    fontWeight: "Medium",
    fontSize: 12,
    letterSpacing: {
      unit: "PIXELS",
      value: 0
    },
    textCase: "ORIGINAL"
  },
  {
    name: "Body/12R",
    fontFamily: "PingFang SC",
    fontWeight: "Regular",
    fontSize: 12,
    letterSpacing: {
      unit: "PIXELS",
      value: 0
    },
    textCase: "ORIGINAL"
  },
  {
    name: "Body/11R",
    fontFamily: "PingFang SC",
    fontWeight: "Regular",
    fontSize: 11,
    letterSpacing: {
      unit: "PIXELS",
      value: 0
    },
    textCase: "ORIGINAL"
  },
  {
    name: "Body/长文本/15M",
    fontFamily: "PingFang SC",
    fontWeight: "Medium",
    fontSize: 15,
    letterSpacing: {
      unit: "PERCENT",
      value: 0
    },
    textCase: "ORIGINAL"
  },
  {
    name: "Body/长文本/15R",
    fontFamily: "PingFang SC",
    fontWeight: "Regular",
    fontSize: 15,
    letterSpacing: {
      unit: "PERCENT",
      value: 0
    },
    textCase: "ORIGINAL"
  },
  {
    name: "Body/长文本/14M",
    fontFamily: "PingFang SC",
    fontWeight: "Medium",
    fontSize: 14,
    letterSpacing: {
      unit: "PIXELS",
      value: 0
    },
    textCase: "ORIGINAL"
  },
  {
    name: "Body/长文本/14R",
    fontFamily: "PingFang SC",
    fontWeight: "Regular",
    fontSize: 14,
    letterSpacing: {
      unit: "PIXELS",
      value: 0
    },
    textCase: "ORIGINAL"
  },
  {
    name: "Body/长文本/12R",
    fontFamily: "PingFang SC",
    fontWeight: "Regular",
    fontSize: 12,
    letterSpacing: {
      unit: "PIXELS",
      value: 0
    },
    textCase: "ORIGINAL"
  },
  {
    name: "Title/22M",
    fontFamily: "PingFang SC",
    fontWeight: "Medium",
    fontSize: 22,
    letterSpacing: {
      unit: "PIXELS",
      value: 0
    },
    textCase: "ORIGINAL"
  },
  {
    name: "Title/22M",
    fontFamily: "PingFang SC",
    fontWeight: "Medium",
    fontSize: 22,
    letterSpacing: {
      unit: "PIXELS",
      value: 0
    },
    textCase: "ORIGINAL"
  }
], Sr = {
  fileName: Rr,
  textStyles: mr
}, re = {};
br.forEach((u) => {
  const p = Object.keys(u)[0], R = u[p].modes["Mode 1"];
  re[p] = {}, Object.keys(R).forEach((d) => {
    re[p][d] = R[d].$value;
  });
});
const Er = hr, Te = {};
Sr.textStyles.forEach((u) => {
  Te[u.name] = {
    fontFamily: u.fontFamily,
    fontWeight: u.fontWeight,
    fontSize: `${u.fontSize}px`,
    letterSpacing: u.letterSpacing.value + (u.letterSpacing.unit === "PERCENT" ? "%" : "px"),
    textTransform: u.textCase === "UPPER" ? "uppercase" : "none"
  };
});
const l = {
  variables: re,
  colors: Er,
  textStyles: Te
}, $r = ({
  children: u,
  variant: p = "primary",
  size: R = "md",
  onClick: d
}) => {
  const m = l.variables.间距, x = l.variables.圆角, b = {
    sm: "12px",
    md: "15px",
    lg: "17px"
  }, y = {
    border: "none",
    borderRadius: `${x[8]}px`,
    cursor: "pointer",
    fontSize: b[R],
    padding: `${m[8]}px ${m[16]}px`,
    transition: "background-color 0.2s"
  }, v = {
    primary: {
      backgroundColor: l.colors["chong-dian-se-blue-100"],
      color: l.colors["white-white"]
    },
    secondary: {
      backgroundColor: l.colors["white-white"],
      color: l.colors["text-t1"],
      border: `1px solid ${l.colors["black-b-20"]}`
    }
  };
  return /* @__PURE__ */ P.jsx(
    "button",
    {
      style: { ...y, ...v[p] },
      onClick: d,
      children: u
    }
  );
}, Cr = ({
  placeholder: u,
  value: p,
  onChange: R,
  size: d = "md"
}) => {
  const m = l.variables.间距, x = l.variables.圆角, b = {
    sm: "12px",
    md: "15px",
    lg: "17px"
  }, y = {
    border: `1px solid ${l.colors["black-b-20"]}`,
    borderRadius: `${x[8]}px`,
    fontSize: b[d],
    padding: `${m[8]}px ${m[12]}px`,
    width: "100%",
    boxSizing: "border-box",
    backgroundColor: l.colors["white-white"],
    color: l.colors["text-t1"]
  };
  return /* @__PURE__ */ P.jsx(
    "input",
    {
      type: "text",
      placeholder: u,
      value: p,
      onChange: R,
      style: y
    }
  );
}, _r = ({
  title: u,
  leftAction: p,
  rightAction: R
}) => {
  const d = l.variables.间距, m = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: `${d[16]}px ${d[20]}px`,
    backgroundColor: l.colors["white-white"],
    borderBottom: `1px solid ${l.colors["black-b-10"]}`
  }, x = {
    ...l.textStyles["Title/22M"],
    margin: 0,
    color: l.colors["text-t1"]
  };
  return /* @__PURE__ */ P.jsxs("nav", { style: m, children: [
    /* @__PURE__ */ P.jsx("div", { children: p }),
    /* @__PURE__ */ P.jsx("h1", { style: x, children: u }),
    /* @__PURE__ */ P.jsx("div", { children: R })
  ] });
}, Pr = ({ tabs: u, activeTab: p, onTabChange: R }) => {
  const d = l.variables.间距, m = {
    display: "flex",
    backgroundColor: l.colors["white-white"],
    borderTop: `1px solid ${l.colors["black-b-10"]}`
  }, x = (b) => ({
    flex: 1,
    padding: `${d[12]}px ${d[8]}px`,
    textAlign: "center",
    cursor: "pointer",
    backgroundColor: b ? l.colors["bg-bg-chun-se-jian-bian"] : "transparent",
    ...l.textStyles["Body/14R"],
    color: b ? l.colors["chong-dian-se-blue-100"] : l.colors["text-t3"]
  });
  return /* @__PURE__ */ P.jsx("div", { style: m, children: u.map((b, y) => /* @__PURE__ */ P.jsxs(
    "div",
    {
      style: x(p === y),
      onClick: () => R(y),
      children: [
        b.icon,
        /* @__PURE__ */ P.jsx("div", { children: b.label })
      ]
    },
    y
  )) });
};
export {
  $r as Button,
  Cr as Input,
  _r as NavigationBar,
  Pr as TabBar,
  l as tokens
};
