const mysql = require('mysql2')
//导包导这个，现在只能用这个二代了，一代会报错

const db = mysql.createPool({
    host:'127.0.0.1',//本机ip地址
    user:'root',//用户
    password:'1234',//密码
    database:'pangmouse_chat'//数据库名称
})

module.exports = db