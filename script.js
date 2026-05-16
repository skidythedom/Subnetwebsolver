              const button = document.getElementById("calculateBtn");

button.addEventListener("click", calculateSubnet);

function ipToInt(ip){
    return ip.split('.').reduce((acc,octet)=>{
        return (acc << 8) + parseInt(octet);
    },0) >>> 0;
}

function intToIp(int){
    return [
        (int >>> 24) & 255,
        (int >>> 16) & 255,
        (int >>> 8) & 255,
        int & 255
    ].join('.');
}

function calculateSubnet(){

    const ip = document.getElementById("ip").value;
    const cidr = parseInt(document.getElementById("cidr").value);

    if(!ip || isNaN(cidr)){
        alert("Please enter valid values");
        return;
    }

    const ipInt = ipToInt(ip);

    const mask = cidr === 0
        ? 0
        : (~0 << (32 - cidr)) >>> 0;

    const network = ipInt & mask;
    const broadcast = network | (~mask >>> 0);

    const firstHost = network + 1;
    const lastHost = broadcast - 1;

    const hosts = Math.pow(2, 32 - cidr) - 2;

    document.getElementById("mask").innerText = intToIp(mask);
    document.getElementById("network").innerText = intToIp(network);
    document.getElementById("broadcast").innerText = intToIp(broadcast);
    document.getElementById("first").innerText = intToIp(firstHost);
    document.getElementById("last").innerText = intToIp(lastHost);
    document.getElementById("hosts").innerText = hosts;

    document.getElementById("result").style.display = "block";
}