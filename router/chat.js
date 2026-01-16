const express = require('express')
const router = express.Router()

const user_chat = require('../router_handle/user_chat')

router.get('/content',user_chat.content)

router.post('/speak',user_chat.speak)

module.exports = router