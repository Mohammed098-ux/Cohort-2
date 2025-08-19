function searchBackend(){
    console.log("request sent to backend")
}

function debounceSearchBackend(){
    clearInterval(currentClock)
    let currentClock = setInterval(()=>{searchBackend},30)
}



debounceSearchBackend();
debounceSearchBackend();
debounceSearchBackend();
debounceSearchBackend();
debounceSearchBackend();


// thie function searchBackend will be called only after  the last function calll i wont call the backend every time the function is been called
