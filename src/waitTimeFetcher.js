class WaitTime extends HTMLElement {
    constructor() {
        super();  // Must call super() first!
        // Element initialization
        this._data = null;  // Underscore convention for "private" properties
        this._error = null;
    }
 
    async connectedCallback() {
        const rideId = this.getAttribute('ride-id');
        const button = this.previousElementSibling;
        const link = button ? button.previousElementSibling : null;
        link.hidden = true;
        if (!rideId) {
            console.error("Missing ride ID");
            this._error = "Missing ride ID.";
            return;
        }
        button.addEventListener("click",async(event)=>{
            event.preventDefault(); 
            this.hidden = false;
            this.textContent = "Loading wait time..."; 
            await this.loadWaitTime(rideId);
            this.render();
        });
    }

    async loadWaitTime(rideId) {
        const url = `https://api.themeparks.wiki/v1/entity/${rideId}/live`;
        try {
            const response = await fetch(url);
            if (!response.ok) {
                throw new Error(`HTTP status ${response.status}`);
            }
            const data = await response.json();
            if (!data || !Array.isArray(data.liveData)) {
                throw new Error('expected live data array');
            }
            if (data.liveData.length === 0) {
                throw new Error("Array is empty, no data to be found");
            }
            const ride = data.liveData[0];
            this._data = ride;
            this._error = null;
        } catch (error) {
            this._error= "unfortch, we could not find the ride wait time right now! consider going to the park to find out ;D"
            this._data = null;
            console.error("Could not load the message.", error);
        }  
    }

    render() {
        if (this._error) {
            this.textContent = this._error;
            return;
        }
        if (!this._data){
            return;
        }
        const isOpen = this._data.status === "OPERATING";
        if (isOpen){
            const waitTime = this._data.queue.STANDBY.waitTime;
            this.textContent = `At this moment ${this._data.name} currently has a ${waitTime} minute wait!`;
        }
        else{
            this.textContent = `${this._data.name} is currently closed (or down!)`;
        }
    }
}

 
// Register the element
customElements.define('wait-time', WaitTime);