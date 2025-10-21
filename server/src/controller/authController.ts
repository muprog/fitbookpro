import type Response = require('express')
import type Request = require('express')

const test = (req: Request, res: Response) => {
  console.log('trial')
}

module.exports = { test }
