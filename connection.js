var mysql = require("mysql2");
var util = require("util");

var conn = mysql.createConnection({
    host:"bv64774mvg9hiioljko4-mysql.services.clever-cloud.com",
    user:"uk5dam6sd141tuct",
    password:"U6NlEkLMpKgmO7eBAAzU",
    database:"bv64774mvg9hiioljko4"
});

var exe = util.promisify(conn.query).bind(conn);

module.exports = exe;