const express = require("express");
const router = express.Router();
const user_handle = require("../router_handle/user_handle");
//导入路由处理函数

const express_joi = require("@escook/express-joi");
//导入验证用中间件

const { reg_login_schema } = require("../schema/user");
//引入定义好的验证规则

router.post("/register", express_joi(reg_login_schema), user_handle.regin);

router.post("/login", express_joi(reg_login_schema), user_handle.login);

module.exports = router;
