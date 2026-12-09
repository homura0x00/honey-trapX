<template>
  <p>Node Management</p>
  <a-input-search
    :style="{ width: '320px' }"
    placeholder="Please enter something"
  />
  <div :style="{ marginBottom: '10px' }"></div>
  <a-table
    row-key="name"
    :columns="columns"
    :data="dataList"
    :row-selection="rowSelection"
    v-model:selectedKeys="selectedKeys"
  >
    <template #ip="{ record }">
      <router-link :to="`/admin/network`">{{ record.ip }}</router-link>
    </template>
    <template #optional="{ record }">
      <div class="optional-btn">
        <a-button @click="handleEdit" type="text">操作</a-button>
        <a-drawer
          :width="340"
          :visible="visible"
          @ok="handleOk"
          @cancel="handleCancel"
          unmountOnClose
        >
          <template #title> Title </template>
          <div>
            You can customize modal body text by the current situation. This
            modal will be closed immediately once you press the OK button.
          </div>
        </a-drawer>
        <a-button
          @click="$modal.info({ title: record.name, content: record.name })"
          type="text"
          >详情</a-button
        >
        <a-popconfirm
          content="Are you sure you want to delete?"
          ok-text="Delete"
          v-on:ok="handleDelete(record.key)"
        >
          <a-button type="text" status="danger">
            <icon-delete />
          </a-button>
        </a-popconfirm>
      </div>
    </template>
  </a-table>
</template>

<script setup lang="ts">
import { reactive, ref } from "vue";

interface Columns {
    title: String,
    dataIndex: String,
}

defineProps({
})
const columns = [
  { title: "用户名", dataIndex: "name" },
  { title: "角色", dataIndex: "role" },
  { title: "状态", dataIndex: "status" },
  { title: "创建时间", dataIndex: "create_time" },
  { title: "操作", slotName: "optional" },
];

const dataList = reactive([
  {
    key: "1",
    name: "admin",
    role: "admin",
    status: "online",
    create_time: "20025-05-01",
  },
  {
    key: "2",
    name: "user_1",
    role: "user",
    status: "unline",
    create_time: "20025-05-01",
  },
]);

const selectedKeys = ref<string[]>([]);
const rowSelection = {
  showCheckedAll: true,
};

const handleDelete = (key: string) => {
  alert(key);
};

const visible = ref(false);

const handleEdit = () => {
  visible.value = true;
};
const handleOk = () => {
  visible.value = false;
};
const handleCancel = () => {
  visible.value = false;
};
</script>

<style scoped>
.optional-btn {
  width: 100%;
  display: flex;
  /* justify-content: space-around; */
}
</style>
