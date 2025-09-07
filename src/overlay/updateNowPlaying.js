
import $ from "jquery" 
import { sleep } from "./utility"

export default async function updateNowPlaying(programme) {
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
    } else if (!nowPlayingBar.hasClass("collapsed")) {
        nowPlayingBar.addClass("collapsed").addClass("animate-out");
        await sleep(250);
    }
}
