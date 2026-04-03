import { createRouter, createWebHistory } from "vue-router";
import Login from "@/components/login/Login.vue";
import AppIndex from "@/components/app/AppIndex.vue";
import AppHome from "@/components/app/AppHome.vue";
import GoodsList from "@/components/app/GoodsList.vue";

const router = createRouter({//// 创建路由实例
    history: createWebHistory(),
    routes: [
        {
            path: "/login",
            name: "login",
            component: Login
        },
        {
            path: "/",
            redirect: { name: "login" }
        },
        {
            path: "/app/index",
            component: AppIndex,
            children: [
                { path: "/app/home", component: AppHome },
                { path: "/app/goods", component: GoodsList }, // 商品管理路由
                { path: "/app/login", redirect: "/login" }
            ]
        }
    ]
});

export default router;//把定义好的路由实例暴露出去，让其他文件可以导入并使用这个路由实例
