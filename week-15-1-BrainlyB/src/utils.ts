export function random(len: number) {
    let options = "adeucaifeakfheih397r923r4rfds";
    let length = options.length;

    let ans = "";

    for (let i = 0; i < len; i++) {
        ans+= options[Math.floor((Math.random() * length))] // 0 => 20
    }
    return ans;
}

//Bad practice 