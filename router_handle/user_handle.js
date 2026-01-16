const db = require('../db/index')
const sqlstr = 'Select * from user_info where user_name = ?'
const sqlstrin = 'INSERT into user_info (user_name,password) values (?,?)'
const bcrypt = require('bcryptjs')
//导入JWT字符串包
const jwt = require('jsonwebtoken')

const config = require('../config/config')

exports.login = (req,res)=>{
    const logininfo = req.body;
    db.query(sqlstr,logininfo.name, (err,results)=>{
        console.log(results.length);
        if(results.length !== 1){
            return res.cc('用户名不存在',10)
        }else if(bcrypt.compareSync(logininfo.password,results[0].password)){
            const tokenstr = jwt.sign({...results[0],password : '',user_pic:''},config.jwSecertKey,{expiresIn:'10h'})
            //生成token秘钥
            return res.send({
                status:0,
                message:'登录成功',
                token:'Bearer '+ tokenstr
            })
        }else{
            return res.cc('密码不正确',50)
        }
    })
}
//路由处理模块-登录函数

exports.regin = (req,res)=>{
    const reginfo = req.body;
    db.query(sqlstr,reginfo.name, (err,results)=>{
        if(err){
            return res.cc(err,3)
        }else if(results.length>0){
            // return res.cc('用户名已经被占用，无法注册',4)
            return res.send({
                status:4,
                message:'用户名已经被占用，无法注册',
            })
        }else{
            const hashpass = bcrypt.hashSync(reginfo.password,10)
            db.query(sqlstrin,[reginfo.name,hashpass],(err,results)=>{
                if(err){
                    return res.cc(err,6)
                }
                if(results.affectedRows != 1){
                    return res.cc('注册用户失败',5)
                }else{
                    return res.cc('注册成功',0)
                }
            })
        }
    })} 
