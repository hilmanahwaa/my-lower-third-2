
import $ from 'jquery'
import QRCode from './qrcode' 

export default function updateQRCode(content) {
    $("#qrcode img, #qrcode canvas").remove();
    var qr = new QRCode($("#qrcode").get()[0]);
    var qrSticker = $(".qrcode");
    if (!!content) {
        if (qrSticker.hasClass("sticker-hidden"))
            qrSticker.removeClass("sticker-hidden");
        qr.clear();
        qr.makeCode(content);
    } else {
        qrSticker.addClass("sticker-hidden");
    }
}
