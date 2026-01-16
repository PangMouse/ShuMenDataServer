const db = require('../db/index')
const sql = 'select userID,user_name,user_pic from user_info where userID=?'
const sql_update = 'Update user_info set user_name = ? , user_pic = ? where userID = ?'
const bcrypt = require('bcryptjs')
const sql_pass = 'select userID,user_name,user_pic,password from user_info where userID=?'
const sql_passUP = 'Update user_info set password = ? where userID = ? '
const sql_AvatarUP = 'Update user_info set user_pic = ? where userID = ? '

exports.user_info = (req,res)=>{
    db.query(sql,req.user.userID,(err,results)=>{
        if(err) {return res.cc(err)}
        if(results.length !== 1){return res.cc('获取用户信息失败',50)}
        res.send({
            status:0,
            message:'获取用户信息成功',
            data:results[0]
        })
    })
}

exports.user_update = (req,res)=>{
    db.query(sql_update,[req.body.name,req.body.user_pic,req.user.userID],(err,results)=>{
        if(err) {return res.cc(err)}
        if(results.affectedRows !== 1){
            return res.cc('修改用户信息失败',50)}
        res.send({
            status:0,
            message:'修改用户信息成功',
            data:results[0]
        })
    })
}

exports.user_updatePass = (req,res)=>{
    db.query(sql_pass,req.user.userID,(err,results)=>{
        if(err) {return res.cc(err)}
        if(results.length !== 1){return res.cc('获取用户信息失败',50)}
        console.log(results[0])
        if(!bcrypt.compareSync(req.body.oldPwd,results[0].password)){
            res.cc('旧密码错误',50)
        }else{
            const hashpass = bcrypt.hashSync(req.body.newPwd,10)
            db.query(sql_passUP,[hashpass,req.user.userID],(err,results)=>{
            if(err) {return res.cc(err,79)}
            if(results.affectedRows !== 1){
                return res.cc('修改密码失败',50)
            }
            res.send({
                status:0,
                message:'修改密码成功',
                data:results[0]
            })
        })
        }
        
    })
}

exports.user_updateAvatar = (req,res)=>{
    db.query(sql_AvatarUP,[req.body.newAva,req.user.userID],(err,results)=>{
            console.log(req.body.newAva)
            console.log(req.user.userID)
            if(err) {return res.cc(err,79)}
            if(results.affectedRows !== 1){
                return res.cc('更新头像失败',50)
            }
            res.send({
                status:0,
                message:'更新头像成功',
                data:results[0]
            })
})}