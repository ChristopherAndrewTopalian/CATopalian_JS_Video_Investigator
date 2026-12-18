// whenLoaded.js

function whenLoaded()
{
    makeInterface();

    loadRecord();

    loadVtt();

    // show current time of video
    ge("currentTimeTopLeft").textContent = ge("video1").currentTime;

    // single timeupdate listener: updates clock and pauses at clip end
    ge("video1").addEventListener("timeupdate", function()
    {
        // 'this' automatically refers to ge("video1") inside this event
        ge("currentTimeTopLeft").textContent = formatTimecode(this.currentTime);

        if (activeEndTime !== null && this.currentTime >= activeEndTime)
        {
            this.pause();
            activeEndTime = null;
        }
    }, false);

    //-//

    window.addEventListener("keydown", whichKeyPressed, false);

    fullReportCode();
}

//----//

// Dedicated to God the Father
// All Rights Reserved Christopher Andrew Topalian Copyright 2020-2026
// https://github.com/ChristopherTopalian
// https://github.com/ChristopherAndrewTopalian
// https://sites.google.com/view/CollegeOfScripting

