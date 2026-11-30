function loadAccountsFromEnv() {
    // 旧版环境变量：JSON 格式，解析失败时回退到编号变量，避免整个任务直接崩溃
    if (process.env.TY_ACCOUNTS) {
        try {
            return JSON.parse(process.env.TY_ACCOUNTS)
        } catch (e) {
            console.error(`TY_ACCOUNTS 不是合法 JSON: ${e.message}`)
        }
    }

    const accounts = []
    // 从环境变量中读取账号，支持任意数量
    let index = 1
    while (true) {
        const userName = process.env[`TY_USERNAME_${index}`]
        const password = process.env[`TY_PASSWORD_${index}`]
        if (!userName || !password) {
            break
        }
        accounts.push({
            userName,
            password
        })
        index++
    }

    return accounts
}

const accounts = loadAccountsFromEnv()
module.exports = accounts
