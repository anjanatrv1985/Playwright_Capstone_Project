const fs = require('fs');
const path = require('path');

class JsonReader {

    // Reads testData.json and returns it as a JavaScript object
    static getTestData() {
        const filePath = path.join(__dirname, '..', 'testData', 'testData.json');
        return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    }
}

module.exports = JsonReader;
