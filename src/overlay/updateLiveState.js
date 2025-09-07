
import { sleep } from "./utility"
import $ from "jquery" 

export default async function updateLiveState(state, liveLocation) {
    var logo = $(".logo");
    state? logo.addClass("live") : logo.removeClass("live");
    if (!!liveLocation) {
        logo.addClass("live-location");
        $(".live-location").text(liveLocation);
     } else logo.removeClass("live-location");
    await sleep(250);
}
