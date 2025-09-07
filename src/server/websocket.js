import { WebSocketServer } from 'ws'
import overlayState from './state.js';

var websocketServer = new WebSocketServer({
    port: 6893,
    autoPong: true
});

var websocketClients = new Set();

websocketServer.on("connection", function(client) {
    client.on("close", () => websocketClients.delete(this));
    client.on("ping", () => this.pong());
    client.on("message", function(x) {
        var [ messageType, messageContents ] = JSON.parse(x);
        if (messageType == "ping")
            this.send(JSON.stringify(["pong", ""]));
    });
    client.send(JSON.stringify(["lower-third", overlayState.lowerThird]));
    client.send(JSON.stringify(["now-playing", overlayState.nowPlaying]));
    client.send(JSON.stringify(["live-state", (overlayState.isLive? "true" : "false") + "\n" + overlayState.liveLocation]));
    client.send(JSON.stringify(["qrcode", overlayState.qrCode]));
    websocketClients.add(client);
});

export { websocketServer, websocketClients };