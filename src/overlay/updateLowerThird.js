
import $ from "jquery" 
import { sleep, jqsqueeze } from "./utility"

export default async function updateLowerThird(headline, subheadline) {
    var lowerThird = {
        itself: $(".lower-third"),
        contents: $(".lower-third-contents"),
        single: $(".lower-third-contents .single"),
        double: $(".lower-third-contents .double"),
        headline: $(".lower-third-contents .headline .text"),
        subheadline: $(".lower-third-contents .subheadline .text"),
        strokes: $(".lower-third .vector-drawing .stroke")
    };
    if (!!headline || !!subheadline) {
        if (lowerThird.itself.hasClass("lower-third-hidden")) {
            lowerThird.itself.removeClass("lower-third-hidden").addClass("animate-in");
            $(".lower-third .vector-drawing .stroke").get().forEach(function(x) {
                x.style.strokeDashoffset = "-" + x.getTotalLength().toString() + "px";
            });
            await sleep(600);
            lowerThird.itself.removeClass("animate-in");
            lowerThird.contents.addClass("lower-third-hidden");
        } else {
            lowerThird.contents.addClass("animate-out");
            await sleep(250);
            lowerThird.contents.removeClass("animate-out").addClass("lower-third-hidden");
        }
        lowerThird.headline.text(headline).attr("style", "");
        lowerThird.subheadline.text(subheadline).attr("style", "");
        !!subheadline? lowerThird.itself.addClass("double").removeClass("single") : lowerThird.itself.addClass("single").removeClass("double");
        lowerThird.contents.removeClass("lower-third-hidden")
        jqsqueeze(lowerThird.headline);
        jqsqueeze(lowerThird.subheadline);
        lowerThird.contents.addClass("animate-in");
        await sleep(250);
        lowerThird.contents.removeClass("animate-in");
    } else if (!lowerThird.itself.hasClass("lower-third-hidden")) {
        lowerThird.contents.addClass("animate-out");
        await sleep(250);
        lowerThird.contents.removeClass("animate-out").addClass("lower-third-hidden");
        lowerThird.itself.removeClass("single").removeClass("double").addClass("animate-out");
        $(".lower-third .vector-drawing .stroke").get().forEach(function(x) {
            x.style.strokeDashoffset = x.getTotalLength().toString() + "px";
        });
        await sleep(600);
        lowerThird.itself.addClass("lower-third-hidden").removeClass("animate-out");
        lowerThird.headline.attr("style", "");
        lowerThird.subheadline.attr("style", "");
    }
}
