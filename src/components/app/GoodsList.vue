<template>
  <div class="goods-container">
    <!-- 顶部操作栏 -->
    <div class="goods-header">
      <span class="header-title">商品列表</span>
      <!-- @click绑定的onAdd是回调函数，点击按钮时触发 -->
      <el-button type="primary" size="small" @click="onAdd" icon="Plus">
        添加
      </el-button>
    </div>

    <!-- 商品表格（含状态列） -->
    <!-- 【Vue数据绑定】:data绑定goodsList，实现表格数据渲染 -->
    <el-table
        :data="goodsList"
        style="width: 100%;"
        border
        stripe
        :header-cell-style="{background: '#f5f7fa', textAlign: 'center'}"
        :cell-style="{textAlign: 'center'}"
    > <!--stripe斑马纹,:是 v-bind 指令的简写，绑定属性 / 数据-->
      <el-table-column label="序号" type="index" width="80" />
      <!-- prop属性关联数据字段，实现列数据渲染 -->
      <el-table-column label="商品名称" prop="goodsName" min-width="150" />
      <el-table-column label="价格(元)" prop="price" width="120" />
      <el-table-column label="库存(件)" prop="stock" width="120" />
      <el-table-column label="创建时间" width="150">
        <!-- 作用域插槽：scope.row获取当前行数据 -->
        <template #default="scope">
          <!-- 调用实例方法formatDate处理日期 -->
          {{ formatDate(scope.row.createDate) }}
        </template>
      </el-table-column>
      <!-- 状态列 -->
      <el-table-column label="状态" width="100">
        <template #default="scope">
          <!-- 【条件渲染】v-if/v-else根据状态显示不同标签 -->
          <el-tag type="success" v-if="scope.row.status === '已上架'">已上架</el-tag>
          <el-tag type="danger" v-else>已下架</el-tag>
<!--          el-tag状态展示-->
        </template>
      </el-table-column>
      <el-table-column label="操作" width="350">
        <template #default="scope">
<!--       默认作用域插槽   # 是 v-slot: 的简写-->
<!--          父组件通过 <template #default="scope"> 拿到子组件数据-->
          <div class="btn-group">
            <!-- 修改按钮：传递当前行数据给onEdit方法 -->
            <el-button
                type="primary"
                plain
                size="small"
                @click="onEdit(scope.row)"
                icon="Edit"
                class="btn-item"
            >
              修改
            </el-button>
            <!-- 上架按钮：v-if控制显示，传递行数据和目标状态 -->
            <el-button
                type="success"
                plain
                size="small"
                @click="onStatusChange(scope.row, '已上架')"
                icon="Check"
                class="btn-item"
                v-if="scope.row.status === '已下架'"
            >
              上架
            </el-button>
            <!-- 下架按钮：v-if控制显示 -->
            <el-button
                type="warning"
                plain
                size="small"
                @click="onStatusChange(scope.row, '已下架')"
                icon="Refresh"
                class="btn-item"
                v-if="scope.row.status === '已上架'"
            >
              下架
            </el-button>
            <!-- 删除按钮 -->
            <el-button
                type="danger"
                plain
                size="small"
                @click="onDelete(scope.row)"
                icon="Delete"
                class="btn-item"
            >
              删除
            </el-button>
          </div>
        </template>
      </el-table-column>
    </el-table>

    <!-- 弹窗 -->
    <!-- 【双向绑定】v-model绑定dialog.show，控制弹窗显示隐藏 -->
    <el-dialog v-model="dialog.show" :title="dialog.title" width="500px">
      <!-- 【表单验证】:rules绑定校验规则，:model绑定表单数据 -->
      <el-form ref="myForm" :model="myModel" :rules="myRule" label-width="80px">
        <el-form-item label="商品名称" prop="goodsName">
          <el-input v-model="myModel.goodsName" />
        </el-form-item>
        <el-form-item label="价格" prop="price">
          <el-input v-model="myModel.price" type="number" />
        </el-form-item>
        <el-form-item label="库存" prop="stock">
          <el-input v-model="myModel.stock" type="number" />
        </el-form-item>
        <el-form-item label="创建时间" prop="createDate">
          <el-date-picker v-model="myModel.createDate" type="date" />
        </el-form-item>
        <!-- 状态选择器 -->
        <el-form-item label="状态" prop="status">
          <el-select v-model="myModel.status" placeholder="请选择状态">
            <el-option label="已上架" value="已上架" />
            <el-option label="已下架" value="已下架" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button type="primary" @click="onSave">保存</el-button>
        <el-button @click="onCancel">取消</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script>
import http from "@/util/http.js";
import { ElMessage, ElTag, ElSelect, ElOption } from "element-plus";

export default {
  // 注册局部组件，属于Vue组件配置选项
  components: { ElTag, ElSelect, ElOption },
  name: "GoodsList",
  data() {
    return {
      // 【对象实例成员】以下所有data中的属性，都是当前组件实例的专属成员
      goodsList: [],
      dialog: {
        show: false,
        title: ""
      },
      myModel: {
        id: "",
        goodsName: "",
        price: "",
        stock: "",
        createDate: "",
        status: "已上架"  // 默认状态
      },
      myRule: {
        goodsName: [{ required: true, trigger: "blur", message: "商品名称不能为空" }],
        price: [{ required: true, trigger: "blur", message: "价格不能为空" }],
        stock: [{ required: true, trigger: "blur", message: "库存不能为空" }],
        createDate: [{ required: true, trigger: "blur", message: "创建时间不能为空" }],
        status: [{ required: true, trigger: "change", message: "请选择状态" }]
      }
    };
  },
  // 【Vue生命周期钩子】mounted是内置回调，组件挂载完成后自动执行
  mounted() {
    this.initTable();
  },
  methods: {
    // 【对象实例成员】以下所有methods中的方法，都是当前组件实例的专属方法
    initTable() {
      // 【AJAX】发起GET请求获取商品数据，属于异步操作
      // 【回调函数】.then中的箭头函数是回调，请求成功后执行
      http.get("/goods").then((res) => {
        if (res.status === 200) {
          this.goodsList = res.data;
        }
      });
    },
    onAdd() {
      // 重置表单数据
      this.myModel = {
        id: "",
        goodsName: "",
        price: "",
        stock: "",
        createDate: "",
        status: "已上架"
      };
      this.dialog = { show: true, title: "新增商品" };
    },
    onEdit(item) {
      // 深拷贝：避免修改表单数据时直接影响原列表数据,
      // 即第一步 JSON.stringify(item)：把 item 对象转换成 JSON 字符串（打破引用关系）；
      // 第二步 JSON.parse(...)：把 JSON 字符串转回新的 JavaScript 对象；

      this.myModel = JSON.parse(JSON.stringify(item));  //把要编辑的商品数据（item）拷贝到表单绑定的 myModel 中，让表单回显该商品的原有信息
      this.dialog = { show: true, title: "修改商品" };
    },
    onSave() {
      // 表单验证，表单验证的核心校验方法validate：validate的参数是回调函数，验证完成后执行
      this.$refs.myForm.validate((valid) => {
        if (valid) {
          if (!this.myModel.id) {
            // 新增商品：生成随机id
            this.myModel.id = Math.random().toString(36).substr(2, 8);
            // 【AJAX】发起POST请求提交新增数据
            http.post("/goods", this.myModel).then((res) => {
              if (res.status === 200 || res.status === 201) {
                this.goodsList.push(res.data);
                ElMessage.success("新增成功！");
                this.dialog.show = false;
              }
            });
          } else {
            // 修改商品：发起HTTP PUT请求更新数据，then用于处理异步操作成功完成后的逻辑
            http.put(`/goods/${this.myModel.id}`, this.myModel).then((res) => {
              if (res.status === 200) {
                // 数组findIndex方法：查找对应商品的索引，定位要修改的商品在前端数组中的位置
                const index = this.goodsList.findIndex(goods => goods.id === this.myModel.id);
                if (index > -1) {//确保找到目标商品后再操作
                  // 数组splice方法：替换原数组中的数据
                  this.goodsList.splice(index, 1, this.myModel);
                }
                ElMessage.success("修改成功！");
                this.dialog.show = false;
              }
            });
          }
        }
      });
    },
    onCancel() {
      this.dialog.show = false;
    },
    onDelete(item) {
      if (!item || !item.id) {
        ElMessage.error("商品数据异常，无法删除");
        return;
      }
      if (!confirm("确定要删除这个商品吗？")) return;
      // 【AJAX】发起DELETE请求删除商品
      http.delete(`/goods/${item.id}`)
          .then((res) => {
            if (res.status === 200 || res.status === 204) {
              const index = this.goodsList.findIndex(goods => goods.id === item.id);
              if (index > -1) {
                this.goodsList.splice(index, 1);
              }
              ElMessage.success("删除成功！");
            } else {
              ElMessage.error("删除失败，请重试");
            }
          })
          .catch((err) => {
            // 异常捕获：请求失败时执行的回调
            console.error("删除接口请求失败：", err);
            ElMessage.error("网络异常，删除失败");
          });
    },
    onStatusChange(item, targetStatus) {
      item.status = targetStatus;
      http.put(`/goods/${item.id}`, item).then((res) => {
        if (res.status === 200) {
          ElMessage.success(`商品${targetStatus}`);
        } else {
          ElMessage.error("状态更新失败");
        }
      });
    },
    formatDate(itemDate) {
      // 日期格式化工具方法
      let date = new Date(itemDate);
      let seperator = "-";
      let year = date.getFullYear();
      let month = date.getMonth() + 1;
      let strDate = date.getDate();
      if (month >= 1 && month <= 9) {
        month = "0" + month;
      }
      if (strDate >= 0 && strDate <= 9) {
        strDate = "0" + strDate;
      }
      return year + seperator + month + seperator + strDate;
    }
  }
};
</script>

<style scoped>
.goods-container {
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
  padding: 20px;
  background-image: url("@/assets/img_2.png");
  background-size: cover; /* 背景图铺满容器 */
  background-opacity: 0.1; /* 背景图透明度（0.1=10%透明） */
  position: relative; /* 用于叠加半透明遮罩 */
}

.goods-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}
.header-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}
.btn-group {
  display: flex;
  justify-content: center;
  gap: 15px;
}
.btn-item {
  min-width: 50px;
}
</style>