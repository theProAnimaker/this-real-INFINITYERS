const DATABASE = {
    enabled: false,
    totalVotes: 0,

    initialize() {
        console.log("Database module loaded.");
    },

    getVotes() {
        return this.totalVotes;
    },

    addVote() {
        this.totalVotes++;
        return this.totalVotes;
    },

    saveVote(contestant) {
        console.log("Vote saved for:", contestant);
    }
};

DATABASE.initialize();