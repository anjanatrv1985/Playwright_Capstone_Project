const fs= require('fs');

class JsonReader
{
    static getTestData()
    {
        return JSON.parse(
            fs.readFileSync('./testData/testData.json','utf-8')
        )
    };
}
module.exports=JsonReader;