const express = require("express");
//导入express

//导入JWT还原包
const expressJWT = require("express-jwt");
const config = require("./config/config");

const hapi = require("joi");
//导入joi用于提取错误写错误中间件

const cors = require("cors");
//导入cors处理跨域

const app = express();
//初始化服务器

app.use(cors());
//引入cors中间件

app.use(express.urlencoded({ extended: false }));
//引入中间件处理urlencod格式数据

app.use((req, res, next) => {
  res.cc = function (err, statusNum) {
    res.send({
      status: statusNum,
      message: err instanceof Error ? err.message : err,
    });
  };
  next();
});

//添加express解析中间件
app.use(
  expressJWT({ secret: config.jwSecertKey }).unless({ path: [/^\/api\//] }),
);

const users = require("./router/user");
app.use("/api", users);

const user_info_R = require("./router/userinfo");
app.use("/my", user_info_R);

const user_chat = require("./router/chat");
app.use("/chat", user_chat);

//定义一个错误级别的中间件
app.use((err, req, res, next) => {
  if (err instanceof hapi.ValidationError) {
    res.cc(err, 800);
  } else if (err.name === "UnauthorizedError") {
    return res.cc("身份认证失败", 900);
  } else {
    res.cc(err, 404);
  }
});

app.listen(8833, () => {
  console.log("服务器启动");
});
