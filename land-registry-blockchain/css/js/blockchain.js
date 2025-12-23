function generateHash(data) {
    return btoa(JSON.stringify(data) + Date.now());
}

function addToBlockchain(record) {
    record.hash = generateHash(record);
    return record;
}
