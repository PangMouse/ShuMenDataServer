const { date } = require('joi')
const db = require('../db/index')
const sqlcontent = 'Select * from talk_table where DATE(time) = CURDATE()'
const insertSql = 'INSERT into talk_table (talk_content,talk_person_id,time,talk_person_name) values (?,?,?,?)'

exports.content = (req,res)=>{
    db.query(sqlcontent,(err,results)=>{
         if(err){
            return res.cc(err,6)
        }else{
            results.push(req.user.userID)
            console.log(req.user);
            return res.send(results);
        } 
    })
}

exports.speak = (req,res)=>{
    console.log(req.body.content);
    console.log(req.body.talk_person_id);
    let senddate = new Date();
    var year = senddate.getFullYear();
    var month = senddate.getMonth()+1;
    var day = senddate.getDate();
    var hours = senddate.getHours();
    var minutes = senddate.getMinutes();
    var seconds = senddate.getSeconds();
    if(month < 10){
        month = '0'+month
    }
    if(day<10){
        day = '0'+ day
    }
    var NewSqlDate = year + "-" +month +"-"+day+" "+hours+":"+minutes+":"+seconds
    console.log(NewSqlDate)
    db.query(insertSql,[req.body.content,req.body.talk_person_id,NewSqlDate,req.user.user_name],(err,results)=>{
        if(err){
                    return res.cc(err,6)
                }
                if(results.affectedRows != 1){
                    return res.cc('发送信息失败',5)
                }else{
                    return res.cc('发送信息成功',0)
                }
    })
}