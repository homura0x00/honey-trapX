<template>
  <div class="login-card">

    <div class="title">Welcome to the honey</div>
    <div class="login-form">
      <a-form :model="form" :style="{ width: '600px' }" @submit="handleSubmit">
        <a-form-item field="name" tooltip="Please enter username" label="Username">
          <a-input
            v-model="form.name"
            placeholder="please enter your username..."
          />
        </a-form-item>
        <a-form-item field="post" label="Post">
          <a-input-password v-model="form.post" placeholder="please enter your post..." />
        </a-form-item>
        <a-form-item field="isRead">
          <a-checkbox v-model="form.isRead"> I have read the manual </a-checkbox>
        </a-form-item>
        <a-form-item>
          <a-button html-type="submit">Submit</a-button>
        </a-form-item>
      </a-form>
      <div class="form-output" style="color: white;">
        {{ form }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';

const form = reactive({
  name: '',
  post: '',
  isRead: false,
});
const handleSubmit = (data: any) => {
  console.log(data);
};
</script>

<style scoped>
.login-card {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.login-card .title {
  color: white;
  font-size: 2rem;
}
</style>