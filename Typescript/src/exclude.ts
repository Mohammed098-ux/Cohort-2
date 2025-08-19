type EventType = 'click' | 'scroll' | 'mousemove';

type ExcludeEvent = Exclude <EventType, 'scroll'>; // 'click' | 'mousemove'

const handleEvent = (event:ExcludeEvent) => {
    console.log(`Hangling event: ${event}`)

}

handleEvent('click');
// handleEvent('scroll')