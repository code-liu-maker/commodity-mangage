<template>
  <div class="app-container">
    <!-- 左侧导航栏 -->
    <el-aside class="app-aside">
      <!-- 系统标题 -->
      <div class="app-title">商品信息管理系统</div>
      <!-- 用户名区域 -->
      <div class="user-info">
        <!-- Vue插值表达式{{}}：渲染实例成员userInfo的属性 -->
        <span>{{ userInfo.userName }}</span>
        <!-- @click绑定的logout是回调函数，点击时触发 -->
        <el-link type="primary" @click="logout" class="logout-btn">退出</el-link>
<!--     el-link   类似 HTML 中的 <a> 标签, @是v-on 指令的简写，绑定事件监听器-->
      </div>
      <!-- 导航菜单 -->
      <el-menu
          default-active="1-1"
          class="app-menu"
          background-color="#0f172a"
          text-color="#fff"
          active-text-color="#409eff"
          unique-opened
      >
        <!-- 商品管理菜单组 -->
        <el-sub-menu index="1">
<!--          下拉子菜单” 的组件-->
          <template #title>
            <el-icon><menu /></el-icon>

            <span>商品管理</span>
          </template>
          <el-menu-item index="1-1">
            <!-- Vue路由链接：实现页面无刷新跳转 -->
            <router-link to="/app/goods">商品列表</router-link>
          </el-menu-item>
        </el-sub-menu>

        <!-- 其他菜单 -->
        <el-sub-menu index="2">
          <template #title>
            <el-icon><user /></el-icon>
<!--            图标-->
            <span>用户管理</span>
          </template>
          <el-menu-item index="2-1">
            <router-link to="/app/user">用户列表</router-link>
          </el-menu-item>
        </el-sub-menu>

        <!-- 退出系统 -->
        <!-- @click绑定的logout是回调函数，点击菜单时触发 -->
        <el-menu-item index="3" @click="logout">
          <el-icon><switch-button /></el-icon>
          <span>退出系统</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <!-- 右侧内容区 -->
    <el-main class="app-main">
      <!-- 路由视图：渲染当前路由匹配的组件 -->
      <router-view />
    </el-main>
  </div>
</template>

<script>
import router from "@/router/myRouter.js";

export default {// 选项式api，vue挂载点在main.js
  name: "AppIndex",
  data() {
    return {
      // 【对象实例成员】userInfo是当前组件实例的属性，每个实例独立拥有
      userInfo: { userName: "" }
    };
  },
  // 【Vue生命周期钩子】mounted是Vue内置的回调函数，组件挂载完成(当组件的 DOM 元素被成功渲染到页面)后自动执行
  mounted() {
    // 获取登录用户信息
    if (sessionStorage.getItem("userInfo")) {
      // JSON.parse：将字符串转为对象
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
    }
    // 路由跳转：默认进入商品列表页面
    router.push("/app/goods");
  },
  methods: {
    // 【对象实例成员】logout是当前组件实例的方法，属于实例成员
    logout() {
      // 清除sessionStorage中的用户信息
      sessionStorage.removeItem("userInfo");
      // 路由重定向到登录页
      router.replace("/");
    }
  }
};
</script>

<style scoped>
/* 整体容器 */
.app-container {
  display: flex;
  width: 100%;
  height: 100vh;
  background-color: #f5f7fa;

}

/* 左侧导航栏 */
.app-aside {
  width: 220px;
  height: 100%;
  background-color: #0f172a;
  color: #fff;
  box-shadow: 2px 0 6px rgba(0, 0, 0, 0.1);
}

/* 系统标题 */
.app-title {
  height: 60px;
  line-height: 60px;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  background-color: #1e293b;
}

/* 用户信息区域 */
.user-info {
  padding: 15px;
  border-bottom: 1px solid #1e293b;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.logout-btn {
  color: #fff;
  font-size: 12px;
}

/* 导航菜单 */
.app-menu {
  border-right: none;
  height: calc(100% - 100px);
}
.el-sub-menu .el-menu-item {
  padding-left: 40px !important;
}

/* 右侧内容区 */
.app-main {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}
</style>
