// to import fs module
// common js :const fs = require('fs');
//module js :import fs from "fs"
//readFile() : built in function inside fs module
// first parameter 'read,txt' : file to be read
// utf8 : Encoding and decoding format
// err,data : retrieve with error or successfully retrieve with data
//.txt,.csv,.xls,.doc valid file formats

import fs, { readFile } from "fs"
fs.readFile('read.txt','utf8',(err,data)=>
    {

    if(err)
    {
console.log(err)
return
    }
    console.log(data)
    })

    // write to file mode
    fs.writeFile('output.txt', 'Playwright Test Passed', (err) => {
    if (err) {
        console.log(err);
        return;
    }

    console.log('File written successfully');
});     