const figlet = require("figlet");

figlet("Zara", function (err, data){
    if(err){
        console.log("Something went wrong...");
        console.dir(err);
        return;
    }
    console.log(data);
});