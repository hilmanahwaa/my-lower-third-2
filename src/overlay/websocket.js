import updateLowerThird from './updateLowerThird'
import updateNowPlaying from './updateNowPlaying'
import updateLiveState from './updateLiveState'
import updateQRCode from './updateQRCode'

var exampleMessage = [
    "message type",
    "...message contents"
];
var websocketHost = "ws://" + (location.hostname || "127.0.0.1") + ":6893";
var websocket = new WebSocket(websocketHost);
websocket.addEventListener("open", function() {
    websocket.addEventListener("message", function(x) {
        var [messageType, messageContents] = JSON.parse(x.data);
        if (messageType == "lower-third") {
            if (messageContents == null) updateLowerThird("", "");
            var [headline, subheadline] = messageContents.split("\n");
            updateLowerThird(headline, subheadline);
        }
        else if (messageType == "now-playing") {
            if (messageContents == null) updateNowPlaying("");
            updateNowPlaying(messageContents.split("\n")[0]);
        }
        else if (messageType == "live-state") {
            if (messageContents == null) updateLiveState("", "");
            var [state, liveLocation] = messageContents.split("\n");
            updateLiveState(state.toLowerCase() == "true", liveLocation);
        }
        else if (messageType == "qrcode") {
            if (messageContents == null) updateQRCode("");
            updateQRCode(messageContents);
        }
        else if (messageType == "pong") {}
        else {}
    });
    setInterval(function(x) {
        x.send(JSON.stringify(["ping", ""]));
    }, 1000, this);
})
