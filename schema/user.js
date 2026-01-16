const Joi = require('joi')
const hapi = require('joi')

const name = hapi.string().alphanum().min(2).max(10).required()
const password= hapi.string().pattern(/^[\S]{6,12}$/).required()
const user_pic = hapi.number().integer().min(1).required()


exports.reg_login_schema = {
    body:{
        name,
        password
    }
}

exports.reg_userinfo_update_schema = {
    body:{
        name,
        user_pic
    }
}

exports.reg_update_pass_schema = {
    body:{
        oldPwd: password,
        newPwd: Joi.not(Joi.ref('oldPwd')).concat(password)
    }
}