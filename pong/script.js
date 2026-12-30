

function looping(){
    requestAnimationFrame(looping);

    console.log("OK");
}

looping()