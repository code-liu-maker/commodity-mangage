<template>
  <div class="login-container">
    <el-card class="login-card">
      <h3 class="login-title">商品信息管理系统</h3>
      <el-form
          :model="loginForm"
          :rules="loginRules"
          ref="loginFormRef"
          label-width="80px" >
<!--     父组件，管数据和规则-->
      <el-form-item label="账号" prop="loginId"> <!--  子组件，表单-->
          <el-input
              v-model="loginForm.loginId"
              placeholder="请输入账号"
              clearable
          ></el-input>
        </el-form-item>
        <el-form-item label="密码" prop="currentPassword">
          <el-input
              v-model="loginForm.currentPassword"
              type="password"
              placeholder="请输入密码"
              show-password
              clearable
          ></el-input>
        </el-form-item>
        <el-form-item>
          <el-button
              type="primary"
              @click="handleLogin"
              class="login-btn"
              icon="Check"
          >
            登录
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script>
import http from "@/util/http.js";
import router from "@/router/myRouter.js";
import { ElMessage } from "element-plus";

export default {// 选项式api，vue挂载点在main.js
  name: "Login",
  data() {
    return {
      // 【vue中对象实例成员】：loginForm是当前组件实例的属性，每个组件实例独立拥有，属于实例成员
      loginForm: {
        loginId: "",
        currentPassword: ""
      },
      // 【对象实例成员】：loginRules是当前组件实例的属性，属于实例成员
      loginRules: {
        loginId: [
          { required: true, message: "请输入账号", trigger: "blur" },
          { min: 2, max: 10, message: "账号长度在2-10之间", trigger: "blur" }
        ],
        currentPassword: [
          { required: true, message: "请输入密码", trigger: "blur" },
          { min: 3, max: 12, message: "密码长度在3-12之间", trigger: "blur" }
        ]
      }
    };
  },
  methods: {
    // 【对象实例成员】：handleLogin是当前组件实例的方法，属于实例成员
    // 【异步函数】：async关键字定义异步函数，内部可使用await等待异步操作
    async handleLogin() {
      try {
        // 表单验证
        await this.$refs.loginFormRef.validate();//等待验证结果返回才继续往下

        // 【AJAX】：通过http.get发起异步请求，不刷新页面获取数据，
        // 向后端 /user 接口发起 GET 请求，携带 “登录 ID” 和 “当前密码” 两个参数
        const res = await http.get("/user", {
          params: {//GET 请求的核心配置，专门用来传递URL 参数
            //URL 是前端向后端发起 HTTP 请求的完整网络地址，是浏览器 / 前端代码找到后端接口的 “唯一路径”
            loginId: this.loginForm.loginId,
            currentPassword: this.loginForm.currentPassword
          }
        });

        if (res.data.length > 0) {
          // 存储用户信息到sessionStorage（浏览器会话存储）
          sessionStorage.setItem("userInfo", JSON.stringify(res.data[0]));//JSON.stringify把对象 / 数组转成 JSON 字符串
          ElMessage.success("登录成功！即将跳转...");// 消息提示的工具
          // 【回调函数:“你把函数给我，我回头（特定时机）调它” → 这就是 “回调”。】：setTimeout的第一个参数是函数，属于回调函数，满足特定时机（1秒后）执行
          setTimeout(() => {router.push("/app/index");}, 1000);
        } else {
          ElMessage.error("账号或密码错误！");
        }
      } catch (err) {
        // 异常处理
        if (err === false) {
          ElMessage.warning("请完善表单信息！");
        } else {
          ElMessage.error("登录请求失败，请稍后重试！");
          console.error(err);
        }
      }
    }
  }
};
</script>

<style scoped>
/* 登录容器 */
.login-container {
  width: 100vw;
  height: 100vh;
  background-image: url("@/assets/img_1 .png");
  background-size: cover; /* 背景图铺满容器 */
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 登录卡片 */
.login-card {
  width: 400px;
  padding: 30px 20px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  background-color: white;
  border-radius: 8px;
}

/* 登录标题 */
.login-title {
  text-align: center;
  margin-bottom: 25px;
  color: #081e56;
  font-size: 20px;
  font-weight: 600;
}

/* 登录按钮 */
.login-btn {
  width: 100%;
  height: 40px;
  font-size: 16px;
}
</style>
