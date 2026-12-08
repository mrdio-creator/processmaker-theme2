console.log("MAIN PAGE:", location.href);

const frame = document.getElementById("frameMain");

console.log("frameMain:", frame);
console.log("frame URL:", frame?.contentWindow?.location.href);
console.log("frame body:", frame?.contentDocument?.body);
console.log("frame background:", frame?.contentDocument?.body &&
    getComputedStyle(frame.contentDocument.body).backgroundColor);
