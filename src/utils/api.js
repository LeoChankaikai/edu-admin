import axios from 'axios'
import { ElMessage } from 'element-plus'

const api = axios.create({
    baseURL: 'http://127.0.0.1:8080/api/admin',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
})

// 响应拦截器：统一处理后端 {code, message, data} 格式
api.interceptors.response.use(
    (response) => {
        const res = response.data
        if (res.code === 200) {
            return res.data
        } else {
            ElMessage.error(res.message || '请求失败')
            return Promise.reject(res)
        }
    },
    (error) => {
        ElMessage.error('网络请求失败: ' + (error.message || '未知错误'))
        return Promise.reject(error)
    }
)

export default api
