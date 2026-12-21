(async function() {
        while (!Spicetify.React || !Spicetify.ReactDOM) {
          await new Promise(resolve => setTimeout(resolve, 10));
        }
        var spicetifyDwebsocketDclient = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __defProps = Object.defineProperties;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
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
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // external-global-plugin:react
  var require_react = __commonJS({
    "external-global-plugin:react"(exports, module) {
      module.exports = Spicetify.React;
    }
  });

  // node_modules/pubsub-js/src/pubsub.js
  var require_pubsub = __commonJS({
    "node_modules/pubsub-js/src/pubsub.js"(exports, module) {
      (function(root, factory) {
        "use strict";
        var PubSub3 = {};
        if (root.PubSub) {
          PubSub3 = root.PubSub;
          console.warn("PubSub already loaded, using existing version");
        } else {
          root.PubSub = PubSub3;
          factory(PubSub3);
        }
        if (typeof exports === "object") {
          if (module !== void 0 && module.exports) {
            exports = module.exports = PubSub3;
          }
          exports.PubSub = PubSub3;
          module.exports = exports = PubSub3;
        } else if (typeof define === "function" && define.amd) {
          define(function() {
            return PubSub3;
          });
        }
      })(typeof window === "object" && window || exports || global, function(PubSub3) {
        "use strict";
        var messages = {}, lastUid = -1, ALL_SUBSCRIBING_MSG = "*";
        function hasKeys(obj) {
          var key;
          for (key in obj) {
            if (Object.prototype.hasOwnProperty.call(obj, key)) {
              return true;
            }
          }
          return false;
        }
        function throwException(ex) {
          return function reThrowException() {
            throw ex;
          };
        }
        function callSubscriberWithDelayedExceptions(subscriber, message, data) {
          try {
            subscriber(message, data);
          } catch (ex) {
            setTimeout(throwException(ex), 0);
          }
        }
        function callSubscriberWithImmediateExceptions(subscriber, message, data) {
          subscriber(message, data);
        }
        function deliverMessage(originalMessage, matchedMessage, data, immediateExceptions) {
          var subscribers = messages[matchedMessage], callSubscriber = immediateExceptions ? callSubscriberWithImmediateExceptions : callSubscriberWithDelayedExceptions, s;
          if (!Object.prototype.hasOwnProperty.call(messages, matchedMessage)) {
            return;
          }
          for (s in subscribers) {
            if (Object.prototype.hasOwnProperty.call(subscribers, s)) {
              callSubscriber(subscribers[s], originalMessage, data);
            }
          }
        }
        function createDeliveryFunction(message, data, immediateExceptions) {
          return function deliverNamespaced() {
            var topic = String(message), position = topic.lastIndexOf(".");
            deliverMessage(message, message, data, immediateExceptions);
            while (position !== -1) {
              topic = topic.substr(0, position);
              position = topic.lastIndexOf(".");
              deliverMessage(message, topic, data, immediateExceptions);
            }
            deliverMessage(message, ALL_SUBSCRIBING_MSG, data, immediateExceptions);
          };
        }
        function hasDirectSubscribersFor(message) {
          var topic = String(message), found = Boolean(Object.prototype.hasOwnProperty.call(messages, topic) && hasKeys(messages[topic]));
          return found;
        }
        function messageHasSubscribers(message) {
          var topic = String(message), found = hasDirectSubscribersFor(topic) || hasDirectSubscribersFor(ALL_SUBSCRIBING_MSG), position = topic.lastIndexOf(".");
          while (!found && position !== -1) {
            topic = topic.substr(0, position);
            position = topic.lastIndexOf(".");
            found = hasDirectSubscribersFor(topic);
          }
          return found;
        }
        function publish(message, data, sync, immediateExceptions) {
          message = typeof message === "symbol" ? message.toString() : message;
          var deliver = createDeliveryFunction(message, data, immediateExceptions), hasSubscribers = messageHasSubscribers(message);
          if (!hasSubscribers) {
            return false;
          }
          if (sync === true) {
            deliver();
          } else {
            setTimeout(deliver, 0);
          }
          return true;
        }
        PubSub3.publish = function(message, data) {
          return publish(message, data, false, PubSub3.immediateExceptions);
        };
        PubSub3.publishSync = function(message, data) {
          return publish(message, data, true, PubSub3.immediateExceptions);
        };
        PubSub3.subscribe = function(message, func) {
          if (typeof func !== "function") {
            return false;
          }
          message = typeof message === "symbol" ? message.toString() : message;
          if (!Object.prototype.hasOwnProperty.call(messages, message)) {
            messages[message] = {};
          }
          var token = "uid_" + String(++lastUid);
          messages[message][token] = func;
          return token;
        };
        PubSub3.subscribeAll = function(func) {
          return PubSub3.subscribe(ALL_SUBSCRIBING_MSG, func);
        };
        PubSub3.subscribeOnce = function(message, func) {
          var token = PubSub3.subscribe(message, function() {
            PubSub3.unsubscribe(token);
            func.apply(this, arguments);
          });
          return PubSub3;
        };
        PubSub3.clearAllSubscriptions = function clearAllSubscriptions() {
          messages = {};
        };
        PubSub3.clearSubscriptions = function clearSubscriptions(topic) {
          var m;
          for (m in messages) {
            if (Object.prototype.hasOwnProperty.call(messages, m) && m.indexOf(topic) === 0) {
              delete messages[m];
            }
          }
        };
        PubSub3.countSubscriptions = function countSubscriptions(topic) {
          var m;
          var token;
          var count = 0;
          for (m in messages) {
            if (Object.prototype.hasOwnProperty.call(messages, m) && m.indexOf(topic) === 0) {
              for (token in messages[m]) {
                count++;
              }
              break;
            }
          }
          return count;
        };
        PubSub3.getSubscriptions = function getSubscriptions(topic) {
          var m;
          var list = [];
          for (m in messages) {
            if (Object.prototype.hasOwnProperty.call(messages, m) && m.indexOf(topic) === 0) {
              list.push(m);
            }
          }
          return list;
        };
        PubSub3.unsubscribe = function(value) {
          var descendantTopicExists = function(topic) {
            var m2;
            for (m2 in messages) {
              if (Object.prototype.hasOwnProperty.call(messages, m2) && m2.indexOf(topic) === 0) {
                return true;
              }
            }
            return false;
          }, isTopic = typeof value === "string" && (Object.prototype.hasOwnProperty.call(messages, value) || descendantTopicExists(value)), isToken = !isTopic && typeof value === "string", isFunction = typeof value === "function", result = false, m, message, t;
          if (isTopic) {
            PubSub3.clearSubscriptions(value);
            return;
          }
          for (m in messages) {
            if (Object.prototype.hasOwnProperty.call(messages, m)) {
              message = messages[m];
              if (isToken && message[value]) {
                delete message[value];
                result = value;
                break;
              }
              if (isFunction) {
                for (t in message) {
                  if (Object.prototype.hasOwnProperty.call(message, t) && message[t] === value) {
                    delete message[t];
                    result = true;
                  }
                }
              }
            }
          }
          return result;
        };
      });
    }
  });

  // src/ui/icons/WebsocketIcon.tsx
  var { React } = Spicetify;
  var getStatusText = (status) => {
    switch (status) {
      case "connected" /* CONNECTED */:
        return "Websocket connected";
      case "connection_error" /* CONNECTION_ERROR */:
        return "Websocket connection error";
      case "connecting" /* CONNECTING */:
        return "Websocket connecting";
      case "reconnecting" /* RECONNECTING */:
        return "Websocket reconnecting";
      case "not_connected" /* NOT_CONNECTED */:
        return "Websocket not connected";
      default:
        return "Websocket status unknown";
    }
  };
  var WebsocketIcon = (props) => {
    const { status, size = 16 } = props;
    let color;
    switch (status) {
      case "connected" /* CONNECTED */:
        color = "#10b981";
        break;
      case "connection_error" /* CONNECTION_ERROR */:
        color = "#f43f5e";
        break;
      case "connecting" /* CONNECTING */:
      case "reconnecting" /* RECONNECTING */:
        color = "#facc15";
        break;
      case "not_connected" /* NOT_CONNECTED */:
        color = "gray";
        break;
      default:
        color = "gray";
    }
    return /* @__PURE__ */ React.createElement("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 256 193"
    }, /* @__PURE__ */ React.createElement("path", {
      fill: color,
      d: "M192.44 144.645h31.78V68.339l-35.805-35.804l-22.472 22.472l26.497 26.497v63.14Zm31.864 15.931H113.452L86.954 134.08l11.237-11.236l21.885 21.885h45.028l-44.357-44.441l11.32-11.32l44.357 44.358v-45.03l-21.801-21.801l11.152-11.153L110.685 0H0l31.696 31.696v.084h65.74l23.227 23.227l-33.96 33.96L63.476 65.74V47.712h-31.78v31.193l55.007 55.007L64.314 156.3l35.805 35.805H256l-31.696-31.529Z"
    }));
  };

  // src/ui/hooks/useWebsocketStatus.ts
  var import_react = __toESM(require_react());
  var import_pubsub_js = __toESM(require_pubsub());
  var getWebsocketStatusSnapshot = () => {
    var _a, _b;
    return (_b = (_a = window.websocketClient) == null ? void 0 : _a.getStatus()) != null ? _b : "not_connected" /* NOT_CONNECTED */;
  };
  var subscribeToWebsocketStatus = (onStoreChange) => {
    const token = import_pubsub_js.default.subscribe("websocket:status-change", () => {
      onStoreChange();
    });
    return () => {
      import_pubsub_js.default.unsubscribe(token);
    };
  };
  var useWebsocketStatus = () => {
    return (0, import_react.useSyncExternalStore)(
      subscribeToWebsocketStatus,
      getWebsocketStatusSnapshot,
      getWebsocketStatusSnapshot
    );
  };

  // src/ui/components/WebsocketDialog.tsx
  var { React: React2 } = Spicetify;
  var buttonBase = {
    minWidth: 120,
    padding: "8px 24px",
    borderRadius: 9999,
    border: "none",
    fontSize: "0.875rem",
    fontWeight: 700,
    cursor: "pointer"
  };
  var WebsocketDialogContent = ({ onOpenSettings }) => {
    const status = useWebsocketStatus();
    const websocketClient = globalThis.websocketClient;
    const isConnected = status === "connected" /* CONNECTED */;
    const isBusy = status === "connecting" /* CONNECTING */;
    const toggleConnection = () => {
      if (isConnected)
        websocketClient == null ? void 0 : websocketClient.disconnect();
      else
        websocketClient == null ? void 0 : websocketClient.connect();
    };
    return /* @__PURE__ */ React2.createElement("div", {
      style: { marginTop: 24, marginBottom: 8, display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }
    }, /* @__PURE__ */ React2.createElement(WebsocketIcon, {
      size: 32,
      status
    }), /* @__PURE__ */ React2.createElement("span", null, getStatusText(status)), !websocketClient && /* @__PURE__ */ React2.createElement("span", {
      style: { color: "var(--text-subdued, #b3b3b3)", fontSize: "0.875rem", textAlign: "center" }
    }, "The websocket client could not start. See the console for details."), /* @__PURE__ */ React2.createElement("button", {
      type: "button",
      disabled: !websocketClient || isBusy,
      onClick: toggleConnection,
      style: __spreadProps(__spreadValues({}, buttonBase), {
        background: isConnected ? "#f43f5e" : "#2e77d0",
        color: "#fff",
        opacity: !websocketClient || isBusy ? 0.5 : 1
      })
    }, isConnected ? "Disconnect" : "Connect"), /* @__PURE__ */ React2.createElement("button", {
      type: "button",
      onClick: onOpenSettings,
      style: __spreadProps(__spreadValues({}, buttonBase), {
        background: "transparent",
        color: "var(--text-base, #fff)",
        border: "1px solid var(--essential-subdued, #7c7c7c)"
      })
    }, "Settings"));
  };

  // src/dom/await-element.ts
  var DEFAULT_TIMEOUT_MS = 5e3;
  var asyncElement = (selector, timeoutMs = DEFAULT_TIMEOUT_MS) => {
    var _a;
    const existingElement = document.querySelector(selector);
    if (existingElement) {
      return Promise.resolve(existingElement);
    }
    const root = (_a = document.body) != null ? _a : document.documentElement;
    if (!root) {
      return Promise.resolve(null);
    }
    return new Promise((resolve) => {
      const cleanup = (element) => {
        window.clearTimeout(timeoutId);
        observer.disconnect();
        resolve(element);
      };
      const observer = new MutationObserver(() => {
        const nextElement = document.querySelector(selector);
        if (nextElement) {
          cleanup(nextElement);
        }
      });
      const timeoutId = window.setTimeout(() => {
        cleanup(document.querySelector(selector));
      }, timeoutMs);
      observer.observe(root, { childList: true, subtree: true });
    });
  };

  // src/platform/registry.ts
  var MAX_FIBER_NODES = 8e4;
  var MAX_KEYS_PER_NODE = 40;
  var DEFAULT_TIMEOUT_MS2 = 3e4;
  var POLL_INTERVAL_MS = 250;
  var isRegistry = (value) => {
    if (!value || typeof value !== "object")
      return false;
    const candidate = value;
    return typeof candidate.resolve === "function" && typeof candidate.resolveNoThrow === "function" && candidate._map instanceof Map;
  };
  var findFiberRoot = () => {
    const nodes = document.querySelectorAll("div, main, body");
    for (let i = 0; i < nodes.length && i < 500; i++) {
      for (const key of Object.keys(nodes[i])) {
        if (key.startsWith("__reactFiber$") || key.startsWith("__reactContainer$")) {
          let fiber = nodes[i][key];
          while (fiber == null ? void 0 : fiber.return)
            fiber = fiber.return;
          return fiber != null ? fiber : null;
        }
      }
    }
    return null;
  };
  var registryOnFiber = (fiber) => {
    for (const bucket of [fiber.memoizedProps, fiber.memoizedState]) {
      if (!bucket || typeof bucket !== "object")
        continue;
      if (isRegistry(bucket))
        return bucket;
      let keys;
      try {
        keys = Object.keys(bucket);
      } catch (e) {
        continue;
      }
      for (let i = 0; i < keys.length && i < MAX_KEYS_PER_NODE; i++) {
        let value;
        try {
          value = bucket[keys[i]];
        } catch (e) {
          continue;
        }
        if (isRegistry(value))
          return value;
      }
    }
    return null;
  };
  var findRegistry = () => {
    const root = findFiberRoot();
    if (!root)
      return null;
    const stack = [root];
    let visited = 0;
    while (stack.length > 0 && visited < MAX_FIBER_NODES) {
      const fiber = stack.pop();
      visited++;
      const found = registryOnFiber(fiber);
      if (found)
        return found;
      if (fiber.child)
        stack.push(fiber.child);
      if (fiber.sibling)
        stack.push(fiber.sibling);
    }
    return null;
  };
  var cached = null;
  var getRegistry = async (timeoutMs = DEFAULT_TIMEOUT_MS2) => {
    if (cached)
      return cached;
    const deadline = Date.now() + timeoutMs;
    for (; ; ) {
      const registry = findRegistry();
      if (registry) {
        cached = registry;
        return registry;
      }
      if (Date.now() >= deadline) {
        throw new Error(
          `Spotify service registry not found within ${timeoutMs}ms. The player UI may not have finished loading.`
        );
      }
      await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
    }
  };
  var getService = (name) => {
    if (!cached) {
      throw new Error(`getService("${name}") called before the registry was bootstrapped.`);
    }
    const service = cached.resolveNoThrow(Symbol.for(name));
    if (!service)
      throw new Error(`Spotify service "${name}" is not registered.`);
    return service;
  };
  var describeToken = (token) => {
    const text = String(token);
    return text.startsWith("Symbol(") && text.endsWith(")") ? text.slice(7, -1) : text;
  };
  var listServices = () => {
    if (!cached)
      return [];
    const names = [];
    for (const token of cached._map.keys()) {
      names.push(describeToken(token));
    }
    return names.sort();
  };

  // src/platform/player.ts
  var playerApi = () => getService("PlayerAPI");
  var playbackApi = () => getService("PlaybackAPI");
  var libraryApi = () => getService("LibraryAPI");
  var queueApi = () => {
    const queue = playerApi()._queue;
    if (!queue)
      throw new Error("Spotify's queue service is not available");
    return queue;
  };
  var DEFAULT_SKIP_MS = 15e3;
  var REPEAT_MODES = 3;
  var DERIVED_EVENTS = ["songchange", "onplaypause", "onprogress"];
  var isDerived = (type) => DERIVED_EVENTS.includes(type);
  var derivedListeners = /* @__PURE__ */ new Map();
  var nativeHandles = /* @__PURE__ */ new Map();
  var updateSubscription = null;
  var lastState = null;
  var emit = (type, data) => {
    const listeners = derivedListeners.get(type);
    if (!listeners)
      return;
    for (const listener of listeners) {
      try {
        listener({ type, data });
      } catch (error) {
        console.error(`Player event listener for "${type}" threw`, error);
      }
    }
  };
  var onUpdate = (event) => {
    var _a, _b;
    const next = event == null ? void 0 : event.data;
    if (!next)
      return;
    const previous = lastState;
    lastState = next;
    if (!previous)
      return;
    if (((_a = previous.item) == null ? void 0 : _a.uri) !== ((_b = next.item) == null ? void 0 : _b.uri))
      emit("songchange", next);
    if (previous.isPaused !== next.isPaused)
      emit("onplaypause", next);
    if (previous.positionAsOfTimestamp !== next.positionAsOfTimestamp)
      emit("onprogress", next);
  };
  var ensureUpdateSubscription = () => {
    var _a;
    if (updateSubscription)
      return;
    lastState = (_a = playerApi()._state) != null ? _a : null;
    updateSubscription = playerApi().getEvents().addListener("update", onUpdate);
  };
  var Player = {
    get data() {
      return playerApi()._state;
    },
    get origin() {
      return playerApi();
    },
    play() {
      return playerApi().resume();
    },
    pause() {
      return playerApi().pause();
    },
    togglePlay() {
      return Player.isPlaying() ? Player.pause() : Player.play();
    },
    isPlaying() {
      return !playerApi()._state.isPaused;
    },
    next() {
      return playerApi().skipToNext();
    },
    back() {
      return playerApi().skipToPrevious();
    },
    skipForward(byMs = DEFAULT_SKIP_MS) {
      return playerApi().seekForward(byMs);
    },
    skipBack(byMs = DEFAULT_SKIP_MS) {
      return playerApi().seekBackward(byMs);
    },
    seek(position) {
      const { duration } = playerApi()._state;
      const target = !Number.isInteger(position) && position >= 0 && position <= 1 ? Math.round(position * duration) : position;
      return playerApi().seekTo(target);
    },
    async playUri(uri, context = {}, options = {}) {
      return playerApi().play({ uri }, context, options);
    },
    getProgress() {
      const state = playerApi()._state;
      const elapsed = state.isPaused ? 0 : Date.now() - state.timestamp;
      return elapsed + state.positionAsOfTimestamp;
    },
    getProgressPercent() {
      const { duration } = playerApi()._state;
      return duration ? Player.getProgress() / duration : 0;
    },
    getDuration() {
      return playerApi()._state.duration;
    },
    getVolume() {
      return playbackApi().getVolumeInternal();
    },
    setVolume(level) {
      return playbackApi().setVolume(level);
    },
    increaseVolume() {
      return playbackApi().raiseVolume();
    },
    decreaseVolume() {
      return playbackApi().lowerVolume();
    },
    getMute() {
      return Player.getVolume() === 0;
    },
    setMute(muted) {
      return playbackApi().getMuteHelper().setMuted(muted);
    },
    toggleMute() {
      return Player.setMute(!Player.getMute());
    },
    getMuteHelper() {
      return playbackApi().getMuteHelper();
    },
    getShuffle() {
      return playerApi()._state.shuffle;
    },
    setShuffle(enabled) {
      return playerApi().setShuffle(enabled);
    },
    toggleShuffle() {
      return playerApi().setShuffle(!playerApi()._state.shuffle);
    },
    getRepeat() {
      return playerApi()._state.repeat;
    },
    setRepeat(mode) {
      return playerApi().setRepeat(mode);
    },
    toggleRepeat() {
      return playerApi().setRepeat((playerApi()._state.repeat + 1) % REPEAT_MODES);
    },
    getHeart() {
      var _a;
      const item = playerApi()._state.item;
      return ((_a = item == null ? void 0 : item.metadata) == null ? void 0 : _a["collection.in_collection"]) === "true";
    },
    async isHearted(uri) {
      var _a;
      const target = uri != null ? uri : (_a = playerApi()._state.item) == null ? void 0 : _a.uri;
      if (!target)
        return false;
      const [contained] = await libraryApi().contains(target);
      return Boolean(contained);
    },
    async setHeart(hearted) {
      var _a;
      const uri = (_a = playerApi()._state.item) == null ? void 0 : _a.uri;
      if (!uri)
        throw new Error("No track is currently playing");
      const request = { uris: [uri] };
      await (hearted ? libraryApi().add(request) : libraryApi().remove(request));
    },
    toggleHeart() {
      return Player.setHeart(!Player.getHeart());
    },
    addEventListener(type, listener) {
      if (isDerived(type)) {
        ensureUpdateSubscription();
        let listeners = derivedListeners.get(type);
        if (!listeners) {
          listeners = /* @__PURE__ */ new Set();
          derivedListeners.set(type, listeners);
        }
        listeners.add(listener);
        return;
      }
      const unsubscribe = playerApi().getEvents().addListener(type, listener);
      let handles = nativeHandles.get(type);
      if (!handles) {
        handles = /* @__PURE__ */ new Map();
        nativeHandles.set(type, handles);
      }
      handles.set(listener, unsubscribe);
    },
    removeEventListener(type, listener) {
      var _a;
      if (isDerived(type)) {
        (_a = derivedListeners.get(type)) == null ? void 0 : _a.delete(listener);
        return;
      }
      const handles = nativeHandles.get(type);
      const unsubscribe = handles == null ? void 0 : handles.get(listener);
      if (unsubscribe) {
        unsubscribe();
        handles == null ? void 0 : handles.delete(listener);
      }
    },
    addToQueue(tracks) {
      return queueApi().addToQueue(tracks);
    },
    removeFromQueue(tracks) {
      return queueApi().removeFromQueue(tracks);
    },
    clearQueue() {
      return playerApi().clearQueue();
    },
    formatTime(ms) {
      let seconds = Math.floor(ms / 1e3);
      const minutes = Math.floor(seconds / 60);
      seconds -= minutes * 60;
      return `${minutes}:${seconds > 9 ? "" : "0"}${seconds}`;
    }
  };
  var Platform = {
    get PlayerAPI() {
      return playerApi();
    },
    get PlaybackAPI() {
      return playbackApi();
    },
    get LibraryAPI() {
      return libraryApi();
    },
    get History() {
      return getService("History");
    }
  };

  // src/platform/uri.ts
  var URI_TYPES = [
    "track",
    "album",
    "artist",
    "playlist",
    "episode",
    "show",
    "user",
    "local"
  ];
  var isUriType = (value) => URI_TYPES.includes(value);
  var SpotifyUri = class {
    constructor(type, id) {
      this.type = type;
      this.id = id;
    }
    toString() {
      return `spotify:${this.type}:${this.id}`;
    }
    toURL() {
      return `https://open.spotify.com/${this.type}/${this.id}`;
    }
    static fromString(input) {
      if (typeof input !== "string")
        return null;
      const trimmed = input.trim();
      if (!trimmed)
        return null;
      if (trimmed.startsWith("spotify:")) {
        const parts = trimmed.split(":").filter(Boolean);
        const id2 = parts[parts.length - 1];
        const type2 = parts[parts.length - 2];
        if (!id2 || !type2 || !isUriType(type2))
          return null;
        return new SpotifyUri(type2, id2);
      }
      const match = trimmed.match(
        /open\.spotify\.com\/(?:intl-[a-z-]+\/)?([a-z]+)\/([a-zA-Z0-9]+)/i
      );
      if (!match)
        return null;
      const [, type, id] = match;
      const lowered = type.toLowerCase();
      if (!isUriType(lowered))
        return null;
      return new SpotifyUri(lowered, id);
    }
  };
  var URI = {
    fromString: SpotifyUri.fromString,
    Type: URI_TYPES
  };

  // src/platform/index.ts
  var bootstrapPlatform = async (timeoutMs) => {
    await getRegistry(timeoutMs);
    return listServices();
  };

  // src/settings.json
  var nameId = "spicetify-websocket-client";

  // src/ui/components/WebsocketButton.tsx
  var { React: React3 } = Spicetify;
  var scrollToSettings = async () => {
    const websocketSettings = await asyncElement(`[id="${nameId}"]`);
    if (websocketSettings) {
      websocketSettings.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };
  var openSettingsPage = () => {
    var _a, _b;
    const history = (_b = (_a = Spicetify.Platform) == null ? void 0 : _a.History) != null ? _b : Platform.History;
    history.push("/preferences");
    setTimeout(scrollToSettings, 500);
  };
  var openDialog = () => {
    Spicetify.PopupModal.display({
      title: "Websocket client",
      content: /* @__PURE__ */ React3.createElement(WebsocketDialogContent, {
        onOpenSettings: () => {
          Spicetify.PopupModal.hide();
          openSettingsPage();
        }
      })
    });
  };
  var FallbackButton = ({ children, onClick }) => /* @__PURE__ */ React3.createElement("button", {
    type: "button",
    onClick,
    style: { background: "transparent", border: "none", padding: 8, cursor: "pointer", display: "flex" }
  }, children);
  var FallbackTooltip = ({ children }) => /* @__PURE__ */ React3.createElement(React3.Fragment, null, children);
  var WebsocketButton = () => {
    var _a, _b, _c, _d;
    const status = useWebsocketStatus();
    const statusText = getStatusText(status);
    const Button = (_b = (_a = Spicetify.ReactComponent) == null ? void 0 : _a.ButtonTertiary) != null ? _b : FallbackButton;
    const TooltipWrapper = (_d = (_c = Spicetify.ReactComponent) == null ? void 0 : _c.TooltipWrapper) != null ? _d : FallbackTooltip;
    return /* @__PURE__ */ React3.createElement(TooltipWrapper, {
      label: statusText
    }, /* @__PURE__ */ React3.createElement(Button, {
      buttonSize: "sm",
      "aria-label": statusText,
      onClick: openDialog
    }, /* @__PURE__ */ React3.createElement("div", {
      style: { display: "flex", alignItems: "center" }
    }, /* @__PURE__ */ React3.createElement(WebsocketIcon, {
      status
    }))));
  };

  // src/config/settings-section.tsx
  var { React: React4, ReactDOM } = Spicetify;
  var SETTINGS_PATH = "/preferences";
  var NATIVE_PAGE_SELECTOR = '[data-testid="settings-page"]';
  var LEGACY_CONTAINER_SELECTOR = ".main-view-container__scroll-node-child main div";
  var inputStyle = {
    boxSizing: "border-box",
    width: "100%",
    maxWidth: 220,
    height: 32,
    padding: "0 12px",
    border: "1px solid var(--essential-subdued, #7c7c7c)",
    borderRadius: 4,
    background: "var(--background-tinted-base, #2a2a2a)",
    color: "var(--text-base, #fff)",
    fontSize: "0.875rem"
  };
  var SettingsSection = class {
    constructor(name, settingsId) {
      this.name = name;
      this.settingsId = settingsId;
      this.fields = {};
      this.observer = null;
      this.scheduled = false;
      this.unmount = null;
      this.FieldsContainer = () => /* @__PURE__ */ React4.createElement("div", {
        className: "x-settings-section",
        style: { marginTop: 24 }
      }, /* @__PURE__ */ React4.createElement("h2", {
        style: { fontSize: "1.5rem", fontWeight: 700, margin: "0 0 8px", color: "var(--text-base, #fff)" }
      }, this.name), Object.entries(this.fields).map(([nameId2, field]) => /* @__PURE__ */ React4.createElement(this.Field, {
        key: nameId2,
        nameId: nameId2,
        field
      })));
      this.Field = ({ nameId: nameId2, field }) => {
        const id = `${this.settingsId}.${nameId2}`;
        const [value, setValue] = React4.useState(() => {
          var _a;
          return (_a = this.getFieldValue(nameId2)) != null ? _a : field.defaultValue;
        });
        const update = (next) => {
          setValue(next);
          this.setFieldValue(nameId2, next);
        };
        return /* @__PURE__ */ React4.createElement("div", {
          className: "x-settings-row",
          "data-settings-row": "true"
        }, /* @__PURE__ */ React4.createElement("div", {
          className: "x-settings-firstColumn"
        }, /* @__PURE__ */ React4.createElement("label", {
          htmlFor: id,
          style: { color: "var(--text-subdued, #b3b3b3)", fontSize: "0.875rem" }
        }, field.description)), /* @__PURE__ */ React4.createElement("div", {
          className: "x-settings-secondColumn"
        }, field.type === "input" ? /* @__PURE__ */ React4.createElement("input", {
          id,
          dir: "ltr",
          style: inputStyle,
          type: field.inputType || "text",
          value,
          onChange: (event) => {
            var _a;
            update(event.currentTarget.value);
            (_a = field.onChange) == null ? void 0 : _a.call(field, event.currentTarget.value);
          }
        }) : /* @__PURE__ */ React4.createElement("label", {
          className: "x-toggle-wrapper"
        }, /* @__PURE__ */ React4.createElement("input", {
          id,
          className: "x-toggle-input",
          type: "checkbox",
          checked: Boolean(value),
          onChange: (event) => {
            var _a;
            update(event.currentTarget.checked);
            (_a = field.onChange) == null ? void 0 : _a.call(field, event.currentTarget.checked);
          }
        }), /* @__PURE__ */ React4.createElement("span", {
          className: "x-toggle-indicatorWrapper"
        }, /* @__PURE__ */ React4.createElement("span", {
          className: "x-toggle-indicator"
        })))));
      };
    }
    addInput(nameId2, description, defaultValue, onChange, inputType) {
      this.fields[nameId2] = { type: "input", description, defaultValue, inputType, onChange };
    }
    addToggle(nameId2, description, defaultValue, onChange) {
      this.fields[nameId2] = { type: "toggle", description, defaultValue, onChange };
    }
    getFieldValue(nameId2) {
      var _a;
      const raw = Spicetify.LocalStorage.get(`${this.settingsId}.${nameId2}`);
      if (!raw)
        return void 0;
      try {
        return (_a = JSON.parse(raw)) == null ? void 0 : _a.value;
      } catch (e) {
        return void 0;
      }
    }
    setFieldValue(nameId2, value) {
      Spicetify.LocalStorage.set(`${this.settingsId}.${nameId2}`, JSON.stringify({ value }));
    }
    async pushSettings() {
      var _a;
      for (const [nameId2, field] of Object.entries(this.fields)) {
        if (this.getFieldValue(nameId2) === void 0) {
          this.setFieldValue(nameId2, field.defaultValue);
        }
      }
      (_a = this.observer) == null ? void 0 : _a.disconnect();
      this.observer = new MutationObserver(() => this.scheduleInject());
      this.observer.observe(document.body, { childList: true, subtree: true });
      this.scheduleInject();
    }
    scheduleInject() {
      if (this.scheduled)
        return;
      this.scheduled = true;
      requestAnimationFrame(() => {
        this.scheduled = false;
        this.inject();
      });
    }
    isOnSettingsPage() {
      var _a, _b, _c;
      const pathname = (_c = (_b = (_a = Spicetify.Platform) == null ? void 0 : _a.History) == null ? void 0 : _b.location) == null ? void 0 : _c.pathname;
      return pathname === void 0 || pathname === SETTINGS_PATH;
    }
    findNativeSections(page) {
      return Array.from(page.querySelectorAll(".x-settings-section")).filter(
        (section) => !section.closest(`[id="${this.settingsId}"]`)
      );
    }
    findSettingsPage() {
      var _a;
      return (_a = document.querySelector(NATIVE_PAGE_SELECTOR)) != null ? _a : document.querySelector(LEGACY_CONTAINER_SELECTOR);
    }
    inject() {
      var _a;
      if (!this.isOnSettingsPage())
        return;
      const page = this.findSettingsPage();
      if (!page)
        return;
      const nativeSections = this.findNativeSections(page);
      if (nativeSections.length === 0)
        return;
      const existing = document.getElementById(this.settingsId);
      if (existing && page.contains(existing))
        return;
      (_a = this.unmount) == null ? void 0 : _a.call(this);
      this.unmount = null;
      existing == null ? void 0 : existing.remove();
      const container = document.createElement("div");
      container.id = this.settingsId;
      const lastNative = nativeSections[nativeSections.length - 1];
      lastNative.insertAdjacentElement("afterend", container);
      const element = /* @__PURE__ */ React4.createElement(this.FieldsContainer, null);
      if (typeof ReactDOM.createRoot === "function") {
        const root = ReactDOM.createRoot(container);
        root.render(element);
        this.unmount = () => root.unmount();
      } else {
        ReactDOM.render(element, container);
        this.unmount = () => ReactDOM.unmountComponentAtNode(container);
      }
    }
  };

  // src/config/defaults.ts
  var defaultWebsocketAddress = "127.0.0.1";
  var defaultWebsocketPort = "9090";
  var defaultWebsocketEndpoint = "/";
  var defaultStartOnLaunch = false;
  var defaultReconnect = true;
  var defaultReconnectDelayMs = 1e3;
  var defaultReconnectMaxDelayMs = 3e4;
  var SETTING_KEYS = {
    address: "websocketAddress",
    port: "websocketPort",
    endpoint: "websocketEndpoint",
    startOnLaunch: "startWebsocketOnLaunch",
    reconnect: "websocketReconnect",
    reconnectDelayMs: "websocketReconnectDelayMs",
    reconnectMaxDelayMs: "websocketReconnectMaxDelayMs"
  };

  // src/config/provider.ts
  var provider = null;
  var setSettingsProvider = (next) => {
    provider = next;
  };
  var getSettingValue = (name) => {
    if (!provider)
      return void 0;
    try {
      return provider.getFieldValue(name);
    } catch (error) {
      console.error(`Failed to read setting "${name}"`, error);
      return void 0;
    }
  };

  // src/config/settings.ts
  var settings = new SettingsSection("Websocket integration", nameId);
  async function addSettings() {
    settings.addInput(SETTING_KEYS.address, "Address", defaultWebsocketAddress);
    settings.addInput(SETTING_KEYS.port, "Port", defaultWebsocketPort, void 0, "number");
    settings.addInput(SETTING_KEYS.endpoint, "Endpoint", defaultWebsocketEndpoint);
    settings.addToggle(SETTING_KEYS.startOnLaunch, "Start on launch", defaultStartOnLaunch);
    settings.addToggle(SETTING_KEYS.reconnect, "Reconnect automatically", defaultReconnect);
    settings.addInput(
      SETTING_KEYS.reconnectDelayMs,
      "Reconnect delay (ms)",
      String(defaultReconnectDelayMs),
      void 0,
      "number"
    );
    settings.addInput(
      SETTING_KEYS.reconnectMaxDelayMs,
      "Max reconnect delay (ms)",
      String(defaultReconnectMaxDelayMs),
      void 0,
      "number"
    );
    await settings.pushSettings();
    setSettingsProvider(settings);
  }

  // src/log/notify.ts
  var notifier = (message, isError) => {
    if (isError)
      console.error(message);
    else
      console.log(message);
  };
  var setNotifier = (next) => {
    notifier = next;
  };
  var notify = (message, isError) => {
    try {
      notifier(message, isError);
    } catch (error) {
      console.error("Notifier threw", error);
    }
  };

  // src/websocket/incoming/util.ts
  var SPOTIFY_TRACK_URL_REGEX = /(?:spotify:(track):|(?:open|play)\.spotify\.com\/(?:intl-[a-zA-Z-]+\/)?(?:embed(?:-legacy)?\/)?(track)\/)([a-zA-Z0-9]{22})(?![a-zA-Z0-9])/;
  function spotifyUrlToUri(input) {
    const match = input.trim().match(SPOTIFY_TRACK_URL_REGEX);
    if (!match)
      return null;
    const [, uriType, urlType, id] = match;
    const type = uriType != null ? uriType : urlType;
    return `spotify:${type}:${id}`;
  }
  function convertSpicetifyImagesEntities(spicetifyImages) {
    if (!spicetifyImages)
      return void 0;
    const images = spicetifyImages.map((image) => ({
      url: image.url,
      label: image.label
    }));
    return images;
  }
  function toPlayerTrack(spicetifyPlayerTrack) {
    if (!spicetifyPlayerTrack)
      return null;
    const playerTrack = {
      type: spicetifyPlayerTrack.type,
      uri: spicetifyPlayerTrack.uri,
      name: spicetifyPlayerTrack.name,
      mediaType: spicetifyPlayerTrack.mediaType,
      duration: spicetifyPlayerTrack.duration.milliseconds,
      album: {
        uri: spicetifyPlayerTrack.album.uri,
        name: spicetifyPlayerTrack.album.name,
        images: convertSpicetifyImagesEntities(spicetifyPlayerTrack.album.images)
      },
      artists: spicetifyPlayerTrack.artists,
      images: spicetifyPlayerTrack.images
    };
    return playerTrack;
  }
  function toPlayerTrackArray(spicetifyPlayerTracks) {
    const playerTracks = [];
    if (spicetifyPlayerTracks) {
      for (let i = 0; i < spicetifyPlayerTracks.length; i++) {
        const track = toPlayerTrack(spicetifyPlayerTracks[i]);
        if (track)
          playerTracks.push(track);
      }
    }
    return playerTracks;
  }
  function getPlayerState() {
    var _a, _b, _c, _d;
    const currentTrack = toPlayerTrack(Player.data.item);
    if (!currentTrack)
      return null;
    const previousTrack = (_b = (_a = Player.data.previousItems) == null ? void 0 : _a[0]) != null ? _b : null;
    const nextTracks = (_c = Player.data.nextItems) != null ? _c : null;
    const playerState = {
      isPlaying: Player.isPlaying(),
      progress: Player.getProgress(),
      duration: Player.getDuration(),
      isMuted: Player.getMute(),
      volume: Player.getVolume(),
      isShuffling: Player.getShuffle(),
      repeatMode: Player.getRepeat(),
      currentTrack,
      previousTrack: previousTrack ? (_d = toPlayerTrack(previousTrack)) != null ? _d : void 0 : void 0,
      nextTracks: nextTracks ? toPlayerTrackArray(nextTracks) : void 0
    };
    return playerState;
  }
  function safeParseUri(uri) {
    if (uri == null)
      return null;
    try {
      return SpotifyUri.fromString(uri);
    } catch (e) {
      return null;
    }
  }
  function toNumber(value) {
    return isNumber(value) ? Number(value) : null;
  }
  function isNumber(value) {
    if (typeof value === "number") {
      return Number.isFinite(value);
    }
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (!/^[-+]?(?:\d+|\d*\.\d+)$/.test(trimmed)) {
        return false;
      }
      const parsed = Number(trimmed);
      return Number.isFinite(parsed);
    }
    return false;
  }

  // src/websocket/outgoing/song-change.ts
  var handleSongChange = (websocketClient) => {
    var _a, _b;
    const currentItem = (_b = (_a = Player.data) == null ? void 0 : _a.item) != null ? _b : void 0;
    const currentTrack = toPlayerTrack(currentItem);
    if (!currentTrack) {
      console.warn("No current track data available");
      return;
    }
    const objectToSend = {
      eventName: "SongChanged" /* SONG_CHANGED */,
      payload: currentTrack
    };
    websocketClient.sendWebsocketMessage(objectToSend);
  };
  var registerSongChangeListener = (websocketClient) => {
    Player.addEventListener("songchange", () => handleSongChange(websocketClient));
  };

  // src/websocket/outgoing/queue-change.ts
  var handleQueueChange = (websocketClient) => {
    var _a, _b;
    const nextItems = (_b = (_a = Player.data) == null ? void 0 : _a.nextItems) != null ? _b : void 0;
    const nextTracks = [];
    if (nextItems != void 0) {
      for (let i = 0; i < nextItems.length; i++) {
        const track = toPlayerTrack(nextItems[i]);
        if (track)
          nextTracks.push(track);
      }
      const objectToSend = {
        eventName: "QueueChanged" /* QUEUE_CHANGED */,
        payload: nextTracks
      };
      websocketClient.sendWebsocketMessage(objectToSend);
    } else {
      console.warn("No next tracks data available");
    }
  };
  var registerQueueChangeListener = (websocketClient) => {
    Player.addEventListener("queue_update", () => handleQueueChange(websocketClient));
  };

  // src/websocket/incoming/respond.ts
  var ACTION_TIMEOUT_MS = 1e4;
  var errorMessage = (error) => error instanceof Error ? error.message : String(error);
  function sendResponse(websocketClient, request, body) {
    if (request.callback != void 0 && request.callback !== true)
      return;
    const response = {
      eventName: "Response",
      status: body.status,
      requestName: request.requestName,
      requestId: request.requestId,
      message: body.message,
      payload: body.payload
    };
    websocketClient.sendWebsocketMessage(response);
  }
  function rejectRequest(websocketClient, request, message, payload) {
    sendResponse(websocketClient, request, { status: "error", message, payload });
  }
  var withTimeout = (promise, timeoutMs) => new Promise((resolve, reject) => {
    const timer = window.setTimeout(
      () => reject(new Error(`Spotify did not respond within ${timeoutMs / 1e3} seconds`)),
      timeoutMs
    );
    promise.then(
      (value) => {
        window.clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        window.clearTimeout(timer);
        reject(error);
      }
    );
  });
  async function runAndRespond(websocketClient, request, action, payload, failureMessage = "Request failed") {
    try {
      await withTimeout(Promise.resolve().then(action), ACTION_TIMEOUT_MS);
      sendResponse(websocketClient, request, { status: "ok", payload });
    } catch (error) {
      console.error(`${request.requestName} failed`, error);
      sendResponse(websocketClient, request, {
        status: "error",
        message: `${failureMessage}: ${errorMessage(error)}`,
        payload
      });
    }
  }

  // src/websocket/incoming/play.ts
  function handleRequest(websocketClient, websocketMessage) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.play(), void 0, "Failed to play");
  }
  var PlayAction = {
    requestName: "Play" /* PLAY */,
    execute: (message, websocketClient) => handleRequest(websocketClient, message)
  };

  // src/websocket/incoming/play-uri.ts
  function handleRequest2(websocketClient, websocketMessage) {
    const uri = websocketMessage.payload.uri;
    const trackUri = typeof uri === "string" ? safeParseUri(uri) : null;
    if (typeof uri !== "string" || (trackUri == null ? void 0 : trackUri.type) !== "track") {
      rejectRequest(
        websocketClient,
        websocketMessage,
        `Failed to play URI: ${uri}. Invalid Spotify track URI.`,
        { uri }
      );
      return;
    }
    return runAndRespond(websocketClient, websocketMessage, () => Player.playUri(uri), { uri }, `Failed to play URI ${uri}`);
  }
  var PlayUriAction = {
    requestName: "PlayUri" /* PLAY_URI */,
    execute: (message, websocketClient) => handleRequest2(websocketClient, message)
  };

  // src/websocket/incoming/play-url.ts
  function handleRequest3(websocketClient, websocketMessage) {
    var _a;
    const url = websocketMessage.payload.url;
    const uri = typeof url === "string" ? spotifyUrlToUri(url) : null;
    if (uri === null || ((_a = safeParseUri(uri)) == null ? void 0 : _a.type) !== "track") {
      rejectRequest(
        websocketClient,
        websocketMessage,
        `Failed to play URL: ${url}. Invalid Spotify track URL.`,
        { url }
      );
      return;
    }
    return runAndRespond(websocketClient, websocketMessage, () => Player.playUri(uri), { url }, `Failed to play URL ${url}`);
  }
  var PlayUrlAction = {
    requestName: "PlayUrl" /* PLAY_URL */,
    execute: (message, websocketClient) => handleRequest3(websocketClient, message)
  };

  // src/websocket/incoming/pause.ts
  function handleRequest4(websocketClient, websocketMessage) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.pause(), void 0, "Failed to pause");
  }
  var PauseAction = {
    requestName: "Pause" /* PAUSE */,
    execute: (message, websocketClient) => handleRequest4(websocketClient, message)
  };

  // src/websocket/incoming/toggle-play.ts
  function handleRequest5(websocketClient, websocketMessage) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.togglePlay(), void 0, "Failed to toggle play");
  }
  var TogglePlayAction = {
    requestName: "TogglePlay" /* TOGGLE_PLAY */,
    execute: (message, websocketClient) => handleRequest5(websocketClient, message)
  };

  // src/websocket/incoming/next-song.ts
  function handleRequest6(websocketClient, websocketMessage) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.next(), void 0, "Failed to skip to the next song");
  }
  var NextSongAction = {
    requestName: "NextSong" /* NEXT_SONG */,
    execute: (message, websocketClient) => handleRequest6(websocketClient, message)
  };

  // src/websocket/incoming/back.ts
  function handleRequest7(websocketClient, websocketMessage) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.back(), void 0, "Failed to go back");
  }
  var BackAction = {
    requestName: "Back" /* BACK */,
    execute: (message, websocketClient) => handleRequest7(websocketClient, message)
  };

  // src/websocket/incoming/previous-song.ts
  async function playPreviousSong() {
    await Player.skipBack(99999999);
    await Player.back();
  }
  function handleRequest8(websocketClient, websocketMessage) {
    return runAndRespond(websocketClient, websocketMessage, playPreviousSong, void 0, "Failed to go to the previous song");
  }
  var PreviousSongAction = {
    requestName: "PreviousSong" /* PREVIOUS_SONG */,
    execute: (message, websocketClient) => handleRequest8(websocketClient, message)
  };

  // src/websocket/incoming/skip-forward.ts
  function handleRequest9(websocketClient, websocketMessage) {
    const raw = websocketMessage.payload.amount;
    if (raw === void 0 || raw === null) {
      return runAndRespond(websocketClient, websocketMessage, () => Player.skipForward(), {}, "Failed to skip forward");
    }
    const amount = toNumber(raw);
    if (amount === null || amount <= 0) {
      rejectRequest(
        websocketClient,
        websocketMessage,
        `Invalid value ${JSON.stringify(raw)} for "amount". Expected a positive number of milliseconds.`,
        { amount: raw }
      );
      return;
    }
    return runAndRespond(websocketClient, websocketMessage, () => Player.skipForward(amount), { amount }, "Failed to skip forward");
  }
  var SkipForwardAction = {
    requestName: "SkipForward" /* SKIP_FORWARD */,
    execute: (message, websocketClient) => handleRequest9(websocketClient, message)
  };

  // src/websocket/incoming/skip-back.ts
  function handleRequest10(websocketClient, websocketMessage) {
    const raw = websocketMessage.payload.amount;
    if (raw === void 0 || raw === null) {
      return runAndRespond(websocketClient, websocketMessage, () => Player.skipBack(), {}, "Failed to skip back");
    }
    const amount = toNumber(raw);
    if (amount === null || amount <= 0) {
      rejectRequest(
        websocketClient,
        websocketMessage,
        `Invalid value ${JSON.stringify(raw)} for "amount". Expected a positive number of milliseconds.`,
        { amount: raw }
      );
      return;
    }
    return runAndRespond(websocketClient, websocketMessage, () => Player.skipBack(amount), { amount }, "Failed to skip back");
  }
  var SkipBackAction = {
    requestName: "SkipBack" /* SKIP_BACK */,
    execute: (message, websocketClient) => handleRequest10(websocketClient, message)
  };

  // src/websocket/incoming/seek.ts
  function handleRequest11(websocketClient, websocketMessage) {
    const position = toNumber(websocketMessage.payload.position);
    if (position === null || position < 0) {
      rejectRequest(
        websocketClient,
        websocketMessage,
        `Invalid value ${JSON.stringify(websocketMessage.payload.position)} for "position". Expected a fraction between 0 and 1, or a position in milliseconds.`,
        { position: websocketMessage.payload.position }
      );
      return;
    }
    return runAndRespond(websocketClient, websocketMessage, () => Player.seek(position), { position }, "Failed to seek");
  }
  var SeekAction = {
    requestName: "Seek" /* SEEK */,
    execute: (message, websocketClient) => handleRequest11(websocketClient, message)
  };

  // src/websocket/incoming/set-shuffle.ts
  function handleRequest12(websocketClient, websocketMessage) {
    const state = websocketMessage.payload.state;
    if (typeof state !== "boolean") {
      rejectRequest(
        websocketClient,
        websocketMessage,
        `Invalid value ${JSON.stringify(state)} for "state". Expected true or false.`,
        { state }
      );
      return;
    }
    return runAndRespond(websocketClient, websocketMessage, () => Player.setShuffle(state), { state }, "Failed to set shuffle");
  }
  var SetShuffleAction = {
    requestName: "SetShuffle" /* SET_SHUFFLE */,
    execute: (message, websocketClient) => handleRequest12(websocketClient, message)
  };

  // src/websocket/incoming/toggle-shuffle.ts
  function handleRequest13(websocketClient, websocketMessage) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.toggleShuffle(), void 0, "Failed to toggle shuffle");
  }
  var ToggleShuffleAction = {
    requestName: "ToggleShuffle" /* TOGGLE_SHUFFLE */,
    execute: (message, websocketClient) => handleRequest13(websocketClient, message)
  };

  // src/websocket/incoming/set-repeat.ts
  function handleRequest14(websocketClient, websocketMessage) {
    const mode = toNumber(websocketMessage.payload.mode);
    if (mode !== 0 && mode !== 1 && mode !== 2) {
      rejectRequest(
        websocketClient,
        websocketMessage,
        `Invalid value ${JSON.stringify(websocketMessage.payload.mode)} for "mode". Expected 0 (off), 1 (context) or 2 (track).`,
        { mode: websocketMessage.payload.mode }
      );
      return;
    }
    return runAndRespond(websocketClient, websocketMessage, () => Player.setRepeat(mode), { mode }, "Failed to set repeat");
  }
  var SetRepeatAction = {
    requestName: "SetRepeat" /* SET_REPEAT */,
    execute: (message, websocketClient) => handleRequest14(websocketClient, message)
  };

  // src/websocket/incoming/toggle-repeat.ts
  function handleRequest15(websocketClient, websocketMessage) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.toggleRepeat(), void 0, "Failed to toggle repeat");
  }
  var ToggleRepeatAction = {
    requestName: "ToggleRepeat" /* TOGGLE_REPEAT */,
    execute: (message, websocketClient) => handleRequest15(websocketClient, message)
  };

  // src/websocket/incoming/set-volume.ts
  function handleRequest16(websocketClient, websocketMessage) {
    const level = toNumber(websocketMessage.payload.level);
    if (level === null) {
      rejectRequest(
        websocketClient,
        websocketMessage,
        `Invalid value ${JSON.stringify(websocketMessage.payload.level)} for "level". Expected a number between 0 and 1.`,
        { level: websocketMessage.payload.level }
      );
      return;
    }
    const clamped = Math.max(0, Math.min(level, 1));
    return runAndRespond(websocketClient, websocketMessage, () => Player.setVolume(clamped), { level: clamped }, "Failed to set volume");
  }
  var SetVolumeAction = {
    requestName: "SetVolume" /* SET_VOLUME */,
    execute: (message, websocketClient) => handleRequest16(websocketClient, message)
  };

  // src/websocket/incoming/decrease-volume.ts
  function handleRequest17(websocketClient, websocketMessage) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.decreaseVolume(), void 0, "Failed to decrease volume");
  }
  var DecreaseVolumeAction = {
    requestName: "DecreaseVolume" /* DECREASE_VOLUME */,
    execute: (message, websocketClient) => handleRequest17(websocketClient, message)
  };

  // src/websocket/incoming/increase-volume.ts
  function handleRequest18(websocketClient, websocketMessage) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.increaseVolume(), void 0, "Failed to increase volume");
  }
  var IncreaseVolumeAction = {
    requestName: "IncreaseVolume" /* INCREASE_VOLUME */,
    execute: (message, websocketClient) => handleRequest18(websocketClient, message)
  };

  // src/websocket/incoming/set-mute.ts
  function handleRequest19(websocketClient, websocketMessage) {
    const state = websocketMessage.payload.state;
    if (typeof state !== "boolean") {
      rejectRequest(
        websocketClient,
        websocketMessage,
        `Invalid value ${JSON.stringify(state)} for "state". Expected true or false.`,
        { state }
      );
      return;
    }
    return runAndRespond(websocketClient, websocketMessage, () => Player.setMute(state), { state }, "Failed to set mute");
  }
  var SetMuteAction = {
    requestName: "SetMute" /* SET_MUTE */,
    execute: (message, websocketClient) => handleRequest19(websocketClient, message)
  };

  // src/websocket/incoming/toggle-mute.ts
  function handleRequest20(websocketClient, websocketMessage) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.toggleMute(), void 0, "Failed to toggle mute");
  }
  var ToggleMuteAction = {
    requestName: "ToggleMute" /* TOGGLE_MUTE */,
    execute: (message, websocketClient) => handleRequest20(websocketClient, message)
  };

  // src/websocket/incoming/add-to-queue-uri.ts
  function handleRequest21(websocketClient, websocketMessage) {
    const uri = websocketMessage.payload.uri;
    const trackUri = typeof uri === "string" ? safeParseUri(uri) : null;
    if (typeof uri !== "string" || (trackUri == null ? void 0 : trackUri.type) !== "track") {
      rejectRequest(
        websocketClient,
        websocketMessage,
        `Failed to queue URI: ${uri}. Invalid Spotify track URI.`,
        { uri }
      );
      return;
    }
    return runAndRespond(websocketClient, websocketMessage, () => Player.addToQueue([{ uri }]), { uri }, `Failed to queue URI ${uri}`);
  }
  var AddToQueueUriAction = {
    requestName: "AddToQueueUri" /* ADD_TO_QUEUE_URI */,
    execute: (message, websocketClient) => handleRequest21(websocketClient, message)
  };

  // src/websocket/incoming/add-to-queue-url.ts
  function handleRequest22(websocketClient, websocketMessage) {
    var _a;
    const url = websocketMessage.payload.url;
    const uri = typeof url === "string" ? spotifyUrlToUri(url) : null;
    if (uri === null || ((_a = safeParseUri(uri)) == null ? void 0 : _a.type) !== "track") {
      rejectRequest(
        websocketClient,
        websocketMessage,
        `Failed to queue URL: ${url}. Invalid Spotify track URL.`,
        { url }
      );
      return;
    }
    return runAndRespond(websocketClient, websocketMessage, () => Player.addToQueue([{ uri }]), { url }, `Failed to queue URL ${url}`);
  }
  var AddToQueueUrlAction = {
    requestName: "AddToQueueUrl" /* ADD_TO_QUEUE_URL */,
    execute: (message, websocketClient) => handleRequest22(websocketClient, message)
  };

  // src/websocket/incoming/remove-from-queue-uri.ts
  function handleRequest23(websocketClient, websocketMessage) {
    const uri = websocketMessage.payload.uri;
    const trackUri = typeof uri === "string" ? safeParseUri(uri) : null;
    if (typeof uri !== "string" || (trackUri == null ? void 0 : trackUri.type) !== "track") {
      rejectRequest(
        websocketClient,
        websocketMessage,
        `Failed to remove URI: ${uri}. Invalid Spotify track URI.`,
        { uri }
      );
      return;
    }
    return runAndRespond(websocketClient, websocketMessage, () => Player.removeFromQueue([{ uri }]), { uri }, `Failed to remove URI ${uri}`);
  }
  var RemoveFromQueueUriAction = {
    requestName: "RemoveFromQueueUri" /* REMOVE_FROM_QUEUE_URI */,
    execute: (message, websocketClient) => handleRequest23(websocketClient, message)
  };

  // src/websocket/incoming/remove-from-queue-url.ts
  function handleRequest24(websocketClient, websocketMessage) {
    var _a;
    const url = websocketMessage.payload.url;
    const uri = typeof url === "string" ? spotifyUrlToUri(url) : null;
    if (uri === null || ((_a = safeParseUri(uri)) == null ? void 0 : _a.type) !== "track") {
      rejectRequest(
        websocketClient,
        websocketMessage,
        `Failed to remove URL: ${url}. Invalid Spotify track URL.`,
        { url }
      );
      return;
    }
    return runAndRespond(websocketClient, websocketMessage, () => Player.removeFromQueue([{ uri }]), { url }, `Failed to remove URL ${url}`);
  }
  var RemoveFromQueueUrlAction = {
    requestName: "RemoveFromQueueUrl" /* REMOVE_FROM_QUEUE_URL */,
    execute: (message, websocketClient) => handleRequest24(websocketClient, message)
  };

  // src/websocket/incoming/clear-queue.ts
  function handleRequest25(websocketClient, websocketMessage) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.clearQueue(), void 0, "Failed to clear the queue");
  }
  var ClearQueueAction = {
    requestName: "ClearQueue" /* CLEAR_QUEUE */,
    execute: (message, websocketClient) => handleRequest25(websocketClient, message)
  };

  // src/websocket/incoming/set-heart.ts
  function handleRequest26(websocketClient, websocketMessage) {
    const status = websocketMessage.payload.status;
    if (typeof status !== "boolean") {
      rejectRequest(
        websocketClient,
        websocketMessage,
        `Invalid value ${JSON.stringify(status)} for "status". Expected true or false.`,
        { status }
      );
      return;
    }
    return runAndRespond(websocketClient, websocketMessage, () => Player.setHeart(status), { status }, "Failed to set heart");
  }
  var SetHeartAction = {
    requestName: "SetHeart" /* SET_HEART */,
    execute: (message, websocketClient) => handleRequest26(websocketClient, message)
  };

  // src/websocket/incoming/toggle-heart.ts
  function handleRequest27(websocketClient, websocketMessage) {
    return runAndRespond(websocketClient, websocketMessage, () => Player.toggleHeart(), void 0, "Failed to toggle heart");
  }
  var ToggleHeartAction = {
    requestName: "ToggleHeart" /* TOGGLE_HEART */,
    execute: (message, websocketClient) => handleRequest27(websocketClient, message)
  };

  // src/websocket/incoming/get-play-pause.ts
  function handleRequest28(websocketClient, websocketMessage) {
    const response = {
      eventName: "Response",
      status: "ok",
      requestName: "GetPlayPause" /* GET_PLAY_PAUSE */,
      requestId: websocketMessage.requestId,
      payload: {
        isPlaying: Player.isPlaying()
      }
    };
    websocketClient.sendWebsocketMessage(response);
  }
  var GetPlayPauseAction = {
    requestName: "GetPlayPause" /* GET_PLAY_PAUSE */,
    execute: (message, websocketClient) => handleRequest28(websocketClient, message)
  };

  // src/websocket/incoming/get-duration.ts
  function handleRequest29(websocketClient, websocketMessage) {
    const response = {
      eventName: "Response",
      status: "ok",
      requestName: "GetDuration" /* GET_DURATION */,
      requestId: websocketMessage.requestId,
      payload: {
        duration: Player.getDuration()
      }
    };
    websocketClient.sendWebsocketMessage(response);
  }
  var GetDurationAction = {
    requestName: "GetDuration" /* GET_DURATION */,
    execute: (message, websocketClient) => handleRequest29(websocketClient, message)
  };

  // src/websocket/incoming/get-mute.ts
  function handleRequest30(websocketClient, websocketMessage) {
    const response = {
      eventName: "Response",
      status: "ok",
      requestName: "GetMute" /* GET_MUTE */,
      requestId: websocketMessage.requestId,
      payload: {
        state: Player.getMute()
      }
    };
    websocketClient.sendWebsocketMessage(response);
  }
  var GetMuteAction = {
    requestName: "GetMute" /* GET_MUTE */,
    execute: (message, websocketClient) => handleRequest30(websocketClient, message)
  };

  // src/websocket/incoming/get-progress.ts
  function handleRequest31(websocketClient, websocketMessage) {
    const response = {
      eventName: "Response",
      status: "ok",
      requestName: "GetProgress" /* GET_PROGRESS */,
      requestId: websocketMessage.requestId,
      payload: {
        progress: Player.getProgress()
      }
    };
    websocketClient.sendWebsocketMessage(response);
  }
  var GetProgressAction = {
    requestName: "GetProgress" /* GET_PROGRESS */,
    execute: (message, websocketClient) => handleRequest31(websocketClient, message)
  };

  // src/websocket/incoming/get-progress-percent.ts
  function handleRequest32(websocketClient, websocketMessage) {
    const response = {
      eventName: "Response",
      status: "ok",
      requestName: "GetProgressPercent" /* GET_PROGRESS_PERCENT */,
      requestId: websocketMessage.requestId,
      payload: {
        progressPercent: Player.getProgressPercent()
      }
    };
    websocketClient.sendWebsocketMessage(response);
  }
  var GetProgressPercentAction = {
    requestName: "GetProgressPercent" /* GET_PROGRESS_PERCENT */,
    execute: (message, websocketClient) => handleRequest32(websocketClient, message)
  };

  // src/websocket/incoming/get-repeat.ts
  function handleRequest33(websocketClient, websocketMessage) {
    const response = {
      eventName: "Response",
      status: "ok",
      requestName: "GetRepeat" /* GET_REPEAT */,
      requestId: websocketMessage.requestId,
      payload: {
        mode: Player.getRepeat()
      }
    };
    websocketClient.sendWebsocketMessage(response);
  }
  var GetRepeatAction = {
    requestName: "GetRepeat" /* GET_REPEAT */,
    execute: (message, websocketClient) => handleRequest33(websocketClient, message)
  };

  // src/websocket/incoming/get-shuffle.ts
  function handleRequest34(websocketClient, websocketMessage) {
    const response = {
      eventName: "Response",
      status: "ok",
      requestName: "GetShuffle" /* GET_SHUFFLE */,
      requestId: websocketMessage.requestId,
      payload: {
        state: Player.getShuffle()
      }
    };
    websocketClient.sendWebsocketMessage(response);
  }
  var GetShuffleAction = {
    requestName: "GetShuffle" /* GET_SHUFFLE */,
    execute: (message, websocketClient) => handleRequest34(websocketClient, message)
  };

  // src/websocket/incoming/get-heart.ts
  function handleRequest35(websocketClient, websocketMessage) {
    const response = {
      eventName: "Response",
      status: "ok",
      requestName: "GetHeart" /* GET_HEART */,
      requestId: websocketMessage.requestId,
      payload: {
        status: Player.getHeart()
      }
    };
    websocketClient.sendWebsocketMessage(response);
  }
  var GetHeartAction = {
    requestName: "GetHeart" /* GET_HEART */,
    execute: (message, websocketClient) => handleRequest35(websocketClient, message)
  };

  // src/websocket/incoming/get-volume.ts
  function handleRequest36(websocketClient, websocketMessage) {
    const response = {
      eventName: "Response",
      status: "ok",
      requestName: "GetVolume" /* GET_VOLUME */,
      requestId: websocketMessage.requestId,
      payload: {
        level: Player.getVolume()
      }
    };
    websocketClient.sendWebsocketMessage(response);
  }
  var GetVolumeAction = {
    requestName: "GetVolume" /* GET_VOLUME */,
    execute: (message, websocketClient) => handleRequest36(websocketClient, message)
  };

  // src/websocket/incoming/get-player-state.ts
  function handleRequest37(websocketClient, websocketMessage) {
    const playerState = getPlayerState();
    const response = {
      eventName: "Response",
      status: playerState ? "ok" : "error",
      requestName: "GetPlayerState" /* GET_PLAYER_STATE */,
      requestId: websocketMessage.requestId,
      payload: playerState ? playerState : void 0,
      message: playerState ? void 0 : `No playerstate available`
    };
    websocketClient.sendWebsocketMessage(response);
  }
  var GetPlayerStateAction = {
    requestName: "GetPlayerState" /* GET_PLAYER_STATE */,
    execute: (message, websocketClient) => handleRequest37(websocketClient, message)
  };

  // src/websocket/incoming/get-current-track.ts
  function handleRequest38(websocketClient, websocketMessage) {
    const currentTrack = toPlayerTrack(Player.data.item);
    const response = {
      eventName: "Response",
      status: currentTrack ? "ok" : "error",
      requestName: "GetCurrentTrack" /* GET_CURRENT_TRACK */,
      requestId: websocketMessage.requestId,
      payload: currentTrack ? currentTrack : void 0,
      message: currentTrack ? void 0 : `No current track data available`
    };
    websocketClient.sendWebsocketMessage(response);
  }
  var GetCurrentTrackAction = {
    requestName: "GetCurrentTrack" /* GET_CURRENT_TRACK */,
    execute: (message, websocketClient) => handleRequest38(websocketClient, message)
  };

  // src/websocket/incoming/get-next-tracks.ts
  function handleRequest39(websocketClient, websocketMessage) {
    const nextItems = Player.data.nextItems;
    const nextTracks = toPlayerTrackArray(nextItems);
    const response = {
      eventName: "Response",
      status: nextItems ? "ok" : "error",
      requestName: "GetNextTracks" /* GET_NEXT_TRACKS */,
      requestId: websocketMessage.requestId,
      payload: {
        tracks: nextTracks
      },
      message: nextItems ? void 0 : `No next tracks data available`
    };
    websocketClient.sendWebsocketMessage(response);
  }
  var GetNextTracksAction = {
    requestName: "GetNextTracks" /* GET_NEXT_TRACKS */,
    execute: (message, websocketClient) => handleRequest39(websocketClient, message)
  };

  // src/websocket/incoming/get-previous-track.ts
  function handleRequest40(websocketClient, websocketMessage) {
    const previousItems = Player.data.previousItems;
    const previousTrack = previousItems ? toPlayerTrack(previousItems[0]) : void 0;
    const response = {
      eventName: "Response",
      status: previousTrack ? "ok" : "error",
      requestName: "GetPreviousTrack" /* GET_PREVIOUS_TRACK */,
      requestId: websocketMessage.requestId,
      payload: previousTrack ? previousTrack : void 0,
      message: previousTrack ? void 0 : `No previous track data available`
    };
    websocketClient.sendWebsocketMessage(response);
  }
  var GetPreviousTracksAction = {
    requestName: "GetPreviousTrack" /* GET_PREVIOUS_TRACK */,
    execute: (message, websocketClient) => handleRequest40(websocketClient, message)
  };

  // src/websocket/outgoing/play-pause-changed.ts
  var handlePlayPauseChange = (websocketClient) => {
    const payload = {
      isPlaying: Player.isPlaying()
    };
    const message = {
      eventName: "PlayPauseChanged" /* PLAY_PAUSE_CHANGED */,
      payload
    };
    websocketClient.sendWebsocketMessage(message);
  };
  var registerPlayPauseChangeListener = (websocketClient) => {
    Player.addEventListener("onplaypause", () => handlePlayPauseChange(websocketClient));
  };

  // src/observers/observe-value.ts
  var DEFAULT_INTERVAL_MS = 200;
  var observeValue = (options) => {
    const {
      read,
      onChange,
      intervalMs = DEFAULT_INTERVAL_MS,
      equals = (a, b) => a === b,
      emitInitial = false,
      debounceMs = 0
    } = options;
    const safeRead = () => {
      try {
        return { value: read() };
      } catch (error) {
        console.error("observeValue: read() threw, skipping tick", error);
        return null;
      }
    };
    const fire = (value, previous) => {
      try {
        onChange(value, previous);
      } catch (error) {
        console.error("observeValue: onChange() threw", error);
      }
    };
    let seen = safeRead();
    let emitted = seen;
    let debounceTimerId;
    const flush = () => {
      debounceTimerId = void 0;
      if (!seen)
        return;
      if (emitted && equals(seen.value, emitted.value))
        return;
      const previous = emitted ? emitted.value : seen.value;
      emitted = seen;
      fire(seen.value, previous);
    };
    if (emitInitial && seen) {
      fire(seen.value, seen.value);
      emitted = seen;
    }
    const intervalId = window.setInterval(() => {
      const current = safeRead();
      if (!current)
        return;
      if (!seen) {
        seen = current;
        emitted = current;
        return;
      }
      if (equals(current.value, seen.value))
        return;
      seen = current;
      if (debounceMs > 0) {
        if (debounceTimerId !== void 0)
          window.clearTimeout(debounceTimerId);
        debounceTimerId = window.setTimeout(flush, debounceMs);
      } else {
        flush();
      }
    }, intervalMs);
    return () => {
      window.clearInterval(intervalId);
      if (debounceTimerId !== void 0)
        window.clearTimeout(debounceTimerId);
    };
  };

  // src/websocket/outgoing/volume-change.ts
  var sendVolume = (websocketClient, level) => {
    const message = {
      eventName: "VolumeChanged" /* VOLUME_CHANGED */,
      payload: { level }
    };
    websocketClient.sendWebsocketMessage(message);
  };
  var registerVolumeChangeListener = (websocketClient) => {
    observeValue({
      read: () => Player.getVolume(),
      emitInitial: false,
      debounceMs: 600,
      onChange: (level) => sendVolume(websocketClient, level)
    });
  };

  // src/websocket/registry.ts
  var listenersRegistered = false;
  var registerListeners = (websocketClient) => {
    if (listenersRegistered) {
      return;
    }
    registerPlayPauseChangeListener(websocketClient);
    registerSongChangeListener(websocketClient);
    registerQueueChangeListener(websocketClient);
    registerVolumeChangeListener(websocketClient);
    listenersRegistered = true;
  };
  var eventHandlers = [
    PlayAction,
    PlayUriAction,
    PlayUrlAction,
    PauseAction,
    TogglePlayAction,
    NextSongAction,
    BackAction,
    PreviousSongAction,
    SkipForwardAction,
    SkipBackAction,
    SeekAction,
    SetShuffleAction,
    ToggleShuffleAction,
    SetRepeatAction,
    ToggleRepeatAction,
    SetVolumeAction,
    DecreaseVolumeAction,
    IncreaseVolumeAction,
    SetMuteAction,
    ToggleMuteAction,
    AddToQueueUriAction,
    AddToQueueUrlAction,
    RemoveFromQueueUriAction,
    RemoveFromQueueUrlAction,
    ClearQueueAction,
    SetHeartAction,
    ToggleHeartAction,
    GetPlayPauseAction,
    GetDurationAction,
    GetMuteAction,
    GetProgressAction,
    GetProgressPercentAction,
    GetRepeatAction,
    GetShuffleAction,
    GetHeartAction,
    GetVolumeAction,
    GetPlayerStateAction,
    GetCurrentTrackAction,
    GetNextTracksAction,
    GetPreviousTracksAction
  ];
  var isActionForMessage = (action, message) => {
    return action.requestName === message.requestName;
  };
  var registerEvents = (websocketClient) => {
    const ws = websocketClient.getWebsocket();
    if (!ws) {
      console.error("Websocket is not initialized");
      return;
    }
    ws.onmessage = async function(message) {
      var _a, _b;
      let requestName;
      let requestId;
      try {
        const { data } = message;
        const parsed = JSON.parse(data);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          throw new Error("Message must be a JSON object");
        }
        requestName = typeof parsed.requestName === "string" ? parsed.requestName : void 0;
        requestId = (_a = parsed.requestId) != null ? _a : void 0;
        if (!parsed.payload || typeof parsed.payload !== "object") {
          parsed.payload = {};
        }
        const foundAction = eventHandlers.find((action) => action.requestName === parsed.requestName);
        if (foundAction && isActionForMessage(foundAction, parsed)) {
          await foundAction.execute(parsed, websocketClient);
        } else {
          console.log(`No handler found for event type: ${parsed.requestName}`);
          websocketClient.sendWebsocketMessage(
            {
              eventName: "Response",
              status: "error",
              message: `No handler found for event type: ${parsed.requestName}`,
              requestName: parsed.requestName,
              requestId: (_b = parsed.requestId) != null ? _b : void 0
            }
          );
        }
      } catch (error) {
        console.error("Error handling incoming message:", error);
        websocketClient.sendWebsocketMessage(
          {
            eventName: "Response",
            status: "error",
            message: `Error handling message: ${error instanceof Error ? error.message : String(error)}`,
            requestName: requestName != null ? requestName : "Unknown",
            requestId
          }
        );
      }
    };
  };

  // src/websocket/client.ts
  var import_pubsub_js2 = __toESM(require_pubsub());

  // src/websocket/outgoing/initial-state.ts
  var sendMessage = (websocketClient) => {
    const currentState = getPlayerState();
    if (!currentState) {
      console.warn("No player state available");
      return;
    }
    const objectToSend = {
      eventName: "InitialState" /* INITIAL_STATE */,
      payload: currentState
    };
    websocketClient.sendWebsocketMessage(objectToSend);
  };
  var sendInitialPlayerState = (websocketClient) => {
    return new Promise(async (resolve, reject) => {
      var _a;
      const maxTriesMs = 3e3;
      const intervalMs = 100;
      const startTime = Date.now();
      while (!((_a = Player.data) == null ? void 0 : _a.item)) {
        if (Date.now() - startTime > maxTriesMs) {
          console.warn("Could not get player state after 3 seconds, giving up");
          reject(new Error("Could not get player state after 3 seconds"));
          return;
        } else {
          await new Promise((resolve2) => setTimeout(resolve2, intervalMs));
        }
      }
      sendMessage(websocketClient);
      resolve(true);
    });
  };

  // src/websocket/client.ts
  var readNumberSetting = (key, fallback) => {
    const parsed = Number(getSettingValue(key));
    return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
  };
  var pad = (value, width = 2) => String(value).padStart(width, "0");
  var timestamp = () => {
    const now = new Date();
    return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}.${pad(now.getMilliseconds(), 3)}`;
  };
  var messageName = (payload) => {
    const { requestName } = payload;
    return requestName ? `${payload.eventName}:${requestName}` : payload.eventName;
  };
  var WebsocketClient = class {
    constructor() {
      this.websocketUrl = null;
      this.ws = null;
      this.status = "not_connected" /* NOT_CONNECTED */;
      this.reconnectAttempts = 0;
      this.closedByUser = false;
      this.sendWebsocketMessage = (payload) => {
        const ws = this.getWebsocket();
        if (!ws)
          return;
        if (ws.readyState === ws.OPEN) {
          console.log(`[${timestamp()}] sent ${messageName(payload)}`);
          ws.send(JSON.stringify(payload));
        } else {
          console.log(`[${timestamp()}] not sent, websocket is not open (ready state ${ws.readyState}): ${messageName(payload)}`);
        }
      };
      const config = this.getConfig();
      this.websocketUrl = this.getUrl(config);
      if (this.getAutoconnect()) {
        this.openSocket();
      }
    }
    getUrl(config) {
      const { address, port, endpoint } = config;
      return `ws://${address}:${port}${endpoint}`;
    }
    getAutoconnect() {
      var _a;
      const autoconnect = (_a = getSettingValue(SETTING_KEYS.startOnLaunch)) != null ? _a : true;
      return autoconnect;
    }
    getConfig() {
      var _a, _b, _c;
      const websocketAddress = (_a = getSettingValue(SETTING_KEYS.address)) != null ? _a : defaultWebsocketAddress;
      const websocketPort = (_b = getSettingValue(SETTING_KEYS.port)) != null ? _b : defaultWebsocketPort;
      const websocketEndpoint = (_c = getSettingValue(SETTING_KEYS.endpoint)) != null ? _c : defaultWebsocketEndpoint;
      const config = {
        address: websocketAddress,
        port: websocketPort,
        endpoint: websocketEndpoint
      };
      return config;
    }
    getReconnectConfig() {
      var _a;
      return {
        enabled: (_a = getSettingValue(SETTING_KEYS.reconnect)) != null ? _a : defaultReconnect,
        delayMs: readNumberSetting(SETTING_KEYS.reconnectDelayMs, defaultReconnectDelayMs),
        maxDelayMs: readNumberSetting(SETTING_KEYS.reconnectMaxDelayMs, defaultReconnectMaxDelayMs)
      };
    }
    connect() {
      this.closedByUser = false;
      this.cancelReconnect();
      this.reconnectAttempts = 0;
      this.discardSocket();
      this.openSocket();
    }
    disconnect() {
      this.closedByUser = true;
      this.cancelReconnect();
      this.reconnectAttempts = 0;
      this.discardSocket();
      this.setConnectionStatus("not_connected" /* NOT_CONNECTED */);
    }
    openSocket() {
      const config = this.getConfig();
      this.websocketUrl = this.getUrl(config);
      this.ws = new WebSocket(this.websocketUrl);
      this.initialize();
    }
    discardSocket() {
      const socket = this.ws;
      this.ws = null;
      if (!socket)
        return;
      socket.onopen = null;
      socket.onerror = null;
      socket.onclose = null;
      socket.onmessage = null;
      try {
        socket.close();
      } catch (error) {
        console.error("Failed to close websocket", error);
      }
    }
    cancelReconnect() {
      if (this.reconnectTimer !== void 0) {
        window.clearTimeout(this.reconnectTimer);
        this.reconnectTimer = void 0;
      }
    }
    scheduleReconnect() {
      if (this.closedByUser)
        return;
      if (this.reconnectTimer !== void 0)
        return;
      const { enabled, delayMs, maxDelayMs } = this.getReconnectConfig();
      if (!enabled) {
        this.setConnectionStatus("not_connected" /* NOT_CONNECTED */);
        return;
      }
      const backoffMs = Math.min(delayMs * Math.pow(2, this.reconnectAttempts), maxDelayMs);
      this.reconnectAttempts++;
      this.setConnectionStatus("reconnecting" /* RECONNECTING */);
      console.log(`Reconnecting in ${backoffMs}ms (attempt ${this.reconnectAttempts})`);
      this.reconnectTimer = window.setTimeout(() => {
        this.reconnectTimer = void 0;
        this.openSocket();
      }, backoffMs);
    }
    setConnectionStatus(status) {
      this.status = status;
      import_pubsub_js2.default.publish("websocket:status-change", status);
    }
    getStatus() {
      return this.status;
    }
    getReconnectAttempts() {
      return this.reconnectAttempts;
    }
    initialize() {
      const client = this.ws;
      if (!client)
        return;
      this.setConnectionStatus("connecting" /* CONNECTING */);
      client.onerror = () => {
        console.log("Connection Error");
        if (this.reconnectAttempts === 0) {
          notify("Websocket connection error", true);
        }
        this.setConnectionStatus("connection_error" /* CONNECTION_ERROR */);
      };
      client.onclose = () => {
        if (this.closedByUser || this.ws !== client)
          return;
        if (this.status === "connected" /* CONNECTED */) {
          notify("Websocket disconnected");
        }
        this.scheduleReconnect();
      };
      client.onopen = () => {
        if (client.readyState !== client.OPEN)
          return;
        const wasReconnecting = this.reconnectAttempts > 0;
        this.reconnectAttempts = 0;
        notify(wasReconnecting ? "Websocket reconnected" : "Websocket connection established");
        this.setConnectionStatus("connected" /* CONNECTED */);
        sendInitialPlayerState(this).catch((error) => {
          console.warn("Could not send initial player state", error);
        });
        registerListeners(this);
        registerEvents(this);
      };
    }
    getWebsocket() {
      return this.ws;
    }
  };

  // src/app.tsx
  var { React: React5, ReactDOM: ReactDOM2 } = Spicetify;
  async function main() {
    while (!(Spicetify == null ? void 0 : Spicetify.showNotification) || !(Spicetify == null ? void 0 : Spicetify.Player)) {
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    setNotifier((message, isError) => Spicetify.showNotification(message, isError));
    let platformReady = false;
    try {
      await bootstrapPlatform();
      platformReady = true;
    } catch (error) {
      console.error("Websocket client: could not reach Spotify's platform APIs.", error);
      Spicetify.showNotification("Websocket client could not start, see the console", true);
    }
    await addSettings();
    if (platformReady) {
      const websocketClient = new WebsocketClient();
      globalThis.websocketClient = websocketClient;
    }
    const extraControls = await asyncElement(".main-nowPlayingBar-extraControls");
    if (extraControls) {
      const newContainer = document.createElement("div");
      newContainer.style.pointerEvents = "all";
      extraControls.insertBefore(newContainer, extraControls.firstElementChild);
      ReactDOM2.render(/* @__PURE__ */ React5.createElement(WebsocketButton, null), newContainer);
    } else {
      console.error("Could not find extra controls element");
    }
  }
  var app_default = main;

  // ../../AppData/Local/Temp/spicetify-creator/index.jsx
  (async () => {
    await app_default();
  })();
})();

      })();