var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// node_modules/tslib/tslib.es6.mjs
var tslib_es6_exports = {};
__export(tslib_es6_exports, {
  __addDisposableResource: () => __addDisposableResource,
  __assign: () => __assign,
  __asyncDelegator: () => __asyncDelegator,
  __asyncGenerator: () => __asyncGenerator,
  __asyncValues: () => __asyncValues,
  __await: () => __await,
  __awaiter: () => __awaiter,
  __classPrivateFieldGet: () => __classPrivateFieldGet,
  __classPrivateFieldIn: () => __classPrivateFieldIn,
  __classPrivateFieldSet: () => __classPrivateFieldSet,
  __createBinding: () => __createBinding,
  __decorate: () => __decorate,
  __disposeResources: () => __disposeResources,
  __esDecorate: () => __esDecorate,
  __exportStar: () => __exportStar,
  __extends: () => __extends,
  __generator: () => __generator,
  __importDefault: () => __importDefault,
  __importStar: () => __importStar,
  __makeTemplateObject: () => __makeTemplateObject,
  __metadata: () => __metadata,
  __param: () => __param,
  __propKey: () => __propKey,
  __read: () => __read,
  __rest: () => __rest,
  __rewriteRelativeImportExtension: () => __rewriteRelativeImportExtension,
  __runInitializers: () => __runInitializers,
  __setFunctionName: () => __setFunctionName,
  __spread: () => __spread,
  __spreadArray: () => __spreadArray,
  __spreadArrays: () => __spreadArrays,
  __values: () => __values,
  default: () => tslib_es6_default
});
function __extends(d, b) {
  if (typeof b !== "function" && b !== null)
    throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
  extendStatics(d, b);
  function __() {
    this.constructor = d;
  }
  d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}
function __rest(s, e) {
  var t = {};
  for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
    t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function")
    for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
      if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
        t[p[i]] = s[p[i]];
    }
  return t;
}
function __decorate(decorators, target, key, desc) {
  var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
  if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
  else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
  return c > 3 && r && Object.defineProperty(target, key, r), r;
}
function __param(paramIndex, decorator) {
  return function(target, key) {
    decorator(target, key, paramIndex);
  };
}
function __esDecorate(ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
  function accept(f) {
    if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected");
    return f;
  }
  var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
  var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
  var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
  var _, done = false;
  for (var i = decorators.length - 1; i >= 0; i--) {
    var context = {};
    for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
    for (var p in contextIn.access) context.access[p] = contextIn.access[p];
    context.addInitializer = function(f) {
      if (done) throw new TypeError("Cannot add initializers after decoration has completed");
      extraInitializers.push(accept(f || null));
    };
    var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
    if (kind === "accessor") {
      if (result === void 0) continue;
      if (result === null || typeof result !== "object") throw new TypeError("Object expected");
      if (_ = accept(result.get)) descriptor.get = _;
      if (_ = accept(result.set)) descriptor.set = _;
      if (_ = accept(result.init)) initializers.unshift(_);
    } else if (_ = accept(result)) {
      if (kind === "field") initializers.unshift(_);
      else descriptor[key] = _;
    }
  }
  if (target) Object.defineProperty(target, contextIn.name, descriptor);
  done = true;
}
function __runInitializers(thisArg, initializers, value) {
  var useValue = arguments.length > 2;
  for (var i = 0; i < initializers.length; i++) {
    value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
  }
  return useValue ? value : void 0;
}
function __propKey(x) {
  return typeof x === "symbol" ? x : "".concat(x);
}
function __setFunctionName(f, name, prefix) {
  if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
  return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
}
function __metadata(metadataKey, metadataValue) {
  if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(metadataKey, metadataValue);
}
function __awaiter(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
}
function __generator(thisArg, body) {
  var _ = { label: 0, sent: function() {
    if (t[0] & 1) throw t[1];
    return t[1];
  }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
  return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() {
    return this;
  }), g;
  function verb(n) {
    return function(v) {
      return step([n, v]);
    };
  }
  function step(op) {
    if (f) throw new TypeError("Generator is already executing.");
    while (g && (g = 0, op[0] && (_ = 0)), _) try {
      if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
      if (y = 0, t) op = [op[0] & 2, t.value];
      switch (op[0]) {
        case 0:
        case 1:
          t = op;
          break;
        case 4:
          _.label++;
          return { value: op[1], done: false };
        case 5:
          _.label++;
          y = op[1];
          op = [0];
          continue;
        case 7:
          op = _.ops.pop();
          _.trys.pop();
          continue;
        default:
          if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) {
            _ = 0;
            continue;
          }
          if (op[0] === 3 && (!t || op[1] > t[0] && op[1] < t[3])) {
            _.label = op[1];
            break;
          }
          if (op[0] === 6 && _.label < t[1]) {
            _.label = t[1];
            t = op;
            break;
          }
          if (t && _.label < t[2]) {
            _.label = t[2];
            _.ops.push(op);
            break;
          }
          if (t[2]) _.ops.pop();
          _.trys.pop();
          continue;
      }
      op = body.call(thisArg, _);
    } catch (e) {
      op = [6, e];
      y = 0;
    } finally {
      f = t = 0;
    }
    if (op[0] & 5) throw op[1];
    return { value: op[0] ? op[1] : void 0, done: true };
  }
}
function __exportStar(m, o) {
  for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(o, p)) __createBinding(o, m, p);
}
function __values(o) {
  var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
  if (m) return m.call(o);
  if (o && typeof o.length === "number") return {
    next: function() {
      if (o && i >= o.length) o = void 0;
      return { value: o && o[i++], done: !o };
    }
  };
  throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function __read(o, n) {
  var m = typeof Symbol === "function" && o[Symbol.iterator];
  if (!m) return o;
  var i = m.call(o), r, ar = [], e;
  try {
    while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
  } catch (error) {
    e = { error };
  } finally {
    try {
      if (r && !r.done && (m = i["return"])) m.call(i);
    } finally {
      if (e) throw e.error;
    }
  }
  return ar;
}
function __spread() {
  for (var ar = [], i = 0; i < arguments.length; i++)
    ar = ar.concat(__read(arguments[i]));
  return ar;
}
function __spreadArrays() {
  for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
  for (var r = Array(s), k = 0, i = 0; i < il; i++)
    for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
      r[k] = a[j];
  return r;
}
function __spreadArray(to, from, pack) {
  if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
    if (ar || !(i in from)) {
      if (!ar) ar = Array.prototype.slice.call(from, 0, i);
      ar[i] = from[i];
    }
  }
  return to.concat(ar || Array.prototype.slice.call(from));
}
function __await(v) {
  return this instanceof __await ? (this.v = v, this) : new __await(v);
}
function __asyncGenerator(thisArg, _arguments, generator) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var g = generator.apply(thisArg, _arguments || []), i, q = [];
  return i = Object.create((typeof AsyncIterator === "function" ? AsyncIterator : Object).prototype), verb("next"), verb("throw"), verb("return", awaitReturn), i[Symbol.asyncIterator] = function() {
    return this;
  }, i;
  function awaitReturn(f) {
    return function(v) {
      return Promise.resolve(v).then(f, reject);
    };
  }
  function verb(n, f) {
    if (g[n]) {
      i[n] = function(v) {
        return new Promise(function(a, b) {
          q.push([n, v, a, b]) > 1 || resume(n, v);
        });
      };
      if (f) i[n] = f(i[n]);
    }
  }
  function resume(n, v) {
    try {
      step(g[n](v));
    } catch (e) {
      settle(q[0][3], e);
    }
  }
  function step(r) {
    r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r);
  }
  function fulfill(value) {
    resume("next", value);
  }
  function reject(value) {
    resume("throw", value);
  }
  function settle(f, v) {
    if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]);
  }
}
function __asyncDelegator(o) {
  var i, p;
  return i = {}, verb("next"), verb("throw", function(e) {
    throw e;
  }), verb("return"), i[Symbol.iterator] = function() {
    return this;
  }, i;
  function verb(n, f) {
    i[n] = o[n] ? function(v) {
      return (p = !p) ? { value: __await(o[n](v)), done: false } : f ? f(v) : v;
    } : f;
  }
}
function __asyncValues(o) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var m = o[Symbol.asyncIterator], i;
  return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function() {
    return this;
  }, i);
  function verb(n) {
    i[n] = o[n] && function(v) {
      return new Promise(function(resolve, reject) {
        v = o[n](v), settle(resolve, reject, v.done, v.value);
      });
    };
  }
  function settle(resolve, reject, d, v) {
    Promise.resolve(v).then(function(v2) {
      resolve({ value: v2, done: d });
    }, reject);
  }
}
function __makeTemplateObject(cooked, raw) {
  if (Object.defineProperty) {
    Object.defineProperty(cooked, "raw", { value: raw });
  } else {
    cooked.raw = raw;
  }
  return cooked;
}
function __importStar(mod) {
  if (mod && mod.__esModule) return mod;
  var result = {};
  if (mod != null) {
    for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
  }
  __setModuleDefault(result, mod);
  return result;
}
function __importDefault(mod) {
  return mod && mod.__esModule ? mod : { default: mod };
}
function __classPrivateFieldGet(receiver, state, kind, f) {
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a getter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
  return kind === "m" ? f : kind === "a" ? f.call(receiver) : f ? f.value : state.get(receiver);
}
function __classPrivateFieldSet(receiver, state, value, kind, f) {
  if (kind === "m") throw new TypeError("Private method is not writable");
  if (kind === "a" && !f) throw new TypeError("Private accessor was defined without a setter");
  if (typeof state === "function" ? receiver !== state || !f : !state.has(receiver)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
  return kind === "a" ? f.call(receiver, value) : f ? f.value = value : state.set(receiver, value), value;
}
function __classPrivateFieldIn(state, receiver) {
  if (receiver === null || typeof receiver !== "object" && typeof receiver !== "function") throw new TypeError("Cannot use 'in' operator on non-object");
  return typeof state === "function" ? receiver === state : state.has(receiver);
}
function __addDisposableResource(env, value, async) {
  if (value !== null && value !== void 0) {
    if (typeof value !== "object" && typeof value !== "function") throw new TypeError("Object expected.");
    var dispose, inner;
    if (async) {
      if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
      dispose = value[Symbol.asyncDispose];
    }
    if (dispose === void 0) {
      if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
      dispose = value[Symbol.dispose];
      if (async) inner = dispose;
    }
    if (typeof dispose !== "function") throw new TypeError("Object not disposable.");
    if (inner) dispose = function() {
      try {
        inner.call(this);
      } catch (e) {
        return Promise.reject(e);
      }
    };
    env.stack.push({ value, dispose, async });
  } else if (async) {
    env.stack.push({ async: true });
  }
  return value;
}
function __disposeResources(env) {
  function fail(e) {
    env.error = env.hasError ? new _SuppressedError(e, env.error, "An error was suppressed during disposal.") : e;
    env.hasError = true;
  }
  var r, s = 0;
  function next() {
    while (r = env.stack.pop()) {
      try {
        if (!r.async && s === 1) return s = 0, env.stack.push(r), Promise.resolve().then(next);
        if (r.dispose) {
          var result = r.dispose.call(r.value);
          if (r.async) return s |= 2, Promise.resolve(result).then(next, function(e) {
            fail(e);
            return next();
          });
        } else s |= 1;
      } catch (e) {
        fail(e);
      }
    }
    if (s === 1) return env.hasError ? Promise.reject(env.error) : Promise.resolve();
    if (env.hasError) throw env.error;
  }
  return next();
}
function __rewriteRelativeImportExtension(path, preserveJsx, extraExtensions, ignoreCase) {
  if (typeof path === "string" && /^\.\.?\//.test(path)) {
    if (extraExtensions) {
      for (var extension in extraExtensions) {
        var suffix = path.slice(-extension.length);
        if (suffix === extension || ignoreCase && suffix.toLowerCase() === extension.toLowerCase()) {
          var output = extraExtensions[extension];
          return output === extension ? path : path.slice(0, -extension.length) + output;
        }
      }
    }
    return path.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, function(m, tsx, d, ext, cm) {
      return tsx ? preserveJsx ? ".jsx" : ".js" : d && (!ext || !cm) ? m : d + ext + "." + cm.toLowerCase() + "js";
    });
  }
  return path;
}
var extendStatics, __assign, __createBinding, __setModuleDefault, ownKeys, _SuppressedError, tslib_es6_default;
var init_tslib_es6 = __esm({
  "node_modules/tslib/tslib.es6.mjs"() {
    extendStatics = function(d, b) {
      extendStatics = Object.setPrototypeOf || { __proto__: [] } instanceof Array && function(d2, b2) {
        d2.__proto__ = b2;
      } || function(d2, b2) {
        for (var p in b2) if (Object.prototype.hasOwnProperty.call(b2, p)) d2[p] = b2[p];
      };
      return extendStatics(d, b);
    };
    __assign = function() {
      __assign = Object.assign || function __assign2(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
          s = arguments[i];
          for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
        }
        return t;
      };
      return __assign.apply(this, arguments);
    };
    __createBinding = Object.create ? (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      var desc = Object.getOwnPropertyDescriptor(m, k);
      if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
        desc = { enumerable: true, get: function() {
          return m[k];
        } };
      }
      Object.defineProperty(o, k2, desc);
    }) : (function(o, m, k, k2) {
      if (k2 === void 0) k2 = k;
      o[k2] = m[k];
    });
    __setModuleDefault = Object.create ? (function(o, v) {
      Object.defineProperty(o, "default", { enumerable: true, value: v });
    }) : function(o, v) {
      o["default"] = v;
    };
    ownKeys = function(o) {
      ownKeys = Object.getOwnPropertyNames || function(o2) {
        var ar = [];
        for (var k in o2) if (Object.prototype.hasOwnProperty.call(o2, k)) ar[ar.length] = k;
        return ar;
      };
      return ownKeys(o);
    };
    _SuppressedError = typeof SuppressedError === "function" ? SuppressedError : function(error, suppressed, message) {
      var e = new Error(message);
      return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
    };
    tslib_es6_default = {
      __extends,
      __assign,
      __rest,
      __decorate,
      __param,
      __esDecorate,
      __runInitializers,
      __propKey,
      __setFunctionName,
      __metadata,
      __awaiter,
      __generator,
      __createBinding,
      __exportStar,
      __values,
      __read,
      __spread,
      __spreadArrays,
      __spreadArray,
      __await,
      __asyncGenerator,
      __asyncDelegator,
      __asyncValues,
      __makeTemplateObject,
      __importStar,
      __importDefault,
      __classPrivateFieldGet,
      __classPrivateFieldSet,
      __classPrivateFieldIn,
      __addDisposableResource,
      __disposeResources,
      __rewriteRelativeImportExtension
    };
  }
});

// node_modules/@forge/bridge/out/router/targets.js
var require_targets = __commonJS({
  "node_modules/@forge/bridge/out/router/targets.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NavigationTarget = void 0;
    exports.NavigationTarget = {
      ContentView: "contentView",
      ContentEdit: "contentEdit",
      ContentList: "contentList",
      SpaceView: "spaceView",
      Module: "module",
      UserProfile: "userProfile",
      Dashboard: "dashboard",
      Issue: "issue",
      ProjectSettingsDetails: "projectSettingsDetails"
    };
  }
});

// node_modules/@forge/bridge/out/errors.js
var require_errors = __commonJS({
  "node_modules/@forge/bridge/out/errors.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.BridgeAPIError = void 0;
    var BridgeAPIError = class extends Error {
    };
    exports.BridgeAPIError = BridgeAPIError;
  }
});

// node_modules/@forge/bridge/out/bridge.js
var require_bridge = __commonJS({
  "node_modules/@forge/bridge/out/bridge.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getCallBridge = void 0;
    var errors_1 = require_errors();
    function isBridgeAvailable(bridge) {
      return !!(bridge === null || bridge === void 0 ? void 0 : bridge.callBridge);
    }
    var getCallBridge = () => {
      if (!isBridgeAvailable(window.__bridge)) {
        throw new errors_1.BridgeAPIError(`
      Unable to establish a connection with the Custom UI bridge.
      If you are trying to run your app locally, Forge apps only work in the context of Atlassian products. Refer to https://go.atlassian.com/forge-tunneling-with-custom-ui for how to tunnel when using a local development server.
    `);
      }
      return window.__bridge.callBridge;
    };
    exports.getCallBridge = getCallBridge;
  }
});

// node_modules/@forge/bridge/out/utils/index.js
var require_utils = __commonJS({
  "node_modules/@forge/bridge/out/utils/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.withRateLimiter = void 0;
    var errors_1 = require_errors();
    var withRateLimiter = (wrappedFn, maxOps, intervalInMs, exceededErrorMessage) => {
      let start = Date.now();
      let numOps = 0;
      return async (...args) => {
        const now = Date.now();
        const elapsed = now - start;
        if (elapsed > intervalInMs) {
          start = now;
          numOps = 0;
        }
        if (numOps >= maxOps) {
          throw new errors_1.BridgeAPIError(exceededErrorMessage || "Too many invocations.");
        }
        numOps = numOps + 1;
        return wrappedFn(...args);
      };
    };
    exports.withRateLimiter = withRateLimiter;
  }
});

// node_modules/@forge/bridge/out/invoke/invoke.js
var require_invoke = __commonJS({
  "node_modules/@forge/bridge/out/invoke/invoke.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.invoke = void 0;
    var bridge_1 = require_bridge();
    var errors_1 = require_errors();
    var utils_1 = require_utils();
    var callBridge = (0, bridge_1.getCallBridge)();
    var validatePayload = (payload) => {
      if (!payload)
        return;
      if (Object.values(payload).some((val) => typeof val === "function")) {
        throw new errors_1.BridgeAPIError("Passing functions as part of the payload is not supported!");
      }
    };
    var _invoke = (functionKey, payload) => {
      if (typeof functionKey !== "string") {
        throw new errors_1.BridgeAPIError("functionKey must be a string!");
      }
      validatePayload(payload);
      return callBridge("invoke", { functionKey, payload });
    };
    exports.invoke = (0, utils_1.withRateLimiter)(_invoke, 500, 1e3 * 25, "Resolver calls are rate limited at 500req/25s");
  }
});

// node_modules/@forge/bridge/out/invoke/index.js
var require_invoke2 = __commonJS({
  "node_modules/@forge/bridge/out/invoke/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    tslib_1.__exportStar(require_invoke(), exports);
  }
});

// node_modules/@forge/bridge/out/invoke-remote/invoke-remote.js
var require_invoke_remote = __commonJS({
  "node_modules/@forge/bridge/out/invoke-remote/invoke-remote.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.invokeRemote = void 0;
    var bridge_1 = require_bridge();
    var errors_1 = require_errors();
    var utils_1 = require_utils();
    var MAX_NUM_OPERATIONS = 500;
    var OPERATION_INTERVAL_MS = 1e3 * 25;
    var callBridge = (0, bridge_1.getCallBridge)();
    var validatePayload = (payload) => {
      if (!payload)
        return;
      if (Object.values(payload).some((val) => typeof val === "function")) {
        throw new errors_1.BridgeAPIError("Passing functions as part of the payload is not supported!");
      }
    };
    var _invokeRemote = async (input) => {
      var _a;
      validatePayload(input);
      const { success, payload, error } = (_a = await callBridge("invoke", input)) !== null && _a !== void 0 ? _a : {};
      const response = { ...success ? payload : error };
      if (response && response.headers) {
        for (const header in response.headers) {
          if (Array.isArray(response.headers[header])) {
            response.headers[header] = response.headers[header].join(",");
          }
        }
      }
      return response;
    };
    exports.invokeRemote = (0, utils_1.withRateLimiter)(_invokeRemote, MAX_NUM_OPERATIONS, OPERATION_INTERVAL_MS, "Remote invocation calls are rate limited at 500req/25s");
  }
});

// node_modules/@forge/bridge/out/invoke-remote/index.js
var require_invoke_remote2 = __commonJS({
  "node_modules/@forge/bridge/out/invoke-remote/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    tslib_1.__exportStar(require_invoke_remote(), exports);
  }
});

// node_modules/@forge/bridge/out/view/submit.js
var require_submit = __commonJS({
  "node_modules/@forge/bridge/out/view/submit.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.submit = void 0;
    var bridge_1 = require_bridge();
    var errors_1 = require_errors();
    var callBridge = (0, bridge_1.getCallBridge)();
    var submit = async (payload) => {
      const success = await callBridge("submit", payload);
      if (success === false) {
        throw new errors_1.BridgeAPIError("this resource's view is not submittable.");
      }
    };
    exports.submit = submit;
  }
});

// node_modules/@forge/bridge/out/view/close.js
var require_close = __commonJS({
  "node_modules/@forge/bridge/out/view/close.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.close = void 0;
    var bridge_1 = require_bridge();
    var errors_1 = require_errors();
    var callBridge = (0, bridge_1.getCallBridge)();
    var close = async (payload) => {
      try {
        const success = await callBridge("close", payload);
        if (success === false) {
          throw new errors_1.BridgeAPIError("this resource's view is not closable.");
        }
      } catch (e) {
        throw new errors_1.BridgeAPIError("this resource's view is not closable.");
      }
    };
    exports.close = close;
  }
});

// node_modules/@forge/bridge/out/view/refresh.js
var require_refresh = __commonJS({
  "node_modules/@forge/bridge/out/view/refresh.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.refresh = void 0;
    var bridge_1 = require_bridge();
    var errors_1 = require_errors();
    var callBridge = (0, bridge_1.getCallBridge)();
    var refresh = async (payload) => {
      const success = await callBridge("refresh", payload);
      if (success === false) {
        throw new errors_1.BridgeAPIError("this resource's view is not refreshable.");
      }
    };
    exports.refresh = refresh;
  }
});

// node_modules/@forge/bridge/out/view/createHistory.js
var require_createHistory = __commonJS({
  "node_modules/@forge/bridge/out/view/createHistory.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createHistory = void 0;
    var bridge_1 = require_bridge();
    var callBridge = (0, bridge_1.getCallBridge)();
    var createHistory = async () => {
      const history = await callBridge("createHistory");
      history.listen((location) => {
        history.location = location;
      });
      return history;
    };
    exports.createHistory = createHistory;
  }
});

// node_modules/@forge/i18n/out/constants.js
var require_constants = __commonJS({
  "node_modules/@forge/i18n/out/constants.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.FORGE_SUPPORTED_LOCALE_CODES = exports.I18N_BUNDLE_FOLDER_NAME = exports.I18N_INFO_FILE_NAME = void 0;
    exports.I18N_INFO_FILE_NAME = "i18n-info.json";
    exports.I18N_BUNDLE_FOLDER_NAME = "__LOCALES__";
    exports.FORGE_SUPPORTED_LOCALE_CODES = [
      "zh-CN",
      "zh-TW",
      "cs-CZ",
      "da-DK",
      "nl-NL",
      "en-US",
      "en-GB",
      "et-EE",
      "fi-FI",
      "fr-FR",
      "de-DE",
      "hu-HU",
      "is-IS",
      "it-IT",
      "ja-JP",
      "ko-KR",
      "no-NO",
      "pl-PL",
      "pt-BR",
      "pt-PT",
      "ro-RO",
      "ru-RU",
      "sk-SK",
      "tr-TR",
      "es-ES",
      "sv-SE"
    ];
  }
});

// node_modules/@forge/i18n/out/translationsGetter.js
var require_translationsGetter = __commonJS({
  "node_modules/@forge/i18n/out/translationsGetter.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.TranslationsGetter = exports.TranslationGetterError = void 0;
    var pushIfNotExists = (array, item) => {
      if (!array.includes(item)) {
        array.push(item);
      }
    };
    var TranslationGetterError = class extends Error {
      constructor(message) {
        super(message);
        this.name = "TranslationGetterError";
      }
    };
    exports.TranslationGetterError = TranslationGetterError;
    var TranslationsGetter = class {
      constructor(resourcesAccessor) {
        __publicField(this, "resourcesAccessor");
        __publicField(this, "i18nInfoConfig", null);
        __publicField(this, "translationResources", /* @__PURE__ */ new Map());
        this.resourcesAccessor = resourcesAccessor;
      }
      async getTranslations(locale, options = { fallback: true }) {
        const i18nInfoConfig = await this.getI18nInfoConfig();
        const { fallback } = options;
        if (!fallback) {
          let translationResource;
          if (i18nInfoConfig.locales.includes(locale)) {
            translationResource = await this.getTranslationResource(locale);
          }
          return {
            translations: translationResource ?? null,
            locale
          };
        }
        for (const targetLocale of this.getLocaleLookupOrder(locale, i18nInfoConfig)) {
          const translationResource = await this.getTranslationResource(targetLocale);
          if (translationResource) {
            return {
              translations: translationResource,
              locale: targetLocale
            };
          }
        }
        return {
          translations: null,
          locale
        };
      }
      async getTranslationsByLocaleLookupOrder(locale) {
        const i18nInfoConfig = await this.getI18nInfoConfig();
        const lookupOrder = this.getLocaleLookupOrder(locale, i18nInfoConfig);
        return await Promise.all(lookupOrder.map(async (targetLocale) => {
          const translationResource = await this.getTranslationResource(targetLocale);
          return {
            locale: targetLocale,
            translations: translationResource
          };
        }));
      }
      reset() {
        this.i18nInfoConfig = null;
        this.translationResources.clear();
      }
      async getTranslationResource(locale) {
        let resource = this.translationResources.get(locale);
        if (!resource) {
          try {
            resource = await this.resourcesAccessor.getTranslationResource(locale);
            this.translationResources.set(locale, resource);
          } catch (error) {
            if (error instanceof TranslationGetterError) {
              throw error;
            }
            throw new TranslationGetterError(`Failed to get translation resource for locale: ${locale}`);
          }
        }
        return resource;
      }
      async getI18nInfoConfig() {
        if (!this.i18nInfoConfig) {
          try {
            this.i18nInfoConfig = await this.resourcesAccessor.getI18nInfoConfig();
          } catch (error) {
            if (error instanceof TranslationGetterError) {
              throw error;
            }
            throw new TranslationGetterError("Failed to get i18n info config");
          }
        }
        return this.i18nInfoConfig;
      }
      getLocaleLookupOrder(locale, config) {
        const { locales, fallback } = config;
        const lookupOrder = [locale];
        const fallbackLocales = fallback[locale];
        if (fallbackLocales && Array.isArray(fallbackLocales) && fallbackLocales.length > 0) {
          lookupOrder.push(...fallbackLocales);
        }
        pushIfNotExists(lookupOrder, config.fallback.default);
        return lookupOrder.filter((locale2) => locales.includes(locale2));
      }
    };
    exports.TranslationsGetter = TranslationsGetter;
  }
});

// node_modules/lodash/isArray.js
var require_isArray = __commonJS({
  "node_modules/lodash/isArray.js"(exports, module) {
    var isArray = Array.isArray;
    module.exports = isArray;
  }
});

// node_modules/lodash/_freeGlobal.js
var require_freeGlobal = __commonJS({
  "node_modules/lodash/_freeGlobal.js"(exports, module) {
    var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
    module.exports = freeGlobal;
  }
});

// node_modules/lodash/_root.js
var require_root = __commonJS({
  "node_modules/lodash/_root.js"(exports, module) {
    var freeGlobal = require_freeGlobal();
    var freeSelf = typeof self == "object" && self && self.Object === Object && self;
    var root = freeGlobal || freeSelf || Function("return this")();
    module.exports = root;
  }
});

// node_modules/lodash/_Symbol.js
var require_Symbol = __commonJS({
  "node_modules/lodash/_Symbol.js"(exports, module) {
    var root = require_root();
    var Symbol2 = root.Symbol;
    module.exports = Symbol2;
  }
});

// node_modules/lodash/_getRawTag.js
var require_getRawTag = __commonJS({
  "node_modules/lodash/_getRawTag.js"(exports, module) {
    var Symbol2 = require_Symbol();
    var objectProto = Object.prototype;
    var hasOwnProperty = objectProto.hasOwnProperty;
    var nativeObjectToString = objectProto.toString;
    var symToStringTag = Symbol2 ? Symbol2.toStringTag : void 0;
    function getRawTag(value) {
      var isOwn = hasOwnProperty.call(value, symToStringTag), tag = value[symToStringTag];
      try {
        value[symToStringTag] = void 0;
        var unmasked = true;
      } catch (e) {
      }
      var result = nativeObjectToString.call(value);
      if (unmasked) {
        if (isOwn) {
          value[symToStringTag] = tag;
        } else {
          delete value[symToStringTag];
        }
      }
      return result;
    }
    module.exports = getRawTag;
  }
});

// node_modules/lodash/_objectToString.js
var require_objectToString = __commonJS({
  "node_modules/lodash/_objectToString.js"(exports, module) {
    var objectProto = Object.prototype;
    var nativeObjectToString = objectProto.toString;
    function objectToString(value) {
      return nativeObjectToString.call(value);
    }
    module.exports = objectToString;
  }
});

// node_modules/lodash/_baseGetTag.js
var require_baseGetTag = __commonJS({
  "node_modules/lodash/_baseGetTag.js"(exports, module) {
    var Symbol2 = require_Symbol();
    var getRawTag = require_getRawTag();
    var objectToString = require_objectToString();
    var nullTag = "[object Null]";
    var undefinedTag = "[object Undefined]";
    var symToStringTag = Symbol2 ? Symbol2.toStringTag : void 0;
    function baseGetTag(value) {
      if (value == null) {
        return value === void 0 ? undefinedTag : nullTag;
      }
      return symToStringTag && symToStringTag in Object(value) ? getRawTag(value) : objectToString(value);
    }
    module.exports = baseGetTag;
  }
});

// node_modules/lodash/isObjectLike.js
var require_isObjectLike = __commonJS({
  "node_modules/lodash/isObjectLike.js"(exports, module) {
    function isObjectLike(value) {
      return value != null && typeof value == "object";
    }
    module.exports = isObjectLike;
  }
});

// node_modules/lodash/isSymbol.js
var require_isSymbol = __commonJS({
  "node_modules/lodash/isSymbol.js"(exports, module) {
    var baseGetTag = require_baseGetTag();
    var isObjectLike = require_isObjectLike();
    var symbolTag = "[object Symbol]";
    function isSymbol(value) {
      return typeof value == "symbol" || isObjectLike(value) && baseGetTag(value) == symbolTag;
    }
    module.exports = isSymbol;
  }
});

// node_modules/lodash/_isKey.js
var require_isKey = __commonJS({
  "node_modules/lodash/_isKey.js"(exports, module) {
    var isArray = require_isArray();
    var isSymbol = require_isSymbol();
    var reIsDeepProp = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/;
    var reIsPlainProp = /^\w*$/;
    function isKey(value, object) {
      if (isArray(value)) {
        return false;
      }
      var type = typeof value;
      if (type == "number" || type == "symbol" || type == "boolean" || value == null || isSymbol(value)) {
        return true;
      }
      return reIsPlainProp.test(value) || !reIsDeepProp.test(value) || object != null && value in Object(object);
    }
    module.exports = isKey;
  }
});

// node_modules/lodash/isObject.js
var require_isObject = __commonJS({
  "node_modules/lodash/isObject.js"(exports, module) {
    function isObject(value) {
      var type = typeof value;
      return value != null && (type == "object" || type == "function");
    }
    module.exports = isObject;
  }
});

// node_modules/lodash/isFunction.js
var require_isFunction = __commonJS({
  "node_modules/lodash/isFunction.js"(exports, module) {
    var baseGetTag = require_baseGetTag();
    var isObject = require_isObject();
    var asyncTag = "[object AsyncFunction]";
    var funcTag = "[object Function]";
    var genTag = "[object GeneratorFunction]";
    var proxyTag = "[object Proxy]";
    function isFunction(value) {
      if (!isObject(value)) {
        return false;
      }
      var tag = baseGetTag(value);
      return tag == funcTag || tag == genTag || tag == asyncTag || tag == proxyTag;
    }
    module.exports = isFunction;
  }
});

// node_modules/lodash/_coreJsData.js
var require_coreJsData = __commonJS({
  "node_modules/lodash/_coreJsData.js"(exports, module) {
    var root = require_root();
    var coreJsData = root["__core-js_shared__"];
    module.exports = coreJsData;
  }
});

// node_modules/lodash/_isMasked.js
var require_isMasked = __commonJS({
  "node_modules/lodash/_isMasked.js"(exports, module) {
    var coreJsData = require_coreJsData();
    var maskSrcKey = (function() {
      var uid = /[^.]+$/.exec(coreJsData && coreJsData.keys && coreJsData.keys.IE_PROTO || "");
      return uid ? "Symbol(src)_1." + uid : "";
    })();
    function isMasked(func) {
      return !!maskSrcKey && maskSrcKey in func;
    }
    module.exports = isMasked;
  }
});

// node_modules/lodash/_toSource.js
var require_toSource = __commonJS({
  "node_modules/lodash/_toSource.js"(exports, module) {
    var funcProto = Function.prototype;
    var funcToString = funcProto.toString;
    function toSource(func) {
      if (func != null) {
        try {
          return funcToString.call(func);
        } catch (e) {
        }
        try {
          return func + "";
        } catch (e) {
        }
      }
      return "";
    }
    module.exports = toSource;
  }
});

// node_modules/lodash/_baseIsNative.js
var require_baseIsNative = __commonJS({
  "node_modules/lodash/_baseIsNative.js"(exports, module) {
    var isFunction = require_isFunction();
    var isMasked = require_isMasked();
    var isObject = require_isObject();
    var toSource = require_toSource();
    var reRegExpChar = /[\\^$.*+?()[\]{}|]/g;
    var reIsHostCtor = /^\[object .+?Constructor\]$/;
    var funcProto = Function.prototype;
    var objectProto = Object.prototype;
    var funcToString = funcProto.toString;
    var hasOwnProperty = objectProto.hasOwnProperty;
    var reIsNative = RegExp(
      "^" + funcToString.call(hasOwnProperty).replace(reRegExpChar, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
    );
    function baseIsNative(value) {
      if (!isObject(value) || isMasked(value)) {
        return false;
      }
      var pattern = isFunction(value) ? reIsNative : reIsHostCtor;
      return pattern.test(toSource(value));
    }
    module.exports = baseIsNative;
  }
});

// node_modules/lodash/_getValue.js
var require_getValue = __commonJS({
  "node_modules/lodash/_getValue.js"(exports, module) {
    function getValue(object, key) {
      return object == null ? void 0 : object[key];
    }
    module.exports = getValue;
  }
});

// node_modules/lodash/_getNative.js
var require_getNative = __commonJS({
  "node_modules/lodash/_getNative.js"(exports, module) {
    var baseIsNative = require_baseIsNative();
    var getValue = require_getValue();
    function getNative(object, key) {
      var value = getValue(object, key);
      return baseIsNative(value) ? value : void 0;
    }
    module.exports = getNative;
  }
});

// node_modules/lodash/_nativeCreate.js
var require_nativeCreate = __commonJS({
  "node_modules/lodash/_nativeCreate.js"(exports, module) {
    var getNative = require_getNative();
    var nativeCreate = getNative(Object, "create");
    module.exports = nativeCreate;
  }
});

// node_modules/lodash/_hashClear.js
var require_hashClear = __commonJS({
  "node_modules/lodash/_hashClear.js"(exports, module) {
    var nativeCreate = require_nativeCreate();
    function hashClear() {
      this.__data__ = nativeCreate ? nativeCreate(null) : {};
      this.size = 0;
    }
    module.exports = hashClear;
  }
});

// node_modules/lodash/_hashDelete.js
var require_hashDelete = __commonJS({
  "node_modules/lodash/_hashDelete.js"(exports, module) {
    function hashDelete(key) {
      var result = this.has(key) && delete this.__data__[key];
      this.size -= result ? 1 : 0;
      return result;
    }
    module.exports = hashDelete;
  }
});

// node_modules/lodash/_hashGet.js
var require_hashGet = __commonJS({
  "node_modules/lodash/_hashGet.js"(exports, module) {
    var nativeCreate = require_nativeCreate();
    var HASH_UNDEFINED = "__lodash_hash_undefined__";
    var objectProto = Object.prototype;
    var hasOwnProperty = objectProto.hasOwnProperty;
    function hashGet(key) {
      var data = this.__data__;
      if (nativeCreate) {
        var result = data[key];
        return result === HASH_UNDEFINED ? void 0 : result;
      }
      return hasOwnProperty.call(data, key) ? data[key] : void 0;
    }
    module.exports = hashGet;
  }
});

// node_modules/lodash/_hashHas.js
var require_hashHas = __commonJS({
  "node_modules/lodash/_hashHas.js"(exports, module) {
    var nativeCreate = require_nativeCreate();
    var objectProto = Object.prototype;
    var hasOwnProperty = objectProto.hasOwnProperty;
    function hashHas(key) {
      var data = this.__data__;
      return nativeCreate ? data[key] !== void 0 : hasOwnProperty.call(data, key);
    }
    module.exports = hashHas;
  }
});

// node_modules/lodash/_hashSet.js
var require_hashSet = __commonJS({
  "node_modules/lodash/_hashSet.js"(exports, module) {
    var nativeCreate = require_nativeCreate();
    var HASH_UNDEFINED = "__lodash_hash_undefined__";
    function hashSet(key, value) {
      var data = this.__data__;
      this.size += this.has(key) ? 0 : 1;
      data[key] = nativeCreate && value === void 0 ? HASH_UNDEFINED : value;
      return this;
    }
    module.exports = hashSet;
  }
});

// node_modules/lodash/_Hash.js
var require_Hash = __commonJS({
  "node_modules/lodash/_Hash.js"(exports, module) {
    var hashClear = require_hashClear();
    var hashDelete = require_hashDelete();
    var hashGet = require_hashGet();
    var hashHas = require_hashHas();
    var hashSet = require_hashSet();
    function Hash(entries) {
      var index = -1, length = entries == null ? 0 : entries.length;
      this.clear();
      while (++index < length) {
        var entry = entries[index];
        this.set(entry[0], entry[1]);
      }
    }
    Hash.prototype.clear = hashClear;
    Hash.prototype["delete"] = hashDelete;
    Hash.prototype.get = hashGet;
    Hash.prototype.has = hashHas;
    Hash.prototype.set = hashSet;
    module.exports = Hash;
  }
});

// node_modules/lodash/_listCacheClear.js
var require_listCacheClear = __commonJS({
  "node_modules/lodash/_listCacheClear.js"(exports, module) {
    function listCacheClear() {
      this.__data__ = [];
      this.size = 0;
    }
    module.exports = listCacheClear;
  }
});

// node_modules/lodash/eq.js
var require_eq = __commonJS({
  "node_modules/lodash/eq.js"(exports, module) {
    function eq(value, other) {
      return value === other || value !== value && other !== other;
    }
    module.exports = eq;
  }
});

// node_modules/lodash/_assocIndexOf.js
var require_assocIndexOf = __commonJS({
  "node_modules/lodash/_assocIndexOf.js"(exports, module) {
    var eq = require_eq();
    function assocIndexOf(array, key) {
      var length = array.length;
      while (length--) {
        if (eq(array[length][0], key)) {
          return length;
        }
      }
      return -1;
    }
    module.exports = assocIndexOf;
  }
});

// node_modules/lodash/_listCacheDelete.js
var require_listCacheDelete = __commonJS({
  "node_modules/lodash/_listCacheDelete.js"(exports, module) {
    var assocIndexOf = require_assocIndexOf();
    var arrayProto = Array.prototype;
    var splice = arrayProto.splice;
    function listCacheDelete(key) {
      var data = this.__data__, index = assocIndexOf(data, key);
      if (index < 0) {
        return false;
      }
      var lastIndex = data.length - 1;
      if (index == lastIndex) {
        data.pop();
      } else {
        splice.call(data, index, 1);
      }
      --this.size;
      return true;
    }
    module.exports = listCacheDelete;
  }
});

// node_modules/lodash/_listCacheGet.js
var require_listCacheGet = __commonJS({
  "node_modules/lodash/_listCacheGet.js"(exports, module) {
    var assocIndexOf = require_assocIndexOf();
    function listCacheGet(key) {
      var data = this.__data__, index = assocIndexOf(data, key);
      return index < 0 ? void 0 : data[index][1];
    }
    module.exports = listCacheGet;
  }
});

// node_modules/lodash/_listCacheHas.js
var require_listCacheHas = __commonJS({
  "node_modules/lodash/_listCacheHas.js"(exports, module) {
    var assocIndexOf = require_assocIndexOf();
    function listCacheHas(key) {
      return assocIndexOf(this.__data__, key) > -1;
    }
    module.exports = listCacheHas;
  }
});

// node_modules/lodash/_listCacheSet.js
var require_listCacheSet = __commonJS({
  "node_modules/lodash/_listCacheSet.js"(exports, module) {
    var assocIndexOf = require_assocIndexOf();
    function listCacheSet(key, value) {
      var data = this.__data__, index = assocIndexOf(data, key);
      if (index < 0) {
        ++this.size;
        data.push([key, value]);
      } else {
        data[index][1] = value;
      }
      return this;
    }
    module.exports = listCacheSet;
  }
});

// node_modules/lodash/_ListCache.js
var require_ListCache = __commonJS({
  "node_modules/lodash/_ListCache.js"(exports, module) {
    var listCacheClear = require_listCacheClear();
    var listCacheDelete = require_listCacheDelete();
    var listCacheGet = require_listCacheGet();
    var listCacheHas = require_listCacheHas();
    var listCacheSet = require_listCacheSet();
    function ListCache(entries) {
      var index = -1, length = entries == null ? 0 : entries.length;
      this.clear();
      while (++index < length) {
        var entry = entries[index];
        this.set(entry[0], entry[1]);
      }
    }
    ListCache.prototype.clear = listCacheClear;
    ListCache.prototype["delete"] = listCacheDelete;
    ListCache.prototype.get = listCacheGet;
    ListCache.prototype.has = listCacheHas;
    ListCache.prototype.set = listCacheSet;
    module.exports = ListCache;
  }
});

// node_modules/lodash/_Map.js
var require_Map = __commonJS({
  "node_modules/lodash/_Map.js"(exports, module) {
    var getNative = require_getNative();
    var root = require_root();
    var Map2 = getNative(root, "Map");
    module.exports = Map2;
  }
});

// node_modules/lodash/_mapCacheClear.js
var require_mapCacheClear = __commonJS({
  "node_modules/lodash/_mapCacheClear.js"(exports, module) {
    var Hash = require_Hash();
    var ListCache = require_ListCache();
    var Map2 = require_Map();
    function mapCacheClear() {
      this.size = 0;
      this.__data__ = {
        "hash": new Hash(),
        "map": new (Map2 || ListCache)(),
        "string": new Hash()
      };
    }
    module.exports = mapCacheClear;
  }
});

// node_modules/lodash/_isKeyable.js
var require_isKeyable = __commonJS({
  "node_modules/lodash/_isKeyable.js"(exports, module) {
    function isKeyable(value) {
      var type = typeof value;
      return type == "string" || type == "number" || type == "symbol" || type == "boolean" ? value !== "__proto__" : value === null;
    }
    module.exports = isKeyable;
  }
});

// node_modules/lodash/_getMapData.js
var require_getMapData = __commonJS({
  "node_modules/lodash/_getMapData.js"(exports, module) {
    var isKeyable = require_isKeyable();
    function getMapData(map, key) {
      var data = map.__data__;
      return isKeyable(key) ? data[typeof key == "string" ? "string" : "hash"] : data.map;
    }
    module.exports = getMapData;
  }
});

// node_modules/lodash/_mapCacheDelete.js
var require_mapCacheDelete = __commonJS({
  "node_modules/lodash/_mapCacheDelete.js"(exports, module) {
    var getMapData = require_getMapData();
    function mapCacheDelete(key) {
      var result = getMapData(this, key)["delete"](key);
      this.size -= result ? 1 : 0;
      return result;
    }
    module.exports = mapCacheDelete;
  }
});

// node_modules/lodash/_mapCacheGet.js
var require_mapCacheGet = __commonJS({
  "node_modules/lodash/_mapCacheGet.js"(exports, module) {
    var getMapData = require_getMapData();
    function mapCacheGet(key) {
      return getMapData(this, key).get(key);
    }
    module.exports = mapCacheGet;
  }
});

// node_modules/lodash/_mapCacheHas.js
var require_mapCacheHas = __commonJS({
  "node_modules/lodash/_mapCacheHas.js"(exports, module) {
    var getMapData = require_getMapData();
    function mapCacheHas(key) {
      return getMapData(this, key).has(key);
    }
    module.exports = mapCacheHas;
  }
});

// node_modules/lodash/_mapCacheSet.js
var require_mapCacheSet = __commonJS({
  "node_modules/lodash/_mapCacheSet.js"(exports, module) {
    var getMapData = require_getMapData();
    function mapCacheSet(key, value) {
      var data = getMapData(this, key), size = data.size;
      data.set(key, value);
      this.size += data.size == size ? 0 : 1;
      return this;
    }
    module.exports = mapCacheSet;
  }
});

// node_modules/lodash/_MapCache.js
var require_MapCache = __commonJS({
  "node_modules/lodash/_MapCache.js"(exports, module) {
    var mapCacheClear = require_mapCacheClear();
    var mapCacheDelete = require_mapCacheDelete();
    var mapCacheGet = require_mapCacheGet();
    var mapCacheHas = require_mapCacheHas();
    var mapCacheSet = require_mapCacheSet();
    function MapCache(entries) {
      var index = -1, length = entries == null ? 0 : entries.length;
      this.clear();
      while (++index < length) {
        var entry = entries[index];
        this.set(entry[0], entry[1]);
      }
    }
    MapCache.prototype.clear = mapCacheClear;
    MapCache.prototype["delete"] = mapCacheDelete;
    MapCache.prototype.get = mapCacheGet;
    MapCache.prototype.has = mapCacheHas;
    MapCache.prototype.set = mapCacheSet;
    module.exports = MapCache;
  }
});

// node_modules/lodash/memoize.js
var require_memoize = __commonJS({
  "node_modules/lodash/memoize.js"(exports, module) {
    var MapCache = require_MapCache();
    var FUNC_ERROR_TEXT = "Expected a function";
    function memoize(func, resolver) {
      if (typeof func != "function" || resolver != null && typeof resolver != "function") {
        throw new TypeError(FUNC_ERROR_TEXT);
      }
      var memoized = function() {
        var args = arguments, key = resolver ? resolver.apply(this, args) : args[0], cache = memoized.cache;
        if (cache.has(key)) {
          return cache.get(key);
        }
        var result = func.apply(this, args);
        memoized.cache = cache.set(key, result) || cache;
        return result;
      };
      memoized.cache = new (memoize.Cache || MapCache)();
      return memoized;
    }
    memoize.Cache = MapCache;
    module.exports = memoize;
  }
});

// node_modules/lodash/_memoizeCapped.js
var require_memoizeCapped = __commonJS({
  "node_modules/lodash/_memoizeCapped.js"(exports, module) {
    var memoize = require_memoize();
    var MAX_MEMOIZE_SIZE = 500;
    function memoizeCapped(func) {
      var result = memoize(func, function(key) {
        if (cache.size === MAX_MEMOIZE_SIZE) {
          cache.clear();
        }
        return key;
      });
      var cache = result.cache;
      return result;
    }
    module.exports = memoizeCapped;
  }
});

// node_modules/lodash/_stringToPath.js
var require_stringToPath = __commonJS({
  "node_modules/lodash/_stringToPath.js"(exports, module) {
    var memoizeCapped = require_memoizeCapped();
    var rePropName = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g;
    var reEscapeChar = /\\(\\)?/g;
    var stringToPath = memoizeCapped(function(string) {
      var result = [];
      if (string.charCodeAt(0) === 46) {
        result.push("");
      }
      string.replace(rePropName, function(match, number, quote, subString) {
        result.push(quote ? subString.replace(reEscapeChar, "$1") : number || match);
      });
      return result;
    });
    module.exports = stringToPath;
  }
});

// node_modules/lodash/_arrayMap.js
var require_arrayMap = __commonJS({
  "node_modules/lodash/_arrayMap.js"(exports, module) {
    function arrayMap(array, iteratee) {
      var index = -1, length = array == null ? 0 : array.length, result = Array(length);
      while (++index < length) {
        result[index] = iteratee(array[index], index, array);
      }
      return result;
    }
    module.exports = arrayMap;
  }
});

// node_modules/lodash/_baseToString.js
var require_baseToString = __commonJS({
  "node_modules/lodash/_baseToString.js"(exports, module) {
    var Symbol2 = require_Symbol();
    var arrayMap = require_arrayMap();
    var isArray = require_isArray();
    var isSymbol = require_isSymbol();
    var INFINITY = 1 / 0;
    var symbolProto = Symbol2 ? Symbol2.prototype : void 0;
    var symbolToString = symbolProto ? symbolProto.toString : void 0;
    function baseToString(value) {
      if (typeof value == "string") {
        return value;
      }
      if (isArray(value)) {
        return arrayMap(value, baseToString) + "";
      }
      if (isSymbol(value)) {
        return symbolToString ? symbolToString.call(value) : "";
      }
      var result = value + "";
      return result == "0" && 1 / value == -INFINITY ? "-0" : result;
    }
    module.exports = baseToString;
  }
});

// node_modules/lodash/toString.js
var require_toString = __commonJS({
  "node_modules/lodash/toString.js"(exports, module) {
    var baseToString = require_baseToString();
    function toString(value) {
      return value == null ? "" : baseToString(value);
    }
    module.exports = toString;
  }
});

// node_modules/lodash/_castPath.js
var require_castPath = __commonJS({
  "node_modules/lodash/_castPath.js"(exports, module) {
    var isArray = require_isArray();
    var isKey = require_isKey();
    var stringToPath = require_stringToPath();
    var toString = require_toString();
    function castPath(value, object) {
      if (isArray(value)) {
        return value;
      }
      return isKey(value, object) ? [value] : stringToPath(toString(value));
    }
    module.exports = castPath;
  }
});

// node_modules/lodash/_toKey.js
var require_toKey = __commonJS({
  "node_modules/lodash/_toKey.js"(exports, module) {
    var isSymbol = require_isSymbol();
    var INFINITY = 1 / 0;
    function toKey(value) {
      if (typeof value == "string" || isSymbol(value)) {
        return value;
      }
      var result = value + "";
      return result == "0" && 1 / value == -INFINITY ? "-0" : result;
    }
    module.exports = toKey;
  }
});

// node_modules/lodash/_baseGet.js
var require_baseGet = __commonJS({
  "node_modules/lodash/_baseGet.js"(exports, module) {
    var castPath = require_castPath();
    var toKey = require_toKey();
    function baseGet(object, path) {
      path = castPath(path, object);
      var index = 0, length = path.length;
      while (object != null && index < length) {
        object = object[toKey(path[index++])];
      }
      return index && index == length ? object : void 0;
    }
    module.exports = baseGet;
  }
});

// node_modules/lodash/get.js
var require_get = __commonJS({
  "node_modules/lodash/get.js"(exports, module) {
    var baseGet = require_baseGet();
    function get(object, path, defaultValue) {
      var result = object == null ? void 0 : baseGet(object, path);
      return result === void 0 ? defaultValue : result;
    }
    module.exports = get;
  }
});

// node_modules/@forge/i18n/out/translationValueGetter.js
var require_translationValueGetter = __commonJS({
  "node_modules/@forge/i18n/out/translationValueGetter.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getTranslationValueFromContent = exports.getTranslationValue = void 0;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var get_1 = tslib_1.__importDefault(require_get());
    var getTranslationValue = (translationLookup, i18nKey, locale) => {
      const translation = translationLookup[locale];
      if (!translation) {
        return null;
      }
      return (0, exports.getTranslationValueFromContent)(translation, i18nKey);
    };
    exports.getTranslationValue = getTranslationValue;
    var getTranslationValueFromContent = (translationContent, i18nKey) => {
      let translationValue = translationContent[i18nKey];
      if (!translationValue) {
        const keyTokens = i18nKey.split(".");
        if (keyTokens.length > 1) {
          translationValue = (0, get_1.default)(translationContent, keyTokens, null);
        }
      }
      return typeof translationValue === "string" ? translationValue : null;
    };
    exports.getTranslationValueFromContent = getTranslationValueFromContent;
  }
});

// node_modules/@forge/i18n/out/translator.js
var require_translator = __commonJS({
  "node_modules/@forge/i18n/out/translator.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Translator = void 0;
    var translationValueGetter_1 = require_translationValueGetter();
    var Translator = class {
      constructor(locale, translationsGetter) {
        __publicField(this, "locale");
        __publicField(this, "translationsGetter");
        __publicField(this, "localeLookupOrderedTranslations", null);
        __publicField(this, "cache", /* @__PURE__ */ new Map());
        this.locale = locale;
        this.translationsGetter = translationsGetter;
      }
      async init() {
        this.localeLookupOrderedTranslations = await this.translationsGetter.getTranslationsByLocaleLookupOrder(this.locale);
      }
      translate(i18nKey) {
        if (!this.localeLookupOrderedTranslations) {
          throw new Error("TranslationLookup not initialized");
        }
        let result = this.cache.get(i18nKey);
        if (result === void 0) {
          for (const { translations } of this.localeLookupOrderedTranslations) {
            const translationValue = (0, translationValueGetter_1.getTranslationValueFromContent)(translations, i18nKey);
            if (translationValue !== null) {
              result = translationValue;
              break;
            }
          }
          result = result ?? null;
          this.cache.set(i18nKey, result);
        }
        return result;
      }
    };
    exports.Translator = Translator;
  }
});

// node_modules/@forge/i18n/out/ensureLocale.js
var require_ensureLocale = __commonJS({
  "node_modules/@forge/i18n/out/ensureLocale.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.ensureLocale = void 0;
    var constants_1 = require_constants();
    var forgeSupportedLocaleCodesSet = new Set(constants_1.FORGE_SUPPORTED_LOCALE_CODES);
    var localeFallbacks = {
      "en-UK": "en-GB",
      "nb-NO": "no-NO"
    };
    var languageToLocaleCodeMap = constants_1.FORGE_SUPPORTED_LOCALE_CODES.reduce((agg, code) => {
      const [lng] = code.split("-");
      if (!agg[lng]) {
        agg[lng] = code;
      }
      return agg;
    }, {
      nb: "no-NO",
      pt: "pt-PT"
    });
    var ensureLocale = (rawLocale) => {
      const locale = rawLocale.replace("_", "-");
      if (forgeSupportedLocaleCodesSet.has(locale)) {
        return locale;
      }
      return languageToLocaleCodeMap[locale] ?? localeFallbacks[locale] ?? null;
    };
    exports.ensureLocale = ensureLocale;
  }
});

// node_modules/@forge/i18n/out/moduleI18nHelper.js
var require_moduleI18nHelper = __commonJS({
  "node_modules/@forge/i18n/out/moduleI18nHelper.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.extractI18nPropertiesFromModules = exports.extractI18nKeysFromModules = exports.getI18nSupportedModuleEntries = void 0;
    var isObject = (value) => {
      return typeof value === "object" && value !== null && !Array.isArray(value);
    };
    var isI18nValue = (value) => {
      return typeof value?.i18n === "string";
    };
    var isConnectModuleKey = (moduleKey) => moduleKey.startsWith("connect-");
    var isCoreModuleKey = (moduleKey) => moduleKey.startsWith("core:");
    var getI18nKeysFromObject = (obj) => {
      const visited = /* @__PURE__ */ new Set();
      const visit = (value, i18nPath) => {
        if (!isObject(value) || visited.has(value)) {
          return [];
        }
        visited.add(value);
        return Object.entries(value).flatMap(([propKey, propValue]) => {
          const currentPath = [...i18nPath, propKey];
          if (isI18nValue(propValue)) {
            return [{ propertyPath: currentPath, key: propValue.i18n }];
          } else if (Array.isArray(propValue)) {
            return propValue.flatMap((item) => visit(item, currentPath));
          }
          return visit(propValue, currentPath);
        });
      };
      return visit(obj, []);
    };
    var getI18nSupportedModuleEntries = (modules) => {
      return Object.entries(modules).flatMap(([moduleKey, moduleEntries]) => {
        if (!isConnectModuleKey(moduleKey) && !isCoreModuleKey(moduleKey) && moduleEntries && Array.isArray(moduleEntries) && moduleEntries.length > 0) {
          return moduleEntries.map((moduleEntry) => [moduleEntry, moduleKey]);
        }
        return [];
      });
    };
    exports.getI18nSupportedModuleEntries = getI18nSupportedModuleEntries;
    var extractI18nKeysFromModules = (modules) => {
      const i18nKeys = /* @__PURE__ */ new Set();
      for (const moduleEntry of (0, exports.getI18nSupportedModuleEntries)(modules)) {
        const i18nKeysForEntryValue = getI18nKeysFromObject(moduleEntry[0]);
        for (const { key } of i18nKeysForEntryValue) {
          i18nKeys.add(key);
        }
      }
      return i18nKeys.size > 0 ? Array.from(i18nKeys) : [];
    };
    exports.extractI18nKeysFromModules = extractI18nKeysFromModules;
    var extractI18nPropertiesFromModules = (modules) => {
      const moduleI18nProperties = [];
      for (const moduleEntry of (0, exports.getI18nSupportedModuleEntries)(modules)) {
        const i18nKeysForEntryValue = getI18nKeysFromObject(moduleEntry[0]);
        for (const i18nObj of i18nKeysForEntryValue) {
          moduleI18nProperties.push({ moduleName: moduleEntry[1], ...i18nObj });
        }
      }
      return moduleI18nProperties;
    };
    exports.extractI18nPropertiesFromModules = extractI18nPropertiesFromModules;
  }
});

// node_modules/@forge/i18n/out/types.js
var require_types = __commonJS({
  "node_modules/@forge/i18n/out/types.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
  }
});

// node_modules/@forge/i18n/out/index.js
var require_out = __commonJS({
  "node_modules/@forge/i18n/out/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getI18nSupportedModuleEntries = exports.extractI18nPropertiesFromModules = exports.extractI18nKeysFromModules = exports.getTranslationValue = void 0;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    tslib_1.__exportStar(require_constants(), exports);
    tslib_1.__exportStar(require_translationsGetter(), exports);
    tslib_1.__exportStar(require_translator(), exports);
    tslib_1.__exportStar(require_ensureLocale(), exports);
    var translationValueGetter_1 = require_translationValueGetter();
    Object.defineProperty(exports, "getTranslationValue", { enumerable: true, get: function() {
      return translationValueGetter_1.getTranslationValue;
    } });
    var moduleI18nHelper_1 = require_moduleI18nHelper();
    Object.defineProperty(exports, "extractI18nKeysFromModules", { enumerable: true, get: function() {
      return moduleI18nHelper_1.extractI18nKeysFromModules;
    } });
    Object.defineProperty(exports, "extractI18nPropertiesFromModules", { enumerable: true, get: function() {
      return moduleI18nHelper_1.extractI18nPropertiesFromModules;
    } });
    Object.defineProperty(exports, "getI18nSupportedModuleEntries", { enumerable: true, get: function() {
      return moduleI18nHelper_1.getI18nSupportedModuleEntries;
    } });
    tslib_1.__exportStar(require_types(), exports);
  }
});

// node_modules/@forge/bridge/out/view/getContext.js
var require_getContext = __commonJS({
  "node_modules/@forge/bridge/out/view/getContext.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.getContext = void 0;
    var bridge_1 = require_bridge();
    var i18n_1 = require_out();
    var callBridge = (0, bridge_1.getCallBridge)();
    var getContext = async () => {
      var _a;
      const context = await callBridge("getContext");
      const locale = context === null || context === void 0 ? void 0 : context.locale;
      if (locale) {
        context.locale = (_a = (0, i18n_1.ensureLocale)(locale)) !== null && _a !== void 0 ? _a : locale;
      }
      return context;
    };
    exports.getContext = getContext;
  }
});

// node_modules/@forge/bridge/out/view/changeWindowTitle.js
var require_changeWindowTitle = __commonJS({
  "node_modules/@forge/bridge/out/view/changeWindowTitle.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.changeWindowTitle = void 0;
    var bridge_1 = require_bridge();
    var errors_1 = require_errors();
    var callBridge = (0, bridge_1.getCallBridge)();
    var changeWindowTitle = async (title) => {
      try {
        await callBridge("changeWindowTitle", title);
      } catch (e) {
        throw new errors_1.BridgeAPIError("the window title wasn't changed due to error.");
      }
    };
    exports.changeWindowTitle = changeWindowTitle;
  }
});

// node_modules/@forge/bridge/out/view/theme.js
var require_theme = __commonJS({
  "node_modules/@forge/bridge/out/view/theme.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.theme = void 0;
    var bridge_1 = require_bridge();
    var callBridge = (0, bridge_1.getCallBridge)();
    exports.theme = {
      enable: () => callBridge("enableTheming")
    };
  }
});

// node_modules/@forge/bridge/out/view/view.js
var require_view = __commonJS({
  "node_modules/@forge/bridge/out/view/view.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.view = void 0;
    var submit_1 = require_submit();
    var close_1 = require_close();
    var refresh_1 = require_refresh();
    var createHistory_1 = require_createHistory();
    var getContext_1 = require_getContext();
    var changeWindowTitle_1 = require_changeWindowTitle();
    var theme_1 = require_theme();
    exports.view = {
      submit: submit_1.submit,
      close: close_1.close,
      refresh: refresh_1.refresh,
      createHistory: createHistory_1.createHistory,
      getContext: getContext_1.getContext,
      theme: theme_1.theme,
      changeWindowTitle: changeWindowTitle_1.changeWindowTitle
    };
  }
});

// node_modules/@forge/bridge/out/view/index.js
var require_view2 = __commonJS({
  "node_modules/@forge/bridge/out/view/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    tslib_1.__exportStar(require_view(), exports);
  }
});

// node_modules/@forge/bridge/out/router/router.js
var require_router = __commonJS({
  "node_modules/@forge/bridge/out/router/router.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.router = void 0;
    var bridge_1 = require_bridge();
    var callBridge = (0, bridge_1.getCallBridge)();
    var navigate = async (location) => {
      if (typeof location === "string") {
        return callBridge("navigate", { url: location, type: "same-tab" });
      } else {
        if (!(location === null || location === void 0 ? void 0 : location.target)) {
          throw new Error("target is required for navigation");
        }
        return callBridge("navigate", { ...location, type: "same-tab" });
      }
    };
    var open = async (location) => {
      if (typeof location === "string") {
        return callBridge("navigate", { url: location, type: "new-tab" });
      } else {
        if (!(location === null || location === void 0 ? void 0 : location.target)) {
          throw new Error("target is required for navigation");
        }
        return callBridge("navigate", { ...location, type: "new-tab" });
      }
    };
    var reload = async () => callBridge("reload");
    exports.router = {
      navigate,
      open,
      reload
    };
  }
});

// node_modules/@forge/bridge/out/router/index.js
var require_router2 = __commonJS({
  "node_modules/@forge/bridge/out/router/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    tslib_1.__exportStar(require_router(), exports);
  }
});

// node_modules/@forge/bridge/out/modal/modal.js
var require_modal = __commonJS({
  "node_modules/@forge/bridge/out/modal/modal.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.Modal = void 0;
    var bridge_1 = require_bridge();
    var errors_1 = require_errors();
    var callBridge = (0, bridge_1.getCallBridge)();
    var noop = () => {
    };
    var Modal = class {
      constructor(opts) {
        var _a, _b;
        this.resource = (opts === null || opts === void 0 ? void 0 : opts.resource) || null;
        this.onClose = (opts === null || opts === void 0 ? void 0 : opts.onClose) || noop;
        this.size = (opts === null || opts === void 0 ? void 0 : opts.size) || "medium";
        this.context = (opts === null || opts === void 0 ? void 0 : opts.context) || {};
        this.closeOnEscape = (_a = opts === null || opts === void 0 ? void 0 : opts.closeOnEscape) !== null && _a !== void 0 ? _a : true;
        this.closeOnOverlayClick = (_b = opts === null || opts === void 0 ? void 0 : opts.closeOnOverlayClick) !== null && _b !== void 0 ? _b : true;
      }
      async open() {
        try {
          const success = await callBridge("openModal", {
            resource: this.resource,
            onClose: this.onClose,
            size: this.size,
            context: this.context,
            closeOnEscape: this.closeOnEscape,
            closeOnOverlayClick: this.closeOnOverlayClick
          });
          if (success === false) {
            throw new errors_1.BridgeAPIError("Unable to open modal.");
          }
        } catch (err) {
          throw new errors_1.BridgeAPIError("Unable to open modal.");
        }
      }
    };
    exports.Modal = Modal;
  }
});

// node_modules/@forge/bridge/out/modal/index.js
var require_modal2 = __commonJS({
  "node_modules/@forge/bridge/out/modal/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    tslib_1.__exportStar(require_modal(), exports);
  }
});

// node_modules/@forge/bridge/out/utils/blobParser.js
var require_blobParser = __commonJS({
  "node_modules/@forge/bridge/out/utils/blobParser.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.blobToBase64 = exports.base64ToBlob = void 0;
    var base64ToBlob = (b64string, mimeType) => {
      if (!b64string) {
        return null;
      }
      const base64Data = b64string.includes(";base64") ? b64string.split(",")[1] : b64string;
      const byteCharacters = atob(base64Data);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      return new Blob([byteArray], { type: mimeType });
    };
    exports.base64ToBlob = base64ToBlob;
    var blobToBase64 = (blob) => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve(reader.result);
        };
        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    };
    exports.blobToBase64 = blobToBase64;
  }
});

// node_modules/@forge/bridge/out/fetch/fetch.js
var require_fetch = __commonJS({
  "node_modules/@forge/bridge/out/fetch/fetch.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.productFetchApi = void 0;
    var blobParser_1 = require_blobParser();
    var parseFormData = async (form) => {
      const parsed = {};
      for (const [key, value] of form.entries()) {
        if (key === "file") {
          const fileName = value.name;
          const fileType = value.type;
          parsed["file"] = await (0, blobParser_1.blobToBase64)(value);
          parsed["__fileName"] = fileName;
          parsed["__fileType"] = fileType;
        } else {
          parsed[key] = value;
        }
      }
      return JSON.stringify(parsed);
    };
    var parseRequest = async (init2) => {
      const isFormData = (init2 === null || init2 === void 0 ? void 0 : init2.body) instanceof FormData ? true : false;
      const requestBody = isFormData ? await parseFormData(init2 === null || init2 === void 0 ? void 0 : init2.body) : init2 === null || init2 === void 0 ? void 0 : init2.body;
      const req = new Request("", { body: requestBody, method: init2 === null || init2 === void 0 ? void 0 : init2.method, headers: init2 === null || init2 === void 0 ? void 0 : init2.headers });
      const headers = Object.fromEntries(req.headers.entries());
      const body = req.method !== "GET" ? await req.text() : null;
      return {
        body,
        headers: new Headers(headers),
        isMultipartFormData: isFormData
      };
    };
    var productFetchApi = (callBridge) => {
      const fetch2 = async (product, restPath, init2) => {
        const { body: requestBody, headers: requestHeaders, isMultipartFormData } = await parseRequest(init2);
        if (!requestHeaders.has("X-Atlassian-Token")) {
          requestHeaders.set("X-Atlassian-Token", "no-check");
        }
        const fetchPayload = {
          product,
          restPath,
          fetchRequestInit: {
            ...init2,
            body: requestBody,
            headers: [...requestHeaders.entries()]
          },
          isMultipartFormData
        };
        const { body, headers, statusText, status, isAttachment } = await callBridge("fetchProduct", fetchPayload);
        const responseBody = isAttachment ? (0, blobParser_1.base64ToBlob)(body, headers["content-type"]) : body;
        return new Response(responseBody || null, { headers, status, statusText });
      };
      return {
        requestConfluence: (restPath, fetchOptions) => fetch2("confluence", restPath, fetchOptions),
        requestJira: (restPath, fetchOptions) => fetch2("jira", restPath, fetchOptions),
        requestBitbucket: (restPath, fetchOptions) => fetch2("bitbucket", restPath, fetchOptions)
      };
    };
    exports.productFetchApi = productFetchApi;
  }
});

// node_modules/@forge/bridge/out/fetch/index.js
var require_fetch2 = __commonJS({
  "node_modules/@forge/bridge/out/fetch/index.js"(exports) {
    "use strict";
    var _a;
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.requestBitbucket = exports.requestJira = exports.requestConfluence = void 0;
    var bridge_1 = require_bridge();
    var fetch_1 = require_fetch();
    _a = (0, fetch_1.productFetchApi)((0, bridge_1.getCallBridge)()), exports.requestConfluence = _a.requestConfluence, exports.requestJira = _a.requestJira, exports.requestBitbucket = _a.requestBitbucket;
  }
});

// node_modules/@forge/bridge/out/flag/flag.js
var require_flag = __commonJS({
  "node_modules/@forge/bridge/out/flag/flag.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.showFlag = void 0;
    var bridge_1 = require_bridge();
    var errors_1 = require_errors();
    var callBridge = (0, bridge_1.getCallBridge)();
    var showFlag = (options) => {
      var _a;
      if (!options.id) {
        throw new errors_1.BridgeAPIError('"id" must be defined in flag options');
      }
      const result = callBridge("showFlag", {
        ...options,
        type: (_a = options.type) !== null && _a !== void 0 ? _a : "info"
      });
      return {
        close: async () => {
          await result;
          return callBridge("closeFlag", { id: options.id });
        }
      };
    };
    exports.showFlag = showFlag;
  }
});

// node_modules/@forge/bridge/out/flag/index.js
var require_flag2 = __commonJS({
  "node_modules/@forge/bridge/out/flag/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.showFlag = void 0;
    var flag_1 = require_flag();
    Object.defineProperty(exports, "showFlag", { enumerable: true, get: function() {
      return flag_1.showFlag;
    } });
  }
});

// node_modules/@forge/bridge/out/events/events.js
var require_events = __commonJS({
  "node_modules/@forge/bridge/out/events/events.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.events = void 0;
    var bridge_1 = require_bridge();
    var callBridge = (0, bridge_1.getCallBridge)();
    var emit = (event, payload) => {
      return callBridge("emit", { event, payload });
    };
    var on = (event, callback) => {
      return callBridge("on", { event, callback });
    };
    exports.events = {
      emit,
      on
    };
  }
});

// node_modules/@forge/bridge/out/events/index.js
var require_events2 = __commonJS({
  "node_modules/@forge/bridge/out/events/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    tslib_1.__exportStar(require_events(), exports);
  }
});

// node_modules/@forge/bridge/out/i18n/index.js
var require_i18n = __commonJS({
  "node_modules/@forge/bridge/out/i18n/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.createTranslationFunction = exports.getTranslations = exports.resetTranslationsCache = void 0;
    var i18n_1 = require_out();
    var view_1 = require_view2();
    var frontendResourcesAccessor = {
      getI18nInfoConfig: async () => {
        const resp = await fetch(`./${i18n_1.I18N_BUNDLE_FOLDER_NAME}/${i18n_1.I18N_INFO_FILE_NAME}`);
        if (!resp.ok) {
          throw new Error("Failed to get i18n info config: " + resp.statusText);
        }
        const info = await resp.json();
        return info.config;
      },
      getTranslationResource: async (locale) => {
        const resp = await fetch(`./${i18n_1.I18N_BUNDLE_FOLDER_NAME}/${locale}.json`);
        if (!resp.ok) {
          throw new Error(`Failed to get translation resource for locale: ${locale}`);
        }
        return resp.json();
      }
    };
    var translationsGetter = new i18n_1.TranslationsGetter(frontendResourcesAccessor);
    var resetTranslationsCache = () => {
      translationsGetter.reset();
    };
    exports.resetTranslationsCache = resetTranslationsCache;
    var getTranslations = async (locale = null, options = {
      fallback: true
    }) => {
      let targetLocale = locale;
      if (!targetLocale) {
        const context = await view_1.view.getContext();
        targetLocale = context.locale;
      }
      return await translationsGetter.getTranslations(targetLocale, options);
    };
    exports.getTranslations = getTranslations;
    var createTranslationFunction = async (locale = null) => {
      let targetLocale = locale;
      if (!targetLocale) {
        const context = await view_1.view.getContext();
        targetLocale = context.locale;
      }
      const translator = new i18n_1.Translator(targetLocale, translationsGetter);
      await translator.init();
      return (i18nKey, defaultValue) => {
        var _a, _b;
        return (_b = (_a = translator.translate(i18nKey)) !== null && _a !== void 0 ? _a : defaultValue) !== null && _b !== void 0 ? _b : i18nKey;
      };
    };
    exports.createTranslationFunction = createTranslationFunction;
  }
});

// node_modules/@forge/bridge/out/index.js
var require_out2 = __commonJS({
  "node_modules/@forge/bridge/out/index.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.i18n = exports.NavigationTarget = void 0;
    var tslib_1 = (init_tslib_es6(), __toCommonJS(tslib_es6_exports));
    var targets_1 = require_targets();
    Object.defineProperty(exports, "NavigationTarget", { enumerable: true, get: function() {
      return targets_1.NavigationTarget;
    } });
    tslib_1.__exportStar(require_invoke2(), exports);
    tslib_1.__exportStar(require_invoke_remote2(), exports);
    tslib_1.__exportStar(require_view2(), exports);
    tslib_1.__exportStar(require_router2(), exports);
    tslib_1.__exportStar(require_modal2(), exports);
    tslib_1.__exportStar(require_fetch2(), exports);
    tslib_1.__exportStar(require_flag2(), exports);
    tslib_1.__exportStar(require_events2(), exports);
    exports.i18n = tslib_1.__importStar(require_i18n());
  }
});

// src/lib/scoring.js
var LINK_DEFS = [
  { id: "requirement", label: "Requirement", hint: "What must be true, and where it is written" },
  { id: "decision", label: "Decision of record", hint: "The authoritative why, with an owner and a date" },
  { id: "implementation", label: "Implementation", hint: "Code, pull request, build and accountable owner" },
  { id: "verification", label: "Verification", hint: "Evidence that is newer than the change it verifies" },
  { id: "risk", label: "Risk & impact", hint: "Hazard, severity and impact assessment" },
  { id: "approval", label: "Approval", hint: "Named, currently-active approver and a recorded statement" }
];
var STANDARDS = {
  GENERIC: {
    label: "Generic quality system",
    weights: { requirement: 15, decision: 20, implementation: 15, verification: 20, risk: 15, approval: 15 },
    riskLabel: "Impact assessment"
  },
  ISO13485: {
    label: "ISO 13485 - Medical devices",
    weights: { requirement: 14, decision: 18, implementation: 10, verification: 22, risk: 18, approval: 18 },
    riskLabel: "Design risk (ISO 14971)"
  },
  IEC62304: {
    label: "IEC 62304 - Medical device software",
    weights: { requirement: 14, decision: 16, implementation: 18, verification: 24, risk: 12, approval: 16 },
    riskLabel: "Software risk control"
  },
  ISO26262: {
    label: "ISO 26262 - Automotive functional safety",
    weights: { requirement: 14, decision: 18, implementation: 10, verification: 20, risk: 24, approval: 14 },
    riskLabel: "ASIL / hazard analysis"
  },
  CFR21: {
    label: "21 CFR Part 11 - Electronic records",
    weights: { requirement: 14, decision: 18, implementation: 12, verification: 18, risk: 12, approval: 26 },
    riskLabel: "Record impact assessment"
  }
};
var STATUS_FACTOR = { verified: 1, weak: 0.5, stale: 0.15, missing: 0 };
var SEVERITY_RANK = { critical: 0, high: 1, medium: 2, low: 3 };
function normaliseStandard(value) {
  const key = String(value || "GENERIC").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (STANDARDS[key]) return key;
  if (key === "ISO134852016" || key === "ISO13485") return "ISO13485";
  if (key === "21CFRPART11" || key === "PART11" || key === "CFR21PART11") return "CFR21";
  return "GENERIC";
}
function isIso(v) {
  return typeof v === "string" && !Number.isNaN(Date.parse(v));
}
function olderThan(candidate, baseline) {
  return isIso(candidate) && isIso(baseline) && Date.parse(candidate) < Date.parse(baseline);
}
function fmtDate(v) {
  if (!isIso(v)) return "unknown date";
  return new Date(v).toISOString().slice(0, 10);
}
function evaluateLinks(ctx, standard) {
  const cfg = STANDARDS[standard];
  const updatedAt = ctx.updatedAt;
  const labels = (ctx.labels || []).map((l) => String(l).toLowerCase());
  const out = [];
  {
    const req = ctx.requirement;
    const mentioned = labels.some((l) => /^(req|requirement|sr-|srs-|prd)/.test(l)) || (ctx.comments || []).some((c) => /requirement|specification|shall /i.test(c.body || ""));
    let status = "missing";
    let evidence2 = req?.url || null;
    let detail;
    let fix;
    if (req && req.id) {
      status = "verified";
      detail = `Linked requirement ${req.title || req.id}${req.source ? ` from ${req.source}` : ""}.`;
    } else if (mentioned) {
      status = "weak";
      detail = "A requirement is mentioned in a label or comment but no requirement object is linked.";
      fix = "Link the requirement record to this work item so it can be traced by an auditor.";
    } else {
      detail = "No requirement is linked to this work item.";
      fix = "Add the originating requirement (Confluence specification, DOORS item or equivalent) as a linked object.";
    }
    out.push({ id: "requirement", label: LINK_DEFS[0].label, hint: LINK_DEFS[0].hint, weight: cfg.weights.requirement, status, evidence: evidence2, detail, fix: fix || null });
  }
  {
    const dec = ctx.decision;
    let status = "missing";
    let detail;
    let fix;
    let evidence2 = dec?.url || null;
    if (!dec || !dec.id) {
      detail = "There is no decision of record for this work item.";
      fix = "Record the authoritative decision document and the person who made it.";
    } else if (dec.supersededBy) {
      status = "stale";
      detail = `Decision ${dec.title || dec.id} was superseded by ${dec.supersededBy} on ${fmtDate(dec.supersededAt)}. Work may still be executing the old rule.`;
      fix = `Re-review this item against ${dec.supersededBy} and re-record the decision of record.`;
    } else if (!dec.decidedBy || !isIso(dec.decidedAt)) {
      status = "weak";
      detail = `Decision ${dec.title || dec.id} exists but is missing ${!dec.decidedBy ? "an owner" : "a decision date"}.`;
      fix = "Capture the decision maker and date so the record is attributable.";
    } else {
      status = "verified";
      detail = `${dec.title || dec.id} decided by ${dec.decidedBy} on ${fmtDate(dec.decidedAt)}.`;
    }
    out.push({ id: "decision", label: LINK_DEFS[1].label, hint: LINK_DEFS[1].hint, weight: cfg.weights.decision, status, evidence: evidence2, detail, fix: fix || null });
  }
  {
    const impl = ctx.implementation || {};
    const hasCode = Boolean(impl.pr?.url || impl.commit || impl.branch || impl.build?.url);
    const hasOwner = Boolean(ctx.assignee?.displayName || ctx.assignee?.accountId);
    let status = "missing";
    let detail;
    let fix;
    let evidence2 = impl.pr?.url || impl.build?.url || null;
    if (hasCode && hasOwner) {
      status = "verified";
      detail = `${impl.pr?.title || "Implementation"} is connected to ${ctx.assignee?.displayName || "an accountable owner"}.`;
    } else if (hasCode || hasOwner) {
      status = "weak";
      detail = hasCode ? "Implementation artefacts are linked, but no accountable owner is assigned." : "An owner is assigned, but no implementation artefact (PR, commit or build) is linked.";
      fix = hasCode ? "Assign an accountable owner to this work item." : "Link the pull request or build that implements this work.";
    } else {
      detail = "Neither an implementation artefact nor an accountable owner is recorded.";
      fix = "Link the pull request and assign an owner before verification.";
    }
    out.push({ id: "implementation", label: LINK_DEFS[2].label, hint: LINK_DEFS[2].hint, weight: cfg.weights.implementation, status, evidence: evidence2, detail, fix: fix || null });
  }
  {
    const evidence2 = Array.isArray(ctx.verification) ? ctx.verification : [];
    const latest = [...evidence2].sort((a, b) => (Date.parse(b.recordedAt || 0) || 0) - (Date.parse(a.recordedAt || 0) || 0))[0];
    let status = "missing";
    let detail;
    let fix;
    let url = latest?.url || null;
    if (!latest) {
      detail = "No verification evidence is attached.";
      fix = "Attach the test run, validation report or signed verification record.";
    } else if (olderThan(latest.recordedAt, updatedAt)) {
      status = "stale";
      detail = `Verification ${latest.title || latest.id} was recorded on ${fmtDate(latest.recordedAt)}, before the work item changed on ${fmtDate(updatedAt)}.`;
      fix = "Re-run verification against the current implementation and attach the new result.";
    } else if (latest.result && !/^(pass|passed|success|approved|ok)$/i.test(latest.result)) {
      status = "weak";
      detail = `Verification ${latest.title || latest.id} is current but reports result "${latest.result}".`;
      fix = "Resolve the failing verification and attach a passing result.";
    } else if (!isIso(latest.recordedAt)) {
      status = "weak";
      detail = `Verification ${latest.title || latest.id} has no reliable timestamp, so freshness cannot be proven.`;
      fix = "Record the verification with an explicit timestamp.";
    } else {
      status = "verified";
      detail = `${latest.title || latest.id} recorded ${fmtDate(latest.recordedAt)} (${latest.result || "pass"}), after the last change.`;
    }
    out.push({ id: "verification", label: LINK_DEFS[3].label, hint: LINK_DEFS[3].hint, weight: cfg.weights.verification, status, evidence: url, detail, fix: fix || null, count: evidence2.length });
  }
  {
    const risk = ctx.risk;
    let status = "missing";
    let detail;
    let fix;
    if (!risk || !risk.id) {
      detail = `No ${cfg.riskLabel.toLowerCase()} is linked.`;
      fix = `Link the ${cfg.riskLabel.toLowerCase()} and record its severity.`;
    } else if (olderThan(risk.assessedAt, updatedAt)) {
      status = "stale";
      detail = `${risk.title || risk.id} was assessed on ${fmtDate(risk.assessedAt)}, before the work item changed on ${fmtDate(updatedAt)}.`;
      fix = "Re-assess the risk against the current implementation.";
    } else if (!risk.severity) {
      status = "weak";
      detail = `${risk.title || risk.id} is linked but has no severity rating.`;
      fix = "Record the severity / ASIL / risk class so the item can be prioritised.";
    } else {
      status = "verified";
      detail = `${risk.title || risk.id} (${risk.severity}) assessed ${fmtDate(risk.assessedAt)}.`;
    }
    out.push({ id: "risk", label: cfg.riskLabel, hint: LINK_DEFS[4].hint, weight: cfg.weights.risk, status, evidence: risk?.url || null, detail, fix: fix || null });
  }
  {
    const app = ctx.approval;
    let status = "missing";
    let detail;
    let fix;
    if (!app || !app.approver) {
      detail = "No named approval is recorded.";
      fix = "Capture the approver and the exact statement that was approved.";
    } else if (app.active === false) {
      status = "stale";
      detail = `Approver ${app.approver} is no longer active on the team; the approval may no longer be attributable.`;
      fix = "Obtain a fresh approval from a currently active approver.";
    } else if (olderThan(app.recordedAt, updatedAt)) {
      status = "stale";
      detail = `Approval by ${app.approver} was recorded on ${fmtDate(app.recordedAt)}, before the work item changed on ${fmtDate(updatedAt)}.`;
      fix = "Re-approve the current revision of the work item.";
    } else if (!app.statement) {
      status = "weak";
      detail = `Approval by ${app.approver} has no recorded scope or statement.`;
      fix = "Record exactly what was approved (revision, scope, date).";
    } else {
      status = "verified";
      detail = `Approved by ${app.approver} on ${fmtDate(app.recordedAt)}: ${app.statement}.`;
    }
    out.push({ id: "approval", label: LINK_DEFS[5].label, hint: LINK_DEFS[5].hint, weight: cfg.weights.approval, status, evidence: null, detail, fix: fix || null });
  }
  return out;
}
function buildGaps(links, ctx) {
  const severityFor = (id, status) => {
    if (status === "stale") return id === "decision" || id === "approval" ? "critical" : "high";
    if (status === "missing") return ["decision", "verification", "approval"].includes(id) ? "high" : "medium";
    return "low";
  };
  const ownerFor = (id) => ({
    requirement: "Product owner",
    decision: "System architect / decision maker",
    implementation: "Assigned engineer",
    verification: "Verification & validation lead",
    risk: "Risk / safety engineer",
    approval: "Quality approver"
  })[id];
  return links.filter((l) => l.status !== "verified").map((l) => ({
    linkId: l.id,
    linkLabel: l.label,
    status: l.status,
    severity: severityFor(l.id, l.status),
    message: l.detail,
    fix: l.fix,
    owner: ownerFor(l.id)
  })).sort((a, b) => SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity]);
}
function buildDrift(ctx, links) {
  const events = [];
  const d = ctx.decision;
  if (d?.supersededBy) {
    events.push({ type: "superseded-decision", at: d.supersededAt || null, detail: `${d.title || d.id} superseded by ${d.supersededBy}.` });
  }
  const staleVerif = links.find((l) => l.id === "verification" && l.status === "stale");
  if (staleVerif) {
    events.push({ type: "stale-evidence", at: ctx.updatedAt || null, detail: staleVerif.detail });
  }
  const staleApproval = links.find((l) => l.id === "approval" && l.status === "stale");
  if (staleApproval) {
    events.push({ type: "stale-approval", at: ctx.updatedAt || null, detail: staleApproval.detail });
  }
  if (!ctx.assignee && !["Done", "Closed", "Resolved"].includes(ctx.status)) {
    events.push({ type: "unowned-work", at: ctx.updatedAt || null, detail: "Active work item has no accountable owner." });
  }
  return events;
}
function scoreContext(ctx, options = {}) {
  if (!ctx || !ctx.issueKey) throw new Error("scoreContext: ctx.issueKey is required");
  const standard = normaliseStandard(options.standard);
  const links = evaluateLinks(ctx, standard);
  let raw = 0;
  for (const link of links) raw += link.weight * STATUS_FACTOR[link.status];
  const penalties = [];
  const applyPenalty = (condition, points, type, detail) => {
    if (condition) {
      raw -= points;
      penalties.push({ type, points, detail });
    }
  };
  applyPenalty(Boolean(ctx.decision?.supersededBy), 8, "superseded-decision", "Work is still justified by a superseded decision.");
  applyPenalty(Boolean(ctx.approval?.active === false), 4, "inactive-approver", "Approver is no longer active.");
  applyPenalty(!ctx.goal?.id, 2, "no-goal-link", "Work item is not connected to a team goal or objective.");
  const score = Math.max(0, Math.min(100, Math.round(raw)));
  const grade = score >= 85 ? "A" : score >= 70 ? "B" : score >= 50 ? "C" : "D";
  const gaps = buildGaps(links, ctx);
  const drift = buildDrift(ctx, links);
  const criticalLinks = ["decision", "verification", "approval"];
  const blocking = gaps.filter((g) => g.severity === "critical" || g.status === "stale" || (g.status === "missing" || g.status === "weak") && criticalLinks.includes(g.linkId));
  return {
    issueKey: ctx.issueKey,
    summary: ctx.summary || ctx.issueKey,
    status: ctx.status || "Unknown",
    standard,
    standardLabel: STANDARDS[standard].label,
    score,
    grade,
    auditReady: score >= 85 && blocking.length === 0,
    links,
    gaps,
    drift,
    penalties,
    blockingCount: blocking.length,
    assessedAt: options.now || (/* @__PURE__ */ new Date()).toISOString(),
    goal: ctx.goal || null,
    graph: ctx.graph || { status: "unknown", sources: [], nodes: 0 },
    evidenceCount: Array.isArray(ctx.verification) ? ctx.verification.length : 0
  };
}
function scoreProject(records2, options = {}) {
  const standard = normaliseStandard(options.standard);
  const items = records2.map((r) => scoreContext(r, options));
  const total = items.length;
  const ready = items.filter((i) => i.auditReady).length;
  const avg = total ? Math.round(items.reduce((s, i) => s + i.score, 0) / total) : 0;
  const gaps = items.reduce((s, i) => s + i.gaps.length, 0);
  const drift = items.reduce((s, i) => s + i.drift.length, 0);
  const distribution = { A: 0, B: 0, C: 0, D: 0 };
  items.forEach((i) => {
    distribution[i.grade] += 1;
  });
  return {
    standard,
    standardLabel: STANDARDS[standard].label,
    total,
    auditReady: ready,
    auditReadyPct: total ? Math.round(ready / total * 100) : 0,
    averageScore: avg,
    openGaps: gaps,
    driftEvents: drift,
    distribution,
    items: items.sort((a, b) => a.score - b.score),
    generatedAt: options.now || (/* @__PURE__ */ new Date()).toISOString()
  };
}
function traceabilityMatrix(items, options = {}) {
  const standard = normaliseStandard(options.standard);
  const columns = [
    "Issue key",
    "Summary",
    "Status",
    "Score",
    "Grade",
    "Audit ready",
    "Requirement",
    "Decision of record",
    "Implementation",
    "Verification",
    STANDARDS[standard].riskLabel,
    "Approval",
    "Open gaps",
    "Standard"
  ];
  const rows = items.map((item) => {
    const byId = Object.fromEntries(item.links.map((l) => [l.id, l]));
    const cell = (id) => {
      const l = byId[id];
      if (!l) return "";
      return `${l.status.toUpperCase()}${l.evidence ? ` | ${l.evidence}` : ""}`;
    };
    return [
      item.issueKey,
      item.summary,
      item.status,
      item.score,
      item.grade,
      item.auditReady ? "YES" : "NO",
      cell("requirement"),
      cell("decision"),
      cell("implementation"),
      cell("verification"),
      cell("risk"),
      cell("approval"),
      item.gaps.length,
      standard
    ];
  });
  const csv = [columns, ...rows].map((row) => row.map((v) => `"${String(v ?? "").replace(/"/g, '""')}"`).join(",")).join("\n");
  return { columns, rows, csv, standard };
}
function buildAuditPack(records2, options = {}) {
  const standard = normaliseStandard(options.standard);
  const board = scoreProject(records2, options);
  const matrix = traceabilityMatrix(board.items, { standard });
  const blocking = board.items.filter((i) => i.blockingCount > 0).map((i) => ({
    issueKey: i.issueKey,
    score: i.score,
    gaps: i.gaps.filter((g) => g.severity !== "low").map((g) => ({ link: g.linkLabel, status: g.status, severity: g.severity, fix: g.fix })),
    owner: i.gaps[0]?.owner || "Unassigned"
  }));
  return {
    title: `Threadline audit pack - ${options.projectKey || "project"} - ${standard}`,
    standard,
    standardLabel: STANDARDS[standard].label,
    generatedAt: board.generatedAt,
    scope: `All work items scanned in ${options.projectKey || "the requested project"}`,
    executiveSummary: {
      itemsScanned: board.total,
      auditReady: board.auditReady,
      auditReadyPct: board.auditReadyPct,
      averageContextConfidence: board.averageScore,
      openGaps: board.openGaps,
      driftEvents: board.driftEvents,
      blockingItems: blocking.length
    },
    coverage: board.distribution,
    matrix,
    blocking,
    driftRegister: board.items.flatMap((i) => i.drift.map((d) => ({ issueKey: i.issueKey, ...d }))),
    disclaimer: "Evidence assembled from linked sources. This pack is not a certification, a legal sign-off, or a regulated electronic signature."
  };
}
function explainDecisionHistory(record) {
  const timeline = [];
  if (record.createdAt) timeline.push({ at: record.createdAt, type: "created", title: `${record.issueKey} created`, detail: record.summary });
  if (record.requirement?.id) {
    timeline.push({ at: record.createdAt || null, type: "requirement", title: `Requirement ${record.requirement.id}`, detail: record.requirement.title || record.requirement.id, url: record.requirement.url || null });
  }
  if (record.decision?.id) {
    timeline.push({
      at: record.decision.decidedAt || null,
      type: "decision",
      title: record.decision.title || record.decision.id,
      detail: record.decision.rationale || `Decided by ${record.decision.decidedBy || "an unrecorded owner"}.`,
      by: record.decision.decidedBy || null,
      url: record.decision.url || null,
      supersededBy: record.decision.supersededBy || null
    });
  }
  if (record.decision?.supersededBy) {
    timeline.push({
      at: record.decision.supersededAt || null,
      type: "superseded",
      title: `${record.decision.id} superseded by ${record.decision.supersededBy}`,
      detail: "The authoritative rationale changed. Work executed against the old decision must be re-reviewed.",
      severity: "critical"
    });
  }
  if (record.implementation?.pr?.url) {
    timeline.push({ at: null, type: "implementation", title: "Implementation linked", detail: record.implementation.pr.title || record.implementation.pr.url, url: record.implementation.pr.url });
  }
  for (const ev of record.verification || []) {
    timeline.push({ at: ev.recordedAt || null, type: "verification", title: ev.title || ev.id, detail: `Result: ${ev.result || "unrecorded"}`, url: ev.url || null, severity: /fail|error/i.test(ev.result || "") ? "high" : void 0 });
  }
  if (record.risk?.id) {
    timeline.push({ at: record.risk.assessedAt || null, type: "risk", title: record.risk.title || record.risk.id, detail: `Severity: ${record.risk.severity || "unrated"}`, url: record.risk.url || null });
  }
  if (record.approval?.approver) {
    timeline.push({ at: record.approval.recordedAt || null, type: "approval", title: `Approved by ${record.approval.approver}`, detail: record.approval.statement || "No approval statement recorded.", active: record.approval.active !== false });
  }
  for (const c of record.comments || []) {
    timeline.push({ at: c.created || null, type: "comment", title: c.author || "Comment", detail: c.body || "" });
  }
  if (record.updatedAt) timeline.push({ at: record.updatedAt, type: "change", title: "Last issue change", detail: "Evidence older than this timestamp is stale." });
  timeline.sort((a, b) => (Date.parse(a.at || 0) || 0) - (Date.parse(b.at || 0) || 0));
  return {
    issueKey: record.issueKey,
    summary: record.summary,
    requirement: record.requirement || null,
    decision: record.decision || null,
    superseded: Boolean(record.decision?.supersededBy),
    goal: record.goal || null,
    timeline,
    narrative: buildNarrative(record)
  };
}
function buildNarrative(record) {
  const parts = [];
  if (record.requirement?.id) parts.push(`${record.issueKey} implements ${record.requirement.id}${record.requirement.title ? ` (${record.requirement.title})` : ""}.`);
  else parts.push(`${record.issueKey} has no linked requirement, so its purpose cannot be traced.`);
  if (record.decision?.id) {
    parts.push(`The recorded justification was ${record.decision.title || record.decision.id}${record.decision.decidedBy ? `, decided by ${record.decision.decidedBy}` : ""}${record.decision.decidedAt ? ` on ${record.decision.decidedAt.slice(0, 10)}` : ""}.`);
    if (record.decision.rationale) parts.push(record.decision.rationale);
    if (record.decision.supersededBy) parts.push(`IMPORTANT: that decision was superseded by ${record.decision.supersededBy}; work may still be executing the old rule.`);
  } else {
    parts.push('There is no decision of record, so the "why" behind this work is undocumented.');
  }
  if (record.verification?.length) parts.push(`Verification on file: ${record.verification.map((v) => v.id || v.title).join(", ")}.`);
  else parts.push("No verification evidence is attached.");
  return parts.join(" ");
}
function supersededDecisions(records2) {
  return records2.filter((r) => r.decision?.supersededBy).map((r) => ({
    issueKey: r.issueKey,
    summary: r.summary,
    decision: r.decision.id,
    decisionTitle: r.decision.title || r.decision.id,
    supersededBy: r.decision.supersededBy,
    supersededAt: r.decision.supersededAt || null,
    decidedBy: r.decision.decidedBy || null,
    severity: "critical",
    recommendedAction: `Re-review ${r.issueKey} against ${r.decision.supersededBy}, re-run verification and re-record the decision of record.`
  }));
}

// demo/data.mjs
var PROJECT = {
  key: "MED",
  name: "Aurora Infusion Pump",
  description: "Class IIb infusion pump - design assurance project",
  defaultStandard: "IEC62304",
  site: "aurora-quality.atlassian.net"
};
var page = (id) => `https://aurora-quality.atlassian.net/wiki/spaces/MED/pages/${id}`;
var DECISIONS = {
  "DEC-087": {
    id: "DEC-087",
    title: "DEC-087 - Fail-safe timeout set to 1.5s",
    url: page("487001/DEC-087"),
    decidedAt: "2025-11-14T10:20:00Z",
    decidedBy: "Dr. Priya Raghunathan",
    supersededBy: "DEC-114",
    supersededAt: "2026-10-02T09:15:00Z",
    rationale: "Initial timeout chosen from bench testing on pump revision B.",
    source: "Teamwork Graph / Confluence"
  },
  "DEC-114": {
    id: "DEC-114",
    title: "DEC-114 - Adaptive timeout with sensor confidence",
    url: page("487114/DEC-114"),
    decidedAt: "2026-10-02T09:15:00Z",
    decidedBy: "Dr. Priya Raghunathan",
    supersededBy: null,
    rationale: "Bench testing at 4C showed fixed timeout causes false occlusion alarms; timeout now scales with sensor confidence.",
    source: "Teamwork Graph / Confluence"
  },
  "DEC-062": {
    id: "DEC-062",
    title: "DEC-062 - Dose calculation in fixed-point arithmetic",
    url: page("486062/DEC-062"),
    decidedAt: "2025-08-03T14:00:00Z",
    decidedBy: "Marcus Lind",
    supersededBy: null,
    rationale: "Floating point rounding was non-deterministic across MCU revisions.",
    source: "Teamwork Graph / Confluence"
  },
  "DEC-131": {
    id: "DEC-131",
    title: "DEC-131 - AES-256-GCM for telemetry",
    url: page("487131/DEC-131"),
    decidedAt: "2026-05-19T11:30:00Z",
    decidedBy: "Elena Voss",
    supersededBy: null,
    rationale: "Aligns with the updated security baseline for connected devices.",
    source: "Teamwork Graph / Confluence"
  }
};
var evidence = (id, title, url, type, recordedAt, result = "pass") => ({ id, title, url, type, recordedAt, result });
var DEMO_RECORDS = [
  {
    issueKey: "MED-142",
    summary: "Fail-safe timeout on occlusion alarm",
    status: "In Progress",
    priority: "Highest",
    severity: "Critical",
    createdAt: "2026-01-12T09:00:00Z",
    updatedAt: "2026-10-21T16:40:00Z",
    assignee: { displayName: "Sam Okafor", accountId: "5fb4febc001", active: true },
    labels: ["safety-critical", "req-OC-17", "iec62304"],
    requirement: { id: "SRS-OC-17", title: "SRS-OC-17 Occlusion detection shall fail safe", url: page("481017/SRS-OC-17"), source: "Teamwork Graph / Confluence" },
    decision: DECISIONS["DEC-087"],
    implementation: { pr: { url: "https://bitbucket.org/aurora/pump-fw/pull-requests/882", title: "PR-882 occlusion timeout" }, commit: "9f2c1ab", branch: "feature/occlusion-timeout" },
    verification: [evidence("VAL-288", "VAL-288 Occlusion bench test rev B", "https://ci.aurora.internal/runs/VAL-288", "validation", "2026-02-03T08:00:00Z")],
    risk: { id: "HAZ-09", title: "HAZ-09 Delayed occlusion detection", url: page("480909/HAZ-09"), severity: "ASIL-D / intolerable", assessedAt: "2026-01-30T12:00:00Z" },
    approval: { approver: "Dr. Priya Raghunathan", accountId: "5fb4febc099", recordedAt: "2026-02-05T09:00:00Z", statement: "Approved rev B occlusion behaviour", active: false },
    comments: [
      { author: "Sam Okafor", created: "2026-10-21T16:40:00Z", body: "Reworked the timeout state machine after the low-temperature bench failure." },
      { author: "Quality Bot", created: "2026-10-22T07:00:00Z", body: "Validation VAL-288 predates this change. Re-verification required." }
    ],
    goal: { id: "GOAL-2026-3", title: "Reduce false occlusion alarms by 60%", url: "https://aurora-quality.atlassian.net/jira/core/projects/MED/goals/3" },
    graph: { status: "connected", sources: ["Jira REST", "Teamwork Graph (12 nodes)", "Forge registry"], nodes: 12 }
  },
  {
    issueKey: "MED-118",
    summary: "Dose calculation unit - fixed point verification",
    status: "Done",
    priority: "Highest",
    severity: "Critical",
    createdAt: "2025-08-01T09:00:00Z",
    updatedAt: "2026-09-04T10:00:00Z",
    assignee: { displayName: "Marcus Lind", accountId: "5fb4febc002", active: true },
    labels: ["safety-critical", "req-DO-04"],
    requirement: { id: "SRS-DO-04", title: "SRS-DO-04 Dose accuracy +/- 2%", url: page("481004/SRS-DO-04"), source: "Teamwork Graph / Confluence" },
    decision: DECISIONS["DEC-062"],
    implementation: { pr: { url: "https://bitbucket.org/aurora/pump-fw/pull-requests/714", title: "PR-714 fixed point dose" }, commit: "a71b0e2" },
    verification: [
      evidence("UT-1102", "UT-1102 dose unit tests", "https://ci.aurora.internal/runs/UT-1102", "unit-test", "2026-09-05T08:00:00Z"),
      evidence("VAL-301", "VAL-301 dose accuracy clinical sim", "https://ci.aurora.internal/runs/VAL-301", "validation", "2026-09-06T14:00:00Z")
    ],
    risk: { id: "HAZ-02", title: "HAZ-02 Over-infusion", url: page("480902/HAZ-02"), severity: "Critical", assessedAt: "2026-09-05T10:00:00Z" },
    approval: { approver: "Hannah Wu", accountId: "5fb4febc098", recordedAt: "2026-09-08T09:00:00Z", statement: "Approved verification report VAL-301 rev C", active: true },
    comments: [{ author: "Hannah Wu", created: "2026-09-08T09:00:00Z", body: "Traceability complete for the design review." }],
    goal: { id: "GOAL-2026-1", title: "Zero dose-accuracy field escapes", url: "https://aurora-quality.atlassian.net/jira/core/projects/MED/goals/1" },
    graph: { status: "connected", sources: ["Jira REST", "Teamwork Graph (15 nodes)", "Forge registry"], nodes: 15 }
  },
  {
    issueKey: "MED-201",
    summary: "Battery telemetry encryption at rest",
    status: "In Progress",
    priority: "High",
    severity: "Major",
    createdAt: "2026-04-02T09:00:00Z",
    updatedAt: "2026-10-30T11:00:00Z",
    assignee: { displayName: "Elena Voss", accountId: "5fb4febc003", active: true },
    labels: ["security", "req-SEC-08"],
    requirement: { id: "SRS-SEC-08", title: "SRS-SEC-08 Telemetry confidentiality", url: page("481008/SRS-SEC-08"), source: "Teamwork Graph / Confluence" },
    decision: DECISIONS["DEC-131"],
    implementation: { pr: { url: "https://bitbucket.org/aurora/pump-fw/pull-requests/903", title: "PR-903 telemetry encryption" } },
    verification: [],
    risk: { id: "HAZ-21", title: "HAZ-21 Telemetry data disclosure", url: page("480921/HAZ-21"), severity: "Major", assessedAt: "2026-10-28T10:00:00Z" },
    approval: null,
    comments: [{ author: "Elena Voss", created: "2026-10-30T11:00:00Z", body: "Implementation done; penetration test is scheduled for next sprint." }],
    goal: { id: "GOAL-2026-2", title: "Pass connected-device security baseline", url: "https://aurora-quality.atlassian.net/jira/core/projects/MED/goals/2" },
    graph: { status: "connected", sources: ["Jira REST", "Teamwork Graph (9 nodes)", "Forge registry"], nodes: 9 }
  },
  {
    issueKey: "MED-207",
    summary: "Alarm escalation matrix for ward staff",
    status: "In Review",
    priority: "High",
    severity: "Major",
    createdAt: "2026-06-11T09:00:00Z",
    updatedAt: "2026-10-11T13:00:00Z",
    assignee: { displayName: "Nadia Rahman", accountId: "5fb4febc004", active: true },
    labels: ["req-ALM-12"],
    requirement: { id: "SRS-ALM-12", title: "SRS-ALM-12 Alarm escalation", url: page("481012/SRS-ALM-12"), source: "Teamwork Graph / Confluence" },
    decision: { id: "DEC-104", title: "DEC-104 Three-tier escalation", url: page("487104/DEC-104"), decidedAt: "2026-06-20T10:00:00Z", decidedBy: "Nadia Rahman", supersededBy: null },
    implementation: { pr: { url: "https://bitbucket.org/aurora/pump-fw/pull-requests/871", title: "PR-871 escalation" } },
    verification: [evidence("IT-440", "IT-440 escalation integration", "https://ci.aurora.internal/runs/IT-440", "integration-test", "2026-10-12T09:00:00Z")],
    risk: { id: "HAZ-14", title: "HAZ-14 Missed alarm", url: page("480914/HAZ-14"), severity: "Major", assessedAt: "2026-10-09T10:00:00Z" },
    approval: { approver: "Hannah Wu", accountId: "5fb4febc098", recordedAt: "2026-10-13T09:00:00Z", statement: "", active: true },
    comments: [],
    goal: { id: "GOAL-2026-3", title: "Reduce false occlusion alarms by 60%", url: "https://aurora-quality.atlassian.net/jira/core/projects/MED/goals/3" },
    graph: { status: "connected", sources: ["Jira REST", "Teamwork Graph (11 nodes)", "Forge registry"], nodes: 11 }
  },
  {
    issueKey: "MED-089",
    summary: "Infusion profile persistence across power loss",
    status: "Done",
    priority: "High",
    severity: "Major",
    createdAt: "2025-12-01T09:00:00Z",
    updatedAt: "2026-07-02T10:00:00Z",
    assignee: { displayName: "Marcus Lind", accountId: "5fb4febc002", active: true },
    labels: ["req-PWR-03"],
    requirement: { id: "SRS-PWR-03", title: "SRS-PWR-03 Profile persistence", url: page("481003/SRS-PWR-03"), source: "Teamwork Graph / Confluence" },
    decision: { id: "DEC-071", title: "DEC-071 Dual-bank FRAM write", url: page("486071/DEC-071"), decidedAt: "2026-01-09T10:00:00Z", decidedBy: "Marcus Lind", supersededBy: null },
    implementation: { pr: { url: "https://bitbucket.org/aurora/pump-fw/pull-requests/690", title: "PR-690 FRAM persistence" } },
    verification: [evidence("VAL-276", "VAL-276 power-cycle validation", "https://ci.aurora.internal/runs/VAL-276", "validation", "2026-07-03T09:00:00Z")],
    risk: { id: "HAZ-06", title: "HAZ-06 Lost infusion profile", url: page("480906/HAZ-06"), severity: "Major", assessedAt: "2026-07-03T10:00:00Z" },
    approval: { approver: "Hannah Wu", accountId: "5fb4febc098", recordedAt: "2026-07-05T09:00:00Z", statement: "Approved VAL-276 rev B", active: true },
    comments: [],
    goal: { id: "GOAL-2026-1", title: "Zero dose-accuracy field escapes", url: "https://aurora-quality.atlassian.net/jira/core/projects/MED/goals/1" },
    graph: { status: "connected", sources: ["Jira REST", "Teamwork Graph (13 nodes)", "Forge registry"], nodes: 13 }
  },
  {
    issueKey: "MED-233",
    summary: "Bluetooth pairing failure handling",
    status: "To Do",
    priority: "Medium",
    severity: "Minor",
    createdAt: "2026-09-15T09:00:00Z",
    updatedAt: "2026-10-25T10:00:00Z",
    assignee: null,
    labels: ["connectivity"],
    requirement: null,
    decision: null,
    implementation: null,
    verification: [],
    risk: null,
    approval: null,
    comments: [{ author: "Triage bot", created: "2026-10-25T10:00:00Z", body: "Requirement not yet identified; needs product owner review." }],
    goal: null,
    graph: { status: "connected", sources: ["Jira REST", "Teamwork Graph (2 nodes)"], nodes: 2 }
  },
  {
    issueKey: "MED-244",
    summary: "Audit log retention and electronic record integrity",
    status: "Done",
    priority: "Highest",
    severity: "Critical",
    createdAt: "2026-02-02T09:00:00Z",
    updatedAt: "2026-08-19T10:00:00Z",
    assignee: { displayName: "Elena Voss", accountId: "5fb4febc003", active: true },
    labels: ["part11", "req-LOG-01"],
    requirement: { id: "SRS-LOG-01", title: "SRS-LOG-01 Immutable audit trail", url: page("481001/SRS-LOG-01"), source: "Teamwork Graph / Confluence" },
    decision: { id: "DEC-098", title: "DEC-098 Append-only 10-year retention", url: page("487098/DEC-098"), decidedAt: "2026-03-01T10:00:00Z", decidedBy: "Hannah Wu", supersededBy: null },
    implementation: { pr: { url: "https://bitbucket.org/aurora/pump-fw/pull-requests/802", title: "PR-802 audit trail" } },
    verification: [evidence("VAL-295", "VAL-295 Part 11 record integrity", "https://ci.aurora.internal/runs/VAL-295", "validation", "2026-08-20T09:00:00Z")],
    risk: { id: "HAZ-18", title: "HAZ-18 Non-repudiable record loss", url: page("480918/HAZ-18"), severity: "Critical", assessedAt: "2026-08-15T10:00:00Z" },
    approval: { approver: "Hannah Wu", accountId: "5fb4febc098", recordedAt: "2026-08-22T09:00:00Z", statement: "Approved electronic record controls per 21 CFR Part 11", active: true },
    comments: [],
    goal: { id: "GOAL-2026-2", title: "Pass connected-device security baseline", url: "https://aurora-quality.atlassian.net/jira/core/projects/MED/goals/2" },
    graph: { status: "connected", sources: ["Jira REST", "Teamwork Graph (14 nodes)", "Forge registry"], nodes: 14 }
  },
  {
    issueKey: "MED-251",
    summary: "Motor stall detection during bolus delivery",
    status: "In Progress",
    priority: "Highest",
    severity: "Critical",
    createdAt: "2026-07-08T09:00:00Z",
    updatedAt: "2026-11-02T15:00:00Z",
    assignee: { displayName: "Sam Okafor", accountId: "5fb4febc001", active: true },
    labels: ["safety-critical", "req-MOT-06"],
    requirement: { id: "SRS-MOT-06", title: "SRS-MOT-06 Stall detection within 200ms", url: page("481006/SRS-MOT-06"), source: "Teamwork Graph / Confluence" },
    decision: null,
    implementation: { pr: { url: "https://bitbucket.org/aurora/pump-fw/pull-requests/918", title: "PR-918 stall detection" } },
    verification: [evidence("UT-1190", "UT-1190 stall detection unit tests", "https://ci.aurora.internal/runs/UT-1190", "unit-test", "2026-11-03T09:00:00Z", "fail")],
    risk: { id: "HAZ-11", title: "HAZ-11 Under-infusion on stall", url: page("480911/HAZ-11"), severity: "Critical", assessedAt: "2026-10-29T10:00:00Z" },
    approval: null,
    comments: [{ author: "Sam Okafor", created: "2026-11-02T15:00:00Z", body: "Two unit tests failing on the debounce path." }],
    goal: { id: "GOAL-2026-1", title: "Zero dose-accuracy field escapes", url: "https://aurora-quality.atlassian.net/jira/core/projects/MED/goals/1" },
    graph: { status: "connected", sources: ["Jira REST", "Teamwork Graph (8 nodes)", "Forge registry"], nodes: 8 }
  },
  {
    issueKey: "MED-260",
    summary: "Display contrast accessibility in bright light",
    status: "In Review",
    priority: "Low",
    severity: "Minor",
    createdAt: "2026-08-20T09:00:00Z",
    updatedAt: "2026-10-18T10:00:00Z",
    assignee: { displayName: "Nadia Rahman", accountId: "5fb4febc004", active: true },
    labels: ["usability"],
    requirement: { id: "SRS-UI-09", title: "SRS-UI-09 Legibility at 10k lux", url: page("481009/SRS-UI-09"), source: "Teamwork Graph / Confluence" },
    decision: null,
    implementation: { pr: { url: "https://bitbucket.org/aurora/pump-fw/pull-requests/899", title: "PR-899 contrast" } },
    verification: [evidence("VAL-299", "VAL-299 10k lux legibility", "https://ci.aurora.internal/runs/VAL-299", "validation", "2026-10-19T09:00:00Z")],
    risk: { id: "HAZ-23", title: "HAZ-23 Misread display", url: page("480923/HAZ-23"), severity: "Minor", assessedAt: "2026-10-15T10:00:00Z" },
    approval: { approver: "Hannah Wu", accountId: "5fb4febc098", recordedAt: "2026-10-20T09:00:00Z", statement: "Approved human factors sample", active: true },
    comments: [],
    goal: null,
    graph: { status: "connected", sources: ["Jira REST", "Teamwork Graph (7 nodes)", "Forge registry"], nodes: 7 }
  }
];
var DEMO_DRIFT_TIMELINE = [
  { at: "2026-10-02T09:15:00Z", type: "decision", title: "DEC-114 superseded DEC-087", detail: "Adaptive timeout replaced the fixed 1.5s rule.", issueKey: "MED-142" },
  { at: "2026-10-21T16:40:00Z", type: "change", title: "MED-142 state machine reworked", detail: "Verification VAL-288 is now older than the implementation.", issueKey: "MED-142" },
  { at: "2026-10-22T07:00:00Z", type: "alert", title: "Nightly drift scan flagged 2 items", detail: "MED-142 and MED-251 moved to grade D.", issueKey: "MED-142" },
  { at: "2026-10-30T11:00:00Z", type: "change", title: "MED-201 implementation completed", detail: "No verification evidence or approval recorded yet.", issueKey: "MED-201" },
  { at: "2026-11-03T09:00:00Z", type: "alert", title: "UT-1190 reported a failing result", detail: "Motor stall debounce path still failing.", issueKey: "MED-251" }
];
var DEMO_AGENT_TRANSCRIPT = [
  { role: "user", text: "Why did we build MED-142 this way, and is it audit-ready under IEC 62304?" },
  {
    role: "agent",
    text: "MED-142 implements SRS-OC-17 (occlusion detection shall fail safe). The original justification was DEC-087, decided by Dr. Priya Raghunathan on 14 Nov 2025: a fixed 1.5s fail-safe timeout based on bench testing of pump revision B.\n\nThat decision was superseded by DEC-114 on 2 Oct 2026, which introduced an adaptive timeout scaled by sensor confidence after low-temperature bench testing produced false occlusion alarms. The issue was then reworked on 21 Oct 2026.\n\nIt is NOT audit-ready. Context Confidence Score is 30/100 (grade D). Four blocking gaps: (1) the decision of record (DEC-087) is superseded, (2) validation VAL-288 predates the state-machine rework, (3) the approver (Dr. Priya Raghunathan) is no longer active on the team, and (4) the linked risk HAZ-09 was last assessed before the rework. A reviewer would reject the traceability chain at the decision link.\n\nNext: re-review MED-142 against DEC-114, re-run VAL-288 against the current implementation, re-assess HAZ-09, and obtain a fresh approval. Want me to record DEC-114 as the decision of record?",
    tools: ["explain-decision-history", "get-context-score", "find-superseded-decisions"]
  }
];

// static/threadline/src/demo-api.js
var records = DEMO_RECORDS.map((r) => JSON.parse(JSON.stringify(r)));
var activeStandard = PROJECT.defaultStandard;
function find(key) {
  return records.find((r) => r.issueKey === key) || null;
}
var api = {
  getIssueContext: ({ issueKey, standard }) => {
    const rec = find(String(issueKey).toUpperCase());
    if (!rec) return { success: false, summary: `No demo record ${issueKey}.`, note: "demo" };
    const std = normaliseStandard(standard || activeStandard);
    const scored = scoreContext(rec, { standard: std });
    return {
      success: true,
      summary: `${issueKey} scores ${scored.score}/100 (grade ${scored.grade}) under ${scored.standardLabel}.`,
      issueKey,
      score: scored.score,
      grade: scored.grade,
      auditReady: scored.auditReady,
      standard: scored.standard,
      links: scored.links,
      gaps: scored.gaps,
      penalties: scored.penalties,
      assessedAt: scored.assessedAt,
      record: rec,
      scored,
      mode: "demo",
      sources: rec.graph?.sources || ["Demo dataset"],
      note: "Demo dataset: fictional Aurora Infusion Pump records."
    };
  },
  getBoard: ({ projectKey, standard }) => {
    const std = normaliseStandard(standard || activeStandard);
    const board = scoreProject(records, { standard: std });
    return {
      success: true,
      summary: `${projectKey}: ${board.auditReady}/${board.total} audit-ready.`,
      projectKey,
      board,
      mode: "demo",
      note: "Demo dataset: fictional Aurora Infusion Pump records.",
      graph: { status: "connected", message: "Teamwork Graph enrichment (demo).", nodes: 91, sources: ["Jira REST", "Teamwork Graph", "Forge registry"] }
    };
  },
  getDecisionHistory: ({ issueKey, standard }) => {
    const rec = find(String(issueKey).toUpperCase());
    if (!rec) return { success: false, summary: `No demo record ${issueKey}.` };
    const std = normaliseStandard(standard || activeStandard);
    const history = explainDecisionHistory(rec);
    const scored = scoreContext(rec, { standard: std });
    return {
      success: true,
      summary: history.narrative,
      issueKey,
      history,
      score: scored.score,
      grade: scored.grade,
      auditReady: scored.auditReady,
      blockingGaps: scored.gaps.filter((g) => g.severity !== "low"),
      mode: "demo"
    };
  },
  getTraceability: ({ projectKey, standard, format }) => {
    const std = normaliseStandard(standard || activeStandard);
    const board = scoreProject(records, { standard: std });
    const matrix = traceabilityMatrix(board.items, { standard: std });
    return {
      success: true,
      summary: `Traceability matrix: ${matrix.rows.length} rows.`,
      projectKey,
      standard: std,
      format: format || "json",
      columns: matrix.columns,
      rows: matrix.rows,
      csv: matrix.csv
    };
  },
  getAuditPack: ({ projectKey, standard }) => {
    const std = normaliseStandard(standard || activeStandard);
    const pack = buildAuditPack(records, { standard: std, projectKey });
    return { success: true, summary: "Audit pack generated.", pack, projectKey, mode: "demo" };
  },
  getSuperseded: ({ projectKey }) => {
    const items = supersededDecisions(records);
    return { success: true, summary: `${items.length} item(s) execute a superseded decision.`, projectKey, count: items.length, items };
  },
  getDriftTimeline: () => ({ success: true, events: DEMO_DRIFT_TIMELINE.map((e) => ({ ...e, projectKey: PROJECT.key })), source: "demo-timeline" }),
  getDiagnostics: ({ projectKey }) => ({
    success: true,
    projectKey,
    graph: { status: "connected", message: "Teamwork Graph enrichment (demo).", diagnostics: { reachable: true, nodes: 91 } },
    jira: { mode: "asUser", fields: "summary, status, labels, issuelinks, comment, remote links" },
    registry: { settings: { standard: activeStandard, tracked: true }, trackedProjects: [PROJECT.key] },
    standards: Object.keys(STANDARDS),
    runtime: { name: "Atlassian Forge", nodejs: "nodejs24.x" }
  }),
  getAgentTranscript: () => ({ success: true, transcript: DEMO_AGENT_TRANSCRIPT }),
  runDriftScan: ({ projectKey }) => {
    const board = scoreProject(records, { standard: activeStandard });
    return {
      success: true,
      scans: [{ projectKey, mode: "demo", scanId: "SCAN-DEMO", at: (/* @__PURE__ */ new Date()).toISOString(), averageScore: board.averageScore, auditReady: board.auditReady, changeCount: 0, changes: [], isFirstScan: true, previousScanAt: null }],
      totalChanges: 0,
      generatedAt: (/* @__PURE__ */ new Date()).toISOString()
    };
  },
  recordDecision: ({ issueKey, sourceUrl, decidedBy, rationale }) => {
    const rec = find(String(issueKey).toUpperCase());
    if (!rec) return { success: false, summary: `No demo record ${issueKey}.` };
    rec.decision = {
      id: `DEC-REC-${Date.now()}`,
      title: rationale || `Decision of record for ${issueKey}`,
      url: sourceUrl,
      rationale: rationale || null,
      decidedAt: (/* @__PURE__ */ new Date()).toISOString(),
      decidedBy,
      supersededBy: null,
      source: "Threadline registry (recorded in-app)"
    };
    const scored = scoreContext(rec, { standard: activeStandard });
    return { success: true, summary: `Decision of record captured for ${issueKey}. Context Confidence is now ${scored.score}/100.`, issueKey, decision: rec.decision, newScore: scored.score, grade: scored.grade, auditReady: scored.auditReady };
  },
  recordEvidence: ({ issueKey, evidenceUrl, evidenceType, summary }) => {
    const rec = find(String(issueKey).toUpperCase());
    if (!rec) return { success: false, summary: `No demo record ${issueKey}.` };
    rec.verification = rec.verification || [];
    rec.verification.push({ id: `EVD-${Date.now()}`, title: summary || "Recorded evidence", url: evidenceUrl, type: evidenceType || "verification", recordedAt: (/* @__PURE__ */ new Date()).toISOString(), result: "pass" });
    const scored = scoreContext(rec, { standard: activeStandard });
    return { success: true, summary: `Verification evidence recorded for ${issueKey}. Context Confidence is now ${scored.score}/100.`, issueKey, newScore: scored.score };
  },
  recordApproval: ({ issueKey, approver, statement }) => {
    const rec = find(String(issueKey).toUpperCase());
    if (!rec) return { success: false, summary: `No demo record ${issueKey}.` };
    rec.approval = { approver, statement: statement || null, recordedAt: (/* @__PURE__ */ new Date()).toISOString(), active: true, source: "Threadline registry (recorded in-app)" };
    const scored = scoreContext(rec, { standard: activeStandard });
    return { success: true, summary: `Approval recorded for ${issueKey}. Context Confidence is now ${scored.score}/100.`, issueKey, approval: rec.approval, newScore: scored.score, grade: scored.grade, auditReady: scored.auditReady };
  },
  setStandard: ({ projectKey, standard }) => {
    activeStandard = normaliseStandard(standard || activeStandard);
    return { success: true, summary: `${projectKey} now scores against ${STANDARDS[activeStandard].label}.`, projectKey, settings: { standard: activeStandard, tracked: true } };
  }
};
function buildDemoApi() {
  return {
    mode: "project",
    issueKey: "MED-142",
    projectKey: PROJECT.key,
    isDemo: true,
    invoke(fn, payload = {}) {
      const handler = api[fn];
      if (!handler) return Promise.resolve({ success: false, summary: `Unknown function ${fn}.` });
      try {
        return Promise.resolve(handler(payload || {}));
      } catch (err) {
        return Promise.resolve({ success: false, summary: String(err.message || err) });
      }
    }
  };
}

// static/threadline/src/app.js
var ENV = null;
var BRIDGE = null;
var STANDARD = "IEC62304";
var $ = (sel, root = document) => root.querySelector(sel);
var esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
async function loadBridge() {
  const mod = await Promise.race([
    Promise.resolve().then(() => __toESM(require_out2(), 1)),
    new Promise((_, reject) => setTimeout(() => reject(new Error("bridge load timed out")), 1200))
  ]);
  if (!mod?.view?.getContext || typeof mod?.invoke !== "function") {
    throw new Error("bridge unavailable");
  }
  return mod;
}
async function getForgeContext() {
  return Promise.race([
    BRIDGE.view.getContext(),
    new Promise((_, reject) => setTimeout(() => reject(new Error("Forge context timed out")), 800))
  ]);
}
async function init() {
  const pill = $("#mode-pill");
  let env;
  try {
    BRIDGE = await loadBridge();
    const ctx = await getForgeContext();
    const ext = ctx?.extension || {};
    const issueKey = ext.issue?.key || ext.issueKey || null;
    const projectKey = ext.project?.key || ext.projectKey || null;
    env = {
      mode: issueKey ? "issue" : "project",
      issueKey,
      projectKey: projectKey || (issueKey ? issueKey.split("-")[0] : "MED"),
      isDemo: false,
      invoke: BRIDGE.invoke
    };
    pill.textContent = issueKey ? `issue ${issueKey}` : "live project";
    pill.className = "pill pill-live";
  } catch (e) {
    const demo = buildDemoApi();
    env = demo;
    pill.textContent = "demo dataset";
    pill.className = "pill pill-demo";
  }
  ENV = env;
  try {
    if (env.isDemo) {
      const q = new URLSearchParams(window.location.search);
      const wanted = q.get("view");
      if (wanted === "board") {
        env.issueKey = null;
        env.mode = "project";
      }
      if (wanted === "issue") {
        env.issueKey = (q.get("issue") || env.issueKey || "MED-142").toUpperCase();
        env.mode = "issue";
      }
      if (q.get("project")) env.projectKey = q.get("project").toUpperCase();
    }
  } catch (_) {
  }
  const view = $("#view");
  if (env.issueKey) renderIssuePanel(view, env.issueKey);
  else renderBoard(view, env.projectKey);
}
var api2 = {
  score: (k) => ENV.invoke("getIssueContext", { issueKey: k, standard: STANDARD }),
  board: (k) => ENV.invoke("getBoard", { projectKey: k, standard: STANDARD }),
  history: (k) => ENV.invoke("getDecisionHistory", { issueKey: k, standard: STANDARD }),
  trace: (k) => ENV.invoke("getTraceability", { projectKey: k, standard: STANDARD, format: "json" }),
  audit: (k) => ENV.invoke("getAuditPack", { projectKey: k, standard: STANDARD }),
  superseded: (k) => ENV.invoke("getSuperseded", { projectKey: k, standard: STANDARD }),
  drift: () => ENV.invoke("getDriftTimeline", { limit: 50 }),
  diagnostics: (k) => ENV.invoke("getDiagnostics", { projectKey: k }),
  transcript: () => ENV.invoke("getAgentTranscript", {}),
  runScan: (k) => ENV.invoke("runScan", { projectKey: k }),
  recordDecision: (k, p) => ENV.invoke("recordDecision", { issueKey: k, ...p }),
  recordEvidence: (k, p) => ENV.invoke("recordEvidence", { issueKey: k, ...p }),
  recordApproval: (k, p) => ENV.invoke("recordApproval", { issueKey: k, ...p }),
  setStandard: (k, s) => ENV.invoke("setStandard", { projectKey: k, standard: s })
};
function ring(score, grade) {
  const r = 56;
  const c = 2 * Math.PI * r;
  const pct = Math.max(0, Math.min(100, score)) / 100;
  const color = score >= 85 ? "var(--green)" : score >= 70 ? "var(--accent)" : score >= 50 ? "var(--amber)" : "var(--red)";
  return `<div class="ring"><svg width="132" height="132">
    <circle cx="66" cy="66" r="${r}" stroke="var(--border)" stroke-width="10" fill="none"></circle>
    <circle cx="66" cy="66" r="${r}" stroke="${color}" stroke-width="10" fill="none" stroke-linecap="round"
      stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c * (1 - pct)).toFixed(1)}"></circle>
  </svg><div class="ring-num"><div class="ring-score">${score}</div><div class="ring-grade">${esc(grade)} / 100</div></div></div>`;
}
function statusClass(status) {
  return { verified: "s-verified", weak: "s-weak", stale: "s-stale", missing: "s-missing" }[status] || "s-missing";
}
function dotClass(status) {
  return { verified: "dot-verified", weak: "dot-weak", stale: "dot-stale", missing: "dot-missing" }[status] || "dot-missing";
}
function chainHTML(links) {
  return `<div class="chain">${links.map((l) => `
    <div class="chain-link">
      <span class="dot ${dotClass(l.status)}"></span>
      <div>
        <div class="link-label">${esc(l.label)}</div>
        <div class="link-detail">${esc(l.detail)}</div>
        ${l.fix ? `<div class="link-fix">Fix: ${esc(l.fix)}</div>` : ""}
      </div>
      <span class="link-status ${statusClass(l.status)}">${esc(l.status)}</span>
    </div>`).join("")}</div>`;
}
async function renderIssuePanel(view, issueKey) {
  view.innerHTML = `<div class="skeleton">Scoring ${esc(issueKey)}\u2026</div>`;
  const res = await api2.score(issueKey);
  if (!res?.success) {
    view.innerHTML = `<div class="card"><div class="notice notice-warn">${esc(res?.summary || "Could not load this work item.")}</div></div>`;
    return;
  }
  const { scored, record, mode, note } = res;
  const ready = scored.auditReady;
  view.innerHTML = `
    <div class="card">
      <div class="issue-head">
        <div>
          <div class="issue-key">${esc(issueKey)}</div>
          <div class="issue-summary">${esc(scored.summary)}</div>
          <div class="issue-status">${esc(scored.status)} \xB7 ${esc(scored.standardLabel)}</div>
        </div>
        ${ready ? '<span class="badge badge-ready">\u2713 Audit-ready</span>' : `<span class="badge badge-block">\u2715 ${scored.blockingCount} blocking gap(s)</span>`}
      </div>
    </div>
    <div class="card">
      <div class="score-wrap">
        ${ring(scored.score, scored.grade)}
        <div class="score-meta">
          <div class="row"><span class="k">Context Confidence</span><span class="v">${scored.score}/100 (grade ${esc(scored.grade)})</span></div>
          <div class="row"><span class="k">Audit ready</span><span class="v">${ready ? "Yes" : "No"}</span></div>
          <div class="row"><span class="k">Open gaps</span><span class="v">${scored.gaps.length}</span></div>
          <div class="row"><span class="k">Evidence sources</span><span class="v">${(scored.graph?.sources || []).join(", ")}</span></div>
          ${scored.penalties?.length ? `<div class="row"><span class="k">Penalties</span><span class="v">${scored.penalties.map((p) => `${p.type} \u2212${p.points}`).join(", ")}</span></div>` : ""}
        </div>
      </div>
    </div>
    <div class="card">
      <h3 class="card-title">The six links of context</h3>
      ${chainHTML(scored.links)}
    </div>
    ${scored.gaps.length ? `<div class="card">
      <h3 class="card-title">Priority gaps</h3>
      ${scored.gaps.map((g) => `<div class="chain-link"><span class="dot dot-missing"></span><div>
        <div class="link-label">${esc(g.linkLabel)} <span class="tag">${esc(g.severity)}</span></div>
        <div class="link-detail">${esc(g.message)}</div>
        ${g.fix ? `<div class="link-fix">Fix: ${esc(g.fix)} (owner: ${esc(g.owner)})</div>` : ""}
      </div></div>`).join("")}
    </div>` : ""}
    <div class="card">
      <div class="btn-row">
        <button class="btn btn-primary" data-act="explain" data-key="${esc(issueKey)}">Explain the why</button>
        <button class="btn" data-act="decision" data-key="${esc(issueKey)}">Record decision of record</button>
        <button class="btn" data-act="evidence" data-key="${esc(issueKey)}">Record verification</button>
        <button class="btn" data-act="approval" data-key="${esc(issueKey)}">Record approval</button>
      </div>
      <div id="issue-detail" class="mt-14"></div>
    </div>
    ${note ? `<div class="notice notice-info">${esc(note)}</div>` : ""}
  `;
  view.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => onIssueAction(b.dataset.act, b.dataset.key)));
}
async function onIssueAction(act, issueKey) {
  const detail = $("#issue-detail");
  if (act === "explain") {
    const res = await api2.history(issueKey);
    if (!res?.success) {
      detail.innerHTML = `<div class="notice notice-warn">${esc(res?.summary || "No history.")}</div>`;
      return;
    }
    const h = res.history;
    detail.innerHTML = `<div class="card"><h3 class="card-title">Why ${esc(issueKey)} exists (decision history)</h3>
      <div class="tl">${h.timeline.map((t) => `<div class="tl-item ${t.severity === "critical" ? "crit" : ""}">
        <div class="tl-time">${t.at ? esc(t.at.slice(0, 10)) : "\u2014"}</div>
        <div class="tl-title">${esc(t.title)}</div>
        <div class="tl-detail">${esc(t.detail)}</div>
      </div>`).join("")}</div>
      ${h.superseded ? '<div class="notice notice-warn">A decision of record was superseded. Re-review this item before the next audit.</div>' : ""}
    </div>`;
    return;
  }
  if (act === "decision") {
    openModal("Record decision of record", [
      { name: "sourceUrl", label: "Decision URL", placeholder: "https://\u2026/DEC-114" },
      { name: "decidedBy", label: "Decision maker", placeholder: "Dr. Priya Raghunathan" },
      { name: "rationale", label: "Rationale", type: "textarea", placeholder: "Why this decision was made" }
    ], async (vals) => {
      const r = await api2.recordDecision(issueKey, vals);
      detail.innerHTML = `<div class="notice notice-info">${esc(r.summary || "Saved.")}</div>`;
      renderIssuePanel($("#view"), issueKey);
    });
    return;
  }
  if (act === "evidence") {
    openModal("Record verification evidence", [
      { name: "evidenceUrl", label: "Evidence URL", placeholder: "https://ci\u2026/runs/VAL-310" },
      { name: "evidenceType", label: "Type", placeholder: "validation / unit-test / build" },
      { name: "summary", label: "Summary", placeholder: "Occlusion bench test passed" }
    ], async (vals) => {
      const r = await api2.recordEvidence(issueKey, vals);
      detail.innerHTML = `<div class="notice notice-info">${esc(r.summary || "Saved.")}</div>`;
      renderIssuePanel($("#view"), issueKey);
    });
    return;
  }
  if (act === "approval") {
    openModal("Record approval", [
      { name: "approver", label: "Approver", placeholder: "Hannah Wu" },
      { name: "statement", label: "Statement", type: "textarea", placeholder: "Approved rev C verification report" }
    ], async (vals) => {
      const r = await api2.recordApproval(issueKey, vals);
      detail.innerHTML = `<div class="notice notice-info">${esc(r.summary || "Saved.")}</div>`;
      renderIssuePanel($("#view"), issueKey);
    });
  }
}
var TABS = ["board", "traceability", "drift", "audit", "diagnostics", "agent"];
var activeTab = "board";
async function renderBoard(view, projectKey) {
  view.innerHTML = `<div class="skeleton">Loading evidence board for ${esc(projectKey)}\u2026</div>`;
  const res = await api2.board(projectKey);
  if (!res?.success) {
    view.innerHTML = `<div class="card"><div class="notice notice-warn">${esc(res?.summary || "Could not load the board.")}</div></div>`;
    return;
  }
  const b = res.board;
  ENV._graph = res.graph;
  view.innerHTML = `
    <div class="card">
      <div class="issue-head">
        <div>
          <div class="issue-key">${esc(projectKey)}</div>
          <div class="issue-summary">Evidence Board \xB7 ${esc(res.graph?.sources?.join(", ") || "Jira REST")}</div>
        </div>
        <select id="std-select" class="btn btn-compact">
          ${["GENERIC", "ISO13485", "IEC62304", "ISO26262", "CFR21"].map((s) => `<option value="${s}" ${s === b.standard ? "selected" : ""}>${s}</option>`).join("")}
        </select>
        <button class="btn btn-primary" id="scan-btn">Run drift scan</button>
      </div>
    </div>
    <div class="card">
      <div class="stats">
        <div class="stat"><div class="stat-num">${b.averageScore}</div><div class="stat-label">Avg confidence</div></div>
        <div class="stat"><div class="stat-num">${b.auditReady}/${b.total}</div><div class="stat-label">Audit-ready</div></div>
        <div class="stat"><div class="stat-num">${b.openGaps}</div><div class="stat-label">Open gaps</div></div>
        <div class="stat"><div class="stat-num">${b.driftEvents}</div><div class="stat-label">Drift events</div></div>
      </div>
      <div class="dist">
        ${["A", "B", "C", "D"].map((g) => `<div class="dist-cell d-${g}">${g}: ${b.distribution[g]}</div>`).join("")}
      </div>
    </div>
    <div class="tabs">${TABS.map((t) => `<div class="tab ${t === activeTab ? "active" : ""}" data-tab="${t}">${t[0].toUpperCase() + t.slice(1)}</div>`).join("")}</div>
    <div id="tab-body"></div>
    ${res.note ? `<div class="notice notice-info">${esc(res.note)}</div>` : ""}
  `;
  $("#std-select").addEventListener("change", async (e) => {
    STANDARD = e.target.value;
    await api2.setStandard(projectKey, STANDARD);
    renderBoard(view, projectKey);
  });
  $("#scan-btn").addEventListener("click", async () => {
    const r = await api2.runScan(projectKey);
    const c = r.totalChanges ?? (r.scans?.[0]?.changeCount ?? 0);
    const body = $("#tab-body");
    body.innerHTML = `<div class="notice notice-info">Drift scan complete: ${c} change(s) across ${r.scans?.length || 0} project(s).</div>`;
    activeTab = "drift";
    renderTabBody(view, projectKey);
    $(".tabs").querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t.dataset.tab === activeTab));
  });
  view.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => {
    activeTab = t.dataset.tab;
    view.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x === t));
    renderTabBody(view, projectKey);
  }));
  renderTabBody(view, projectKey);
}
async function renderTabBody(view, projectKey) {
  const body = $("#tab-body");
  if (!body) return;
  body.innerHTML = `<div class="skeleton">Loading\u2026</div>`;
  if (activeTab === "board") {
    const res = await api2.board(projectKey);
    const b = res.board;
    body.innerHTML = `<div class="card"><table class="table"><thead><tr>
      <th>Issue</th><th>Summary</th><th>Score</th><th>Grade</th><th>Audit-ready</th><th>Blocking</th><th>Action</th>
    </tr></thead><tbody>${b.items.map((i) => `<tr>
      <td>${esc(i.issueKey)}</td><td>${esc(i.summary)}</td><td>${i.score}</td><td>${i.grade}</td>
      <td>${i.auditReady ? '<span class="badge badge-ready">yes</span>' : '<span class="badge badge-block">no</span>'}</td>
      <td>${i.blockingCount}</td>
      <td><button class="btn btn-ghost" data-open="${esc(i.issueKey)}">Open</button></td>
    </tr>`).join("")}</tbody></table></div>`;
    body.querySelectorAll("[data-open]").forEach((b2) => b2.addEventListener("click", () => {
      ENV.issueKey = b2.dataset.open;
      ENV.mode = "issue";
      renderIssuePanel(view, b2.dataset.open);
    }));
  } else if (activeTab === "traceability") {
    const res = await api2.trace(projectKey);
    body.innerHTML = `<div class="card"><div class="btn-row btn-row-end"><button class="btn" id="dl-csv">Download CSV</button></div>
      <div class="table-scroll"><table class="table table-wide"><thead><tr>${res.columns.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
      <tbody>${res.rows.map((r) => `<tr>${r.map((v) => `<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
    $("#dl-csv").addEventListener("click", () => download(`threadline-traceability-${projectKey}.csv`, res.csv, "text/csv"));
  } else if (activeTab === "drift") {
    const res = await api2.drift();
    const ev = res.events || [];
    body.innerHTML = `<div class="card"><h3 class="card-title">Context drift timeline</h3>
      <div class="tl">${ev.length ? ev.map((e) => `<div class="tl-item ${e.severity === "critical" ? "crit" : ""}">
        <div class="tl-time">${e.at ? esc(e.at.slice(0, 10)) : "\u2014"}</div>
        <div class="tl-title">${esc(e.title)}</div>
        <div class="tl-detail">${esc(e.detail)}</div>
      </div>`).join("") : '<div class="muted">No drift events yet. Run a drift scan to seed the timeline.</div>'}</div></div>`;
  } else if (activeTab === "audit") {
    const res = await api2.audit(projectKey);
    const p = res.pack;
    const es = p.executiveSummary;
    body.innerHTML = `<div class="card"><div class="btn-row btn-row-end"><button class="btn" id="dl-pack">Download audit pack (JSON)</button></div>
      <h3 class="card-title">${esc(p.title)}</h3>
      <div class="stats">
        <div class="stat"><div class="stat-num">${es.itemsScanned}</div><div class="stat-label">Items scanned</div></div>
        <div class="stat"><div class="stat-num">${es.auditReadyPct}%</div><div class="stat-label">Audit-ready</div></div>
        <div class="stat"><div class="stat-num">${es.averageContextConfidence}</div><div class="stat-label">Avg confidence</div></div>
        <div class="stat"><div class="stat-num">${es.blockingItems}</div><div class="stat-label">Blocking items</div></div>
      </div>
      <div class="tl">${p.driftRegister.map((d) => `<div class="tl-item ${d.severity === "critical" ? "crit" : ""}"><div class="tl-title">${esc(d.issueKey)} \xB7 ${esc(d.type)}</div><div class="tl-detail">${esc(d.detail)}</div></div>`).join("") || '<div class="muted">No drift events.</div>'}</div>
      <p class="muted mt-12">${esc(p.disclaimer)}</p>
    </div>`;
    $("#dl-pack").addEventListener("click", () => download(`threadline-audit-pack-${projectKey}.json`, JSON.stringify(p, null, 2), "application/json"));
  } else if (activeTab === "diagnostics") {
    const res = await api2.diagnostics(projectKey);
    const g = res.graph || {};
    body.innerHTML = `<div class="card"><h3 class="card-title">Runtime diagnostics</h3>
      <div class="score-meta">
        <div class="row"><span class="k">Graph status</span><span class="v">${esc(g.status)}</span></div>
        <div class="row"><span class="k">Graph message</span><span class="v">${esc(g.message || "\u2014")}</span></div>
        <div class="row"><span class="k">Jira mode</span><span class="v">${esc(res.jira?.mode || "asUser")}</span></div>
        <div class="row"><span class="k">Runtime</span><span class="v">${esc(res.runtime?.name)} / ${esc(res.runtime?.nodejs)}</span></div>
        <div class="row"><span class="k">Standards</span><span class="v">${res.standards?.join(", ")}</span></div>
      </div></div>`;
  } else if (activeTab === "agent") {
    const res = await api2.transcript();
    const t = res.transcript || [];
    body.innerHTML = `<div class="card"><h3 class="card-title">Threadline Auditor \u2014 example conversation</h3>
      <div class="chat">${t.map((m) => `<div class="msg ${m.role}"><div>${esc(m.text).replace(/\n/g, "<br>")}</div>
        ${m.tools ? `<div class="tools">${m.tools.map((x) => `<span class="tool">${esc(x)}</span>`).join("")}</div>` : ""}</div>`).join("")}</div>
      <p class="muted mt-12">The same tools are exposed to the Threadline Rovo agent and the Threadline MCP server, so any Rovo-aware or MCP client can ask these questions directly.</p>
    </div>`;
  }
}
function openModal(title, fields, onSubmit) {
  const root = $("#modal-root");
  root.innerHTML = `<div class="modal-back"><div class="modal"><h3>${esc(title)}</h3>
    ${fields.map((f) => `<div class="field"><label>${esc(f.label)}</label>${f.type === "textarea" ? `<textarea data-f="${f.name}" placeholder="${esc(f.placeholder || "")}"></textarea>` : `<input data-f="${f.name}" placeholder="${esc(f.placeholder || "")}" />`}</div>`).join("")}
    <div class="modal-actions"><button class="btn btn-ghost" data-cancel>Cancel</button><button class="btn btn-primary" data-ok>Save</button></div>
  </div></div>`;
  const close = () => {
    root.innerHTML = "";
  };
  root.querySelector("[data-cancel]").addEventListener("click", close);
  root.querySelector("[data-ok]").addEventListener("click", () => {
    const vals = {};
    fields.forEach((f) => {
      vals[f.name] = root.querySelector(`[data-f="${f.name}"]`).value.trim();
    });
    if (fields.some((f) => !vals[f.name])) {
      alert("All fields are required.");
      return;
    }
    close();
    onSubmit(vals);
  });
}
function download(name, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}
init();
