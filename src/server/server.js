
import { join } from 'path'
import { compareSync } from 'bcryptjs'
import express from 'express'
import { readFileSync } from 'fs'

import { websocketClients } from './websocket.js'
import overlayState from './state.js'
import { initialQRCodeContent } from '../overlay/_config.js'

var hashedPassword = readFileSync(join(import.meta.dirname, "password.conf"), {
    encoding: "utf-8"
});

var server = express();

server.use("/", express.static(join(import.meta.dirname, "../../dist")));
server.use("/api", express.text());
server.get("/api", function(req, res) {
    res.send("Welcome to the API")
});

server.get("/api/:target", function(req, res) {
    switch(req.params.target) {
        case "lower-third":
            res.send(overlayState.lowerThird);
        case "now-playing":
            res.send(overlayState.nowPlaying);
        case "live-state":
            res.send((overlayState.isLive? "true" : "false") + "\n" + overlayState.liveLocation);
        case "qrcode":
            res.send(overlayState.qrCode);
        default:
            res.status(404).send("API endpoint not found...for now, at least");
    }
});

server.post("/api/:target", function(req, res) {
    if (/Bearer (.+)/.test(req.headers["authorization"])) {
        var password = /Bearer (.+)/.exec(req.headers["authorization"])[1];
        if (compareSync(password, hashedPassword)) {
            if (req.params.target.toLowerCase() == "lower-third") {
                websocketClients.forEach(function(x) {
                    x.send(JSON.stringify(["lower-third", req.body || ""]));
                    overlayState.lowerThird = req.body || "";
                });
                res.send(overlayState.lowerThird);
            } else if (req.params.target.toLowerCase() == "now-playing") {
                websocketClients.forEach(function(x) {
                    x.send(JSON.stringify(["now-playing", req.body || ""]));
                    overlayState.nowPlaying = req.body || "";
                });
                res.send(overlayState.nowPlaying);
            } else if (req.params.target.toLowerCase() == "live-state") {
                websocketClients.forEach(function(x) {
                    if (!req.body) {
                        x.send(JSON.stringify(["live-state", "false\n"]));
                        overlayState.isLive = false, overlayState.liveLocation = "";
                    }
                    var [ isLive, liveLocation ] = req.body.split("\n");
                    x.send(JSON.stringify(["live-state", isLive + "\n" + liveLocation]));
                    overlayState.isLive = isLive, overlayState.liveLocation = liveLocation;
                });
                res.send((overlayState.isLive? "true" : "false") + "\n" + overlayState.liveLocation);
            } else if (req.params.target.toLowerCase() == "qrcode") {
                websocketClients.forEach(function(x) {
                    x.send(JSON.stringify(["qrcode", req.body || initialQRCodeContent]));
                    overlayState.qrCode = req.body || "";
                });
                res.send(overlayState.qrCode);
            } else res.status(404).send("API endpoint \"" + req.params.target + "\" not found...for now, at least");
            console.log(overlayState);
        } else res.status(401).send("You provided a wrong password");
    } else res.status(401).send("Where's your password?");
});

export default server;