
export function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export function squeeze(element) {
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
    console.log(containerRect, "== to ==>", elementRect);
}

export function jqsqueeze(jqElement) {
    jqElement.get().forEach(squeeze);
}
