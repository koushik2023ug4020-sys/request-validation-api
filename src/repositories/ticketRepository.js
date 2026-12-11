const tickets = [];
let nextTicketId = 1;

function createTicket(ticket) {
    const newTicket = {
        ...ticket,
        id: nextTicketId++,
        createdAt: new Date()
    };

    tickets.push(newTicket);
    return newTicket;
}

function getAllTickets() {
    return tickets;
}

function deleteTicket(id) {
    const numericId = Number(id);
    const index = tickets.findIndex(ticket => ticket.id === numericId);

    if(index === -1){
        return null;
    }

    return tickets.splice(index, 1)[0];
}

function updateTicket(id,ticket){
     const numericId = Number(id);
     const index = tickets.findIndex(ticket => ticket.id === numericId);
        if(index === -1){
            return null;
        }

        tickets[index]={
            ...tickets[index],
            ...ticket,
            id : tickets[index].id
        };

        return tickets[index];
}


function resetTickets(){
    tickets.length=0;
}

module.exports = {
    createTicket,
    getAllTickets,
    deleteTicket,
    updateTicket,
    resetTickets
}

