const express = require('express')
const router = express.Router()
const userinfo_handle =require('../router_handle/user_info_handle')

const express_joi= require('@escook/express-joi')
//导入验证用中间件

const {reg_userinfo_update_schema} = require('../schema/user')
const {reg_update_pass_schema} = require('../schema/user')
//引入定义好的验证规则

router.get('/userinfo',userinfo_handle.user_info)

router.post('/userinfo',express_joi(reg_userinfo_update_schema),userinfo_handle.user_update)

router.post('/userupdatepass',express_joi(reg_update_pass_schema),userinfo_handle.user_updatePass)

router.post('/userupdateavatar',userinfo_handle.user_updateAvatar)

module.exports = router