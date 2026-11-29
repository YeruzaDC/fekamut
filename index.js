(function (exports) {
  "use strict";

  const proto = WebSocket.prototype;
  let orig = null;

  function onLoad() {
    if (orig) return;
    orig = proto.send;
    proto.send = function (data) {
      try {
        if (typeof data === "string" && data.includes("self_deaf")) {
          const msg = JSON.parse(data);
          if (msg.op === 4 && msg.d) {
            msg.d.self_mute = true;
            msg.d.self_deaf = true;
            data = JSON.stringify(msg);
          }
        }
      } catch (e) {}
      return orig.call(this, data);
    };
  }

  function onUnload() {
    if (orig) {
      proto.send = orig;
      orig = null;
    }
  }

  exports.onLoad = onLoad;
  exports.onUnload = onUnload;
  exports.default = { onLoad, onUnload };
  return exports;
})({});
