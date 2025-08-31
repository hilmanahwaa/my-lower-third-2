
var initialQRCodeContent = "https://www.youtube.com/channel/UCQolqVH_IpxkHE3m4QkTBiQ";

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function squeeze(element) {
    var clone = element.cloneNode(true);
    clone.style.transform = "";
    clone.style.visibility = "hidden";
    clone.style.position = "absolute";
    clone.style.top = clone.style.left = "0";
    element.parentNode.appendChild(clone);
    var elementStyles = getComputedStyle(clone);
    var containerRect = element.parentNode.getBoundingClientRect();
    var elementRect = {
        width: parseFloat(elementStyles.width),
        height: parseFloat(elementStyles.height)
    };
    element.style.transform = elementRect.width > containerRect.width? "scaleX(" + (containerRect.width / elementRect.width).toString() + ")" : "";
    element.parentNode.removeChild(clone);
}

function jqsqueeze(jqElement) {
    jqElement.get().forEach(squeeze);
}

async function updateLowerThird(headline, subheadline) {
    var lowerThird = {
        itself: $(".lower-third"),
        contents: $(".lower-third-contents"),
        single: $(".lower-third-contents .single"),
        double: $(".lower-third-contents .double"),
        headline: $(".lower-third-contents .headline .text"),
        subheadline: $(".lower-third-contents .subheadline .text")
    };
    if (!!headline || !!subheadline) {
        if (lowerThird.itself.hasClass("hidden")) {
            lowerThird.itself.removeClass("hidden").addClass("animate-in");
            await sleep(500);
            lowerThird.itself.removeClass("animate-in");
            lowerThird.contents.addClass("hidden");
        } else {
            lowerThird.contents.addClass("animate-out");
            await sleep(250);
            lowerThird.contents.removeClass("animate-out").addClass("hidden");
        }
        lowerThird.headline.text(headline);
        lowerThird.subheadline.text(subheadline);
        !!subheadline? lowerThird.itself.addClass("double").removeClass("single") : lowerThird.itself.addClass("single").removeClass("double");
        lowerThird.contents.removeClass("hidden")
        jqsqueeze(lowerThird.headline);
        jqsqueeze(lowerThird.subheadline);
        lowerThird.contents.addClass("animate-in");
        await sleep(250);
        lowerThird.contents.removeClass("animate-in");
    } else {
        if (!lowerThird.itself.hasClass("hidden")) {
            lowerThird.contents.addClass("animate-out");
            await sleep(250);
            lowerThird.contents.removeClass("animate-out").addClass("hidden");
            lowerThird.itself.removeClass("single").removeClass("double").addClass("animate-out");
            await sleep(600);
            lowerThird.itself.addClass("hidden").removeClass("animate-out");
        }
    }
}

async function updateNowPlaying(programme) {
    var nowPlayingBar = $(".now-playing-bar");
    var nowPlayingText = $(".now-playing");
    if (!!programme) {
        if (nowPlayingBar.hasClass("collapsed")) {
            nowPlayingBar.removeClass("collapsed").addClass("animate-out");
            await sleep(250);
        } else {
            nowPlayingBar.addClass("animate-out");
            await sleep(250);
        }
        nowPlayingText.text(programme);
        nowPlayingBar.removeClass("animate-out").addClass("animate-in");
        await sleep(250);
        nowPlayingBar.removeClass("animate-in");
    } else {
        if (!nowPlayingBar.hasClass("collapsed")) {
            nowPlayingBar.addClass("collapsed").addClass("animate-out");
            await sleep(250);
        }
    }
}

var timeBar = $(".now-playing-bar .time");

function updateTime(timezone) {
    var date = new Date();
    timeBar.text(date.getHours().toString().padStart(2, "0") + ":" + date.getMinutes().toString().padStart(2, "0"));
}

function onDOMContentLoaded() {
    setInterval(updateTime, 100);
    updateTime();
    changeQRCode(initialQRCodeContent);
}

document.addEventListener("DOMContentLoaded", onDOMContentLoaded);

var qr = new QRCode($("#qrcode").get()[0]);

function changeQRCode(content) {
    qr.clear();
    qr.makeCode(content);
}