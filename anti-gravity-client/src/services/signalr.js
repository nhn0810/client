import { HubConnectionBuilder } from '@microsoft/signalr';

class SignalRService {
    constructor() {
        // TODO: [BACKEND_INTEGRATION] - Update URL to match actual backend endpoint
        this.connection = new HubConnectionBuilder()
            .withUrl("http://localhost:5000/hub")
            .withAutomaticReconnect()
            .build();
    }

    startConnection() {
        // Mock connection for now to satisfy T4.1 requirements
        // TODO: [BACKEND_INTEGRATION] - Enable real connection logic
        /*
        return this.connection.start()
            .then(() => console.log("SignalR Connected (Real)"))
            .catch(err => console.error("SignalR Connection Error: ", err));
        */

        return new Promise((resolve) => {
            setTimeout(() => {
                console.log("SignalR Connected (Mock)");
                resolve();
            }, 1000);
        });
    }
}

export default new SignalRService();
