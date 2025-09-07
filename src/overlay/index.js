import '../css/overlay/index.css'

import $ from 'jquery'

import { jqsqueeze } from './utility'
import updateQRCode from './updateQRCode'
import { initialQRCodeContent } from './_config'
import './websocket'

var timeBar = $(".now-playing-bar .time");

function updateTime(timezone) {
    var date = new Date();
    timeBar.text(date.getHours().toString().padStart(2, "0") + ":" + date.getMinutes().toString().padStart(2, "0"));
}

function onDOMContentLoaded() {
    setInterval(updateTime, 100);
    updateTime();
    updateQRCode(initialQRCodeContent);

    jqsqueeze($(".lower-third .layout .text"));

    document.lowerThirdStrokeLength = 1;
    function updateLowerThirdStrokeLength() {
        document.lowerThirdStrokeLength = $(".lower-third .vector-drawing .stroke").get()[0].getTotalLength();
    };
    document.addEventListener("resize", updateLowerThirdStrokeLength);
    updateLowerThirdStrokeLength();

    $(".lower-third .vector-drawing .stroke").get().forEach(function(x) {
        x.style.strokeDasharray = x.getTotalLength().toString() + "px " + (x.style.strokeDashoffset = x.getTotalLength().toString() + "px");
    });
}

document.addEventListener("DOMContentLoaded", onDOMContentLoaded);
